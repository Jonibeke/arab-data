const mashq = [
  {
    items: [
      { prompt: "Bu juda qadimgi shahar.", words: ["ancient"], answers: ["This is a very ancient city."] },
      { prompt: "Siz qayerda yashagansiz?", words: ["live"], answers: ["Where did you live?"] },
      { prompt: "Biz o'tgan yili Yunonistonda yashadik.", words: ["live", "Greece"], answers: ["We lived in Greece last year."] },
      { prompt: "Qadimgi Yunonistonda odamlar ko'p xudolarga ishonishardimi?", words: ["ancient", "Greece"], answers: ["Did people in ancient Greece believe in many gods?"] }
    ]
  },
  {
    items: [
      { prompt: "Mening otam faxrli inson.", words: ["proud"], answers: ["My father is a proud man."] },
      { prompt: "Uning eri qayerda ishlaydi (ayolning eri)?", words: ["husband"], answers: ["Where does her husband work?"] },
      { prompt: "U yaxshi er va farzandlaridan faxrlanadigan ota edi.", words: ["husband", "proud", "father"], answers: ["He was a good husband and a proud father."] },
      { prompt: "Men qizimdan juda faxrlanaman.", words: ["proud of"], answers: ["I am very proud of my daughter."] }
    ]
  },
  {
    items: [
      { prompt: "U qattiq mehnat qiladi (ayol).", words: ["work hard"], answers: ["She works hard."] },
      { prompt: "Siz imtihonda yaxshi natija ko'rsatdingizmi?", words: ["do well", "exam"], answers: ["Did you do well on the exam?"] },
      { prompt: "Otam o'z ishida yaxshi natija ko'rsatadi.", words: ["do well", "job"], answers: ["My father does well at his job."] },
      { prompt: "Agar qattiq mehnat qilsang, yaxshi natija ko'rsatasan.", words: ["work hard", "do well"], answers: ["If you work hard, you will do well."] },
      { prompt: "U maktabda yaxshi o'qiy olmayotgan edi (erkak).", words: ["do well"], answers: ["He was not doing well at school."] },
      { prompt: "Biz ko'p yillar qattiq mehnat qildik va ishimizda yaxshi natijalarga erishdik.", words: ["work hard", "do well"], answers: ["We worked hard for many years and did well at our jobs."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy.", words: ["normal"], answers: ["This is normal."] },
      { prompt: "U haqida bir narsa oddiy emas edi (erkak).", words: ["one thing about", "normal"], answers: ["One thing about him wasn't normal."] },
      { prompt: "Bu shahar haqida bir narsa menga yoqmaydi.", words: ["one thing about"], answers: ["There is one thing about this city that I don't like."] },
      { prompt: "Qishda qor yog'ishi odatiy holmi?", words: ["normal"], answers: ["Is it normal for it to snow in winter?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu bino yuz yoshda.", words: ["hundred", "years old"], answers: ["This building is one hundred years old."] },
      { prompt: "U ko'k ko'zlar bilan tug'ilgan (ayol).", words: ["be born with"], answers: ["She was born with blue eyes."] },
      { prompt: "Siz qayerda tug'ilgansiz?", words: ["be born"], answers: ["Where were you born?"] },
      { prompt: "Men qishda tug'ilganman.", words: ["be born"], answers: ["I was born in winter."] },
      { prompt: "Bu chaqaloq tish bilan tug'ildimi?", words: ["be born with", "tooth"], answers: ["Was this baby born with a tooth?"] },
      { prompt: "Hech kim yuzta ko'z bilan tug'ilmaydi.", words: ["hundred", "be born with"], answers: ["Nobody is born with one hundred eyes."] },
      { prompt: "U go'zal ovoz bilan tug'ilgan edi, shuning uchun yuzlab odamlar uni tinglardi (erkak).", words: ["be born with", "hundred"], answers: ["He was born with a beautiful voice, so hundreds of people listened to him."] }
    ]
  },
  {
    items: [
      { prompt: "Bu katta afzallik.", words: ["benefit"], answers: ["This is a big benefit."] },
      { prompt: "Do'stlarga ega bo'lish yaxshi.", words: ["having"], answers: ["Having friends is good."] },
      { prompt: "Men odatda erta turaman.", words: ["usually"], answers: ["I usually get up early."] },
      { prompt: "Ko'p ko'zga ega bo'lish u uchun afzallik edi (erkak).", words: ["having", "benefit"], answers: ["Having many eyes was a benefit to him."] },
      { prompt: "Mashina egasi bo'lish odatda foydali.", words: ["having", "usually", "benefit"], answers: ["Having a car is usually a benefit."] },
      { prompt: "Sport bilan shug'ullanishning foydasi nima?", words: ["benefit"], answers: ["What is the benefit of doing sports?"] },
      { prompt: "Katta uyga ega bo'lish har doim ham afzallik emas.", words: ["having", "benefit"], answers: ["Having a big house is not always a benefit."] },
      { prompt: "Ko'p pulga ega bo'lish odatda odamlarga afzallik bo'lganmi?", words: ["having", "usually", "benefit"], answers: ["Was having a lot of money usually a benefit to people?"] }
    ]
  },
  {
    items: [
      { prompt: "Menda dam olish imkoniyati bor.", words: ["have a chance to"], answers: ["I have a chance to rest."] },
      { prompt: "U Yunonistonni ko'rish imkoniyatiga ega bo'ldi (ayol).", words: ["have a chance to", "Greece"], answers: ["She had a chance to see Greece."] },
      { prompt: "Sizda u bilan gaplashish imkoniyati bo'ldimi (erkak)?", words: ["have a chance to"], answers: ["Did you have a chance to talk to him?"] },
      { prompt: "Biz hali tovusni yaqindan ko'rish imkoniyatiga ega bo'lmadik.", words: ["have a chance to", "peacock"], answers: ["We have not had a chance to see a peacock up close yet."] },
      { prompt: "Ertaga sizda ko'p narsalarni o'rganish imkoniyati bo'ladi.", words: ["have a chance to"], answers: ["Tomorrow you will have a chance to learn many things."] },
      { prompt: "Uning hech qachon maktabga borish imkoniyati bo'lmagan (erkak).", words: ["have a chance to"], answers: ["He never had a chance to go to school."] },
      { prompt: "Agar Yunonistonga borsangiz, ko'plab qadimgi binolarni ko'rish imkoniyatiga ega bo'lasiz.", words: ["have a chance to", "ancient"], answers: ["If you go to Greece, you will have a chance to see many ancient buildings."] }
    ]
  },
  {
    items: [
      { prompt: "Men ham u yerda edim.", words: ["also"], answers: ["I was also there."] },
      { prompt: "Uning shuncha ko'p do'sti bor (ayol)!", words: ["so many"], answers: ["She has so many friends!"] },
      { prompt: "Yomg'ir yog'ayotgani uchun biz uyda qoldik.", words: ["since"], answers: ["Since it was raining, we stayed at home."] },
      { prompt: "Siz shu yerda ekansiz, menga yordam bering.", words: ["since"], answers: ["Since you are here, help me."] },
      { prompt: "Bundan tashqari, u juda mehribon (erkak).", words: ["also"], answers: ["Also, he is very kind."] },
      { prompt: "Uyda shuncha ko'p ish borligi uchun men kela olmadim.", words: ["since", "so many"], answers: ["Since there were so many things to do at home, I couldn't come."] },
      { prompt: "Nega u shuncha ko'p narsani ko'ra olardi (erkak)?", words: ["so many"], answers: ["Why could he see so many things?"] },
      { prompt: "Bundan tashqari, u Yunonistonda tug'ilgani uchun qadimgi hikoyalarni yaxshi biladi (ayol).", words: ["also", "since"], answers: ["Also, since she was born in Greece, she knows the ancient stories well."] },
      { prompt: "Bundan tashqari, uning shuncha ko'p ko'zi bo'lgani uchun, u narsalarni qo'riqlashda juda mohir edi (erkak).", words: ["also", "since", "good at"], answers: ["Also, since he had so many eyes, he was very good at guarding things."] }
    ]
  },
  {
    items: [
      { prompt: "It uyni qo'riqlaydi.", words: ["guard"], answers: ["The dog guards the house."] },
      { prompt: "Men futbolda yaxshiman.", words: ["be good at"], answers: ["I am good at football."] },
      { prompt: "U rasm chizishda juda mohir (ayol).", words: ["be good at"], answers: ["She is very good at drawing."] },
      { prompt: "Siz ovqat pishirishda yaxshimisiz?", words: ["be good at"], answers: ["Are you good at cooking?"] },
      { prompt: "Men narsalarni eslab qolishda yaxshi emasman.", words: ["be good at"], answers: ["I am not good at remembering things."] },
      { prompt: "Kim darvozani qo'riqlayotgan edi?", words: ["guard"], answers: ["Who was guarding the gate?"] },
      { prompt: "U bolaligida suzishda mohir edimi (erkak)?", words: ["be good at"], answers: ["Was he good at swimming when he was a child?"] },
      { prompt: "Bu it kechasi uyni qo'riqlashda juda yaxshi.", words: ["be good at", "guard"], answers: ["This dog is very good at guarding the house at night."] },
      { prompt: "Agar ko'proq mashq qilsangiz, ingliz tilida gapirishda mohir bo'lasiz.", words: ["be good at"], answers: ["If you practise more, you will be good at speaking English."] }
    ]
  },
  {
    items: [
      { prompt: "Uxlayotganda u tush ko'radi (erkak).", words: ["while"], answers: ["While sleeping, he dreams."] },
      { prompt: "Ovqatlanayotganda gapirmang.", words: ["while"], answers: ["Don't talk while eating."] },
      { prompt: "Men yurayotib musiqa tinglayman.", words: ["while"], answers: ["I listen to music while walking."] },
      { prompt: "U ishlayotganda qo'shiq aytardi (ayol).", words: ["while"], answers: ["She sang while working."] },
      { prompt: "Sigirni qo'riqlayotganda uxlab qolmang.", words: ["while", "guard"], answers: ["Don't fall asleep while guarding the cow."] },
      { prompt: "Siz mashina haydayotganda telefondan foydalanasizmi?", words: ["while", "drive"], answers: ["Do you use your phone while driving?"] },
      { prompt: "Uxlayotganda ham uning ba'zi ko'zlari ochiq edi (erkak).", words: ["while"], answers: ["Even while sleeping, some of his eyes were open."] },
      { prompt: "U o'qiyotganda hech qachon televizor ko'rmaydi (erkak).", words: ["while"], answers: ["He never watches TV while studying."] },
      { prompt: "Tog'da sayr qilayotib, biz chiroyli tovusni ko'rdik.", words: ["while", "walk"], answers: ["While walking in the mountains, we saw a beautiful peacock."] }
    ]
  },
  {
    items: [
      { prompt: "Menda bir nechta savol bor.", words: ["a few"], answers: ["I have a few questions."] },
      { prompt: "Ko'zlaringizni dam oldiring.", words: ["rest"], answers: ["Rest your eyes."] },
      { prompt: "Bir vaqtda bitta odam gapirsin.", words: ["at a time"], answers: ["Let one person speak at a time."] },
      { prompt: "U bir necha daqiqa dam oldi (ayol).", words: ["rest", "a few"], answers: ["She rested for a few minutes."] },
      { prompt: "Men bir vaqtda faqat bitta ishni qila olaman.", words: ["at a time"], answers: ["I can only do one thing at a time."] },
      { prompt: "U bir vaqtda faqat bir nechta ko'zini dam oldirardi (erkak).", words: ["rest", "a few", "at a time"], answers: ["He only rested a few eyes at a time."] }
    ]
  },
  {
    items: [
      { prompt: "Uyg'oq qoling.", words: ["stay awake"], answers: ["Stay awake."] },
      { prompt: "Qolganlari uyga ketishdi.", words: ["the others"], answers: ["The others went home."] },
      { prompt: "Men butun tun uyg'oq qoldim.", words: ["stay awake"], answers: ["I stayed awake all night."] },
      { prompt: "Bir qiz uxladi, qolganlari esa uyg'oq qolishdi.", words: ["the others", "stay awake"], answers: ["One girl slept, but the others stayed awake."] },
      { prompt: "Siz qanday qilib uyg'oq qola oldingiz?", words: ["stay awake"], answers: ["How did you manage to stay awake?"] }
    ]
  },
  {
    items: [
      { prompt: "Men katta kompaniya uchun ishlayman.", words: ["work for"], answers: ["I work for a big company."] },
      { prompt: "Hera buyuk ma'buda edi.", words: ["great", "goddess"], answers: ["Hera was a great goddess."] },
      { prompt: "Siz kim uchun ishlaysiz?", words: ["work for"], answers: ["Who do you work for?"] },
      { prompt: "Argos buyuk ma'buda uchun ishlaganmi?", words: ["work for", "goddess"], answers: ["Did Argos work for a great goddess?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu maxsus kun.", words: ["special"], answers: ["This is a special day."] },
      { prompt: "Sizning vazifangiz nima?", words: ["function"], answers: ["What is your function?"] },
      { prompt: "Itning asosiy vazifasi uyni qo'riqlash.", words: ["primary function"], answers: ["The primary function of the dog is to guard the house."] },
      { prompt: "Uning asosiy vazifasi bolalarga yordam berish edi (ayol).", words: ["primary function"], answers: ["Her primary function was to help children."] },
      { prompt: "Bu maxsus mashinaning asosiy vazifasi nima?", words: ["primary function", "special"], answers: ["What is the primary function of this special machine?"] },
      { prompt: "Uning asosiy vazifasi maxsus sigirni qo'riqlash edi (erkak).", words: ["primary function", "guard", "special"], answers: ["His primary function was to guard a special cow."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening sevimli kitobim.", words: ["favorite"], answers: ["This is my favorite book."] },
      { prompt: "Sizning uy hayvoningiz bormi?", words: ["pet"], answers: ["Do you have a pet?"] },
      { prompt: "Oilam men uchun juda muhim.", words: ["important to"], answers: ["My family is very important to me."] },
      { prompt: "Mushuk uning sevimli uy hayvoni edi (ayol).", words: ["favorite", "pet"], answers: ["The cat was her favorite pet."] },
      { prompt: "Nega bu sigir Hera uchun shunchalik muhim edi?", words: ["important to"], answers: ["Why was this cow so important to Hera?"] }
    ]
  },
  {
    instruction: "«essential» va «keep ... alone / closed» bilan gap tuzing.",
    items: [
      { prompt: "Uyqu juda zarur.", words: ["essential"], answers: ["Sleep is essential."] },
      { prompt: "Bolani yolg'iz qoldirmang.", words: ["keep", "alone"], answers: ["Don't keep the child alone."] },
      { prompt: "Ishimning eng muhim qismi odamlarni tinglash.", words: ["essential", "part"], answers: ["The most essential part of my job is to listen to people."] },
      { prompt: "Kasal hayvonni yolg'iz saqlash zarurmi?", words: ["essential", "keep", "alone"], answers: ["Is it essential to keep a sick animal alone?"] },
      { prompt: "Ular itni kun bo'yi yolg'iz saqlashdi.", words: ["keep", "alone"], answers: ["They kept the dog alone all day."] },
      { prompt: "Bu rejaning eng muhim qismi nima?", words: ["essential", "part"], answers: ["What is the most essential part of this plan?"] },
      { prompt: "Uning vazifasining eng muhim qismi darvozani yopiq saqlash edi (ayol).", words: ["essential", "keep"], answers: ["The most essential part of her job was to keep the gate closed."] },
      { prompt: "Argos nega sigirni yolg'iz saqlashi kerak edi?", words: ["keep", "alone"], answers: ["Why did Argos have to keep the cow alone?"] },
      { prompt: "Uning ishining eng muhim qismi maxsus hayvonni boshqalardan alohida, yolg'iz saqlash edi (erkak).", words: ["essential", "keep", "alone"], answers: ["The most essential part of his job was to keep the special animal alone, away from the others."] }
    ]
  },
  {
    instruction: "«have to be kept» (majhul nisbat) tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "Sut sovuq joyda saqlanishi kerak.", words: ["have to", "keep"], answers: ["Milk has to be kept in a cold place."] },
      { prompt: "Bu sir saqlanishi kerak.", words: ["have to", "keep"], answers: ["This secret has to be kept."] },
      { prompt: "Eshik yopiq saqlanishi kerak edi.", words: ["have to", "keep"], answers: ["The door had to be kept closed."] },
      { prompt: "Xona toza saqlanishi kerakmi?", words: ["have to", "keep"], answers: ["Does the room have to be kept clean?"] },
      { prompt: "Bu hayvon alohida saqlanishi kerak edi.", words: ["have to", "keep", "separate"], answers: ["This animal had to be kept separate."] },
      { prompt: "Tovuslar uyda saqlanishi shart emas.", words: ["have to", "keep"], answers: ["Peacocks don't have to be kept in the house."] },
      { prompt: "Nega sigir uzoqda saqlanishi kerak edi?", words: ["have to", "keep", "far away"], answers: ["Why did the cow have to be kept far away?"] },
      { prompt: "Dorilar bolalardan uzoqda saqlanishi kerak.", words: ["have to", "keep", "far away"], answers: ["Medicines have to be kept far away from children."] },
      { prompt: "Ertaga itlar mushuklardan alohida saqlanishi kerak bo'ladi.", words: ["have to", "keep", "separate"], answers: ["Tomorrow the dogs will have to be kept separate from the cats."] },
      { prompt: "Sovg'a u kelguncha yashirin saqlanishi kerak edi (ayol).", words: ["have to", "keep", "hidden"], answers: ["The present had to be kept hidden until she came."] },
      { prompt: "Uni boshqa barcha sigirlardan alohida va odamlardan uzoqda saqlash kerak edi.", words: ["have to", "keep", "separate"], answers: ["It had to be kept separate from all the other cows and far away from people."] }
    ]
  },
  {
    items: [
      { prompt: "Biz shahardan uzoqda yashaymiz.", words: ["far away from"], answers: ["We live far away from the city."] },
      { prompt: "Oq kiyimlarni qora kiyimlardan alohida yuving.", words: ["separate from", "wash"], answers: ["Wash the white clothes separate from the black clothes."] },
      { prompt: "Mening xonam ukamnikidan alohida.", words: ["separate from"], answers: ["My room is separate from my brother's room."] },
      { prompt: "Maktab uyingizdan uzoqdami?", words: ["far away from"], answers: ["Is the school far away from your house?"] },
      { prompt: "Sigirni boshqa sigirlardan alohida tuting.", words: ["keep", "separate from"], answers: ["Keep the cow separate from the other cows."] },
      { prompt: "U olovdan uzoqda o'tirmadi (erkak).", words: ["far away from", "fire"], answers: ["He did not sit far away from the fire."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oson ish edi.", words: ["easy", "job"], answers: ["This was an easy job."] },
      { prompt: "Sigirlar o't yeydi.", words: ["grass"], answers: ["Cows eat grass."] },
      { prompt: "Men kun bo'yi uyda bo'ldim.", words: ["all day"], answers: ["I was at home all day."] },
      { prompt: "U shunchaki kuldi (ayol).", words: ["just"], answers: ["She just laughed."] },
      { prompt: "Sigir kun bo'yi shunchaki o't yer edi.", words: ["just", "grass", "all day"], answers: ["The cow just ate grass all day."] }
    ]
  },
  {
    items: [
      { prompt: "Yunonlarning xudolari ko'p edi.", words: ["god", "Greek"], answers: ["The Greeks had many gods."] },
      { prompt: "Men choy xohlayman.", words: ["want"], answers: ["I want some tea."] },
      { prompt: "Ona boladan pichoqni olib qo'ydi.", words: ["take away from", "knife"], answers: ["The mother took the knife away from the child."] },
      { prompt: "Kim mening kitobimni olib ketdi?", words: ["take away"], answers: ["Who took my book away?"] },
      { prompt: "Xudo Zevs sigirni olishni xohladimi?", words: ["god", "want"], answers: ["Did the god Zeus want the cow?"] },
      { prompt: "U uy hayvonini mendan olib qo'ymoqchi (erkak).", words: ["want", "take away from", "pet"], answers: ["He wants to take the pet away from me."] },
      { prompt: "Xudo sigirni Heradan olib ketmoqchi edi, lekin buni qanday qilishni bilmasdi.", words: ["god", "take away from"], answers: ["The god wanted to take the cow away from Hera, but he did not know how to do it."] }
    ]
  },
  {
    items: [
      { prompt: "Menda reja bor.", words: ["have", "plan"], answers: ["I have a plan."] },
      { prompt: "Kelinglar, reja tuzaylik.", words: ["make", "plan"], answers: ["Let's make a plan."] },
      { prompt: "Bizga yana bir reja kerak.", words: ["another", "plan"], answers: ["We need another plan."] },
      { prompt: "U ta'til uchun reja tuzdimi (ayol)?", words: ["make", "plan"], answers: ["Did she make a plan for the holiday?"] },
      { prompt: "Birinchi rejasi ish bermagach, u yana bir reja tuzdi (erkak).", words: ["make", "another"], answers: ["When his first plan did not work, he made another plan."] }
    ]
  },
  {
    items: [
      { prompt: "Men kalitimni topdim.", words: ["find"], answers: ["I found my key."] },
      { prompt: "U ajoyib musiqa ijrochisini topdi (erkak).", words: ["find", "music player"], answers: ["He found a great music player."] },
      { prompt: "Siz musiqa ijrochisini qayerdan topdingiz?", words: ["find", "music player"], answers: ["Where did you find the music player?"] },
      { prompt: "Biz hali yaxshi musiqa ijrochisini topmadik.", words: ["find", "music player"], answers: ["We have not found a good music player yet."] }
    ]
  },
  {
    instruction: "«ask someone to do» tuzilmasi yoki «play» fe'li bilan gap tuzing.",
    items: [
      { prompt: "Mendan kutishimni so'rashdi.", words: ["ask"], answers: ["They asked me to wait."] },
      { prompt: "Gitara chaling.", words: ["play"], answers: ["Play the guitar."] },
      { prompt: "U mendan eshikni ochishni so'radi (ayol).", words: ["ask"], answers: ["She asked me to open the door."] },
      { prompt: "Bolalar uchun qo'shiq ijro etib bering.", words: ["play", "song"], answers: ["Play a song for the children."] },
      { prompt: "Kimdan yordam berishni so'radingiz?", words: ["ask"], answers: ["Who did you ask to help?"] },
      { prompt: "Men undan baland ovozda musiqa qo'ymaslikni so'radim (erkak).", words: ["ask", "play"], answers: ["I asked him not to play loud music."] },
      { prompt: "O'qituvchi bizdan qo'shiq ijro etishni so'radi.", words: ["ask", "play"], answers: ["The teacher asked us to play a song."] },
      { prompt: "U sizdan Argos uchun chiroyli qo'shiq ijro etishni so'radimi (erkak)?", words: ["ask", "play", "beautiful"], answers: ["Did he ask you to play a beautiful song for Argos?"] },
      { prompt: "Nega hech kim musiqachidan yana bir qo'shiq ijro etishni so'ramadi?", words: ["ask", "play", "another"], answers: ["Why did nobody ask the musician to play another song?"] },
      { prompt: "Zevs ajoyib musiqa ijrochisini topib, undan Argos uchun chiroyli qo'shiq ijro etishini so'radi.", words: ["find", "ask", "play"], answers: ["Zeus found a great music player and asked him to play a beautiful song for Argos."] }
    ]
  },
  {
    instruction: "«be certain» bilan gap tuzing (o'tgan zamonda kelasi ish uchun «would»).",
    items: [
      { prompt: "Aminmisiz?", words: ["certain"], answers: ["Are you certain?"] },
      { prompt: "Men u kelishiga aminman (ayol).", words: ["certain"], answers: ["I am certain she will come."] },
      { prompt: "Men u kelishiga amin edim (erkak).", words: ["certain"], answers: ["I was certain he would come."] },
      { prompt: "U bu rejaning ish berishiga amin edi (ayol).", words: ["certain", "plan"], answers: ["She was certain the plan would work."] },
      { prompt: "Biz yomg'ir yog'maydi deb amin edik.", words: ["certain"], answers: ["We were certain it would not rain."] },
      { prompt: "Ular g'alaba qozonishlariga amin emas edi.", words: ["certain", "win"], answers: ["They were not certain they would win."] },
      { prompt: "Zevs Argos uxlab qolishiga amin edimi?", words: ["certain", "go to sleep"], answers: ["Was Zeus certain Argos would go to sleep?"] },
      { prompt: "Hera Argos sigirni yaxshi qo'riqlashiga amin edi.", words: ["certain", "guard"], answers: ["Hera was certain Argos would guard the cow well."] }
    ]
  },
  {
    items: [
      { prompt: "Uxlang.", words: ["go to sleep"], answers: ["Go to sleep."] },
      { prompt: "Bola darhol uxlab qoldi.", words: ["fall asleep"], answers: ["The child fell asleep at once."] },
      { prompt: "Kecha qachon uxlagani yotdingiz?", words: ["go to sleep"], answers: ["When did you go to sleep last night?"] },
      { prompt: "Men dars paytida uxlab qolmadim.", words: ["fall asleep"], answers: ["I did not fall asleep during the lesson."] },
      { prompt: "U qo'shiqni eshitib uxlab qoldi (erkak).", words: ["fall asleep", "song"], answers: ["He fell asleep listening to the song."] }
    ]
  },
  {
    items: [
      { prompt: "Dori darhol ta'sir qildi.", words: ["immediate effect"], answers: ["The medicine had an immediate effect."] },
      { prompt: "Musiqa menga yaxshi ta'sir qiladi.", words: ["effect on"], answers: ["Music has a good effect on me."] },
      { prompt: "Qo'shiq Argosga darhol ta'sir qildi.", words: ["immediate effect on"], answers: ["The song had an immediate effect on Argos."] },
      { prompt: "Uning so'zlari bizga ta'sir qilmadi (ayol).", words: ["effect on"], answers: ["Her words had no effect on us."] },
      { prompt: "Bu reja darhol ta'sir qiladimi?", words: ["immediate effect"], answers: ["Will this plan have an immediate effect?"] },
      { prompt: "Uyqusizlik ishga qanday ta'sir qiladi?", words: ["effect on", "lack of sleep"], answers: ["What effect does a lack of sleep have on work?"] }
    ]
  },
  {
    items: [
      { prompt: "Darsga diqqatingizni qarating.", words: ["focus on"], answers: ["Focus on the lesson."] },
      { prompt: "Men diqqatimni jamlay olmadim.", words: ["focus"], answers: ["I couldn't focus."] },
      { prompt: "U o'z ishiga diqqatini qarata olmadi (erkak).", words: ["focus on", "job"], answers: ["He couldn't focus on his job."] },
      { prompt: "Biz faqat bitta muammoga diqqat qaratishimiz kerak.", words: ["focus on", "problem"], answers: ["We must focus on only one problem."] },
      { prompt: "Siz nega o'qishga diqqat qarata olmadingiz?", words: ["focus on"], answers: ["Why couldn't you focus on your studies?"] },
      { prompt: "Shovqin tufayli hech kim qo'shiqqa e'tibor qarata olmadi.", words: ["focus on", "noise"], answers: ["Nobody could focus on the song because of the noise."] },
      { prompt: "Uyqusi kelgani uchun Argos sigirni qo'riqlashga diqqatini qarata olmadi.", words: ["focus on", "since"], answers: ["Since he was sleepy, Argos couldn't focus on guarding the cow."] }
    ]
  },
  {
    items: [
      { prompt: "Men buni ko'rdim.", words: ["see"], answers: ["I saw this."] },
      { prompt: "U mening qalamimni oldi (ayol).", words: ["take"], answers: ["She took my pen."] },
      { prompt: "Zevs sigirni olib ketdimi?", words: ["take"], answers: ["Did Zeus take the cow?"] },
      { prompt: "Siz tovusni qayerda ko'rdingiz?", words: ["see", "peacock"], answers: ["Where did you see the peacock?"] },
      { prompt: "Zevs buni ko'rib, sigirni oldi.", words: ["see", "take"], answers: ["Zeus saw this and took the cow."] }
    ]
  },
  {
    items: [
      { prompt: "Mendan jahlingiz chiqdimi?", words: ["angry with"], answers: ["Are you angry with me?"] },
      { prompt: "Hera Argosdan juda jahli chiqdi.", words: ["angry with"], answers: ["Hera was very angry with Argos."] },
      { prompt: "Otam mendan jahli chiqmadi.", words: ["angry with"], answers: ["My father was not angry with me."] },
      { prompt: "Nega u ukasidan jahli chiqqan edi (ayol)?", words: ["angry with"], answers: ["Why was she angry with her brother?"] },
      { prompt: "Ishda uxlab qolsangiz, xo'jayiningiz sizdan jahli chiqadi.", words: ["angry with", "fall asleep"], answers: ["If you fall asleep at work, your boss will be angry with you."] },
      { prompt: "Zevs sigirni olib ketdi, Heraning esa Argosdan jahli juda chiqdi, chunki u o'z ishiga diqqatini qarata olmagan edi.", words: ["take", "angry with", "focus on"], answers: ["Zeus took the cow, and Hera was very angry with Argos because he had not been able to focus on his job."] }
    ]
  },
  {
    items: [
      { prompt: "U uni tovusga aylantirdi (ayol kishi erkakni).", words: ["turn into"], answers: ["She turned him into a peacock."] },
      { prompt: "Sehrgar shahzodani qushga aylantirdi.", words: ["turn into", "prince"], answers: ["The wizard turned the prince into a bird."] },
      { prompt: "Siz suvni muzga aylantira olasizmi?", words: ["turn into", "ice"], answers: ["Can you turn water into ice?"] },
      { prompt: "Xudo Argosni yulduzlar to'dasiga aylantirdi.", words: ["turn into", "group of stars"], answers: ["The god turned Argos into a group of stars."] },
      { prompt: "Meni sigirga aylantirmang!", words: ["turn into"], answers: ["Don't turn me into a cow!"] },
      { prompt: "Ular eski uyni maktabga aylantirishdi.", words: ["turn into"], answers: ["They turned the old house into a school."] },
      { prompt: "Hera kimni tovusga aylantirdi?", words: ["turn into"], answers: ["Who did Hera turn into a peacock?"] },
      { prompt: "Nega ma'buda o'z xizmatkorini qushga aylantirdi?", words: ["goddess", "turn into", "servant"], answers: ["Why did the goddess turn her servant into a bird?"] },
      { prompt: "Jahli chiqqan ma'buda uni chiroyli, lekin g'amgin qushga aylantirdi (erkakni).", words: ["angry", "turn into"], answers: ["The angry goddess turned him into a beautiful but sad bird."] }
    ]
  },
  {
    items: [
      { prompt: "Kitobni stol ustiga qo'ying.", words: ["put on"], answers: ["Put the book on the table."] },
      { prompt: "Tovusning dumi juda chiroyli.", words: ["tail"], answers: ["The peacock's tail is very beautiful."] },
      { prompt: "Ma'buda uning ko'zlarini tovusning dumiga joylashtirdi (erkakning ko'zlari).", words: ["put on", "tail"], answers: ["The goddess put his eyes on the peacock's tail."] },
      { prompt: "U itning dumiga nima taqdi (ayol)?", words: ["put on", "tail"], answers: ["What did she put on the dog's tail?"] }
    ]
  },
  {
    instruction: "«had + V3» (oldinroq bo'lgan ish) va «cause trouble» ga e'tibor bering.",
    items: [
      { prompt: "Bu juda ko'p muammo keltirdi.", words: ["cause", "trouble"], answers: ["This caused a lot of trouble."] },
      { prompt: "Sizga muammo tug'dirishni xohlamayman.", words: ["cause", "trouble"], answers: ["I don't want to cause you trouble."] },
      { prompt: "Kim muammo keltirib chiqardi?", words: ["cause", "trouble"], answers: ["Who caused the trouble?"] },
      { prompt: "U qancha muammo keltirib chiqarganini bilmaydi (erkak).", words: ["how much", "cause"], answers: ["He doesn't know how much trouble he has caused."] },
      { prompt: "Men unga muammo tug'dirganimni tushundim (ayol).", words: ["cause", "trouble"], answers: ["I understood that I had caused her trouble."] },
      { prompt: "Biz uyga kelganimizda, it allaqachon muammo keltirib chiqargan edi.", words: ["cause", "trouble", "already"], answers: ["When we came home, the dog had already caused trouble."] },
      { prompt: "U menga qanchalik ko'p muammo keltirganini ko'rdimi (ayol)?", words: ["how much", "cause", "trouble"], answers: ["Did she see how much trouble she had caused me?"] },
      { prompt: "Bolalar onasiga qanchalik muammo tug'dirishganini tushunishmadi.", words: ["how much", "cause", "trouble"], answers: ["The children did not understand how much trouble they had caused their mother."] },
      { prompt: "Men gapirmagunimcha, u nima qilganini bilmas edi (erkak).", words: ["know", "until", "do"], answers: ["He did not know what he had done until I spoke."] },
      { prompt: "Argos juda xafa edi, va Zevs unga qanchalik katta muammo keltirib chiqarganini ko'rdi.", words: ["how much", "cause", "trouble"], answers: ["Argos was very sad, and Zeus saw how much trouble he had caused him."] }
    ]
  },
  {
    items: [
      { prompt: "Shu yerda qoling.", words: ["remain"], answers: ["Remain here."] },
      { prompt: "Osmonda faqat yulduzlar qoldi.", words: ["remain", "sky"], answers: ["Only stars remained in the sky."] },
      { prompt: "U uyda qolishni xohladi (erkak).", words: ["want", "remain"], answers: ["He wanted to remain at home."] },
      { prompt: "Bu savol hali ham ochiq qolmoqda.", words: ["remain", "still"], answers: ["This question still remains open."] },
      { prompt: "Argos abadiy osmonda qoladimi?", words: ["remain", "forever"], answers: ["Will Argos remain in the sky forever?"] },
      { prompt: "Qadimgi binolar hozirgacha saqlanib qolgan.", words: ["ancient", "remain"], answers: ["The ancient buildings have remained until now."] },
      { prompt: "U yana bir reja tuzib, Argosni yulduzlarga aylantirdi, chunki u Argosning abadiy osmonda qolishini xohlagan edi (erkak).", words: ["make", "turn into", "remain"], answers: ["He made another plan and turned Argos into stars because he wanted Argos to remain in the sky forever."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tasvir juda chiroyli.", words: ["image"], answers: ["This image is very beautiful."] },
      { prompt: "Qushlar uy tepasida uchyapti.", words: ["above"], answers: ["The birds are flying above the house."] },
      { prompt: "Men sizni abadiy eslayman.", words: ["forever"], answers: ["I will remember you forever."] },
      { prompt: "Hatto bugungi kunda ham odamlar bu hikoyani aytishadi.", words: ["even today"], answers: ["Even today, people tell this story."] },
      { prompt: "Uning tasviri eshik tepasida turibdi (ayol).", words: ["image", "above"], answers: ["Her image is above the door."] },
      { prompt: "Hatto bugun ham uning tasviri xotiramda abadiy qolgan (erkak).", words: ["even today", "image", "forever"], answers: ["Even today, his image remains in my memory forever."] }
    ]
  },
  {
    items: [
      { prompt: "Bu men tug'ilgan shahar.", words: ["where", "be born"], answers: ["This is the city where I was born."] },
      { prompt: "Dars soat to'qqizda boshlandi.", words: ["begin"], answers: ["The lesson began at nine."] },
      { prompt: "Bu uning muammolari boshlangan joy (erkak).", words: ["site", "where", "begin"], answers: ["This is the site where his problems began."] },
      { prompt: "Biz hikoya boshlangan joyni ko'rdik.", words: ["site", "where", "begin"], answers: ["We saw the site where the story began."] },
      { prompt: "Hamma narsa boshlangan joy qayerda?", words: ["site", "where", "begin"], answers: ["Where is the site where everything began?"] },
      { prompt: "U ishlay boshlagan bino endi yo'q (ayol).", words: ["where", "begin"], answers: ["The building where she began to work is not there now."] },
      { prompt: "Argos sigirni qo'riqlagan joy tepasida yulduzlar ko'rinadi.", words: ["above", "site", "where"], answers: ["Stars can be seen above the site where Argos guarded the cow."] },
      { prompt: "Hatto bugungi kunda ham uning tasviri barcha muammolari boshlangan joy tepasida saqlanib qolgan (erkak).", words: ["even today", "image", "remain"], answers: ["Even today, his image remains above the site where all his problems began."] }
    ]
  },
  {
    items: [
      { prompt: "Biz hali ham yulduzlarni ko'ra olamiz.", words: ["can", "still"], answers: ["We can still see the stars."] },
      { prompt: "Tungi osmon juda chiroyli.", words: ["night sky"], answers: ["The night sky is very beautiful."] },
      { prompt: "Siz uni hali ham eslay olasizmi (erkak)?", words: ["can", "still", "remember"], answers: ["Can you still remember him?"] },
      { prompt: "Biz uni hali ham tungi osmonda ko'ra olamiz (erkak).", words: ["still", "night sky"], answers: ["We can still see him in the night sky."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}