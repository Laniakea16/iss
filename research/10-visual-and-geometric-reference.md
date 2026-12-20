# Visual and geometric reference for the 3D ISS model (exterior and interior)
_Topic 10 - researched 2026-12-20_

NOTE ON EVIDENCE QUALITY: WebSearch worked but returns short summaries, and NASA/Wikipedia pages could not be fetched. Only items with a source seen in a tool result are stated as claims. Many geometry/colour details needed for the model could NOT be verified; they are listed as "modelling assumptions" in the Unverified section and must not be shown on info cards without a further source.

## Key facts

### Orientation and overall size
[C1] The ISS nominal attitude is "+XVV +ZLV": the station X axis points along the velocity vector and the Z axis toward nadir (Earth). In the LVLH frame, Z points to Earth's centre, Y is opposite the orbit normal, X is along velocity. - Sources: [S1], [S2] - Confidence: medium
[C2] A third-party code library (citing an ESA reference) lists Harmony's forward port on +X, Harmony's nadir port on +Z (nadir), and Unity's starboard port on -Y. Treat as secondary; no Zvezda-aft entry was found. - Sources: [S1] - Confidence: low
[C3] NASA gives the Integrated Truss Structure length as 108.5 m (356 ft) across the extended solar arrays; the truss itself 94 m (310 ft) in NASA's facts page; Wikipedia infobox gives overall length 109 m. - Sources: [S3], [S4], [S5] - Confidence: medium
[C4] Pressurized volume: NASA facts page 1,005 m3 (35,491 ft3); the Canadian Space Agency FAQ gives 932 m3. Sources conflict (different definitions likely). - Sources: [S4], [S6] - Confidence: low
[C5] Assembly order of the truss: Z1 (Oct 2000), P6 on top of Z1 (Dec 2000), S0 mounted on top of Destiny (Apr 2002). P6 was moved from Z1 to the P5 end of the port truss in October 2007. S0 is the junction that routes truss utilities to pressurized modules via umbilicals. - Sources: [S7] - Confidence: medium

### Module dimensions (source-supported)
[C6] Zarya: about 12.56 m long, 4.1 m diameter (one source lists 12.99 m; likely a different basis). - Sources: [S8] - Confidence: medium
[C7] Unity (Node 1): about 5.47 m long, 4.57 m diameter (another source: 5.5 m x 4.3 m). - Sources: [S8] - Confidence: medium
[C8] Zvezda: 13.1 m long, 4.2 m (13.5 ft) main-body diameter (NASA quick facts agree: 43 ft x 13.5 ft). - Sources: [S8], [S9] - Confidence: medium
[C9] Harmony (Node 2): 6.7 m long (6706 mm), 4.48 m diameter; NASA states 22 ft x 14 ft. - Sources: [S8], [S10] - Confidence: medium
[C10] Columbus: about 7 m long and 4.5 m diameter. - Sources: [S8] - Confidence: medium
[C11] Destiny, Kibo, Quest, Tranquility, Poisk, Rassvet, Nauka, Prichal dimensions were not returned by any search (see Unverified). - Sources: [S8] - Confidence: high (that they were not found)

