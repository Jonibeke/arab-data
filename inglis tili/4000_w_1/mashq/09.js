const mashq = [
  {
    items: [
      { prompt: "Men sayohat qilishni yaxshi ko'raman.", words: ["take a trip"], answers: ["I like taking trips."] },
      { prompt: "O'tgan yozda biz tog'ga sayohat qildik.", words: ["last summer", "take a trip"], answers: ["Last summer, we took a trip to the mountains."] },
      { prompt: "Siz hech orolga sayohat qilganmisiz?", words: ["take a trip", "island"], answers: ["Have you ever taken a trip to an island?"] },
      { prompt: "U keyingi oy sayohat qilmaydi (erkak).", words: ["take a trip"], answers: ["He will not take a trip next month."] },
      { prompt: "O'tgan yozda qayerga sayohat qildingiz?", words: ["last summer", "take a trip"], answers: ["Where did you take a trip last summer?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu juda yoqimli vaqt edi.", words: ["nice", "time"], answers: ["It was a very nice time."] },
      { prompt: "Bizning juda ko'p do'stlarimiz bor.", words: ["a lot of"], answers: ["We have a lot of friends."] },
      { prompt: "Biz orolda juda maroqli vaqt o'tkazdik.", words: ["have fun", "a lot of"], answers: ["We had a lot of fun on the island."] },
      { prompt: "Ta'tilda yoqimli vaqt o'tkazdingizmi?", words: ["have", "nice time"], answers: ["Did you have a nice time on vacation?"] },
      { prompt: "Ziyofat uzun edi, lekin men unchalik mazza qilmadim.", words: ["have fun"], answers: ["The party was long, but I did not have much fun."] }
    ]
  },
  {
    items: [
      { prompt: "Okeanni tinglang.", words: ["listen to", "ocean"], answers: ["Listen to the ocean."] },
      { prompt: "Men har kuni musiqa tinglayman.", words: ["listen to"], answers: ["I listen to music every day."] },
      { prompt: "Biz hozir to'lqinlarni tomosha qilyapmiz.", words: ["watch", "wave"], answers: ["We are watching the waves now."] },
      { prompt: "U nega meni tinglamayapti (ayol)?", words: ["listen to"], answers: ["Why is she not listening to me?"] },
      { prompt: "Kecha oqshom men qoyada o'tirib, baland to'lqinlarni tomosha qildim va okean ovozini uzoq tingladim.", words: ["sit", "watch", "listen to"], answers: ["Yesterday evening I sat on a rock, watched the high waves and listened to the sound of the ocean for a long time."] }
    ]
  },
  {
    items: [
      { prompt: "Men suzishni o'rgandim.", words: ["learn"], answers: ["I learned to swim."] },
      { prompt: "U bu qushni aniqlay oladimi (erkak)?", words: ["identify", "bird"], answers: ["Can he identify this bird?"] },
      { prompt: "Bolalar qushlarni aniqlashni o'rganyapti.", words: ["learn", "identify"], answers: ["The children are learning to identify birds."] },
      { prompt: "Siz qachon ovqat pishirishni o'rgandingiz?", words: ["learn"], answers: ["When did you learn to cook?"] },
      { prompt: "Men hali dengiz yulduzlarining turlarini aniqlashni o'rganmadim.", words: ["learn", "identify"], answers: ["I have not learned to identify types of starfish yet."] },
      { prompt: "Singlim inglizcha o'qishni o'rganmoqchi.", words: ["want", "learn"], answers: ["My sister wants to learn to read in English."] }
    ]
  },
  {
    items: [
      { prompt: "Biz chiroyli joyni topib oldik (kashf qildik).", words: ["discover"], answers: ["We discovered a beautiful place."] },
      { prompt: "Olimlar yangi orol kashf qilishdi.", words: ["discover", "island"], answers: ["Scientists discovered a new island."] },
      { prompt: "U sohilda qanday chiroyli narsalarni kashf qildi (ayol)?", words: ["discover", "pretty"], answers: ["What pretty things did she discover on the beach?"] },
      { prompt: "Agar diqqat bilan qarasangiz, ko'p qiziq narsalarni kashf qilasiz.", words: ["discover"], answers: ["If you look carefully, you will discover many interesting things."] }
    ]
  },
  {
    items: [
      { prompt: "Bu taomning ta'mi ajoyib.", words: ["taste", "food"], answers: ["The taste of this food is wonderful."] },
      { prompt: "Men choyning ta'midan bahramand bo'lyapman.", words: ["enjoy", "taste"], answers: ["I am enjoying the taste of the tea."] },
      { prompt: "Yangi mevalarning ta'mi sizga yoqdimi (bahramand bo'ldingizmi)?", words: ["enjoy", "taste"], answers: ["Did you enjoy the taste of the new fruits?"] },
      { prompt: "U dengiz taomlarining ta'midan bahramand bo'lmadi (erkak).", words: ["enjoy", "taste"], answers: ["He did not enjoy the taste of seafood."] },
      { prompt: "Orolda men chiroyli chig'anoqlarni topdim va ilgari hech yemagan yangi taomlarning ta'midan bahramand bo'ldim.", words: ["discover", "pretty", "enjoy"], answers: ["On the island I discovered pretty shells and enjoyed the taste of new foods that I had never eaten before."] }
    ]
  },
  {
    items: [
      { prompt: "Keling, sayr qilamiz.", words: ["take a walk"], answers: ["Let's take a walk."] },
      { prompt: "Bu juda yoqimli oqshom edi.", words: ["pleasant"], answers: ["It was a very pleasant evening."] },
      { prompt: "Biz okean bo'yida sayr qildik.", words: ["take a walk", "by the ocean"], answers: ["We took a walk by the ocean."] },
      { prompt: "U har oqshom sayr qiladimi (ayol)?", words: ["take a walk"], answers: ["Does she take a walk every evening?"] },
      { prompt: "Bir oqshom men bobom bilan daryo bo'yida yoqimli sayr qildim.", words: ["one evening", "pleasant", "by"], answers: ["One evening, I took a pleasant walk by the river with my grandfather."] }
    ]
  },
  {
    items: [
      { prompt: "Qish kelganda, qor yog'adi.", words: ["when", "fall"], answers: ["When winter comes, snow falls."] },
      { prompt: "Barglar yerga tushdi.", words: ["fall on"], answers: ["The leaves fell on the ground."] },
      { prompt: "To'lqinlar qirg'oqqa kelyapti.", words: ["wave", "come in"], answers: ["The waves are coming in."] },
      { prompt: "Toshlar qayerga tushdi?", words: ["fall"], answers: ["Where did the stones fall?"] },
      { prompt: "To'lqinlar qirg'oqqa kelganda, qushlar uchib ketadi.", words: ["when", "come in"], answers: ["When the waves come in, the birds fly away."] },
      { prompt: "Katta to'lqin kelganida, qum ustiga nima tushdi?", words: ["when", "come in", "fall on"], answers: ["What fell on the sand when the big wave came in?"] },
      { prompt: "Kuchli to'lqinlar qirg'oqqa kelganida, ko'plab kichik baliqlar va dengiz yulduzlari sohilga tushdi.", words: ["when", "come in", "fall on"], answers: ["When the strong waves came in, many small fish and starfish fell on the beach."] }
    ]
  },
  {
    items: [
      { prompt: "Biz xavfsizmiz.", words: ["safe"], answers: ["We are safe."] },
      { prompt: "U uyiga qaytib ketdi (ayol).", words: ["go back"], answers: ["She went back to her home."] },
      { prompt: "Men hali ham shu yerdaman.", words: ["still"], answers: ["I am still here."] },
      { prompt: "Baliqlar suvga qaytib ketishdimi?", words: ["go back", "water"], answers: ["Did the fish go back into the water?"] },
      { prompt: "Nega ular hali ham sohilda?", words: ["still", "beach"], answers: ["Why are they still on the beach?"] },
      { prompt: "Agar ichkariga qaytsangiz, xavfsiz bo'lasiz.", words: ["go back", "safe"], answers: ["If you go back inside, you will be safe."] },
      { prompt: "Bolalar hali ham suvda edi, shuning uchun onasi xavotirda edi.", words: ["still", "water"], answers: ["The children were still in the water, so their mother was worried."] },
      { prompt: "Ba'zi qushlar uyasiga qaytib, xavfsiz bo'lishdi, ammo boshqa qushlar hali ham sovuq qum ustida edi.", words: ["go back", "safe", "still"], answers: ["Some birds went back to their nest and they were safe, but other birds were still on the cold sand."] }
    ]
  },
  {
    instruction: "«would ... if ... did not / were not» tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "Suvsiz baliq o'lib qoladi.", words: ["die"], answers: ["A fish will die without water."] },
      { prompt: "Agar yordam bermasak, u o'lib qoladi (erkak).", words: ["die", "if"], answers: ["If we do not help, he will die."] },
      { prompt: "Agar suvga qaytmasa, dengiz yulduzi o'lib ketardi.", words: ["would die", "go back"], answers: ["The starfish would die if it did not go back into the water."] },
      { prompt: "Agar ovqat yemasalar, ular o'lib ketishardi.", words: ["would die"], answers: ["They would die if they did not eat."] },
      { prompt: "Agar siz kelmasangiz, men xafa bo'lardim.", words: ["would", "if"], answers: ["I would be sad if you did not come."] },
      { prompt: "Agar yomg'ir yog'masa, gullar o'lib qolardi.", words: ["would die", "rain"], answers: ["The flowers would die if it did not rain."] },
      { prompt: "Agar unga suv bermasangiz, bu daraxt o'lib qolarmidi?", words: ["would die"], answers: ["Would this tree die if you did not give it water?"] },
      { prompt: "Agar qiz yordam bermasa, ular o'lib ketardi.", words: ["would die", "help"], answers: ["They would die if the girl did not help."] },
      { prompt: "Agar men tez yurmasam, kechikib qolardim.", words: ["would"], answers: ["I would be late if I did not walk fast."] },
      { prompt: "Agar u har kuni mashq qilmasa, suzishni unutib qo'yardi (ayol).", words: ["would", "forget"], answers: ["She would forget how to swim if she did not practise every day."] },
      { prompt: "Agar siz ehtiyot bo'lmasangiz, ularga zarar yetkazib qo'yardingiz.", words: ["would", "damage"], answers: ["You would damage them if you were not careful."] },
      { prompt: "Agar o'sha kuni kechgacha suvga tushmasalar, sohilda qolgan barcha dengiz yulduzlari quyosh ostida o'lib ketishardi.", words: ["would die", "get into"], answers: ["All the starfish that were left on the beach would die under the sun if they did not get into the water by evening."] }
    ]
  },
  {
    items: [
      { prompt: "Suvga tushing.", words: ["get into", "water"], answers: ["Get into the water."] },
      { prompt: "Bolalar sovuq suvga tushishni xohlamadi.", words: ["get into"], answers: ["The children did not want to get into the cold water."] },
      { prompt: "Toshbaqa suvga qanday tusha oldi?", words: ["get into"], answers: ["How did the turtle get into the water?"] }
    ]
  },
  {
    items: [
      { prompt: "Sohilda bitta qiz bor edi.", words: ["there", "beach"], answers: ["There was a girl on the beach."] },
      { prompt: "Qumda ko'plab dengiz yulduzlari bor edi.", words: ["there", "many", "sand"], answers: ["There were many starfish on the sand."] },
      { prompt: "Orolda qushlar ko'p edimi?", words: ["there", "many"], answers: ["Were there many birds on the island?"] },
      { prompt: "Suvda hech narsa yo'q edi.", words: ["there", "nothing"], answers: ["There was nothing in the water."] },
      { prompt: "O'sha kecha sohilda odamlar ko'p emas edi.", words: ["there", "many"], answers: ["There were not many people on the beach that night."] },
      { prompt: "Ertaga okeanda baland to'lqinlar bo'ladi.", words: ["there", "wave"], answers: ["There will be high waves in the ocean tomorrow."] },
      { prompt: "Sohilda suvga qaytolmaydigan juda ko'p dengiz yulduzlari bor edi.", words: ["there", "many"], answers: ["There were many starfish on the beach that could not go back into the water."] }
    ]
  },
  {
    items: [
      { prompt: "Bu xabar meni xafa qildi.", words: ["make", "sad"], answers: ["This news made me sad."] },
      { prompt: "Onangizni xafa qilmang.", words: ["make", "sad"], answers: ["Don't make your mother sad."] },
      { prompt: "Nima sizni xafa qildi?", words: ["make", "sad"], answers: ["What made you sad?"] },
      { prompt: "Uning so'zlari qizni xafa qildi (erkakning so'zlari).", words: ["make", "sad"], answers: ["His words made the girl sad."] },
      { prompt: "Men sizni xafa qilishni xohlamagan edim.", words: ["make", "sad"], answers: ["I did not want to make you sad."] },
      { prompt: "O'lib yotgan dengiz yulduzlarini ko'rish bizni har doim xafa qiladi.", words: ["make", "sad"], answers: ["Seeing dying starfish always makes us sad."] }
    ]
  },
  {
    items: [
      { prompt: "Men ucha olmadim.", words: ["could"], answers: ["I could not fly."] },
      { prompt: "U muammoni hal qildi (ayol).", words: ["fix", "problem"], answers: ["She fixed the problem."] },
      { prompt: "Biz bu muammoni hal qila olmadik.", words: ["could", "fix"], answers: ["We could not fix this problem."] },
      { prompt: "Bu muammoni kim hal qila oladi?", words: ["fix", "problem"], answers: ["Who can fix this problem?"] },
      { prompt: "Men hammasini hal qila olmasligimni bilardim.", words: ["know", "could", "fix"], answers: ["I knew I could not fix everything."] },
      { prompt: "Nega siz kompyuterdagi muammoni hal qila olmadingiz?", words: ["fix", "problem"], answers: ["Why could you not fix the problem with the computer?"] }
    ]
  },
  {
    items: [
      { prompt: "Ehtiyotkorlik bilan yuring.", words: ["step", "carefully"], answers: ["Step carefully."] },
      { prompt: "Kitobga zarar yetkazmang.", words: ["damage"], answers: ["Don't damage the book."] },
      { prompt: "Yomg'ir uyimizga zarar yetkazdi.", words: ["damage"], answers: ["The rain damaged our house."] },
      { prompt: "Men juda ehtiyotkorlik bilan qadam bosdim.", words: ["step", "carefully"], answers: ["I stepped very carefully."] },
      { prompt: "U yiqilmaslik uchun sekin yurdi (erkak).", words: ["so", "fall"], answers: ["He walked slowly so he did not fall."] },
      { prompt: "Bola uyg'onib ketmasligi uchun biz sekin gapirdik.", words: ["so", "wake up"], answers: ["We spoke quietly so the baby did not wake up."] },
      { prompt: "Siz gullarga zarar yetkazmaslik uchun ehtiyot bo'ldingizmi?", words: ["careful", "so", "damage"], answers: ["Were you careful so you did not damage the flowers?"] },
      { prompt: "Qiz chig'anoqlarga zarar yetkazmaslik uchun ularni ehtiyotkorlik bilan ushladi.", words: ["hold", "carefully", "so"], answers: ["The girl held the shells carefully so she did not damage them."] },
      { prompt: "Bu meni xafa qildi, lekin muammoni hal qila olmasligimni bilardim, shuning uchun ularga zarar yetkazmaslik uchun juda ehtiyotkorlik bilan yurdim.", words: ["make", "fix", "step"], answers: ["It made me sad, but I knew I could not fix the problem, so I stepped very carefully so I did not damage them."] }
    ]
  },
  {
    items: [
      { prompt: "Men bundan xafaman.", words: ["be sad about"], answers: ["I am sad about this."] },
      { prompt: "U imtihondan xafa edimi (erkak)?", words: ["be sad about", "exam"], answers: ["Was he sad about the exam?"] },
      { prompt: "Qiz ham dengiz yulduzlaridan xafa edi.", words: ["also", "be sad about"], answers: ["The girl was also sad about the starfish."] }
    ]
  },
  {
    instruction: "«prevent» fe'lidan foydalaning.",
    items: [
      { prompt: "Biz yong'inning oldini oldik.", words: ["prevent", "fire"], answers: ["We prevented a fire."] },
      { prompt: "Yomg'ir bizning sayr qilishimizga to'sqinlik qildi.", words: ["prevent", "from"], answers: ["The rain prevented us from taking a walk."] },
      { prompt: "Men uning ketishining oldini ololmadim (erkak).", words: ["prevent", "from"], answers: ["I could not prevent him from leaving."] },
      { prompt: "Bu muammoning oldini qanday olish mumkin?", words: ["prevent"], answers: ["How can we prevent this problem?"] },
      { prompt: "Ona bolaning yiqilishining oldini oldi.", words: ["prevent", "from"], answers: ["The mother prevented the child from falling."] },
      { prompt: "Siz mening yordam berishimga to'sqinlik qila olmaysiz.", words: ["prevent", "from"], answers: ["You cannot prevent me from helping."] },
      { prompt: "Ular suvning uyga kirishining oldini olishga harakat qilishyapti.", words: ["try", "prevent"], answers: ["They are trying to prevent the water from getting into the house."] },
      { prompt: "Qiz qushlarning o'lishining oldini olmoqchi edi.", words: ["want", "prevent", "die"], answers: ["The girl wanted to prevent the birds from dying."] },
      { prompt: "Daraxtlarga zarar yetishining oldini olish uchun nima qilishimiz kerak?", words: ["prevent", "damage"], answers: ["What should we do to prevent the trees from being damaged?"] },
      { prompt: "U ularning barchasi o'lib ketishining oldini olmoqchi edi, lekin yolg'iz o'zi buni qila olmasdi (ayol).", words: ["prevent", "all of them", "die"], answers: ["She wanted to prevent all of them from dying, but she could not do it alone."] }
    ]
  },
  {
    instruction: "«ask someone if ... could» yoki «perhaps» ishlating.",
    items: [
      { prompt: "Balki u haqdir (ayol).", words: ["perhaps"], answers: ["Perhaps she is right."] },
      { prompt: "U mendan suza olishimni so'radi (erkak).", words: ["ask", "if", "could"], answers: ["He asked me if I could swim."] },
      { prompt: "Men qizdan yordam bera olishini so'radim.", words: ["ask", "if", "could"], answers: ["I asked the girl if she could help."] },
      { prompt: "Ertaga balki yomg'ir yog'ar.", words: ["perhaps", "rain"], answers: ["Perhaps it will rain tomorrow."] },
      { prompt: "Ular bizdan sohilga kela olishimizni so'rashdi.", words: ["ask", "if", "could"], answers: ["They asked us if we could come to the beach."] },
      { prompt: "O'qituvchi mendan bu qushni aniqlay olishimni so'radimi?", words: ["ask", "if", "identify"], answers: ["Did the teacher ask you if you could identify this bird?"] },
      { prompt: "Biz balki bu muammoni birga hal qila olarmiz.", words: ["perhaps", "fix"], answers: ["Perhaps we can fix this problem together."] },
      { prompt: "Nega u sizdan balki ertaroq kela olishingizni so'radi (erkak)?", words: ["ask", "perhaps"], answers: ["Why did he ask you if you could perhaps come earlier?"] },
      { prompt: "Men undan dengiz yulduzini ushlab tura olishini so'ramadim (erkak).", words: ["ask", "if", "hold"], answers: ["I did not ask him if he could hold the starfish."] },
      { prompt: "Kichkina qiz mendan balki unga dengiz yulduzlarini suvga qaytarishda yordam bera olishimni so'radi.", words: ["ask", "if", "perhaps"], answers: ["The little girl asked me if I could perhaps help her put the starfish back into the water."] }
    ]
  },
  {
    items: [
      { prompt: "Rostini aytsam, men charchadim.", words: ["to be frank"], answers: ["To be frank, I am tired."] },
      { prompt: "Rostini aytganda, bu taomning ta'mi menga yoqmadi.", words: ["to be frank", "taste"], answers: ["To be frank, I did not like the taste of this food."] },
      { prompt: "Rostini aytsam, uning rejasi ish bermaydi (ayol).", words: ["to be frank", "plan"], answers: ["To be frank, her plan will not work."] }
    ]
  },
  {
    instruction: "«I don't think ...» (inkorni think bilan) tuzilmasini ishlating.",
    items: [
      { prompt: "Menimcha, u xavfsiz emas (erkak).", words: ["think", "safe"], answers: ["I don't think he is safe."] },
      { prompt: "Menimcha, bugun yomg'ir yog'maydi.", words: ["think", "rain"], answers: ["I don't think it will rain today."] },
      { prompt: "Menimcha, biz uning oldini ola olmaymiz.", words: ["think", "prevent"], answers: ["I don't think we can prevent it."] },
      { prompt: "Menimcha, ular hali ham sohilda emas.", words: ["think", "still"], answers: ["I don't think they are still on the beach."] },
      { prompt: "Sizningcha, u kela olmaydi, shunday emasmi (ayol)?", words: ["think", "can"], answers: ["You don't think she can come, do you?"] },
      { prompt: "«Rostini aytsam, menimcha, biz hozir hech narsa qila olmaymiz», dedi u (erkak).", words: ["frank", "think", "anything"], answers: ["To be frank, I don't think we can do anything now, he said."] }
    ]
  },
  {
    items: [
      { prompt: "Chaqaloq yig'lay boshladi.", words: ["start", "cry"], answers: ["The baby started to cry."] },
      { prompt: "Yomg'ir qachon yog'a boshladi?", words: ["start", "rain"], answers: ["When did it start to rain?"] },
      { prompt: "Men hali o'qishni boshlamadim.", words: ["start", "read"], answers: ["I have not started to read yet."] },
      { prompt: "Qiz xafa bo'lsa, yig'lay boshlaydi.", words: ["start", "cry"], answers: ["If the girl is sad, she starts to cry."] }
    ]
  },
  {
    items: [
      { prompt: "U qoyaga suyanib o'tirdi (ayol).", words: ["sit against", "rock"], answers: ["She sat back against a rock."] },
      { prompt: "Bir oz kutib turing.", words: ["for a while"], answers: ["Wait for a while."] },
      { prompt: "Men daraxtga suyanib o'tirib, bir oz o'yladim.", words: ["sit against", "for a while"], answers: ["I sat against a tree and thought for a while."] },
      { prompt: "Nega siz devorga suyanib o'tiribsiz?", words: ["sit against", "wall"], answers: ["Why are you sitting against the wall?"] }
    ]
  },
  {
    items: [
      { prompt: "Nihoyat, biz uyga yetib keldik.", words: ["finally"], answers: ["Finally, we got home."] },
      { prompt: "Uning jahli yo'qoldi (erkak).", words: ["anger", "gone"], answers: ["His anger was gone."] },
      { prompt: "Nihoyat, kuchli his-tuyg'u bosildi.", words: ["finally", "emotion", "gone"], answers: ["Finally, the strong emotion was gone."] },
      { prompt: "Biz qaytganimizda, barcha dengiz yulduzlari yo'qolgan edi.", words: ["gone"], answers: ["When we returned, all the starfish were gone."] }
    ]
  },
  {
    instruction: "«stop doing» (ishni to'xtatmoq) va «stop to do» (biror ish uchun to'xtamoq) farqiga e'tibor bering.",
    items: [
      { prompt: "Yig'lashni to'xtating.", words: ["stop", "cry"], answers: ["Stop crying."] },
      { prompt: "U yugurishni to'xtatdi (erkak).", words: ["stop", "run"], answers: ["He stopped running."] },
      { prompt: "U suv ichish uchun to'xtadi (erkak).", words: ["stop", "drink"], answers: ["He stopped to drink water."] },
      { prompt: "Biz to'lqinlarni tomosha qilish uchun to'xtadik.", words: ["stop", "watch"], answers: ["We stopped to watch the waves."] },
      { prompt: "Yomg'ir yog'ishi to'xtadimi?", words: ["stop", "rain"], answers: ["Has it stopped raining?"] },
      { prompt: "Qiz menga javob berish uchun to'xtamadi.", words: ["stop", "answer"], answers: ["The girl did not stop to answer me."] },
      { prompt: "Qachon chekishni tashladingiz?", words: ["stop", "smoke"], answers: ["When did you stop smoking?"] },
      { prompt: "U dengiz yulduzlarini uloqtirishni to'xtatmadi (ayol).", words: ["stop", "throw"], answers: ["She did not stop throwing starfish."] },
      { prompt: "Yo'lda biz chiroyli chig'anoqni olish uchun to'xtab, keyin yana yurishda davom etdik.", words: ["stop", "pick up"], answers: ["On the way we stopped to pick up a pretty shell and then continued walking."] },
      { prompt: "U menga qarash uchun to'xtadi, lekin ishlashni uzoq vaqtga to'xtatmadi (ayol).", words: ["stop", "look", "work"], answers: ["She stopped to look at me, but she did not stop working for long."] }
    ]
  },
  {
    items: [
      { prompt: "O'rningizdan turing.", words: ["stand up"], answers: ["Stand up."] },
      { prompt: "Bu toshni yerdan oling.", words: ["pick up", "stone"], answers: ["Pick up this stone."] },
      { prompt: "U o'rnidan turib, sumkasini oldi (erkak).", words: ["stand up", "pick up"], answers: ["He stood up and picked up his bag."] },
      { prompt: "Nega qiz o'rnidan turmadi?", words: ["stand up"], answers: ["Why did the girl not stand up?"] },
      { prompt: "Siz sohildan nima oldingiz?", words: ["pick up", "beach"], answers: ["What did you pick up on the beach?"] }
    ]
  },
  {
    items: [
      { prompt: "Koptokni menga otmang.", words: ["throw"], answers: ["Don't throw the ball to me."] },
      { prompt: "U toshni suvga uloqtirdi (erkak).", words: ["throw into"], answers: ["He threw a stone into the water."] },
      { prompt: "Bolalar har kuni daryoga tosh otadi.", words: ["throw into", "river"], answers: ["The children throw stones into the river every day."] },
      { prompt: "Kim qog'ozni dengizga tashladi?", words: ["throw into", "sea"], answers: ["Who threw the paper into the sea?"] },
      { prompt: "U chig'anoqni olib, yana okeanga uloqtirdi (ayol).", words: ["pick up", "throw into"], answers: ["She picked up the shell and threw it back into the ocean."] }
    ]
  },
  {
    items: [
      { prompt: "Nima qilyapsiz?", words: ["do"], answers: ["What are you doing?"] },
      { prompt: "Ular sohilda nima qilyapti?", words: ["do", "beach"], answers: ["What are they doing on the beach?"] },
      { prompt: "U hozir nima yeyapti (erkak)?", words: ["eat"], answers: ["What is he eating now?"] },
      { prompt: "Siz nega yig'layapsiz?", words: ["cry"], answers: ["Why are you crying?"] },
      { prompt: "Kecha men ko'rganimda nima qilayotgan edingiz?", words: ["do", "see"], answers: ["What were you doing when I saw you yesterday?"] },
      { prompt: "Men sizning nima qilayotganingizni bilmayman.", words: ["know", "do"], answers: ["I don't know what you are doing."] }
    ]
  },
  {
    items: [
      { prompt: "Menga javob bering.", words: ["answer"], answers: ["Answer me."] },
      { prompt: "U hech narsa deb javob bermadi (erkak).", words: ["reply"], answers: ["He did not reply at all."] },
      { prompt: "«Men tayyorman», deb javob berdi qiz.", words: ["reply", "ready"], answers: ["I am ready, the girl replied."] },
      { prompt: "Nega siz onangizga javob bermadingiz?", words: ["answer"], answers: ["Why did you not answer your mother?"] }
    ]
  },
  {
    instruction: "«as many ... as» tuzilmasi bilan gap tuzing.",
    items: [
      { prompt: "Istagancha ko'p meva oling.", words: ["as many as", "want"], answers: ["Take as many fruits as you want."] },
      { prompt: "Men imkon qadar ko'p qushni aniqladim.", words: ["as many as", "identify"], answers: ["I identified as many birds as I could."] },
      { prompt: "U imkon qadar ko'p chig'anoq yig'di (ayol).", words: ["as many as", "collect"], answers: ["She collected as many shells as she could."] },
      { prompt: "Bizda sizdagi kabi ko'p kitob yo'q.", words: ["as many as"], answers: ["We do not have as many books as you do."] },
      { prompt: "Bir soatda imkon qadar ko'p dengiz yulduzini qutqara olasizmi?", words: ["as many as", "save"], answers: ["Can you save as many starfish as you can in one hour?"] },
      { prompt: "Bolalar imkon qadar ko'p yangi taomlarni tatib ko'rmoqchi.", words: ["as many as", "try"], answers: ["The children want to try as many new foods as they can."] },
      { prompt: "U shunchaki qo'lidan kelganicha ko'p toshni suvga uloqtirdi (erkak).", words: ["just", "as many as", "throw"], answers: ["He just threw as many stones into the water as he could."] },
      { prompt: "«Nima qilyapsiz?» deb so'radim undan, ammo u javob bermasdan, imkon qadar ko'p dengiz yulduzini suvga uloqtiraverdi (ayol).", words: ["answer", "throw", "as many as"], answers: ["What are you doing? I asked her, but she did not answer me and just threw as many starfish into the water as she could."] }
    ]
  },
  {
    items: [
      { prompt: "Meni qutqaring!", words: ["save"], answers: ["Save me!"] },
      { prompt: "Ularning barchasi mening do'stlarim.", words: ["all of them"], answers: ["All of them are my friends."] },
      { prompt: "Shifokor uning hayotini qutqardi (ayol).", words: ["save", "life"], answers: ["The doctor saved her life."] },
      { prompt: "Siz ularning barchasini qutqara olmaysiz.", words: ["save", "all of them"], answers: ["You cannot save all of them."] },
      { prompt: "Men ularning barchasini tanimayman.", words: ["know", "all of them"], answers: ["I do not know all of them."] },
      { prompt: "Baliqlarning barchasini qanday qutqara olamiz?", words: ["save", "all"], answers: ["How can we save all the fish?"] },
      { prompt: "«Yo'q, men ularning hammasini qutqara olmayman, lekin urinib ko'rishim mumkin», dedi qiz.", words: ["save", "them all", "try"], answers: ["No, I cannot save them all, but I can try, the girl said."] }
    ]
  },
  {
    items: [
      { prompt: "Menga mana bunisi yoqadi.", words: ["this one"], answers: ["I like this one."] },
      { prompt: "Siz bunisini olasizmi yoki anavinisinimi?", words: ["this one", "that one"], answers: ["Will you take this one or that one?"] },
      { prompt: "Men hammasini qutqara olmayman, ammo buni qutqara olaman.", words: ["save", "this one"], answers: ["I cannot save them all, but I can save this one."] }
    ]
  },
  {
    items: [
      { prompt: "U menga jilmaydi (ayol).", words: ["smile"], answers: ["She smiled at me."] },
      { prompt: "Qo'lingizdan kelganicha uzoqqa yuguring.", words: ["as far as", "run"], answers: ["Run as far as you can."] },
      { prompt: "U toshni qo'lidan kelganicha uzoqqa otdi (erkak).", words: ["as far as", "throw"], answers: ["He threw the stone as far as he could."] },
      { prompt: "Biz qo'limizdan kelganicha uzoqqa suzdik.", words: ["as far as", "swim"], answers: ["We swam as far as we could."] },
      { prompt: "Nega siz jilmayyapsiz?", words: ["smile"], answers: ["Why are you smiling?"] },
      { prompt: "Ko'zim yetgan joygacha faqat okean bor edi.", words: ["as far as", "see"], answers: ["There was only the ocean as far as I could see."] },
      { prompt: "Va keyin bola jilmayib, katta dengiz yulduzini qo'lidan kelganicha uzoqqa, okeanga uloqtirdi.", words: ["smile", "as far as", "throw"], answers: ["And then the boy smiled and threw the big starfish as far as he could into the ocean."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}