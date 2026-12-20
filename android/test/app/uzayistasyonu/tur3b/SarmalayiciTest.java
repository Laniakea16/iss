// Sarmalayıcının (MainActivity) sınamaları. Derleme betiği (tools/build-apk.mjs) bu dosyayı derlemez.
//
// Çalıştırmak için Robolectric 4.16 ile JUnit 4.13 gerekir (Maven: org.robolectric:robolectric, junit:junit) ve önce
// "npm run apk" ile build/apk üretilmiş olmalıdır:
//   - sınıf yolu: build/apk/classes, Robolectric ile bağımlılıkları, derlemede kullanılan android.jar
//   - sınıf yoluna konan com/android/tools/test_config.properties dosyası paketi gösterir:
//       android_merged_manifest=<android/AndroidManifest.xml kopyası; <manifest> içine şu satır eklenir:
//                                <uses-sdk android:minSdkVersion="26" android:targetSdkVersion="36" />>
//       android_resource_apk=build/apk/base.apk
//       android_merged_assets=build/apk/assets
//       android_custom_package=app.uzayistasyonu.tur3b
//   - Android sürümü -Drobolectric.enabledSdks=34 gibi seçilir; her sürüm için Robolectric'in o sürüme ait
//     "android-all-instrumented" paketi gerekir (çevrimdışı: -Drobolectric.offline=true -Drobolectric.dependency.dir=<klasör>)
//   - çalıştırma: java -cp <sınıf yolu> org.junit.runner.JUnitCore app.uzayistasyonu.tur3b.SarmalayiciTest
package app.uzayistasyonu.tur3b;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNotSame;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertSame;
import static org.junit.Assert.assertTrue;
import static org.robolectric.Shadows.shadowOf;

import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.drawable.AdaptiveIconDrawable;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Looper;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.InputStream;
import java.time.Duration;
import java.util.Collections;
import java.util.Map;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.shadows.ShadowToast;

/** MainActivity'yi Android çatısının gerçek sınıflarıyla (Robolectric) çalıştırır; WebView sahte (gölge) sınıftır. */
@RunWith(RobolectricTestRunner.class)
@Config(qualifiers = "w800dp-h360dp-land-xhdpi", sdk = {26, 28, 29, 30, 31, 33, 34, 35, 36})
public class SarmalayiciTest {
    private static final String START = "file:///android_asset/www/index.html?uygulama=android";

    /**
     * Etkinliği kurar. Robolectric uygulama bildirimini eski PackageParser ile okur; bu sınıf
     * android:enableOnBackInvokedCallback özniteliğini tanımaz (gerçek cihazdaki ayrıştırıcı tanır).
     * Bildirimdeki değer burada elle uygulanır.
     */
    private static ActivityController<MainActivity> kur() {
        if (Build.VERSION.SDK_INT >= 33) {
            try {
                android.content.pm.ApplicationInfo info = org.robolectric.RuntimeEnvironment.getApplication().getApplicationInfo();
                info.getClass().getMethod("setEnableOnBackInvokedCallback", boolean.class).invoke(info, true);
            } catch (ReflectiveOperationException e) {
                throw new AssertionError(e);
            }
        }
        return Robolectric.buildActivity(MainActivity.class);
    }

    private static WebView web(MainActivity a) {
        ViewGroup content = a.findViewById(android.R.id.content);
        ViewGroup root = (ViewGroup) content.getChildAt(0);
        return root.getChildCount() == 0 ? null : (WebView) root.getChildAt(0);
    }

    private static ViewGroup root(MainActivity a) {
        ViewGroup content = a.findViewById(android.R.id.content);
        return (ViewGroup) content.getChildAt(0);
    }

    private static void idle(long ms) {
        shadowOf(Looper.getMainLooper()).idleFor(Duration.ofMillis(ms));
    }

    /** Geri: 33+ sürümlerde sistemin çağıracağı kayıtlı geri çağrısı, öncesinde onBackPressed. */
    @SuppressWarnings("deprecation")
    private static void back(MainActivity a) throws Exception {
        if (Build.VERSION.SDK_INT >= 33) Yeni.invokeTopBackCallback(a);
        else a.onBackPressed();
    }