### Solar arrays, power, iROSA
[C12] Each original solar array wing is described as about 115 ft (about 35 m) long. Retracted, a wing packs into a box 51 cm high and 4.57 m long. The widely quoted width (about 12 m) was NOT confirmed. - Sources: [S3] - Confidence: medium
[C13] SARJ (Solar Alpha Rotary Joint) belongs to the P3 and S3 segments; the Beta Gimbal Assembly (BGA) belongs to the P4 and S4 photovoltaic modules. Dimensions not found. - Sources: [S3] - Confidence: medium
[C14] Radiators were delivered with S1, P1 (thermal radiator truss segments) and with the P3/P4, S3/S4, S6 photovoltaic modules, per NASA. The ammonia photovoltaic radiator (PVR) is listed by one NASA document as 3.12 m x 13.6 m (10.24 ft x 44.62 ft) - this may be per-panel or per-PVR; unconfirmed which. - Sources: [S3], [S7] - Confidence: low
[C15] iROSA (ISS Roll-Out Solar Array): total of eight units, completed in late 2026. Units 1-6 were installed 2021-2023; the 7th unit went on channel 2A on 2026-10-29 (Menon and Kutryk spacewalk); the 8th and final unit on channel 3B on 2026-11-05. Station power rises from about 160 kW to about 215 kW. - Sources: [S11], [S12], [S13] - Confidence: medium (NASA blog for the 7th; the 8th from secondary sites; one site gives a conflicting 2025 date, rejected)
[C16] iROSA are mounted on top of / in front of the older arrays (example: one installed over the old 1B array on S6, June 2023). Brackets on P6 mast cans for channel 2A were installed 2026-03-18 (Meir and Williams, per one source). - Sources: [S14] - Confidence: low-medium
[C17] The full channel list (1A,1B,2A,2B,3A,3B,4A,4B) for the first six units was not confirmed; one source says a 2021 unit went on 3A on S4 and 1A on S4 got an upgraded unit. - Sources: [S14] - Confidence: low

### Robotics and external payloads
[C18] Canadarm2: CSA data sheet gives 17 m length, 7 joints (3 shoulder, 1 elbow, 3 wrist); mass 1,497 kg (data sheet) vs 1,641 kg (Nuts and Bolts page). The 17.6 m figure (fully extended) is from NASA 2001 / Wikipedia. - Sources: [S15], [S16] - Confidence: medium
[C19] Dextre: NASA lists 11.4 ft (about 3.5 m) length, 3,664 lb. - Sources: [S17] - Confidence: medium
[C20] Mobile Base System: NASA 18.5 x 14.6 x 9.4 ft; CSA 5.7 x 4.5 x 2.9 m; rides on truss rails. - Sources: [S17] - Confidence: medium
[C21] Four ELCs (ExPRESS Logistics Carriers) are attached to the truss, 2 payload sites each (8 total). - Sources: [S18] - Confidence: medium
[C22] Kibo Exposed Facility is an external platform outside the pressurized module, payloads are passed through Kibo's airlock and installed by the robotic arm; capacity up to 10 JEM-EF payloads. - Sources: [S18], [S19] - Confidence: medium
[C23] Bartolomeo (commercial platform) offers 12 external sites on the forward-facing (ram) side of Columbus; Columbus External Payload Facility has 4 sites. - Sources: [S18] - Confidence: medium

### Cupola
[C24] Cupola: six trapezoidal side windows plus one circular top window 80 cm in diameter (largest window flown); about 2 m diameter, 1.5 m high, 1.6 t aluminium structure. Wikipedia lists 2.95 m diameter (conflicts; ESA preferred). - Sources: [S20] - Confidence: high (windows), medium (size)
[C25] Cupola is on Tranquility's Earth-facing (nadir) port; it launched on the forward port and was moved by Canadarm2. - Sources: [S20] - Confidence: high

### Docking ports 2026
[C26] Snapshot (orbital tracker, 2026-12-17, single source, unconfirmed): Harmony forward - Crew Dragon "Grace" (since 2026-10-01); Harmony zenith - empty; Unity nadir - Cygnus NG-25 (since 2026-12-01); Rassvet nadir - Progress MS-36 (2026-11-26); Poisk zenith - Progress MS-35 (2026-09-19); Prichal nadir - Soyuz MS-29 (2026-07-14); Zvezda aft - Progress MS-34 (2026-04-28). Crew-12 docked 2026-02-14 and undocked 2026-10-07. - Sources: [S21] - Confidence: low
[C27] In December 2025 all eight docking ports were occupied simultaneously for the first time (NASA, via Space.com and The Register). - Sources: [S22] - Confidence: medium

