# ChessNeo

Android uchun o‘zbekcha shaxmat ilovasi. Internetsiz ishlaydi, reklama va ro‘yxatdan o‘tish yo‘q.

**Yuklab olish:** [dist/ChessNeo-1.0.apk](dist/ChessNeo-1.0.apk) (Android 7.0 va undan yuqori)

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
| `app/src` | Android qobig‘i (WebView) |

## Yig‘ish

Ubuntu 24.04 da:

```bash
sudo apt install aapt zipalign apksigner dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
node tools/test-engine.js
KEYSTORE=/yo‘l/chessneo.keystore KEYSTORE_PASS=parol ./build.sh
```

Yangi versiya eskisining ustiga o‘rnatilishi uchun har safar bir xil imzo kaliti ishlatilishi kerak. Kalitni repositoryga qo‘shmang.

Shriftlar: Unbounded va Onest (SIL Open Font License, `app/assets/fonts`).
