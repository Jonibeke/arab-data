const lessons = [
  {
    num: 1,
    time: "00:00:00,000 --> 00:00:04,320",
    english: "The Ship in a Bottle",
    transcription: "/ðə ʃɪp ɪn ə ˈbɑːtəl/",
    parts: [
      { en: "The ship", uz: "Kema" },
      { en: "in a bottle", uz: "shisha idish ichidagi" }
    ],
    uzbekFull: "Shisha idish ichidagi kema.",
    note: "ship in a bottle — shisha idish ichida joylashtirilgan kema modeli;"
  },
  {
    num: 2,
    time: "00:00:04,480 --> 00:00:06,280",
    english: "Simka! Nolik!",
    transcription: "/ˈsɪmkə ˈnɑːlɪk/",
    parts: [
      { en: "Simka! Nolik!", uz: "Simka! Nolik!" }
    ],
    uzbekFull: "Simka! Nolik!",
    note: ""
  },
  {
    num: 3,
    time: "00:00:06,440 --> 00:00:08,240",
    english: "Here, take a look at this!",
    transcription: "/hɪr teɪk ə lʊk æt ðɪs/",
    parts: [
      { en: "Here", uz: "Mana" },
      { en: "take a look", uz: "bir qarab ko‘r" },
      { en: "at this", uz: "bunga" }
    ],
    uzbekFull: "Mana, bunga bir qarab ko‘r!",
    note: "take a look at — biror narsaga qaramoq, ko‘z tashlamoq;"
  },
  {
    num: 4,
    time: "00:00:08,359 --> 00:00:09,720",
    english: "Oh, wow!",
    transcription: "/oʊ waʊ/",
    parts: [
      { en: "Oh, wow!", uz: "Voy, ana xolos!" }
    ],
    uzbekFull: "Voy, ana xolos!",
    note: "wow — hayrat yoki qoyil qolishni ifodalaydigan undov;"
  },
  {
    num: 5,
    time: "00:00:09,880 --> 00:00:10,679",
    english: "Awesome!",
    transcription: "/ˈɔːsəm/",
    parts: [
      { en: "Awesome!", uz: "Ajoyib!" }
    ],
    uzbekFull: "Ajoyib!",
    note: "awesome — juda zo‘r, ajoyib;"
  },
  {
    num: 6,
    time: "00:00:10,919 --> 00:00:12,759",
    english: "Where did you get this from?",
    transcription: "/wer dɪd ju ɡet ðɪs frəm/",
    parts: [
      { en: "Where", uz: "Qayerdan" },
      { en: "did you get", uz: "olding" },
      { en: "this from", uz: "buni" }
    ],
    uzbekFull: "Buni qayerdan olding?",
    note: "Where did you get ... from? — ...ni qayerdan olding?; did — Past Simple so‘roq shaklida ishlatiladi;"
  },
  {
    num: 7,
    time: "00:00:13,080 --> 00:00:15,640",
    english: "From one of the shelves in Dad's office.",
    transcription: "/frəm wʌn əv ðə ʃelvz ɪn dædz ˈɔːfɪs/",
    parts: [
      { en: "From one of the shelves", uz: "Tokchalardan biridan" },
      { en: "in Dad's office", uz: "dadamning ishxonasidagi" }
    ],
    uzbekFull: "Dadamning ishxonasidagi tokchalardan biridan.",
    note: "one of the shelves — tokchalardan biri; Dad's — dadamning; shelf — tokcha, ko‘plik shakli shelves;"
  },
  {
    num: 8,
    time: "00:00:15,720 --> 00:00:18,280",
    english: "He's got lots of cool stuff in there.",
    transcription: "/hiz ɡɑːt lɑːts əv kuːl stʌf ɪn ðer/",
    parts: [
      { en: "He's got", uz: "Unda bor" },
      { en: "lots of cool stuff", uz: "juda ko‘p ajoyib narsalar" },
      { en: "in there", uz: "u yerda" }
    ],
    uzbekFull: "U yerda dadamning juda ko‘p ajoyib narsalari bor.",
    note: "He's got — unda bor, ega; lots of — juda ko‘p; stuff — narsalar, buyumlar;"
  },
  {
    num: 9,
    time: "00:00:19,199 --> 00:00:21,240",
    english: "That's cool! I'll be the captain!",
    transcription: "/ðæts kuːl aɪl bi ðə ˈkæptɪn/",
    parts: [
      { en: "That's cool!", uz: "Bu zo‘r ekan!" },
      { en: "I'll be", uz: "Men bo‘laman" },
      { en: "the captain", uz: "kapitan" }
    ],
    uzbekFull: "Bu zo‘r ekan! Men kapitan bo‘laman!",
    note: "I'll — I will qisqartmasi, kelasi zamon; captain — kema kapitani;"
  },
  {
    num: 10,
    time: "00:00:24,240 --> 00:00:28,320",
    english: "This is like a totally real sailing ship with masts, cordage and everything!",
    transcription: "/ðɪs ɪz laɪk ə ˈtoʊtəli ˈriːəl ˈseɪlɪŋ ʃɪp wɪð mæsts ˈkɔːrdɪdʒ ænd ˈevriθɪŋ/",
    parts: [
      { en: "This is like a totally real sailing ship", uz: "Bu xuddi haqiqiy yelkanli kemaga o‘xshaydi" },
      { en: "with masts", uz: "machtalari bilan" },
      { en: "cordage", uz: "arqon va troslari" },
      { en: "and everything", uz: "va boshqa barcha qismlari bilan" }
    ],
    uzbekFull: "Bu machtalari, arqonlari va boshqa barcha qismlari bilan xuddi haqiqiy yelkanli kemaga o‘xshaydi!",
    note: "totally — butunlay, mutlaqo; sailing ship — yelkanli kema; mast — kema machtasi; cordage — kemadagi arqonlar va troslar;"
  },
  {
    num: 11,
    time: "00:00:28,320 --> 00:00:31,839",
    english: "And how can it all get in there through such a little hole?",
    transcription: "/ænd haʊ kæn ɪt ɔːl ɡet ɪn ðer θruː sʌtʃ ə ˈlɪtəl hoʊl/",
    parts: [
      { en: "And how can it all get in there", uz: "Bularning hammasi qanday qilib uning ichiga kira oladi" },
      { en: "through", uz: "orqali" },
      { en: "such a little hole", uz: "shunchalik kichkina teshikdan" }
    ],
    uzbekFull: "Bularning hammasi qanday qilib shunchalik kichkina teshikdan ichkariga kira oladi?",
    note: "get in — ichkariga kirmoq; through — orqali; such a little — shunchalik kichkina;"
  },
  {
    num: 12,
    time: "00:00:34,320 --> 00:00:37,159",
    english: "A ship in a bottle is a real miracle!",
    transcription: "/ə ʃɪp ɪn ə ˈbɑːtəl ɪz ə riːəl ˈmɪrəkəl/",
    parts: [
      { en: "A ship in a bottle", uz: "Shisha idish ichidagi kema" },
      { en: "is a real miracle", uz: "haqiqiy mo‘jiza" }
    ],
    uzbekFull: "Shisha idish ichidagi kema haqiqiy mo‘jiza!",
    note: "miracle — mo‘jiza; real — haqiqiy;"
  },
  {
    num: 13,
    time: "00:00:38,079 --> 00:00:41,120",
    english: "Do you want me to tell you the secret of how it gets inside?",
    transcription: "/duː ju wɑːnt mi tə tel ju ðə ˈsiːkrət əv haʊ ɪt ɡets ɪnˈsaɪd/",
    parts: [
      { en: "Do you want me to tell you", uz: "Senga aytib berishimni xohlaysanmi" },
      { en: "the secret", uz: "sirni" },
      { en: "of how it gets inside", uz: "uning ichkariga qanday kirishi haqidagi" }
    ],
    uzbekFull: "Uning ichkariga qanday kirishining sirini senga aytib berishimni xohlaysanmi?",
    note: "Do you want me to ...? — ... qilishimni xohlaysanmi?; the secret of — ...ning siri; get inside — ichkariga kirmoq;"
  },
  {
    num: 14,
    time: "00:00:41,320 --> 00:00:42,359",
    english: "It's like so!",
    transcription: "/ɪts laɪk soʊ/",
    parts: [
      { en: "It's like so!", uz: "Mana bunday!" }
    ],
    uzbekFull: "Mana bunday!",
    note: "like so — mana bunday, shu tarzda;"
  },
  {
    num: 15,
    time: "00:00:42,439 --> 00:00:45,280",
    english: "All of the ship's masts are collapsible.",
    transcription: "/ɔːl əv ðə ʃɪps mæsts ɑːr kəˈlæpsəbəl/",
    parts: [
      { en: "All of the ship's masts", uz: "Kemadagi barcha machtalar" },
      { en: "are collapsible", uz: "buklanadigan qilib yasalgan" }
    ],
    uzbekFull: "Kemadagi barcha machtalar buklanadigan qilib yasalgan.",
    note: "mast — machta; collapsible — buklanadigan, yig‘iladigan; ship's — kemaning;"
  },
  {
    num: 16,
    time: "00:00:45,519 --> 00:00:47,719",
    english: "Before the boat is put into the bottle,",
    transcription: "/bɪˈfɔːr ðə boʊt ɪz pʊt ˈɪntuː ðə ˈbɑːtəl/",
    parts: [
      { en: "Before", uz: "Oldin" },
      { en: "the boat is put", uz: "kema joylashtirilishidan" },
      { en: "into the bottle", uz: "shisha idish ichiga" }
    ],
    uzbekFull: "Kema shisha idish ichiga joylashtirilishidan oldin,",
    note: "before — oldin; is put — joylashtiriladi, bu yerda majhul nisbat; into — ichiga;"
  },
  {
    num: 17,
    time: "00:00:47,879 --> 00:00:51,640",
    english: "the masts are folded down and pressed against the ship's body",
    transcription: "/ðə mæsts ɑːr ˈfoʊldɪd daʊn ænd prest əˈɡenst ðə ʃɪps ˈbɑːdi/",
    parts: [
      { en: "the masts are folded down", uz: "machtalar pastga buklanadi" },
      { en: "and pressed against", uz: "va ...ga bosib qo‘yiladi" },
      { en: "the ship's body", uz: "kemasining korpusiga" }
    ],
    uzbekFull: "Machtalar pastga buklanadi va kema korpusiga bosib qo‘yiladi.",
    note: "fold down — pastga buklamoq; press against — ...ga bosib qo‘ymoq; ship's body — kema korpusi;"
  },
  {
    num: 18,
    time: "00:00:51,719 --> 00:00:54,799",
    english: "so it's small enough to fit through the bottle's neck.",
    transcription: "/soʊ ɪts smɔːl ɪˈnʌf tə fɪt θruː ðə ˈbɑːtəlz nek/",
    parts: [
      { en: "so it's small enough", uz: "shunday qilib, u yetarlicha kichik bo‘ladi" },
      { en: "to fit through", uz: "sig‘ib o‘tishi uchun" },
      { en: "the bottle's neck", uz: "shisha idishning bo‘g‘zidan" }
    ],
    uzbekFull: "Shunday qilib, u shisha idishning bo‘g‘zidan sig‘ib o‘tadigan darajada kichik bo‘ladi.",
    note: "small enough to — ... qilish uchun yetarlicha kichik; fit through — ...dan sig‘ib o‘tmoq; bottle's neck — shisha idishning bo‘g‘zi;"
  },
  {
    num: 19,
    time: "00:00:54,960 --> 00:00:57,400",
    english: "And once the ship is inside the bottle,",
    transcription: "/ænd wʌns ðə ʃɪp ɪz ɪnˈsaɪd ðə ˈbɑːtəl/",
    parts: [
      { en: "And once", uz: "Va ... bilanoq" },
      { en: "the ship is inside", uz: "kema ichkarida bo‘lsa" },
      { en: "the bottle", uz: "shisha idishning" }
    ],
    uzbekFull: "Kema shisha idish ichiga kirishi bilanoq,",
    note: "once — ... bilanoq, ...ganidan keyin; inside — ichkarida;"
  },
  {
    num: 20,
    time: "00:00:57,399 --> 00:01:01,479",
    english: "The masts and sails are opened back up by pulling on a thread.",
    transcription: "/ðə mæsts ænd seɪlz ɑːr ˈoʊpənd bæk ʌp baɪ ˈpʊlɪŋ ɑːn ə θred/",
    parts: [
      { en: "The masts and sails", uz: "Machtalar va yelkanlar" },
      { en: "are opened back up", uz: "qayta yoyiladi" },
      { en: "by pulling on a thread", uz: "ipni tortish orqali" }
    ],
    uzbekFull: "Ipni tortish orqali machtalar va yelkanlar qayta yoyiladi.",
    note: "sail — yelkan; open back up — qayta ochmoq, yoymoq; by pulling — tortish orqali; thread — ip;"
  },
  {
    num: 21,
    time: "00:01:05,120 --> 00:01:06,840",
    english: "Hands on deck!",
    transcription: "/hændz ɑːn dek/",
    parts: [
      { en: "Hands on deck!", uz: "Hamma palubaga!" }
    ],
    uzbekFull: "Hamma palubaga!",
    note: "deck — kema palubasi; hands on deck — dengizchilikda hammani palubaga chaqiruvchi buyruq;"
  },
  {
    num: 22,
    time: "00:01:07,759 --> 00:01:11,039",
    english: "There's a giant octopus starboard!",
    transcription: "/ðerz ə ˈdʒaɪənt ˈɑːktəpəs ˈstɑːrbərd/",
    parts: [
      { en: "There's", uz: "Bor" },
      { en: "a giant octopus", uz: "ulkan sakkizoyoq" },
      { en: "starboard", uz: "o‘ng bort tomonda" }
    ],
    uzbekFull: "O‘ng bort tomonda ulkan sakkizoyoq bor!",
    note: "giant — ulkan; octopus — sakkizoyoq; starboard — kemaning o‘ng bort tomoni;"
  },
  {
    num: 23,
    time: "00:01:11,560 --> 00:01:14,840",
    english: "I'm an octopus, huh? Oh, look out!",
    transcription: "/aɪm ən ˈɑːktəpəs hʌ oʊ lʊk aʊt/",
    parts: [
      { en: "I'm an octopus", uz: "Men sakkizoyoqman" },
      { en: "huh?", uz: "a?" },
      { en: "Oh, look out!", uz: "Voy, ehtiyot bo‘l!" }
    ],
    uzbekFull: "Men sakkizoyoqman, a? Voy, ehtiyot bo‘l!",
    note: "huh? — a?, shundaymi?; look out — ehtiyot bo‘l, xavfdan ogoh bo‘l;"
  },
  {
    num: 24,
    time: "00:01:15,280 --> 00:01:19,359",
    english: "Brave sailors like us, we're not afraid of storms!",
    transcription: "/breɪv ˈseɪlərz laɪk ʌs wɪr nɑːt əˈfreɪd əv stɔːrmz/",
    parts: [
      { en: "Brave sailors like us", uz: "Bizga o‘xshagan jasur dengizchilar" },
      { en: "we're not afraid of", uz: "biz ...dan qo‘rqmaymiz" },
      { en: "storms", uz: "bo‘ronlardan" }
    ],
    uzbekFull: "Bizga o‘xshagan jasur dengizchilar bo‘ronlardan qo‘rqmaymiz!",
    note: "brave — jasur; sailor — dengizchi; be afraid of — ...dan qo‘rqmoq; storm — bo‘ron;"
  },
  {
    num: 25,
    time: "00:01:19,560 --> 00:01:22,239",
    english: "Tom Thomas, be careful! Hey!",
    transcription: "/tɑːm ˈtɑːməs bi ˈkerfəl heɪ/",
    parts: [
      { en: "Tom Thomas", uz: "Tom Tomas" },
      { en: "be careful", uz: "ehtiyot bo‘l" },
      { en: "Hey!", uz: "Hoy!" }
    ],
    uzbekFull: "Tom Tomas, ehtiyot bo‘l! Hoy!",
    note: "be careful — ehtiyot bo‘l;"
  },
  {
    num: 26,
    time: "00:01:24,719 --> 00:01:25,680",
    english: "Did it break?",
    transcription: "/dɪd ɪt breɪk/",
    parts: [
      { en: "Did it", uz: "U ...dimi" },
      { en: "break?", uz: "sindimi?" }
    ],
    uzbekFull: "U sindimi?",
    note: "break — sinmoq, sindirmoq; Did it break? — Past Simple zamonidagi so‘roq gap;"
  },
  {
    num: 27,
    time: "00:01:25,680 --> 00:01:28,040",
    english: "No, it's all Tideesh!",
    transcription: "/noʊ ɪts ɔːl taɪˈdiːʃ/",
    parts: [
      { en: "No", uz: "Yo‘q" },
      { en: "it's all Tideesh", uz: "hammasi Tideesh" }
    ],
    uzbekFull: "Yo‘q, hammasi Tideesh!",
    note: "Tideesh — subtitrda shu shaklda berilgan noodatiy ibora; aniq lug‘aviy ma'nosi bu kontekstdan bilinmaydi;"
  },
  {
    num: 28,
    time: "00:01:28,200 --> 00:01:30,600",
    english: "It's not close to Tideesh!",
    transcription: "/ɪts nɑːt kloʊs tə taɪˈdiːʃ/",
    parts: [
      { en: "It's not close to", uz: "Bu ...ga yaqin emas" },
      { en: "Tideesh", uz: "Tideesh" }
    ],
    uzbekFull: "Bu Tideeshga ham yaqin emas!",
    note: "not close to — ...ga yaqin emas; Tideesh — subtitrdagi noodatiy shakl, mazmuni aniq emas;"
  },
  {
    num: 29,
    time: "00:01:30,840 --> 00:01:32,840",
    english: "Take a look how this mask broke!",
    transcription: "/teɪk ə lʊk haʊ ðɪs mæsk broʊk/",
    parts: [
      { en: "Take a look", uz: "Bir qarab ko‘r" },
      { en: "how this mask broke", uz: "bu machta qanday singaniga" }
    ],
    uzbekFull: "Mana, bu machta qanday singaniga bir qarab ko‘r!",
    note: "take a look — bir qarab ko‘r; mask — niqob, lekin kema mavzusida mast (machta) bo‘lishi kerak; ehtimol subtitrda xato yozilgan;"
  },
  {
    num: 30,
    time: "00:01:33,160 --> 00:01:33,960",
    english: "Whoa!",
    transcription: "/woʊ/",
    parts: [
      { en: "Whoa!", uz: "Voy!" }
    ],
    uzbekFull: "Voy!",
    note: "whoa — hayrat, qo‘rquv yoki to‘xtashni bildiruvchi undov;"
  },
  {
    num: 31,
    time: "00:01:35,920 --> 00:01:37,840",
    english: "Uh… What have I done?",
    transcription: "/ʌ wʌt hæv aɪ dʌn/",
    parts: [
      { en: "Uh...", uz: "Eh..." },
      { en: "What have I done?", uz: "Men nima qilib qo‘ydim?" }
    ],
    uzbekFull: "Eh... Men nima qilib qo‘ydim?",
    note: "What have I done? — Men nima qilib qo‘ydim?; Present Perfect shakli, hozirgi vaziyatga sabab bo‘lgan ish haqida;"
  },
  {
    num: 32,
    time: "00:01:37,960 --> 00:01:39,720",
    english: "Don't worry, we can fix it.",
    transcription: "/doʊnt ˈwɜːri wi kæn fɪks ɪt/",
    parts: [
      { en: "Don't worry", uz: "Xavotir olma" },
      { en: "we can fix it", uz: "biz uni tuzata olamiz" }
    ],
    uzbekFull: "Xavotir olma, biz uni tuzata olamiz.",
    note: "Don't worry — xavotir olma; fix — tuzatmoq, ta'mirlamoq; can — qila olmoq;"
  },
  {
    num: 33,
    time: "00:01:39,880 --> 00:01:41,320",
    english: "Get some glue, OK?",
    transcription: "/ɡet sʌm ɡluː oʊˈkeɪ/",
    parts: [
      { en: "Get some glue", uz: "Biroz yelim olib kel" },
      { en: "OK?", uz: "xo‘pmi?" }
    ],
    uzbekFull: "Biroz yelim olib kel, xo‘pmi?",
    note: "get — olib kelmoq, olmoq; glue — yelim; some — biroz, bir oz miqdorda;"
  },
  {
    num: 34,
    time: "00:01:47,640 --> 00:01:49,480",
    english: "Here's some super glue I found.",
    transcription: "/hɪrz sʌm ˈsuːpər ɡluː aɪ faʊnd/",
    parts: [
      { en: "Here's some super glue", uz: "Mana, biroz super yelim" },
      { en: "I found", uz: "men topgan" }
    ],
    uzbekFull: "Mana, men topgan super yelim.",
    note: "Here's — mana; super glue — kuchli yelim; found — find fe'lining Past Simple shakli, topdi;"
  },
  {
    num: 35,
    time: "00:01:49,719 --> 00:01:52,120",
    english: "This is the kind that will keep things stuck forever.",
    transcription: "/ðɪs ɪz ðə kaɪnd ðæt wɪl kiːp θɪŋz stʌk fərˈevər/",
    parts: [
      { en: "This is the kind", uz: "Bu shunday turdagi yelimki" },
      { en: "that will keep things stuck", uz: "narsalarni bir-biriga yopishgan holda ushlab turadi" },
      { en: "forever", uz: "abadiy" }
    ],
    uzbekFull: "Bu narsalarni abadiy bir-biriga yopishtirib turadigan yelim.",
    note: "the kind that — shunday turdagi ...ki; keep something + adjective — biror narsani ... holatda saqlamoq; stuck — yopishib qolgan; forever — abadiy;"
  },
  {
    num: 36,
    time: "00:01:52,200 --> 00:01:54,160",
    english: "Nolik! Come and help!",
    transcription: "/ˈnɑːlɪk kʌm ænd help/",
    parts: [
      { en: "Nolik!", uz: "Nolik!" },
      { en: "Come and help!", uz: "Kel, yordam ber!" }
    ],
    uzbekFull: "Nolik! Kel, yordam ber!",
    note: "come and help — kelib yordam ber;"
  },
  {
    num: 37,
    time: "00:01:56,400 --> 00:01:57,160",
    english: "Ah-choo!",
    transcription: "/əˈtʃuː/",
    parts: [
      { en: "Ah-choo!", uz: "Apshu!" }
    ],
    uzbekFull: "Apshu!",
    note: "ah-choo — aksirish tovushining inglizcha ifodasi;"
  },
  {
    num: 38,
    time: "00:01:57,560 --> 00:02:00,560",
    english: "Phew! This stuff is so stinky!",
    transcription: "/fjuː ðɪs stʌf ɪz soʊ ˈstɪŋki/",
    parts: [
      { en: "Phew!", uz: "Uf!" },
      { en: "This stuff", uz: "Bu narsa" },
      { en: "is so stinky", uz: "juda badbo‘y ekan" }
    ],
    uzbekFull: "Uf! Bu narsa juda badbo‘y ekan!",
    note: "phew — yengillik yoki yoqimsiz hidga munosabatni bildiruvchi undov; stuff — narsa, modda; stinky — badbo‘y;"
  },
  {
    num: 39,
    time: "00:02:02,800 --> 00:02:03,840",
    english: "Tideesh!",
    transcription: "/taɪˈdiːʃ/",
    parts: [
      { en: "Tideesh!", uz: "Tideesh!" }
    ],
    uzbekFull: "Tideesh!",
    note: "Tideesh — subtitrda aynan shunday berilgan undov; aniq lug‘aviy tarjimasi yo‘q;"
  },
  {
    num: 40,
    time: "00:02:05,480 --> 00:02:07,160",
    english: "That's better, thank you, guys.",
    transcription: "/ðæts ˈbetər θæŋk ju ɡaɪz/",
    parts: [
      { en: "That's better", uz: "Endi yaxshiroq" },
      { en: "thank you", uz: "rahmat" },
      { en: "guys", uz: "do‘stlar" }
    ],
    uzbekFull: "Endi yaxshiroq, rahmat, do‘stlar.",
    note: "That's better — endi yaxshiroq; guys — yigitlar, do‘stlar; norasmiy murojaat;"
  },
  {
    num: 41,
    time: "00:02:07,320 --> 00:02:10,400",
    english: "We sailors never let our friend down.",
    transcription: "/wi ˈseɪlərz ˈnevər let aʊər frend daʊn/",
    parts: [
      { en: "We sailors", uz: "Biz dengizchilar" },
      { en: "never let our friend down", uz: "do‘stimizni hech qachon pand bermaymiz" }
    ],
    uzbekFull: "Biz dengizchilar do‘stimizni hech qachon pand bermaymiz.",
    note: "let someone down — kimnidir pand bermoq, ishonchini oqlamaslik; never — hech qachon;"
  },
  {
    num: 42,
    time: "00:02:13,159 --> 00:02:15,159",
    english: "Nolik, you gotta get out!",
    transcription: "/ˈnɑːlɪk ju ˈɡɑːtə ɡet aʊt/",
    parts: [
      { en: "Nolik", uz: "Nolik" },
      { en: "you gotta", uz: "sen ...ishing kerak" },
      { en: "get out", uz: "tashqariga chiqishing" }
    ],
    uzbekFull: "Nolik, tashqariga chiqishing kerak!",
    note: "gotta — got to / have got to shaklining og‘zaki qisqartmasi, ...ishi kerak; get out — tashqariga chiqmoq;"
  },
  {
    num: 43,
    time: "00:02:15,280 --> 00:02:17,400",
    english: "You'll get sick from that stinky air!",
    transcription: "/jul ɡet sɪk frəm ðæt ˈstɪŋki er/",
    parts: [
      { en: "You'll get sick", uz: "Kasal bo‘lib qolasan" },
      { en: "from that stinky air", uz: "ana shu badbo‘y havodan" }
    ],
    uzbekFull: "Ana shu badbo‘y havodan kasal bo‘lib qolasan!",
    note: "you'll — you will qisqartmasi; get sick — kasal bo‘lib qolmoq; from — ...dan;"
  },
  {
    num: 44,
    time: "00:02:19,120 --> 00:02:20,360",
    english: "I can't get loose!",
    transcription: "/aɪ kænt ɡet luːs/",
    parts: [
      { en: "I can't", uz: "Men ...olmayapman" },
      { en: "get loose", uz: "bo‘shab chiqishni" }
    ],
    uzbekFull: "Men bo‘shab chiqa olmayapman!",
    note: "get loose — bo‘shamoq, biror narsadan qutulmoq; can't — qila olmaslik;"
  },
  {
    num: 45,
    time: "00:02:21,200 --> 00:02:23,159",
    english: "I... I got stuck.",
    transcription: "/aɪ aɪ ɡɑːt stʌk/",
    parts: [
      { en: "I...", uz: "Men..." },
      { en: "I got stuck", uz: "yopishib qoldim" }
    ],
    uzbekFull: "Men... Men yopishib qoldim.",
    note: "get stuck — tiqilib qolmoq, yopishib qolmoq; got — get fe'lining Past Simple shakli;"
  },
  {
    num: 46,
    time: "00:02:23,280 --> 00:02:24,879",
    english: "Hello there, Tom Thomas.",
    transcription: "/həˈloʊ ðer tɑːm ˈtɑːməs/",
    parts: [
      { en: "Hello there", uz: "Salom" },
      { en: "Tom Thomas", uz: "Tom Tomas" }
    ],
    uzbekFull: "Salom, Tom Tomas.",
    note: "hello there — salom, norasmiy salomlashish;"
  },
  {
    num: 47,
    time: "00:02:25,680 --> 00:02:28,480",
    english: "Uh, what are you doing with the ship from my collection in here?",
    transcription: "/ʌ wʌt ɑːr ju ˈduːɪŋ wɪð ðə ʃɪp frəm maɪ kəˈlekʃən ɪn hɪr/",
    parts: [
      { en: "Uh, what are you doing", uz: "Eh, nima qilyapsan" },
      { en: "with the ship", uz: "kema bilan" },
      { en: "from my collection", uz: "mening kolleksiyamdagi" },
      { en: "in here?", uz: "bu yerda?" }
    ],
    uzbekFull: "Eh, mening kolleksiyamdagi kemani bu yerda nima qilyapsan?",
    note: "What are you doing with ...? — ... bilan nima qilyapsan?; collection — kolleksiya, to‘plam; from my collection — mening to‘plamimdan;"
  },
  {
    num: 48,
    time: "00:02:29,159 --> 00:02:30,400",
    english: "I just…",
    transcription: "/aɪ dʒʌst/",
    parts: [
      { en: "I just...", uz: "Men shunchaki..." }
    ],
    uzbekFull: "Men shunchaki...",
    note: "just — shunchaki, faqat;"
  },
  {
    num: 49,
    time: "00:02:31,319 --> 00:02:32,760",
    english: "wanted to give it some air.",
    transcription: "/ˈwɑːntɪd tə ɡɪv ɪt sʌm er/",
    parts: [
      { en: "wanted to", uz: "xohlagandim" },
      { en: "give it some air", uz: "uni biroz shamollatishni" }
    ],
    uzbekFull: "Uni biroz shamollatmoqchi edim.",
    note: "want to — ...moqchi bo‘lmoq; wanted — want fe'lining Past Simple shakli; give something some air — biror narsani havoga chiqarib, shamollatmoq;"
  },
  {
    num: 50,
    time: "00:02:33,200 --> 00:02:34,200",
    english: "Tom Thomas,",
    transcription: "/tɑːm ˈtɑːməs/",
    parts: [
      { en: "Tom Thomas", uz: "Tom Tomas" }
    ],
    uzbekFull: "Tom Tomas,",
    note: "Bu keyingi gapga murojaat sifatida bog‘langan;"
  },
  {
    num: 51,
    time: "00:02:34,319 --> 00:02:37,080",
    english: "you know that taking things out of my office is just not allowed.",
    transcription: "/ju noʊ ðæt ˈteɪkɪŋ θɪŋz aʊt əv maɪ ˈɔːfɪs ɪz dʒʌst nɑːt əˈlaʊd/",
    parts: [
      { en: "you know that", uz: "o‘zing bilasan-ku" },
      { en: "taking things out of my office", uz: "mening ishxonamdan narsalarni olib chiqish" },
      { en: "is just not allowed", uz: "mutlaqo ruxsat etilmagan" }
    ],
    uzbekFull: "Mening ishxonamdan narsalarni olib chiqish mutlaqo mumkin emasligini o‘zing bilasan-ku.",
    note: "take something out of — biror narsani ...dan olib chiqmoq; taking — bu yerda gerund, gapning egasi; be not allowed — ruxsat etilmagan;"
  },
  {
    num: 52,
    time: "00:02:38,879 --> 00:02:41,480",
    english: "Hey, look! What an interesting cabin boy!",
    transcription: "/heɪ lʊk wʌt ən ˈɪntrəstɪŋ ˈkæbɪn bɔɪ/",
    parts: [
      { en: "Hey, look!", uz: "Hoy, qara!" },
      { en: "What an interesting", uz: "Qanday qiziqarli" },
      { en: "cabin boy!", uz: "kema yordamchisi!" }
    ],
    uzbekFull: "Hoy, qara! Qanday qiziqarli kema yordamchisi!",
    note: "What an interesting ...! — Qanday qiziqarli ...!; cabin boy — kemada xizmat qiladigan yosh yordamchi dengizchi;"
  },
  {
    num: 53,
    time: "00:02:41,599 --> 00:02:43,040",
    english: "I never noticed him before.",
    transcription: "/aɪ ˈnevər ˈnoʊtɪst hɪm bɪˈfɔːr/",
    parts: [
      { en: "I never noticed him", uz: "Men uni hech qachon payqamaganman" },
      { en: "before", uz: "ilgari" }
    ],
    uzbekFull: "Men uni ilgari hech qachon payqamaganman.",
    note: "notice — payqamoq, e'tibor bermoq; never ... before — ilgari hech qachon ...magan;"
  },
  {
    num: 54,
    time: "00:02:43,879 --> 00:02:46,040",
    english: "I'll take it, Dad, and put it back on the shelf.",
    transcription: "/aɪl teɪk ɪt dæd ænd pʊt ɪt bæk ɑːn ðə ʃelf/",
    parts: [
      { en: "I'll take it, Dad", uz: "Dada, men uni olaman" },
      { en: "and put it back", uz: "va yana qaytarib qo‘yaman" },
      { en: "on the shelf", uz: "tokchaga" }
    ],
    uzbekFull: "Dada, men uni olib, yana tokchaga qaytarib qo‘yaman.",
    note: "I'll — I will qisqartmasi; put back — qaytarib qo‘ymoq; shelf — tokcha;"
  },
  {
    num: 55,
    time: "00:02:46,159 --> 00:02:46,680",
    english: "OK?",
    transcription: "/oʊˈkeɪ/",
    parts: [
      { en: "OK?", uz: "Xo‘pmi?" }
    ],
    uzbekFull: "Xo‘pmi?",
    note: "OK? — rozilik yoki tasdiq so‘rash;"
  },
  {
    num: 56,
    time: "00:02:48,280 --> 00:02:49,280",
    english: "Who just sneezed?",
    transcription: "/huː dʒʌst sniːzd/",
    parts: [
      { en: "Who", uz: "Kim" },
      { en: "just sneezed?", uz: "hozirgina aksirdi?" }
    ],
    uzbekFull: "Hozirgina kim aksirdi?",
    note: "sneeze — aksirmoq; sneezed — sneeze fe'lining Past Simple shakli; just — hozirgina;"
  },
  {
    num: 57,
    time: "00:02:49,400 --> 00:02:50,920",
    english: "Uh, I did! Achoo!",
    transcription: "/ʌ aɪ dɪd əˈtʃuː/",
    parts: [
      { en: "Uh, I did!", uz: "Eh, men aksirdim!" },
      { en: "Achoo!", uz: "Apshu!" }
    ],
    uzbekFull: "Eh, men aksirdim! Apshu!",
    note: "I did — oldingi fe'lni takrorlamaslik uchun ishlatilgan qisqa javob; achoo — aksirish tovushining ifodasi;"
  },
  {
    num: 58,
    time: "00:02:51,360 --> 00:02:52,960",
    english: "Well, alright then.",
    transcription: "/wel ɔːlˈraɪt ðen/",
    parts: [
      { en: "Well", uz: "Xo‘sh" },
      { en: "alright then", uz: "mayli unda" }
    ],
    uzbekFull: "Xo‘sh, mayli unda.",
    note: "well — xo‘sh; all right then — mayli unda;"
  },
  {
    num: 59,
    time: "00:02:52,960 --> 00:02:56,719",
    english: "Do your homework, and please, don't set foot in my office again!",
    transcription: "/duː jər ˈhoʊmwɜːrk ænd pliːz doʊnt set fʊt ɪn maɪ ˈɔːfɪs əˈɡen/",
    parts: [
      { en: "Do your homework", uz: "Uy vazifangni bajar" },
      { en: "and please", uz: "va iltimos" },
      { en: "don't set foot in my office", uz: "ishxonamga qadam ham bosma" },
      { en: "again", uz: "boshqa" }
    ],
    uzbekFull: "Uy vazifangni bajar, iltimos, boshqa ishxonamga qadam ham bosma!",
    note: "do your homework — uy vazifangni bajar; set foot in — biror joyga qadam bosmoq; don't ... again — boshqa ...ma;"
  },
  {
    num: 60,
    time: "00:02:57,560 --> 00:02:59,200",
    english: "Simka, where are you going?",
    transcription: "/ˈsɪmkə wer ɑːr ju ˈɡoʊɪŋ/",
    parts: [
      { en: "Simka", uz: "Simka" },
      { en: "where are you going?", uz: "qayerga ketyapsan?" }
    ],
    uzbekFull: "Simka, qayerga ketyapsan?",
    note: "Where are you going? — Qayerga ketyapsan?; Present Continuous kelajakdagi rejalashtirilgan harakat uchun ham ishlatiladi;"
  },
  {
    num: 61,
    time: "00:02:59,200 --> 00:03:00,600",
    english: "To save Nolik!",
    transcription: "/tə seɪv ˈnɑːlɪk/",
    parts: [
      { en: "To save", uz: "Qutqarish uchun" },
      { en: "Nolik", uz: "Nolikni" }
    ],
    uzbekFull: "Nolikni qutqarish uchun!",
    note: "save — qutqarmoq; to save — bu yerda maqsadni bildiruvchi to + verb;"
  },
  {
    num: 62,
    time: "00:03:00,920 --> 00:03:01,840",
    english: "I'll come with you.",
    transcription: "/aɪl kʌm wɪð ju/",
    parts: [
      { en: "I'll come", uz: "Men boraman" },
      { en: "with you", uz: "sen bilan" }
    ],
    uzbekFull: "Men sen bilan boraman.",
    note: "I'll — I will qisqartmasi; come with — ... bilan bormoq;"
  },
  {
    num: 63,
    time: "00:03:01,840 --> 00:03:03,600",
    english: "You're not allowed inside that office!",
    transcription: "/jʊr nɑːt əˈlaʊd ɪnˈsaɪd ðæt ˈɔːfɪs/",
    parts: [
      { en: "You're not allowed", uz: "Senga ruxsat yo‘q" },
      { en: "inside that office", uz: "o‘sha ishxona ichiga kirishga" }
    ],
    uzbekFull: "Senga o‘sha ishxonaga kirishga ruxsat yo‘q!",
    note: "be allowed to — ... qilishga ruxsat berilgan bo‘lmoq; inside — ichkarida, ichiga;"
  },
  {
    num: 64,
    time: "00:03:03,719 --> 00:03:05,080",
    english: "Your father said no!",
    transcription: "/jər ˈfɑːðər sed noʊ/",
    parts: [
      { en: "Your father", uz: "Otang" },
      { en: "said no", uz: "yo‘q dedi" }
    ],
    uzbekFull: "Otang yo‘q dedi!",
    note: "said — say fe'lining Past Simple shakli; say no — rad etmoq, yo‘q demoq;"
  },
  {
    num: 65,
    time: "00:03:05,200 --> 00:03:07,360",
    english: "Sweetheart, your soup's getting cold!",
    transcription: "/ˈswiːthɑːrt jər suːps ˈɡetɪŋ koʊld/",
    parts: [
      { en: "Sweetheart", uz: "Jonim" },
      { en: "your soup's", uz: "sho‘rvang" },
      { en: "getting cold", uz: "sovib qolyapti" }
    ],
    uzbekFull: "Jonim, sho‘rvang sovib qolyapti!",
    note: "sweetheart — jonim, azizim; soup's — soup is qisqartmasi; get cold — sovimoq;"
  },
  {
    num: 66,
    time: "00:03:08,360 --> 00:03:09,560",
    english: "I'm coming!",
    transcription: "/aɪm ˈkʌmɪŋ/",
    parts: [
      { en: "I'm coming!", uz: "Hozir boraman!" }
    ],
    uzbekFull: "Hozir boraman!",
    note: "I'm coming — hozir kelyapman/boraman; chaqiriqqa javob sifatida ishlatiladi;"
  },
  {
    num: 67,
    time: "00:03:12,080 --> 00:03:14,200",
    english: "Nolik, where are you?",
    transcription: "/ˈnɑːlɪk wer ɑːr ju/",
    parts: [
      { en: "Nolik", uz: "Nolik" },
      { en: "where are you?", uz: "qayerdasan?" }
    ],
    uzbekFull: "Nolik, qayerdasan?",
    note: "Where are you? — Qayerdasan?; bu yerda Present Simple emas, be fe'li bilan tuzilgan so‘roq gap;"
  },
  {
    num: 68,
    time: "00:03:14,520 --> 00:03:18,319",
    english: "Simka, why is everything turning?",
    transcription: "/ˈsɪmkə waɪ ɪz ˈevriθɪŋ ˈtɜːrnɪŋ/",
    parts: [
      { en: "Simka", uz: "Simka" },
      { en: "why is everything", uz: "nega hamma narsa" },
      { en: "turning?", uz: "aylanyapti?" }
    ],
    uzbekFull: "Simka, nega hamma narsa aylanayapti?",
    note: "everything — hamma narsa; turn — aylanmoq; Present Continuous — ayni paytda davom etayotgan harakat;"
  },
  {
    num: 69,
    time: "00:03:18,719 --> 00:03:21,879",
    english: "Because you inhaled the fumes from that stinky glue!",
    transcription: "/bɪˈkɔːz ju ɪnˈheɪld ðə fjuːmz frəm ðæt ˈstɪŋki ɡluː/",
    parts: [
      { en: "Because", uz: "Chunki" },
      { en: "you inhaled the fumes", uz: "sen bug‘larni nafas bilan ichingga tortding" },
      { en: "from that stinky glue", uz: "ana shu badbo‘y yelimdan chiqqan" }
    ],
    uzbekFull: "Chunki sen ana shu badbo‘y yelimdan chiqqan bug‘larni nafas bilan ichingga tortding!",
    note: "inhale — nafas bilan ichga tortmoq; inhaled — Past Simple shakli; fumes — kimyoviy moddalardan chiqadigan bug‘lar; glue — yelim;"
  },
  {
    num: 70,
    time: "00:03:22,960 --> 00:03:30,800",
    english: "Ah, phew! Everybody knows how strong the smell of paints, cleaning fluids, and glues can be.",
    transcription: "/ɑː fjuː ˈevribɑːdi noʊz haʊ strɔːŋ ðə smel əv peɪnts ˈkliːnɪŋ ˈfluːɪdz ænd ɡluːz kæn biː/",
    parts: [
      { en: "Ah, phew!", uz: "Eh, uf!" },
      { en: "Everybody knows", uz: "Hamma biladi" },
      { en: "how strong the smell can be", uz: "hid qanchalik o‘tkir bo‘lishi mumkinligini" },
      { en: "of paints, cleaning fluids, and glues", uz: "bo‘yoqlar, tozalash suyuqliklari va yelimlarning" }
    ],
    uzbekFull: "Eh, uf! Bo‘yoqlar, tozalash suyuqliklari va yelimlarning hidi qanchalik o‘tkir bo‘lishi mumkinligini hamma biladi.",
    note: "everybody — hamma; how strong ... can be — ... qanchalik kuchli bo‘lishi mumkinligini; smell — hid; cleaning fluid — tozalash suyuqligi; glue — yelim;"
  },
  {
    num: 71,
    time: "00:03:31,200 --> 00:03:34,580",
    english: "But the nasty smell is not where the real danger lies.",
    transcription: "/bʌt ðə ˈnæsti smel ɪz nɑːt wer ðə riːəl ˈdeɪndʒər laɪz/",
    parts: [
      { en: "But", uz: "Lekin" },
      { en: "the nasty smell", uz: "yoqimsiz hid" },
      { en: "is not where", uz: "xavf ...da degani emas" },
      { en: "the real danger lies", uz: "haqiqiy xavf yashiringan joy" }
    ],
    uzbekFull: "Lekin haqiqiy xavf yoqimsiz hidning o‘zida emas.",
    note: "nasty — yoqimsiz, jirkanch; real danger — haqiqiy xavf; where ... lies — xavf qayerda ekanini bildiruvchi birikma;"
  },
  {
    num: 72,
    time: "00:03:34,819 --> 00:03:38,800",
    english: "Breathing in the fumes from paint or glue can give you a terrible headache.",
    transcription: "/ˈbriːðɪŋ ɪn ðə fjuːmz frəm peɪnt ɔːr ɡluː kæn ɡɪv ju ə ˈterəbəl ˈhedeɪk/",
    parts: [
      { en: "Breathing in the fumes", uz: "Bug‘larni nafas bilan ichga tortish" },
      { en: "from paint or glue", uz: "bo‘yoq yoki yelimdan chiqqan" },
      { en: "can give you", uz: "sizda ...ni keltirib chiqarishi mumkin" },
      { en: "a terrible headache", uz: "kuchli bosh og‘rig‘ini" }
    ],
    uzbekFull: "Bo‘yoq yoki yelimdan chiqqan bug‘larni nafas bilan ichga tortish kuchli bosh og‘rig‘iga sabab bo‘lishi mumkin.",
    note: "breathe in — nafas bilan ichga tortmoq; fumes — bug‘lar; give someone a headache — kimningdir boshini og‘ritmoq; terrible — juda kuchli, dahshatli;"
  },
  {
    num: 73,
    time: "00:03:39,280 --> 00:03:41,760",
    english: "Or even worse, it can make you faint.",
    transcription: "/ɔːr ˈiːvən wɜːrs ɪt kæn meɪk ju feɪnt/",
    parts: [
      { en: "Or even worse", uz: "Yoki bundan ham yomoni" },
      { en: "it can make you", uz: "bu sizni ... qilishi mumkin" },
      { en: "faint", uz: "hushdan ketkazishi" }
    ],
    uzbekFull: "Yoki bundan ham yomoni, bu sizni hushdan ketkazishi mumkin.",
    note: "even worse — bundan ham yomoni; make someone do something — kimnidir biror ishni qilishga majbur qilmoq yoki holatga keltirmoq; faint — hushdan ketmoq;"
  },
  {
    num: 74,
    time: "00:03:44,640 --> 00:03:47,620",
    english: "That's why when the Fixies need to paint or glue something,",
    transcription: "/ðæts waɪ wen ðə ˈfɪksiz niːd tə peɪnt ɔːr ɡluː ˈsʌmθɪŋ/",
    parts: [
      { en: "That's why", uz: "Shuning uchun" },
      { en: "when the Fixies need to", uz: "Fixikslarga ... kerak bo‘lganda" },
      { en: "paint or glue something", uz: "biror narsani bo‘yash yoki yelimlash" }
    ],
    uzbekFull: "Shuning uchun Fixikslarga biror narsani bo‘yash yoki yelimlash kerak bo‘lganda,",
    note: "that's why — shuning uchun; need to — ... qilishi kerak; paint — bo‘yamoq; glue — yelimlamoq;"
  },
  {
    num: 75,
    time: "00:03:47,620 --> 00:03:51,060",
    english: "they're supposed to put on a safety mask called a respirator.",
    transcription: "/ðer səˈpoʊzd tə pʊt ɑːn ə ˈseɪfti mæsk kɔːld ə ˈrespəˌreɪtər/",
    parts: [
      { en: "they're supposed to", uz: "ular ... qilishlari kerak" },
      { en: "put on a safety mask", uz: "himoya niqobini taqishlari" },
      { en: "called a respirator", uz: "respirator deb ataladigan" }
    ],
    uzbekFull: "Ular respirator deb ataladigan himoya niqobini taqishlari kerak.",
    note: "be supposed to — ... qilishi kerak, ... qilishi kutiladi; put on — kiyib olmoq, taqmoq; safety mask — himoya niqobi; respirator — nafas olishni zararli moddalardan himoya qiluvchi niqob;"
  },
  {
    num: 76,
    time: "00:03:51,060 --> 00:03:56,379",
    english: "And humans need to remember to wear masks just like Fixies when they're working with fumes.",
    transcription: "/ænd ˈhjuːmənz niːd tə rɪˈmembər tə wer mæ asks dʒʌst laɪk ˈfɪksiz wen ðer ˈwɜːrkɪŋ wɪð fjuːmz/",
    parts: [
      { en: "And humans need to remember", uz: "Odamlar ham esdan chiqarmasliklari kerak" },
      { en: "to wear masks", uz: "niqob taqishni" },
      { en: "just like Fixies", uz: "xuddi Fixikslarga o‘xshab" },
      { en: "when they're working with fumes", uz: "bug‘li moddalar bilan ishlayotganlarida" }
    ],
    uzbekFull: "Odamlar ham bug‘li moddalar bilan ishlayotganlarida xuddi Fixikslarga o‘xshab niqob taqishni esdan chiqarmasliklari kerak.",
    note: "need to remember to — ... qilishni esdan chiqarmaslik kerak; wear a mask — niqob taqmoq; work with — ... bilan ishlamoq; fumes — zararli bug‘lar;"
  },
  {
    num: 77,
    time: "00:03:56,539 --> 00:04:00,860",
    english: "And never forget that the fumes from glue and paint can be flammable.",
    transcription: "/ænd ˈnevər fərˈɡet ðæt ðə fjuːmz frəm ɡluː ænd peɪnt kæn bi ˈflæməbəl/",
    parts: [
      { en: "And never forget", uz: "Va hech qachon unutmang" },
      { en: "that the fumes from glue and paint", uz: "yelim va bo‘yoqdan chiqadigan bug‘lar" },
      { en: "can be flammable", uz: "tez alangalanuvchan bo‘lishi mumkinligini" }
    ],
    uzbekFull: "Yelim va bo‘yoqdan chiqadigan bug‘lar tez alangalanuvchan bo‘lishi mumkinligini hech qachon unutmang.",
    note: "never forget — hech qachon unutma; flammable — tez alangalanuvchan, yonuvchan; fumes — bug‘lar;"
  },
  {
    num: 78,
    time: "00:04:01,099 --> 00:04:05,659",
    english: "It only takes one spark and kaboom! There can be an explosion!",
    transcription: "/ɪt ˈoʊnli teɪks wʌn spɑːrk ænd kəˈbuːm ðer kæn bi ən ɪkˈsploʊʒən/",
    parts: [
      { en: "It only takes one spark", uz: "Buning uchun bitta uchqunning o‘zi kifoya" },
      { en: "and kaboom!", uz: "va gumburlash!" },
      { en: "There can be an explosion", uz: "Portlash yuz berishi mumkin" }
    ],
    uzbekFull: "Buning uchun bitta uchqunning o‘zi kifoya — gumburlash! Portlash yuz berishi mumkin!",
    note: "it only takes — ...ning o‘zi kifoya; spark — uchqun; kaboom — portlash tovushini ifodalovchi so‘z; explosion — portlash;"
  },
  {
    num: 79,
    time: "00:04:05,939 --> 00:04:09,980",
    english: "So always remember to have plenty of clean air moving through any room",
    transcription: "/soʊ ˈɔːlweɪz rɪˈmembər tə hæv ˈplenti əv kliːn er ˈmuːvɪŋ θruː ˈeni ruːm/",
    parts: [
      { en: "So always remember", uz: "Shuning uchun doimo esda tuting" },
      { en: "to have plenty of clean air", uz: "yetarlicha toza havo bo‘lishini" },
      { en: "moving through any room", uz: "har qanday xona bo‘ylab aylanib turishini" }
    ],
    uzbekFull: "Shuning uchun har qanday xonada yetarlicha toza havo aylanib turishini doimo esda tuting.",
    note: "always remember to — ... qilishni doimo yodda tutmoq; plenty of — yetarlicha, ko‘p miqdorda; clean air — toza havo; move through — ... bo‘ylab harakatlanmoq;"
  },
  {
    num: 80,
    time: "00:04:09,980 --> 00:04:12,460",
    english: "where you are gluing or painting anything.",
    transcription: "/wer ju ɑːr ˈɡluːɪŋ ɔːr ˈpeɪntɪŋ ˈeniθɪŋ/",
    parts: [
      { en: "where", uz: "qayerda ... bo‘lsa" },
      { en: "you are gluing or painting", uz: "yelimlayotgan yoki bo‘yayotgan" },
      { en: "anything", uz: "biror narsani" }
    ],
    uzbekFull: "Biror narsani yelimlayotgan yoki bo‘yayotgan xonangizda.",
    note: "where — ...gan joyda; glue — yelimlamoq; paint — bo‘yamoq; are gluing / are painting — Present Continuous shakllari;"
  },
  {
    num: 81,
    time: "00:04:15,819 --> 00:04:18,860",
    english: "Simka, hurry up!",
    transcription: "/ˈsɪmkə ˈhɜːri ʌp/",
    parts: [
      { en: "Simka", uz: "Simka" },
      { en: "hurry up!", uz: "tezroq bo‘l!" }
    ],
    uzbekFull: "Simka, tezroq bo‘l!",
    note: "hurry up — shoshilmoq, tezroq harakat qilmoq;"
  },
  {
    num: 82,
    time: "00:04:18,860 --> 00:04:19,540",
    english: "Ugh!",
    transcription: "/ʌɡ/",
    parts: [
      { en: "Ugh!", uz: "Uf!" }
    ],
    uzbekFull: "Uf!",
    note: "ugh — norozilik, qiynalish yoki jirkanishni bildiruvchi undov;"
  },
  {
    num: 83,
    time: "00:04:20,420 --> 00:04:21,939",
    english: "Hang in there, Nolik!",
    transcription: "/hæŋ ɪn ðer ˈnɑːlɪk/",
    parts: [
      { en: "Hang in there", uz: "Chidab tur" },
      { en: "Nolik", uz: "Nolik" }
    ],
    uzbekFull: "Chidab tur, Nolik!",
    note: "hang in there — bardosh ber, chidab tur; qiyin vaziyatda dalda berish uchun ishlatiladi;"
  },
  {
    num: 84,
    time: "00:04:22,379 --> 00:04:23,900",
    english: "I'll get you out of there!",
    transcription: "/aɪl ɡet ju aʊt əv ðer/",
    parts: [
      { en: "I'll get you out", uz: "Men seni chiqarib olaman" },
      { en: "of there", uz: "u yerdan" }
    ],
    uzbekFull: "Men seni u yerdan chiqarib olaman!",
    note: "get someone out of — kimnidir ...dan chiqarib olmoq; I'll — I will qisqartmasi;"
  },
  {
    num: 86,
    time: "00:04:42,379 --> 00:04:44,259",
    english: "Oh no! Is he okay?",
    transcription: "/oʊ noʊ ɪz hi oʊˈkeɪ/",
    parts: [
      { en: "Oh no!", uz: "Voy, yo‘q!" },
      { en: "Is he okay?", uz: "U yaxshimi?" }
    ],
    uzbekFull: "Voy, yo‘q! U yaxshimi?",
    note: "Is he okay? — U yaxshimi?; okay — yaxshi, sog‘-salomat;"
  },
  {
    num: 89,
    time: "00:04:48,860 --> 00:04:50,980",
    english: "Oh, you're alive!",
    transcription: "/oʊ jʊr əˈlaɪv/",
    parts: [
      { en: "Oh", uz: "Voy" },
      { en: "you're alive", uz: "sen tiriksan" }
    ],
    uzbekFull: "Voy, sen tiriksan!",
    note: "alive — tirik; be alive — tirik bo‘lmoq;"
  },
  {
    num: 90,
    time: "00:04:52,220 --> 00:04:53,780",
    english: "Turning starboard!",
    transcription: "/ˈtɜːrnɪŋ ˈstɑːrbərd/",
    parts: [
      { en: "Turning", uz: "Burilyapmiz" },
      { en: "starboard", uz: "o‘ng bort tomonga" }
    ],
    uzbekFull: "O‘ng bort tomonga burilyapmiz!",
    note: "turn — burilmoq; starboard — kemaning o‘ng bort tomoni;"
  },
  {
    num: 91,
    time: "00:04:54,139 --> 00:04:55,180",
    english: "Turning port!",
    transcription: "/ˈtɜːrnɪŋ pɔːrt/",
    parts: [
      { en: "Turning", uz: "Burilyapmiz" },
      { en: "port", uz: "chap bort tomonga" }
    ],
    uzbekFull: "Chap bort tomonga burilyapmiz!",
    note: "port — kemaning chap bort tomoni; starboard — o‘ng bort, port — chap bort;"
  },
  {
    num: 92,
    time: "00:04:55,379 --> 00:04:57,740",
    english: "Piestas! Piestas!",
    transcription: "/piˈestəs piˈestəs/",
    parts: [
      { en: "Piestas! Piestas!", uz: "Piestas! Piestas!" }
    ],
    uzbekFull: "Piestas! Piestas!",
    note: "Piestas — subtitrda shu shaklda berilgan; aniq ma'nosi va to‘g‘ri yozilishi kontekstdan aniqlanmaydi;"
  },
  {
    num: 93,
    time: "00:04:57,819 --> 00:05:00,740",
    english: "Oh, whatever! He's gonna be fine!",
    transcription: "/oʊ wʌtˈevər hiz ˈɡənə bi faɪn/",
    parts: [
      { en: "Oh, whatever!", uz: "Mayli, nima bo‘lsa bo‘lar!" },
      { en: "He's gonna be fine!", uz: "U yaxshi bo‘lib ketadi!" }
    ],
    uzbekFull: "Mayli, nima bo‘lsa bo‘lar! U yaxshi bo‘lib ketadi!",
    note: "whatever — nima bo‘lsa bo‘lar, farqi yo‘q; gonna — going to ning og‘zaki shakli; be fine — yaxshi bo‘lmoq, sog‘ayib ketmoq;"
  },
  {
    num: 94,
    time: "00:05:00,860 --> 00:05:04,060",
    english: "Nolik, do you know who I am?",
    transcription: "/ˈnɑːlɪk duː ju noʊ huː aɪ æm/",
    parts: [
      { en: "Nolik", uz: "Nolik" },
      { en: "do you know", uz: "bilasanmi" },
      { en: "who I am?", uz: "men kimligimni?" }
    ],
    uzbekFull: "Nolik, men kimligimni bilasanmi?",
    note: "Do you know ...? — ...ni bilasanmi?; who I am — men kimligim; bu yerda who I am bilvosita so‘roq gap tartibida kelgan;"
  },
  {
    num: 95,
    time: "00:05:05,060 --> 00:05:07,220",
    english: "A giant octopus?",
    transcription: "/ə ˈdʒaɪənt ˈɑːktəpəs/",
    parts: [
      { en: "A giant", uz: "Ulkan" },
      { en: "octopus?", uz: "sakkizoyoqmi?" }
    ],
    uzbekFull: "Ulkan sakkizoyoqmi?",
    note: "giant — ulkan; octopus — sakkizoyoq;"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = lessons;
}