### Visiting vehicles
[C28] Soyuz MS: width 2.72 m, solar array span 10.7 m, launch mass about 7,290 kg, pressurised volume about 7.5 m3; Crew Dragon about 9.3 m3 pressurised. Lengths were not confirmed. - Sources: [S23] - Confidence: low-medium
[C29] Cargo Dragon 2 hatch opening is 31 in (79 cm) wide and cannot pass an ISPR rack (41.3 in, 105 cm wide). - Sources: [S24] - Confidence: medium

## For the 3D model (where things are and what they look like)

[C30] Hatches: US radial CBM hatch has a 50 in (about 127 cm) wide opening (one source also lists a 30 in hatch). Russian hatch diameter of about 80 cm NOT confirmed. - Sources: [S24] - Confidence: medium
[C31] ISPR (International Standard Payload Rack) exterior: about 41.3-41.5 in wide (105 cm), about 79 in (about 2.0 m) tall, 33 in (about 84 cm) deep. - Sources: [S24] - Confidence: medium
[C32] Cargo Transfer Bag (CTB): single CTB about 50 x 42 x 25 cm; also half, double and triple sizes; Nomex fabric with internal dividers, zipper and mesh restraint. Tare masses: half 1.0 kg, single 1.81 kg, double 2.04 kg, triple 2.81 kg. Colour not confirmed. - Sources: [S25] - Confidence: medium
[C33] Crew quarters: seven permanent sleeping pods as of 2021 - four in Harmony, one in Columbus (US), two in Zvezda, plus one more Russian in Nauka (Wikipedia). NPR: each is about "the size of a phone booth". Occupants store belongings, use a laptop and sleep floating in a sleeping bag. Exact dimensions not confirmed. - Sources: [S26], [S27] - Confidence: medium
[C34] Zvezda has two permanent kayutas (sleep cabins) for two crew; the Russian toilet sits in a cubicle with separate liquid and solid waste paths. The US Waste and Hygiene Compartment hardware was designed to fit a standard rack envelope in Node 3 (Tranquility). - Sources: [S28] - Confidence: medium
[C35] ARED: two 200 mm (8 in) vacuum cylinders provide nearly constant load; a flywheel coupled to the lift bar via a gear rack simulates inertia; loads up to 2,700 N on bar and 670 N on cable; replaced iRED in 2009. - Sources: [S29] - Confidence: high
[C36] Interior lighting: Solid State Lighting Assembly (SSLA) LED fixtures (installed from 2016) replaced the general luminaire assembly; three spectral modes controlling blue content, dimmable. Quoted colour temperatures: 6500 K (phase-shift/cool), 4500 K (neutral default), 2700 K (warm, end of day) - sources not fully consistent. A pre-sleep spectrum keeps blue low. - Sources: [S30], [S31] - Confidence: medium

## For the info cards (audience-friendly details, striking numbers, good stories)

[C37] The Cupola's 80 cm round window is the largest window ever flown in space. - Sources: [S20] - Confidence: high
[C38] ISS interior colour matters physiologically: NASA research found colour brightness can give crew body-orientation cues; lighting countermeasures (blue-enriched/dimmed) are used against circadian misalignment. - Sources: [S31], [S32] - Confidence: medium
[C39] ISS power was upgraded about 30% by the iROSA programme, finished 2026-11-05 after a five-year push. - Sources: [S13] - Confidence: low-medium
[C40] Pre-2021 ISS had too few beds; "eighth"/"Nauka" cabin added in 2021 (NPR). - Sources: [S27] - Confidence: low

## Unverified / conflicting / open questions

