/* Maktab darslari, hikoya boblari va kolleksiya. Hammasi ChessNeo uchun yozilgan. */
var LESSONS = [
  { t: 1, name: 'Piyoda', by: 'Botir', steps: [
    { fen: '7k/8/8/8/8/8/4P3/K7 w - - 0 1', p: 'e2', stars: ['e4', 'e5'], say: 'Men Botirman! Faqat oldinga yuraman.', text: 'Piyoda bir katak oldinga yuradi. Birinchi yurishida ikki katak ham mumkin. Yulduzlarni yig‘ing.' },
    { fen: '7k/8/8/3p4/4P3/8/8/K7 w - - 0 1', go: ['e4d5'], say: 'Urishim esa boshqacha: qiyalab!', text: 'Piyoda to‘g‘riga yuradi, lekin qiyalab uradi. Raqib piyodasini oling.' },
    { fen: '8/4P2k/8/8/8/8/8/K7 w - - 0 1', go: ['e7e8q', 'e7e8r', 'e7e8b', 'e7e8n'], say: 'Bir qadam qoldi! Orzuyim ushaladi!', text: 'Oxirgi qatorga yetgan piyoda boshqa donaga aylanadi. Ko‘pincha farzin tanlanadi.' } ] },
  { t: 4, name: 'Rux', by: 'Qo‘rg‘on', steps: [
    { fen: '8/8/8/4k3/8/8/8/R6K w - - 0 1', p: 'a1', stars: ['a8', 'h8'], say: 'Yo‘lim doim to‘g‘ri.', text: 'Rux to‘g‘ri chiziq bo‘ylab istagancha yuradi. Ikki yurishda ikkala yulduzni yig‘ing.' },
    { fen: '7k/8/8/8/R4p2/8/8/K7 w - - 0 1', go: ['a4f4'], say: 'Yo‘limda turgan dushmanni olaman.', text: 'Dona raqib turgan katakka borsa, uni oladi. Piyodani uring.' } ] },
  { t: 3, name: 'Fil', by: 'Momiq', steps: [
    { fen: '7k/8/8/8/8/8/8/K1B5 w - - 0 1', p: 'c1', stars: ['g5', 'e7', 'b4'], say: 'Men faqat qiyalab yuraman.', text: 'Fil diagonal bo‘ylab istagancha yuradi va hech qachon katak rangini o‘zgartirmaydi.' } ] },
  { t: 2, name: 'Ot', by: 'To‘lpor', steps: [
    { fen: '7k/8/8/8/8/8/8/KN6 w - - 0 1', p: 'b1', stars: ['c3', 'e4', 'g5'], say: 'Ikki qadam va bir burilish!', text: 'Ot “G” shaklida yuradi: ikki katak to‘g‘riga, bir katak yonga.' },
    { fen: '7k/8/8/8/1PPP4/1PNP4/1PPP4/7K w - - 0 1', p: 'c3', stars: ['d5'], say: 'Meni o‘rab olishsa ham, sakrab ketaman!', text: 'Ot boshqa donalar ustidan sakray oladigan yagona dona.' } ] },
  { t: 5, name: 'Farzin', by: 'Donish', steps: [
    { fen: '8/7k/8/8/8/8/8/3Q3K w - - 0 1', p: 'd1', stars: ['a4', 'a8', 'f3'], say: 'Rux va fil bilgan yo‘llarning hammasi meniki.', text: 'Farzin to‘g‘riga ham, qiyalab ham istagancha yuradi. Eng kuchli dona shu.' } ] },
  { t: 6, name: 'Shoh', by: 'Shohruh', steps: [
    { fen: '7k/8/8/8/8/8/8/4K3 w - - 0 1', p: 'e1', stars: ['e2', 'f3'], say: 'Shoh shoshilmaydi. Bir qadam yetarli.', text: 'Shoh har tomonga faqat bir katak yuradi.' },
    { fen: '4r2k/8/8/8/8/8/8/3K4 w - - 0 1', p: 'd1', stars: ['c2', 'c3'], say: '“e” ustunini rux poylab turibdi. U yerga bormayman!', text: 'Shoh zarba ostidagi katakka yura olmaydi. Xavfsiz yo‘ldan yulduzlarga boring.' } ] },
  { t: 1, name: 'Himoya', by: 'Sardor', steps: [
    { fen: '7k/8/8/4p3/3Q4/8/8/K7 w - - 0 1', p: 'd4', safe: 1, say: 'Vazirga piyoda hujum qilyapti!', text: 'Farzin xavf ostida. Uni xavfsiz katakka olib boring yoki tahdid qilayotgan donani uring.' },
    { fen: '6k1/8/8/2b5/8/8/5R2/K7 w - - 0 1', p: 'f2', safe: 1, say: 'Fil uzoqdan qarab turibdi. Meni qutqaring!', text: 'Hujum uzoqdan ham bo‘ladi. Ruxni fil yetolmaydigan joyga olib boring.' } ] },
  { t: 4, name: 'Shoh va mot', by: 'Minora', steps: [
    { fen: '4k3/8/8/8/8/8/8/R6K w - - 0 1', check: 1, say: 'Shohga hujum qilsak, bu “shoh!” bo‘ladi.', text: 'Rux bilan raqib shohiga hujum qiling, ya’ni shoh bering.' },
    { fen: '6k1/5ppp/8/8/8/8/8/R6K w - - 0 1', mate: 1, say: 'Uning qochadigan joyi yo‘q!', text: 'Shoh hujum ostida va qutula olmasa, bu mot, ya’ni g‘alaba. Bir yurishda mot qiling.' },
    { fen: '7k/R7/8/8/8/8/8/1R5K w - - 0 1', mate: 1, say: 'Ikki minora birga yengilmas!', text: 'Bir rux yo‘lni to‘sib turibdi. Ikkinchisi bilan mot qiling.' } ] },
  { t: 6, name: 'Rokirovka', by: 'Shohruh', steps: [
    { fen: '4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1', go: ['e1g1'], say: 'Rux bilan joy almashsam, xavfsiz bo‘laman.', text: 'Rokirovka: shoh rux tomonga ikki katak yuradi, rux esa ustidan o‘tadi. Shohni g1 ga yuring.' },
    { fen: '4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1', go: ['e1c1'], say: 'Uzun tomonga ham bo‘ladi.', text: 'Shoh va rux hali yurmagan, oradagi kataklar bo‘sh va xavfsiz bo‘lishi kerak. Shohni c1 ga yuring.' } ] },
  { t: 1, name: 'Yo‘l-yo‘lakay urish', by: 'Jasur', steps: [
    { fen: '7k/3p4/8/4P3/8/8/8/K7 b - - 0 1', pre: 'd7d5', go: ['e5d6'], say: 'Yonimdan sakrab o‘tmoqchimi? Ushlayman!', text: 'Raqib piyodasi ikki katak yurib yoningizga kelsa, uni darhol qiyalab olish mumkin. Faqat shu yurishda!' } ] }
];
/* go: talab (promote | win | survive | puzzle), n: son, par: uchinchi yulduz uchun yurishlar */
var FULL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
var STORY = [
  { name: 'Birinchi chiroq', foe: ['Elyor', 1], level: 0, go: 'promote', par: 26, fen: '4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1', phase: 1, goal: 'Piyodangizni oxirgi qatorga raqibdan oldin yetkazing.',
    a: [['Shohruh', 'w6', 'Botir, Oltmish To‘rt Hovlining sakkiz chirog‘i bir kechada o‘chdi.'], ['Botir', 'w1', 'Kim o‘chirdi, shohim?'], ['Shohruh', 'w6', 'Lojuvard shohi Iskandar. Sababini hech kim bilmaydi.'], ['Botir', 'w1', 'Unda men so‘rab kelaman. Yo‘lda chiroqlarni ham yoqaman!'], ['Elyor', 'b1', 'Shoshma, oq piyoda. Hovlining narigi chetiga kim birinchi yetsa, chiroq o‘shaniki!']],
    b: [['Elyor', 'b1', 'Oyoqlaring chaqqon ekan. Mayli, yoq.'], ['Botir', 'w1', 'Birinchi chiroq yondi. Yana yettitasi qoldi!']] },
  { name: 'Shamol darvozasi', foe: ['Yashin', 2], level: 1, go: 'win', par: 32, fen: 'nn2k1nn/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ - 0 1', phase: .1, goal: 'To‘rtta otli qo‘shinni mot qiling.',
    a: [['To‘lpor', 'w2', 'Ehtiyot bo‘l, Botir. Bu darvozani to‘rtta ot qo‘riqlaydi.'], ['Yashin', 'b2', 'Biz bilan poyga qilgan hali uyiga yetib bormagan!'], ['Botir', 'w1', 'Biz poygaga emas, chiroqqa keldik.'], ['To‘lpor', 'w2', 'Otlar uzoqqa birdan sakray olmaydi. Uzoqdan hujum qilaylik.']],
    b: [['Yashin', 'b2', 'Shamolni yengdingiz… Iskandar ilgari bunday emas edi, bilasizmi?'], ['Botir', 'w1', 'Qanaqa edi?'], ['Yashin', 'b2', 'Kulardi. Oldingi o‘yin tugaguncha.']] },
  { name: 'Fillar vodiysi', foe: ['Bulut', 3], level: 1, go: 'win', par: 34, fen: 'bbb1kbbb/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ - 0 1', phase: .3, goal: 'Olti filli qo‘shinni mot qiling.',
    a: [['Bulut', 'b3', 'Vodiyda jim yuring. Fillar uxlayapti.'], ['Momiq', 'w3', 'Bulut? Bir vaqtlar birga cho‘milardik-ku!'], ['Bulut', 'b3', 'Eslayman, Momiq. Lekin buyruq — buyruq.'], ['Botir', 'w1', 'Fillar qiyalab ko‘radi. To‘g‘ri yo‘llar bizniki!']],
    b: [['Bulut', 'b3', 'Yaxshi jang bo‘ldi. Yoqing chiroqni, qorong‘ida men ham qo‘rqaman.'], ['Momiq', 'w3', 'Hammasi tugagach, yana cho‘milamiz.']] },
  { name: 'Qamal', foe: ['Burj', 4], level: 2, go: 'survive', n: 15, par: 0, fen: 'rrbqkbrr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ - 0 1', phase: .62, goal: '15 yurish davomida mot bo‘lmang yoki raqibni yenging.',
    a: [['Burj', 'b4', 'To‘rt minora bu yo‘lni yopdi. Orqaga qayting.'], ['Qo‘rg‘on', 'w4', 'Botir, ularni yengish shart emas. Quyosh botguncha chidasak, darvoza o‘zi ochiladi.'], ['Botir', 'w1', 'Hamma joyiga! Shohni yopinglar!']],
    b: [['Burj', 'b4', 'Shuncha zarbaga chidadingiz… Devor bo‘lish nimaligini bilarkansiz.'], ['Qo‘rg‘on', 'w4', 'Devor yakka turmaydi, do‘stim.']] },
  { name: 'Vazir jumbog‘i', foe: ['Zukko', 5], go: 'puzzle', n: 3, mate: 2, phase: .8, goal: 'Uchta jumboqni yeching: har birida ikki yurishda mot.',
    a: [['Zukko', 'b5', 'Bu yerda kuch o‘tmaydi. Uchta jumboq, uchta javob.'], ['Donish', 'w5', 'Men ham bu yerdaman, Zukko. Ammo javobni Botir topadi.'], ['Botir', 'w1', 'Men-a? Men oddiy piyodaman…'], ['Donish', 'w5', 'Har bir farzin qachondir shunday degan.']],
    b: [['Zukko', 'b5', 'Uchalasi ham to‘g‘ri. Endi rostini aytay: chiroqlarni o‘chirishni men maslahat bermaganman.'], ['Donish', 'w5', 'Demak, Iskandar yolg‘iz qaror qilgan.']] },
  { name: 'Ko‘zgu ko‘prigi', foe: ['Farhod', 1], level: 2, go: 'win', par: 38, fen: FULL, phase: .45, goal: 'To‘liq qo‘shinni mot qiling.',
    a: [['Farhod', 'b1', 'Ko‘prik ustida ikki tomon teng. Sizda nima bo‘lsa, bizda ham shu.'], ['Botir', 'w1', 'Bizda bitta narsa ortiq: chiroq yoqish istagi.'], ['Farhod', 'b1', 'Rostini aytsam, men ham qorong‘idan charchadim. Lekin sinovsiz o‘tkaza olmayman!']],
    b: [['Farhod', 'b1', 'O‘ting. Va… bizning tomonga ham bir uchqun tashlab keting.'], ['Botir', 'w1', 'Chiroq hammaga yonadi.']] },
  { name: 'Tungi hovli', foe: ['Qoraqosh', 2], level: 3, go: 'win', par: 45, fen: FULL, phase: 1, goal: 'Tun qorong‘isida raqibni mot qiling.',
    a: [['Qoraqosh', 'b2', 'Bu shohning so‘nggi soqchilari. Shu yerdan nariga hech kim o‘tmagan.'], ['Bo‘ron', 'w2', 'Botir, sen charchading. Orqamga min.'], ['Botir', 'w1', 'Yo‘q, Bo‘ron. Yonma-yon boramiz.']],
    b: [['Qoraqosh', 'b2', 'Shoh yig‘layotganini eshitganman. Uni urishga emas, tinglashga boring.'], ['Botir', 'w1', 'Shunday qilaman.']] },
  { name: 'So‘nggi chiroq', foe: ['Iskandar', 6], level: 4, go: 'win', par: 50, fen: FULL, phase: .7, goal: 'Iskandarni mot qiling va so‘nggi chiroqni yoqing.',
    a: [['Iskandar', 'b6', 'Kelding, piyoda. So‘ra, nega o‘chirganimni.'], ['Botir', 'w1', 'Nega, Iskandar?'], ['Iskandar', 'b6', 'Chiroq yonsa, o‘yin boshlanadi. Boshlangan o‘yin tugaydi. Tugasa, hammamiz qutiga qaytamiz… qorong‘iga.'], ['Botir', 'w1', 'Qo‘rqqaningiz uchun hammani qorong‘ida qoldirdingiz-ku.'], ['Iskandar', 'b6', 'Unda isbotla: o‘yin o‘ynashga arzishini!']],
    b: [['Iskandar', 'b6', 'Mot… Mana, tugadi. Endi quti yopiladi.'], ['Botir', 'w1', 'Har safar yopiladi. Va har safar kimdir uni qayta ochadi.'], ['Iskandar', 'b6', 'Yana o‘ynaymizmi, demoqchisan?'], ['Botir', 'w1', 'Albatta. Bu safar siz birinchi yurasiz.'], ['Shohruh', 'w6', 'Sakkizala chiroq yondi. Oltmish To‘rt Hovli yana yorug‘!']] }
];
var SKIN = [['firuza', 'Firuza', 0, 'Asl libos'], ['anor', 'Anor', 150, 'Orqasida lentali belbog‘'], ['muz', 'Muz', 250, 'Yelkasida billurlar'], ['nilufar', 'Nilufar', 350, 'Gulbarg qanotlar'], ['tun', 'Tun', 500, 'O‘tkir tun qanotlari'], ['quyosh', 'Quyosh', 800, 'Boshida quyosh halqasi']];
var BOARDS = [['firuza', 'Firuza', 0], ['anor', 'Anor', 0], ['lojuvard', 'Lojuvard', 0], ['oqshom', 'Oqshom', 120], ['marvarid', 'Marvarid', 200], ['qahrabo', 'Qahrabo', 300],
  ['yongoq', 'Yong‘oq', 0], ['marmar', 'Marmar', 0], ['sopol', 'Sopol', 0], ['grafit', 'Grafit', 0], ['polat', 'Po‘lat', 0], ['neon', 'Neon', 0]];
