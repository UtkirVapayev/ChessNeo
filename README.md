# ChessNeo

Android uchun o‘zbekcha shaxmat ilovasi. Internetsiz ishlaydi, reklama va ro‘yxatdan o‘tish yo‘q.

**Yuklab olish:** [dist/ChessNeo-3.0.apk](dist/ChessNeo-3.0.apk) (Android 7.0 va undan yuqori)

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
| `app/assets/art.js` | Donalar va belgilar (SVG) |
| `app/assets/puzzles.js` | Masalalar, `tools/make-puzzles.js` yaratgan |
| `living/` | Tirik rejim manbasi (three.js); natijasi `app/assets/living.js` |
| `app/src` | Android qobig‘i (WebView) |

## Yig‘ish

Ubuntu 24.04 da:

```bash
sudo apt install aapt zipalign apksigner dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
node tools/test-engine.js
(cd living && npm install && npm run build)
KEYSTORE=/yo‘l/chessneo.keystore KEYSTORE_PASS=parol ./build.sh
```

Yangi versiya eskisining ustiga o‘rnatilishi uchun har safar bir xil imzo kaliti ishlatilishi kerak. Kalitni repositoryga qo‘shmang.

3D kutubxona: three.js (MIT). Shriftlar: Unbounded va Onest (SIL Open Font License, `app/assets/fonts`).