- Forward/aft layout (Zvezda aft, Zarya/Unity/Destiny/Harmony chain, Harmony forward Dragon port, Zenith/nadir port assignments, Z1/S0 etc. directions): only partly corroborated (C1-C2, C25-26). The full module-by-module "attached to what, in which direction" table was not obtained. Use [S3]/[S5] ITS diagram and NASA "Elements" PDF [S8] when available.
- Truss segment lengths (S1, P1, S3/S4, P3/P4, S5, P5, S6, P6), diameters and the DLR table values (13.70 / 3.90 / 73.20 / 10.70): column headings unknown; not used.
- Solar array wing width (about 12 m), iROSA size (commonly cited about 18 m x 6 m), radiator panel count/size/colour, array colours (front dark blue/black cells, back colour), SARJ/BGA sizes: NOT confirmed.
- Hatch Russian 80 cm; Destiny/Kibo/Quest/Tranquility/Nauka/Prichal sizes; rack face and standoff geometry; free corridor width; colours of handrails, seat tracks, fabric; locations of lights; Russian-segment colour scheme; portraits wall; WHC cabin shape; T2/CEVIS/MELFI/MSG/Veggie/EMU/CMRS/Astrobee/PBA details: NOT confirmed by any search. Do not show as fact.
- Exterior colours (white debris shields, golden foil, grey/white Russian modules, truss colour): not confirmed; modelling assumption only.
- Vehicle dimensions: Crew Dragon, Soyuz MS length, Progress MS, Cygnus XL, HTV-X not confirmed.
- Docking port snapshot (C26) from a single tracker site; conflicting with the Dec 2025 configuration; verify against NASA before display.
- iROSA completion date: NASA/secondary sources say 2026-11-05; one site says 2025 (rejected). Power start value 160 kW vs 152 kW conflicting.
- Canadarm2 length 17 m (CSA) vs 17.6 m (NASA 2001); mass 1,497 vs 1,641 kg.
- Several 2026 items (spacewalks, docking snapshot) come from secondary sites; I could not independently confirm.
- Two ARED/CEVIS/T2 searches: the first returned irrelevant results, so T2 and CEVIS got no data.

## Sources

