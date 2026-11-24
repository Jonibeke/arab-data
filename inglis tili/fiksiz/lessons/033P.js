const lessons = [
  {
    num: 1,
    time: "00:00:00,000 --> 00:00:04,120",
    english: "The String Lights",
    transcription: "/ðə ˈstrɪŋ laɪts/",
    parts: [
      { en: "The string lights", uz: "Chiroqlar tizmasi" }
    ],
    uzbekFull: "Yangi yil chiroqlari tizmasi.",
    note: "string lights — bir-biriga sim orqali ulangan, odatda archa bezashda ishlatiladigan chiroqlar;"
  },
  {
    num: 2,
    time: "00:00:04,120 --> 00:00:09,000",
    english: "We're almost all done.",
    transcription: "/wɪr ˈɔːlmoʊst ɔːl dʌn/",
    parts: [
      { en: "We're almost", uz: "Biz deyarli" },
      { en: "all done", uz: "hammasini tugatdik" }
    ],
    uzbekFull: "Ishimiz deyarli tugadi.",
    note: "almost — deyarli; all done — hammasi tugagan, ishni yakunlagan;"
  },
  {
    num: 3,
    time: "00:00:09,339 --> 00:00:09,839",
    english: "Yeah!",
    transcription: "/jæ/",
    parts: [
      { en: "Yeah!", uz: "Ha!" }
    ],
    uzbekFull: "Ha!",
    note: "yeah — ha, norasmiy tasdiq;"
  },
  {
    num: 4,
    time: "00:00:10,759 --> 00:00:12,820",
    english: "Now Santa Claus is going to come over.",
    transcription: "/naʊ ˈsæntə klɔːz ɪz ˈɡoʊɪŋ tə kʌm ˈoʊvər/",
    parts: [
      { en: "Now", uz: "Endi" },
      { en: "Santa Claus is going to", uz: "Qorbobo ...moqchi" },
      { en: "come over", uz: "bu yerga kelmoq" }
    ],
    uzbekFull: "Endi Qorbobo bu yerga keladi.",
    note: "Santa Claus — Qorbobo; be going to — ...moqchi, kelajakdagi reja yoki kutilayotgan hodisa; come over — birovning yoniga yoki shu joyga kelmoq;"
  },
  {
    num: 5,
    time: "00:00:13,220 --> 00:00:13,880",
    english: "He'll say,",
    transcription: "/hiːl seɪ/",
    parts: [
      { en: "He'll say", uz: "U aytadi" }
    ],
    uzbekFull: "U shunday deydi:",
    note: "he'll — he will qisqartmasi; say — aytmoq;"
  },
  {
    num: 6,
    time: "00:00:14,200 --> 00:00:15,540",
    english: "One, two, three.",
    transcription: "/wʌn tuː θriː/",
    parts: [
      { en: "One, two, three", uz: "Bir, ikki, uch" }
    ],
    uzbekFull: "Bir, ikki, uch.",
    note: ""
  },
  {
    num: 7,
    time: "00:00:15,980 --> 00:00:17,300",
    english: "Lights light up the tree.",
    transcription: "/laɪts laɪt ʌp ðə triː/",
    parts: [
      { en: "Lights", uz: "Chiroqlar" },
      { en: "light up", uz: "yoritadi, yondiradi" },
      { en: "the tree", uz: "archani" }
    ],
    uzbekFull: "Chiroqlar archani yoritadi.",
    note: "light up — yoritmoq, chiroqlarni yoqmoq; tree — bu kontekstda archa;"
  },
  {
    num: 8,
    time: "00:00:17,660 --> 00:00:18,839",
    english: "Then we'll get our presents.",
    transcription: "/ðen wiːl ɡet aʊər ˈprezənts/",
    parts: [
      { en: "Then", uz: "Keyin" },
      { en: "we'll get", uz: "biz olamiz" },
      { en: "our presents", uz: "sovg‘alarimizni" }
    ],
    uzbekFull: "Keyin sovg‘alarimizni olamiz.",
    note: "then — keyin, undan so‘ng; we'll — we will qisqartmasi; present — sovg‘a;"
  },
  {
    num: 9,
    time: "00:00:19,600 --> 00:00:21,320",
    english: "The real Santa Claus?",
    transcription: "/ðə riːəl ˈsæntə klɔːz/",
    parts: [
      { en: "The real", uz: "Haqiqiy" },
      { en: "Santa Claus?", uz: "Qorbobomi?" }
    ],
    uzbekFull: "Haqiqiy Qorbobomi?",
    note: "real — haqiqiy;"
  },
  {
    num: 10,
    time: "00:00:21,640 --> 00:00:23,039",
    english: "Yeah, for sure.",
    transcription: "/jæ fɔːr ʃʊr/",
    parts: [
      { en: "Yeah", uz: "Ha" },
      { en: "for sure", uz: "albatta, shubhasiz" }
    ],
    uzbekFull: "Ha, albatta.",
    note: "for sure — albatta, shubhasiz;"
  },
  {
    num: 11,
    time: "00:00:23,080 --> 00:00:25,199",
    english: "The real Santa Claus will come to you?",
    transcription: "/ðə riːəl ˈsæntə klɔːz wɪl kʌm tə juː/",
    parts: [
      { en: "The real Santa Claus", uz: "Haqiqiy Qorbobo" },
      { en: "will come", uz: "keladimi" },
      { en: "to you?", uz: "sening oldingga?" }
    ],
    uzbekFull: "Haqiqiy Qorbobo sening oldingga keladimi?",
    note: "will — kelasi zamon yordamchi fe'li; come to someone — birovning oldiga kelmoq;"
  },
  {
    num: 12,
    time: "00:00:25,560 --> 00:00:26,600",
    english: "You'll see for yourself.",
    transcription: "/juːl siː fɔːr jərˈself/",
    parts: [
      { en: "You'll see", uz: "Ko‘rasan" },
      { en: "for yourself", uz: "o‘z ko‘zing bilan" }
    ],
    uzbekFull: "O‘z ko‘zing bilan ko‘rasan.",
    note: "you'll — you will qisqartmasi; see for yourself — o‘z ko‘zing bilan ko‘rmoq, o‘zing guvoh bo‘lmoq;"
  },
  {
    num: 13,
    time: "00:00:26,600 --> 00:00:28,879",
    english: "He comes to me every year.",
    transcription: "/hiː kʌmz tə miː ˈevri jɪr/",
    parts: [
      { en: "He comes to me", uz: "U mening oldimga keladi" },
      { en: "every year", uz: "har yili" }
    ],
    uzbekFull: "U har yili mening oldimga keladi.",
    note: "come to me — mening oldimga kelmoq; every year — har yili; comes — Present Simple, he bilan -s qo‘shimchasi qo‘shiladi;"
  },
  {
    num: 14,
    time: "00:00:30,679 --> 00:00:32,759",
    english: "OK, so let's practice!",
    transcription: "/oʊˈkeɪ soʊ lets ˈpræktɪs/",
    parts: [
      { en: "OK, so", uz: "Xo‘sh, unda" },
      { en: "let's practice", uz: "mashq qilaylik" }
    ],
    uzbekFull: "Xo‘sh, unda mashq qilaylik!",
    note: "let's — ... qilaylik; practice — mashq qilmoq;"
  },
  {
    num: 15,
    time: "00:00:33,359 --> 00:00:37,280",
    english: "One, two, three! Lights light up the tree!",
    transcription: "/wʌn tuː θriː laɪts laɪt ʌp ðə triː/",
    parts: [
      { en: "One, two, three!", uz: "Bir, ikki, uch!" },
      { en: "Lights", uz: "Chiroqlar" },
      { en: "light up", uz: "yoritadi" },
      { en: "the tree!", uz: "archani!" }
    ],
    uzbekFull: "Bir, ikki, uch! Chiroqlar, archani yorit!",
    note: "light up — yoritmoq; bu yerda bolalar chiroqlarni yoqish uchun aytayotgan sehrli ibora;"
  },
  {
    num: 16,
    time: "00:00:39,800 --> 00:00:41,000",
    english: "Huh?",
    transcription: "/hʌ/",
    parts: [
      { en: "Huh?", uz: "A?" }
    ],
    uzbekFull: "A?",
    note: "huh — hayrat yoki tushunmaslikni bildiruvchi undov;"
  },
  {
    num: 17,
    time: "00:00:44,840 --> 00:00:46,439",
    english: "The string light's burned out!",
    transcription: "/ðə ˈstrɪŋ laɪts bɜːrnd aʊt/",
    parts: [
      { en: "The string light's", uz: "Chiroqlar tizmasi" },
      { en: "burned out", uz: "kuyib qolibdi" }
    ],
    uzbekFull: "Chiroqlar tizmasi kuyib qolibdi!",
    note: "string light — simga ulangan chiroqlar tizmasi; burn out — kuyib ishlamay qolmoq; light's bu yerda light has qisqartmasi bo‘lishi mumkin;"
  },
  {
    num: 18,
    time: "00:00:47,320 --> 00:00:49,039",
    english: "And we don't have another one!",
    transcription: "/ænd wiː doʊnt hæv əˈnʌðər wʌn/",
    parts: [
      { en: "And we don't have", uz: "Bizda ... yo‘q" },
      { en: "another one", uz: "boshqasi" }
    ],
    uzbekFull: "Bizda boshqasi ham yo‘q!",
    note: "don't have — ega emas, yo‘q; another one — yana bittasi, boshqasi;"
  },
  {
    num: 20,
    time: "00:00:50,719 --> 00:00:52,920",
    english: "Santa Claus is almost here!",
    transcription: "/ˈsæntə klɔːz ɪz ˈɔːlmoʊst hɪr/",
    parts: [
      { en: "Santa Claus", uz: "Qorbobo" },
      { en: "is almost here", uz: "deyarli yetib keldi" }
    ],
    uzbekFull: "Qorbobo deyarli yetib keldi!",
    note: "almost — deyarli; be here — shu yerda bo‘lmoq, yetib kelmoq;"
  },
  {
    num: 21,
    time: "00:00:53,120 --> 00:00:54,359",
    english: "Is the tree ready?",
    transcription: "/ɪz ðə triː ˈredi/",
    parts: [
      { en: "Is the tree", uz: "Archa" },
      { en: "ready?", uz: "tayyormi?" }
    ],
    uzbekFull: "Archa tayyormi?",
    note: "ready — tayyor;"
  },
  {
    num: 22,
    time: "00:00:54,719 --> 00:00:55,480",
    english: "No!",
    transcription: "/noʊ/",
    parts: [
      { en: "No!", uz: "Yo‘q!" }
    ],
    uzbekFull: "Yo‘q!",
    note: ""
  },
  {
    num: 23,
    time: "00:00:56,120 --> 00:00:57,280",
    english: "Not quite yet!",
    transcription: "/nɑːt kwaɪt jet/",
    parts: [
      { en: "Not quite yet", uz: "Hali to‘liq emas, hali tayyor emas" }
    ],
    uzbekFull: "Hali tayyor emas!",
    note: "not quite yet — hali emas, hali to‘liq tayyor bo‘lmagan;"
  },
  {
    num: 24,
    time: "00:00:57,439 --> 00:00:58,640",
    english: "Oh no! Oh no!",
    transcription: "/oʊ noʊ oʊ noʊ/",
    parts: [
      { en: "Oh no!", uz: "Voy, yo‘q!" },
      { en: "Oh no!", uz: "Voy, yo‘q!" }
    ],
    uzbekFull: "Voy, yo‘q! Voy, yo‘q!",
    note: "oh no — xavotir yoki tashvishni bildiruvchi undov;"
  },
  {
    num: 25,
    time: "00:00:58,640 --> 00:01:00,240",
    english: "What are we going to do?",
    transcription: "/wʌt ɑːr wiː ˈɡoʊɪŋ tə duː/",
    parts: [
      { en: "What", uz: "Nima" },
      { en: "are we going to do?", uz: "qilamiz?" }
    ],
    uzbekFull: "Endi nima qilamiz?",
    note: "What are we going to do? — Endi nima qilamiz?; be going to — kelajakdagi reja yoki kutilayotgan harakat;"
  },
  {
    num: 26,
    time: "00:01:00,520 --> 00:01:01,719",
    english: "I'll be right back!",
    transcription: "/aɪl biː raɪt bæk/",
    parts: [
      { en: "I'll be", uz: "Men ... bo‘laman" },
      { en: "right back", uz: "hoziroq qaytib kelaman" }
    ],
    uzbekFull: "Hozir qaytib kelaman!",
    note: "I'll — I will qisqartmasi; be right back — hozir qaytib kelmoq;"
  },
  {
    num: 27,
    time: "00:01:02,039 --> 00:01:03,399",
    english: "Tom Thomas, what do you think?",
    transcription: "/tɑːm ˈtɑːməs wʌt duː juː θɪŋk/",
    parts: [
      { en: "Tom Thomas", uz: "Tom Tomas" },
      { en: "what do you think?", uz: "nima deb o‘ylaysan?" }
    ],
    uzbekFull: "Tom Tomas, nima deb o‘ylaysan?",
    note: "What do you think? — Nima deb o‘ylaysan?; think — o‘ylamoq;"
  },
  {
    num: 28,
    time: "00:01:03,399 --> 00:01:07,040",
    english: "Will Santa Claus give you any presents if there aren't any lights on the tree?",
    transcription: "/wɪl ˈsæntə klɔːz ɡɪv juː ˈeni ˈprezənts ɪf ðer ɑːrənt ˈeni laɪts ɑːn ðə triː/",
    parts: [
      { en: "Will Santa Claus give you", uz: "Qorbobo senga beradimi" },
      { en: "any presents", uz: "birorta sovg‘a" },
      { en: "if there aren't any lights", uz: "agar hech qanday chiroq bo‘lmasa" },
      { en: "on the tree?", uz: "archada?" }
    ],
    uzbekFull: "Agar archada chiroqlar yonmasa, Qorbobo senga birorta ham sovg‘a beradimi?",
    note: "Will ...? — kelasi zamondagi so‘roq shakli; any presents — birorta sovg‘a; if — agar; there aren't any — umuman yo‘q;"
  },
  {
    num: 29,
    time: "00:01:07,120 --> 00:01:09,599",
    english: "No way! It's not right without the light.",
    transcription: "/noʊ weɪ ɪts nɑːt raɪt wɪˈðaʊt ðə laɪt/",
    parts: [
      { en: "No way!", uz: "Aslo! Hecham!" },
      { en: "It's not right", uz: "Bu to‘g‘ri bo‘lmaydi" },
      { en: "without the light", uz: "chiroqlarsiz" }
    ],
    uzbekFull: "Hecham! Chiroqlarsiz buning to‘g‘ri bo‘lishi mumkin emas.",
    note: "no way — aslo, hecham; without — ...siz; it's not right — bu to‘g‘ri emas, bu holat mos emas;"
  },
  {
    num: 30,
    time: "00:01:09,719 --> 00:01:11,439",
    english: "It just wouldn't be magical.",
    transcription: "/ɪt dʒʌst ˈwʊdənt biː ˈmædʒɪkəl/",
    parts: [
      { en: "It just wouldn't be", uz: "Bu ... bo‘lmas edi" },
      { en: "magical", uz: "sehrli, sehr-joduli" }
    ],
    uzbekFull: "Buning hech qanday sehrli jozibasi bo‘lmas edi.",
    note: "wouldn't — would not qisqartmasi; magical — sehrli, sehr-joduli; just — bu yerda ta'kid ma'nosida;"
  },
  {
    num: 33,
    time: "00:01:14,599 --> 00:01:17,359",
    english: "Santa Claus is about to come to Tom Thomas,",
    transcription: "/ˈsæntə klɔːz ɪz əˈbaʊt tə kʌm tə tɑːm ˈtɑːməs/",
    parts: [
      { en: "Santa Claus", uz: "Qorbobo" },
      { en: "is about to come", uz: "hozir kelmoqchi" },
      { en: "to Tom Thomas", uz: "Tom Tomasning oldiga" }
    ],
    uzbekFull: "Qorbobo hozir Tom Tomasning oldiga kelmoqchi,",
    note: "be about to — hozir ...moqchi bo‘lmoq; come to someone — birovning oldiga kelmoq;"
  },
  {
    num: 34,
    time: "00:01:17,480 --> 00:01:20,439",
    english: "but the string lights on the tree, they all burned out!",
    transcription: "/bʌt ðə ˈstrɪŋ laɪts ɑːn ðə triː ðeɪ ɔːl bɜːrnd aʊt/",
    parts: [
      { en: "but the string lights on the tree", uz: "lekin archadagi chiroqlar tizmasi" },
      { en: "they all burned out", uz: "ularning hammasi kuyib qolgan" }
    ],
    uzbekFull: "Lekin archadagi chiroqlar tizmasining hammasi kuyib qolgan!",
    note: "string lights — chiroqlar tizmasi; burn out — kuyib ishlamay qolmoq; they all — ularning hammasi;"
  },
  {
    num: 35,
    time: "00:01:21,000 --> 00:01:22,799",
    english: "They all burned out? Really?",
    transcription: "/ðeɪ ɔːl bɜːrnd aʊt ˈrɪəli/",
    parts: [
      { en: "They all burned out?", uz: "Ularning hammasi kuyib qoldimi?" },
      { en: "Really?", uz: "Rostdanmi?" }
    ],
    uzbekFull: "Ularning hammasi kuyib qoldimi? Rostdanmi?",
    note: "burn out — kuyib ishlamay qolmoq; really — rostdanmi, haqiqatanmi;"
  },
  {
    num: 36,
    time: "00:01:22,799 --> 00:01:28,640",
    english: "The bulbs in a string light are connected together like a chain",
    transcription: "/ðə bʌlbz ɪn ə ˈstrɪŋ laɪt ɑːr kəˈnektɪd təˈɡeðər laɪk ə tʃeɪn/",
    parts: [
      { en: "The bulbs in a string light", uz: "Chiroqlar tizmasidagi lampochkalar" },
      { en: "are connected together", uz: "bir-biriga ulangan" },
      { en: "like a chain", uz: "zanjir kabi" }
    ],
    uzbekFull: "Chiroqlar tizmasidagi lampochkalar zanjir kabi bir-biriga ulangan.",
    note: "bulb — lampochka; be connected together — bir-biriga ulangan bo‘lmoq; like a chain — zanjir kabi;"
  },
  {
    num: 37,
    time: "00:01:28,640 --> 00:01:30,959",
    english: "with a piece of wire between each bulb.",
    transcription: "/wɪð ə piːs əv ˈwaɪər bɪˈtwiːn iːtʃ bʌlb/",
    parts: [
      { en: "with a piece of wire", uz: "bir bo‘lak sim bilan" },
      { en: "between each bulb", uz: "har bir lampochka orasida" }
    ],
    uzbekFull: "Har bir lampochka orasida bir bo‘lak sim bo‘ladi.",
    note: "a piece of — bir bo‘lak; wire — sim; between — orasida; each — har bir;"
  },
  {
    num: 38,
    time: "00:01:31,319 --> 00:01:34,759",
    english: "When you turn on a string light, electricity flows through the wire",
    transcription: "/wen juː tɜːrn ɑːn ə ˈstrɪŋ laɪt ɪˌlekˈtrɪsəti floʊz θruː ðə ˈwaɪər/",
    parts: [
      { en: "When you turn on", uz: "Siz yoqqaningizda" },
      { en: "a string light", uz: "chiroqlar tizmasini" },
      { en: "electricity flows", uz: "elektr toki oqadi" },
      { en: "through the wire", uz: "sim orqali" }
    ],
    uzbekFull: "Chiroqlar tizmasini yoqqaningizda, sim orqali elektr toki oqadi.",
    note: "turn on — yoqmoq; electricity — elektr toki; flow — oqmoq; through — orqali;"
  },
  {
    num: 39,
    time: "00:01:34,759 --> 00:01:37,239",
    english: "lighting up each of the bulbs along its way.",
    transcription: "/ˈlaɪtɪŋ ʌp iːtʃ əv ðə bʌlbz əˈlɔːŋ ɪts weɪ/",
    parts: [
      { en: "lighting up", uz: "yoqib, yoritib" },
      { en: "each of the bulbs", uz: "har bir lampochkani" },
      { en: "along its way", uz: "o‘tish yo‘li bo‘ylab" }
    ],
    uzbekFull: "Elektr toki yo‘l-yo‘lakay har bir lampochkani yoritadi.",
    note: "light up — yoritmoq, chiroqni yoqmoq; each of — ...ning har biri; along its way — o‘tish yo‘li bo‘ylab;"
  },
  {
    num: 40,
    time: "00:01:37,599 --> 00:01:41,039",
    english: "But if any of the bulbs gets burned out, the circuit will be broken",
    transcription: "/bʌt ɪf ˈeni əv ðə bʌlbz ɡets bɜːrnd aʊt ðə ˈsɜːrkɪt wɪl biː ˈbroʊkən/",
    parts: [
      { en: "But if", uz: "Lekin agar" },
      { en: "any of the bulbs gets burned out", uz: "lampochkalardan bittasi kuyib qolsa" },
      { en: "the circuit will be broken", uz: "elektr zanjiri uziladi" }
    ],
    uzbekFull: "Lekin lampochkalardan bittasi kuyib qolsa, elektr zanjiri uziladi.",
    note: "any of — ...dan birortasi; get burned out — kuyib qolmoq; circuit — elektr zanjiri; be broken — uzilgan bo‘lmoq;"
  },
  {
    num: 41,
    time: "00:01:41,039 --> 00:01:43,340",
    english: "and the electricity will stop flowing.",
    transcription: "/ænd ðiː ɪˌlekˈtrɪsəti wɪl stɑːp ˈfloʊɪŋ/",
    parts: [
      { en: "and the electricity", uz: "va elektr toki" },
      { en: "will stop flowing", uz: "oqishdan to‘xtaydi" }
    ],
    uzbekFull: "Va elektr toki oqishdan to‘xtaydi.",
    note: "stop doing something — biror ishni qilishdan to‘xtamoq; flow — oqmoq; flowing — oqish;"
  },
  {
    num: 42,
    time: "00:01:43,780 --> 00:01:46,719",
    english: "That means one bad bulb will make all of the lights go out.",
    transcription: "/ðæt miːnz wʌn bæd bʌlb wɪl meɪk ɔːl əv ðə laɪts ɡoʊ aʊt/",
    parts: [
      { en: "That means", uz: "Bu degani" },
      { en: "one bad bulb", uz: "bitta nosoz lampochka" },
      { en: "will make", uz: "sabab bo‘ladi" },
      { en: "all of the lights go out", uz: "barcha chiroqlarning o‘chishiga" }
    ],
    uzbekFull: "Bu degani, bitta nosoz lampochka barcha chiroqlarning o‘chishiga sabab bo‘ladi.",
    note: "that means — bu degani; bad bulb — nosoz lampochka; make something do something — biror narsani ... qilishiga sabab bo‘lmoq; go out — o‘chmoq;"
  },
  {
    num: 43,
    time: "00:01:47,299 --> 00:01:49,620",
    english: "So if you want to fix a string light with a bad bulb,",
    transcription: "/soʊ ɪf juː wɑːnt tə fɪks ə ˈstrɪŋ laɪt wɪð ə bæd bʌlb/",
    parts: [
      { en: "So if you want to fix", uz: "Demak, agar tuzatmoqchi bo‘lsangiz" },
      { en: "a string light", uz: "chiroqlar tizmasini" },
      { en: "with a bad bulb", uz: "nosoz lampochkasi bo‘lgan" }
    ],
    uzbekFull: "Demak, nosoz lampochkasi bo‘lgan chiroqlar tizmasini tuzatmoqchi bo‘lsangiz,",
    note: "want to fix — tuzatmoqchi bo‘lmoq; string light — chiroqlar tizmasi; bad bulb — nosoz lampochka;"
  },
  {
    num: 44,
    time: "00:01:49,620 --> 00:01:51,140",
    english: "the answer is really simple.",
    transcription: "/ðiː ˈænsər ɪz ˈrɪəli ˈsɪmpəl/",
    parts: [
      { en: "the answer", uz: "yechimi" },
      { en: "is really simple", uz: "juda oddiy" }
    ],
    uzbekFull: "Yechimi juda oddiy.",
    note: "answer — javob, yechim; really — juda, haqiqatan; simple — oddiy;"
  },
  {
    num: 45,
    time: "00:01:51,140 --> 00:01:53,659",
    english: "Just find the bad one and put a new one in!",
    transcription: "/dʒʌst faɪnd ðə bæd wʌn ænd pʊt ə nuː wʌn ɪn/",
    parts: [
      { en: "Just find", uz: "Shunchaki toping" },
      { en: "the bad one", uz: "nosozini" },
      { en: "and put a new one in", uz: "va o‘rniga yangisini qo‘ying" }
    ],
    uzbekFull: "Shunchaki nosoz lampochkani toping va o‘rniga yangisini qo‘ying!",
    note: "just — shunchaki; find — topmoq; put ... in — ichiga joylashtirmoq; a new one — yangisi;"
  },
  {
    num: 46,
    time: "00:01:57,019 --> 00:01:59,819",
    english: "So, do we have a spare bulb around here?",
    transcription: "/soʊ duː wiː hæv ə sper bʌlb əˈraʊnd hɪr/",
    parts: [
      { en: "So", uz: "Xo‘sh" },
      { en: "do we have", uz: "bizda bormi" },
      { en: "a spare bulb", uz: "zaxira lampochka" },
      { en: "around here?", uz: "shu atrofda?" }
    ],
    uzbekFull: "Xo‘sh, shu atrofda zaxira lampochkamiz bormi?",
    note: "spare — zaxira, ortiqcha; bulb — lampochka; around here — shu atrofda;"
  },
  {
    num: 47,
    time: "00:01:59,939 --> 00:02:01,060",
    english: "I'll get it for you.",
    transcription: "/aɪl ɡet ɪt fɔːr juː/",
    parts: [
      { en: "I'll get it", uz: "Men uni olib kelaman" },
      { en: "for you", uz: "senga" }
    ],
    uzbekFull: "Men uni senga olib kelaman.",
    note: "I'll — I will qisqartmasi; get something for someone — birov uchun biror narsani olib kelmoq;"
  },
  {
    num: 48,
    time: "00:02:01,219 --> 00:02:02,739",
    english: "I know where it is.",
    transcription: "/aɪ noʊ wer ɪt ɪz/",
    parts: [
      { en: "I know", uz: "Men bilaman" },
      { en: "where it is", uz: "u qayerdaligini" }
    ],
    uzbekFull: "Uning qayerdaligini bilaman.",
    note: "I know — men bilaman; where it is — u qayerdaligi; bu yerda bilvosita so‘roq gap tartibi ishlatilgan;"
  },
  {
    num: 50,
    time: "00:02:07,659 --> 00:02:09,819",
    english: "Hold up Santa Claus for a while!",
    transcription: "/hoʊld ʌp ˈsæntə klɔːz fɔːr ə waɪl/",
    parts: [
      { en: "Hold up", uz: "Ushlab tur, to‘xtatib tur" },
      { en: "Santa Claus", uz: "Qorboboni" },
      { en: "for a while", uz: "biroz vaqt" }
    ],
    uzbekFull: "Qorboboni biroz vaqt ushlab tur!",
    note: "hold up — ushlab turmoq, kechiktirmoq; for a while — biroz vaqtga;"
  },
  {
    num: 51,
    time: "00:02:10,340 --> 00:02:14,060",
    english: "We need a little time to find and replace that bad light for you.",
    transcription: "/wiː niːd ə ˈlɪtəl taɪm tə faɪnd ænd rɪˈpleɪs ðæt bæd laɪt fɔːr juː/",
    parts: [
      { en: "We need a little time", uz: "Bizga biroz vaqt kerak" },
      { en: "to find and replace", uz: "topish va almashtirish uchun" },
      { en: "that bad light", uz: "ana shu nosoz chiroqni" },
      { en: "for you", uz: "sening uchun" }
    ],
    uzbekFull: "Ana shu nosoz chiroqni topib, almashtirishimiz uchun bizga biroz vaqt kerak.",
    note: "need time to — ... qilish uchun vaqt kerak bo‘lmoq; find — topmoq; replace — almashtirmoq; bad light — nosoz chiroq;"
  },
  {
    num: 52,
    time: "00:02:14,300 --> 00:02:15,300",
    english: "I'll try to.",
    transcription: "/aɪl traɪ tuː/",
    parts: [
      { en: "I'll try", uz: "Men harakat qilaman" },
      { en: "to", uz: "shunday qilishga" }
    ],
    uzbekFull: "Harakat qilib ko‘raman.",
    note: "try to — ... qilishga harakat qilmoq; I'll — I will qisqartmasi; to bu yerda oldingi fe'lni takrorlamaslik uchun qolgan;"
  },
  {
    num: 53,
    time: "00:02:17,099 --> 00:02:20,180",
    english: "Tom Thomas, Santa Claus is already here!",
    transcription: "/tɑːm ˈtɑːməs ˈsæntə klɔːz ɪz ɔːlˈredi hɪr/",
    parts: [
      { en: "Tom Thomas", uz: "Tom Tomas" },
      { en: "Santa Claus", uz: "Qorbobo" },
      { en: "is already here", uz: "allaqachon yetib keldi" }
    ],
    uzbekFull: "Tom Tomas, Qorbobo allaqachon yetib keldi!",
    note: "already — allaqachon; be here — shu yerda bo‘lmoq, yetib kelmoq;"
  },
  {
    num: 54,
    time: "00:02:20,180 --> 00:02:22,140",
    english: "Ho-ho-ho!",
    transcription: "/hoʊ hoʊ hoʊ/",
    parts: [
      { en: "Ho-ho-ho!", uz: "Ho-ho-ho!" }
    ],
    uzbekFull: "Ho-ho-ho!",
    note: "ho-ho-ho — Qorboboning o‘ziga xos kulgisi;"
  },
  {
    num: 55,
    time: "00:02:22,740 --> 00:02:24,659",
    english: "I got one thing to do.",
    transcription: "/aɪ ɡɑːt wʌn θɪŋ tə duː/",
    parts: [
      { en: "I got", uz: "Menda bor" },
      { en: "one thing", uz: "bitta ish" },
      { en: "to do", uz: "qilishim kerak bo‘lgan" }
    ],
    uzbekFull: "Qilishim kerak bo‘lgan bitta ishim bor.",
    note: "I got — og‘zaki nutqda I have ma'nosida; one thing to do — qilinishi kerak bo‘lgan bitta ish;"
  },
  {
    num: 56,
    time: "00:02:25,020 --> 00:02:27,260",
    english: "So, let's find the bad bulb!",
    transcription: "/soʊ lets faɪnd ðə bæd bʌlb/",
    parts: [
      { en: "So", uz: "Xo‘sh" },
      { en: "let's find", uz: "topaylik" },
      { en: "the bad bulb", uz: "nosoz lampochkani" }
    ],
    uzbekFull: "Xo‘sh, nosoz lampochkani topaylik!",
    note: "let's — ... qilaylik; find — topmoq; bad bulb — nosoz lampochka;"
  },
  {
    num: 57,
    time: "00:02:28,939 --> 00:02:30,700",
    english: "OK, Papus, let's go!",
    transcription: "/oʊˈkeɪ ˈpɑːpəs lets ɡoʊ/",
    parts: [
      { en: "OK, Papus", uz: "Xo‘p, Papus" },
      { en: "let's go", uz: "ketdik" }
    ],
    uzbekFull: "Xo‘p, Papus, ketdik!",
    note: "let's go — ketdik, boraylik;"
  },
  {
    num: 58,
    time: "00:02:31,700 --> 00:02:32,740",
    english: "Hmm. This one's working.",
    transcription: "/həm ðɪs wʌnz ˈwɜːrkɪŋ/",
    parts: [
      { en: "This one's", uz: "Bunisi" },
      { en: "working", uz: "ishlayapti" }
    ],
    uzbekFull: "Hmm. Bunisi ishlayapti.",
    note: "this one — bunisi; working — ishlayotgan, ishlayapti; work — ishlamoq;"
  },
  {
    num: 59,
    time: "00:02:33,740 --> 00:02:35,260",
    english: "Maybe this one burned out.",
    transcription: "/ˈmeɪbi ðɪs wʌn bɜːrnd aʊt/",
    parts: [
      { en: "Maybe", uz: "Balki" },
      { en: "this one", uz: "bunisi" },
      { en: "burned out", uz: "kuyib qolgandir" }
    ],
    uzbekFull: "Balki bunisi kuyib qolgandir.",
    note: "maybe — balki, ehtimol; burn out — kuyib ishlamay qolmoq;"
  },
  {
    num: 60,
    time: "00:02:35,700 --> 00:02:36,300",
    english: "Nope!",
    transcription: "/noʊp/",
    parts: [
      { en: "Nope!", uz: "Yo‘q!" }
    ],
    uzbekFull: "Yo‘q!",
    note: "nope — no so‘zining norasmiy shakli;"
  },
  {
    num: 61,
    time: "00:02:36,500 --> 00:02:37,300",
    english: "And that?",
    transcription: "/ænd ðæt/",
    parts: [
      { en: "And that?", uz: "Bunisi-chi?" }
    ],
    uzbekFull: "Bunisi-chi?",
    note: "and that? — bunisi-chi?; that — ana u, o‘sha;"
  },
  {
    num: 62,
    time: "00:02:38,219 --> 00:02:39,500",
    english: "It lights fine.",
    transcription: "/ɪt laɪts faɪn/",
    parts: [
      { en: "It lights", uz: "U yonadi" },
      { en: "fine", uz: "yaxshi, bemalol" }
    ],
    uzbekFull: "U yaxshi yonadi.",
    note: "light — yonmoq; fine — yaxshi, muammosiz;"
  },
  {
    num: 63,
    time: "00:02:39,580 --> 00:02:42,140",
    english: "Santa Claus is getting very hot out here.",
    transcription: "/ˈsæntə klɔːz ɪz ˈɡetɪŋ ˈveri hɑːt aʊt hɪr/",
    parts: [
      { en: "Santa Claus", uz: "Qorbobo" },
      { en: "is getting very hot", uz: "juda qizib ketyapti" },
      { en: "out here", uz: "bu yerda tashqarida" }
    ],
    uzbekFull: "Qorbobo bu yerda juda qizib ketyapti.",
    note: "get hot — qizib ketmoq; very — juda; out here — bu yerda, tashqarida;"
  },
  {
    num: 64,
    time: "00:02:42,140 --> 00:02:43,140",
    english: "Hold on!",
    transcription: "/hoʊld ɑːn/",
    parts: [
      { en: "Hold on!", uz: "Biroz kut!" }
    ],
    uzbekFull: "Biroz kut!",
    note: "hold on — kutib turmoq, shoshmaslik;"
  },
  {
    num: 65,
    time: "00:02:44,020 --> 00:02:45,580",
    english: "Simka, what's up?",
    transcription: "/ˈsɪmkə wʌts ʌp/",
    parts: [
      { en: "Simka", uz: "Simka" },
      { en: "what's up?", uz: "nima bo‘ldi?" }
    ],
    uzbekFull: "Simka, nima bo‘ldi?",
    note: "what's up? — nima bo‘ldi?, nima gap?; norasmiy so‘rashuv;"
  },
  {
    num: 66,
    time: "00:02:46,140 --> 00:02:49,340",
    english: "We checked all the bulbs but couldn't find a bad one.",
    transcription: "/wiː tʃekt ɔːl ðə bʌlbz bʌt ˈkʊdənt faɪnd ə bæd wʌn/",
    parts: [
      { en: "We checked all the bulbs", uz: "Biz barcha lampochkalarni tekshirdik" },
      { en: "but couldn't find", uz: "lekin topa olmadik" },
      { en: "a bad one", uz: "nosozini" }
    ],
    uzbekFull: "Biz barcha lampochkalarni tekshirdik, lekin nosozini topa olmadik.",
    note: "check — tekshirmoq; checked — Past Simple shakli; couldn't — could not qisqartmasi, qila olmadi; a bad one — nosoz bittasi;"
  },
  {
    num: 67,
    time: "00:02:50,180 --> 00:02:52,819",
    english: "Huh? I guess this year won't be magical.",
    transcription: "/hʌ aɪ ɡes ðɪs jɪr woʊnt biː ˈmædʒɪkəl/",
    parts: [
      { en: "Huh?", uz: "A?" },
      { en: "I guess", uz: "Menimcha" },
      { en: "this year won't be magical", uz: "bu yil sehrli bo‘lmaydi" }
    ],
    uzbekFull: "A? Menimcha, bu yil sehrli bo‘lmaydi.",
    note: "I guess — menimcha, chamamda; won't — will not qisqartmasi; magical — sehrli;"
  },
  {
    num: 68,
    time: "00:02:53,680 --> 00:02:55,719",
    english: "Okay, Mom, just come on in.",
    transcription: "/oʊˈkeɪ mɑːm dʒʌst kʌm ɑːn ɪn/",
    parts: [
      { en: "Okay, Mom", uz: "Xo‘p, oyijon" },
      { en: "just come on in", uz: "ichkariga kiravering" }
    ],
    uzbekFull: "Xo‘p, oyijon, ichkariga kiravering.",
    note: "come on in — bemalol ichkariga kirmoq; just — bu yerda gapni yumshatuvchi so‘z;"
  },
  {
    num: 69,
    time: "00:02:56,280 --> 00:02:59,200",
    english: "Ho, ho, ho! Hello there, Tom Thomas.",
    transcription: "/hoʊ hoʊ hoʊ həˈloʊ ðer tɑːm ˈtɑːməs/",
    parts: [
      { en: "Ho, ho, ho!", uz: "Ho-ho-ho!" },
      { en: "Hello there", uz: "Salom" },
      { en: "Tom Thomas", uz: "Tom Tomas" }
    ],
    uzbekFull: "Ho-ho-ho! Salom, Tom Tomas.",
    note: "hello there — salom; ho-ho-ho — Qorboboning kulgisi;"
  },
  {
    num: 70,
    time: "00:02:59,840 --> 00:03:03,140",
    english: "So tell me now, have you been good all year?",
    transcription: "/soʊ tel miː naʊ hæv juː bɪn ɡʊd ɔːl jɪr/",
    parts: [
      { en: "So tell me now", uz: "Xo‘sh, endi menga ayt-chi" },
      { en: "have you been good", uz: "yaxshi bola bo‘ldingmi" },
      { en: "all year?", uz: "butun yil davomida?" }
    ],
    uzbekFull: "Xo‘sh, endi menga ayt-chi, butun yil davomida yaxshi bola bo‘ldingmi?",
    note: "tell me — menga ayt; have you been — Present Perfect shakli; be good — yaxshi bo‘lmoq, o‘zini yaxshi tutmoq; all year — butun yil davomida;"
  },
  {
    num: 71,
    time: "00:03:03,480 --> 00:03:05,439",
    english: "Huh, why aren't the lights on the tree burning?",
    transcription: "/hʌ waɪ ɑːrənt ðə laɪts ɑːn ðə triː ˈbɜːrnɪŋ/",
    parts: [
      { en: "Huh, why aren't", uz: "A, nega ...mayapti" },
      { en: "the lights on the tree", uz: "archadagi chiroqlar" },
      { en: "burning?", uz: "yonmayapti?" }
    ],
    uzbekFull: "A, nega archadagi chiroqlar yonmayapti?",
    note: "why aren't ...? — nega ...mayapti?; burn — yonmoq; burning — yonayotgan;"
  },
  {
    num: 72,
    time: "00:03:06,080 --> 00:03:07,700",
    english: "So then let's say it together.",
    transcription: "/soʊ ðen lets seɪ ɪt təˈɡeðər/",
    parts: [
      { en: "So then", uz: "Unda" },
      { en: "let's say it", uz: "uni aytaylik" },
      { en: "together", uz: "birgalikda" }
    ],
    uzbekFull: "Unda uni birgalikda aytaylik.",
    note: "let's — ... qilaylik; say — aytmoq; together — birgalikda;"
  },
  {
    num: 73,
    time: "00:03:08,200 --> 00:03:10,100",
    english: "One, two, three!",
    transcription: "/wʌn tuː θriː/",
    parts: [
      { en: "One, two, three!", uz: "Bir, ikki, uch!" }
    ],
    uzbekFull: "Bir, ikki, uch!",
    note: ""
  },
  {
    num: 74,
    time: "00:03:10,640 --> 00:03:10,980",
    english: "Ow!",
    transcription: "/aʊ/",
    parts: [
      { en: "Ow!", uz: "Voy!" }
    ],
    uzbekFull: "Voy!",
    note: "ow — og‘riq sezilganda aytiladigan undov;"
  },
  {
    num: 75,
    time: "00:03:11,980 --> 00:03:14,180",
    english: "Papus, I found one more bulb!",
    transcription: "/ˈpɑːpəs aɪ faʊnd wʌn mɔːr bʌlb/",
    parts: [
      { en: "Papus", uz: "Papus" },
      { en: "I found", uz: "Men topdim" },
      { en: "one more bulb", uz: "yana bitta lampochka" }
    ],
    uzbekFull: "Papus, men yana bitta lampochka topdim!",
    note: "find — topmoq; found — find fe'lining Past Simple shakli; one more — yana bitta;"
  },
  {
    num: 76,
    time: "00:03:16,600 --> 00:03:18,500",
    english: "Here's the one that's not working.",
    transcription: "/hɪrz ðə wʌn ðæts nɑːt ˈwɜːrkɪŋ/",
    parts: [
      { en: "Here's the one", uz: "Mana o‘sha" },
      { en: "that's not working", uz: "ishlamayotgan" }
    ],
    uzbekFull: "Mana, ishlamayotgan lampochka.",
    note: "here's — mana; the one that's ... — ... bo‘lgan narsa; not working — ishlamayotgan;"
  },
  {
    num: 77,
    time: "00:03:19,460 --> 00:03:22,139",
    english: "One, two, three!",
    transcription: "/wʌn tuː θriː/",
    parts: [
      { en: "One, two, three!", uz: "Bir, ikki, uch!" }
    ],
    uzbekFull: "Bir, ikki, uch!",
    note: ""
  },
  {
    num: 78,
    time: "00:03:22,460 --> 00:03:24,620",
    english: "Lights light up the tree!",
    transcription: "/laɪts laɪt ʌp ðə triː/",
    parts: [
      { en: "Lights", uz: "Chiroqlar" },
      { en: "light up", uz: "yorit" },
      { en: "the tree!", uz: "archani!" }
    ],
    uzbekFull: "Chiroqlar, archani yorit!",
    note: "light up — yoritmoq; bu yerda chiroqlarni yoqish uchun aytilgan sehrli ibora;"
  },
  {
    num: 79,
    time: "00:03:26,860 --> 00:03:29,099",
    english: "Huh? Now we need to replace this bulb with a new one.",
    transcription: "/hʌ naʊ wiː niːd tə rɪˈpleɪs ðɪs bʌlb wɪð ə nuː wʌn/",
    parts: [
      { en: "Huh?", uz: "A?" },
      { en: "Now we need to", uz: "Endi biz ... qilishimiz kerak" },
      { en: "replace this bulb", uz: "bu lampochkani almashtirishimiz" },
      { en: "with a new one", uz: "yangisiga" }
    ],
    uzbekFull: "A? Endi bu lampochkani yangisiga almashtirishimiz kerak.",
    note: "need to — ... qilishi kerak; replace A with B — A ni B ga almashtirmoq; a new one — yangisi;"
  },
  {
    num: 80,
    time: "00:03:29,340 --> 00:03:30,860",
    english: "So where's Masiya?",
    transcription: "/soʊ werz məˈsiːjə/",
    parts: [
      { en: "So", uz: "Xo‘sh" },
      { en: "where's Masiya?", uz: "Masiya qayerda?" }
    ],
    uzbekFull: "Xo‘sh, Masiya qayerda?",
    note: "where's — where is qisqartmasi;"
  },
  {
    num: 81,
    time: "00:03:31,219 --> 00:03:34,060",
    english: "Show your light, oh tree!",
    transcription: "/ʃoʊ jər laɪt oʊ triː/",
    parts: [
      { en: "Show your light", uz: "Nuringni ko‘rsat" },
      { en: "oh tree!", uz: "ey, archa!" }
    ],
    uzbekFull: "Ey archa, nuringni ko‘rsat!",
    note: "show — ko‘rsatmoq; light — nur, yorug‘lik; oh — undalma oldidan keladigan undov;"
  },
  {
    num: 82,
    time: "00:03:36,699 --> 00:03:38,259",
    english: "Hurrah!",
    transcription: "/hʊˈrɑː/",
    parts: [
      { en: "Hurrah!", uz: "Ura!" }
    ],
    uzbekFull: "Ura!",
    note: "hurrah — quvonch va g‘alabani ifodalovchi undov;"
  },
  {
    num: 83,
    time: "00:03:41,139 --> 00:03:42,539",
    english: "That was really hard!",
    transcription: "/ðæt wəz ˈrɪəli hɑːrd/",
    parts: [
      { en: "That was", uz: "Bu ... bo‘ldi" },
      { en: "really hard", uz: "haqiqatan ham qiyin" }
    ],
    uzbekFull: "Bu haqiqatan ham qiyin bo‘ldi!",
    note: "that was — bu ... edi/bo‘ldi; really — haqiqatan, juda; hard — qiyin;"
  },
  {
    num: 84,
    time: "00:03:42,780 --> 00:03:44,500",
    english: "I see you already got it shining.",
    transcription: "/aɪ siː juː ɔːlˈredi ɡɑːt ɪt ˈʃaɪnɪŋ/",
    parts: [
      { en: "I see", uz: "Ko‘rib turibman" },
      { en: "you already got it", uz: "sen uni allaqachon ... qilding" },
      { en: "shining", uz: "porlaydigan, yoniq" }
    ],
    uzbekFull: "Ko‘rib turibman, sen uni allaqachon yondirib qo‘yibsan.",
    note: "I see — ko‘rib turibman, tushundim; already — allaqachon; get something doing — biror narsani muayyan holatga keltirmoq; shining — porlayotgan;"
  },
  {
    num: 85,
    time: "00:03:44,699 --> 00:03:46,900",
    english: "But where did you manage to find a new bulb?",
    transcription: "/bʌt wer dɪd juː ˈmænɪdʒ tə faɪnd ə nuː bʌlb/",
    parts: [
      { en: "But where", uz: "Lekin qayerdan" },
      { en: "did you manage to find", uz: "topishga muvaffaq bo‘lding" },
      { en: "a new bulb?", uz: "yangi lampochkani?" }
    ],
    uzbekFull: "Lekin yangi lampochkani qayerdan topishga muvaffaq bo‘lding?",
    note: "manage to — uddalamoq, muvaffaq bo‘lmoq; find — topmoq; did — Past Simple so‘roq shaklining yordamchi fe'li;"
  },
  {
    num: 86,
    time: "00:03:46,900 --> 00:03:49,539",
    english: "We've got Papus to act as the bulb!",
    transcription: "/wiːv ɡɑːt ˈpɑːpəs tə ækt æz ðə bʌlb/",
    parts: [
      { en: "We've got Papus", uz: "Bizda Papus bor" },
      { en: "to act as", uz: "vazifasini bajaradigan" },
      { en: "the bulb!", uz: "lampochka!" }
    ],
    uzbekFull: "Bizda lampochka vazifasini bajaradigan Papus bor!",
    note: "we've got — we have got qisqartmasi, bizda bor; act as — ... vazifasini bajarmoq; bulb — lampochka;"
  },
  {
    num: 87,
    time: "00:03:50,780 --> 00:03:52,020",
    english: "Tideesh!",
    transcription: "/taɪˈdiːʃ/",
    parts: [
      { en: "Tideesh!", uz: "Tideesh!" }
    ],
    uzbekFull: "Tideesh!",
    note: "Tideesh — Fixikslarga xos undov; aniq lug‘aviy tarjimasi yo‘q;"
  },
  {
    num: 88,
    time: "00:03:52,379 --> 00:03:53,340",
    english: "Tideesh!",
    transcription: "/taɪˈdiːʃ/",
    parts: [
      { en: "Tideesh!", uz: "Tideesh!" }
    ],
    uzbekFull: "Tideesh!",
    note: "Tideesh — Fixikslarga xos undov; aniq lug‘aviy tarjimasi yo‘q;"
  },
  {
    num: 89,
    time: "00:03:54,020 --> 00:03:57,740",
    english: "Ah, what a hero! Pull me up so we can put this bulb in!",
    transcription: "/ɑː wʌt ə ˈhɪroʊ pʊl miː ʌp soʊ wiː kæn pʊt ðɪs bʌlb ɪn/",
    parts: [
      { en: "Ah, what a hero!", uz: "Voy, qanday qahramon!" },
      { en: "Pull me up", uz: "Meni yuqoriga tort" },
      { en: "so we can", uz: "shunda biz ... olamiz" },
      { en: "put this bulb in", uz: "bu lampochkani joyiga qo‘yishimiz" }
    ],
    uzbekFull: "Voy, qanday qahramon! Meni yuqoriga tort, shunda bu lampochkani joyiga qo‘ya olamiz!",
    note: "what a hero — qanday qahramon; pull someone up — kimnidir yuqoriga tortmoq; so — shunda, ... uchun; put in — ichiga joylashtirmoq;"
  },
  {
    num: 90,
    time: "00:03:59,700 --> 00:04:00,900",
    english: "On Christmas Eve,",
    transcription: "/ɑːn ˈkrɪsməs iːv/",
    parts: [
      { en: "On Christmas Eve", uz: "Rojdestvo arafasida" }
    ],
    uzbekFull: "Rojdestvo arafasida,",
    note: "Christmas Eve — Rojdestvo bayrami arafasidagi kecha; on — muayyan kun yoki sana bilan ishlatiladi;"
  },
  {
    num: 93,
    time: "00:04:05,939 --> 00:04:07,659",
    english: "Our spirits light up",
    transcription: "/aʊər ˈspɪrɪts laɪt ʌp/",
    parts: [
      { en: "Our spirits", uz: "Ruhimiz, ko‘nglimiz" },
      { en: "light up", uz: "yorishadi, charaqlaydi" }
    ],
    uzbekFull: "Ko‘nglimiz yorishadi.",
    note: "spirit — ruh, kayfiyat; light up — yoritmoq, yorishmoq; bu yerda ko‘ngilning quvonchga to‘lishi ma'nosida;"
  },
  {
    num: 94,
    time: "00:04:08,460 --> 00:04:09,460",
    english: "And on the tree,",
    transcription: "/ænd ɑːn ðə triː/",
    parts: [
      { en: "And", uz: "Va" },
      { en: "on the tree", uz: "archada" }
    ],
    uzbekFull: "Va archada,",
    note: "on the tree — archa ustida, archada;"
  },
  {
    num: 97,
    time: "00:04:14,700 --> 00:04:16,460",
    english: "The lights burn brighter.",
    transcription: "/ðə laɪts bɜːrn ˈbraɪtər/",
    parts: [
      { en: "The lights", uz: "Chiroqlar" },
      { en: "burn brighter", uz: "yanada yorqinroq yonadi" }
    ],
    uzbekFull: "Chiroqlar yanada yorqinroq yonadi.",
    note: "burn — yonmoq; brighter — yanada yorqinroq; bright — yorqin;"
  },
  {
    num: 98,
    time: "00:04:16,899 --> 00:04:20,539",
    english: "Every year when no one is expecting",
    transcription: "/ˈevri jɪr wen noʊ wʌn ɪz ɪkˈspektɪŋ/",
    parts: [
      { en: "Every year", uz: "Har yili" },
      { en: "when no one is expecting", uz: "hech kim kutmagan paytda" }
    ],
    uzbekFull: "Har yili, hech kim kutmagan paytda,",
    note: "every year — har yili; no one — hech kim; expect — kutmoq; be expecting — kutayotgan bo‘lmoq;"
  },
  {
    num: 99,
    time: "00:04:20,539 --> 00:04:24,959",
    english: "From some place that no one could conceive",
    transcription: "/frəm sʌm pleɪs ðæt noʊ wʌn kʊd kənˈsiːv/",
    parts: [
      { en: "From some place", uz: "Qandaydir bir joydan" },
      { en: "that no one could conceive", uz: "hech kim tasavvur qila olmaydigan" }
    ],
    uzbekFull: "Hech kim tasavvur qila olmaydigan qandaydir bir joydan,",
    note: "some place — qandaydir joy; no one — hech kim; could — qila olardi; conceive — tasavvur qilmoq;"
  },
  {
    num: 100,
    time: "00:04:24,959 --> 00:04:29,620",
    english: "Appears a little miracle before us",
    transcription: "/əˈpɪrz ə ˈlɪtəl ˈmɪrəkəl bɪˈfɔːr ʌs/",
    parts: [
      { en: "Appears", uz: "Paydo bo‘ladi" },
      { en: "a little miracle", uz: "kichkina mo‘jiza" },
      { en: "before us", uz: "ko‘z o‘ngimizda" }
    ],
    uzbekFull: "Ko‘z o‘ngimizda kichkina bir mo‘jiza paydo bo‘ladi.",
    note: "appear — paydo bo‘lmoq; a little — kichkina, ozgina; miracle — mo‘jiza; before us — ko‘z o‘ngimizda;"
  },
  {
    num: 101,
    time: "00:04:29,620 --> 00:04:33,620",
    english: "Every year on Christmas Eve",
    transcription: "/ˈevri jɪr ɑːn ˈkrɪsməs iːv/",
    parts: [
      { en: "Every year", uz: "Har yili" },
      { en: "on Christmas Eve", uz: "Rojdestvo arafasida" }
    ],
    uzbekFull: "Har yili Rojdestvo arafasida.",
    note: "every year — har yili; Christmas Eve — Rojdestvo arafasi;"
  },
  {
    num: 106,
    time: "00:04:38,879 --> 00:04:39,919",
    english: "The clock it seems",
    transcription: "/ðə klɑːk ɪt siːmz/",
    parts: [
      { en: "The clock", uz: "Soat" },
      { en: "it seems", uz: "go‘yo" }
    ],
    uzbekFull: "Soat go‘yo...",
    note: "clock — soat; it seems — shunday ko‘rinadiki, go‘yo;"
  },
  {
    num: 108,
    time: "00:04:40,939 --> 00:04:42,219",
    english: "Is ticking slower",
    transcription: "/ɪz ˈtɪkɪŋ ˈsloʊər/",
    parts: [
      { en: "Is ticking", uz: "chiqillayapti" },
      { en: "slower", uz: "sekinroq" }
    ],
    uzbekFull: "Sekinroq chiqillayapti.",
    note: "tick — soatning chiqillashi; be ticking — chiqillayotgan bo‘lmoq; slower — sekinroq;"
  },
  {
    num: 109,
    time: "00:04:42,219 --> 00:04:44,139",
    english: "And suddenly",
    transcription: "/ænd ˈsʌdənli/",
    parts: [
      { en: "And", uz: "Va" },
      { en: "suddenly", uz: "birdaniga, kutilmaganda" }
    ],
    uzbekFull: "Va birdaniga...",
    note: "suddenly — birdaniga, kutilmaganda;"
  },
  {
    num: 111,
    time: "00:04:45,419 --> 00:04:46,139",
    english: "A miracle",
    transcription: "/ə ˈmɪrəkəl/",
    parts: [
      { en: "A miracle", uz: "Bir mo‘jiza" }
    ],
    uzbekFull: "Bir mo‘jiza.",
    note: "miracle — mo‘jiza;"
  },
  {
    num: 112,
    time: "00:04:46,139 --> 00:04:48,659",
    english: "On Christmas Eve, no one believes",
    transcription: "/ɑːn ˈkrɪsməs iːv noʊ wʌn bɪˈliːvz/",
    parts: [
      { en: "On Christmas Eve", uz: "Rojdestvo arafasida" },
      { en: "no one believes", uz: "hech kim ishonmaydi" }
    ],
    uzbekFull: "Rojdestvo arafasida hech kim ishonmaydi.",
    note: "no one — hech kim; believe — ishonmoq; believes — Present Simple, no one birlikda kelgani uchun fe'lga -s qo‘shilgan;"
  },
  {
    num: 113,
    time: "00:04:48,659 --> 00:04:50,860",
    english: "Christmas comes out of nowhere",
    transcription: "/ˈkrɪsməs kʌmz aʊt əv ˈnoʊwer/",
    parts: [
      { en: "Christmas", uz: "Rojdestvo" },
      { en: "comes out of nowhere", uz: "kutilmaganda paydo bo‘ladi" }
    ],
    uzbekFull: "Rojdestvo kutilmaganda kirib keladi.",
    note: "come out of nowhere — kutilmaganda paydo bo‘lmoq; Christmas — Rojdestvo bayrami;"
  },
  {
    num: 118,
    time: "00:05:08,719 --> 00:05:12,000",
    english: "On Christmas Eve, the clock",
    transcription: "/ɑːn ˈkrɪsməs iːv ðə klɑːk/",
    parts: [
      { en: "On Christmas Eve", uz: "Rojdestvo arafasida" },
      { en: "the clock", uz: "soat" }
    ],
    uzbekFull: "Rojdestvo arafasida soat...",
    note: "Christmas Eve — Rojdestvo arafasi; clock — soat; SRT oxiri tugallanmagan, gapning davomi berilmagan;"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = lessons;
}