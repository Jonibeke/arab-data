const mashq = [
  {
    items: [
      { prompt: "Bu tort qo'lda tayyorlangan.", words: ["make", "by hand"], answers: ["This cake was made by hand."] },
      { prompt: "Bu taqinchoqlar Alyaskada yasalgan.", words: ["jewel", "make"], answers: ["These jewels were made in Alaska."] },
      { prompt: "Bu kiyimlar qayerda tikilgan?", words: ["clothes", "make"], answers: ["Where were these clothes made?"] },
      { prompt: "Uzuk oltindan yasalmagan edi.", words: ["make of", "gold"], answers: ["The ring was not made of gold."] },
      { prompt: "Dunyo qachon yaratilgan?", words: ["make"], answers: ["When was the world made?"] },
      { prompt: "Bu nazariya olimlar tomonidan yaratilganmi?", words: ["theory", "make"], answers: ["Was this theory made by scientists?"] },
      { prompt: "Quyosh va Oy qanday yaratilganini bilasizmi?", words: ["make"], answers: ["Do you know how the Sun and the Moon were made?"] },
      { prompt: "Ertaga ziyofat uchun yangi ko'ylak tikiladi.", words: ["dress", "make"], answers: ["A new dress will be made for the party tomorrow."] },
      { prompt: "U bu mashinalar qanday yasalishini bilishni xohlaydi (erkak).", words: ["want", "make"], answers: ["He wants to know how these cars are made."] },
      { prompt: "Ular bizga yulduzlar qanday yaratilgani haqida hikoya aytib berishdi.", words: ["tell", "story", "make"], answers: ["They told us a story about how the stars were made."] }
    ]
  },
  {
    instruction: "«Do/Does ... ever ...?» tuzilmasi bilan savol tuzing.",
    items: [
      { prompt: "Hech o'ylab ko'rganmisiz?", words: ["ever", "wonder"], answers: ["Do you ever wonder?"] },
      { prompt: "Siz hech ziyofatlarga borasizmi?", words: ["ever"], answers: ["Do you ever go to parties?"] },
      { prompt: "U hech Oy haqida hikoya aytadimi (ayol)?", words: ["ever", "tell"], answers: ["Does she ever tell stories about the Moon?"] },
      { prompt: "Siz hech qorong'ida qo'rqasizmi?", words: ["ever", "in the dark"], answers: ["Do you ever feel scared in the dark?"] },
      { prompt: "Ukangiz sizga hech yomon gap aytadimi?", words: ["ever", "mean"], answers: ["Does your brother ever say mean things to you?"] }
    ]
  },
  {
    items: [
      { prompt: "Men u qayerdaligini o'ylayapman (ayol).", words: ["wonder", "where"], answers: ["I wonder where she is."] },
      { prompt: "U buni kim qilganiga qiziqdi (ayol).", words: ["wonder", "who"], answers: ["She wondered who did this."] },
      { prompt: "Men u nima taklif qilishiga qiziqyapman (erkak).", words: ["wonder", "propose"], answers: ["I wonder what he will propose."] },
      { prompt: "Biz qiz qayerga ketganiga qiziqdik.", words: ["wonder", "where"], answers: ["We wondered where the girl went."] },
      { prompt: "Ular nega chiroqlar o'chganiga qiziqishdi.", words: ["wonder", "go off"], answers: ["They wondered why the lights went off."] },
      { prompt: "Siz Oy qanday paydo bo'lganiga qiziqasizmi?", words: ["wonder", "how"], answers: ["Do you wonder how the moon appeared?"] },
      { prompt: "U akasi nega bunchalik badjahlligini o'ylardi (ayol).", words: ["wonder", "mean"], answers: ["She wondered why her brother was so mean."] },
      { prompt: "Men hech qachon tutun qayerga ketishini o'ylab ko'rmaganman.", words: ["wonder", "smoke"], answers: ["I have never wondered where the smoke goes."] },
      { prompt: "Bola quyosh kechasi qayerda bo'lishiga qiziqyapti.", words: ["wonder", "at night"], answers: ["The boy is wondering where the sun is at night."] },
      { prompt: "Siz hech o'ylab ko'rganmisiz, yulduzlar qayerdan paydo bo'lgan va ular nega osmonda osilib turadi?", words: ["ever", "wonder", "hang"], answers: ["Do you ever wonder where the stars came from and why they hang in the sky?"] }
    ]
  },
  {
    items: [
      { prompt: "Siz qayerdansiz?", words: ["come from"], answers: ["Where do you come from?"] },
      { prompt: "Bu hikoya Alyaskadan kelib chiqqan.", words: ["story", "come from"], answers: ["This story comes from Alaska."] },
      { prompt: "Bu tutun qayerdan kelyapti?", words: ["smoke", "come from"], answers: ["Where is this smoke coming from?"] },
      { prompt: "O'sha olov qayerdan paydo bo'ldi?", words: ["fire", "come from"], answers: ["Where did that fire come from?"] },
      { prompt: "Qora tuproq qayerdan kelganini hech kim bilmasdi.", words: ["dirt", "come from"], answers: ["Nobody knew where the black dirt came from."] },
      { prompt: "Bu taqinchoqlar qayerdan kelganini menga ayting.", words: ["jewel", "come from"], answers: ["Tell me where these jewels came from."] }
    ]
  },
  {
    items: [
      { prompt: "Mening bir nazariyam bor.", words: ["theory"], answers: ["I have a theory."] },
      { prompt: "Olimlarning Oy haqida yangi nazariyasi bormi?", words: ["theory"], answers: ["Do scientists have a new theory about the Moon?"] },
      { prompt: "Alyaskadagi inuit xalqining Quyosh haqida qiziqarli nazariyasi bor edi.", words: ["Inuit", "theory"], answers: ["The Inuit people of Alaska had an interesting theory about the Sun."] }
    ]
  },
  {
    items: [
      { prompt: "Menga hikoya aytib bering.", words: ["tell", "story"], answers: ["Tell me a story."] },
      { prompt: "Buvim har oqshom bizga hikoya aytib beradi.", words: ["tell", "story"], answers: ["My grandmother tells us a story every evening."] },
      { prompt: "U ukasi haqida hikoya aytdimi (ayol)?", words: ["tell", "story"], answers: ["Did she tell a story about her brother?"] },
      { prompt: "Men sizga chiroyli bir qiz haqida hikoya aytib beraman.", words: ["tell", "about"], answers: ["I will tell you a story about a beautiful girl."] },
      { prompt: "Ular hech qachon o'sha kecha haqida hikoya aytishmaydi.", words: ["tell", "story"], answers: ["They never tell stories about that night."] }
    ]
  },
  {
    items: [
      { prompt: "U juda badjahl bola.", words: ["mean"], answers: ["He is a very mean boy."] },
      { prompt: "Opam yoqimli. Buning aksiga, ukam badjahl.", words: ["nice", "in contrast", "mean"], answers: ["My sister is nice. In contrast, my brother is mean."] },
      { prompt: "Unga nisbatan bunchalik yomon bo'lmang (ayol kishiga).", words: ["mean"], answers: ["Don't be so mean to her."] },
      { prompt: "Qiz mehribon edi, buning aksiga, o'sha kichkina bola yomon niyatli edi.", words: ["in contrast", "mean"], answers: ["The girl was kind; in contrast, the little boy was mean."] }
    ]
  },
  {
    items: [
      { prompt: "U yangi o'yin taklif qildi (erkak).", words: ["propose"], answers: ["He proposed a new game."] },
      { prompt: "Siz nima taklif qilyapsiz?", words: ["propose"], answers: ["What are you proposing?"] },
      { prompt: "Bir kuni uning ukasi qiziq bir narsani taklif qildi (ayolning ukasi).", words: ["one day", "propose"], answers: ["One day her brother proposed something interesting."] }
    ]
  },
  {
    instruction: "«should» bilan gap tuzing.",
    items: [
      { prompt: "Siz dam olishingiz kerak.", answers: ["You should rest."] },
      { prompt: "Biz hozir uyga qaytishimiz kerak.", words: ["return"], answers: ["We should return home now."] },
      { prompt: "U akasiga bunday qilmasligi kerak (erkak).", words: ["do"], answers: ["He shouldn't do this to his brother."] },
      { prompt: "Men ziyofatga nima kiyishim kerak?", words: ["put on"], answers: ["What should I put on for the party?"] },
      { prompt: "Chiroqlarni o'chirishimiz kerakmi?", words: ["turn off"], answers: ["Should we turn off the lights?"] },
      { prompt: "Siz qorong'ida o'rmonga yugurib kirmasligingiz kerak.", words: ["run into", "woods"], answers: ["You shouldn't run into the woods in the dark."] },
      { prompt: "U bu taklifni qabul qilishi kerakmi (ayol)?", words: ["accept"], answers: ["Should she accept this proposal?"] },
      { prompt: "«Biz birga ziyofatga borishimiz kerak», dedi qiz.", words: ["go", "party"], answers: ["We should go to the party together, the girl said."] },
      { prompt: "Sizningcha, ular qayerdan olov topishlari kerak?", words: ["think", "fire"], answers: ["Where do you think they should find fire?"] }
    ]
  },
  {
    items: [
      { prompt: "Men sizning taklifingizni qabul qilaman.", words: ["accept"], answers: ["I accept your proposal."] },
      { prompt: "U rozi bo'lmadi (erkak).", words: ["accept"], answers: ["He did not accept."] },
      { prompt: "Nega qiz o'sha taklifga rozi bo'ldi?", words: ["accept", "proposal"], answers: ["Why did the girl accept that proposal?"] }
    ]
  },
  {
    instruction: "«it is necessary for someone to do» tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "Tayyorlanishimiz zarur.", words: ["prepare"], answers: ["It is necessary for us to prepare."] },
      { prompt: "Uning dam olishi zarur (erkak).", words: ["rest"], answers: ["It is necessary for him to rest."] },
      { prompt: "Mening erta qaytishim zarur.", words: ["return"], answers: ["It is necessary for me to return early."] },
      { prompt: "Sizning avval tayyorlanishingiz zarur.", words: ["first", "prepare"], answers: ["First, it is necessary for you to prepare."] },
      { prompt: "Uning hozir ketishi shart emas (ayol).", words: ["leave"], answers: ["It is not necessary for her to leave now."] },
      { prompt: "Ularning olov olib yurishi zarur edi.", words: ["carry", "fire"], answers: ["It was necessary for them to carry fire."] },
      { prompt: "Bizning chiroqlarni o'chirishimiz zarur bo'ladi.", words: ["turn off"], answers: ["It will be necessary for us to turn off the lights."] },
      { prompt: "Ularning ziyofatda qatnashishi zarurmi?", words: ["attend"], answers: ["Is it necessary for them to attend the party?"] },
      { prompt: "Qizning o'sha odamni ushlashi zarur edi.", words: ["catch", "person"], answers: ["It was necessary for the girl to catch the person."] },
      { prompt: "Bolaning qattiq harakat qilishi shart emas edi.", words: ["work hard"], answers: ["It was not necessary for the boy to work hard."] },
      { prompt: "Nega sizning bunchalik uzoq tayyorlanishingiz zarur edi?", words: ["prepare"], answers: ["Why was it necessary for you to prepare for so long?"] },
      { prompt: "Ziyofatga borishdan oldin uning sochlarini tartibga keltirishi va chiroyli kiyimlar kiyishi zarur edi (ayol).", words: ["arrange", "put on"], answers: ["Before going to the party, it was necessary for her to arrange her hair and put on nice clothes."] }
    ]
  },
  {
    items: [
      { prompt: "Sochingizni tartibga keltiring.", words: ["hair", "arrange"], answers: ["Arrange your hair."] },
      { prompt: "U har kuni ertalab sochini tuzatadi (ayol).", words: ["fix", "hair"], answers: ["She fixes her hair every morning."] },
      { prompt: "Men hali sochimni tartibga keltirmadim.", words: ["arrange", "hair"], answers: ["I haven't arranged my hair yet."] },
      { prompt: "U nega sochini yana tuzatyapti (ayol)?", words: ["fix", "again"], answers: ["Why is she fixing her hair again?"] }
    ]
  },
  {
    items: [
      { prompt: "Paltongizni kiying.", words: ["put on", "coat"], answers: ["Put on your coat."] },
      { prompt: "U toza kiyim kiydi (erkak).", words: ["put on", "clothes"], answers: ["He put on clean clothes."] },
      { prompt: "Qiz hali ziyofat kiyimlarini kiymadi.", words: ["put on", "clothes"], answers: ["The girl hasn't put on her party clothes yet."] },
      { prompt: "Siz nega eski kiyimlaringizni kiyyapsiz?", words: ["put on", "clothes"], answers: ["Why are you putting on your old clothes?"] },
      { prompt: "U sochini tuzatdi, chiroyli kiyimlarini kiydi va akasi bilan ziyofatga bordi (ayol).", words: ["fix", "put on"], answers: ["She fixed her hair, put on her nice clothes and went to the party with her brother."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ish ko'p vaqt talab qiladi.", words: ["require", "a lot of"], answers: ["This work requires a lot of time."] },
      { prompt: "Sochni tartibga keltirish uchun ko'p vaqt kerak bo'ldi.", words: ["arrange", "require"], answers: ["Arranging the hair required a lot of time."] },
      { prompt: "Buning uchun ko'p pul kerak bo'ladimi?", words: ["require", "a lot of"], answers: ["Will this require a lot of money?"] },
      { prompt: "Bu ko'p kuch talab qilmadi.", words: ["require", "effort"], answers: ["This did not require a lot of effort."] },
      { prompt: "Bunday chiroyli ko'ylak tikish nimani talab qiladi?", words: ["require", "dress"], answers: ["What does making such a beautiful dress require?"] }
    ]
  },
  {
    items: [
      { prompt: "U qattiq harakat qiladi (erkak).", words: ["work hard"], answers: ["He works hard."] },
      { prompt: "Ko'p o'tmay biz muvaffaqiyatga erishamiz.", words: ["soon", "success"], answers: ["Soon we will have success."] },
      { prompt: "Siz qattiq harakat qilmasangiz, muvaffaqiyatga erishmaysiz.", words: ["work hard", "success"], answers: ["If you don't work hard, you won't have success."] },
      { prompt: "U qattiq harakat qildimi (ayol)?", words: ["work hard"], answers: ["Did she work hard?"] },
      { prompt: "Ular ko'p yil qattiq mehnat qilishdi, lekin muvaffaqiyatga erishishmadi.", words: ["work hard", "success"], answers: ["They worked hard for many years, but they didn't have success."] },
      { prompt: "Ammo bola qattiq harakat qildi va ko'p o'tmay ziyofatga tayyorlanishda muvaffaqiyatga erishdi.", words: ["work hard", "soon", "success"], answers: ["But the boy worked hard, and soon he had success in preparing for the party."] }
    ]
  },
  {
    items: [
      { prompt: "Siz charchagan ko'rinasiz.", words: ["look"], answers: ["You look tired."] },
      { prompt: "Bu ko'ylakda u mukammal ko'rinadi (ayol).", words: ["look", "perfect"], answers: ["She looks perfect in this dress."] },
      { prompt: "Uning akasi badjahl ko'rinardi (ayolning akasi).", words: ["look", "mean"], answers: ["Her brother looked mean."] },
      { prompt: "Men qanday ko'rinyapman?", words: ["look"], answers: ["How do I look?"] },
      { prompt: "Hech narsa mukammal emas edi.", words: ["perfect"], answers: ["Nothing was perfect."] }
    ]
  },
  {
    items: [
      { prompt: "Biz birga dars tayyorlaymiz.", words: ["together", "prepare"], answers: ["We prepare our lessons together."] },
      { prompt: "U ziyofatda qatnashmadi (erkak).", words: ["attend"], answers: ["He did not attend the party."] },
      { prompt: "Siz uchrashuvda qatnashasizmi?", words: ["attend", "meeting"], answers: ["Will you attend the meeting?"] },
      { prompt: "Aka-singil o'sha ziyofatga birga borishdi.", words: ["attend", "together"], answers: ["The brother and sister attended that party together."] }
    ]
  },
  {
    items: [
      { prompt: "Mazza qiling!", words: ["have fun"], answers: ["Have fun!"] },
      { prompt: "Biz ziyofatda juda mazza qildik.", words: ["have fun"], answers: ["We had a lot of fun at the party."] },
      { prompt: "Bolalar hozir mazza qilyapti.", words: ["have fun"], answers: ["The children are having fun now."] },
      { prompt: "Qizlar birga mazza qilayotgan edi.", words: ["have fun", "together"], answers: ["The girls were having fun together."] },
      { prompt: "U ziyofatda mazza qilmayotgan edi (erkak).", words: ["have fun"], answers: ["He was not having fun at the party."] },
      { prompt: "Siz kecha mazza qildingizmi?", words: ["have fun"], answers: ["Did you have fun yesterday?"] },
      { prompt: "Chiroqlar o'chganda, hamma mazza qilayotgan edi.", words: ["go off", "have fun"], answers: ["When the lights went off, everyone was having fun."] }
    ]
  },
  {
    items: [
      { prompt: "U hammomga kirdi (erkak).", words: ["walk into", "bathroom"], answers: ["He walked into the bathroom."] },
      { prompt: "Keyinroq qiz xonaga kirdi.", words: ["later", "walk into"], answers: ["Later, the girl walked into the room."] },
      { prompt: "Keyinroq hammomga kim kirdi?", words: ["later", "walk into"], answers: ["Who walked into the bathroom later?"] }
    ]
  },
  {
    items: [
      { prompt: "Chiroqni o'chiring.", words: ["turn off", "light"], answers: ["Turn off the light."] },
      { prompt: "Televizorni kim o'chirdi?", words: ["turn off"], answers: ["Who turned off the TV?"] },
      { prompt: "To'satdan u chiroqni o'chirdi (erkak).", words: ["suddenly", "turn off"], answers: ["Suddenly, he turned off the light."] },
      { prompt: "Chiroqlar o'chirilgan edi.", words: ["turn off"], answers: ["The lights were turned off."] },
      { prompt: "Telefonim o'chirilgan edi.", words: ["turn off"], answers: ["My phone was turned off."] },
      { prompt: "Chiroqlar har kecha o'chiriladi.", words: ["turn off"], answers: ["The lights are turned off every night."] },
      { prompt: "Nega chiroqlar to'satdan o'chirildi?", words: ["turn off", "suddenly"], answers: ["Why were the lights turned off suddenly?"] },
      { prompt: "Hammomdagi chiroq o'chirilmagan edi.", words: ["turn off", "bathroom"], answers: ["The light in the bathroom was not turned off."] },
      { prompt: "Ziyofatdan keyin musiqa o'chiriladi.", words: ["turn off", "music"], answers: ["The music will be turned off after the party."] },
      { prompt: "Qiz hammomga kirganida, to'satdan barcha chiroqlar o'chirildi.", words: ["walk into", "turn off"], answers: ["When the girl walked into the bathroom, all the lights were suddenly turned off."] }
    ]
  },
  {
    items: [
      { prompt: "U mening qo'limdan ushlab oldi (erkak).", words: ["grab"], answers: ["He grabbed my hand."] },
      { prompt: "Sochimdan ushlamang!", words: ["grab"], answers: ["Don't grab my hair!"] },
      { prompt: "Kimdir qorong'ida uning kiyimidan ushlab oldi (ayolning).", words: ["grab", "in the dark"], answers: ["Someone grabbed her clothes in the dark."] },
      { prompt: "Nega bola taqinchoqni ushlab oldi?", words: ["grab", "jewel"], answers: ["Why did the boy grab the jewel?"] }
    ]
  },
  {
    items: [
      { prompt: "Qog'ozni yirtmang.", words: ["tear"], answers: ["Don't tear the paper."] },
      { prompt: "U akasining xatini yirtib tashladi (ayol).", words: ["tear", "letter"], answers: ["She tore her brother's letter."] },
      { prompt: "Kim mening ko'ylagimni yirtdi?", words: ["tear", "dress"], answers: ["Who tore my dress?"] },
      { prompt: "Kimdir sumkani ushlab, uni yirtib tashladi.", words: ["grab", "tear"], answers: ["Someone grabbed the bag and tore it."] }
    ]
  },
  {
    items: [
      { prompt: "Xonadan yugurib chiqmang.", words: ["run out of"], answers: ["Don't run out of the room."] },
      { prompt: "Bolalar maktabdan yugurib chiqishdi.", words: ["run out of"], answers: ["The children ran out of the school."] },
      { prompt: "It nega uydan yugurib chiqdi?", words: ["run out of"], answers: ["Why did the dog run out of the house?"] },
      { prompt: "Chiroqlar o'chganda, u hammomdan yugurib chiqdi (ayol).", words: ["run out of", "go off"], answers: ["When the lights went off, she ran out of the bathroom."] }
    ]
  },
  {
    items: [
      { prompt: "Men haqiqatni bilishni xohlayman.", words: ["want", "know"], answers: ["I want to know the truth."] },
      { prompt: "Kim menga bunday qildi?", words: ["do", "to"], answers: ["Who did this to me?"] },
      { prompt: "U taqinchoqni kim olganini bilishni xohladi (erkak).", words: ["want to know", "jewel"], answers: ["He wanted to know who took the jewel."] },
      { prompt: "Nega unga bunday qilding (ayol kishiga)?", words: ["do", "to"], answers: ["Why did you do this to her?"] },
      { prompt: "Siz chiroqlarni kim o'chirganini bilishni xohlaysizmi?", words: ["want to know", "turn off"], answers: ["Do you want to know who turned off the lights?"] },
      { prompt: "Ukam hech qachon menga yomon narsa qilmagan.", words: ["do", "to"], answers: ["My brother has never done anything bad to me."] },
      { prompt: "Biz unga nima qilganingizni bilishni xohlaymiz (erkak kishiga).", words: ["want to know", "do"], answers: ["We want to know what you did to him."] },
      { prompt: "Qiz sochidan kim ushlaganini va unga nega bunday qilganini bilishni xohladi.", words: ["want to know", "grab"], answers: ["The girl wanted to know who grabbed her hair and why they did this to her."] }
    ]
  },
  {
    items: [
      { prompt: "Mening bir fikrim bor!", words: ["have", "idea"], answers: ["I have an idea!"] },
      { prompt: "Keyin bolaning xayoliga g'alati bir fikr keldi.", words: ["have", "idea"], answers: ["Then the boy had a strange idea."] },
      { prompt: "Sizda biror fikr bormi?", words: ["have", "idea"], answers: ["Do you have an idea?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu safar ancha yaxshiroq bo'ldi.", words: ["this time"], answers: ["This time it was much better."] },
      { prompt: "Siz yanada chiroyliroqsiz.", words: ["even more", "beautiful"], answers: ["You are even more beautiful."] },
      { prompt: "Bu hikoya yanada qiziqarliroq.", words: ["even more", "interesting"], answers: ["This story is even more interesting."] },
      { prompt: "Uning akasi yanada badjahlroq bo'lib qoldi (ayolning akasi).", words: ["even", "mean"], answers: ["Her brother became even meaner."] },
      { prompt: "Bu safar ziyofat yanada maroqliroq bo'ladimi?", words: ["this time", "even more", "fun"], answers: ["Will the party be even more fun this time?"] },
      { prompt: "Bu safar u yanada qattiqroq harakat qildi (erkak).", words: ["this time", "even", "work hard"], answers: ["This time he worked even harder."] },
      { prompt: "Bu ikkinchisi birinchisidan ham mukammalroq ko'rinadi.", words: ["look", "even more", "perfect"], answers: ["This one looks even more perfect than the first one."] },
      { prompt: "Ko'p o'tmay osmondagi Oy yanada chiroyliroq bo'ldi.", words: ["soon", "even more", "become"], answers: ["Soon the moon in the sky became even more beautiful."] }
    ]
  },
  {
    items: [
      { prompt: "U hatto ismimni ham bilmaydi (erkak).", words: ["even"], answers: ["He doesn't even know my name."] },
      { prompt: "Qutida chiroyli bir taqinchoq bor, uni ko'ring.", words: ["jewel", "in it"], answers: ["There is a beautiful jewel in the box; look at it."] },
      { prompt: "U boshida kitobni muvozanatda ushlab tura oladi (ayol).", words: ["balance"], answers: ["She can balance a book on her head."] },
      { prompt: "Qiz hatto sochlariga kichik taqinchoqlar joylashtirdi.", words: ["even", "balance", "jewel"], answers: ["The girl even balanced small jewels in her hair."] }
    ]
  },
  {
    instruction: "«encourage someone to do» tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "O'qituvchim meni o'qishga undaydi.", words: ["encourage"], answers: ["My teacher encourages me to study."] },
      { prompt: "Ota-onam meni qattiq harakat qilishga undashdi.", words: ["encourage", "work hard"], answers: ["My parents encouraged me to work hard."] },
      { prompt: "Uni ziyofatga borishga unday olasizmi (ayol)?", words: ["encourage"], answers: ["Can you encourage her to go to the party?"] },
      { prompt: "Men hech kimni urushishga undamayman.", words: ["encourage", "fight"], answers: ["I don't encourage anyone to fight."] },
      { prompt: "U ukasini tayyorlanishga undashi kerak (ayol).", words: ["encourage", "prepare"], answers: ["She should encourage her brother to prepare."] },
      { prompt: "Sizni bu taklifni qabul qilishga kim undadi?", words: ["encourage", "accept"], answers: ["Who encouraged you to accept this proposal?"] },
      { prompt: "Buvim bizni bir-birimizga hikoya aytib berishga undaydi.", words: ["encourage", "each other"], answers: ["My grandmother encourages us to tell each other stories."] },
      { prompt: "Do'stlari uni yana urinib ko'rishga undamaganida, u ketib qolardi (erkak).", words: ["encourage", "try"], answers: ["If his friends had not encouraged him to try again, he would have left."] },
      { prompt: "U qora qo'lli odamni uning sochini yana bir marta ushlashga undamoqchi bo'ldi (ayol).", words: ["want", "encourage", "grab"], answers: ["She wanted to encourage the person with the black hand to grab her hair once again."] }
    ]
  },
  {
    items: [
      { prompt: "Choyimga shakar solmang.", words: ["put", "in"], answers: ["Don't put sugar in my tea."] },
      { prompt: "Uning poyabzalida qora tuproq bor edi (erkak).", words: ["dirt"], answers: ["There was black dirt on his shoes."] },
      { prompt: "U sumkasiga taqinchoqlarni soldi (ayol).", words: ["put", "jewel"], answers: ["She put the jewels in her bag."] }
    ]
  },
  {
    items: [
      { prompt: "Bu darsning maqsadi nima?", words: ["purpose"], answers: ["What is the purpose of this lesson?"] },
      { prompt: "Mushuk sichqonni tutdi.", words: ["catch"], answers: ["The cat caught a mouse."] },
      { prompt: "Uning maqsadi muvaffaqiyatga erishish edi (erkak).", words: ["purpose", "success"], answers: ["His purpose was to have success."] },
      { prompt: "Biz o'g'rini tuta olmadik.", words: ["catch", "thief"], answers: ["We couldn't catch the thief."] },
      { prompt: "Ziyofatning maqsadi odamlarni bir joyga to'plash edi.", words: ["purpose", "bring together"], answers: ["The purpose of the party was to bring people together."] },
      { prompt: "Sochga tuproq solishdan maqsad kimnidir ushlash edimi?", words: ["purpose", "catch"], answers: ["Was the purpose of putting dirt in the hair to catch someone?"] }
    ]
  },
  {
    items: [
      { prompt: "Har kuni xuddi shu holat takrorlanadi.", words: ["the same", "pattern"], answers: ["The same pattern repeats every day."] },
      { prompt: "Ikkinchi kecha ham xuddi shu tartibda o'tdi.", words: ["the same", "pattern"], answers: ["The second night followed the same pattern."] },
      { prompt: "U yana ziyofatga bordi va xuddi shu holat takrorlandi: kimdir uning kiyimidan ushladi (ayol).", words: ["again", "the same", "pattern"], answers: ["She went to the party again, and it was the same pattern: someone grabbed her clothes."] }
    ]
  },
  {
    items: [
      { prompt: "Chiroqlar o'chdi.", words: ["go off"], answers: ["The lights went off."] },
      { prompt: "Sham o'chib qoldi.", words: ["go out"], answers: ["The candle went out."] },
      { prompt: "Nega olov o'chyapti?", words: ["fire", "go out"], answers: ["Why is the fire going out?"] },
      { prompt: "Agar chiroqlar yana o'chsa, qo'rqmang.", words: ["go off"], answers: ["If the lights go off again, don't be afraid."] },
      { prompt: "Qizning olovi o'chganida, hamma yoq qorong'i bo'lib qoldi.", words: ["girl's fire", "go out"], answers: ["When the girl's fire went out, everything became dark."] }
    ]
  },
  {
    items: [
      { prompt: "Meni qo'yib yuboring!", words: ["release"], answers: ["Release me!"] },
      { prompt: "U qushni qo'yib yubordi (ayol).", words: ["release", "bird"], answers: ["She released the bird."] },
      { prompt: "Bola qachon itni qo'yib yuboradi?", words: ["release"], answers: ["When will the boy release the dog?"] },
      { prompt: "Men uni ko'rganimda, u kulayotgan edi (erkak).", words: ["when"], answers: ["When I saw him, he was laughing."] },
      { prompt: "Arqonni qo'yib yuborganingizda, qo'lingiz qizargan edi.", words: ["when", "release"], answers: ["When you released the rope, your hand was red."] },
      { prompt: "U sochni qo'yib yuborganida, qo'li tuproqdan qop-qora bo'lib qolgan edi (erkak).", words: ["when", "release", "dirt"], answers: ["When he released the hair, his hand was black with dirt."] }
    ]
  },
  {
    items: [
      { prompt: "Men uyga qaytdim.", words: ["return to"], answers: ["I returned to my home."] },
      { prompt: "U qachon maktabga qaytadi (ayol)?", words: ["return to"], answers: ["When will she return to school?"] },
      { prompt: "Ular o'rmonga boshqa hech qachon qaytishmadi.", words: ["return to", "woods"], answers: ["They never returned to the woods."] }
    ]
  },
  {
    items: [
      { prompt: "Xonada faqat bitta stul bor edi.", words: ["there", "single"], answers: ["There was only a single chair in the room."] },
      { prompt: "Osmonda bitta ham yulduz yo'q edi.", words: ["single", "star"], answers: ["There wasn't a single star in the sky."] },
      { prompt: "Ziyofatda qora ko'ylakli faqat bitta qiz bor edi.", words: ["there", "single", "with"], answers: ["There was only a single girl with a black dress at the party."] },
      { prompt: "O'sha uyda yagona oyna bormi?", words: ["there", "single", "window"], answers: ["Is there a single window in that house?"] },
      { prompt: "Men yashil ko'zli faqat bitta odamni bilaman.", words: ["single", "person", "with"], answers: ["I know only a single person with green eyes."] },
      { prompt: "Bu savolga javob bera oladigan yagona odam ham yo'q.", words: ["single", "person"], answers: ["There isn't a single person who can answer this question."] },
      { prompt: "U hammomda faqat bitta chiroq borligini bilardi (erkak).", words: ["know", "there", "single"], answers: ["He knew there was only a single light in the bathroom."] },
      { prompt: "Qiz ziyofatda qo'li qora bo'lgan faqat bitta odam borligini bilardi.", words: ["know", "single", "black hand"], answers: ["The girl knew there was only a single person with a black hand at the party."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ovoz menga tanish.", words: ["familiar"], answers: ["This voice is familiar to me."] },
      { prompt: "Men uni kecha ko'rdim (ayol).", words: ["see"], answers: ["I saw her yesterday."] },
      { prompt: "O'sha yuz sizga tanish ko'rindimi?", words: ["familiar", "look"], answers: ["Did that face look familiar to you?"] },
      { prompt: "U qorong'ida bir odamni ko'rganida, uning kulgisi juda tanish ekanini sezdi (ayol; kulgi erkak odamniki).", words: ["when", "see", "familiar"], answers: ["When she saw a person in the dark, she noticed that his laugh was very familiar."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening ukam edi.", words: ["it was"], answers: ["It was my younger brother."] },
      { prompt: "Bu o'sha qiz emas edi.", words: ["it was"], answers: ["It was not that girl."] },
      { prompt: "Chiroqlarni o'chirgan siz edingizmi?", words: ["it was", "turn off"], answers: ["Was it you who turned off the lights?"] }
    ]
  },
  {
    items: [
      { prompt: "It bog'ga yugurib kirdi.", words: ["run into"], answers: ["The dog ran into the garden."] },
      { prompt: "Bola onasining ortidan yugurdi.", words: ["run after"], answers: ["The boy ran after his mother."] },
      { prompt: "Nega siz mening ortimdan yuguryapsiz?", words: ["run after"], answers: ["Why are you running after me?"] },
      { prompt: "U o'rmonga yugurib kirib ketdi (ayol).", words: ["run into", "woods"], answers: ["She ran into the woods."] },
      { prompt: "Hech kim o'g'rining ortidan yugurmadi.", words: ["run after", "thief"], answers: ["Nobody ran after the thief."] },
      { prompt: "Ukasi uyga yugurib kirganda, opasi uning ortidan yugurdi.", words: ["run into", "run after"], answers: ["When the younger brother ran into the house, his sister ran after him."] }
    ]
  },
  {
    items: [
      { prompt: "Ikkalamiz ham charchadik.", words: ["both"], answers: ["We are both tired."] },
      { prompt: "U og'ir sumka ko'tarib yuribdi (erkak).", words: ["carry"], answers: ["He is carrying a heavy bag."] },
      { prompt: "Ikkala qiz ham ziyofatga bordi.", words: ["both"], answers: ["Both girls went to the party."] },
      { prompt: "Siz ikkalangiz ham olov ko'tarib yurasizmi?", words: ["both", "carry", "fire"], answers: ["Do you both carry fire?"] },
      { prompt: "Aka-singil ikkalasi ham nimadir ko'tarib yurgan edi.", words: ["both", "carry"], answers: ["The brother and sister were both carrying something."] }
    ]
  },
  {
    instruction: "«so ... can/could» yoki «in the dark» bilan gap tuzing.",
    items: [
      { prompt: "Qorong'ida hech narsa ko'rinmaydi.", words: ["see", "in the dark"], answers: ["You can't see anything in the dark."] },
      { prompt: "Mushuklar qorong'ida ko'ra oladi.", words: ["in the dark"], answers: ["Cats can see in the dark."] },
      { prompt: "Chiroqni yoqing, shunda biz ko'ra olamiz.", words: ["so", "can"], answers: ["Turn on the light so we can see."] },
      { prompt: "U erta turdi, shunda tayyorlana olardi (ayol).", words: ["so", "prepare"], answers: ["She got up early so she could prepare."] },
      { prompt: "Men sekin gapirdim, shunda u tushuna olardi (erkak).", words: ["so", "understand"], answers: ["I spoke slowly so he could understand."] },
      { prompt: "Qizlar ziyofatga bora olishlari uchun akam ularga yordam berdi.", words: ["so", "can"], answers: ["My brother helped the girls so they could go to the party."] },
      { prompt: "Siz ko'rishingiz uchun men chiroqni o'chirmadim.", words: ["so", "see"], answers: ["I didn't turn off the light so you could see."] },
      { prompt: "Qorong'ida yiqilmaslik uchun biz chiroq olib yurdik.", words: ["so", "fall", "in the dark"], answers: ["We carried a lamp so we wouldn't fall in the dark."] },
      { prompt: "Ikkalasi ham bir-birini qorong'ida ko'ra olishi uchun olov ko'tarib, o'rmon ichiga yugurib ketishdi.", words: ["both", "carry", "so"], answers: ["They both carried fire so they could see each other in the dark, and they ran into the woods."] }
    ]
  },
  {
    items: [
      { prompt: "Havoda tutun bor.", words: ["smoke", "air"], answers: ["There is smoke in the air."] },
      { prompt: "Qush havoga ko'tarildi.", words: ["go into", "air"], answers: ["The bird went into the air."] },
      { prompt: "Odamlar fazoga qachon birinchi marta chiqishgan?", words: ["go into", "space"], answers: ["When did people first go into space?"] },
      { prompt: "Olovdan chiqqan tutun havoga ko'tarilib, fazogacha yetdimi?", words: ["smoke", "go into"], answers: ["Did the smoke from the fire go into the air and reach space?"] }
    ]
  },
  {
    items: [
      { prompt: "Bolalar tez o'sadi.", words: ["grow"], answers: ["Children grow fast."] },
      { prompt: "Bu daraxt o'tgan yili juda o'sdi.", words: ["grow"], answers: ["This tree grew a lot last year."] },
      { prompt: "Vaqt o'tgan sari u aqlliroq bo'lib bordi (erkak).", words: ["as", "become"], answers: ["As time passed, he became smarter."] },
      { prompt: "Ular yurgan sari o'rmon qorong'ilashib bordi.", words: ["as", "walk"], answers: ["As they walked, the woods became darker."] },
      { prompt: "Siz o'sgan sari ko'p narsani tushunasiz.", words: ["as", "grow"], answers: ["As you grow, you understand many things."] },
      { prompt: "Aka-singil yugurgan sari olovlari ham kattalashib bordi.", words: ["as", "run", "grow"], answers: ["As the brother and sister ran, their fire grew too."] }
    ]
  },
  {
    items: [
      { prompt: "U shifokor bo'ldi (ayol).", words: ["become"], answers: ["She became a doctor."] },
      { prompt: "Bu shahar juda ulkan.", words: ["huge"], answers: ["This city is huge."] },
      { prompt: "Men mashhur bo'lishni xohlayman.", words: ["become", "famous"], answers: ["I want to become famous."] },
      { prompt: "Oxirida o'sha kichik olov ulkan bo'lib ketdi.", words: ["become", "huge"], answers: ["In the end, that small fire became huge."] },
      { prompt: "Kim Quyoshga aylandi?", words: ["become", "sun"], answers: ["Who became the sun?"] },
      { prompt: "Ular osmonga chiqqach, biri Oyga, ikkinchisi esa Quyoshga aylandi.", words: ["become", "moon", "sun"], answers: ["After they went into the sky, one became the moon and the other became the sun."] }
    ]
  },
  {
    items: [
      { prompt: "Rasm devorda osilib turibdi.", words: ["hang"], answers: ["The picture is hanging on the wall."] },
      { prompt: "Uning paltosi eshik orqasida osilib turardi (erkak).", words: ["hang", "coat"], answers: ["His coat hung behind the door."] },
      { prompt: "Oy har kecha osmonda osilib turadi.", words: ["hang", "sky"], answers: ["The moon hangs in the sky every night."] }
    ]
  },
  {
    items: [
      { prompt: "Mushuk sichqonni quvyapti.", words: ["chase"], answers: ["The cat is chasing a mouse."] },
      { prompt: "Biz bir-birimizga yordam beramiz.", words: ["each other"], answers: ["We help each other."] },
      { prompt: "Men sizni abadiy eslab qolaman.", words: ["forever"], answers: ["I will remember you forever."] },
      { prompt: "Bolalar bog'da bir-birini quvishdi.", words: ["chase", "each other"], answers: ["The children chased each other in the garden."] },
      { prompt: "Nega ular doim bir-birini quvishadi?", words: ["chase", "each other"], answers: ["Why do they always chase each other?"] },
      { prompt: "Quyosh Oyni abadiy quvib yuradimi?", words: ["chase", "forever"], answers: ["Will the sun chase the moon forever?"] }
    ]
  },
  {
    instruction: "«would» ('d) bilan gap tuzing.",
    items: [
      { prompt: "Ular bir-birlarini hech qachon unutmasdi.", words: ["they'd", "each other"], answers: ["They'd never forget each other."] },
      { prompt: "Men bir piyola choy ichgan bo'lardim.", words: ["would"], answers: ["I'd like a cup of tea."] },
      { prompt: "U sizga yordam bergan bo'lardi, lekin band (erkak).", words: ["would"], answers: ["He'd help you, but he is busy."] },
      { prompt: "Yoshligimizda biz har yozda o'rmonda bir-birimizni quvib yurardik.", words: ["would", "chase"], answers: ["When we were young, we'd chase each other in the woods every summer."] },
      { prompt: "Agar vaqtim bo'lsa, ziyofatda qatnashgan bo'lardim.", words: ["would", "attend"], answers: ["If I had time, I'd attend the party."] },
      { prompt: "Shundan keyin ular osmonda bir-birini abadiy quvib yurishadigan bo'ldi.", words: ["they'd", "chase", "forever"], answers: ["After that, they'd chase each other in the sky forever."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}