[S1] SatelliteCameraViewer.ISSAttitude (ReadTheDocs) / NASA ISS Handbook YVV-ZLV-TEA - https://satellite-camera-viewer.readthedocs.io/en/latest/SatelliteCameraViewer.ISSAttitude/ ; https://gipoc.grc.nasa.gov/pims/pimsdocs/public/ISS Handbook/hb_qs_vehicle_YVV_ZLV_TEA_Attitude.pdf
[S2] ISS Coordinate System - https://random-restart.vercel.app/Aerospace/ISS-Coordinate-System
[S3] Integrated Truss Structure - Wikipedia / NASA ITS diagram - https://en.wikipedia.org/wiki/Integrated_Truss_Structure ; https://www.nasa.gov/image-article/integrated-truss-structure-diagram/
[S4] NASA Space Station Facts and Figures - https://www.nasa.gov/international-space-station/space-station-facts-and-figures/
[S5] International Space Station - Wikipedia - https://www.wikipedia.org/wiki/Iss
[S6] CSA ISS FAQ - https://asc-csa.gc.ca/eng/iss/information-kit/faq.asp
[S7] NASA ISS Systems overview (PVTCS) - https://webarchive.library.unt.edu/eot2008/20080917150037/http://www.nasa.gov/pdf/167129main_Systems.pdf ; https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf
[S8] NASA ISS Elements - https://webarchive.library.unt.edu/eot2008/20080917150037/http://www.nasa.gov/pdf/167120main_Elements.pdf ; DLR Data and modules https://www.dlr.de/en/research-and-transfer/projects-and-missions/iss/data-and-modules
[S9] NASA Zvezda page - https://www.nasa.gov/international-space-station/zvezda-service-module/
[S10] NASA Harmony page - https://nasa.gov/international-space-station/harmony-module
[S11] NASA Space Station blog 2026-10-29 - https://www.nasa.gov/blogs/spacestation/2026/10/29/spacewalkers-install-roll-out-solar-arrays-for-power-generation/
[S12] NovA mAInd article (eighth iROSA) - https://nova-maind.com/articles/1283 ; NASASpaceFlight https://www.nasaspaceflight.com/2026/11/final-irosa-install-iss/
[S13] TechTimes 2026-11-05 - https://www.techtimes.com/articles/330089/20261105/iss-solar-array-upgrade-complete-nasa-installs-final-panel-five-year-push-that-raised-station.htm
[S14] Roll Out Solar Array - Wikipedia - https://en.wikipedia.org/wiki/Roll_Out_Solar_Array
[S15] CSA Canadarm2 data sheet - https://www.asc-csa.gc.ca/eng/iss/canadarm2/data-sheet.asp
[S16] CSA Nuts and Bolts of Canadarm2 - https://asc-csa.gc.ca/eng/iss/canadarm2/nuts_bolts.asp
[S17] NASA Mobile Servicing System; CSA Mobile Base - https://www.nasa.gov/international-space-station/mobile-servicing-system/ ; https://www.asc-csa.gc.ca/eng/iss/mobile-base/
[S18] NASA ISS External Payload Accommodations - https://explorers.larc.nasa.gov/HPSMEX/SMEX/pdf_files/ISS-External-Payload-Accommodations.pdf ; Bartolomeo eoPortal https://eoportal.org/satellite-missions/iss-bartolomeo
[S19] JAXA Kibo EF - https://humans-in-space.jaxa.jp/en/biz-lab/experiment/facility/ef/
[S20] ESA Cupola - https://www.esa.int/Our_Activities/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola ; Wikipedia https://en.wikipedia.org/wiki/Cupola_(ISS_module)
[S21] Orbital Radar ISS Modules (docking snapshot) - https://orbitalradar.com/satellites/iss-modules
[S22] The Register 2025-12-03 - https://www.theregister.com/offbeat/2025/12/03/iss-hits-rare-full-house-as-all-eight-docking-ports-ocupado/2126218 ; Space.com https://www.space.com/space-exploration/international-space-station/for-the-1st-time-ever-8-spacecraft-are-docked-to-the-international-space-station
[S23] Soyuz MS - Wikipedia; orbitalradar - https://en.wikipedia.org/wiki/Soyuz_MS ; https://orbitalradar.com/spacecraft/soyuz-capsule
[S24] ISPR - Wikipedia; NASA ISS Elements; NASA NTRS 20140010107 - https://en.wikipedia.org/wiki/International_Standard_Payload_Rack ; https://ntrs.nasa.gov/api/citations/20140010107/downloads/20140010107.pdf
[S25] NASA NTRS 20160002631 (CTB) - https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf
[S26] Habitation Module - Wikipedia (crew quarters count) - https://en.wikipedia.org/wiki/Habitation_Module ; ESA photo https://www.esa.int/ESA_Multimedia/Images/2021/05/Thomas_Pesquet_in_crew_quarter
[S27] NPR 2021-04-22 - https://www.npr.org/2021/04/22/989607677/international-space-station-about-to-get-crowded-and-its-running-out-of-beds
[S28] NASA NTRS 20100042177 (ISS habitat); ESA WHC - https://ntrs.nasa.gov/citations/20100042177 ; https://www.esa.int/Our_Activities/Human_Spaceflight/Node-3_Cupola/Waste_and_Hygiene_Compartment
[S29] NASA NTRS 20060028227 (ARED); ESA ARED - https://ntrs.nasa.gov/citations/20060028227 ; https://www.esa.int/Our_Activities/Human_Spaceflight/Node-3_Cupola/advanced_Resistive_Exercise_Device
[S30] NASA NTRS 20160005080 (SSLA) - https://ntrs.nasa.gov/citations/20160005080
[S31] Lighting countermeasures for sleep disruption - PubMed 27607152 - https://pubmed.ncbi.nlm.nih.gov/27607152/
[S32] NASA NTRS 19900004615 (colour cues for orientation) - https://ntrs.nasa.gov/citations/19900004615
