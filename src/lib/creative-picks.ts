/**
 * Hand-picked, by eye. The archive is ordered by how good the ads look, not by how they tested:
 * production value, readability at feed size, and whether the first frames would stop a thumb.
 * The test numbers are still on every card; they just do not decide the order.
 */

/** Games, best-looking first. */
export const GAME_ORDER = [
  'Easy Climb',
  'Draw Protector',
  'Jelly World',
  'Commander Run',
  'Conquer States 3D',
  'Thief Chase',
  'Bridge Number',
  'Boxing Arena',
  'Hungry Shark',
  'Spider Stealth',
  'Colored Land',
  'Neon Run',
  'Squid Road',
  'Hero Land',
  'Run Thief',
  'Stretch & Multiply',
  'Buttons Merge',
  'Space Swordsman',
  'Idle Bubbles',
  'Back Together',
  'Spill Water',
  'Impossible Match',
  'Chicken Shift',
  'Little Spikes World',
]

/** The twelve that lead the archive, in this order. */
export const SHOWCASE = [
  'ckuz8laey10727951lvfkb3oxird', // Easy Climb · ECL_C4_V2_WW_VID_800x1000_15s
  'ckn05gnyp15074503cztyfn0lwpi', // Draw Protector · DWR_C2_V3_WW_VID_800x1000_14s
  'ckxa3leo610525481twd4zonoizz', // Conquer States 3D · CNQ_C1_V2_WW_VID_800x1000_15s
  'cleikibin03wj2k01ez109fi0', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_29s
  'cli4ktw0r06hlrd01gfj07o6n', // Commander Run · CRU_C1_V2_WW_VID_800x1000_23s
  'cl9zhhcxk009cyy01g4zo8536', // Thief Chase · TFH_C1_V1_WW_VID_800x1000_15s
  'ckvrv7gcn16264952fw7bbcnz8a9', // Hungry Shark · HSH_C1_V1_WW_VID_800x1000_12s
  'ckmv0q0dl143024925x40tb6y4cr', // Draw Protector · DWR_C3_V2_WW_VID_800x1000_15s
  'cljr4opk200gjv301xwqmmdjq', // Jelly World · JEL_C1_V1_WW_VID_800x1000_27s
  'ckxa3leoc10525671twd88q8bdfd', // Conquer States 3D · CNQ_C1_V3_WW_VID_800x1000_15s
  'cl2q2h5s87056001uws1hpxmsh', // Neon Run · NON_C1_V2_WW_VID_800x1000_14s
  'cleievkzw02l3xk01osrvm3yn', // Spider Stealth · S1S_C1_V1_WW_VID_800x1000_21s
]

