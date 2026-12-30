# ChessNeo

Android uchun o‘zbekcha shaxmat ilovasi. Internetsiz ishlaydi, reklama va ro‘yxatdan o‘tish yo‘q.

**Yuklab olish:** [dist/ChessNeo-5.0.apk](dist/ChessNeo-5.0.apk) (Android 7.0 va undan yuqori)

## Tirik shaxmat

Haqiqiy shaxmat qoidalari, lekin 32 ta dona 32 ta qahramon: har birining nomi, kayfiyati va xotirasi bor.

- **Kayfiyat taxtadan chiqadi.** Tahdid ostidagi dona titraydi, urish imkoni borlari shaylanadi, do‘stini yo‘qotgani qayg‘uradi, uzoq yurmagani mudraydi.
- **Donalar fikr bildiradi.** Yomon katakka yuborsangiz, dona kim olishini aytib, tasdiq so‘raydi. Ikki va undan ko‘p dona olgani esa qo‘rqmaydi.
- **Navbat ko‘rinib turadi.** Sizning navbatingizda donalaringiz o‘girilib, buyruq kutadi.
- **Jang sahnalari.** Har bir dona o‘ziga xos anime uslubida halok bo‘ladi, so‘ng ruhi taxta chetidan tomosha qiladi:

  | Dona | Sahna |
  |---|---|
  | Piyoda | Osmonga uchib, yulduz bo‘lib chaqnaydi |
  | Ot | Girdobda soyalarga bo‘linib, shamolga aylanadi |
  | Fil | Yerni larzaga solib qulaydi va billurdek sochiladi |
  | Rux | Bir zarbda qiyalab kesilib, g‘ishtma-g‘isht qulaydi |
  | Farzin | Girih doirasida ko‘tarilib, oltin yaproqlarga aylanadi |
  | Shoh | Vaqt to‘xtaydi, toji yerga tushadi |

  Sozlamalarda “To‘liq”, “Qisqa” yoki “O‘chiq” qilish mumkin.
- **Kun o‘tadi.** O‘yin tongda boshlanadi, uzoq davom etsa tunda chiroqlar yorug‘ida tugaydi.
- **Solnoma.** O‘yindan keyin har bir donaning tarixi o‘qiladi.

Fil haqiqiy fil, farzin esa sallali vazir. Barcha qahramonlar kod bilan yasalgan (`living/folk.mjs`), jang sahnalari `living/fx.mjs` da.

## Donalar uslublari

7 xil to‘plam, hammasi bepul va ochiq. Har birining o‘z shakllari, materiali, zali va taxtasi bor.

| Uslub | Ko‘rinishi |
|---|---|
| Qahramonlar | Yuzli, anime uslubidagi personajlar |
| Klassik yog‘och | Zarang va yong‘oqdan an’anaviy shakllar |
| Afrosiyob | Fil suyagidan o‘yilgan qadimiy qo‘shin |
| Rishton | Sirlangan sopol, islimi naqshlar |
| Minimal | Sof geometriya |
| Temur qo‘shini | Po‘lat sovut, feruza gumbazli qal’a |
| Neon | Nurli kristallar |

Modellar, materiallar va zallar `living/sets.mjs` da kod bilan yasalgan.

## Hikoya, maktab va to‘plam

- **Hikoya: “So‘ngan chiroqlar”.** 8 bob, qahramonlar suhbati va maxsus janglar: piyodalar poygasi, to‘rt ot, olti fil, qamal, jumboqlar. Har bobda 3 tagacha yulduz.
- **Maktab.** Donalar 10 ta darsda o‘z yurishini, himoya, mot, rokirovka va yo‘l-yo‘lakay urishni o‘rgatadi.
- **Hujum uslublari.** Piyoda: uch zarba. Ot: osmondan sakrash. Fil: bo‘ron hamlasi. Rux: nur to‘plari. Farzin: oltin yomg‘ir. Shoh: hukmdor zarbasi.
- **To‘plam.** 6 libos va 12 taxta. Tangalar faqat o‘ynab topiladi.

## Imkoniyatlar

- 6 darajali kompyuter raqib
- Bitta telefonda ikki kishilik o‘yin
- Shaxmat soati: 3+2, 5, 10, 15+10 yoki cheksiz
- 72 ta mot masalasi (1, 2 va 3 yurishli)
- O‘yindan keyingi tahlil: baho grafigi, xatolar va eng yaxshi yurish
- Maslahat, yurishni qaytarish, PGN ulashish, statistika, 3 xil taxta

## Tuzilishi

| Joy | Vazifasi |
|---|---|
| `app/assets/engine.js` | Shaxmat qoidalari va dvigatel |
| `app/assets/app.js` | Ekranlar va o‘yin mantiqi |
| `app/assets/data.js` | Hikoya boblari, darslar va to‘plam |
| `app/assets/art.js` | Donalar va belgilar (SVG) |
| `app/assets/puzzles.js` | Masalalar, `tools/make-puzzles.js` yaratgan |
| `living/` | Tirik rejim manbasi (three.js); natijasi `app/assets/living.js` |
| `app/src` | Android qobig‘i (WebView) |

## Yig‘ish

Ubuntu 24.04 da:

```bash
sudo apt install aapt zipalign apksigner dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
node tools/test-engine.js
node tools/test-content.js
(cd living && npm install && npm run build)
KEYSTORE=/yo‘l/chessneo.keystore KEYSTORE_PASS=parol ./build.sh
```

Yangi versiya eskisining ustiga o‘rnatilishi uchun har safar bir xil imzo kaliti ishlatilishi kerak. Kalitni repositoryga qo‘shmang.

3D kutubxona: three.js (MIT). Shriftlar: Unbounded va Onest (SIL Open Font License, `app/assets/fonts`).
