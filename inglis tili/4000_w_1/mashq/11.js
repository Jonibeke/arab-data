const mashq = [
  {
    instruction: "«there was once» yoki «named» ishlating.",
    items: [
      { prompt: "Bir vaqtlar bir qirol bor edi.", words: ["once"], answers: ["There was once a king."] },
      { prompt: "Uning Genri ismli do'sti bor (erkakning).", words: ["named"], answers: ["He has a friend named Henry."] },
      { prompt: "Bir vaqtlar Rouz ismli chiroyli bir malika bor edi.", words: ["once", "princess", "named"], answers: ["There was once a beautiful princess named Rose."] },
      { prompt: "Bir vaqtlar o'rmonda g'alati bir maxluq bor edi.", words: ["once", "creature"], answers: ["There was once a strange creature in the forest."] },
      { prompt: "Luna ismli mushukni ko'rdingizmi?", words: ["named"], answers: ["Did you see a cat named Luna?"] },
      { prompt: "Bir vaqtlar bu qirollikda ikkita malika bor edi.", words: ["once", "kingdom"], answers: ["There were once two princesses in this kingdom."] }
    ]
  },
  {
    instruction: "«as ... as» yoki «not as ... as» tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "Men siz kabi balandman.", words: ["as ... as"], answers: ["I am as tall as you."] },
      { prompt: "U onasi kabi chiroyli (ayol).", words: ["as ... as"], answers: ["She is as beautiful as her mother."] },
      { prompt: "Bu sumka anavi sumkachalik og'ir emas.", words: ["not as", "heavy"], answers: ["This bag is not as heavy as that one."] },
      { prompt: "Siz akangiz kabi tez yugura olasizmi (erkak)?", words: ["as ... as"], answers: ["Can you run as fast as your brother?"] },
      { prompt: "Qizim men kabi yaxshi pishiradi.", words: ["as ... as"], answers: ["My daughter cooks as well as I do."] },
      { prompt: "O'rmon shaharchalik xavfsiz emas.", words: ["not as", "safe"], answers: ["The forest is not as safe as the city."] },
      { prompt: "Bugun kechagidek issiq emas.", words: ["not as", "hot"], answers: ["Today is not as hot as yesterday."] },
      { prompt: "Qirolicha qizi kabi baxtli emas edi.", words: ["not as", "queen"], answers: ["The queen was not as happy as her daughter."] },
      { prompt: "Bu hikoya siz o'ylaganchalik uzun emas.", words: ["not as", "long"], answers: ["This story is not as long as you think."] },
      { prompt: "Ammo uning otasi, qirol, o'g'li kabi jasur emas edi (erkakning otasi).", words: ["however", "not as", "brave"], answers: ["His father, the king, however, was not as brave as his son."] }
    ]
  },
  {
    items: [
      { prompt: "Ammo men rozi emasman.", words: ["however"], answers: ["However, I do not agree."] },
      { prompt: "Ob-havo sovuq edi. Biroq biz sayrga chiqdik.", words: ["however", "walk"], answers: ["The weather was cold. However, we went for a walk."] },
      { prompt: "Uning opasi, ammo, hech narsa demadi (ayolning opasi).", words: ["however"], answers: ["Her sister, however, said nothing."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'zimni yomon his qilyapman (xafaman).", words: ["feel bad"], answers: ["I feel bad."] },
      { prompt: "U kech qolgani uchun xafa bo'ldi (erkak).", words: ["feel bad"], answers: ["He felt bad that he was late."] },
      { prompt: "Sizga yordam bera olmaganimdan xafaman.", words: ["feel bad"], answers: ["I feel bad that I could not help you."] },
      { prompt: "Nega o'zingizni yomon his qilyapsiz?", words: ["feel bad"], answers: ["Why do you feel bad?"] },
      { prompt: "Qizi yig'laganida ona o'zini yomon his qildimi?", words: ["feel bad"], answers: ["Did the mother feel bad when her daughter cried?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu eng katta qirollik (maydoni bo'yicha).", words: ["the most", "kingdom"], answers: ["This is the largest kingdom."] },
      { prompt: "U sinfdagi eng chiroyli qiz.", words: ["the most beautiful"], answers: ["She is the most beautiful girl in the class."] },
      { prompt: "Bu kitobdagi eng qiziqarli hikoya.", words: ["the most", "interesting"], answers: ["This is the most interesting story in the book."] },
      { prompt: "Kim dunyodagi eng baxtli odam?", words: ["the most", "happy"], answers: ["Who is the happiest person in the world?"] },
      { prompt: "U qirollikdagi eng boy ayol edi.", words: ["the most", "rich"], answers: ["She was the richest woman in the kingdom."] },
      { prompt: "Siz hayotingizdagi eng muhim qarorni qabul qildingizmi?", words: ["the most", "decision"], answers: ["Have you made the most important decision in your life?"] },
      { prompt: "Men o'rmondagi eng xavfli hayvonni ko'rmadim.", words: ["the most", "dangerous"], answers: ["I did not see the most dangerous animal in the forest."] },
      { prompt: "Qirolicha endi eng chiroyli bo'lishni xohlardi, lekin qizi undan chiroyliroq edi.", words: ["the most beautiful", "more"], answers: ["The queen wanted to be the most beautiful, but her daughter was more beautiful than her."] }
    ]
  },
  {
    items: [
      { prompt: "Men endi bu yerda yashamayman.", words: ["anymore"], answers: ["I don't live here anymore."] },
      { prompt: "U endi yig'lamayapti (ayol).", words: ["anymore"], answers: ["She is not crying anymore."] },
      { prompt: "Siz endi raqobatlashmaysizmi?", words: ["anymore", "compete"], answers: ["Don't you compete anymore?"] },
      { prompt: "Biz bundan buyon u yerga bormaymiz.", words: ["anymore"], answers: ["We will not go there anymore."] },
      { prompt: "Qirol endi qirollikdagi eng kuchli odam emasligidan xafa bo'ldi.", words: ["feel bad", "the most", "anymore"], answers: ["The king felt bad that he was not the strongest man in the kingdom anymore."] }
    ]
  },
  {
    items: [
      { prompt: "Men charchadim.", words: ["tired"], answers: ["I am tired."] },
      { prompt: "U kutishdan charchadi (erkak).", words: ["be tired of"], answers: ["He is tired of waiting."] },
      { prompt: "Biz bu o'yindan charchadik.", words: ["be tired of"], answers: ["We are tired of this game."] },
      { prompt: "U opasi bilan raqobatlashadi (ayol).", words: ["compete with"], answers: ["She competes with her sister."] },
      { prompt: "Men siz bilan raqobatlashishni xohlamayman.", words: ["compete with"], answers: ["I don't want to compete with you."] },
      { prompt: "Siz har kuni ovqat pishirishdan charchamadingizmi?", words: ["be tired of"], answers: ["Aren't you tired of cooking every day?"] },
      { prompt: "Ular kim bilan raqobatlashyapti?", words: ["compete with"], answers: ["Who are they competing with?"] },
      { prompt: "U qizi bilan raqobatlashishdan charchagan edi (ayol).", words: ["be tired of", "compete with"], answers: ["She was tired of competing with her daughter."] },
      { prompt: "Akam hech qachon do'stlari bilan raqobatlashishdan charchamaydi.", words: ["be tired of", "compete with"], answers: ["My brother never gets tired of competing with his friends."] }
    ]
  },
  {
    items: [
      { prompt: "Tezroq qaror qabul qiling.", words: ["make a decision"], answers: ["Make a decision quickly."] },
      { prompt: "U og'ir qaror qabul qildi (ayol).", words: ["make a decision"], answers: ["She made a difficult decision."] },
      { prompt: "Biz hali qaror qabul qilmadik.", words: ["make a decision"], answers: ["We have not made a decision yet."] },
      { prompt: "Qirolicha nega bunday qaror qabul qildi?", words: ["make a decision"], answers: ["Why did the queen make such a decision?"] }
    ]
  },
  {
    items: [
      { prompt: "Men nonushta tayyorlayapman.", words: ["prepare"], answers: ["I am preparing breakfast."] },
      { prompt: "Sizga sovuq ichimlik kerakmi?", words: ["drink"], answers: ["Do you need a cold drink?"] },
      { prompt: "U mehmonlar uchun ichimlik tayyorladi (ayol).", words: ["prepare", "drink"], answers: ["She prepared a drink for the guests."] },
      { prompt: "Kim malika uchun bu ichimlikni tayyorladi?", words: ["prepare", "drink"], answers: ["Who prepared this drink for the princess?"] }
    ]
  },
  {
    items: [
      { prompt: "Men choy ichdim.", words: ["drink"], answers: ["I drank tea."] },
      { prompt: "Darsdan keyin uyga bordik.", words: ["after"], answers: ["We went home after the lesson."] },
      { prompt: "Bola uxlab qoldimi?", words: ["fall asleep"], answers: ["Did the child fall asleep?"] },
      { prompt: "U suv ichganidan keyin o'zini yaxshi his qildi (erkak).", words: ["after", "drink"], answers: ["After he drank some water, he felt better."] },
      { prompt: "Ichimlikni ichmang, uxlab qolasiz.", words: ["drink", "fall asleep"], answers: ["Don't drink the drink, or you will fall asleep."] },
      { prompt: "Ovqatlanganimizdan keyin hammamiz uxlab qoldik.", words: ["after", "fall asleep"], answers: ["After we ate, we all fell asleep."] },
      { prompt: "Malika uni ichganidan keyin darhol uxlab qoldi.", words: ["after", "drink", "fall asleep"], answers: ["After the princess drank it, she fell asleep at once."] }
    ]
  },
  {
    items: [
      { prompt: "Bu juda jiddiy muammo.", words: ["serious"], answers: ["This is a very serious problem."] },
      { prompt: "Meni bog'ga olib boring.", words: ["take to"], answers: ["Take me to the park."] },
      { prompt: "U bolalarni maktabga olib bordi (erkak).", words: ["take to"], answers: ["He took the children to school."] },
      { prompt: "Meni bu yerda qoldirmang.", words: ["leave"], answers: ["Don't leave me here."] },
      { prompt: "Sumkangizni qayerda qoldirdingiz?", words: ["leave"], answers: ["Where did you leave your bag?"] },
      { prompt: "Qirolicha malikani o'rmonga olib borib, o'sha yerda qoldirdi.", words: ["take to", "leave"], answers: ["The queen took the princess to the forest and left her there."] },
      { prompt: "Birovni o'rmonda qoldirish juda jiddiy ish.", words: ["leave", "serious"], answers: ["Leaving someone in the forest is a very serious thing."] }
    ]
  },
  {
    instruction: "«either ... or» bilan gap tuzing.",
    items: [
      { prompt: "Yo choy, yo qahva iching.", words: ["either ... or"], answers: ["Drink either tea or coffee."] },
      { prompt: "U yo uyda, yo maktabda (erkak).", words: ["either ... or"], answers: ["He is either at home or at school."] },
      { prompt: "Siz yo men bilan kelasiz, yo shu yerda qolasiz.", words: ["either ... or"], answers: ["Either you come with me or you stay here."] },
      { prompt: "Biz yo bugun, yo ertaga qaror qabul qilamiz.", words: ["either ... or"], answers: ["We will make a decision either today or tomorrow."] },
      { prompt: "Buni yo qirol, yo qirolicha qilgan.", words: ["either ... or"], answers: ["Either the king or the queen did this."] },
      { prompt: "Yo hozir tayyorlaning, yo keyin qiynalasiz.", words: ["either ... or", "prepare"], answers: ["Either prepare now or you will have problems later."] },
      { prompt: "Men yo piyoda, yo avtobusda boraman.", words: ["either ... or"], answers: ["I will go either on foot or by bus."] },
      { prompt: "U yo qizi bilan raqobatlashishi, yo uni uzoqqa yuborishi kerak deb o'yladi (ayol).", words: ["either ... or", "compete"], answers: ["She thought she had to either compete with her daughter or send her far away."] },
      { prompt: "U yo maxluqdan qochadi, yo u bilan do'stlashadi (ayol).", words: ["either ... or", "creature"], answers: ["Either she will run away from the creature or she will become friends with it."] }
    ]
  },
  {
    instruction: "Kelasi zamon majhul nisbatida (will be + V3) gap tuzing.",
    items: [
      { prompt: "U o'ldiriladi (erkak).", words: ["be killed"], answers: ["He will be killed."] },
      { prompt: "Bu hayvonlar o'ldirilmaydi.", words: ["be killed"], answers: ["These animals will not be killed."] },
      { prompt: "Malika o'ldiriladimi?", words: ["be killed"], answers: ["Will the princess be killed?"] },
      { prompt: "Ovqat ertaga tayyorlanadi.", words: ["prepare"], answers: ["The food will be prepared tomorrow."] },
      { prompt: "Siz o'rmonda qoldirilasiz.", words: ["leave"], answers: ["You will be left in the forest."] },
      { prompt: "U sher tomonidan o'ldirilishi mumkin (erkak).", words: ["be killed", "lion"], answers: ["He may be killed by a lion."] },
      { prompt: "Agar yordam bermasak, u hayvonlar tomonidan o'ldiriladi (ayol).", words: ["be killed", "animal"], answers: ["If we do not help, she will be killed by animals."] },
      { prompt: "Qarorni qirolicha qabul qiladi (qaror qirolicha tomonidan qabul qilinadi).", words: ["make", "by"], answers: ["The decision will be made by the queen."] }
    ]
  },
  {
    items: [
      { prompt: "Men adashib qoldim.", words: ["get lost"], answers: ["I got lost."] },
      { prompt: "Ehtiyot bo'ling, adashib qolmang.", words: ["get lost"], answers: ["Be careful, don't get lost."] },
      { prompt: "Siz shaharda adashib qoldingizmi?", words: ["get lost"], answers: ["Did you get lost in the city?"] },
      { prompt: "Bolalar tez-tez o'rmonda adashib qoladi.", words: ["get lost"], answers: ["Children often get lost in the forest."] },
      { prompt: "Xaritasiz biz adashib qolamiz.", words: ["get lost", "map"], answers: ["We will get lost without a map."] },
      { prompt: "«Yo u hayvonlar tomonidan o'ldiriladi, yoki o'rmonda adashib qoladi», deb o'yladi qirolicha.", words: ["either ... or", "be killed", "get lost"], answers: ["Either she will be killed by animals or she will get lost in the forest, the queen thought."] }
    ]
  },
  {
    items: [
      { prompt: "Men g'alati tush ko'rdim.", words: ["have a dream"], answers: ["I had a strange dream."] },
      { prompt: "Siz nima haqida tush ko'rdingiz?", words: ["dream about"], answers: ["What did you dream about?"] },
      { prompt: "U onasi haqida tush ko'rdi (ayol).", words: ["dream about"], answers: ["She dreamed about her mother."] },
      { prompt: "Men hech qachon uchish haqida tush ko'rmaganman.", words: ["dream about"], answers: ["I have never dreamed about flying."] },
      { prompt: "Malika tush ko'rdimi?", words: ["have a dream"], answers: ["Did the princess have a dream?"] },
      { prompt: "U har kecha jigarrang sochli erkak haqida tush ko'radi (ayol).", words: ["dream about", "brown"], answers: ["She dreams about a man with brown hair every night."] },
      { prompt: "Kecha tunda chiroyli tush ko'rdim: unda jigarrang ko'zli bir qiz bor edi.", words: ["have a dream", "brown"], answers: ["I had a beautiful dream last night: there was a girl with brown eyes in it."] }
    ]
  },
  {
    instruction: "O'tgan zamondagi kelasi ish uchun «would» ishlating.",
    items: [
      { prompt: "Men kelaman, dedi u (erkak).", words: ["would"], answers: ["He said he would come."] },
      { prompt: "U yomg'ir yog'ishini bilardi (ayol).", words: ["know", "would"], answers: ["She knew it would rain."] },
      { prompt: "Bu u turmush quradigan erkak edi (ayol turmushga chiqadi).", words: ["would", "wed"], answers: ["It was the man she would wed."] },
      { prompt: "Qirol malika kimga turmushga chiqishini bilmasdi.", words: ["would", "wed"], answers: ["The king did not know who the princess would wed."] },
      { prompt: "Men bu kun keladi deb o'ylamagan edim.", words: ["think", "would"], answers: ["I did not think this day would come."] },
      { prompt: "Ular birga baxtli bo'lishlariga ishonishardi.", words: ["believe", "would"], answers: ["They believed they would be happy together."] },
      { prompt: "Bu biz keyinchalik yashaydigan uy edi.", words: ["would", "live"], answers: ["It was the house we would live in."] }
    ]
  },
  {
    items: [
      { prompt: "Uyg'oning!", words: ["wake up"], answers: ["Wake up!"] },
      { prompt: "Men yerda nimadir ko'rdim.", words: ["on the ground"], answers: ["I saw something on the ground."] },
      { prompt: "Siz bugun qachon uyg'ondingiz?", words: ["wake up"], answers: ["When did you wake up today?"] },
      { prompt: "Yerda g'alati maxluq yotibdi.", words: ["strange", "creature", "on the ground"], answers: ["A strange creature is lying on the ground."] },
      { prompt: "Malika uyg'onib, yerda g'alati bir maxluqni ko'rdi.", words: ["wake up", "strange", "on the ground"], answers: ["The princess woke up and saw a strange creature on the ground."] }
    ]
  },
  {
    items: [
      { prompt: "Siz charchaganga o'xshaysiz.", words: ["look", "tired"], answers: ["You look tired."] },
      { prompt: "Bu itga o'xshaydi.", words: ["look like"], answers: ["It looks like a dog."] },
      { prompt: "U otasiga o'xshaydi (erkak).", words: ["look like"], answers: ["He looks like his father."] },
      { prompt: "Siz kimga o'xshaysiz?", words: ["look like"], answers: ["Who do you look like?"] },
      { prompt: "Qiz onasiga o'xshamasdi.", words: ["look like"], answers: ["The girl did not look like her mother."] },
      { prompt: "Maxluq qanday ko'rinardi?", words: ["look like"], answers: ["What did the creature look like?"] },
      { prompt: "Bu bulut kemaga o'xshaydimi?", words: ["look like", "ship"], answers: ["Does this cloud look like a ship?"] },
      { prompt: "U erkakka o'xshardi, ammo u tukli va yashil edi.", words: ["look like", "hairy"], answers: ["It looked like a man, but he was hairy and green."] }
    ]
  },
  {
    items: [
      { prompt: "Echkining shoxlari bor.", words: ["horn"], answers: ["The goat has horns."] },
      { prompt: "Maymunlarning badani tukli.", words: ["hairy"], answers: ["Monkeys are hairy."] },
      { prompt: "Cho'chqaning burni juda kulgili.", words: ["pig's nose"], answers: ["A pig's nose is very funny."] },
      { prompt: "Uning qo'llari juda tukli (erkak).", words: ["hairy"], answers: ["His arms are very hairy."] },
      { prompt: "Maxluqning boshida shoxlari bormidi?", words: ["horn", "creature"], answers: ["Did the creature have horns on its head?"] },
      { prompt: "Uning boshida shoxlari va cho'chqaning burni bor edi (erkak).", words: ["horn", "pig's nose"], answers: ["He had horns on his head and a pig's nose."] }
    ]
  },
  {
    items: [
      { prompt: "Qo'rqdingizmi?", words: ["scared"], answers: ["Are you scared?"] },
      { prompt: "Meni qo'rqitmang.", words: ["scare"], answers: ["Don't scare me."] },
      { prompt: "Men itlardan qo'rqmayman.", words: ["scared of"], answers: ["I am not scared of dogs."] },
      { prompt: "Men sizni qo'rqitdimmi?", words: ["scare"], answers: ["Did I scare you?"] },
      { prompt: "Bu hikoya bolalarni qo'rqitdi.", words: ["scare"], answers: ["This story scared the children."] },
      { prompt: "U nega bunchalik qo'rqib ketgan (ayol)?", words: ["scared"], answers: ["Why is she so scared?"] },
      { prompt: "Maxluq malikani qo'rqitishni xohlamagan edi.", words: ["scare", "creature"], answers: ["The creature did not want to scare the princess."] }
    ]
  },
  {
    items: [
      { prompt: "Umid qilamanki, yo'q.", words: ["hope"], answers: ["I hope not."] },
      { prompt: "Umid qilamanki, ha (shunday).", words: ["hope"], answers: ["I hope so."] },
      { prompt: "«Yomg'ir yog'adimi?» «Umid qilamanki, yo'q.»", words: ["hope", "rain"], answers: ["Will it rain? I hope not."] },
      { prompt: "Umid qilamanki, siz xafa emassiz.", words: ["hope", "sad"], answers: ["I hope you are not sad."] },
      { prompt: "Umid qilamizki, ular bizni kutishadi.", words: ["hope", "wait"], answers: ["We hope they will wait for us."] }
    ]
  },
  {
    items: [
      { prompt: "Menga yordam berishga ruxsat bering.", words: ["let me"], answers: ["Let me help you."] },
      { prompt: "O'zingizni tanishtiring.", words: ["introduce"], answers: ["Introduce yourself."] },
      { prompt: "O'zimni tanishtirsam.", words: ["let me", "introduce"], answers: ["Let me introduce myself."] },
      { prompt: "U o'zini tanishtirmadi (erkak).", words: ["introduce"], answers: ["He did not introduce himself."] },
      { prompt: "Ukamni sizga tanishtirishga ruxsat bering.", words: ["let me", "introduce"], answers: ["Let me introduce my brother to you."] },
      { prompt: "Nega maxluq avval o'zini tanishtirmadi?", words: ["introduce", "first"], answers: ["Why did the creature not introduce itself first?"] }
    ]
  },
  {
    items: [
      { prompt: "Siz juda yoqimlisiz.", words: ["cute"], answers: ["You are very cute."] },
      { prompt: "Menimcha, bu mushukcha yoqimli.", words: ["think", "cute"], answers: ["I think this kitten is cute."] },
      { prompt: "Rostini aytsam, men uni eslay olmayman (erkak).", words: ["to tell you the truth"], answers: ["To tell you the truth, I can't remember him."] },
      { prompt: "Rostini aytsam, men bu ichimlikni yoqtirmayman.", words: ["to tell you the truth", "drink"], answers: ["To tell you the truth, I don't like this drink."] },
      { prompt: "«Rostini aytsam, menimcha, siz yoqimlisiz», dedi Rouz.", words: ["truth", "think", "cute"], answers: ["To tell you the truth, I think you are cute, said Rose."] }
    ]
  },
  {
    items: [
      { prompt: "Kunni qanday o'tkazdingiz?", words: ["spend the day"], answers: ["How did you spend the day?"] },
      { prompt: "Biz birga ishlaymiz.", words: ["together"], answers: ["We work together."] },
      { prompt: "Men kunni uyda o'tkazdim.", words: ["spend the day"], answers: ["I spent the day at home."] },
      { prompt: "Rouz va Genri kunni birga o'tkazishdi.", words: ["spend the day", "together"], answers: ["Rose and Henry spent the day together."] },
      { prompt: "Ertaga kunni birga o'tkazamizmi?", words: ["spend the day", "together"], answers: ["Shall we spend the day together tomorrow?"] }
    ]
  },
  {
    items: [
      { prompt: "Biz tushlik qilyapmiz.", words: ["have lunch"], answers: ["We are having lunch."] },
      { prompt: "Bolalar rezavor mevalar terishyapti.", words: ["collect", "berry"], answers: ["The children are collecting berries."] },
      { prompt: "U katta baliq tutdi (erkak).", words: ["catch", "fish"], answers: ["He caught a big fish."] },
      { prompt: "Siz qachon tushlik qildingiz?", words: ["have lunch"], answers: ["When did you have lunch?"] },
      { prompt: "Biz hech narsa tutmadik.", words: ["catch"], answers: ["We did not catch anything."] },
      { prompt: "Buvim o'rmondan rezavor mevalar terib, pirog pishirdi.", words: ["collect", "berry"], answers: ["My grandmother collected berries from the forest and baked a pie."] },
      { prompt: "Ular rezavor mevalar terishdi, baliq tutishdi va tushlik qilishdi.", words: ["collect", "catch", "have lunch"], answers: ["They collected berries, caught fish, and had lunch."] }
    ]
  },
  {
    items: [
      { prompt: "Savat mevalarga to'la.", words: ["filled with"], answers: ["The basket is filled with fruit."] },
      { prompt: "Biz uzoq suhbat qurdik.", words: ["conversation"], answers: ["We had a long conversation."] },
      { prompt: "Uning ko'zlari yoshga to'la edi (ayol).", words: ["filled with", "tear"], answers: ["Her eyes were filled with tears."] },
      { prompt: "Bu yoqimli suhbat edi.", words: ["nice", "conversation"], answers: ["It was a nice conversation."] },
      { prompt: "Ular yoqimli suhbatlarga boy juda yaxshi kun o'tkazishdi.", words: ["filled with", "conversation"], answers: ["They had a very good day filled with nice conversations."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketishim kerak.", words: ["have to"], answers: ["I have to go."] },
      { prompt: "U erta turishi kerak (ayol).", words: ["have to"], answers: ["She has to get up early."] },
      { prompt: "Siz hozir uyga ketishingiz kerakmi?", words: ["have to", "go home"], answers: ["Do you have to go home now?"] },
      { prompt: "Biz bugun ishlashimiz shart emas.", words: ["have to"], answers: ["We don't have to work today."] },
      { prompt: "Kecha men uyga erta qaytishim kerak edi.", words: ["have to"], answers: ["I had to return home early yesterday."] },
      { prompt: "Genri nega ketishi kerak edi?", words: ["have to"], answers: ["Why did Henry have to leave?"] },
      { prompt: "Ertaga biz baliq tutishimiz kerak bo'ladi.", words: ["have to", "catch"], answers: ["We will have to catch fish tomorrow."] },
      { prompt: "«Rouz, men uyga ketishim kerak», dedi Genri.", words: ["have to", "go home"], answers: ["Rose, I have to go home, said Henry."] }
    ]
  },
  {
    items: [
      { prompt: "Tez orada ko'rishamiz.", words: ["soon"], answers: ["See you soon."] },
      { prompt: "Kema okeanda suzyapti.", words: ["ship", "sail"], answers: ["The ship is sailing on the ocean."] },
      { prompt: "Mening kemam tez orada uyga suzib ketadi.", words: ["ship", "sail", "soon"], answers: ["My ship will sail home soon."] },
      { prompt: "Ularning kemasi qachon suzib ketdi?", words: ["ship", "sail"], answers: ["When did their ship sail?"] }
    ]
  },
  {
    items: [
      { prompt: "Meni yolg'iz qoldiring.", words: ["leave", "alone"], answers: ["Leave me alone."] },
      { prompt: "Men bolani uyda yolg'iz qoldira olmayman.", words: ["leave", "alone"], answers: ["I can't leave the child at home alone."] },
      { prompt: "U itini yolg'iz qoldira olmadi (erkak).", words: ["leave", "alone"], answers: ["He couldn't leave his dog alone."] },
      { prompt: "Meni yana yolg'iz qoldirasizmi?", words: ["leave", "alone"], answers: ["Will you leave me alone again?"] },
      { prompt: "Nega uni kasalxonada yolg'iz qoldira olmaysiz (ayol)?", words: ["leave", "alone"], answers: ["Why can't you leave her in the hospital alone?"] },
      { prompt: "Men sizni bu yerda, o'rmonda yolg'iz qoldira olmayman.", words: ["leave", "forest", "alone"], answers: ["I can't leave you here in the forest alone."] }
    ]
  },
  {
    items: [
      { prompt: "Men bilan keling.", words: ["come with"], answers: ["Come with me."] },
      { prompt: "Men bilan ketasizmi?", words: ["come with"], answers: ["Will you come with me?"] },
      { prompt: "U biz bilan kelmadi (ayol).", words: ["come with"], answers: ["She did not come with us."] },
      { prompt: "Kim siz bilan keladi?", words: ["come with"], answers: ["Who is coming with you?"] },
      { prompt: "Agar men bilan kelsangiz, kemamni ko'rasiz.", words: ["come with", "ship"], answers: ["If you come with me, you will see my ship."] }
    ]
  },
  {
    items: [
      { prompt: "Men juda xursandman.", words: ["happy"], answers: ["I am very happy."] },
      { prompt: "U bolasini o'pib qo'ydi (ayol).", words: ["give", "kiss"], answers: ["She gave her child a kiss."] },
      { prompt: "Koptok aynan uning boshiga tushdi (erkakning).", words: ["right on"], answers: ["The ball fell right on his head."] },
      { prompt: "Rouz juda xursand edi, chunki Genri uni o'zi bilan olib ketmoqchi edi.", words: ["happy", "take"], answers: ["Rose was very happy because Henry wanted to take her with him."] },
      { prompt: "Onangizni o'pib qo'yganmisiz?", words: ["give", "kiss"], answers: ["Have you given your mother a kiss?"] },
      { prompt: "U Genrining cho'chqa burnidan o'pib qo'ydi (ayol).", words: ["give", "kiss", "right on"], answers: ["She gave Henry a kiss right on his pig nose."] }
    ]
  },
  {
    items: [
      { prompt: "Uyga yetib borishim bilanoq sizga qo'ng'iroq qilaman.", words: ["as soon as"], answers: ["I will call you as soon as I get home."] },
      { prompt: "U meni ko'rishi bilanoq kuldi (erkak).", words: ["as soon as"], answers: ["He laughed as soon as he saw me."] },
      { prompt: "Dars tugashi bilanoq bolalar chiqib ketishdi.", words: ["as soon as"], answers: ["The children left as soon as the lesson ended."] },
      { prompt: "Imkon bo'lishi bilan keling.", words: ["as soon as"], answers: ["Come as soon as you can."] },
      { prompt: "Siz uyg'onishingiz bilanoq telefonga qaraysizmi?", words: ["as soon as", "wake up"], answers: ["Do you look at your phone as soon as you wake up?"] },
      { prompt: "U ichimlikni ichishi bilanoq uxlab qoldi (ayol).", words: ["as soon as", "fall asleep"], answers: ["As soon as she drank the drink, she fell asleep."] },
      { prompt: "Kema kelishi bilanoq biz uyga suzib ketamiz.", words: ["as soon as", "sail"], answers: ["As soon as the ship comes, we will sail home."] },
      { prompt: "Ona eshikni ochishi bilanoq, bola uni o'pib qo'ydi.", words: ["as soon as", "give", "kiss"], answers: ["As soon as the mother opened the door, the child gave her a kiss."] },
      { prompt: "Rouz uni o'pishi bilanoq, u o'zgarishni boshladi (erkak).", words: ["as soon as", "begin", "change"], answers: ["As soon as Rose kissed him, he began to change."] }
    ]
  },
  {
    items: [
      { prompt: "Ob-havo o'zgaryapti.", words: ["change"], answers: ["The weather is changing."] },
      { prompt: "Yomg'ir yog'a boshladi.", words: ["begin"], answers: ["It began to rain."] },
      { prompt: "Siz qachon o'zgara boshladingiz?", words: ["begin", "change"], answers: ["When did you begin to change?"] },
      { prompt: "U hech qachon o'zgarmaydi (erkak).", words: ["change"], answers: ["He will never change."] },
      { prompt: "Malika uni o'pgandan keyin, maxluqning yuzi sekin o'zgara boshladi.", words: ["after", "begin", "change"], answers: ["After the princess kissed him, the creature's face began to change slowly."] }
    ]
  },
  {
    items: [
      { prompt: "Og'riq yo'qoldi.", words: ["go away"], answers: ["The pain went away."] },
      { prompt: "Qurbaqa shahzodaga aylandi.", words: ["turn into"], answers: ["The frog turned into a prince."] },
      { prompt: "Suv muzga aylanadimi?", words: ["turn into", "ice"], answers: ["Does water turn into ice?"] },
      { prompt: "Ketmang!", words: ["go away"], answers: ["Don't go away!"] },
      { prompt: "Uning cho'chqa burni odam burniga aylandi (erkak).", words: ["turn into", "pig nose"], answers: ["His pig nose turned into a man's nose."] },
      { prompt: "Uning shoxlari va yashil sochlari yo'qoldi (erkak).", words: ["horn", "go away"], answers: ["His horns and green hair went away."] }
    ]
  },
  {
    instruction: "«in front of» yoki «standing» bilan gap tuzing.",
    items: [
      { prompt: "Mashina uy oldida turibdi.", words: ["in front of"], answers: ["The car is standing in front of the house."] },
      { prompt: "Mening oldimda turmang.", words: ["in front of"], answers: ["Don't stand in front of me."] },
      { prompt: "Eshik oldida turgan bola mening ukam edi.", words: ["stand", "in front of"], answers: ["The boy standing in front of the door was my brother."] },
      { prompt: "Uning qarshisida turgan kishi Genri edi (ayolning).", words: ["stand", "in front of"], answers: ["Standing in front of her was Henry."] },
      { prompt: "Bizning qarshimizda ulkan kema turardi.", words: ["stand", "in front of"], answers: ["Standing in front of us was a huge ship."] }
    ]
  },
  {
    instruction: "«had + V3» (Past Perfect) bilan gap tuzing.",
    items: [
      { prompt: "Men bu shahar haqida tush ko'rgan edim.", words: ["dream about"], answers: ["I had dreamt about this city."] },
      { prompt: "U kelguncha, biz allaqachon tushlik qilgan edik.", words: ["already", "have lunch"], answers: ["We had already had lunch before he came."] },
      { prompt: "U dengizni ilgari hech ko'rmagan edi (ayol).", words: ["see", "before"], answers: ["She had never seen the sea before."] },
      { prompt: "Siz bu maxluqni oldin ko'rgan edingizmi?", words: ["see", "creature"], answers: ["Had you seen this creature before?"] },
      { prompt: "Men uchrashgan odam men tushimda ko'rgan odam edi.", words: ["dream about"], answers: ["The person I met was the person I had dreamt about."] },
      { prompt: "Biz yetib kelganimizda, kema allaqachon suzib ketgan edi.", words: ["sail", "already"], answers: ["When we arrived, the ship had already sailed."] },
      { prompt: "Genri ketishidan oldin, Rouz unga oshiq bo'lib qolgan edi.", words: ["fall in love"], answers: ["Rose had fallen in love with Henry before he left."] },
      { prompt: "Uning qarshisida Rouz tushida ko'rgan erkak turardi (ayolning).", words: ["stand", "in front of", "dream about"], answers: ["Standing in front of her was the man Rose had dreamt about."] }
    ]
  },
  {
    items: [
      { prompt: "Ular turmush qurishgan.", words: ["married"], answers: ["They are married."] },
      { prompt: "U baxtli yashaydi (ayol).", words: ["live happily"], answers: ["She lives happily."] },
      { prompt: "Siz turmush qurganmisiz?", words: ["married"], answers: ["Are you married?"] },
      { prompt: "Ular uzoq yillar baxtli yashashdi.", words: ["live happily"], answers: ["They lived happily for many years."] },
      { prompt: "Rouz va Genri turmush qurishdi va baxtli yashashdi.", words: ["married", "live happily"], answers: ["Rose and Henry were married, and they lived happily."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}