/* Donalar uslublari: id, nomi, mos taxta, tavsif */
var SETS = [
  ['qahramon', 'Qahramonlar', 'firuza', 'Yuzi, ko‘zi va kayfiyati bor anime uslubidagi qahramonlar. Liboslari ham almashadi.'],
  ['yogoch', 'Klassik yog‘och', 'yongoq', 'Zarang va yong‘oqdan yo‘nilgan an’anaviy shakllar. Eng tez taniladigan to‘plam.'],
  ['afrosiyob', 'Afrosiyob', 'marmar', 'Fil suyagidan o‘yilgan qadimiy qo‘shin: otliq, jangovar fil, arava va taxtdagi shoh.'],
  ['rishton', 'Rishton', 'sopol', 'Sirlangan sopol: ko‘zalar, minora, hushtak-ot va ko‘k naqshli fil.'],
  ['minimal', 'Minimal', 'grafit', 'Faqat sof geometriya. Ortiqcha bezaksiz, zamonaviy.'],
  ['temur', 'Temur qo‘shini', 'polat', 'Po‘lat sovutli jangchilar, zirhli fil va feruza gumbazli qal’a.'],
  ['neon', 'Neon', 'neon', 'Tungi sahnada havoda suzuvchi nurli kristallar.']
];
if (typeof module !== 'undefined') module.exports = { LESSONS: LESSONS, STORY: STORY, SETS: SETS };
