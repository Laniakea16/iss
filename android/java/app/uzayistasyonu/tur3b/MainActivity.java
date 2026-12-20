package app.uzayistasyonu.tur3b;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

/**
 * Uluslararası Uzay İstasyonu 3B turu: tek ekranlı WebView sarmalayıcısı.
 *
 * İçerik, uygulamanın içine gömülü tek HTML dosyasından (assets/www/index.html) yüklenir; uygulama internet
 * izni istemez. Kaynakçadaki dış bağlantılar telefonun tarayıcısında açılır. Ekran yatay ve tam ekrandır;
 * geri tuşu önce sayfadaki kartı, pencereyi ya da turu kapatır, kapatacak bir şey kalmayınca çıkışı sorar.
 */
public final class MainActivity extends Activity {
    private static final String TAG = "ISS3B";
    private static final String ASSET_BASE = "file:///android_asset/";
    private static final String START_URL = ASSET_BASE + "www/index.html?uygulama=android";
    private static final String BACK_SCRIPT =
            "(function(){try{return !!(window.__issBack&&window.__issBack());}catch(e){return false;}})()";
    private static final int BACKGROUND = 0xFF04060A;
    private static final long EXIT_WINDOW_MS = 2500;
    private static final long BACK_REPLY_TIMEOUT_MS = 700;
    private static final long RESTART_WINDOW_MS = 60_000;
    private static final int MAX_RESTARTS = 3;
    @SuppressWarnings("deprecation")
    private static final int LEGACY_IMMERSIVE = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            | View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE;

    private final Handler main = new Handler(Looper.getMainLooper());
    private FrameLayout root;
    private WebView web;
    private long lastBackAt;
    private int backSeq;
    private Toast exitToast;
    private int rendererRestarts;
    private long lastRestartAt;
    private boolean started;
    private boolean rebuildOnStart;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        setContentView(root, new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        if (Build.VERSION.SDK_INT >= 30) Api30.fitInsets(getWindow(), root);
        if (Build.VERSION.SDK_INT >= 33) {
            Api33.onBack(this, new Runnable() {
                @Override
                public void run() {
                    handleBack();
                }
            });
        }
        createWebView();
        hideSystemBars();
    }