/** Inside each game, these come first and in this order; anything unlisted follows by IPM. */
export const LOOKS_FIRST = [
  'ckuz8laey10727951lvfkb3oxird', // Easy Climb · ECL_C4_V2_WW_VID_800x1000_15s
  'ckuz8ladr10727571lvfepz8zcvx', // Easy Climb · ECL_C4_V1_WW_VID_800x1000_15s
  'ckuz8lahh10728521lvfldh3e040', // Easy Climb · ECL_C4_V4_WW_VID_800x1000_15s
  'ckuz8lah210728331lvfylo6829e', // Easy Climb · ECL_C4_V3_WW_VID_800x1000_15s
  'ckuz8laj310728711lvf4388x37h', // Easy Climb · ECL_C4_V5_WW_VID_800x1000_15s
  'ckuz8laec10727761lvfsie5ygnx', // Easy Climb · ECL_C4_V1_WW_VID_800x1000_13s
  'ckuz8lagm10728141lvfpn3hnf2s', // Easy Climb · ECL_C4_V1_WW_VID_800x1000_14s
  'ckn05gnyp15074503cztyfn0lwpi', // Draw Protector · DWR_C2_V3_WW_VID_800x1000_14s
  'ckmv0q0dl143024925x40tb6y4cr', // Draw Protector · DWR_C3_V2_WW_VID_800x1000_15s
  'ckn05gnyf15074403czt0kleldmq', // Draw Protector · DWR_C1_V3_WW_VID_800x1000_19s
  'ckmv0q0e4143027925x40t1lxqs7', // Draw Protector · DWR_C11_V2_WW_VID_800x1000_15s
  'ckmv0q0df143023925x4gfmi292d', // Draw Protector · DWR_C6_V2_WW_VID_800x1000_15s
  'ckmv0q0ea143028925x4m5dwfvqc', // Draw Protector · DWR_C5_V2_WW_VID_800x1000_15s
  'ckmv0q0d2143021925x4ezumh6pu', // Draw Protector · DWR_C7_V2_WW_VID_800x1000_15s
  'ckmv0q0eg143029925x4isuxrqy7', // Draw Protector · DWR_C10_V2_WW_VID_800x1000_15s
  'cl1es4sxj98646401zsuhhjqj3w', // Draw Protector · DWR_C1_V1_WW_VID_800x1000_14s
  'ckn79fsv135901037zci7te3gif', // Draw Protector · DWR_C1_V5_WW_VID_800x1000_20s
  'ckn79fsw035903037zcdax3sne9', // Draw Protector · DWR_C3_V4_WW_VID_800x1000_20s
  'cl1es4sy498648301zsirsra1wj', // Draw Protector · DWR_C3_V4_WW_VID_800x1000_20s
  'cljr4opk200gjv301xwqmmdjq', // Jelly World · JEL_C1_V1_WW_VID_800x1000_27s
  'cljr4otur00gnv3013mkia4pa', // Jelly World · JEL_C1_V1_WW_VID_800x1000_14s
  'cljr6d5pd00w1y801yqhfbv2x', // Jelly World · JEL_C1_V2_WW_VID_800x1000_15s
  'cljr4oz8x00vxy8011x2zc3py', // Jelly World · JEL_C1_V1_WW_VID_800x1000_15s
  'cljr6ddw300jqyb01m77g4539', // Jelly World · JEL_C1_V1_WW_VID_800x1000_13s
  'cli4ktw0r06hlrd01gfj07o6n', // Commander Run · CRU_C1_V2_WW_VID_800x1000_23s
  'cli4ktv3c0597qw01cybmvbe3', // Commander Run · CRU_C1_V2_WW_VID_800x1000_19s
  'cli4kts5704a3us01ga4r4892', // Commander Run · CRU_C1_V1_WW_VID_800x1000_16s
  'cli4ktu7h0252t101l5oaxfu3', // Commander Run · CRU_C1_V1_WW_VID_800x1000_23s
  'cli4ktugr06juuh01adb3gce0', // Commander Run · CRU_C1_V1_WW_VID_800x1000_20s
  'ckxa3leo610525481twd4zonoizz', // Conquer States 3D · CNQ_C1_V2_WW_VID_800x1000_15s
  'ckxa3leoc10525671twd88q8bdfd', // Conquer States 3D · CNQ_C1_V3_WW_VID_800x1000_15s
  'ckxa3leny10525291twd6zre6cas', // Conquer States 3D · CNQ_C1_V1_WW_VID_800x1000_15s
  'ckxa3lepy10526051twdlfkg0ulo', // Conquer States 3D · CNQ_C1_V6_WW_VID_800x1000_14s
  'ckxa3lepq10525861twdx1q9f1wv', // Conquer States 3D · CNQ_C1_V5_WW_VID_800x1000_14s
  'ckxa3lemn10525101twdunvij15v', // Conquer States 3D · CNQ_C1_V4_WW_VID_800x1000_14s
  'ckxa3lemf10524911twdkgiejphl', // Conquer States 3D · CNQ_C1_V3_WW_VID_800x1000_14s
  'cl9zhhcxk009cyy01g4zo8536', // Thief Chase · TFH_C1_V1_WW_VID_800x1000_15s
  'cl9zhhczm009oyy01bis34cx9', // Thief Chase · TFH_C1_V5_WW_VID_800x1000_15s
  'cl9zhhcyf009gyy01djabrg9c', // Thief Chase · TFH_C1_V1_WW_VID_800x1000_12s
  'cl9zhhcza009myy01yaxslu10', // Thief Chase · TFH_C1_V4_WW_VID_800x1000_15s
  'cl9zhhcy4009eyy0130l99cie', // Thief Chase · TFH_C1_V1_WW_VID_800x1000_22s
  'clf2uhon3012axr01trodqf6y', // Bridge Number · BNR_C1_V1_WW_VID_800x1000_28s
  'clf2ts0gu01vjxa01kodjjh1a', // Bridge Number · BNR_C1_V3_WW_VID_800x1000_23s
  'clf2trztq016xwv01jqqs1wi4', // Bridge Number · BNR_C1_V2_WW_VID_800x1000_23s
  'clf2uwixe01xixa01mn6r4tgh', // Bridge Number · BNR_C1_V1_WW_VID_800x1000_24s
  'cleikibin03wj2k01ez109fi0', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_29s
  'cleikibic03wh2k014ietbvpd', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_28s
  'cleikibhg03wb2k01cusefddv', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_20s
  'cleikibhr03wd2k01b1zvwg7f', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_18s
  'cleikibh203w92k01i6a7v3x0', // Boxing Arena · B63_C1_V1_WW_VID_800x1000_14s
  'ckvrv7gcn16264952fw7bbcnz8a9', // Hungry Shark · HSH_C1_V1_WW_VID_800x1000_12s
  'ckvrv7gcd16264762fw7bd8q7334', // Hungry Shark · HSH_C1_V2_WW_VID_800x1000_14s
  'ckvrv7gav16264572fw7d9fvfpws', // Hungry Shark · HSH_C1_V1_WW_VID_800x1000_14s
  'ckvrv7gej16265522fw78he874wr', // Hungry Shark · HSH_C1_V5_WW_VID_800x1000_14s
  'cleievkzw02l3xk01osrvm3yn', // Spider Stealth · S1S_C1_V1_WW_VID_800x1000_21s
  'cleievkz602kxxk0119czdbik', // Spider Stealth · S1S_C1_V1_WW_VID_800x1000_14s
  'cleievkyy02kvxk01dijlvuel', // Spider Stealth · S1S_C1_V1_WW_VID_800x1000_15s
  'cleievkzg02kzxk01r8cf94ym', // Spider Stealth · S1S_C1_V1_WW_VID_800x1000_18s
  'cl80f205u80708301y8rr6by05x', // Colored Land · C45_C3_V2_WW_VID_800x1000_14s
  'cl80f205n80706101y864kzqrgw', // Colored Land · C45_C3_V1_WW_VID_800x1000_13s
  'cl80f206b80712701y80hk7l4q1', // Colored Land · C45_C3_V1_WW_VID_800x1000_11s
  'cl7ue60m1283632010qsgqaa9st', // Colored Land · C45_C2_V2_WW_VID_800x1000_19s
  'cl78pszc914398001yj2qc230xu', // Colored Land · C45_C1_V1_WW_VID_800x1000_28s
  'cl2q2h5s87056001uws1hpxmsh', // Neon Run · NON_C1_V2_WW_VID_800x1000_14s
  'cl2q2h5st7059801uwm87xg859', // Neon Run · NON_C1_V1_WW_VID_800x1000_15s
  'cl2q2h5rw7054101uwy9743u7j', // Neon Run · NON_C1_V1_WW_VID_800x1000_19s
  'ckufwfdgv73400726u42jeei6go', // Squid Road · SDO_C1_V3_WW_VID_800x1000_15s
  'ckufwfdia73402626u4uunka3dw', // Squid Road · SDO_C1_V1_WW_VID_800x1000_16s
  'ckufwfdga73396926u4n5tcjbx2', // Squid Road · SDO_C1_V2_WW_VID_800x1000_15s
  'cl1q63gn4103718401ywfzytj4f2', // Hero Land · HDH_C1_V1_WW_VID_800x1000_13s
  'cl1q63gne103720301ywldf5wfus', // Hero Land · HDH_C1_V2_WW_VID_800x1000_15s
  'cl1q63gmc103712701ywn4acblue', // Hero Land · HDH_C1_V1_WW_VID_800x1000_15s
  'cl38wywx767972301y97e8imt2i', // Run Thief · RUT_C1_V4_WW_VID_800x1000_15s
  'cl38wywws67970401y9mrnyq09n', // Run Thief · RUT_C1_V3_WW_VID_800x1000_15s
  'cldk9r71200tnwx01seb840lj', // Stretch & Multiply · ST5_C1_V1_WW_VID_800x1000_27s
  'cldk9r71j00tpwx01trabfh2z', // Stretch & Multiply · ST5_C1_V2_WW_VID_800x1000_26s
  'cldk9r6y300tbwx01i50vm3m6', // Stretch & Multiply · ST5_C1_V1_WW_VID_800x1000_17s
  'cldk9r70500tjwx01q164na3y', // Stretch & Multiply · ST5_C1_V1_WW_VID_800x1000_29s
  'cldk9r6yp00tdwx01x55czx0p', // Stretch & Multiply · ST5_C1_V1_WW_VID_800x1000_21s
  'cl979uvba87124901x1gfas9dl3', // Buttons Merge · B32_C1_V1_WW_VID_800x1000_21s
  'cl979uv9e87116101x1uv1qfz1i', // Buttons Merge · B32_C1_V1_WW_VID_800x1000_15s
  'cl979uvc487129301x1jzwgylqb', // Buttons Merge · B32_C1_V5_WW_VID_800x1000_15s
  'cl979uvbp87127101x1vxhpq0nl', // Buttons Merge · B32_C1_V1_WW_VID_800x1000_27s
  'ckwj1o7xx4343161swmr4gf5rjf', // Space Swordsman · SRD_C1_V2_WW_VID_800x1000_14s
  'ckwj1o7x24342781swmvtivlgrr', // Space Swordsman · SRD_C1_V1_WW_VID_800x1000_14s
  'ckwj1o7xj4342971swmr536shph', // Space Swordsman · SRD_C1_V2_WW_VID_800x1000_15s
  'clnub7vbj00enwg01i8u777ha', // Idle Bubbles · IBU_C1_V2_WW_VID_800x1000_27s
  'clnub7veu00eowg01fw2gdsib', // Idle Bubbles · IBU_C1_V2_WW_VID_800x1000_29s
  'cl0tg52il13088101sptqtacocn', // Back Together · BKO_C1_V2_WW_VID_800x1000_24s
  'cl0tg52hs13080501spa9uesgft', // Back Together · BKO_C1_V1_WW_VID_800x1000_13s
  'cl28x6zwt486501vhyq2sgvq0', // Spill Water · S51_C2_V1_WW_VID_800x1000_12s
  'cl28x6zx7488401vh22euwsux', // Spill Water · S51_C2_V1_WW_VID_800x1000_14s
  'cl3fvyouj22382301x2uvw911wt', // Impossible Match · IMA_C1_V1_WW_VID_800x1000_20s
  'cl3fvyou522380401x25ua232z2', // Impossible Match · IMA_C1_V3_WW_VID_800x1000_15s
  'cl2a7utbw1860201vwvqvmzl96', // Chicken Shift · CNH_C1_V3_WW_VID_800x1000_14s
  'cl2a7utcc1862101vwvu7fvwa4', // Chicken Shift · CNH_C1_V1_WW_VID_800x1000_15s
  'ckyk9u5nz30136323vxa42edh3m', // Little Spikes World · LIS_C1_V1_WW_VID_800x1000_14s
]
