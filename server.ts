import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- MOCK DATABASE ---
  const branches = [
    { id: 'b1', name: 'Sukamenak' },
    { id: 'b2', name: 'BTC' },
    { id: 'b3', name: 'Gerlong' },
    { id: 'b4', name: 'Mekarwangi' },
    { id: 'b5', name: 'Cimahi' },
  ];

  const promoTags = [
    { id: 'p1', name: 'No Promo', active: true },
    { id: 'p2', name: 'Flyer', active: true },
    { id: 'p3', name: 'Instagram', active: true },
    { id: 'p4', name: 'TikTok', active: true },
    { id: 'p5', name: 'WhatsApp Blast', active: true },
    { id: 'p6', name: 'Referral', active: true },
    { id: 'p7', name: 'Discount Campaign', active: true },
    { id: 'p8', name: 'Buy 1 Get 1', active: true },
    { id: 'p9', name: 'Membership', active: true },
    { id: 'p10', name: 'Branch Event', active: true },
    { id: 'p11', name: 'Food Delivery App', active: true },
    { id: 'p12', name: 'Influencer / KOL', active: true },
  ];

  let users = [
    { id: 'u1', name: 'Admin User', email: 'admin@mcdonat.com', password: 'password123', role: 'admin', branchId: null, active: true },
    { id: 'u2', name: 'Cashier Sukamenak', email: 'sukamenak@mcdonat.com', password: 'password123', role: 'cashier', branchId: 'b1', active: true },
    { id: 'u3', name: 'Cashier BTC', email: 'btc@mcdonat.com', password: 'password123', role: 'cashier', branchId: 'b2', active: true },
    { id: 'u4', name: 'Cashier Gerlong', email: 'gerlong@mcdonat.com', password: 'password123', role: 'cashier', branchId: 'b3', active: true },
    { id: 'u5', name: 'Cashier Mekarwangi', email: 'mekarwangi@mcdonat.com', password: 'password123', role: 'cashier', branchId: 'b4', active: true },
    { id: 'u6', name: 'Cashier Cimahi', email: 'cimahi@mcdonat.com', password: 'password123', role: 'cashier', branchId: 'b5', active: true },
  ];

  const rawCustomerData = `,6285156569571
.,62895359450883
aan,6285156272235
abdul,6282123074094
abil,62895384137709
aca,6285718735800
acip,82298900961
adam,6282215426903
adam,6282125640210
ade,6285133533305
adel,6281220075652
adel,6285157964412
adel,6288971820847
adi,6285724348165
adiba,628720023274
adinda,6289676583088
adip,6282119372335
adre,6283173468042
afdan,6285600766242
afifah,6285881126140
afra,6281316451340
ageng,628985284953
ageung,628818353246
Agista,6281286903044
agung,6281211318725
agus,628257870050
aida,6287810323477
aida,6282115333506
aila,6285120069161
aini,6285749781241
aira,6282316506021
aira,6289512070406
aira,6282318108090
airin,6283116993417
Aisyah,6282119040260
ajeng,628989217747
aji,6286395755953
akbar,6285133168417
ale,62882002239273
ale,6287870662245
alfi,6285256403224
alfin,6285700641808
algi,6282118143207
alia,6281285335878
alie,6282121499346
alika,628818297372
alinea,6289673164407
Alisa,6287877803388
alissya,6285283136991
aliya,62859533922568
Almira,6289669100575
alya,6282119259720
amanda,6289696420232
amel,62895400174135
amel,6289515232432
amel,6285975403710
amelia,628388262369
amira,62852212229220
ana,6287822541754
andin,628514629952
andini,6281411074831
ane,6281999853621
aneu,6286321458789
angga,6285175460722
ani,6282118054316
anin,6281395310085
anin,6287733977115
anin,6285875090187
anisa,628881106562621
anisa,62813312654798
anisa,628388262316
anisa,6289696831316
anna,6283811898673
anna,6281247379713
anne,6285795022086
anzilni,62895375469834
aqila,6281211657955
aqila,6281521270274
ara,6285720175433
aran,6281779922973
arci,6285860642327
arini,6289660956832
aripin,6282361999764
arisa,6282225122359
arisa,6287877803389
arlika,62895410233256
arsyi,6281912622420
asifa,6282120701630
asri,6282115621637
ati,6285559738710
atik,6281809097867
ativa,6282171251760
ativa,6289667973898
aul,6283113043821
aul,6283866974869
aulia,6285777462617
aura,6285778977264
aura,6288276470112
aura,6289650997146
aurel,6281288806784
auri,6281221405144
awa,628811858527
awa,6282384329723
awa,6282261395973
awa,6281295936694
awaliyah,6281246635443
aya,628118822337
aya,628191116300
ayesa,628112349373
ayla,6285759641415
ayu,6287824930390
ayu,628558010361
ayya,6281394557749
azmi,6285850603169
azni,6281382633732
azrin,6288801873057
azrina,6285780256246
azstri,6285659500406
bela,6285280238899
bella,62895700806490
bia,6285221401149
bica,6288901493588
bilqis,6289508326404
bilqis,628219744366
bintang,6285295754283
blues,6282124222376
brelian,6281947173477
bu eni,6285222089114
caca,62895339045747
caca,6287847563059
Caca,6287347563059
caca,6285703177861
caca,6283137579641
cara,6282388288754
carla,6281214900600
ceha,628888202213
cela,6282179994663
Chelsea,6282128908323
cia,6289612051613
cika,6287833596273
cilla,6281297767616
cipa,6285797162416
cucu,6285795037181
dalu,628118189898
damania,628114218679
danis,6281281917940
dara,6282295707771
davina,628951589828
daviv,6282112309046
dea,62895344566262
dea,6285966218979
dea,628579496389
dea,6289953551331
dea,6285341984528
deby,6282295506946
dede,6283142699366
dede,6282116778186
defi,6289687796189
dela,6281514536869
dela,6282125547274
delia,6289698964620
delya,6285186863105
deni,6288706395654
desani,6281511124131
desi,628817867384
desi,6289695225018
desi,6285870466104
desi,6281573694885
deswinta,6285719938853
detia,6281908667496
devina,6281398235190
dewa,6285795638965
dewi,6289671167348
dewi,628572289639
dewi,6281380079324
dewi,6288512305966
dian,6281221369219
dian,6281226173922
dian,6288293445518
dian,6283184447067
diana,6285795021424
diana,6289534229679
dila,62887733641
dila,6285722967923
dina,6281213082690
dina,6282276549490
dini,628587254189
dini,6283844626577
dini,6285322249614
dipa,6285793806402
dita,6285881333076
dito,6285887701688
diva,6285794056585
diva,6281297241212
diya,62895358420606
dumah,6282219648685
dwi,6285342822228
dwi,62888294012096
eca,6285692126890
eca,6285559215570
ega,6285798971623
eka,6285272304249
eka,6285720891636
eli,62895345976713
elia,6285781042357
elis,6282123833343
elita,6289677627963
elpan,6289659686479
elsa,6282125882308
elsa,6289530825709
emil,6281318398265
enjang,6281223857220
erika,6281546939859
erika,6281285761154
erlin,6285159240603
erna,6281617829202
euis,6283820434414
eva,6287822873611
eva,6281299473027
eva,6285187240749
eva,6285161073790
Evi,6281283799887
ezra,6282115144040
fahmi,6283174678105
fairus,6288211819881
faisal,6289581912727
faiz,6285659248657
faiz,6285155324311
faizal,6289630981413
fami,6285871581647
fara,6282284574085
fara,628588696325
faras,62895340012818
faren,6281210014284
farhan,6282258255699
farida,62895802663232
FATIA,62895604100007
fatia,6281394569288
fatin,6282169364481
faulis,6283108227295
febrian,628976240794
feby,6289530076354
fikri,6285157337875
fira,6285899660154
fira,62882000052424
fira,6281546434999
fira,6281905686534
fitra,6285774768143
fitri,62896810491010
Fitri,6288220326162
fitri,6281936177688
fitri,6289550962794
fungki,6289623634240
gabriel,6289504492473
garet,628152061335
gege,6288229179604
gifni,6283878349045
gina,6287771566066
gina,6281282354625
gio,62887745567853
gipa,6282320307978
gita,6282124675541
gray,6281573802075
hafiz,6281324834775
haidar,6281292675390
halimah,628111119385
han,628112281208
hana,62895391656168
hana,6283120887804
hanan,6281572594157
hane,6289647154452
hanifah,6285703964550
hansa,6285880697610
hansa,6287886157482
hasna,628967149967
haura,6289650997145
haya,6281224735408
helmi,6282297772559
heni,6285624574514
Hilman,6282246516522
hilmi,6282116866970
husiana,628575549539
husnul,6282117987409
ian,6281935571287
ian,6281324384677
ibah,628315322268
ica,6287701877878
ica,6282116331279
ica,6282116331297
ica,6281111112809
ida,6283816343483
ika,6285795434438
ikram,6281368509493
ila,6281320333678
ila,6287706424337
ilona,6281912313275
ilza,6281363802675
ima,6288222149735
imam,628999095211
ina,6281261849905
inda,6287776270203
indah,6282180740919
indah,62858721331563
indah,6287872762450
indah,6285158511427
indi,6281293799161
indi,6283150137667
indira,6282159084153
indy,6281293299164
inka,6283816935544
intan,6289523890802
intan,62851580132855
intan,6285244141493
intan,6285774414244
inu,6281281744736
iqmal,628987836409
Ira,6285973198883
ira,6282352101860
Ira,6282127722329
iren,6289678393344
irene,6287848728928
irma,6289504145139
isel,6283173164587
isma,6283798715967
ista,6285156600620
iwa,6285162537662
iwa,6285162537661
jais,6281295736569
jelita,628191864720
jeni,6283170118461
jesika,6283114524593
jihan,6289657600579
jingga,6288224327691
jingga,6288200287518
joan,6281254326010
joyy,6282211090306
july,6288213972182
kamila,6281281014300
kanaya,6281293769112
kangzar,628562288268
kansha,6287886157485
kanza,628221443908
kartia,6281802623861
kayla,6289604681925
kayla,6289604689225
kayla,6288280954869
kenzo,628882034314
key,62895337850268
keysa,6285794540961
Keysha,6285879156463
kezia,6281284070250
kia,628880898233
kia,6281546531828
kia,6285814226672
kia,6285794347423
laela,6285723901416
lafadia,6285724493019
lala,6285315621465
lalda,6281348797011
laura,6288219808354
laura,6285793437397
leni,6288802026740
lestari,628882274021
lia,6282180231386
lia,6281221864434
lili,6281374897788
lina,6289535093313
lina,62895323306122
lita,628977887016
lora,6285659874399
luisa,6281244964497
lula,6285892067594
lula,6287712340193
lulu,6285871279718
lulu,6285703064526
lulu,6282298144462
mail,6289502451676
mariska,6281563435576
Marsha,6285863370028
may,6285692985085
maya,6289648120152
maya,6285724316453
mega,6282321255869
mega,6285100022350
mei,6281287965924
meisy,6285886848969
meti,6289647043763
mia,62877175556565
micelle,62813892332
miki,6281321584303
mino,6283150415823
mira,628112883445
mira,6287728910220
moza,6282260718792
mugni,6283829852453
mulya,6281515170776
mura,6282218850054
muti,6285693044017
mutia,628577191555
mutiara,6281384460350
mutiara,6289530158608
Nada,6287877688297
nadia,6281289232623
nadia,6287827661510
nadia,6281289014441
nadira,6281318482779
nafa,6288214685310
nafana,6285795511596
naila,6288971499174
najal,6282126380749
najla,6285782172759
najma,6288985166836
namira,62855846075706
nana,6287705475007
nana,62811230028
nana,628829150739
nana,6285747822566
nanda,6285871773514
nandar,6285875082254
nani,6281321401405
Naomi,6289612684189
nara,6289605807627
nasya,6287838005302
nasya,6289657606999
nasya,6289699000329
Natasha,6287831463283
natasya,6287870544521
naufal,6282117622200
naufal,6285860179608
naura,6287884192869
naura,6285781403920
naura,6281385087070
naura,6285117066277
navad,6282127309392
nay,6288213169107
naya,6281213989264
naya,6283813386494
nayla,62895343789129
nayla,6285773763335
naza,6285143291578
nazla,6289629189468
nazla,628985566566
nazwa,6282219916038
Nazwa,628817870245
nazwa,628995364924
nazwa,6282258205524
nazwa,6282135874215
nazwa,6282125398917
nbaiel,6289504492478
neneng,6285624914241
neng,6281223516819
nia,6281904246149
nia,6285263861757
nia,6287715725011
ninis,6285817385915
nira,6282120035173
nira,6282319792825
nisa,62895385739624
nisa,6283897818067
nisa,6285142171382
nisa,6282389249608
nisa,6281320011983
nisa,6281277590568
nisa,6282214909257
nisa,6285861766730
nisa,6282102246824
niswa,6281220419184
nita,6282321147040
nonon,6285797067478
novan,628587257309
noven,6281573740401
novi,6285722384780
novi,6282320726072
novia,6281223712595
nur,6283821055226
nurdin,6285384403599
nurul,6289531376443
oca,6281322417344
oki,628993548877
okta,628982944777
ola,6283826775326
ozil,6281572283950
pipi,6283878207277
pipim,57575356686
putra,6288222409410
putri,6281261798516
putri,6282118266394
putri,628568757383
putri,6282258627037
radika,6289636597206
radit,6281224012091
rafa,6287757361945
rafka,628112334177
rafli,6285399549344
rahma,6282299598795
rahma,6289531051485
rahma,6287821785802
rai,6281294690432
raina,6281289864657
raina,6281289864653
Raka,628577848481
rana,6285871533202
rani,6282228896754
rani,6287711100107
ranti,6285724226746
rara,6281211860588
rara,6281646894450
rastuna,6281221727951
rasya,6281318247396
Rasyid,6281977444666
ratih,6285659294970
ratna,6281319893479
raura,62895708300990
ray,62876894109
raya,6281385496429
regina,628562129300
rehan,6281295266412
Rei,6281224154293
renata,6282297275849
reni,62895323031587
reni,6282216772924
reni,6288222538936
rere,6289516944424
reva,62895320644616
reva,6281295020803
reva,6281546921961
rey,6281224154292
reynda,6283101795525
reza,6281318069516
ria,6287764940869
rian,62819104080136
riani,62895639445445
rifa,6283896770903
rifki,6282116596020
rifki,6281352597467
rika,6283133502573
rima,6281313500030
rina,6281221000760
rina,628269691514
rinda,6287787425942
rineu,6281313979733
rio,6282217199297
rio,6281235034629
riri,6283842520869
ririn,6281325094969
risa,62895605591237
risafa,6283198961033
riska,62895352077555
riska,6281294470817
riska,6282127324775
riska,6289503190404
riski,628996991356
Riski,6282129452007
risma,628882068136
Risma,6285775248882
risma,6283820367148
risti,62895620060779
riza,6281276202978
robi,6281322018889
rubi,6281312751458
ruri,6289653983326
rusdiani,6285722244962
sabrina,6281958182978
sabrine,6282129081009
safa,6281320442950
safa,6287744379494
safitri,6282246961787
safitri,6282246967787
sahna,6282122799971
saipul,6285150596393
sakha,628122082279
salma,6285798572167
salma,6287878092761
salman,6281560687799
salsa,6281222979960
salsa,6282226820497
salsa,6289502562413
salwa,6285863153968
Salwa,6281296040995
sarah,6285894478376
savira,6289619740401
sayra,6287829560988
sela,6282350641914
sela,62823506419
sela,6288277086569
sema,6285123673988
sema,6285123673989
senia,6289662029749
serly,628986431881
servi,6287774064160
shinta,62882001158144
shren,6281572263782
sifa,6283823082692
sifa,6281322752699
sifa,62896658000403
sila,6282115286042
silva,6283175865090
silvi,6285219195058
sindi,6285794817050
sinta,6281313735164
sinta,62882000549830
sisi,6281294961488
sisil,6285724978326
siti,628882278670
siti,6285240456693
sofi,628978581205
sofi,6281323336693
sri,628976569209
Suri,628122331249
susan,6285172412533
susi,6285862809921
syafa,6287744379495
syakifa,6285742074764
syakifa,628574007475
syifa,6289690745546
syira,6282320726074
tan,
tanti,6285502763980
tari,6287802467989
tari,6282267888433
tasya,6283168777279
tata,62895337034604
tia okta,6281809041118
tiara,628979978990
tiara,6285156558008
tiara,628955905548
tika,6285974738749
tika,6282311259042
tina,6285846353551
tisa,6282118320828
tk dt,628232114434
tria,6281319717744
uci,6285759757725
uci,6285759757726
ulfa,628879918722
umi,6281539864547
usi,6282119089348
valin,6289658364568
vellen,628992555789
vera,6285720675339
via,6281293127548
via,62895423090020
vika,6281311060440
vika,6282210479530
viki,628997972768
vina,6288229329071
vina,6283194723426
vita,6285320576500
vita,6281252129994
vitia,628787727220
wahyu,6287737258951
wana,6285299793833
weby,6287763602191
widia,6285721969429
wilda,6285721221117
wili,6283820749130
wiliam,6281286517570
wina,6289671172765
wiwit,6282382621103
wllwn,6282245061254
wulan,6285377119941
yanti,6285172322620
yasmin,6285701605702
yeni,6285220653118
yeni,6285896014435
yeni,6289676167411
yoga,628112173877
yqnti,6283829098958
yuli,6283847272144
yuli,6285924348468
yuli,6282295295628
yuliana,6289633887030
yuni,6289515877853
Yunita,628817839749
yura,6283863081092
yusna,6282381836414
yusuf,6282127338669
zahra,6283153448206
zahra,6281400341350
zahra,628776484150
zahwa,6285782988471
zahwa,6283117356078
zaki,6285892953601
zakira,6281564638001
zeala,6285759286028
zein,62823181644527
zia,6288298918545
zia,6281286156927
zia,6287830410403
zia,6281289457080
zilan,62895384010851
zina,6281809964633
zinta,62895388567349
zull,6281269162183`;

  let customers = rawCustomerData.split('\n').filter(line => line.trim() && line.includes(',')).map((line, i) => {
    const [name, phone] = line.split(',');
    return {
      id: `c${i + 1}`,
      name: name.trim() || 'Unknown',
      phone: phone.trim().replace(/^62/, '0'),
      gender: (i % 2 === 0 ? 'Male' : 'Female') as 'Male' | 'Female',
      birthDate: '1990-01-01',
      favoriteBranchId: branches[i % 5].id,
      notes: 'Imported from database',
      firstVisit: '2024-01-01',
      lastVisit: '2024-03-25',
      totalVisits: Math.floor(Math.random() * 15) + 1,
      totalSpending: Math.floor(Math.random() * 800000) + 30000,
      status: (i % 10 === 0 ? 'Loyal' : (i % 5 === 0 ? 'Active' : 'New')) as 'Loyal' | 'Active' | 'New'
    };
  });

  let transactions = Array.from({ length: 300 }, (_, i) => {
    const branch = branches[i % 5];
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const cashier = users.find(u => u.branchId === branch.id) || users[0];
    return {
      id: `T${1000 + i}`,
      dateTime: new Date(Date.now() - Math.floor(Math.random() * 60 * 24 * 60 * 60 * 1000)).toISOString(),
      branchId: branch.id,
      cashierId: cashier.id,
      cashierName: cashier.name,
      customerId: customer.id,
      customerName: customer.name,
      amount: Math.floor(Math.random() * 150000) + 15000,
      notes: 'Standard transaction',
      promoTagIds: [promoTags[Math.floor(Math.random() * promoTags.length)].id],
      type: (['Dine in', 'Take away', 'Delivery'][Math.floor(Math.random() * 3)]) as 'Dine in' | 'Take away' | 'Delivery',
      paymentMethod: (['Cash', 'QRIS', 'Debit/Credit', 'E-wallet'][Math.floor(Math.random() * 4)]) as 'Cash' | 'QRIS' | 'Debit/Credit' | 'E-wallet'
    };
  });

  // --- API ROUTES ---

  // Auth
  app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });

  // Branches
  app.get('/api/branches', (req, res) => res.json(branches));

  // Promo Tags
  app.get('/api/promo-tags', (req, res) => res.json(promoTags));
  app.post('/api/promo-tags', (req, res) => {
    const newTag = { id: `p${promoTags.length + 1}`, ...req.body, active: true };
    promoTags.push(newTag);
    res.json(newTag);
  });

  // Customers
  app.get('/api/customers', (req, res) => {
    const { search, branchId, status } = req.query;
    let filtered = [...customers];
    if (search) {
      const s = String(search).toLowerCase();
      filtered = filtered.filter(c => c.name.toLowerCase().includes(s) || c.phone.includes(s));
    }
    if (branchId) filtered = filtered.filter(c => c.favoriteBranchId === branchId);
    if (status) filtered = filtered.filter(c => c.status === status);
    res.json(filtered);
  });

  app.get('/api/customers/:id', (req, res) => {
    const customer = customers.find(c => c.id === req.params.id);
    if (customer) {
      const customerTransactions = transactions.filter(t => t.customerId === customer.id);
      res.json({ ...customer, transactions: customerTransactions });
    } else {
      res.status(404).json({ message: 'Customer not found' });
    }
  });

  app.post('/api/customers', (req, res) => {
    const existing = customers.find(c => c.phone === req.body.phone);
    if (existing) return res.status(400).json({ message: 'Phone number already exists' });
    const newCustomer = {
      id: `c${customers.length + 1}`,
      ...req.body,
      firstVisit: new Date().toISOString(),
      lastVisit: new Date().toISOString(),
      totalVisits: 0,
      totalSpending: 0,
      status: 'New'
    };
    customers.push(newCustomer);
    res.json(newCustomer);
  });

  app.put('/api/customers/:id', (req, res) => {
    const index = customers.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...req.body };
      res.json(customers[index]);
    } else {
      res.status(404).json({ message: 'Customer not found' });
    }
  });

  // Transactions
  app.get('/api/transactions', (req, res) => {
    const { branchId, customerId } = req.query;
    let filtered = [...transactions];
    if (branchId) filtered = filtered.filter(t => t.branchId === branchId);
    if (customerId) filtered = filtered.filter(t => t.customerId === customerId);
    res.json(filtered.sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()));
  });

  app.post('/api/transactions', (req, res) => {
    const newTransaction = {
      id: `T${1000 + transactions.length}`,
      dateTime: new Date().toISOString(),
      ...req.body
    };
    transactions.push(newTransaction);
    
    // Update customer stats
    const customerIndex = customers.findIndex(c => c.id === newTransaction.customerId);
    if (customerIndex !== -1) {
      customers[customerIndex].totalVisits += 1;
      customers[customerIndex].totalSpending += newTransaction.amount;
      customers[customerIndex].lastVisit = newTransaction.dateTime;
      // Simple status update logic
      if (customers[customerIndex].totalVisits > 10) customers[customerIndex].status = 'Loyal';
      else if (customers[customerIndex].totalVisits > 3) customers[customerIndex].status = 'Active';
    }
    
    res.json(newTransaction);
  });

  // Users (Admin only)
  app.get('/api/users', (req, res) => res.json(users));
  app.post('/api/users', (req, res) => {
    const newUser = { id: `u${users.length + 1}`, ...req.body, active: true };
    users.push(newUser);
    res.json(newUser);
  });
  app.put('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);
    if (index !== -1) {
      users[index] = { ...users[index], ...req.body };
      res.json(users[index]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  });

  // Stats (Admin only)
  app.get('/api/stats', (req, res) => {
    const branchStats = branches.map(b => ({
      name: b.name,
      transactions: transactions.filter(t => t.branchId === b.id).length,
      revenue: transactions.filter(t => t.branchId === b.id).reduce((sum, t) => sum + t.amount, 0)
    }));

    const promoStats = promoTags.map(p => ({
      name: p.name,
      count: transactions.filter(t => t.promoTagIds.includes(p.id)).length
    })).sort((a, b) => b.count - a.count);

    res.json({
      totalCustomers: customers.length,
      totalTransactions: transactions.length,
      totalRevenue: transactions.reduce((sum, t) => sum + t.amount, 0),
      branchStats,
      promoStats,
      recentTransactions: transactions.slice(-10).reverse()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
