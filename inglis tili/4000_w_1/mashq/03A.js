const mashq = [
  {
    items: [
      { prompt: "Bu hisobot.", words: ["report"], answers: ["This is a report."] },
      { prompt: "Kecha men hisobot yozdim.", words: ["report"], answers: ["I wrote a report yesterday."] },
      { prompt: "Ertaga biz bu hisobotni o'qiymiz.", words: ["report"], answers: ["We will read this report tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizning haqingizda o'ylayman.", answers: ["I think about you."] },
      { prompt: "Kitoblar orasida mening daftarim bor.", words: ["among"], answers: ["My notebook is among the books."] },
      { prompt: "Kecha biz dugonamning rejasi haqida o'yladik.", answers: ["We thought about my friend's plan yesterday."] },
      { prompt: "Qiz do'konda gullar orasida o'tirdi.", words: ["among"], answers: ["The girl sat among the flowers in the shop."] },
      { prompt: "Siz o'tgan yozdagi sayohat haqida o'yladingizmi?", answers: ["Did you think about last summer's trip?"] },
      { prompt: "Karim kafeda do'stlari orasida o'tirib, yangi biznes rejasi haqida o'yladi.", words: ["among"], answers: ["Karim sat among his friends at the café and thought about his new business plan."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening guruhim.", words: ["group"], answers: ["This is my group."] },
      { prompt: "U (ayol) bizning guruhimizda.", words: ["group"], answers: ["She is in our group."] },
      { prompt: "Bu guruh loyihasi.", words: ["group project"], answers: ["This is a group project."] },
      { prompt: "Kecha Sardor va Aziza (ayol) mening guruhimda edi.", words: ["group"], answers: ["Sardor and Aziza were in my group yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Hisobotni topshiring.", words: ["turn in", "report"], answers: ["Turn in the report."] },
      { prompt: "Men uy vazifasini topshiraman.", words: ["turn in"], answers: ["I turn in my homework."] },
      { prompt: "Kecha biz loyihani topshirdik.", words: ["project"], answers: ["We turned in the project yesterday."] },
      { prompt: "Siz hisobotni ertaga topshirasizmi?", words: ["report"], answers: ["Will you turn in the report tomorrow?"] },
      { prompt: "Agar siz uni tez orada topshirmasangiz, o'qituvchi g'azablanadi.", words: ["turn", "soon"], answers: ["If you don't turn it in soon, the teacher will be angry."] }
    ]
  },
  {
    items: [
      { prompt: "Men ishlashim kerak edi.", answers: ["I had to work."] },
      { prompt: "Kecha ular erta turishlari kerak edi.", answers: ["They had to get up early yesterday."] },
      { prompt: "U (ayol) o'tgan hafta maktabga borishi kerak edi.", answers: ["She had to go to school last week."] },
      { prompt: "Nega siz kecha ketishingiz kerak edi?", answers: ["Why did you have to leave yesterday?"] },
      { prompt: "Men dars qilishim kerak edi, shuning uchun kinoga bormadim.", answers: ["I had to study, so I didn't go to the cinema."] },
      { prompt: "Kecha ular tez orada ketishlari kerak edi, ammo kechikishdi.", words: ["soon"], answers: ["They had to leave soon yesterday, but they were late."] }
    ]
  },
  {
    items: [
      { prompt: "Men hali boshlamagan edim.", words: ["started"], answers: ["I hadn't started."] },
      { prompt: "U (erkak) hatto boshlamagan edi.", words: ["even"], answers: ["He hadn't even started."] },
      { prompt: "Biz hatto ovqat yemagan edik.", words: ["even"], answers: ["We hadn't even eaten."] },
      { prompt: "Dars boshlanganida, o'qituvchi hatto yetib kelmagan edi.", words: ["even"], answers: ["When the lesson started, the teacher hadn't even arrived."] },
      { prompt: "Kecha soat beshda ular hatto uyga qaytmagan edi.", words: ["even"], answers: ["They hadn't even come home at five o'clock yesterday."] },
      { prompt: "Soat o'nda dugonam hatto o'z qismini boshlamagan edi.", words: ["part", "even"], answers: ["At ten o'clock my friend hadn't even started her part."] },
      { prompt: "Hisobotni topshirish vaqti kelganda, men hatto uni yozmagan edim.", words: ["report", "even"], answers: ["When it was time to turn in the report, I hadn't even written it."] },
      { prompt: "Bolalar uyga kelganida, onasi hatto kechki ovqatni tayyorlamagan edi.", words: ["even"], answers: ["When the children came home, their mother hadn't even made dinner."] },
      { prompt: "Biz yetib kelganimizda, ular hatto loyihani boshlamagan edi, shuning uchun biz yordam berdik.", words: ["project", "even"], answers: ["When we arrived, they hadn't even started the project, so we helped them."] },
      { prompt: "O'qituvchi savol berganida, men hatto kitobni ochmagan edim, ammo dugonam allaqachon hammasini o'qigan edi.", words: ["even"], answers: ["When the teacher asked a question, I hadn't even opened the book, but my friend had already read everything."] },
      { prompt: "Ular uni tez orada topshirishlari kerak edi, ammo Sardor hatto o'z maqolasini ham boshlamagan edi.", words: ["soon", "even"], answers: ["They had to turn it in soon, but Sardor hadn't even started his article."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening qismim.", words: ["part"], answers: ["This is my part."] },
      { prompt: "Siz o'z qismingizni qildingizmi?", words: ["part"], answers: ["Did you do your part?"] },
      { prompt: "Kecha men loyihamning katta qismini yozdim.", words: ["part", "project"], answers: ["I wrote a big part of my project yesterday."] },
      { prompt: "Ertaga dugonam o'z qismini topshiradi.", words: ["part"], answers: ["My friend will turn in her part tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men qattiq ishlayman.", words: ["work hard"], answers: ["I work hard."] },
      { prompt: "Ular har kuni qattiq ishlaydi.", words: ["work hard"], answers: ["They work hard every day."] },
      { prompt: "Kecha biz qattiq ishladik.", words: ["worked hard"], answers: ["We worked hard yesterday."] },
      { prompt: "Ular qattiq mehnat qilgan edi.", words: ["worked hard"], answers: ["They had worked hard."] },
      { prompt: "Men qattiq ishlagan edim.", words: ["worked hard"], answers: ["I had worked hard."] },
      { prompt: "Dilnoza (ayol) imtihondan oldin qattiq ishlagan edi.", words: ["worked hard"], answers: ["Dilnoza had worked hard before the exam."] },
      { prompt: "Biz yetib kelganimizda, ular allaqachon qattiq ishlagan edilar.", words: ["worked hard"], answers: ["When we arrived, they had already worked hard."] },
      { prompt: "Bolalar qattiq ishlagan edi, shuning uchun o'qituvchi ulardan xursand edi.", words: ["worked hard"], answers: ["The children had worked hard, so the teacher was happy with them."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) juda aqlli.", words: ["smart"], answers: ["He is very smart."] },
      { prompt: "Siz ham aqllisiz.", words: ["smart", "also"], answers: ["You are also smart."] },
      { prompt: "Ular aqlli ham, mehribon ham edilar.", words: ["smart", "also"], answers: ["They were smart and also kind."] },
      { prompt: "Ertaga ular ham aqlli loyiha tayyorlashadi.", words: ["smart", "also"], answers: ["They will also prepare a smart project tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketishni xohlayman.", words: ["want"], answers: ["I want to go."] },
      { prompt: "Men sizning kelishingizni xohlayman.", words: ["want"], answers: ["I want you to come."] },
      { prompt: "U (ayol) bizning qolishimizni xohlaydi.", words: ["want"], answers: ["She wants us to stay."] },
      { prompt: "Men ularning kechikishlarini xohlamayman.", words: ["want"], answers: ["I don't want them to be late."] },
      { prompt: "O'qituvchi bizning har kuni o'qishimizni xohlaydi.", words: ["want"], answers: ["The teacher wants us to read every day."] },
      { prompt: "Kecha dadam mening uyda qolishimni xohlamadi.", words: ["want"], answers: ["My dad didn't want me to stay at home yesterday."] },
      { prompt: "Siz meni nima qilishimni xohlaysiz?", words: ["want"], answers: ["What do you want me to do?"] },
      { prompt: "Ertaga men sizning bu hisobotni tugatishingizni xohlamayman.", words: ["want", "report"], answers: ["I don't want you to finish this report tomorrow."] },
      { prompt: "Dugonam mening yomon baho olishimni xohlamadi.", words: ["want", "grade"], answers: ["My friend didn't want me to get a bad grade."] },
      { prompt: "Opam bolalarning kechasi bu loyiha ustida qattiq ishlashini xohlamadi.", words: ["want", "work hard", "project"], answers: ["My sister didn't want the children to work hard on this project at night."] },
      { prompt: "Ular ham juda mehribon edilar, Sardor esa ularning yomon natija olishini xohlamasdi.", words: ["also", "want"], answers: ["They were also very kind, and Sardor didn't want them to get a bad result."] }
    ]
  },
  {
    items: [
      { prompt: "Men yomon baho oldim.", words: ["bad grade"], answers: ["I got a bad grade."] },
      { prompt: "U (erkak) fizikadan yomon baho oldi.", words: ["bad grade"], answers: ["He got a bad grade in physics."] },
      { prompt: "Agar siz o'qimasangiz, yomon baho olasiz.", words: ["bad grade"], answers: ["If you don't study, you will get a bad grade."] },
      { prompt: "Men yaxshi baho olmoqchiman, yomon baho emas.", words: ["grade"], answers: ["I want to get a good grade, not a bad grade."] },
      { prompt: "Kecha Aziza (ayol) hisobot uchun yomon baho olmadi, chunki u qattiq ishlagan edi.", words: ["report", "bad grade"], answers: ["Aziza didn't get a bad grade for the report yesterday because she had worked hard."] }
    ]
  },
  {
    items: [
      { prompt: "Hisobotni bajaring.", words: ["report"], answers: ["Do the report."] },
      { prompt: "Kim hisobotni tayyorladi?", words: ["report"], answers: ["Who did the report?"] },
      { prompt: "Ertaga men hisobotni tayyorlayman, siz esa xaritani chizasiz.", words: ["report", "draw"], answers: ["Tomorrow I will do the report, and you will draw the map."] }
    ]
  },
  {
    items: [
      { prompt: "Menda juda ko'p kitob bor.", answers: ["I have a lot of books."] },
      { prompt: "Kecha biz juda ko'p gaplar yozdik.", words: ["sentences"], answers: ["We wrote a lot of sentences yesterday."] },
      { prompt: "Ertaga o'qituvchi sizga juda ko'p yaxshi gaplar o'qib beradi.", words: ["sentences"], answers: ["Tomorrow the teacher will read you a lot of good sentences."] },
      { prompt: "Bu hisobotda juda ko'p xato gap bor, lekin juda ko'p yaxshi gap ham bor.", words: ["sentences", "report"], answers: ["There are a lot of wrong sentences in this report, but also a lot of very good sentences."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sifat.", words: ["adjective"], answers: ["This is an adjective."] },
      { prompt: "Men uyni tasvirlayman.", words: ["describe"], answers: ["I describe the house."] },
      { prompt: "Kecha u (erkak) o'z do'stini tasvirladi.", words: ["describe"], answers: ["He described his friend yesterday."] },
      { prompt: "Siz bu narsani qanday sifatlar bilan tasvirlaysiz?", words: ["adjectives", "describe"], answers: ["What adjectives do you use to describe this thing?"] },
      { prompt: "Dilnoza (ayol) o'z sayohatini ajoyib sifatlar bilan tasvirladi.", words: ["adjectives", "describe"], answers: ["Dilnoza described her trip with great adjectives."] }
    ]
  },
  {
    items: [
      { prompt: "Siz chizasizmi?", words: ["draw"], answers: ["Do you draw?"] },
      { prompt: "Bu xarita.", words: ["map"], answers: ["This is a map."] },
      { prompt: "Kecha men yulduzlar rasmini chizdim.", words: ["stars"], answers: ["I drew a picture of the stars yesterday."] },
      { prompt: "Ertaga biz shahar xaritasini chizamiz.", words: ["draw", "map"], answers: ["Tomorrow we will draw a map of the city."] },
      { prompt: "Kecha tunda ular yulduzlarning chiroyli xaritasini chizishdi.", words: ["map", "stars", "nice"], answers: ["They drew a nice map of the stars last night."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketishim kerak.", words: ["need"], answers: ["I need to go."] },
      { prompt: "U (ayol) dam olishi kerak.", words: ["need"], answers: ["She needs to rest."] },
      { prompt: "Biz ertaga erta turishimiz kerak.", words: ["need"], answers: ["We need to get up early tomorrow."] },
      { prompt: "Kecha men kitob olishim kerak edi.", words: ["need"], answers: ["I needed to take a book yesterday."] },
      { prompt: "Sizga hozir nima qilish kerak?", words: ["need"], answers: ["What do you need to do now?"] },
      { prompt: "Endi Dilnoza (ayol) maktab ko'rgazmasidagi o'z qismini qilishi kerak edi.", words: ["need", "part"], answers: ["Now Dilnoza needed to do her part of the school exhibition."] }
    ]
  },
  {
    items: [
      { prompt: "Menimcha, bu yaxshi.", words: ["suppose"], answers: ["I suppose this is good."] },
      { prompt: "Menimcha, ular uyda.", words: ["suppose"], answers: ["I suppose they are at home."] },
      { prompt: "Menimcha, men ertaga hisobotni boshlashim kerak.", words: ["suppose", "start"], answers: ["I suppose I need to start the report tomorrow."] },
      { prompt: "Menimcha, o'qituvchi bizning loyihamizni yoqtirmadi.", words: ["suppose", "project"], answers: ["I suppose the teacher didn't like our project."] }
    ]
  },
  {
    items: [
      { prompt: "Men model yasayman.", words: ["model"], answers: ["I make a model."] },
      { prompt: "Bu sayyora.", words: ["planet"], answers: ["This is a planet."] },
      { prompt: "Kecha biz uyning modelini yasadik.", words: ["model"], answers: ["We made a model of the house yesterday."] },
      { prompt: "Ertaga siz sayyoraning modelini yasaysiz.", words: ["model", "planet"], answers: ["Tomorrow you will make a model of a planet."] },
      { prompt: "Dilnoza (ayol) Venera sayyorasining modelini yasadi.", words: ["model", "planet"], answers: ["Dilnoza made a model of the planet Venus."] },
      { prompt: "Biz kosmos stansiyasining modelini yasamoqchi edik, lekin kichik sayyoraning modelini yasadik.", words: ["model", "planet"], answers: ["We wanted to make a model of a space station, but we made a model of a small planet."] }
    ]
  },
  {
    items: [
      { prompt: "Bu juda qiyin.", words: ["really hard"], answers: ["This is really hard."] },
      { prompt: "Kecha imtihon juda qiyin edi.", words: ["really hard"], answers: ["The exam was really hard yesterday."] },
      { prompt: "Agar bu juda qiyin bo'lsa, men sizga yordam beraman.", words: ["really hard"], answers: ["If it is really hard, I will help you."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qishga harakat qilaman.", answers: ["I try to read."] },
      { prompt: "Bir nechta kitob bor.", words: ["several"], answers: ["There are several books."] },
      { prompt: "Bu diagrammalar.", words: ["charts"], answers: ["These are charts."] },
      { prompt: "Men bu diagrammani tushuna olmayman.", words: ["comprehend", "chart"], answers: ["I can't comprehend this chart."] },
      { prompt: "Kecha biz bir nechta diagrammaga qarashga harakat qildik.", words: ["several", "charts"], answers: ["We tried to look at several charts yesterday."] },
      { prompt: "Ular bu diagrammalarning hech birini tushunmadi.", words: ["comprehend", "charts"], answers: ["They didn't comprehend any of these charts."] },
      { prompt: "Men bir nechta xatni o'qishga harakat qildim, ammo ularning hech birini tushuna olmadim.", words: ["several", "comprehend"], answers: ["I tried to read several letters, but I couldn't comprehend any of them."] },
      { prompt: "Sardor bir nechta maqolani o'qishga harakat qildi, ammo diagrammalarning hech birini tushuna olmadi.", words: ["several", "comprehend", "charts"], answers: ["Sardor tried to read several articles, but he couldn't comprehend any of the charts."] }
    ]
  },
  {
    items: [
      { prompt: "Men imtihondan yiqilaman.", words: ["fail"], answers: ["I am going to fail the exam."] },
      { prompt: "Sizning sababingizdan biz kech qoldik.", words: ["because of"], answers: ["We were late because of you."] },
      { prompt: "Yomg'ir sababli biz uyda qolamiz.", words: ["because of"], answers: ["We will stay at home because of the rain."] },
      { prompt: "Biz muvaffaqiyatsizlikka uchraymiz.", words: ["fail"], answers: ["We are going to fail."] },
      { prompt: "U (ayol) kasallik sababli ishga kelmadi.", words: ["because of"], answers: ["She didn't come to work because of the illness."] },
      { prompt: "Ular sizning xatoingiz sababli bu loyihada muvaffaqiyatsizlikka uchraydi.", words: ["fail", "because of", "project"], answers: ["They are going to fail in this project because of your mistake."] },
      { prompt: "Bu hisobot sababli o'qituvchi bizdan xursand bo'ladi.", words: ["because of", "report"], answers: ["The teacher is going to be pleased with us because of this report."] },
      { prompt: "Karim ob-havo sababli ertaga o'yinda muvaffaqiyatsizlikka uchrashimizni aytdi.", words: ["fail", "because of"], answers: ["Karim said that we are going to fail in the game tomorrow because of the weather."] }
    ]
  },
  {
    items: [
      { prompt: "Kitobni pastga qo'ying.", words: ["put"], answers: ["Put the book down."] },
      { prompt: "U (ayol) sumkasini stol ustiga qo'ydi.", words: ["put", "table"], answers: ["She put her bag down on the table."] },
      { prompt: "Kecha men telefonimni polga qo'ydim.", words: ["put"], answers: ["I put my phone down on the floor yesterday."] },
      { prompt: "Ertaga bola boshini yostiqqa qo'yadi va uxlaydi.", words: ["head", "put"], answers: ["Tomorrow the boy will put his head down on the pillow and sleep."] }
    ]
  },
  {
    items: [
      { prompt: "Qaniydi, men uchsam.", words: ["wish"], answers: ["I wish I could fly."] },
      { prompt: "Qaniydi, men sizga yordam bera olsam.", words: ["wish"], answers: ["I wish I could help you."] },
      { prompt: "Qaniydi, men bugun dam ola olsam.", words: ["wish"], answers: ["I wish I could rest today."] },
      { prompt: "Qaniydi, men Oyni ko'ra olsam.", words: ["moon"], answers: ["I wish I could see the moon."] },
      { prompt: "Qaniydi, men bu diagrammalarni tushuna olsam.", words: ["comprehend", "charts"], answers: ["I wish I could comprehend these charts."] },
      { prompt: "Qaniydi, men yulduzlarning xaritasini chiza olsam.", words: ["draw", "map", "stars"], answers: ["I wish I could draw a map of the stars."] },
      { prompt: "Qaniydi, men sayyoraning modelini yasay olsam.", words: ["model", "planet"], answers: ["I wish I could make a model of a planet."] },
      { prompt: "Qaniydi, men bugun do'stlarim bilan o'ynay olsam, lekin men ishlashim kerak.", words: ["wish"], answers: ["I wish I could play with my friends today, but I have to work."] },
      { prompt: "Qaniydi, men kosmosga uchib, koinotni ko'ra olsam.", words: ["universe"], answers: ["I wish I could fly into space and see the universe."] },
      { prompt: "Qaniydi, men bu kitobni o'qish o'rniga sayyorani ko'ra olsam.", words: ["instead of", "planet"], answers: ["I wish I could see a planet instead of reading this book."] },
      { prompt: "Qaniydi, men bu hayvon haqida maqola yozishga to'g'ri kelmasdan, uni ko'ra olsam.", words: ["instead of", "having to"], answers: ["I wish I could see this animal instead of having to write an article about it."] }
    ]
  },
  {
    items: [
      { prompt: "Men kofe o'rniga choy ichaman.", words: ["instead of"], answers: ["I drink tea instead of coffee."] },
      { prompt: "Kecha biz uyda qolish o'rniga parkka bordik.", words: ["instead of"], answers: ["We went to the park instead of staying at home yesterday."] },
      { prompt: "Siz ishlash o'rniga dam olyapsiz.", words: ["instead of"], answers: ["You are resting instead of working."] },
      { prompt: "Men kitob o'rniga daftar oldim.", words: ["instead of"], answers: ["I took a notebook instead of a book."] },
      { prompt: "Ertaga u (erkak) uyga borish o'rniga kutubxonada qoladi.", words: ["instead of"], answers: ["Tomorrow he will stay at the library instead of going home."] },
      { prompt: "Men kechasi ishlashga to'g'ri kelish o'rniga, uxlashni xohlayman.", words: ["instead of", "having to"], answers: ["I want to sleep instead of having to work at night."] },
      { prompt: "Opam sayyorani ko'rish o'rniga u haqida o'qishga to'g'ri kelganidan xafa edi.", words: ["having to", "instead of"], answers: ["My sister was upset about having to read about the planet instead of seeing it."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yorqin nur.", words: ["bright light"], answers: ["This is a bright light."] },
      { prompt: "To'satdan xonada yorqin nur paydo bo'ldi.", words: ["suddenly", "bright light"], answers: ["Suddenly there was a bright light in the room."] },
      { prompt: "To'satdan stol ustida katta xarita paydo bo'ldi.", words: ["suddenly", "map"], answers: ["Suddenly there was a big map on the table."] },
      { prompt: "Kecha tunda to'satdan osmonda yorqin nur paydo bo'ldi.", words: ["suddenly", "bright light"], answers: ["Suddenly last night there was a bright light in the sky."] },
      { prompt: "To'satdan eshik ortida g'alati ovoz paydo bo'ldi, keyin esa yorqin nur paydo bo'ldi.", words: ["suddenly", "bright light"], answers: ["Suddenly there was a strange noise behind the door, and then there was a bright light."] }
    ]
  },
  {
    items: [
      { prompt: "Men stuldan tortib olindim.", words: ["pulled", "chair"], answers: ["I was pulled from my chair."] },
      { prompt: "U (ayol) xonadan tortib olindi.", words: ["pulled"], answers: ["She was pulled from the room."] },
      { prompt: "Mashina loydan tortib olindi.", words: ["pulled"], answers: ["The car was pulled from the mud."] },
      { prompt: "Bola derazadan to'g'ridan-to'g'ri bog'ga tushdi.", words: ["through", "right into"], answers: ["The boy fell through the window right into the garden."] },
      { prompt: "Sovg'a tom orqali to'g'ridan-to'g'ri uyga tushdi.", words: ["roof", "right into"], answers: ["The gift fell through the roof right into the house."] },
      { prompt: "Ertaga siz stulingizdan tortib olinasiz va to'g'ridan-to'g'ri kemaga tushasiz.", words: ["pulled", "chair"], answers: ["Tomorrow you will be pulled from your chair and fall right into a ship."] },
      { prompt: "Qiz karavotidan tortib olindi va to'g'ridan-to'g'ri g'alati xonaga tushdi.", words: ["pulled", "strange", "right into"], answers: ["The girl was pulled from her bed and right into a strange room."] },
      { prompt: "Karim divanidan tortib olinib, devor orqali va to'g'ridan-to'g'ri g'alati bog'ga tushib qoldi.", words: ["pulled", "through", "right into"], answers: ["Karim was pulled from his sofa, through the wall, and right into a strange garden."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bolakay.", words: ["kid"], answers: ["This is a kid."] },
      { prompt: "Bu o'zga sayyoralik.", words: ["alien"], answers: ["This is an alien."] },
      { prompt: "Kecha bolakay o'zga sayyoralikni ko'rdi.", words: ["kid", "alien"], answers: ["The kid saw an alien yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Yordam so'rang.", words: ["ask for help"], answers: ["Ask for help."] },
      { prompt: "Men yordam so'rayman.", words: ["ask for help"], answers: ["I ask for help."] },
      { prompt: "Siz kecha yordam so'radingizmi?", words: ["ask for help"], answers: ["Did you ask for help yesterday?"] },
      { prompt: "Agar siz xavotirlansangiz, o'qituvchidan yordam so'rang.", words: ["nervous"], answers: ["If you feel nervous, ask the teacher for help."] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) mehribon.", words: ["friendly"], answers: ["She is friendly."] },
      { prompt: "Bu mehribon it.", words: ["friendly"], answers: ["This is a friendly dog."] },
      { prompt: "Kecha men dugonamga sayohatim haqida hammasini aytib berdim.", words: ["all about"], answers: ["I told my friend all about my trip yesterday."] },
      { prompt: "Ertaga u (erkak) bizga yangi maktabi haqida hammasini aytib beradi.", words: ["all about"], answers: ["Tomorrow he will tell us all about his new school."] },
      { prompt: "Dilnoza (ayol) mehribon qo'shnisiga o'z loyihasi haqida hammasini aytib berdi.", words: ["friendly", "all about", "project"], answers: ["Dilnoza told her friendly neighbor all about her project."] }
    ]
  },
  {
    items: [
      { prompt: "Men rozi bo'laman.", words: ["agree"], answers: ["I agree."] },
      { prompt: "U (erkak) yordam berishga rozi bo'ldi.", words: ["agree"], answers: ["He agreed to help."] },
      { prompt: "Bu muammo.", words: ["problem"], answers: ["This is a problem."] },
      { prompt: "Ertaga men bu muammoni hal qilaman.", words: ["solve", "problem"], answers: ["I will solve this problem tomorrow."] },
      { prompt: "Kecha ular muammoni hal qilishga rozi bo'lishdi.", words: ["agree", "solve", "problem"], answers: ["They agreed to solve the problem yesterday."] },
      { prompt: "Dugonam mening muammoimni hal qilishga yordam berishga rozi bo'ldi.", words: ["agree", "solve", "problem"], answers: ["My friend agreed to help me solve my problem."] },
      { prompt: "O'qituvchi bizning guruhimizga bu qiyin muammoni hal qilishda yordam berishga rozi bo'lmadi.", words: ["agree", "solve", "group"], answers: ["The teacher didn't agree to help our group solve this hard problem."] }
    ]
  },
  {
    items: [
      { prompt: "Avvalo, biz ovqat yeymiz, keyin ishlaymiz.", words: ["first"], answers: ["First, we will eat, and then we will work."] },
      { prompt: "Biz kosmos bo'ylab uchamiz.", words: ["fly through space"], answers: ["We will fly through space."] },
      { prompt: "Koinotni ko'rish uchun biz teleskopdan foydalanamiz.", words: ["universe", "view"], answers: ["We use a telescope to view the universe."] },
      { prompt: "Ertaga ular Yerni ko'rish uchun kosmos bo'ylab uchishadi.", words: ["fly through space", "view"], answers: ["Tomorrow they will fly through space to view the Earth."] },
      { prompt: "Avvalo, biz kosmos bo'ylab uchamiz, keyin esa uyga qaytamiz.", words: ["first", "fly through space"], answers: ["First, we will fly through space, and then we will go back home."] },
      { prompt: "Kecha astronavt koinotni ko'rish uchun kosmos bo'ylab uchdi.", words: ["universe", "view"], answers: ["Yesterday the astronaut flew through space to view the universe."] },
      { prompt: "Avvalo, siz bu kitobni o'qing, keyin koinotni ko'rish uchun sayohatga chiqamiz.", words: ["first", "universe", "view"], answers: ["First, read this book, and then we will go on a trip to view the universe."] }
    ]
  },
  {
    items: [
      { prompt: "Menga yordam bering.", words: ["help"], answers: ["Help me."] },
      { prompt: "U (ayol) menga uyga borishda yordam berdi.", words: ["help"], answers: ["She helped me go home."] },
      { prompt: "Kecha men dugonamga uy vazifasini qilishda yordam berdim.", words: ["help"], answers: ["I helped my friend do homework yesterday."] },
      { prompt: "Ertaga opam menga xarita chizishga yordam beradi.", words: ["help", "draw"], answers: ["Tomorrow my sister will help me draw a map."] },
      { prompt: "Siz menga model yasashga yordam bera olasizmi?", words: ["help", "model"], answers: ["Can you help me make a model?"] },
      { prompt: "Dilnoza (ayol) kecha bolalarga sayyoraning modelini yasashga yordam berdi.", words: ["help", "model", "planet"], answers: ["Dilnoza helped the children make a model of a planet yesterday."] },
      { prompt: "Qaytish yo'lida u (ayol) Sardorga Yupiter sayyorasining modelini yasashga yordam berdi.", words: ["on the way back", "model", "planet"], answers: ["On the way back, she helped Sardor make a model of the planet Jupiter."] }
    ]
  },
  {
    items: [
      { prompt: "Tez orada men kelaman.", words: ["soon"], answers: ["Soon I will come."] },
      { prompt: "Ko'p o'tmay biz uyda bo'lamiz.", words: ["soon"], answers: ["Soon we will be at home."] },
      { prompt: "Samolyot bulutlar orasidan o'tdi.", words: ["clouds"], answers: ["The plane went through the clouds."] },
      { prompt: "Kecha biz o'rmon orqali o'tdik.", words: ["through"], answers: ["We went through the forest yesterday."] },
      { prompt: "Ko'p o'tmay, ular qalin bulutlar orasidan o'tayotgan edilar.", words: ["soon", "clouds"], answers: ["Soon they were going through thick clouds."] }
    ]
  },
  {
    items: [
      { prompt: "Bu Oy.", words: ["moon"], answers: ["This is the moon."] },
      { prompt: "Poyezd bizning uyimiz yonidan o'tdi.", words: ["pass"], answers: ["The train passed our house."] },
      { prompt: "Kecha kema Oy yonidan o'tdi.", words: ["pass", "moon"], answers: ["The ship passed the moon yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Ertaga biz Marsni tomosha qilamiz.", words: ["view", "Mars"], answers: ["We will view Mars tomorrow."] },
      { prompt: "Men hayajonlandim.", words: ["excited"], answers: ["I was excited."] },
      { prompt: "Bolalar juda hayajonlangan edi, chunki ular Marsni ko'rdilar.", words: ["excited", "Mars"], answers: ["The children were very excited because they viewed Mars."] },
      { prompt: "Agar siz Marsni tomosha qilsangiz, hayajonlanasiz.", words: ["view", "excited", "Mars"], answers: ["If you view Mars, you will be excited."] }
    ]
  },
  {
    items: [
      { prompt: "Biz yaxshi natijaga ega bo'lardik.", words: ["would have"], answers: ["We would have a good result."] },
      { prompt: "U (ayol) yangi kitobga ega bo'lardi.", words: ["would have"], answers: ["She would have a new book."] },
      { prompt: "Agar menda pul bo'lsa, men katta uyga ega bo'lardim.", words: ["would have"], answers: ["If I had money, I would have a big house."] },
      { prompt: "Bu eng yaxshi film.", words: ["best", "ever"], answers: ["This is the best film ever."] },
      { prompt: "Bu men ko'rgan eng yaxshi film.", words: ["best", "ever"], answers: ["This is the best film I have ever seen."] },
      { prompt: "Ular eng yaxshi loyihaga ega bo'lardi.", words: ["would have", "best", "ever"], answers: ["They would have the best project ever."] },
      { prompt: "Yomon natija o'rniga, mening guruhim eng yaxshi natijaga ega bo'lardi.", words: ["instead of", "would have", "best"], answers: ["Instead of a bad result, my group would have the best result ever."] },
      { prompt: "Agar siz qattiq ishlasangiz, sizning guruhingiz maktab tarixidagi eng yaxshi hisobotga ega bo'lardi.", words: ["would have", "best", "report"], answers: ["If you worked hard, your group would have the best report in the school's history."] }
    ]
  },
  {
    items: [
      { prompt: "Uxlash vaqti keldi.", words: ["time to"], answers: ["It's time to sleep."] },
      { prompt: "Ketish vaqti keldi.", words: ["time to"], answers: ["It's time to leave."] },
      { prompt: "Hisobotni topshirish vaqti keldi.", words: ["time to", "report"], answers: ["It's time to turn in the report."] },
      { prompt: "Kecha kechki ovqat yeyish vaqti keldi, lekin biz hali ishlayotgan edik.", words: ["time to"], answers: ["Yesterday it was time to eat dinner, but we were still working."] }
    ]
  },
  {
    items: [
      { prompt: "Qaytish yo'lida men non sotib oldim.", words: ["on the way back"], answers: ["On the way back, I bought bread."] },
      { prompt: "Kecha qaytish yo'lida yomg'ir yog'a boshladi.", words: ["on the way back"], answers: ["Yesterday on the way back it started to rain."] },
      { prompt: "Ertaga qaytish yo'lida men sizni kutubxonada kutaman.", words: ["on the way back"], answers: ["Tomorrow on the way back I will wait for you at the library."] }
    ]
  },
  {
    items: [
      { prompt: "Biz Yerdamiz.", words: ["Earth"], answers: ["We are on Earth."] },
      { prompt: "Ertaga biz Yerda bo'lamiz.", words: ["Earth"], answers: ["Tomorrow we will be on Earth."] },
      { prompt: "Yerda juda ko'p suv bor, Marsda esa suv yo'q.", words: ["Earth", "Mars"], answers: ["There is a lot of water on Earth, but there is no water on Mars."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ajoyib.", words: ["awesome"], answers: ["This is awesome."] },
      { prompt: "Mening yangi modelim ajoyib bo'ladi.", words: ["awesome", "model"], answers: ["My new model will be awesome."] },
      { prompt: "Kecha sayohat ajoyib edi.", words: ["awesome"], answers: ["The trip was awesome yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Men kitobimni olaman.", answers: ["I take my book."] },
      { prompt: "U (erkak) yangi do'sti bilan xayrlashdi.", words: ["goodbye", "new friend"], answers: ["He said goodbye to his new friend."] },
      { prompt: "Men dugonam bilan xayrlashmayman.", words: ["say goodbye"], answers: ["I don't say goodbye to my friend."] },
      { prompt: "Kecha men o'z sumkamni olib, o'qituvchi bilan xayrlashdim.", words: ["goodbye"], answers: ["Yesterday I took my bag and said goodbye to the teacher."] },
      { prompt: "Ertaga siz yangi do'stlaringiz bilan xayrlashasiz.", words: ["say goodbye", "new friends"], answers: ["Tomorrow you will say goodbye to your new friends."] },
      { prompt: "Keyin Dilnoza (ayol) o'z modelini olib, yangi do'sti bilan xayrlashdi, lekin u hali ham hayajonlangan edi.", words: ["model", "excited", "new friend"], answers: ["Then Dilnoza took her model and said goodbye to her new friend, but she was still excited."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
