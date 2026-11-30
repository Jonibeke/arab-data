const mashq = [
  {
    items: [
      { prompt: "Bu laboratoriya.", words: ["laboratory"], answers: ["This is a laboratory."] },
      { prompt: "Laboratoriya shaharning o'rtasida edi.", words: ["laboratory"], answers: ["The laboratory was in the middle of the city."] },
      { prompt: "Ertaga biz yangi laboratoriyaga boramiz.", words: ["laboratory"], answers: ["We will go to the new laboratory tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Menda hech qanday tasavvur yo'q.", answers: ["I have no idea."] },
      { prompt: "Mening do'stimda bu haqda hech qanday tasavvur yo'q.", answers: ["My friend has no idea about this."] },
      { prompt: "Kecha ular qutining ichida nima borligini bilishmasdi.", answers: ["They had no idea what was in the box yesterday."] },
      { prompt: "Sizda quti ichida nima borligi haqida tasavvur bormi?", answers: ["Do you have any idea what is in the box?"] },
      { prompt: "Men Tomning sumkasida nima borligini bilmayman.", answers: ["I have no idea what is in Tom's bag."] },
      { prompt: "O'sha kuni u (ayol) uyda nima borligini bilmasdi.", answers: ["That day she had no idea what was in the house."] },
      { prompt: "Sardorning ukasida studiya bor edi, ammo Sardor uning ichida nima borligini umuman bilmasdi.", answers: ["Sardor's brother had a studio, but Sardor had no idea what was in it."] }
    ]
  },
  {
    items: [
      { prompt: "Eshikni yoping.", answers: ["Close the door."] },
      { prompt: "Men har kuni eshikni qulflayman.", words: ["lock"], answers: ["I lock the door every day."] },
      { prompt: "Kecha ular eshikni yopishdi va qulflashdi.", words: ["lock"], answers: ["They closed and locked the door yesterday."] },
      { prompt: "Mening opam uyga kirganida har doim derazani yopib, eshikni qulflaydi.", words: ["always"], answers: ["My sister always closes the window and locks the door when she goes in."] }
    ]
  },
  {
    items: [
      { prompt: "Ichkariga kiring.", answers: ["Go in."] },
      { prompt: "Kecha ular ichkariga kirishdi.", words: ["went"], answers: ["They went in yesterday."] },
      { prompt: "Agar yomg'ir yog'sa, biz ichkariga kiramiz.", answers: ["If it rains, we will go in."] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) kompyuterdan ishlash uchun foydalanadi.", answers: ["She uses the computer to work."] },
      { prompt: "Men bu qalamdan rasm chizish uchun foydalanaman.", answers: ["I use this pencil to draw."] },
      { prompt: "Kecha biz bu xonadan dars qilish uchun foydalandik.", answers: ["We used this room to study yesterday."] },
      { prompt: "Bolalar telefondan o'ynash uchun foydalanishmadi.", answers: ["The children didn't use the phone to play."] },
      { prompt: "Ertaga ular bu mashinadan tajriba qilish uchun foydalanishadi.", words: ["experiment"], answers: ["They will use this machine to do an experiment tomorrow."] },
      { prompt: "Men bu asbobdan hech qachon loyiha qilish uchun foydalanmayman.", words: ["project", "never"], answers: ["I never use this tool to do projects."] },
      { prompt: "Biz singlimiz bu xonadan maktab uchun rasmlar chizishda foydalanishini bilardik.", answers: ["We knew that our sister used this room to draw pictures for school."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yangi loyiha.", words: ["project"], answers: ["This is a new project."] },
      { prompt: "Men ish uchun kitob o'qiyman.", answers: ["I read books for work."] },
      { prompt: "Kecha ular ish uchun katta loyiha qilishdi.", words: ["project"], answers: ["They did a big project for work yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Men u (ayol) uyda ekanini bilaman.", answers: ["I know that she is at home."] },
      { prompt: "Biz sizning loyihangiz yaxshi ekanini bilardik.", words: ["project"], answers: ["We knew that your project was good."] },
      { prompt: "Siz u (erkak) ertaga kelishini bilasizmi?", answers: ["Do you know that he will come tomorrow?"] },
      { prompt: "Men dugonam eshikni qulflamaganini bilardim.", words: ["lock"], answers: ["I knew that my friend didn't lock the door."] }
    ]
  },
  {
    items: [
      { prompt: "Men hech qachon kech qolmayman.", words: ["never", "late"], answers: ["I am never late."] },
      { prompt: "U (ayol) har doim erta turadi.", words: ["always"], answers: ["She always gets up early."] },
      { prompt: "Biz hech qachon eshikni ochiq qoldirmaymiz.", words: ["never"], answers: ["We never leave the door open."] },
      { prompt: "Ular har doim yakshanba kuni uyda bo'lishadi.", words: ["always"], answers: ["They are always at home on Sunday."] },
      { prompt: "Dadam har doim ishdan keyin kitob o'qiydi, lekin hech qachon televizor ko'rmaydi.", words: ["always", "never"], answers: ["My dad always reads a book after work, but he never watches TV."] }
    ]
  },
  {
    items: [
      { prompt: "Menga ayting.", words: ["tell"], answers: ["Tell me."] },
      { prompt: "U (erkak) menga hech narsa aytmadi.", words: ["tell"], answers: ["He didn't tell me anything."] },
      { prompt: "Men sizga hozir hamma narsani aytaman.", words: ["tell"], answers: ["I will tell you everything now."] },
      { prompt: "Kecha u (ayol) menga bu nima ekanini aytdi.", words: ["told"], answers: ["Yesterday she told me what this was."] },
      { prompt: "Menga bu loyihalar nima ekanini ayting.", words: ["tell", "project"], answers: ["Tell me what these projects are."] },
      { prompt: "Dadam hech qachon menga laboratoriyada nima borligini aytmaydi.", words: ["never", "laboratory"], answers: ["My dad never tells me what is in the laboratory."] },
      { prompt: "Do'stim menga o'z sumkasida nima borligini aytdi.", words: ["told"], answers: ["My friend told me what was in his bag."] },
      { prompt: "Ertaga men sizga bu tajribalar nima ekanini aytib beraman.", words: ["tell", "experiment"], answers: ["Tomorrow I will tell you what these experiments are."] }
    ]
  },
  {
    items: [
      { prompt: "Men eshikka yaqinlashaman.", words: ["approach"], answers: ["I approach the door."] },
      { prompt: "Bu yerda zalga olib boradigan eshik bor.", answers: ["There is a door to the hall here."] },
      { prompt: "Bir kuni kechqurun biz uyning eshigiga yaqinlashdik.", words: ["approach"], answers: ["One evening we approached the door to the house."] },
      { prompt: "Ertaga men xonaga olib boradigan eshikka yaqinlashaman, lekin kirmayman.", words: ["approach"], answers: ["Tomorrow I will approach the door to the room, but I won't go in."] }
    ]
  },
  {
    items: [
      { prompt: "To'xtang!", words: ["stop"], answers: ["Stop!"] },
      { prompt: "U (erkak) to'xtadi va o'yladi.", words: ["thought"], answers: ["He stopped and thought."] },
      { prompt: "Kecha biz eshik oldida to'xtadik.", words: ["stop"], answers: ["We stopped at the door yesterday."] },
      { prompt: "Ular to'xtab, uzoq o'ylashdi.", words: ["thought"], answers: ["They stopped and thought for a long time."] },
      { prompt: "Yo'lda men to'xtadim va ertaga nima qilishim haqida o'yladim.", words: ["thought"], answers: ["On the way I stopped and thought about what to do tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Qiziq, u (ayol) qayerda?", words: ["wonder"], answers: ["I wonder where she is."] },
      { prompt: "Qiziq, bu nima?", words: ["wonder"], answers: ["I wonder what this is."] },
      { prompt: "Qiziq, ular hozir nima qilishyapti?", words: ["wonder"], answers: ["I wonder what they are doing now."] },
      { prompt: "Qiziq, ertaga kim keladi?", words: ["wonder"], answers: ["I wonder who will come tomorrow."] },
      { prompt: "Qiziq, nega u (erkak) kecha kelmadi?", words: ["wonder"], answers: ["I wonder why he didn't come yesterday."] },
      { prompt: "Qiziq, bu qanday g'alati tajriba?", words: ["crazy", "experiment"], answers: ["I wonder what crazy experiment this is."] },
      { prompt: "Qiziq, singlim hozir laboratoriyada qanday tajriba qilyapti?", words: ["experiment", "laboratory"], answers: ["I wonder what experiment my sister is doing in the laboratory now."] },
      { prompt: "Qiziq, nega ular hozir bu eshikni qulflashyapti?", words: ["wonder", "lock"], answers: ["I wonder why they are locking this door now."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tajriba.", words: ["experiment"], answers: ["This is an experiment."] },
      { prompt: "Bu g'alati fikr.", words: ["crazy"], answers: ["This is a crazy idea."] },
      { prompt: "Kecha biz uyda g'alati tajriba qildik.", words: ["crazy", "experiment"], answers: ["We did a crazy experiment at home yesterday."] },
      { prompt: "Ertaga u (erkak) bu tajriba haqida hech kimga aytmaydi.", words: ["experiment", "tell"], answers: ["Tomorrow he won't tell anyone about this experiment."] }
    ]
  },
  {
    items: [
      { prompt: "To'satdan eshik ochildi.", words: ["suddenly"], answers: ["Suddenly the door opened."] },
      { prompt: "Men baland ovoz eshitaman.", words: ["loud noise"], answers: ["I hear a loud noise."] },
      { prompt: "O'tgan kecha biz baland ovoz eshitdik.", words: ["heard"], answers: ["We heard a loud noise last night."] },
      { prompt: "To'satdan u (ayol) o'z ismini eshitdi.", words: ["suddenly"], answers: ["Suddenly she heard her name."] },
      { prompt: "Siz bu baland ovozni eshitdingizmi?", words: ["loud noise"], answers: ["Did you hear this loud noise?"] },
      { prompt: "To'satdan ular xonada baland ovoz eshitishdi, lekin hech kimni ko'rishmadi.", words: ["suddenly"], answers: ["Suddenly they heard a loud noise in the room, but they didn't see anyone."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yovuz odam.", words: ["evil"], answers: ["This is an evil man."] },
      { prompt: "Sherning kulgisi baland.", words: ["laugh"], answers: ["The lion's laugh is loud."] },
      { prompt: "Bu ovoz kulgiga o'xshaydi.", words: ["sounds like"], answers: ["This noise sounds like a laugh."] },
      { prompt: "Bu musiqa qo'shiqqa o'xshamaydi.", words: ["sound like"], answers: ["This music doesn't sound like a song."] },
      { prompt: "Kecha bu ovoz menga yovuzona kulgiga o'xshab tuyuldi.", words: ["evil", "laugh"], answers: ["Yesterday this noise sounded like an evil laugh to me."] },
      { prompt: "Ular eshitgan ovoz yovuzona kulgiga o'xshamasdi, aksincha, bola kulgisiga o'xshardi.", words: ["evil laugh"], answers: ["The noise they heard didn't sound like an evil laugh; it sounded like a child's laugh."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ovoz meni qo'rqitadi.", words: ["scare"], answers: ["This noise scares me."] },
      { prompt: "Kecha film bizni qo'rqitdi.", words: ["scare"], answers: ["The film scared us yesterday."] },
      { prompt: "U (erkak) orqaga yurdi.", answers: ["He walked back."] },
      { prompt: "Men uyga tez yurdim.", words: ["quickly"], answers: ["I walked home quickly."] },
      { prompt: "Ovoz bizni qo'rqitdi, shuning uchun biz tez qaytdik.", words: ["scare", "quickly"], answers: ["The noise scared us, so we walked back quickly."] },
      { prompt: "Qorong'u xona uni (ayol) qo'rqitdi, shuning uchun u orqaga yurdi.", words: ["dark"], answers: ["The dark room scared her, so she walked back."] },
      { prompt: "Baland ovoz bolalarni qo'rqitdi, shuning uchun ular uylariga tez qaytishdi.", words: ["scare", "quickly"], answers: ["The loud noise scared the children, so they walked quickly back to their houses."] },
      { prompt: "Ertaga agar bu ovoz sizni qo'rqitsa, siz xonangizga tez qaytasiz.", words: ["scare", "quickly"], answers: ["If this noise scares you tomorrow, you will walk quickly back to your room."] },
      { prompt: "Itning vovullashi o'g'il bolani qo'rqitdi, shuning uchun u tezda o'z xonasiga qaytdi.", words: ["scare", "quickly"], answers: ["The dog's barking scared the boy, so he walked quickly back to his room."] }
    ]
  },
  {
    items: [
      { prompt: "Keyingi kecha men uyda edim.", words: ["next night"], answers: ["The next night I was at home."] },
      { prompt: "Keyingi kecha do'stim bizning uyimizga keldi.", words: ["next night"], answers: ["The next night my friend came to our house."] },
      { prompt: "Ertaga kech qolmang, bizning uyimizga keling.", words: ["late"], answers: ["Don't be late tomorrow, come to our house."] },
      { prompt: "Keyingi kecha qiz ularning uyiga keldi, lekin hech kim uyda yo'q edi.", words: ["next night"], answers: ["The next night the girl came to their house, but nobody was at home."] },
      { prompt: "Keyingi kecha ular men yashaydigan uyga kelishdi va menga yangi kitob olib kelishdi.", words: ["next night"], answers: ["The next night they came to the house where I live and brought me a new book."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezd yetib keldi.", words: ["arrive"], answers: ["The train arrived."] },
      { prompt: "Men soat oltida yetib kelaman.", words: ["arrive"], answers: ["I arrive at six o'clock."] },
      { prompt: "Men oldingi kecha uxlamadim.", words: ["night before"], answers: ["I didn't sleep the night before."] },
      { prompt: "Ular yetib kelganida, men uyda edim.", words: ["arrive"], answers: ["When they arrived, I was at home."] },
      { prompt: "Siz yetib kelganingizda, men sizga laboratoriyani ko'rsataman.", words: ["arrive", "laboratory"], answers: ["When you arrive, I will show you the laboratory."] },
      { prompt: "Oldingi kecha u (ayol) menga bu haqda hech narsa aytmadi.", words: ["night before"], answers: ["The night before she didn't tell me anything about this."] },
      { prompt: "Dugonam yetib kelganida, men unga oldingi kecha haqida aytdim.", words: ["arrive", "night before"], answers: ["When my friend arrived, I told her about the night before."] },
      { prompt: "Biz yetib kelganimizda, oldingi kechadagi ovozni yana eshitdik.", words: ["arrive", "night before"], answers: ["When we arrived, we heard the noise from the night before again."] },
      { prompt: "Karim yetib kelganida, Dilnoza (ayol) unga oldingi kecha haqida aytib berdi.", words: ["arrive", "night before"], answers: ["When Karim arrived, Dilnoza told him about the night before."] }
    ]
  },
  {
    items: [
      { prompt: "Bu dahshatli.", words: ["terrible"], answers: ["It is terrible."] },
      { prompt: "Kecha ob-havo dahshatli edi.", words: ["terrible"], answers: ["The weather was terrible yesterday."] },
      { prompt: "Menga bu dahshatli ovoz yoqmaydi.", words: ["terrible"], answers: ["I don't like this terrible noise."] }
    ]
  },
  {
    items: [
      { prompt: "Nega biz uyga bormaymiz?", answers: ["Why don't we go home?"] },
      { prompt: "Nega biz hozir kitob o'qimaymiz?", answers: ["Why don't we read a book now?"] },
      { prompt: "Nega biz ertaga o'rmonga bormaymiz?", answers: ["Why don't we go to the forest tomorrow?"] },
      { prompt: "Nega biz ichkarida nima borligini ko'rmaymiz?", words: ["in there"], answers: ["Why don't we see what is in there?"] },
      { prompt: "Nega siz dugonangizni bizning uyimizga taklif qilmaysiz?", answers: ["Why don't you invite your friend to our house?"] },
      { prompt: "Nega sen bugun kechqurun bizning oldimizga kelmaysan?", answers: ["Why don't you come to us tonight?"] },
      { prompt: "Nega biz laboratoriyaga kirib, u yerda nima borligini ko'rmaymiz?", words: ["laboratory", "in there"], answers: ["Why don't we go into the laboratory and see what is in there?"] },
      { prompt: "Nega biz ertaga ishdan keyin yangi loyiha haqida o'ylamaymiz?", words: ["project"], answers: ["Why don't we think about the new project after work tomorrow?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu qiziqarli.", words: ["fun"], answers: ["It is fun."] },
      { prompt: "Bu sarguzasht bo'ladi.", words: ["adventure"], answers: ["It will be an adventure."] },
      { prompt: "Bu qiziqarli kecha bo'ladi.", words: ["fun"], answers: ["It will be a fun night."] },
      { prompt: "Ertaga bu qiziqarli sarguzasht bo'lmaydi.", words: ["fun", "adventure"], answers: ["It won't be a fun adventure tomorrow."] },
      { prompt: "Agar siz biz bilan kelsangiz, bu qiziqarli sarguzasht bo'ladi.", words: ["fun", "adventure"], answers: ["If you come with us, it will be a fun adventure."] }
    ]
  },
  {
    items: [
      { prompt: "Men asabiylashaman.", words: ["nervous"], answers: ["I feel nervous."] },
      { prompt: "U (ayol) imtihondan xavotirlanadi.", words: ["nervous"], answers: ["She feels nervous about the exam."] },
      { prompt: "Kecha biz yangi ishdan xavotirlandik.", words: ["nervous"], answers: ["We felt nervous about the new job yesterday."] },
      { prompt: "Men bu loyiha haqida xavotirlanyapman.", words: ["nervous", "project"], answers: ["I feel nervous about this project."] },
      { prompt: "Dugonam darhol rozi bo'ldi.", words: ["agree"], answers: ["My friend agreed immediately."] },
      { prompt: "Siz u (ayol)ning rejasiga rozi bo'ldingizmi?", words: ["agree"], answers: ["Did you agree to her plan?"] },
      { prompt: "U (erkak) xonaga kirishdan xavotirlandi, lekin rozi bo'ldi.", words: ["nervous", "agree"], answers: ["He felt nervous about going into the room, but he agreed."] },
      { prompt: "Ertaga biz qorong'u uyga kirishdan xavotirlanamiz.", words: ["dark"], answers: ["Tomorrow we will feel nervous about going into the dark house."] },
      { prompt: "Men laboratoriyaga kirishdan xavotirlanmadim, shuning uchun rozi bo'ldim.", words: ["laboratory", "agree"], answers: ["I didn't feel nervous about going into the laboratory, so I agreed."] },
      { prompt: "Agar siz yolg'iz kirishdan xavotirlansangiz, men siz bilan kirishga rozi bo'laman.", words: ["nervous", "agree"], answers: ["If you feel nervous about going in alone, I will agree to go in with you."] },
      { prompt: "Dilnoza (ayol) akasining studiyasiga kirishdan xavotirlandi, ammo rozi bo'ldi.", words: ["nervous", "agree"], answers: ["Dilnoza felt nervous about going into her brother's studio, but she agreed."] }
    ]
  },
  {
    items: [
      { prompt: "Har doimgidek, men erta turdim.", words: ["always"], answers: ["As always, I got up early."] },
      { prompt: "Eshik qulflangan.", words: ["locked"], answers: ["The door is locked."] },
      { prompt: "Har doimgidek, kecha derazalar qulflangan edi.", words: ["locked"], answers: ["As always, the windows were locked yesterday."] },
      { prompt: "Agar eshik qulflangan bo'lsa, biz ichkariga kira olmaymiz.", words: ["locked"], answers: ["If the door is locked, we can't go in."] }
    ]
  },
  {
    items: [
      { prompt: "Kuting.", words: ["wait"], answers: ["Wait."] },
      { prompt: "Ertaga men sizni shu yerda kutaman.", words: ["wait"], answers: ["I will wait for you here tomorrow."] },
      { prompt: "Biz soat yettida kechki ovqat yeymiz.", words: ["dinner"], answers: ["We eat dinner at seven o'clock."] },
      { prompt: "Kecha ular uydan chiqib ketishdi.", words: ["left"], answers: ["They left the house yesterday."] },
      { prompt: "Ertaga men dadam kelguncha kutaman.", words: ["until"], answers: ["Tomorrow I will wait until my dad comes."] },
      { prompt: "Biz yomg'ir to'xtaguncha kutdik.", words: ["until"], answers: ["We waited until the rain stopped."] },
      { prompt: "Ertaga men sen ishdan chiqib ketguncha kutaman, keyin biz kechki ovqat yeymiz.", words: ["until", "dinner"], answers: ["Tomorrow I will wait until you leave work, and then we will eat dinner."] },
      { prompt: "Opam kechki ovqat yeyish uchun uydan chiqib ketguncha men kutdim.", words: ["until", "dinner"], answers: ["I waited until my sister left the house to eat dinner."] },
      { prompt: "Ular Karimning ukasi kechki ovqat yeyish uchun studiyadan chiqib ketguncha kutishdi.", words: ["until", "dinner"], answers: ["They waited until Karim's brother left the studio to eat dinner."] }
    ]
  },
  {
    items: [
      { prompt: "Men bilmadim.", answers: ["I didn't know."] },
      { prompt: "U (erkak) kecha kelmadi.", answers: ["He didn't come yesterday."] },
      { prompt: "Biz hech narsa ko'rmadik.", answers: ["We didn't see anything."] },
      { prompt: "Bolalar kecha uy vazifasini qilmadi.", answers: ["The children didn't do their homework yesterday."] },
      { prompt: "Siz eshikni yopmadingiz.", answers: ["You didn't close the door."] },
      { prompt: "Nega sen menga qo'ng'iroq qilmading?", answers: ["Why didn't you call me?"] },
      { prompt: "Kecha u (ayol) laboratoriyaga kirmadi, chunki eshik qulflangan edi.", words: ["laboratory"], answers: ["She didn't go into the laboratory yesterday because the door was locked."] },
      { prompt: "Dadam o'tgan hafta ishlamadi, shuning uchun biz uyda qoldik.", answers: ["My dad didn't work last week, so we stayed at home."] }
    ]
  },
  {
    items: [
      { prompt: "Ketdik.", answers: ["Let's go."] },
      { prompt: "Keling, hozir laboratoriyaga ketaylik.", words: ["laboratory"], answers: ["Let's go to the laboratory now."] },
      { prompt: "Keling, ertaga ertalab ketaylik.", answers: ["Let's go tomorrow morning."] }
    ]
  },
  {
    items: [
      { prompt: "Xona qorong'i.", words: ["dark"], answers: ["The room is dark."] },
      { prompt: "Kecha tashqarida juda qorong'i edi.", words: ["dark"], answers: ["It was very dark outside yesterday."] },
      { prompt: "Agar bu yer qorong'i bo'lsa, biz chiroqni yoqamiz.", words: ["dark"], answers: ["If it is dark here, we will turn on the light."] }
    ]
  },
  {
    items: [
      { prompt: "Zinadan pastga tushing.", answers: ["Walk down the stairs."] },
      { prompt: "Ehtiyotkorlik bilan yuring.", words: ["carefully"], answers: ["Walk carefully."] },
      { prompt: "Bolalar zinadan ehtiyotkorlik bilan tushishdi.", words: ["carefully"], answers: ["The children walked down the stairs carefully."] },
      { prompt: "Kecha men zinadan juda ehtiyotkorlik bilan tushdim, chunki u qorong'i edi.", words: ["carefully", "dark"], answers: ["I walked down the stairs very carefully yesterday because it was dark."] },
      { prompt: "Agar siz zinadan ehtiyotkorlik bilan tushmasangiz, yiqilasiz.", words: ["carefully"], answers: ["If you don't walk down the stairs carefully, you will fall."] }
    ]
  },
  {
    items: [
      { prompt: "Men gul hidini sezaman.", words: ["smell"], answers: ["I smell a flower."] },
      { prompt: "Kecha u (ayol) oshxonada g'alati narsaning hidini sezdi.", words: ["smell", "strange"], answers: ["She smelled something strange in the kitchen yesterday."] },
      { prompt: "Bu kimyoviy moddalar.", words: ["chemicals"], answers: ["These are chemicals."] },
      { prompt: "Laboratoriyada g'alati kimyoviy moddalar bor edi.", words: ["strange", "chemicals", "laboratory"], answers: ["There were strange chemicals in the laboratory."] },
      { prompt: "Ertaga siz bu g'alati kimyoviy moddalarning hidini sezasiz.", words: ["smell", "strange", "chemicals"], answers: ["You will smell these strange chemicals tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men yangi o'yin yarataman.", words: ["create"], answers: ["I create a new game."] },
      { prompt: "U (erkak) kecha yangi dastur yaratdi.", words: ["create"], answers: ["He created a new program yesterday."] },
      { prompt: "Nima yaratyapsiz?", words: ["creating"], answers: ["What are you creating?"] },
      { prompt: "O'tgan kecha dadam nima yaratayotgan edi?", words: ["creating"], answers: ["What was my dad creating last night?"] },
      { prompt: "Ular qanday yangi narsa yaratayotgan edi?", words: ["creating"], answers: ["What new thing were they creating?"] },
      { prompt: "Qiz qanday g'alati narsa yaratayotgan edi?", words: ["strange", "creating"], answers: ["What strange thing was the girl creating?"] },
      { prompt: "Opangiz laboratoriyada qanday dahshatli narsa yaratayotgan edi?", words: ["terrible", "laboratory"], answers: ["What terrible thing was your sister creating in the laboratory?"] },
      { prompt: "Ertaga biz qanday qiziqarli narsa yaratamiz?", words: ["fun", "create"], answers: ["What fun thing will we create tomorrow?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu yomonroq.", words: ["worse"], answers: ["This is worse."] },
      { prompt: "Bugun ob-havo kechagidan yomonroq.", words: ["worse"], answers: ["The weather is worse today than yesterday."] },
      { prompt: "Bu yanada yomonroq.", words: ["even worse"], answers: ["This is even worse."] },
      { prompt: "Mening xonam sening xonangdan ham yomonroq.", words: ["even worse"], answers: ["My room is even worse than your room."] },
      { prompt: "Bu film men kecha ko'rgan filmdan ham yomonroq edi.", words: ["even worse"], answers: ["This film was even worse than the one I saw yesterday."] },
      { prompt: "Bugungi ovoz o'tgan kechagi ovozdan ham yomonroq.", words: ["even worse"], answers: ["Today's noise is even worse than the one from last night."] },
      { prompt: "Bu dahshatli hid men laboratoriyada sezgan hiddan ham yomonroq edi.", words: ["terrible", "even worse"], answers: ["This terrible smell was even worse than the one I smelled in the laboratory."] },
      { prompt: "Ertaga ob-havo bugungidan ham yomonroq bo'ladi.", words: ["even worse"], answers: ["The weather will be even worse tomorrow than today."] },
      { prompt: "Bu ovoz Dilnoza (ayol) oldingi kecha eshitgan ovozdan ham yomonroq edi.", words: ["even worse", "night before"], answers: ["This noise was even worse than the one Dilnoza heard the night before."] }
    ]
  },
  {
    items: [
      { prompt: "Bu maxluq.", words: ["monster"], answers: ["This is a monster."] },
      { prompt: "Men bu maxluqni o'ldirmoqchi emasman.", words: ["monster", "kill"], answers: ["I am not going to kill this monster."] },
      { prompt: "U (ayol) ertaga kelmoqchi.", answers: ["She is going to come tomorrow."] },
      { prompt: "Agar yomg'ir yog'sa-chi?", answers: ["What if it rains?"] },
      { prompt: "Agar siz kech qolsangiz-chi?", words: ["late"], answers: ["What if you are late?"] },
      { prompt: "Agar eshik qulflangan bo'lsa-chi?", words: ["locked"], answers: ["What if the door is locked?"] },
      { prompt: "Siz bu hasharotni o'ldirmoqchimisiz?", words: ["kill"], answers: ["Are you going to kill this bug?"] },
      { prompt: "Agar bu maxluq bizni ko'rsa-chi?", words: ["monster"], answers: ["What if this monster sees us?"] },
      { prompt: "Agar ular ertaga kelmasa-chi?", answers: ["What if they don't come tomorrow?"] },
      { prompt: "Agar maxluq bizni o'ldirmoqchi bo'lsa-chi?", words: ["monster", "kill"], answers: ["What if the monster is going to kill us?"] },
      { prompt: "Kecha biz uyga qaytmoqchi edik, lekin yomg'ir yog'di.", answers: ["We were going to go back home yesterday, but it rained."] },
      { prompt: "Agar dadam laboratoriyada g'azablanmoqchi bo'lsa-chi?", words: ["angry", "laboratory"], answers: ["What if my dad is going to be angry in the laboratory?"] }
    ]
  },
  {
    items: [
      { prompt: "Men ishlashim kerak.", answers: ["I have to work."] },
      { prompt: "U (erkak) bugun biror narsa qilishi kerak.", answers: ["He has to do something today."] },
      { prompt: "Kecha biz uyda qolishimiz kerak edi.", answers: ["We had to stay at home yesterday."] },
      { prompt: "Ertaga siz erta turishingiz kerak.", answers: ["You will have to get up early tomorrow."] },
      { prompt: "Men biror narsa qilishim kerak edi, lekin kech qoldim.", words: ["late"], answers: ["I had to do something, but I was late."] },
      { prompt: "Nega sen hozir ketishing kerak?", answers: ["Why do you have to leave now?"] },
      { prompt: "Sizga bu loyihani ertaga tugatish kerakmi?", words: ["project"], answers: ["Do you have to finish this project tomorrow?"] },
      { prompt: "Dilnoza (ayol) laboratoriyadan chiqib ketish uchun biror narsa qilishi kerak edi.", words: ["laboratory"], answers: ["Dilnoza had to do something to leave the laboratory."] }
    ]
  },
  {
    items: [
      { prompt: "Yordam so'rab baqiring.", answers: ["Shout for help."] },
      { prompt: "Men yordam so'rab baqirmayman.", answers: ["I don't shout for help."] },
      { prompt: "O'tgan kecha bola yordam so'rab baqirdi.", answers: ["The boy shouted for help last night."] },
      { prompt: "Agar siz xavotirlansangiz, yordam so'rab baqirishingiz mumkin.", words: ["nervous"], answers: ["If you feel nervous, you can shout for help."] }
    ]
  },
  {
    items: [
      { prompt: "Chiroqni yoqing.", answers: ["Turn on the light."] },
      { prompt: "Men chiroqlarni yoqaman.", words: ["lights"], answers: ["I turn on the lights."] },
      { prompt: "Bola xonaga yugurib kirdi.", answers: ["The boy ran into the room."] },
      { prompt: "Kecha dadam xonaga yugurib kirdi va chiroqlarni yoqdi.", words: ["lights"], answers: ["My dad ran into the room and turned on the lights yesterday."] },
      { prompt: "Agar xona qorong'i bo'lsa, chiroqlarni yoqing.", words: ["dark", "lights"], answers: ["If the room is dark, turn on the lights."] },
      { prompt: "Ertaga siz xonaga yugurib kirasiz va chiroqlarni yoqasiz.", words: ["lights"], answers: ["You will run into the room and turn on the lights tomorrow."] },
      { prompt: "Opam yordam so'rab baqirganida, men xonaga yugurib kirdim.", words: ["help"], answers: ["When my sister shouted for help, I ran into the room."] },
      { prompt: "Ular qorong'i laboratoriyaga yugurib kirishdi va chiroqlarni yoqishdi.", words: ["dark", "laboratory"], answers: ["They ran into the dark laboratory and turned on the lights."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening sirim.", words: ["secret"], answers: ["This is my secret."] },
      { prompt: "Biz bu sirni bilib oldik.", words: ["learn", "secret"], answers: ["We learned this secret."] },
      { prompt: "Siz charchagan bo'lsangiz kerak.", answers: ["You must have been tired."] },
      { prompt: "U (ayol) buni bilgan bo'lsa kerak.", answers: ["She must have known this."] },
      { prompt: "Ular eshikni qulflagan bo'lsa kerak.", words: ["lock"], answers: ["They must have locked the door."] },
      { prompt: "O'tgan kecha yomg'ir yoqqan bo'lsa kerak.", answers: ["It must have rained last night."] },
      { prompt: "Dadam mening sirimni bilib olgan bo'lsa kerak.", words: ["learn", "secret"], answers: ["My dad must have learned my secret."] },
      { prompt: "Bolalar zinadan pastga tushgan bo'lsa kerak, chunki chiroq yoniq.", answers: ["The children must have walked down the stairs because the light is on."] },
      { prompt: "Siz laboratoriyada g'alati kimyoviy moddalarni sezgan bo'lsangiz kerak.", words: ["smell", "chemicals"], answers: ["You must have smelled strange chemicals in the laboratory."] },
      { prompt: "Dilnoza (ayol) men haqimdagi sirni bilib olgan bo'lsa kerak, chunki u menga hech narsa demadi.", words: ["learn", "secret"], answers: ["Dilnoza must have learned the secret about me because she didn't say anything to me."] }
    ]
  },
  {
    items: [
      { prompt: "Men harakat qilaman.", answers: ["I try."] },
      { prompt: "U (erkak) eshikni ochishga harakat qildi.", answers: ["He tried to open the door."] },
      { prompt: "Biz maxluqni ko'rishga harakat qilmadik.", words: ["monster"], answers: ["We didn't try to see the monster."] },
      { prompt: "Ular bizni o'ldirishga harakat qilishdi.", words: ["kill"], answers: ["They tried to kill us."] },
      { prompt: "Ertaga men bu loyihani tugatishga harakat qilaman.", words: ["project"], answers: ["I will try to finish this project tomorrow."] },
      { prompt: "Kecha maxluq laboratoriyadan chiqib ketishga harakat qildi, lekin eshik qulflangan edi.", words: ["monster", "locked"], answers: ["The monster tried to leave the laboratory yesterday, but the door was locked."] }
    ]
  },
  {
    items: [
      { prompt: "Buni nazarda tutyapsizmi?", words: ["mean"], answers: ["You mean this?"] },
      { prompt: "Siz o'sha eshikni nazarda tutyapsizmi?", words: ["mean"], answers: ["You mean that door?"] },
      { prompt: "Siz ertaga kelmasligingizni nazarda tutyapsizmi?", words: ["mean"], answers: ["You mean you won't come tomorrow?"] },
      { prompt: "Siz laboratoriyada nima bo'lganini nazarda tutyapsizmi?", words: ["mean", "laboratory"], answers: ["You mean what happened in the laboratory?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu chiroyli qo'g'irchoq.", words: ["pretty", "doll"], answers: ["This is a pretty doll."] },
      { prompt: "Qiz qo'lida qo'g'irchoq ushlab turardi.", words: ["doll"], answers: ["The girl had a doll in her hands."] },
      { prompt: "Kecha men do'konda chiroyli qo'g'irchoq ko'rdim.", words: ["pretty", "doll"], answers: ["I saw a pretty doll in the shop yesterday."] },
      { prompt: "Dadam qo'llarida katta quti ushlab turardi.", words: ["hands"], answers: ["My dad had a big box in his hands."] },
      { prompt: "Ertaga siz qo'llaringizda chiroyli gullar ushlab turasiz.", words: ["pretty", "hands"], answers: ["Tomorrow you will have pretty flowers in your hands."] }
    ]
  },
  {
    items: [
      { prompt: "Men kulaman.", words: ["laugh"], answers: ["I laugh."] },
      { prompt: "Bolalar kuldi.", words: ["laugh"], answers: ["The children laughed."] },
      { prompt: "Bu kulgi.", words: ["laugh"], answers: ["This is a laugh."] },
      { prompt: "Bu ovoz endi qo'rqinchli emas.", words: ["anymore"], answers: ["This noise isn't scary anymore."] },
      { prompt: "Bu ovoz endi unchalik yovuz eshitilmaydi.", words: ["evil", "sound"], answers: ["This noise doesn't sound so evil anymore."] },
      { prompt: "Kecha ularning kulgisi endi unchalik yovuz eshitilmadi.", words: ["laugh", "evil"], answers: ["Their laugh didn't sound so evil anymore yesterday."] },
      { prompt: "U (erkak) endi kulmaydi, chunki u xavotirlanyapti.", words: ["laugh", "nervous"], answers: ["He doesn't laugh anymore because he feels nervous."] },
      { prompt: "Qo'g'irchoq kuldi va bu ovoz endi unchalik dahshatli eshitilmadi.", words: ["doll", "terrible"], answers: ["The doll laughed and the noise didn't sound so terrible anymore."] }
    ]
  },
  {
    items: [
      { prompt: "Bugun mening tug'ilgan kunim.", words: ["birthday"], answers: ["Today is my birthday."] },
      { prompt: "Men bu sovg'ani dugonam uchun yasadim.", words: ["made"], answers: ["I made this gift for my friend."] },
      { prompt: "Ertaga biz opamning tug'ilgan kuni uchun tort yasaymiz.", words: ["birthday"], answers: ["Tomorrow we will make a cake for my sister's birthday."] },
      { prompt: "Kecha u (ayol) dadasining tug'ilgan kuni uchun qo'g'irchoq yasadi.", words: ["doll", "birthday"], answers: ["Yesterday she made a doll for her dad's birthday."] },
      { prompt: "Siz tug'ilgan kuningiz uchun nima yasadingiz?", words: ["birthday"], answers: ["What did you make for your birthday?"] },
      { prompt: "Men bu chiroyli qo'g'irchoqni sening tug'ilgan kuning uchun yasamadim.", words: ["pretty", "doll", "birthday"], answers: ["I didn't make this pretty doll for your birthday."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni sizga bermoqchiman.", answers: ["I want to give it to you."] },
      { prompt: "O'shanda men sizga sovg'a bermoqchi edim.", words: ["then"], answers: ["I wanted to give you a gift then."] },
      { prompt: "U (ayol) o'shanda menga kitob bermoqchi edi, ammo men kech qoldim.", words: ["then", "late"], answers: ["She wanted to give me a book then, but I was late."] },
      { prompt: "Ular ertaga bizga yangi qo'g'irchoq bermoqchi.", words: ["doll"], answers: ["They want to give us a new doll tomorrow."] },
      { prompt: "Men o'shanda sizga bu qo'g'irchoqni bermoqchi edim, lekin siz yo'q edingiz.", words: ["doll", "then"], answers: ["I wanted to give you this doll then, but you weren't there."] }
    ]
  },
  {
    items: [
      { prompt: "Siz uni olishingiz mumkin.", answers: ["You can have it."] },
      { prompt: "Endi siz bu kitobni olishingiz mumkin.", answers: ["Now you can have this book."] },
      { prompt: "Kecha men bu qo'g'irchoqni ololmadim, ammo endi uni olishim mumkin.", words: ["doll"], answers: ["I couldn't have this doll yesterday, but now I can have it."] }
    ]
  },
  {
    items: [
      { prompt: "Umid qilamanki, sizga bu shahar yoqadi.", words: ["hope"], answers: ["I hope you like this city."] },
      { prompt: "Menga bu yoqadi.", answers: ["I like it."] },
      { prompt: "Umid qilamanki, ertaga ob-havo yaxshi bo'ladi.", words: ["hope"], answers: ["I hope the weather will be good tomorrow."] },
      { prompt: "Umid qilamanki, ular kecha bu sovg'ani yoqtirishdi.", words: ["hope"], answers: ["I hope they liked it yesterday."] },
      { prompt: "Umid qilamanki, dugonamga bu qo'g'irchoq yoqadi, chunki men uni uning tug'ilgan kuni uchun yasadim.", words: ["hope", "doll", "birthday"], answers: ["I hope my friend likes this doll because I made it for her birthday."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
