const mashq = [
  {
    items: [
      { prompt: "Bu arvoh.", words: ["ghost"], answers: ["This is a ghost."] },
      { prompt: "U (ayol) mehribon.", words: ["friendly"], answers: ["She is friendly."] },
      { prompt: "Mehribon it bolalar bilan o'ynadi.", words: ["friendly"], answers: ["The friendly dog played with the children."] },
      { prompt: "Kecha biz mehribon arvoh haqida kitob o'qidik.", words: ["friendly", "ghost"], answers: ["We read a book about a friendly ghost yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Bu katta uy.", words: ["large"], answers: ["This is a large house."] },
      { prompt: "Men dengiz yonida yashayman.", words: ["live by"], answers: ["I live by the sea."] },
      { prompt: "Ular katta ko'l yonida yashashadi.", words: ["live by", "large"], answers: ["They live by a large lake."] },
      { prompt: "Mening buvim o'tgan yili katta bog' yonida yashardi.", words: ["lived by", "large"], answers: ["My grandmother lived by a large garden last year."] },
      { prompt: "Ertaga biz katta daryo yonida yashaydigan do'stimning uyiga boramiz.", words: ["lives by", "large"], answers: ["Tomorrow we will go to the house of my friend who lives by a large river."] }
    ]
  },
  {
    items: [
      { prompt: "Men musiqani yaxshi ko'raman.", words: ["love"], answers: ["I love music."] },
      { prompt: "U (ayol) o'z oilasini yaxshi ko'radi.", words: ["love"], answers: ["She loves her family."] },
      { prompt: "Kecha ular bu filmni juda yaxshi ko'rishdi.", words: ["loved"], answers: ["They loved this film very much yesterday."] },
      { prompt: "Bolalar o'z o'qituvchisini (ayol) yaxshi ko'rishardi, chunki u mehribon edi.", words: ["loved"], answers: ["The children loved their teacher because she was kind."] }
    ]
  },
  {
    items: [
      { prompt: "Men uxlashni xohlayman.", words: ["want to"], answers: ["I want to sleep."] },
      { prompt: "U (ayol) yordam berishni xohlardi.", words: ["wanted to"], answers: ["She wanted to help."] },
      { prompt: "Men sizga har qanday yo'l bilan yordam bera olaman.", words: ["in any way"], answers: ["I can help you in any way."] },
      { prompt: "Kecha ular bizga har qanday yo'l bilan yordam bermoqchi edilar.", words: ["wanted to", "in any way"], answers: ["They wanted to help us in any way yesterday."] },
      { prompt: "Ertaga men do'stimga har qanday yo'l bilan yordam berishni xohlayman.", words: ["want to", "in any way"], answers: ["Tomorrow I want to help my friend in any way."] },
      { prompt: "Qo'shnilar kasal odamga har qanday yo'l bilan yordam berishni xohlashdi.", words: ["wanted to", "in any way"], answers: ["The neighbors wanted to help the sick person in any way."] },
      { prompt: "Opam ukasiga yaxshi baho olishda har qanday yo'l bilan yordam bermoqchi edi, lekin u hech narsa qilolmadi.", words: ["wanted to", "in any way"], answers: ["My sister wanted to help her brother get a good grade in any way, but she couldn't do anything."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bizning jamoamiz.", words: ["community"], answers: ["This is our community."] },
      { prompt: "Men o'z jamoamni yaxshi ko'raman.", words: ["community"], answers: ["I love my community."] },
      { prompt: "Kecha jamoamizda katta yig'ilish bo'ldi.", words: ["community"], answers: ["There was a big meeting in our community yesterday."] },
      { prompt: "Ertaga jamoamiz yangi maktab qurishni boshlaydi.", words: ["community"], answers: ["Tomorrow our community will start to build a new school."] }
    ]
  },
  {
    items: [
      { prompt: "Hamma uyda.", words: ["everyone"], answers: ["Everyone is at home."] },
      { prompt: "Jamoadagi hamma meni biladi.", words: ["everyone in the community"], answers: ["Everyone in the community knows me."] },
      { prompt: "Kecha jamoadagi hamma yig'ilishga keldi.", words: ["everyone in the community"], answers: ["Everyone in the community came to the meeting yesterday."] },
      { prompt: "Ertaga jamoadagi hamma yangi qoidalar haqida bilib oladi, lekin hech kim xafa bo'lmaydi.", words: ["everyone in the community"], answers: ["Tomorrow everyone in the community will learn about the new rules, but nobody will be upset."] }
    ]
  },
  {
    items: [
      { prompt: "Bu dono odam.", words: ["wise"], answers: ["This is a wise man."] },
      { prompt: "Mening buvim juda dono.", words: ["wise"], answers: ["My grandmother is very wise."] },
      { prompt: "U (erkak) juda uzoq vaqt yashadi.", words: ["a very long time"], answers: ["He lived a very long time."] },
      { prompt: "Qiz katta bo'lib, shifokor bo'ldi.", words: ["became"], answers: ["The girl grew up and became a doctor."] },
      { prompt: "Bola o'qituvchi bo'ldi.", words: ["became"], answers: ["The boy became a teacher."] },
      { prompt: "Ular juda uzoq vaqt kutishdi va juda charchab qolishdi.", words: ["a very long time", "became"], answers: ["They waited a very long time and became very tired."] },
      { prompt: "Mening bobom juda uzoq yashadi va juda dono bo'lib qoldi.", words: ["a very long time", "became", "wise"], answers: ["My grandfather lived a very long time and became very wise."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) vafot etdi.", words: ["died"], answers: ["He died."] },
      { prompt: "Hayvonlar ham vafot etadi.", words: ["die"], answers: ["Animals die too."] },
      { prompt: "U (ayol) vafot etganida, men yosh edim.", words: ["when", "died"], answers: ["When she died, I was young."] },
      { prompt: "Qirol vafot etganida, uning o'g'li qirol bo'ldi.", words: ["when", "died", "became"], answers: ["When the king died, his son became king."] },
      { prompt: "Ertakda ayol vafot etganida, u arvohga aylandi.", words: ["when", "died", "became a ghost"], answers: ["In the story, when the woman died, she became a ghost."] },
      { prompt: "Ertakdagi chol vafot etganida, u arvohga aylandi va daryo yonida yashay boshladi.", words: ["when", "died", "became a ghost", "by the river"], answers: ["When the old man in the story died, he became a ghost and started to live by the river."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) vafot etgan.", words: ["dead"], answers: ["He is dead."] },
      { prompt: "Har kecha men kitob o'qiyman.", words: ["every night"], answers: ["Every night I read a book."] },
      { prompt: "Men shaharga qaytaman.", words: ["return to"], answers: ["I return to the city."] },
      { prompt: "Har kecha u (ayol) o'z uyiga qaytardi.", words: ["every night", "returned to"], answers: ["Every night she returned to her house."] },
      { prompt: "Qirol vafot etgan edi, ammo har kecha uning ruhi qasrga qaytardi.", words: ["dead", "every night", "returned to"], answers: ["The king was dead, but every night his spirit returned to the castle."] },
      { prompt: "Ertaga biz har kecha bo'lgani kabi uyimizga qaytamiz.", words: ["return to", "every night"], answers: ["Tomorrow we will return to our house as we do every night."] },
      { prompt: "Mushuk o'lgan edi, ammo bolalar har kecha uning bog'ga qaytganini ko'rishardi.", words: ["dead", "every night", "return to"], answers: ["The cat was dead, but every night the children saw it return to the garden."] },
      { prompt: "Chol vafot etgan edi, ammo har kecha u o'z qishlog'iga qaytib kelardi.", words: ["dead", "every night", "returned to"], answers: ["The old man was dead, but every night he returned to his village."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qo'rqinchli.", words: ["scary"], answers: ["This is scary."] },
      { prompt: "Singlimning ovozi yoqimli.", words: ["voice"], answers: ["My sister's voice is nice."] },
      { prompt: "Bu qo'rqinchli film.", words: ["scary"], answers: ["This is a scary film."] },
      { prompt: "Kecha men qo'rqinchli ovoz eshitdim.", words: ["scary", "voice"], answers: ["I heard a scary voice yesterday."] },
      { prompt: "Bu ovoz bolalarda qo'rquv uyg'otadi.", words: ["cause", "fright"], answers: ["This voice causes fright in children."] },
      { prompt: "U (ayol) bolalarni qo'rqitishni xohlamadi.", words: ["cause", "fright"], answers: ["She did not want to cause the children fright."] },
      { prompt: "Kecha qo'rqinchli shovqin hammada qo'rquv uyg'otdi.", words: ["caused", "fright", "scary"], answers: ["The scary noise caused fright in everyone yesterday."] },
      { prompt: "Men bolalarga yordam bermoqchiman va ularni qo'rqitishni xohlamayman, lekin mening ovozim qo'rqinchli.", words: ["not to cause", "fright", "scary"], answers: ["I want to help children and not to cause them fright, but my voice is scary."] },
      { prompt: "Shifokor (ayol) kasallarga yordam bermoqchi va ularni qo'rqitmaslikni xohlardi, ammo uning baland ovozi bor edi.", words: ["not to cause", "fright"], answers: ["The doctor wanted to help the patients and not to cause them fright, but she had a loud voice."] }
    ]
  },
  {
    items: [
      { prompt: "Men itlardan qo'rqaman.", words: ["afraid of"], answers: ["I am afraid of dogs."] },
      { prompt: "U (ayol) qorong'ilikdan qo'rqmaydi.", words: ["afraid of"], answers: ["She is not afraid of the dark."] },
      { prompt: "Kecha bolalar yomg'irdan qo'rqishdi.", words: ["afraid of"], answers: ["The children were afraid of the rain yesterday."] },
      { prompt: "Bu mashina yomon, ammo anavisi yaxshisi.", words: ["a good one"], answers: ["This car is bad, but that one is a good one."] },
      { prompt: "Qo'shnimning iti yomon edi, lekin menikisi yaxshi it edi.", words: ["a good one"], answers: ["My neighbor's dog was bad, but mine was a good one."] },
      { prompt: "Bolalar arvohdan qo'rqishardi, lekin u yaxshi arvoh edi.", words: ["afraid of", "a good one"], answers: ["The children were afraid of the ghost, but it was a good one."] }
    ]
  },
  {
    items: [
      { prompt: "Men faqat suv ichaman.", words: ["only"], answers: ["I only drink water."] },
      { prompt: "U (ayol) faqat bitta kitob o'qidi.", words: ["only"], answers: ["She only read one book."] },
      { prompt: "Men sizga yordam berish uchun keldim.", words: ["to help"], answers: ["I came to help you."] },
      { prompt: "Kecha biz ularga yordam berish uchun u yerga bordik.", words: ["to help"], answers: ["We went there to help them yesterday."] },
      { prompt: "U (erkak) faqat bolalarga yordam berish uchun bu yerga keldi.", words: ["only", "to help"], answers: ["He came here only to help the children."] },
      { prompt: "Qo'shnimiz bolalarni faqat ularga yordam berish uchun qo'rqitdi.", words: ["only", "scared", "to help"], answers: ["Our neighbor only scared the children to help them."] }
    ]
  },
  {
    items: [
      { prompt: "Bir kecha men yomg'ir ostida yurdim.", words: ["one night"], answers: ["One night I walked in the rain."] },
      { prompt: "Bolalar daryo bo'yida o'ynashdi.", words: ["played by"], answers: ["The children played by the river."] },
      { prompt: "Bir nechta bola hovlida o'ynayapti.", words: ["some"], answers: ["Some children are playing in the yard."] },
      { prompt: "Bir kecha bir nechta odam ko'l bo'yida o'ynayotgan edi.", words: ["one night", "some", "playing by"], answers: ["One night some people were playing by the lake."] },
      { prompt: "Kecha bir nechta bola bog' bo'yida o'ynayotgan edi, lekin ular uyga qaytishlari kerak edi.", words: ["some", "playing by"], answers: ["Some children were playing by the garden yesterday, but they had to go back home."] },
      { prompt: "Bir kecha bir nechta qiz va quyon ko'l bo'yida o'ynayotgan edi.", words: ["one night", "some", "playing by"], answers: ["One night some girls and a rabbit were playing by the lake."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening uy hayvonim.", words: ["pet"], answers: ["This is my pet."] },
      { prompt: "Biz mazza qildik.", words: ["had fun"], answers: ["We had fun."] },
      { prompt: "Uy hayvoningiz bormi?", words: ["pet"], answers: ["Do you have a pet?"] },
      { prompt: "Kecha biz parkda mazza qildik.", words: ["had fun"], answers: ["We had fun in the park yesterday."] },
      { prompt: "Maktab bizning uyimizdan uzoqda.", words: ["far from"], answers: ["The school is far from our house."] },
      { prompt: "Men uydan uzoqda mazza qilyapman.", words: ["having fun", "far from"], answers: ["I am having fun far from home."] },
      { prompt: "Ertaga ular uy hayvonlari bilan mazza qilishadi, lekin ular shahardan uzoqda bo'lishadi.", words: ["have fun", "pets", "far from"], answers: ["Tomorrow they will have fun with their pets, but they will be far from the city."] },
      { prompt: "Ular o'z kuchuklari bilan mazza qilib o'ynashayotgan edi, ammo ular maktabdan uzoqda edilar.", words: ["having fun", "far from"], answers: ["They were having fun with their puppy, but they were far from school."] }
    ]
  },
  {
    items: [
      { prompt: "Bugun ob-havo yaxshi.", words: ["weather"], answers: ["The weather is good today."] },
      { prompt: "Ob-havo yomonlashdi.", words: ["became bad"], answers: ["The weather became bad."] },
      { prompt: "Kecha ob-havo birdan yomonlashdi.", words: ["became bad"], answers: ["The weather suddenly became bad yesterday."] },
      { prompt: "Agar ob-havo yomonlashsa, biz uyda qolamiz.", words: ["weather", "becomes bad"], answers: ["If the weather becomes bad, we will stay at home."] }
    ]
  },
  {
    items: [
      { prompt: "Yomg'ir yog'adi.", words: ["rains"], answers: ["It rains."] },
      { prompt: "Kecha yomg'ir yog'di.", words: ["rained"], answers: ["It rained yesterday."] },
      { prompt: "Kecha tun bo'yi yomg'ir yog'di va yog'di.", words: ["rained and rained"], answers: ["It rained and rained all night yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Quyosh ko'tariladi.", words: ["rises"], answers: ["The sun rises."] },
      { prompt: "Suv sathi ko'tarilayotgan edi.", words: ["was rising"], answers: ["The water level was rising."] },
      { prompt: "Kecha yomg'ir tufayli daryo ko'tarilayotgan edi.", words: ["was rising"], answers: ["The river was rising because of the rain yesterday."] },
      { prompt: "Narxlar ko'tarilayotgan edi, shuning uchun odamlar xafa bo'lishdi.", words: ["rising"], answers: ["Prices were rising, so people became upset."] }
    ]
  },
  {
    items: [
      { prompt: "Tashqarisi qorong'i.", words: ["dark"], answers: ["It is dark outside."] },
      { prompt: "Kecha o'rmon juda qorong'i edi.", words: ["dark"], answers: ["The forest was very dark yesterday."] },
      { prompt: "Qorong'i bo'lganda, biz uyga qaytdik.", words: ["dark"], answers: ["When it was dark, we went back home."] }
    ]
  },
  {
    items: [
      { prompt: "Men bilaman.", words: ["know"], answers: ["I know."] },
      { prompt: "U (ayol) javobni bilardi.", words: ["knew"], answers: ["She knew the answer."] },
      { prompt: "Men adashib qoldim.", words: ["lost"], answers: ["I am lost."] },
      { prompt: "Bolalar adashib qolishdi.", words: ["lost"], answers: ["The children were lost."] },
      { prompt: "Biz adashib qolganimizni bilardik.", words: ["knew", "lost"], answers: ["We knew we were lost."] },
      { prompt: "Turistlar o'rmonda adashib qolganini bilishardi, lekin qayerga borishni bilishmasdi.", words: ["knew", "lost"], answers: ["The tourists knew they were lost in the forest, but they didn't know where to go."] }
    ]
  },
  {
    items: [
      { prompt: "Biz erta turishimiz kerak edi.", words: ["needed to"], answers: ["We needed to get up early."] },
      { prompt: "Bu yo'nalish.", words: ["direction"], answers: ["This is a direction."] },
      { prompt: "Bu shimol.", words: ["north"], answers: ["This is north."] },
      { prompt: "Biz shimolga borishimiz kerak.", words: ["need to", "north"], answers: ["We need to go north."] },
      { prompt: "Men qaysi yo'nalishda ketishni bilmayman.", words: ["which direction"], answers: ["I don't know which direction to go."] },
      { prompt: "Kecha ular qaysi yo'nalish to'g'riligini bilishmadi.", words: ["which direction"], answers: ["They didn't know which direction was right yesterday."] },
      { prompt: "Biz janubga borishimiz kerak, lekin qaysi yo'nalish janub ekanini bilmayapmiz.", words: ["need to", "which direction"], answers: ["We need to go south, but we don't know which direction it is."] },
      { prompt: "Siz o'rmonda adashganingizda, qaysi yo'nalishga borishingiz kerakligini qanday bilasiz?", words: ["which direction", "need to", "lost"], answers: ["When you are lost in the forest, how do you know which direction you need to go?"] },
      { prompt: "Turistlarga g'arbga borish kerak edi, ammo ular qaysi yo'nalish g'arb ekanini bilishmasdi.", words: ["needed to", "which direction"], answers: ["The tourists needed to go west, but they didn't know which direction it was."] }
    ]
  },
  {
    items: [
      { prompt: "Oy yorqin.", words: ["moon"], answers: ["The moon is bright."] },
      { prompt: "Quyosh chiqdi.", words: ["came out"], answers: ["The sun came out."] },
      { prompt: "Oy chiqqanida, men uyga ketdim.", words: ["moon", "came out"], answers: ["When the moon came out, I went home."] },
      { prompt: "Kecha oy chiqqanida, ular ko'lni ko'rishdi.", words: ["came out", "saw"], answers: ["When the moon came out yesterday, they saw the lake."] },
      { prompt: "Ertaga quyosh chiqqanida, biz yo'lga chiqamiz.", words: ["comes out"], answers: ["When the sun comes out tomorrow, we will leave."] },
      { prompt: "Biz uyimizdan chiqqanimizda, daryo bo'yida kimdir turganini ko'rdik.", words: ["came out", "saw", "by the river"], answers: ["When we came out of our house, we saw someone standing by the river."] },
      { prompt: "Oy chiqqanida, ular ko'prik yonida bir qizni ko'rishdi.", words: ["moon", "came out", "saw"], answers: ["When the moon came out, they saw a girl by the bridge."] }
    ]
  },
  {
    items: [
      { prompt: "Keting!", words: ["go away"], answers: ["Go away!"] },
      { prompt: "Iltimos, bu yerdan keting.", words: ["go away"], answers: ["Please go away."] },
      { prompt: "U (erkak) baqirdi.", words: ["yelled"], answers: ["He yelled."] },
      { prompt: "Bola yana baqirdi.", words: ["yelled", "again"], answers: ["The boy yelled again."] },
      { prompt: "Kecha qo'shnimiz itimizga: Keting! deb baqirdi.", words: ["yelled", "go away"], answers: ["Yesterday our neighbor yelled at our dog, Go away!"] },
      { prompt: "Ertaga agar siz yana baqirsangiz, ular ketib qolishadi.", words: ["yell", "again", "go away"], answers: ["If you yell again tomorrow, they will go away."] }
    ]
  },
  {
    items: [
      { prompt: "Men qo'rquvni his qilaman.", words: ["feel", "fright"], answers: ["I feel fright."] },
      { prompt: "U (ayol) kecha qattiq qo'rquvni his qildi.", words: ["felt", "great fright"], answers: ["She felt great fright yesterday."] },
      { prompt: "Bolalar katta qo'rquvni his qilishdi.", words: ["felt", "great fright"], answers: ["The children felt great fright."] },
      { prompt: "Biz o'zimizni xavfsiz his qildik.", words: ["felt"], answers: ["We felt safe."] },
      { prompt: "Qorong'i o'rmonda yolg'iz qolganimda, men qattiq qo'rquvni his qildim.", words: ["felt", "great fright"], answers: ["When I was alone in the dark forest, I felt great fright."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizning o'qituvchi ekaningizni bilaman.", words: ["know"], answers: ["I know you are a teacher."] },
      { prompt: "Biz bu mushuk ekanini bilardik.", words: ["knew"], answers: ["We knew it was a cat."] },
      { prompt: "Ular bu qo'rqinchli film ekanini bilishardi.", words: ["knew", "scary"], answers: ["They knew it was a scary film."] },
      { prompt: "Men bu mening kitobim ekanini bilaman, chunki unda mening ismim yozilgan.", words: ["know"], answers: ["I know it is my book because my name is written in it."] }
    ]
  },
  {
    items: [
      { prompt: "Yaqinroq keling.", words: ["move closer"], answers: ["Move closer."] },
      { prompt: "Mushuk yaqinroq keldi.", words: ["moved closer"], answers: ["The cat moved closer."] },
      { prompt: "Kecha it asta-sekin bolaga yaqinroq keldi.", words: ["moved closer"], answers: ["The dog slowly moved closer to the boy yesterday."] },
      { prompt: "Ertaga agar siz yaqinroq kelsangiz, men sizga hammasini ko'rsataman.", words: ["move closer"], answers: ["If you move closer tomorrow, I will show you everything."] }
    ]
  },
  {
    items: [
      { prompt: "Men xafa bo'ldim.", words: ["became upset"], answers: ["I became upset."] },
      { prompt: "U (ayol) juda xafa bo'lib qoldi.", words: ["became", "upset"], answers: ["She became very upset."] },
      { prompt: "Agar siz kech qolsangiz, ular xafa bo'lib qolishadi.", words: ["become upset"], answers: ["If you are late, they will become upset."] },
      { prompt: "Kecha bolalar yomon xabarni eshitib juda xafa bo'lib qolishdi.", words: ["became", "upset"], answers: ["The children became very upset when they heard the bad news yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Bola yig'laydi.", words: ["cries"], answers: ["The child cries."] },
      { prompt: "Qiz yig'lay boshladi.", words: ["began to cry"], answers: ["The girl began to cry."] },
      { prompt: "Yomg'ir yog'a boshladi.", words: ["began to"], answers: ["It began to rain."] },
      { prompt: "Ularning ba'zilari kula boshlashdi.", words: ["began to"], answers: ["Some of them began to laugh."] },
      { prompt: "Kecha film boshlanganida, ularning ba'zilari yig'lay boshlashdi.", words: ["began to cry"], answers: ["When the film started yesterday, some of them began to cry."] }
    ]
  },
  {
    items: [
      { prompt: "Sizda tanlov bor.", words: ["a choice"], answers: ["You have a choice."] },
      { prompt: "Menda tanlov yo'q.", words: ["a choice"], answers: ["I don't have a choice."] },
      { prompt: "Ular qochib ketishlari mumkin edi.", words: ["could escape"], answers: ["They could escape."] },
      { prompt: "Biz qolishimiz mumkin edi.", words: ["could stay"], answers: ["We could stay."] },
      { prompt: "Kecha bizda tanlov bor edi: biz qochib ketishimiz yoki qolishimiz mumkin edi.", words: ["a choice", "could escape", "could stay"], answers: ["We had a choice yesterday: we could escape, or we could stay."] },
      { prompt: "Arvohni ko'rgach, bolalarda tanlov bor edi.", words: ["had a choice"], answers: ["After seeing the ghost, the children had a choice."] },
      { prompt: "Siz tanlovga ega edingiz: siz u (erkak) bilan gaplashishingiz yoki uyga qaytishingiz mumkin edi.", words: ["a choice", "could"], answers: ["You had a choice: you could talk to him, or you could go back home."] }
    ]
  },
  {
    items: [
      { prompt: "Bu shaxs.", words: ["individual"], answers: ["This is an individual."] },
      { prompt: "Men muammoga yuzma-yuz keldim.", words: ["faced"], answers: ["I faced the problem."] },
      { prompt: "Biz qorong'ida yolg'iz qoldik.", words: ["in the dark"], answers: ["We were alone in the dark."] },
      { prompt: "Bolalar qorong'ida bu qo'rqinchli shaxsga yuzma-yuz kelishdi.", words: ["faced", "individual", "in the dark"], answers: ["The children faced this scary individual in the dark."] },
      { prompt: "Ertaga siz qorong'ida o'zingizning qo'rquvingizga yuzma-yuz kelasiz.", words: ["face", "in the dark"], answers: ["Tomorrow you will face your fear in the dark."] }
    ]
  },
  {
    items: [
      { prompt: "Biz ancha uzoqqa yugurdik.", words: ["ran", "a long distance away"], answers: ["We ran a long distance away."] },
      { prompt: "Mashina ancha uzoqqa ketdi.", words: ["a long distance away"], answers: ["The car went a long distance away."] },
      { prompt: "Ular ancha uzoqqa yugurib ketishdi.", words: ["ran", "a long distance away"], answers: ["They ran a long distance away."] },
      { prompt: "Kecha qiz qo'rqib, ancha uzoqqa yugurdi.", words: ["ran", "a long distance away"], answers: ["The girl was scared and ran a long distance away yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Mushuk meni kuzatib boradi.", words: ["follows"], answers: ["The cat follows me."] },
      { prompt: "It bizni butun yo'l davomida kuzatib bordi.", words: ["followed", "all the way"], answers: ["The dog followed us all the way."] },
      { prompt: "U (ayol) meni uyigacha butun yo'l davomida kuzatib bordi.", words: ["followed", "all the way"], answers: ["She followed me all the way home."] },
      { prompt: "Men sizga butun yo'l davomida ergashmayman.", words: ["follow", "all the way"], answers: ["I won't follow you all the way."] }
    ]
  },
  {
    items: [
      { prompt: "Nihoyat, men uyga yetib keldim.", words: ["finally", "reached home"], answers: ["Finally I reached home."] },
      { prompt: "Nihoyat, ular uyga yetib borishdi.", words: ["finally", "reached home"], answers: ["Finally they reached home."] },
      { prompt: "Nihoyat, ertaga biz uyga yetib boramiz.", words: ["finally", "reach home"], answers: ["Finally, tomorrow we will reach home."] },
      { prompt: "Nihoyat, yomg'irdan keyin bolalar uyga yetib borishdi.", words: ["finally", "reached home"], answers: ["Finally, after the rain the children reached home."] }
    ]
  },
  {
    items: [
      { prompt: "Ko'p o'tmay men uyga boraman.", words: ["soon"], answers: ["Soon I will go home."] },
      { prompt: "Bu xavfli.", words: ["dangerous"], answers: ["This is dangerous."] },
      { prompt: "Daryo tobora ko'tarildi.", words: ["rose higher and higher"], answers: ["The river rose higher and higher."] },
      { prompt: "Ko'p o'tmay suv tobora ko'tarildi, bu juda xavfli edi.", words: ["soon", "rose higher and higher", "dangerous"], answers: ["Soon the water rose higher and higher; it was very dangerous."] },
      { prompt: "Bu yo'l xavfli, chunki daryo tobora ko'tarilyapti.", words: ["dangerous", "higher and higher"], answers: ["This road is dangerous because the river is rising higher and higher."] },
      { prompt: "Ko'p o'tmay ob-havo yomonlashdi va tog'dagi yo'l juda xavfli bo'lib qoldi.", words: ["soon", "dangerous"], answers: ["Soon the weather became bad and the mountain road became very dangerous."] }
    ]
  },
  {
    items: [
      { prompt: "Men omon qolaman.", words: ["survive"], answers: ["I survive."] },
      { prompt: "Bolalar omon qolishdi.", words: ["survived"], answers: ["The children survived."] },
      { prompt: "Dadam menga uy vazifasini bajarishga yordam berdi.", words: ["helped"], answers: ["My dad helped me do my homework."] },
      { prompt: "U (ayol) menga yangi tilni o'rganishga yordam berdi.", words: ["helped"], answers: ["She helped me learn a new language."] },
      { prompt: "Ular yetib kelganida, qo'shnilar bizga sumkalarni olib kirishga yordam bergan edi.", words: ["had helped"], answers: ["When they arrived, the neighbors had helped us carry the bags in."] },
      { prompt: "Shifokor bemorga omon qolishga yordam bergan edi.", words: ["had helped", "survive"], answers: ["The doctor had helped the patient survive."] },
      { prompt: "Men u yerga borganimda, ular allaqachon hayvonlarning omon qolishiga yordam bergan edi.", words: ["survive"], answers: ["When I went there, they had already helped the animals survive."] },
      { prompt: "Odamlar yovvoyi itga cho'lda omon qolishiga yordam bergan edi.", words: ["had helped", "survive"], answers: ["People had helped the wild dog survive in the desert."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) bolani qutqardi.", words: ["saved"], answers: ["He saved the child."] },
      { prompt: "Men sizni xavfdan qutqaraman.", words: ["save", "from"], answers: ["I will save you from danger."] },
      { prompt: "Qo'shni bolani olovdan qutqardi.", words: ["saved", "from"], answers: ["The neighbor saved the child from the fire."] },
      { prompt: "Ular hayvonlarni ko'tarilayotgan suvdan qutqarishdi.", words: ["saved", "from the rising water"], answers: ["They saved the animals from the rising water."] },
      { prompt: "Dadam bizni yomg'irdan qutqardi.", words: ["saved", "from"], answers: ["My dad saved us from the rain."] },
      { prompt: "Arvoh bizni daryoning ko'tarilayotgan suvidan qutqargan edi.", words: ["had saved", "rising water"], answers: ["The ghost had saved us from the river's rising water."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'z kuchimdan foydalanaman.", words: ["use", "power"], answers: ["I use my power."] },
      { prompt: "U (ayol) o'z kuchidan foydalandi.", words: ["used", "power"], answers: ["She used her power."] },
      { prompt: "Meni uyga boshlab boring.", words: ["lead"], answers: ["Lead me home."] },
      { prompt: "Kecha dadam bolalarni uyga boshlab bordi.", words: ["led"], answers: ["My dad led the children home yesterday."] },
      { prompt: "U (ayol) ham o'z kuchidan foydalandi.", words: ["also", "used her power"], answers: ["She also used her power."] },
      { prompt: "Karim ham bizni uyga boshlab bordi.", words: ["also", "led"], answers: ["Karim also led us home."] },
      { prompt: "Dilnoza (ayol) ham o'z kuchidan foydalanib, adashgan bolalarni uyga boshlab bordi.", words: ["also", "used her power", "lead"], answers: ["Dilnoza also used her power to lead the lost children home."] },
      { prompt: "U (ayol) ham o'z kuchidan adashib qolgan turistlarni mehmonxonaga boshlab borish uchun foydalandi.", words: ["also", "used her power", "lead"], answers: ["She also used her power to lead the lost tourists to the hotel."] }
    ]
  },
  {
    items: [
      { prompt: "Ba'zan men kech uxlayman.", words: ["sometimes"], answers: ["Sometimes I sleep late."] },
      { prompt: "Bu afzallik.", words: ["advantage"], answers: ["This is an advantage."] },
      { prompt: "Ba'zan yomg'ir yog'adi.", words: ["sometimes"], answers: ["Sometimes it rains."] },
      { prompt: "Mashina sotib olishning afzalliklari bor.", words: ["advantages"], answers: ["Buying a car has advantages."] },
      { prompt: "Ba'zan yangi do'st bilan uchrashish afzalliklarga ega.", words: ["sometimes", "meeting", "has advantages"], answers: ["Sometimes meeting a new friend has advantages."] },
      { prompt: "Ba'zan notanish odam bilan uchrashish ham ko'plab afzalliklarga ega.", words: ["sometimes", "meeting", "advantages"], answers: ["Sometimes meeting a stranger also has many advantages."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sizning hayotingiz.", words: ["life"], answers: ["This is your life."] },
      { prompt: "Shifokor hayotingizni qutqarishi mumkin.", words: ["save your life"], answers: ["A doctor can save your life."] },
      { prompt: "Bu dori hayotingizni qutqarishi mumkin.", words: ["save your life"], answers: ["This medicine can save your life."] },
      { prompt: "Mehribon qo'shni ham ba'zan hayotingizni qutqarishi mumkin.", words: ["save your life"], answers: ["A friendly neighbor can sometimes save your life too."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
