# Java IX — Kartela që reagon

## Qëllimi

Duke nisur nga skedarët në [Fillimi](Fillimi/index.html), plotësoni faqen që të funksionojë sipas kerkesave ne vijim. Kombinoni manipulimin e DOM-it me transformimet dhe animacionet CSS.

HTML dhe pamja bazë janë të gatshme. Punoni në `Fillimi/app.js` dhe `Fillimi/style.css`; ruani ID-të ekzistuese. Hapni `Fillimi/index.html` në browser për të provuar ndryshimet.

## 1. Përzgjedhja e elementeve

Në `app.js`, përdorni `getElementById` për të përzgjedhur:

- `emri`: fusha e emrit të aktivitetit;
- `titulli`: titulli i kartelës;
- `kartela`: elementi ku zbatohen efektet;
- `mesazhi`: zona e njoftimeve;
- butonat `perditeso`, `transformo`, `animo` dhe `rikthe`.

Për veprimet e butonave përdorni `addEventListener` me ngjarjen `click`. Kontrolloni që skripti lidhet në HTML me `defer`.

## 2. Butoni “Përditëso titullin”

Kur klikohet:

1. Lexoni tekstin nga fusha `emri` përmes `value`.
2. Largoni hapësirat në fillim dhe fund me `trim()`.
3. Nëse teksti është bosh, shfaqni mesazhin “Shkruaj emrin e aktivitetit.” dhe mos e ndryshoni titullin.
4. Përndryshe, përditësoni titullin me `textContent` dhe shfaqni “Titulli u përditësua.”

**Provë:** teksti `  Klubi i artit  ` duhet të japë titullin `Klubi i artit`. Input-i vetëm me hapësira duhet ta ruajë titullin e mëparshëm.

## 3. Butoni “Transformo / kthe”

Me çdo klikim, shtoni ose hiqni klasën `aktive` nga kartela duke përdorur `classList.toggle()`.

Në CSS, përzgjedhësi `#kartela.aktive` duhet ta bëjë kartelën:

- të zhvendoset 12px lart;
- të rrotullohet 3 gradë;
- të zmadhohet në 1.03 të madhësisë fillestare;
- të marrë sfondin `#dbf6ec`.

Përdorni `translateY()`, `rotate()` dhe `scale()` brenda **një deklarimi `transform`**, në këtë renditje.

Kalimi i transformimit dhe ngjyrës duhet të zgjasë `400ms`, me `ease`, në të dy drejtimet. Kontrolloni deklarimin `transition` që është dhënë te stili bazë `#kartela`; ai duhet të mbetet te gjendja bazë.

Përditësoni gjithashtu:

- mesazhin: “Klasa aktive u shtua.” ose “Klasa aktive u hoq.”;
- atributin `aria-pressed` të butonit: `true` kur klasa është e pranishme dhe `false` kur hiqet.

**Provë:** pas dy klikimeve kartela duhet të kthehet në pamjen fillestare.

## 4. Butoni “Luaj animacionin”

Në CSS, krijoni `@keyframes shfaqje` me këto faza:

| Faza | Vlera e opacity |
| --- | --- |
| 0% | 0.25 |
| 60% | 0.65 |
| 100% | 1 |

Përzgjedhësi `#kartela.animuar` duhet ta zbatojë animacionin `shfaqje` për `900ms`, me `ease`, vetëm një herë. Animacioni ndryshon tejdukshmërinë; transformimi mbetet efekt i veçantë.

Në JavaScript:

1. Kur klikohet butoni, shtoni klasën `animuar`.
2. Çaktivizoni butonin me `disabled` gjatë animacionit.
3. Shfaqni “Animacioni po luhet.”
4. Regjistroni ngjarjen `animationend` te kartela.
5. Pas përfundimit, hiqni klasën `animuar`, riaktivizoni butonin dhe shfaqni “Animacioni përfundoi; mund ta provosh përsëri.”

**Provë:** animacioni duhet të mund të luhet sërish pas përfundimit. Vetëm shtimi i një klase që ekziston nuk e rinis animacionin.

## 5. Butoni “Rikthe fillimin”

Kur klikohet:

- Riktheni vlerën e input-it dhe titullin në “Klubi i fotografisë”.
- Hiqni të dyja klasat `aktive` dhe `animuar` nga kartela.
- Vendosni `aria-pressed` të butonit të transformimit në `false`.
- Riaktivizoni butonin e animacionit.
- Shfaqni “U rikthye gjendja fillestare.”

**Provë:** butoni duhet të funksionojë edhe gjatë animacionit dhe të lejojë një nisje të re më pas.


## Kontrolli përfundimtar

- [ ] Një emër i vlefshëm e ndryshon titullin.
- [ ] Input-i bosh ose vetëm me hapësira nuk e ndryshon titullin.
- [ ] Teksti `<em>Art</em>` shfaqet si tekst literal, jo si HTML.
- [ ] Dy klikime te “Transformo / kthe” e rikthejnë pamjen fillestare.
- [ ] Kalimi gradual funksionon gjatë shtimit dhe heqjes së klasës.
- [ ] Animacioni përfundon dhe mund të luhet përsëri.
- [ ] “Rikthe fillimin” funksionon edhe gjatë animacionit.
- [ ] Preferenca për më pak lëvizje nuk e lë butonin të bllokuar.
- [ ] Konsola e browser-it nuk shfaq gabime.

## Skedarët e rezultatit

Rezultati duhet të ruhet në tre skedarët e lidhur: `index.html`, `style.css` dhe `app.js`. Nuk nevojiten biblioteka ose instalime shtesë.
