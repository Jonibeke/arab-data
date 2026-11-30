const mashq = [
  {
    items: [
      { prompt: "Bu shafqatsiz sher.", words: ["cruel", "lion"], answers: ["This is a cruel lion."] },
      { prompt: "Shafqatsiz quyon o'rmonda yashamaydi.", words: ["cruel", "rabbit"], answers: ["The cruel rabbit doesn't live in the forest."] },
      { prompt: "Ertaga shafqatsiz qirol bizning shaharga keladi.", words: ["cruel", "king"], answers: ["A cruel king will come to our city tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men shaharda yashayman.", answers: ["I live in the city."] },
      { prompt: "Hayvonlar o'rmonda yashaydi.", words: ["animal", "forest"], answers: ["Animals live in the forest."] },
      { prompt: "O'tgan yili ular katta uyda yashashdi.", answers: ["They lived in a big house last year."] },
      { prompt: "Sher quduqda yashamaydi, u o'rmonda yashaydi.", words: ["well"], answers: ["The lion doesn't live in the well; he lives in the forest."] }
    ]
  },
  {
    items: [
      { prompt: "Har kuni men suv ichaman.", words: ["every day"], answers: ["I drink water every day."] },
      { prompt: "Bu yerda har kuni yomg'ir yog'adi.", words: ["every day"], answers: ["It rains here every day."] },
      { prompt: "Har kuni bitta hayvon quduqqa keladi.", words: ["each day", "well"], answers: ["Each day one animal comes to the well."] },
      { prompt: "Har kuni u (ayol) bitta quyonni ko'radi.", words: ["every day"], answers: ["She sees one rabbit every day."] },
      { prompt: "O'tgan yili sher har kuni o'rmonda yurardi.", words: ["every day"], answers: ["Last year the lion walked in the forest every day."] }
    ]
  },
  {
    items: [
      { prompt: "Sher hayvonni o'ldirdi.", words: ["kill"], answers: ["The lion killed an animal."] },
      { prompt: "Men hech kimni o'ldirmayman.", words: ["kill"], answers: ["I don't kill anyone."] },
      { prompt: "Kecha sher quyonni o'ldirmadi.", words: ["kill", "rabbit"], answers: ["The lion didn't kill the rabbit yesterday."] },
      { prompt: "Ertaga u (erkak) bizni o'ldiradi.", words: ["kill"], answers: ["He will kill us tomorrow."] },
      { prompt: "Men sher quyonni o'ldirishini xohlamayman.", words: ["kill"], answers: ["I don't want the lion to kill the rabbit."] },
      { prompt: "Agar siz kelmasangiz, men sizni o'ldiraman.", words: ["kill"], answers: ["If you don't come, I will kill you."] }
    ]
  },
  {
    items: [
      { prompt: "Men non yeyman.", words: ["eat"], answers: ["I eat bread."] },
      { prompt: "Quyon sabzi yemaydi.", words: ["eat", "rabbit"], answers: ["The rabbit doesn't eat carrots."] },
      { prompt: "Sher go'sht yedi.", words: ["ate"], answers: ["The lion ate meat."] },
      { prompt: "Bugun sher nima yedi?", words: ["eat"], answers: ["What did the lion eat today?"] },
      { prompt: "Kecha biz o'rmonda hech narsa yemadik.", words: ["eat", "forest"], answers: ["We didn't eat anything in the forest yesterday."] },
      { prompt: "Har kuni u (erkak) juda ko'p non yer edi.", words: ["ate"], answers: ["He ate a lot of bread every day."] },
      { prompt: "Agar siz uni yemasangiz, u xavfsiz bo'ladi.", words: ["eat", "safe"], answers: ["If you don't eat it, it will be safe."] }
    ]
  },
  {
    items: [
      { prompt: "Quduqda juda ko'p suv bor.", words: ["well", "water"], answers: ["There is a lot of water in the well."] },
      { prompt: "Kecha o'rmonda juda ko'p hayvonlarni ko'rdim.", words: ["animal"], answers: ["I saw a lot of animals in the forest yesterday."] },
      { prompt: "Hozir bu shaharda juda ko'p odam yo'q.", answers: ["There aren't a lot of people in this city now."] }
    ]
  },
  {
    items: [
      { prompt: "Men sherdan qo'rqaman.", words: ["afraid"], answers: ["I am afraid of the lion."] },
      { prompt: "Quyon qo'rqmaydi.", words: ["afraid", "rabbit"], answers: ["The rabbit isn't afraid."] },
      { prompt: "Siz qorong'ulikdan qo'rqasizmi?", words: ["afraid"], answers: ["Are you afraid of the dark?"] },
      { prompt: "Kecha biz o'rmonda qo'rqdik.", words: ["afraid"], answers: ["We were afraid in the forest yesterday."] },
      { prompt: "Hayvonlar sherdan qo'rqishardi.", words: ["animal", "afraid"], answers: ["The animals were afraid of the lion."] },
      { prompt: "Ular quduqdan qo'rqmaydi.", words: ["afraid", "well"], answers: ["They aren't afraid of the well."] },
      { prompt: "Men sher meni o'ldirishidan qo'rqaman.", words: ["afraid", "kill"], answers: ["I am afraid the lion will kill me."] },
      { prompt: "Men sher bizga hujum qilishidan qo'rqmayman.", words: ["afraid", "attack"], answers: ["I am not afraid the lion will attack us."] },
      { prompt: "Hayvonlar ertaga sher ularning barchasini o'ldirishidan qo'rqishadi.", words: ["animal", "afraid"], answers: ["The animals are afraid the lion will kill them all tomorrow."] },
      { prompt: "Men sher meni o'ldirishidan qo'rqdim, shuning uchun yashirindim.", words: ["afraid", "kill"], answers: ["I was afraid the lion would kill me, so I hid."] },
      { prompt: "Quyon sher ularni yeyishidan qo'rqardi.", words: ["afraid", "eat"], answers: ["The rabbit was afraid the lion would eat them."] },
      { prompt: "O'sha kuni biz sher bizni o'rmonda ovlashidan qo'rqdik.", words: ["afraid", "hunt"], answers: ["That day we were afraid the lion would hunt us in the forest."] },
      { prompt: "Boshqa odamlar ayiq ularning barchasini ovlashidan qo'rqishardi.", words: ["afraid", "hunt"], answers: ["The other people were afraid the bear would hunt them all."] }
    ]
  },
  {
    items: [
      { prompt: "Boshqa quyon o'rmonda yashaydi.", words: ["other"], answers: ["The other rabbit lives in the forest."] },
      { prompt: "Boshqa hayvonlar qo'rqmaydi.", words: ["other", "afraid"], answers: ["The other animals aren't afraid."] },
      { prompt: "Bu quyon uyda, boshqa quyon esa o'rmonda.", words: ["other"], answers: ["This rabbit is at home, and the other rabbit is in the forest."] },
      { prompt: "Qolgan barcha hayvonlar xavfsiz edi.", words: ["safe"], answers: ["All the other animals were safe."] },
      { prompt: "Qolgan barcha odamlar ertaga bizning oldimizga keladi.", answers: ["All the other people will come to us tomorrow."] },
      { prompt: "Qolgan barcha quyonlar kecha o'rmonda o'ynadi.", answers: ["All the other rabbits played in the forest yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Men senga haqiqatni aytaman.", words: ["tell"], answers: ["I tell you the truth."] },
      { prompt: "Quyon sherga hech narsa aytmadi.", words: ["tell", "lion"], answers: ["The rabbit didn't tell the lion anything."] },
      { prompt: "Hayvonlar sherga o'z rejasini aytishdi.", words: ["told", "plan"], answers: ["The animals told the lion their plan."] },
      { prompt: "Ertaga men sizga hammasini aytaman.", words: ["tell"], answers: ["I will tell you everything tomorrow."] },
      { prompt: "Quyon sherga quduqqa qarashni aytdi.", words: ["told", "look"], answers: ["The rabbit told the lion to look in the well."] },
      { prompt: "Men bu hayvonga o'rmondagi sherdan qo'rqmaslikni aytdim.", words: ["told", "afraid"], answers: ["I told this animal not to be afraid of the lion in the forest."] }
    ]
  },
  {
    items: [
      { prompt: "Keling, kelishuv tuzaylik.", answers: ["Let's make a deal."] },
      { prompt: "Ertaga men sher bilan kelishuv tuzaman.", words: ["deal"], answers: ["I will make a deal with the lion tomorrow."] },
      { prompt: "Quyon kecha sher bilan kelishuv tuzmadi.", words: ["deal", "rabbit"], answers: ["The rabbit didn't make a deal with the lion yesterday."] },
      { prompt: "Keling, hayvonlar bilan yangi kelishuv tuzmaylik.", words: ["deal", "animal"], answers: ["Let's not make a new deal with the animals."] },
      { prompt: "Agar siz kelishuv tuzsangiz, men sizning oldingizga kelaman.", words: ["deal"], answers: ["If you make a deal, I will come to you."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizga va'da beraman.", words: ["promise"], answers: ["I promise you."] },
      { prompt: "U (ayol) ertaga kelishga va'da beradi.", words: ["promise"], answers: ["She promises to come tomorrow."] },
      { prompt: "Men hech kimni o'ldirmaslikka va'da beraman.", words: ["promise", "kill"], answers: ["I promise not to kill anyone."] },
      { prompt: "Sher faqat bitta hayvonni yeyishga va'da berdi.", words: ["promise", "only"], answers: ["The lion promised to eat only one animal."] },
      { prompt: "Quyon har kuni sherning oldiga kelishga va'da bermadi.", words: ["promise", "rabbit"], answers: ["The rabbit didn't promise to come to the lion every day."] },
      { prompt: "Biz bu quduqni hech qachon tark etmaslikka va'da beramiz.", words: ["promise", "never"], answers: ["We promise never to leave this well."] },
      { prompt: "Kecha siz bizning oldimizga kelishga va'da berdingizmi?", words: ["promise"], answers: ["Did you promise to come to us yesterday?"] },
      { prompt: "Agar men tez kelsam, hech kimni o'ldirmaslikka va'da berasizmi?", words: ["promise", "kill"], answers: ["If I come quickly, will you promise not to kill anyone?"] },
      { prompt: "Men kelasi yil sizning o'rmoningizda yashashga va'da bermayman.", words: ["promise"], answers: ["I don't promise to live in your forest next year."] },
      { prompt: "Agar siz har hafta faqat bitta qushni ovlashga va'da bersangiz, men sizga yordam beraman.", words: ["promise", "only"], answers: ["If you promise to hunt only one bird each week, I will help you."] }
    ]
  },
  {
    items: [
      { prompt: "Agar yomg'ir yog'sa, biz uyda qolamiz.", answers: ["If it rains, we will stay at home."] },
      { prompt: "Agar siz kelsangiz, men xursand bo'laman.", words: ["happy"], answers: ["If you come, I will be happy."] },
      { prompt: "Agar quyon kelmasa, sher g'azablanadi.", words: ["angry", "rabbit"], answers: ["If the rabbit doesn't come, the lion will be angry."] },
      { prompt: "Agar sher o'rmonda bo'lsa, biz u yerga bormaymiz.", words: ["forest"], answers: ["If the lion is in the forest, we won't go there."] },
      { prompt: "Agar siz har kuni kelsangiz, men sizni o'ldirmayman.", words: ["every day", "kill"], answers: ["If you come every day, I won't kill you."] },
      { prompt: "Agar hayvonlar har kuni kelmasa, sher ularning barchasini o'ldiradi.", words: ["animal", "kill"], answers: ["If the animals don't come every day, the lion will kill them all."] },
      { prompt: "Agar men sizning oldingizga kelmasam, siz meni o'ldirasizmi?", words: ["kill"], answers: ["If I don't come to you, will you kill me?"] },
      { prompt: "Agar bu reja yaxshi bo'lsa, hayvonlar xavfsiz bo'lishadi.", words: ["plan", "safe"], answers: ["If this plan is good, the animals will be safe."] },
      { prompt: "Agar sher quduqqa qarasa, u o'z yuzini ko'radi.", words: ["own", "face"], answers: ["If the lion looks in the well, he will see his own face."] },
      { prompt: "Agar siz sherga haqiqatni aytsangiz, u rozi bo'ladi.", words: ["tell", "agree"], answers: ["If you tell the lion the truth, he will agree."] },
      { prompt: "Agar quyon sherni quduqqa boshlab borsa, sher sakraydi.", words: ["lead", "jump"], answers: ["If the rabbit leads the lion to the well, the lion will jump."] },
      { prompt: "Agar siz bugun kech qolsangiz, men sizni kutmayman.", words: ["late", "wait"], answers: ["If you are late today, I won't wait for you."] },
      { prompt: "Agar ular o'rmonda sherdan yashirinsa, sher ularni topa olmaydi.", words: ["hide"], answers: ["If they hide from the lion in the forest, the lion can't find them."] },
      { prompt: "Agar quyon sekin ketsa va kech yetib kelsa, sher g'azablanadi.", words: ["slowly", "arrive"], answers: ["If the rabbit goes slowly and arrives late, the lion will be angry."] },
      { prompt: "Agar siz har kuni bu o'rmonga kelmasangiz, men ertasi kuni sizlarning barchangizni ovlashga va'da beraman.", words: ["promise", "hunt"], answers: ["If you don't come to this forest every day, I promise to hunt all of you the next day."] }
    ]
  },
  {
    items: [
      { prompt: "Bizdan bittamiz sherdan qo'rqmaydi.", words: ["afraid"], answers: ["One of us isn't afraid of the lion."] },
      { prompt: "Barchangiz xavfsizsiz.", words: ["safe"], answers: ["All of you are safe."] },
      { prompt: "Kecha sizlardan bittangiz quduqqa qaradi.", words: ["well"], answers: ["One of you looked in the well yesterday."] },
      { prompt: "Men sizlarning barchangizni o'rmonda ko'rdim.", words: ["forest"], answers: ["I saw all of you in the forest."] },
      { prompt: "Agar bizdan bittamiz kelmasa, sher barchamizni o'ldiradi.", words: ["kill"], answers: ["If one of us doesn't come, the lion will kill all of us."] }
    ]
  },
  {
    items: [
      { prompt: "Ertaga men sizning oldingizga kelaman.", answers: ["I will come to you tomorrow."] },
      { prompt: "Kelasi hafta sher bizning oldimizga kelmaydi.", answers: ["The lion won't come to us next week."] },
      { prompt: "Ertaga quyon sherning oldiga keladi.", words: ["rabbit"], answers: ["The rabbit will come to the lion tomorrow."] },
      { prompt: "Ertaga ular bizning oldimizga keladimi?", answers: ["Will they come to us tomorrow?"] },
      { prompt: "Ertaga sherning oldiga kim keladi?", answers: ["Who will come to the lion tomorrow?"] },
      { prompt: "Ertaga hayvonlardan biri sherning oldiga keladi.", words: ["animal"], answers: ["One of the animals will come to the lion tomorrow."] },
      { prompt: "Ertaga bizning oldimizga kim kelmaydi?", answers: ["Who won't come to us tomorrow?"] },
      { prompt: "Agar yomg'ir yog'masa, ertaga hayvonlar bizning oldimizga kelishadi.", words: ["animal"], answers: ["If it doesn't rain, the animals will come to us tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Siz kelishingiz shart emas.", answers: ["You don't have to come."] },
      { prompt: "Hozir men ketishim shart emas.", answers: ["I don't have to go now."] },
      { prompt: "Bugun u (erkak) ishlashi shart emas.", answers: ["He doesn't have to work today."] },
      { prompt: "Quyon sherning oldiga borishi shart emas.", words: ["rabbit"], answers: ["The rabbit doesn't have to go to the lion."] },
      { prompt: "Hayvonlar har kuni quduqqa kelishi shart emas.", words: ["animal", "every day"], answers: ["The animals don't have to come to the well every day."] },
      { prompt: "Kecha biz o'rmonda ovlashimiz shart emas edi.", words: ["hunt"], answers: ["We didn't have to hunt in the forest yesterday."] },
      { prompt: "Ertaga sen sherdan qo'rqishing shart bo'lmaydi.", words: ["afraid"], answers: ["You won't have to be afraid of the lion tomorrow."] },
      { prompt: "Hozir u (ayol) quduqqa sakrashi shart emas.", words: ["jump"], answers: ["She doesn't have to jump into the well now."] },
      { prompt: "Agar quyon kelsa, sher hech kimni o'ldirishi shart bo'lmaydi.", words: ["kill"], answers: ["If the rabbit comes, the lion won't have to kill anyone."] },
      { prompt: "Shunda hayvonlar o'rmonda yashirinishi shart bo'lmaydi.", words: ["hide"], answers: ["Then the animals won't have to hide in the forest."] }
    ]
  },
  {
    items: [
      { prompt: "Sher o'rmonda ov qiladi.", words: ["hunt"], answers: ["The lion hunts in the forest."] },
      { prompt: "Kecha biz quyonni ovlamadik.", words: ["hunt"], answers: ["We didn't hunt a rabbit yesterday."] },
      { prompt: "Ertaga ular quduq yonida hayvonlarni ovlaydi.", words: ["hunt"], answers: ["They will hunt animals near the well tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Bu reja yaxshi eshitiladi.", words: ["plan", "sound"], answers: ["This plan sounds good."] },
      { prompt: "Kecha bu fikr menga qiziq tuyuldi.", words: ["sound"], answers: ["The idea sounded interesting to me yesterday."] },
      { prompt: "Sherning ovozi shafqatsiz tuyuladi.", words: ["sound", "cruel"], answers: ["The lion's voice sounds cruel."] },
      { prompt: "Bu reja menga puxta o'ylangandek tuyulmadi.", words: ["plan"], answers: ["This plan didn't sound well thought out to me."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) rozi bo'ldi.", words: ["agree"], answers: ["He agreed."] },
      { prompt: "Men sizning rejangizga rozi emasman.", words: ["agree", "plan"], answers: ["I don't agree with your plan."] },
      { prompt: "Kecha sher bilan quyon kelishuvga rozi bo'lishdi.", words: ["agree", "deal"], answers: ["The lion and the rabbit agreed to the deal yesterday."] },
      { prompt: "Men qo'rqdim, shuning uchun uyda qoldim.", words: ["afraid"], answers: ["I was afraid, so I stayed at home."] },
      { prompt: "Sher g'azablandi, shuning uchun quyon sekin gapirdi.", words: ["angry", "slowly"], answers: ["The lion was angry, so the rabbit spoke slowly."] },
      { prompt: "Sher rejaga rozi bo'ldi, shuning uchun u hech kimni o'ldirmadi.", words: ["agree", "plan"], answers: ["The lion agreed to the plan, so he didn't kill anyone."] }
    ]
  },
  {
    items: [
      { prompt: "Men ham sherdan qo'rqaman.", words: ["also", "afraid"], answers: ["I am also afraid of the lion."] },
      { prompt: "Ular ham ertaga biz bilan kelishadi.", words: ["also"], answers: ["They will also come with us tomorrow."] },
      { prompt: "Kecha u (ayol) suv ham ichdi.", words: ["also"], answers: ["She also drank water yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Ertasi kuni quyon quduqqa keldi.", words: ["next day", "rabbit"], answers: ["The next day the rabbit came to the well."] },
      { prompt: "Shundan keyin sher g'azablandi.", words: ["angry"], answers: ["After that the lion was angry."] },
      { prompt: "Ertasi kuni hayvonlar o'rmonda yurishmadi.", words: ["next day"], answers: ["The next day the animals didn't walk in the forest."] },
      { prompt: "Shundan keyin men u (erkak) bilan gaplashmadim.", answers: ["After that I didn't talk to him."] },
      { prompt: "Sher quduqqa sakradi va shundan keyin hech kim uni ko'rmadi.", words: ["jump"], answers: ["The lion jumped into the well, and after that nobody saw him."] }
    ]
  },
  {
    instruction: "«so that» bog'lovchisi bilan gap tuzing.",
    items: [
      { prompt: "Biz sekin gapiramiz, shunda siz bizni tushuna olasiz.", words: ["slowly"], answers: ["We speak slowly so that you can understand us."] },
      { prompt: "Ertaga men erta kelaman, shunda sizga yordam bera olaman.", answers: ["I will come early tomorrow so that I can help you."] },
      { prompt: "Quyon quduq oldida kutdi, shunda sher uni ko'ra oldi.", words: ["rabbit", "wait"], answers: ["The rabbit waited by the well so that the lion could see him."] },
      { prompt: "Hayvonlar sherning oldiga kelishdi, shunda u ularni yeya oldi.", words: ["eat"], answers: ["The animals came to the lion so that he could eat them."] },
      { prompt: "Biz puxta reja tuzdik, shunda barcha hayvonlar xavfsiz bo'la oldi.", words: ["plan", "safe"], answers: ["We made a good plan so that all the animals could be safe."] },
      { prompt: "Sher quduqqa qaradi, shunda u suvda boshqa sherni ko'ra oldi.", words: ["other"], answers: ["The lion looked in the well so that he could see the other lion in the water."] },
      { prompt: "Sher faqat bitta hayvonni yeydi, shunda boshqa hayvonlar o'rmonda yashay oladi.", words: ["only", "other"], answers: ["The lion eats only one animal so that the other animals can live in the forest."] },
      { prompt: "Quyon sherni quduqqa boshlab bordi, shunda sher o'z yuzini ko'ra oldi.", words: ["led", "own"], answers: ["The rabbit led the lion to the well so that the lion could see his own face."] },
      { prompt: "Har kuni bitta hayvon sherning oldiga bordi, shunda qolgan hayvonlar xavfsiz bo'la oldi.", words: ["safe"], answers: ["Every day one animal went to the lion so that all the other animals could be safe."] },
      { prompt: "Shundan keyin har kuni bitta hayvon quduqqa bordi, shunda quyon uni ko'ra oldi.", words: ["well", "rabbit"], answers: ["Each day after that, one animal went to the well so that the rabbit could see it."] }
    ]
  },
  {
    items: [
      { prompt: "Ertaga men maktabga boraman.", answers: ["I will go to school tomorrow."] },
      { prompt: "Kecha biz o'rmonga bordik.", words: ["went"], answers: ["We went to the forest yesterday."] },
      { prompt: "Kecha quyon sherning oldiga bormadi.", words: ["rabbit"], answers: ["The rabbit didn't go to the lion yesterday."] },
      { prompt: "Bugun sening navbating.", words: ["turn"], answers: ["It's your turn today."] },
      { prompt: "Kecha mening navbatim edi.", words: ["turn"], answers: ["It was my turn yesterday."] },
      { prompt: "Ertaga quyonning navbati keladi.", words: ["turn", "rabbit"], answers: ["Tomorrow it will be the rabbit's turn."] },
      { prompt: "Kecha kimning navbati edi?", words: ["turn"], answers: ["Whose turn was it yesterday?"] },
      { prompt: "Ertaga sherning oldiga borish navbati menga keladi.", words: ["turn"], answers: ["Tomorrow it will be my turn to go to the lion."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yer xavfsiz.", words: ["safe"], answers: ["It is safe here."] },
      { prompt: "Hayvonlar o'rmonda xavfsiz emas edi.", words: ["safe", "animal"], answers: ["The animals weren't safe in the forest."] },
      { prompt: "Ertaga bizning shahar xavfsiz bo'ladi.", words: ["safe"], answers: ["Our city will be safe tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Nihoyat, men uyga keldim.", words: ["finally"], answers: ["Finally, I came home."] },
      { prompt: "Nihoyat ular quduqni topishdi.", words: ["finally", "well"], answers: ["Finally they found the well."] },
      { prompt: "Nihoyat, siz bizga haqiqatni aytdingiz.", words: ["finally"], answers: ["Finally, you told us the truth."] }
    ]
  },
  {
    items: [
      { prompt: "Quyon sekin yuradi.", words: ["slowly", "rabbit"], answers: ["The rabbit walks slowly."] },
      { prompt: "Sher jahl bilan gapirdi.", words: ["angrily"], answers: ["The lion spoke angrily."] },
      { prompt: "Siz juda sekin gapiryapsiz.", words: ["slowly"], answers: ["You are speaking very slowly."] },
      { prompt: "U (ayol) menga jahl bilan qaradi.", words: ["angrily"], answers: ["She looked at me angrily."] },
      { prompt: "Kecha hayvonlar quduq oldiga juda sekin borishdi, sher esa jahl bilan kutdi.", words: ["slowly", "angrily"], answers: ["Yesterday the animals went to the well very slowly, and the lion waited angrily."] }
    ]
  },
  {
    items: [
      { prompt: "Men g'azabdaman.", words: ["angry"], answers: ["I am angry."] },
      { prompt: "Siz kech qoldingiz.", words: ["late"], answers: ["You are late."] },
      { prompt: "Poyezd soat beshda yetib keladi.", words: ["arrive"], answers: ["The train arrives at five o'clock."] },
      { prompt: "Kecha quyon kech qolmadi.", words: ["late", "rabbit"], answers: ["The rabbit wasn't late yesterday."] },
      { prompt: "Nega sher g'azablandi?", words: ["angry"], answers: ["Why was the lion angry?"] },
      { prompt: "Quyon yetib kelganda, sher g'azablandi.", words: ["angry", "arrive"], answers: ["The lion was angry when the rabbit arrived."] },
      { prompt: "Agar siz ertaga kech yetib kelsangiz, men g'azablanaman.", words: ["arrive", "angry"], answers: ["If you arrive late tomorrow, I will be angry."] },
      { prompt: "Ayiq o'sha kuni juda sekin ketdi, shuning uchun qirol ayiq nihoyat yetib kelganida g'azablandi.", words: ["slowly", "angry"], answers: ["The bear went very slowly that day, so the king was angry when the bear finally arrived."] }
    ]
  },
  {
    items: [
      { prompt: "Quyon o'rmonda yashirinadi.", words: ["hide", "rabbit"], answers: ["The rabbit hides in the forest."] },
      { prompt: "Men sherdan yashirinaman.", words: ["hide"], answers: ["I hide from the lion."] },
      { prompt: "Kecha ular bizdan yashirinishdi.", answers: ["They hid from us yesterday."] },
      { prompt: "Men soat beshda yashirinib yurgandim.", answers: ["I was hiding at five o'clock."] },
      { prompt: "Biz o'rmonda yashirinib yurgandik.", answers: ["We were hiding in the forest."] },
      { prompt: "Kecha quyon sherdan yashirinib yurgan edi.", answers: ["The rabbit was hiding from the lion yesterday."] },
      { prompt: "Siz kimdan yashirinib yurgan edingiz?", answers: ["Who were you hiding from?"] },
      { prompt: "Ertaga hayvonlar sherdan yashirinmaydi.", words: ["hide"], answers: ["The animals won't hide from the lion tomorrow."] },
      { prompt: "Sher meni ko'rganda, men quduq orqasida yashirinib yurgandim.", words: ["well"], answers: ["I was hiding behind the well when the lion saw me."] },
      { prompt: "Boshqa hayvonlar o'rmonda sherdan yashirinib yurishardi, chunki ular qo'rqishardi.", words: ["other", "afraid"], answers: ["The other animals were hiding from the lion in the forest because they were afraid."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) qirol.", words: ["king"], answers: ["He is a king."] },
      { prompt: "Bu yerda yagona qirol menman.", words: ["king", "only"], answers: ["I am the only king here."] },
      { prompt: "Yagona quduq o'rmonning o'rtasida.", words: ["only", "well"], answers: ["The only well is in the middle of the forest."] },
      { prompt: "Quyon sherning yagona do'sti emas edi.", words: ["only"], answers: ["The rabbit wasn't the lion's only friend."] },
      { prompt: "Ertaga u (erkak) bu o'rmonning yagona qiroli bo'ladi.", words: ["only", "king"], answers: ["Tomorrow he will be the only king of this forest."] }
    ]
  },
  {
    items: [
      { prompt: "Meni o'rmonga olib boring.", answers: ["Take me to the forest."] },
      { prompt: "Ertaga men sizni quduqqa olib boraman.", words: ["well"], answers: ["I will take you to the well tomorrow."] },
      { prompt: "Kecha u (ayol) bizni sherning oldiga olib bordi.", answers: ["She took us to the lion yesterday."] },
      { prompt: "Meni o'sha boshqa quduqqa olib boring, va men uni ko'raman.", words: ["other", "well"], answers: ["Take me to that other well, and I will see it."] },
      { prompt: "Agar siz meni sherning oldiga olib borsangiz, sher sizni o'ldirmaydi.", words: ["kill"], answers: ["If you take me to the lion, the lion won't kill you."] }
    ]
  },
  {
    items: [
      { prompt: "Siz bizni boshlab borasiz.", words: ["lead"], answers: ["You lead us."] },
      { prompt: "Quyon sherni o'rmonga boshlab bordi.", words: ["led"], answers: ["The rabbit led the lion to the forest."] },
      { prompt: "Kecha u (erkak) hayvonlarni quduq oldiga boshlab bordi.", words: ["led"], answers: ["He led the animals to the well yesterday."] },
      { prompt: "Ertaga kim bizni o'rmonning o'rtasiga boshlab boradi?", words: ["lead"], answers: ["Who will lead us to the middle of the forest tomorrow?"] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) menga javob berdi.", words: ["replied"], answers: ["She replied to me."] },
      { prompt: "Kecha siz javob bermadingiz.", words: ["reply"], answers: ["You didn't reply yesterday."] },
      { prompt: "Men sizga yordam berishdan mamnun bo'laman.", words: ["happy"], answers: ["I will be happy to help you."] },
      { prompt: "Ertaga men sizga quduqni ko'rsataman.", words: ["show", "well"], answers: ["I will show you the well tomorrow."] },
      { prompt: "Kecha quyon menga o'rmonni ko'rsatdi.", words: ["show", "rabbit"], answers: ["The rabbit showed me the forest yesterday."] },
      { prompt: "Ertaga men sizga sher qayerda yashashini ko'rsataman.", words: ["show"], answers: ["I will show you where the lion lives tomorrow."] },
      { prompt: "Siz menga yo'lni ko'rsatishdan mamnun bo'lasizmi?", words: ["happy", "show"], answers: ["Will you be happy to show me the way?"] },
      { prompt: "Bola javob berdi: men sizga ayiq qayerda yashashini ko'rsatishdan mamnun bo'laman.", words: ["happy", "show"], answers: ["The boy replied, I will be happy to show you where the bear lives."] }
    ]
  },
  {
    items: [
      { prompt: "Bu quduq juda chuqur.", words: ["deep", "well"], answers: ["This well is very deep."] },
      { prompt: "Quduqning tubida suv bor.", words: ["bottom", "water"], answers: ["There is water at the bottom of the well."] },
      { prompt: "Uy o'rmonning o'rtasida.", answers: ["The house is in the middle of the forest."] },
      { prompt: "Kecha biz eski quduqning yonida o'ynadik.", words: ["well"], answers: ["We played near the old well yesterday."] },
      { prompt: "Quduq chuqur edi, uning tubida esa hech narsa yo'q edi.", words: ["deep", "bottom"], answers: ["The well was deep, and there was nothing at the bottom."] },
      { prompt: "Shaharning o'rtasida chuqur quduq bor edi.", words: ["deep", "well"], answers: ["There was a deep well in the middle of the city."] },
      { prompt: "Quyon o'rmonning o'rtasidagi quduqning tubida suvni ko'rdi.", words: ["bottom"], answers: ["The rabbit saw water at the bottom of the well in the middle of the forest."] }
    ]
  },
  {
    items: [
      { prompt: "Quduqqa qarang.", words: ["well"], answers: ["Look in the well."] },
      { prompt: "Kecha men qutiga qaradim, u yerda hech narsa yo'q edi.", answers: ["I looked in the box yesterday, and there was nothing there."] },
      { prompt: "Agar quduq ichiga qarasangiz, suvni ko'rasiz.", words: ["well", "water"], answers: ["If you look in the well, you will see the water."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'z uyimni ko'ra oldim.", words: ["own"], answers: ["I could see my own house."] },
      { prompt: "Biz quduqning tubini ko'ra olmadik.", words: ["bottom"], answers: ["We couldn't see the bottom of the well."] },
      { prompt: "U (ayol) o'z do'stini o'rmonda ko'ra oldi.", words: ["own"], answers: ["She could see her own friend in the forest."] },
      { prompt: "Kecha siz o'z yuzingizni suvda ko'ra oldingizmi?", words: ["own", "face"], answers: ["Could you see your own face in the water yesterday?"] },
      { prompt: "Hayvonlar sherni ko'ra olmadi, chunki u yashirinib yurgan edi.", answers: ["The animals couldn't see the lion because he was hiding."] },
      { prompt: "Quyon o'z quduqini ko'ra oldi, lekin sher ko'ra olmadi.", words: ["own", "well"], answers: ["The rabbit could see his own well, but the lion couldn't."] },
      { prompt: "Ayiq eski quduqqa qaraganida, u o'z yuzini suvda ko'ra oldi.", words: ["own", "face"], answers: ["When the bear looked in the old well, he could see his own face in the water."] }
    ]
  },
  {
    items: [
      { prompt: "Men sher ertaga quyonni yeydi, deb o'ylayman.", words: ["eat"], answers: ["I think the lion will eat the rabbit tomorrow."] },
      { prompt: "U (erkak) bu yaxshi reja, deb o'ylaydi.", words: ["plan"], answers: ["He thinks that this is a good plan."] },
      { prompt: "Kecha men siz uyda ekansiz, deb o'yladim.", answers: ["I thought you were at home yesterday."] },
      { prompt: "Hayvonlar sher quduqda yashaydi, deb o'ylashdi.", words: ["animal", "well"], answers: ["The animals thought that the lion lived in the well."] },
      { prompt: "Quyon sher uni topa olmaydi, deb o'yladi.", words: ["rabbit"], answers: ["The rabbit thought that the lion couldn't find him."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) gapirmasdan ketdi.", words: ["without"], answers: ["He left without speaking."] },
      { prompt: "Men non yemasdan ketdim.", words: ["without", "eat"], answers: ["I left without eating bread."] },
      { prompt: "Quyon kutib turmasdan sherning oldiga bordi.", words: ["without"], answers: ["The rabbit went to the lion without waiting."] },
      { prompt: "Yana bir lahza ham kutmang.", words: ["another moment"], answers: ["Don't wait another moment."] },
      { prompt: "Biz yana bir lahza ham o'ylamasdan quduqqa qaradik.", words: ["without", "another moment"], answers: ["We looked in the well without thinking another moment."] },
      { prompt: "Sher yana bir lahza ham kutmasdan quyonni yedi.", words: ["without", "another moment"], answers: ["The lion ate the rabbit without waiting another moment."] }
    ]
  },
  {
    items: [
      { prompt: "Quyon sakraydi.", words: ["jump"], answers: ["The rabbit jumps."] },
      { prompt: "Kecha bola suvga sakradi.", words: ["jump"], answers: ["The boy jumped into the water yesterday."] },
      { prompt: "Sher bizga hujum qilmaydi.", words: ["attack"], answers: ["The lion doesn't attack us."] },
      { prompt: "Ular hujum qilish uchun kelishdi.", words: ["attack"], answers: ["They came to attack."] },
      { prompt: "Sher ayiqqa hujum qilish uchun o'rmonga keldi.", words: ["attack"], answers: ["The lion came to the forest to attack the bear."] },
      { prompt: "Ertaga men boshqa sherga hujum qilish uchun quduqqa sakrayman.", words: ["jump", "attack"], answers: ["Tomorrow I will jump into the well to attack the other lion."] },
      { prompt: "Agar siz hujum qilish uchun quduqqa sakrasangiz, qaytib chiqa olmaysiz.", words: ["jump", "attack"], answers: ["If you jump into the well to attack, you can't come out."] }
    ]
  },
  {
    items: [
      { prompt: "Men hech qachon yolg'on gapirmayman.", words: ["never"], answers: ["I never tell lies."] },
      { prompt: "Sher quduqdan hech qachon chiqmadi.", words: ["never", "well"], answers: ["The lion never came out of the well."] },
      { prompt: "U (ayol) hech qachon bizning uyimizga kelmaydi.", words: ["never"], answers: ["She never comes to our house."] },
      { prompt: "Ertaga quyon quduqdan chiqib keladi.", words: ["rabbit"], answers: ["The rabbit will come out of the well tomorrow."] },
      { prompt: "Nega siz uydan chiqmadingiz?", words: ["come out"], answers: ["Why didn't you come out of the house?"] },
      { prompt: "Quyon sher hech qachon quduqdan chiqmasligini bilardi.", words: ["never"], answers: ["The rabbit knew the lion would never come out of the well."] }
    ]
  },
  {
    items: [
      { prompt: "Men bu sovg'adan xursandman.", words: ["pleased"], answers: ["I am pleased with this gift."] },
      { prompt: "Hayvonlar quyondan xursand edi.", words: ["pleased"], answers: ["The animals were pleased with the rabbit."] },
      { prompt: "Quyonning hiylasi aqlli edi.", words: ["clever", "trick"], answers: ["The rabbit's trick was clever."] },
      { prompt: "Kecha siz bu aqlli hiyladan xursand bo'ldingizmi?", words: ["pleased", "clever"], answers: ["Were you pleased with this clever trick yesterday?"] },
      { prompt: "Boshqa hayvonlar ayiqning aqlli hiylasidan juda xursand bo'lishdi.", words: ["pleased", "clever"], answers: ["The other animals were very pleased with the bear's clever trick."] }
    ]
  },
  {
    items: [
      { prompt: "Men uyga kelganimda, hayvonlar uxlayotgan edi.", answers: ["The animals were sleeping when I came home."] },
      { prompt: "Siz kelganingizda, biz o'rmonda edik.", words: ["forest"], answers: ["We were in the forest when you came."] },
      { prompt: "Quyon quduq oldiga yetib kelganida, sher uni kutayotgan edi.", words: ["arrive"], answers: ["When the rabbit arrived at the well, the lion was waiting for him."] },
      { prompt: "Ertaga siz kelganingizda, men sizga hamma narsani ko'rsataman.", words: ["show"], answers: ["When you come tomorrow, I will show you everything."] },
      { prompt: "Hayvonlar kelganda, sher ularni ko'rdi va hech kimni o'ldirmadi.", words: ["kill"], answers: ["When the animals came, the lion saw them and didn't kill anyone."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