    /** WebView'i kurar ve gömülü sayfayı yükler. WebView bileşeni yoksa kullanıcıyı bilgilendirip kapanır. */
    private void createWebView() {
        final WebView view;
        try {
            view = new WebView(this);
        } catch (RuntimeException e) {
            Log.e(TAG, "WebView oluşturulamadı", e);
            Toast.makeText(this, R.string.no_webview, Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        view.setBackgroundColor(BACKGROUND);
        view.setOverScrollMode(View.OVER_SCROLL_NEVER);
        view.setVerticalScrollBarEnabled(false);
        view.setHorizontalScrollBarEnabled(false);
        // Uzun basış metin seçimi ya da bağlam menüsü açmasın (sürükleme ve sanal çubuk için gerekli)
        view.setLongClickable(false);
        view.setHapticFeedbackEnabled(false);
        view.setOnLongClickListener(new View.OnLongClickListener() {
            @Override
            public boolean onLongClick(View v) {
                return true;
            }
        });

        WebSettings s = view.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);                 // sistemin yazı boyutu ayarı yerleşimi bozmasın
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setUseWideViewPort(true);         // sayfadaki <meta name="viewport"> geçerli olsun
        s.setLoadWithOverviewMode(true);
        s.setAllowFileAccess(false);        // file:///android_asset/ bu ayardan bağımsız olarak okunur
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMediaPlaybackRequiresUserGesture(true);

        view.setWebViewClient(new Client());
        view.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.d(TAG, m.message() + " (satır " + m.lineNumber() + ")");
                return true;
            }
        });

        root.addView(view, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web = view;
        view.loadUrl(START_URL);
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (uri == null) return true;
            if (uri.toString().startsWith(ASSET_BASE)) return false;   // gömülü sayfanın kendisi
            String scheme = uri.getScheme();
            if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) openExternal(uri);
            return true;                                                // başka hiçbir adres WebView'de açılmaz
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            // Bellek baskısında sistem WebView işlemini sonlandırabilir: uygulama çökmesin, sayfa yeniden kurulsun
            Log.w(TAG, "WebView işlemi sonlandı (çökme=" + detail.didCrash() + ")");
            if (view == web) {
                root.removeView(view);
                web = null;
                view.destroy();
                if (isFinishing() || isDestroyed()) return true;
                if (!started) {
                    // Görünmezken (arka planda) sonlandırıldı: sayfa, uygulamaya dönülünce yeniden kurulur.
                    // Duraklatılmış ama görünür pencerede (bölünmüş ekran, üstte iletişim kutusu) hemen kurulur.
                    rebuildOnStart = true;
                    return true;
                }
                // Yalnızca art arda gelen çökmeler sayılır; aralıklı kayıplar her seferinde kurtarılır
                long now = SystemClock.elapsedRealtime();
                if (now - lastRestartAt > RESTART_WINDOW_MS) rendererRestarts = 0;
                lastRestartAt = now;
                if (++rendererRestarts > MAX_RESTARTS) {
                    finish();
                } else {
                    Toast.makeText(MainActivity.this, R.string.renderer_restarted, Toast.LENGTH_SHORT).show();
                    createWebView();
                }
            }
            return true;
        }
    }

    private void openExternal(Uri uri) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (ActivityNotFoundException | SecurityException e) {
            Toast.makeText(this, R.string.no_browser, Toast.LENGTH_SHORT).show();
        }
    }

    // ───────────────────────── Geri tuşu ─────────────────────────

    /** Önce sayfaya sorar (kart, pencere, tur, iç tur); sayfa bir şey kapatmadıysa çift basışla çıkar. */
    private void handleBack() {
        final WebView view = web;
        if (view == null) {
            finish();
            return;
        }
        final int seq = ++backSeq;
        final boolean[] answered = {false};
        final Runnable fallback = new Runnable() {
            @Override
            public void run() {
                if (answered[0] || seq != backSeq) return;
                answered[0] = true;
                exitOrWarn();
            }
        };
        // Sayfa yanıt vermezse (henüz yüklenmediyse ya da meşgulse) geri tuşu yine de işlesin
        main.postDelayed(fallback, BACK_REPLY_TIMEOUT_MS);
        view.evaluateJavascript(BACK_SCRIPT, new android.webkit.ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (answered[0]) {
                    // Yanıt zaman aşımından sonra geldi: sayfa yine de bir şey kapattıysa çıkış uyarısı geri alınır.
                    // Arada yeniden geri basılmış olsa da geçerlidir (yanıtlar sırayla gelir): o basış çıkış sayılmaz.
                    if ("true".equals(value)) disarmExit();
                    return;
                }
                answered[0] = true;
                main.removeCallbacks(fallback);
                if (!"true".equals(value)) exitOrWarn();
            }
        });
    }

    private void exitOrWarn() {
        if (isFinishing() || isDestroyed()) return;
        long now = SystemClock.elapsedRealtime();
        if (lastBackAt != 0 && now - lastBackAt < EXIT_WINDOW_MS) {
            finish();
            return;
        }
        lastBackAt = now;
        exitToast = Toast.makeText(this, R.string.back_again, Toast.LENGTH_SHORT);
        exitToast.show();
    }

    private void disarmExit() {
        lastBackAt = 0;
        if (exitToast != null) {
            exitToast.cancel();
            exitToast = null;
        }
    }

    /** Android 12 ve öncesi (ve geri çağrısının devrede olmadığı durumlar) için. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        handleBack();
    }

    // ───────────────────────── Yaşam döngüsü ─────────────────────────

    @Override
    protected void onStart() {
        super.onStart();
        started = true;
        if (web == null && rebuildOnStart && !isFinishing()) {
            rebuildOnStart = false;
            createWebView();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        hideSystemBars();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onStop() {
        started = false;
        if (web != null) web.onPause();   // duraklatılmışken yeniden kurulmuş sayfa da arka planda çalışmasın
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        main.removeCallbacksAndMessages(null);
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    // ───────────────────────── Tam ekran ─────────────────────────

    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) Api30.hideBars(window);
        else window.getDecorView().setSystemUiVisibility(LEGACY_IMMERSIVE);
    }

    /** Android 11+ (API 30): sistem çubuklarını gizle; çentik ve görünür çubuklar kadar iç boşluk bırak. */
    private static final class Api30 {
        static void hideBars(Window window) {
            WindowInsetsController c = window.getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        }

        static void fitInsets(Window window, View root) {
            window.setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override
                public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                    Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    v.setPadding(i.left, i.top, i.right, i.bottom);
                    return WindowInsets.CONSUMED;
                }
            });
        }
    }

    /** Android 13+ (API 33): sistemin geri hareketi bu çağrıya gelir. */
    private static final class Api33 {
        static void onBack(Activity activity, final Runnable action) {
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                    new OnBackInvokedCallback() {
                        @Override
                        public void onBackInvoked() {
                            action.run();
                        }
                    });
        }
    }
}