    private static WebResourceRequest req(final String url) {
        return new WebResourceRequest() {
            @Override public Uri getUrl() { return Uri.parse(url); }
            @Override public boolean isForMainFrame() { return true; }
            @Override public boolean isRedirect() { return false; }
            @Override public boolean hasGesture() { return true; }
            @Override public String getMethod() { return "GET"; }
            @Override public Map<String, String> getRequestHeaders() { return Collections.emptyMap(); }
        };
    }

    @Test
    public void acilis() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        assertNotNull("WebView eklenmiş olmalı", w);
        assertEquals(START, shadowOf(w).getLastLoadedUrl());
        WebSettings s = w.getSettings();
        assertTrue(s.getJavaScriptEnabled());
        assertTrue(s.getDomStorageEnabled());
        assertEquals(100, s.getTextZoom());
        assertFalse(s.getAllowFileAccess());
        assertFalse(s.getAllowContentAccess());
        assertFalse(s.supportZoom());
        assertNotNull(shadowOf(w).getWebChromeClient());
        assertNull("JS köprüsü açılmamalı", shadowOf(w).getJavascriptInterface("Android"));
        assertTrue((a.getWindow().getAttributes().flags & WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) != 0);
        assertEquals("ISS 3B Tur", a.getString(R.string.app_name));
        assertEquals("ISS 3B Tur", a.getPackageManager().getApplicationLabel(a.getApplicationInfo()).toString());
        assertEquals(36, a.getApplicationInfo().targetSdkVersion);
        assertEquals(26, a.getApplicationInfo().minSdkVersion);
        assertEquals(0, a.getPackageManager().getPackageInfo(a.getPackageName(), android.content.pm.PackageManager.GET_PERMISSIONS)
                .requestedPermissions == null ? 0 : a.getPackageManager().getPackageInfo(a.getPackageName(), android.content.pm.PackageManager.GET_PERMISSIONS).requestedPermissions.length);
        try (InputStream in = a.getAssets().open("www/index.html")) {
            byte[] head = new byte[15];
            assertEquals(15, in.read(head));
            assertEquals("<!doctype html>", new String(head, "UTF-8").toLowerCase());
        }
        Drawable icon = a.getDrawable(R.mipmap.ic_launcher);
        assertTrue("uyarlanabilir simge", icon instanceof AdaptiveIconDrawable);
        assertNotNull(((AdaptiveIconDrawable) icon).getForeground());
        assertNotNull(((AdaptiveIconDrawable) icon).getBackground());
        if (Build.VERSION.SDK_INT >= 33) assertNotNull(Yeni.monochrome((AdaptiveIconDrawable) icon));
        assertNotNull(a.getPackageManager().getApplicationIcon(a.getApplicationInfo()));
        assertFalse(a.isFinishing());
    }

    @Test
    @SuppressWarnings("deprecation")
    public void tamEkran() {
        MainActivity a = kur().setup().get();
        if (Build.VERSION.SDK_INT >= 30) {
            Yeni.checkBarsAndInsets(a, root(a));
        } else {
            int want = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE;
            assertEquals(want, a.getWindow().getDecorView().getSystemUiVisibility() & want);
        }
    }

    @Test
    public void geriTusuSayfaKapatirsaCikmaz() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);
        String js = shadowOf(w).getLastEvaluatedJavascript();
        assertNotNull("geri tuşu sayfaya sorulmalı", js);
        assertTrue(js.contains("__issBack"));
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("true");
        idle(1000);
        assertNull("sayfa bir şey kapattıysa uyarı çıkmaz", ShadowToast.getLatestToast());
        assertFalse(a.isFinishing());
    }

    @Test
    public void geriTusuIkiKezBasincaCikar() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("false");
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
        assertFalse(a.isFinishing());
        idle(900);
        back(a);
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("false");
        assertTrue("iki kez geri: çıkış", a.isFinishing());
    }

    @Test
    public void geriTusuSayfaYanitVermezseZamanAsimi() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);
        ValueCallback<String> gec = shadowOf(w).getLastEvaluatedJavascriptCallback();
        assertNull(ShadowToast.getLatestToast());
        idle(800);
        assertEquals("yanıt gelmezse uyarı yine çıkar", a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
        ShadowToast.reset();
        gec.onReceiveValue("false");            // geç gelen yanıt ikinci kez işlenmez
        assertNull(ShadowToast.getLatestToast());
        assertFalse(a.isFinishing());
        idle(3000);                             // çıkış penceresi (2,5 sn) geçti
        back(a);
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("null");
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
        assertFalse("süre geçtiyse yeniden uyarır, çıkmaz", a.isFinishing());
    }

    @Test
    public void baglantilar() {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        WebViewClient c = shadowOf(w).getWebViewClient();
        assertFalse("gömülü sayfa WebView'de kalır", c.shouldOverrideUrlLoading(w, req(START + "#x")));
        assertNull(shadowOf(a).getNextStartedActivity());
        assertTrue(c.shouldOverrideUrlLoading(w, req("https://www.nasa.gov/international-space-station/")));
        Intent i = shadowOf(a).getNextStartedActivity();
        assertNotNull("dış bağlantı tarayıcıya gider", i);
        assertEquals(Intent.ACTION_VIEW, i.getAction());
        assertEquals("https://www.nasa.gov/international-space-station/", i.getDataString());
        assertTrue(c.shouldOverrideUrlLoading(w, req("http://example.org/a?b=c")));
        assertEquals("http://example.org/a?b=c", shadowOf(a).getNextStartedActivity().getDataString());
        for (String url : new String[] {"mailto:a@b.c", "file:///sdcard/x.html", "intent://x#Intent;scheme=foo;end", "javascript:alert(1)",
                "content://x/y", "about:blank", "data:text/html,x"}) {
            assertTrue(url, c.shouldOverrideUrlLoading(w, req(url)));
            assertNull(url, shadowOf(a).getNextStartedActivity());
        }
    }

    @Test
    public void islemKurtarma() throws Exception {
        MainActivity a = kur().setup().get();
        RenderProcessGoneDetail d = new RenderProcessGoneDetail() {
            @Override public boolean didCrash() { return false; }
            @Override public int rendererPriorityAtExit() { return 0; }
        };
        WebView ilk = web(a);
        for (int n = 1; n <= 3; n++) {
            WebView eski = web(a);
            assertTrue(shadowOf(eski).getWebViewClient().onRenderProcessGone(eski, d));
            assertTrue("eski WebView yok edilir", shadowOf(eski).wasDestroyCalled());
            WebView yeni = web(a);
            assertNotNull(yeni);
            assertNotSame(eski, yeni);
            assertEquals(START, shadowOf(yeni).getLastLoadedUrl());
            assertEquals(1, root(a).getChildCount());
            assertFalse(a.isFinishing());
        }
        assertNotSame(ilk, web(a));
        back(a);                                               // yeni WebView'de geri tuşu çalışır
        assertNotNull(shadowOf(web(a)).getLastEvaluatedJavascript());
        WebView son = web(a);
        assertTrue(shadowOf(son).getWebViewClient().onRenderProcessGone(son, d));
        assertTrue("dördüncü çöküşte uygulama kapanır", a.isFinishing());
        assertNull(web(a));
        back(a);                                               // WebView yokken geri: çökmeden biter
        idle(1000);
    }

    private static RenderProcessGoneDetail kayip() {
        return new RenderProcessGoneDetail() {
            @Override public boolean didCrash() { return false; }
            @Override public int rendererPriorityAtExit() { return 0; }
        };
    }

    @Test
    public void aralikliKayiplarKurtarilir() {
        MainActivity a = kur().setup().get();
        for (int tur = 0; tur < 3; tur++) {
            for (int n = 0; n < 3; n++) {
                WebView w = web(a);
                assertTrue(shadowOf(w).getWebViewClient().onRenderProcessGone(w, kayip()));
                assertNotNull(web(a));
                assertFalse(a.isFinishing());
            }
            idle(61_000);                                      // bir dakikadan uzun ara: sayaç sıfırlanır
        }
        assertEquals(START, shadowOf(web(a)).getLastLoadedUrl());
    }

    @Test
    public void arkaPlandaKayipDonunceKurulur() {
        ActivityController<MainActivity> c = kur().setup();
        MainActivity a = c.get();
        c.pause().stop();
        for (int n = 0; n < 6; n++) {                          // arka plandaki kayıplar sayılmaz
            WebView w = web(a);
            if (w == null) break;
            assertTrue(shadowOf(w).getWebViewClient().onRenderProcessGone(w, kayip()));
        }
        assertNull("arka planda yeniden kurulmaz", web(a));
        assertNull("arka planda bildirim gösterilmez", ShadowToast.getLatestToast());
        assertFalse(a.isFinishing());
        c.start().resume();
        assertNotNull("dönünce sayfa yeniden kurulur", web(a));
        assertEquals(START, shadowOf(web(a)).getLastLoadedUrl());
        c.pause().stop().start().resume();
        assertEquals(1, root(a).getChildCount());
        for (int n = 0; n < 3; n++) {                          // öndeki ilk üç kayıp yine kurtarılır
            WebView w = web(a);
            assertTrue(shadowOf(w).getWebViewClient().onRenderProcessGone(w, kayip()));
            assertNotNull(web(a));
        }
        assertFalse(a.isFinishing());
    }

    @Test
    public void gecGelenOlumluYanitCikisiGeriAlir() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);
        ValueCallback<String> gec = shadowOf(w).getLastEvaluatedJavascriptCallback();
        idle(800);                                             // sayfa meşgul: zaman aşımı uyarıyı gösterdi
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
        gec.onReceiveValue("true");                            // sayfa sonradan bir kartı kapattı
        ShadowToast.reset();
        back(a);
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("false");
        assertFalse("önceki geri bir şey kapattıysa bu basış çıkış sayılmaz", a.isFinishing());
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
    }

    @Test
    public void ikiHizliGeriGecYanit() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);                                               // 1. basış: sayfa meşgul, yanıt gecikiyor
        ValueCallback<String> ilk = shadowOf(w).getLastEvaluatedJavascriptCallback();
        idle(800);                                             // zaman aşımı: çıkış uyarısı gösterildi
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
        back(a);                                               // 2. basış: ekranda bir şey değişmediği için yeniden basıldı
        ValueCallback<String> ikinci = shadowOf(w).getLastEvaluatedJavascriptCallback();
        assertNotSame(ilk, ikinci);
        idle(200);
        ilk.onReceiveValue("true");                            // 1. basış aslında bir kartı kapatmış
        ikinci.onReceiveValue("false");                        // 2. basışta kapatacak bir şey kalmamış
        assertFalse("kart kapandıysa ikinci basış çıkış sayılmaz", a.isFinishing());
        idle(1000);
        assertFalse(a.isFinishing());
        back(a);                                               // uyarıdan sonraki basış ise çıkar
        shadowOf(w).getLastEvaluatedJavascriptCallback().onReceiveValue("false");
        assertTrue(a.isFinishing());
    }

    @Test
    public void ikiHizliGeriYanitGelmeden() throws Exception {
        MainActivity a = kur().setup().get();
        WebView w = web(a);
        back(a);
        ValueCallback<String> ilk = shadowOf(w).getLastEvaluatedJavascriptCallback();
        idle(800);
        back(a);
        idle(200);
        ilk.onReceiveValue("true");                            // geç yanıt: uyarı geri alınır
        idle(800);                                             // 2. basışın zaman aşımı: yeniden yalnızca uyarır
        assertFalse(a.isFinishing());
        assertEquals(a.getString(R.string.back_again), ShadowToast.getTextOfLatestToast());
    }

    @Test
    public void gorunurkenKayipHemenKurulur() {
        ActivityController<MainActivity> c = kur().setup();
        MainActivity a = c.get();
        c.pause();                                             // duraklatılmış ama görünür (bölünmüş ekran, üstte iletişim kutusu)
        WebView w = web(a);
        assertTrue(shadowOf(w).getWebViewClient().onRenderProcessGone(w, kayip()));
        WebView yeni = web(a);
        assertNotNull("görünür pencere boş kalmaz", yeni);
        assertNotSame(w, yeni);
        assertEquals(START, shadowOf(yeni).getLastLoadedUrl());
        c.stop();
        assertTrue("arka plana geçince yeni sayfa da duraklatılır", shadowOf(yeni).wasOnPauseCalled());
        c.start().resume();
        assertSame(yeni, web(a));
        assertTrue(shadowOf(yeni).wasOnResumeCalled());
    }

    @Test
    public void yasamDongusu() throws Exception {
        ActivityController<MainActivity> c = kur().setup();
        MainActivity a = c.get();
        WebView w = web(a);
        c.pause();
        assertTrue(shadowOf(w).wasOnPauseCalled());
        c.stop().start().resume();
        assertTrue(shadowOf(w).wasOnResumeCalled());
        c.windowFocusChanged(false).windowFocusChanged(true);
        Configuration yeni = new Configuration(a.getResources().getConfiguration());
        yeni.orientation = Configuration.ORIENTATION_PORTRAIT;
        yeni.screenWidthDp = 360;
        yeni.screenHeightDp = 800;
        c.configurationChange(yeni);
        assertSame("yön değişiminde etkinlik yeniden kurulmaz", a, c.get());
        assertSame(w, web(c.get()));
        assertFalse(shadowOf(w).wasDestroyCalled());
        back(a);
        c.pause().stop().destroy();
        assertTrue(shadowOf(w).wasDestroyCalled());
        idle(2000);                                            // bekleyen geri zaman aşımı yok edilmiş etkinlikte çalışmamalı
    }

    @Test
    public void yenidenKurulum() {
        ActivityController<MainActivity> c = kur().setup();
        WebView eski = web(c.get());
        c.recreate();
        MainActivity a = c.get();
        assertNotNull(web(a));
        assertNotSame(eski, web(a));
        assertEquals(START, shadowOf(web(a)).getLastLoadedUrl());
    }

    /** API 30+ türleri yalnızca burada geçer. */
    static final class Yeni {
        static Drawable monochrome(AdaptiveIconDrawable d) {
            return d.getMonochrome();
        }

        static void checkBarsAndInsets(MainActivity a, ViewGroup root) {
            android.view.WindowInsetsController c = a.getWindow().getInsetsController();
            assertNotNull(c);
            assertEquals(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE, c.getSystemBarsBehavior());
            android.view.WindowInsets in = new android.view.WindowInsets.Builder()
                    .setInsets(android.view.WindowInsets.Type.statusBars(), android.graphics.Insets.of(0, 24, 0, 0))
                    .setInsets(android.view.WindowInsets.Type.navigationBars(), android.graphics.Insets.of(0, 0, 48, 0))
                    .setInsets(android.view.WindowInsets.Type.displayCutout(), android.graphics.Insets.of(80, 0, 0, 0))
                    .build();
            android.view.WindowInsets out = root.dispatchApplyWindowInsets(in);
            assertEquals(80, root.getPaddingLeft());
            assertEquals(24, root.getPaddingTop());
            assertEquals(48, root.getPaddingRight());
            assertEquals(0, root.getPaddingBottom());
            assertTrue(out.isConsumed());
            android.view.WindowInsets yok = new android.view.WindowInsets.Builder().build();
            root.dispatchApplyWindowInsets(yok);
            assertEquals(0, root.getPaddingLeft() + root.getPaddingTop() + root.getPaddingRight() + root.getPaddingBottom());
        }

        static void invokeTopBackCallback(MainActivity a) throws Exception {
            Object vri = View.class.getMethod("getViewRootImpl").invoke(a.getWindow().getDecorView());
            assertNotNull("pencere bağlı olmalı", vri);
            Object disp = vri.getClass().getMethod("getOnBackInvokedDispatcher").invoke(vri);
            Object cb = disp.getClass().getMethod("getTopCallback").invoke(disp);
            assertNotNull("kayıtlı geri çağrısı olmalı", cb);
            assertTrue("en üstteki geri çağrısı uygulamanınki olmalı: " + cb.getClass().getName(),
                    cb.getClass().getName().startsWith("app.uzayistasyonu.tur3b."));
            ((android.window.OnBackInvokedCallback) cb).onBackInvoked();
        }
    }
}
