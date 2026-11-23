const mashq = [
  {
    items: [
      { prompt: "Menga suv kerak.", words: ["need"], answers: ["I need water.", "I need some water."] },
      { prompt: "Senga ip kerak.", words: ["need", "thread"], answers: ["You need thread.", "You need a thread."] },
      { prompt: "Bizga yordam kerak.", words: ["need", "help"], answers: ["We need help."] },
      { prompt: "Menga o'z payvandlagichim kerak.", words: ["need", "welder"], answers: ["I need my welder.", "I need my own welder."] },
      { prompt: "Menga bu kerak emas.", words: ["need"], answers: ["I don't need this."] },
      { prompt: "Ularga asboblar kerak.", words: ["need", "tool"], answers: ["They need tools."] },
      { prompt: "Kecha menga yordam kerak edi.", words: ["need", "help"], answers: ["I needed help yesterday."] },
      { prompt: "Men sening asbobingdan foydalanishim kerak.", words: ["need to", "use", "tool"], answers: ["I need to use your tool."] },
      { prompt: "Men ertaga bu yerga qaytib kelishim kerak.", words: ["need to", "come back"], answers: ["I need to come back here tomorrow."] },
      { prompt: "Ular ertaga maktabga borishlari kerak emas.", words: ["need to", "go to school"], answers: ["They don't need to go to school tomorrow."] },
      { prompt: "Menga sen meni yuqoriga tortib olishing kerak.", words: ["need", "pull up"], answers: ["I need you to pull me up."] },
      { prompt: "Menga u hech narsani takrorlashi kerak emas.", words: ["need", "repeat"], answers: ["I don't need him to repeat anything."] }
    ]
  },
  {
    items: [
      { prompt: "Men hozir tabriknoma bezayapman.", words: ["paint", "card"], answers: ["I am painting a card now."] },
      { prompt: "Nolik hozir uxlayapti.", words: ["sleep"], answers: ["Nolik is sleeping now.", "Nolik is sleeping right now."] },
      { prompt: "Biz qunt bilan o'qiyapmiz.", words: ["study", "hard"], answers: ["We are studying hard."] },
      { prompt: "Sen qayerga ketyapsan?", words: ["go"], answers: ["Where are you going?"] },
      { prompt: "Ular kim bilan gaplashyapti?", words: ["talk with"], answers: ["Who are they talking with?", "Who are they talking to?"] },
      { prompt: "Men suvni almashtiryapman.", words: ["change", "water"], answers: ["I am changing the water."] },
      { prompt: "U (ayol) hozir ipni qidiryapti.", words: ["thread"], answers: ["She is looking for the thread now.", "She is looking for thread now."] },
      { prompt: "Men hozir hech kim bilan gaplashmayapman.", words: ["talk with"], answers: ["I am not talking with anyone now.", "I am not talking to anyone now."] },
      { prompt: "Tom va Simka tabriknoma bezayapti.", words: ["paint", "card"], answers: ["Tom and Simka are painting a card."] },
      { prompt: "Nega sen u yerga pastga tushyapsan?", words: ["go down", "down there"], answers: ["Why are you going down there?"] },
      { prompt: "Ular hozir nima qilyapti?", words: ["do"], answers: ["What are they doing now?"] },
      { prompt: "Hozir yosh Fiksi pak-o-mat bilan ishlayapti.", words: ["young", "Fixie", "pack-o-mat", "work with"], answers: ["A young Fixie is working with a pack-o-mat now.", "A young Fixie is working with the pack-o-mat now."] }
    ]
  },
  {
    items: [
      { prompt: "Sen juda charchagan bo'lsang kerak.", words: ["must", "tired"], answers: ["You must be very tired.", "You must be so tired."] },
      { prompt: "Ular kun bo'yi ishlashdi, shuning uchun charchagan bo'lsa kerak.", words: ["must", "tired"], answers: ["They worked all day, so they must be tired.", "They worked all day long, so they must be tired."] },
      { prompt: "Ular hozir uyda bo'lsa kerak.", words: ["must"], answers: ["They must be at home now.", "They must be home now."] },
      { prompt: "Bu uzuk uning (ayol) oyisiniki bo'lsa kerak.", words: ["must", "ring"], answers: ["This ring must be her mom's."] }
    ]
  },
  {
    items: [
      { prompt: "Bugun ularning 12-yillik nikoh yilligi.", words: ["anniversary", "12th"], answers: ["Today is their 12th wedding anniversary."] },
      { prompt: "Isming qanday yoziladi?", words: ["spelled"], answers: ["How is your name spelled?"] },
      { prompt: "Tom Tomas ularning 12-nikoh yilligi uchun tabriknoma bezayapti.", words: ["paint", "card", "anniversary", "12th"], answers: ["Tom Thomas is painting a card for their 12th wedding anniversary."] }
    ]
  },
  {
    items: [
      { prompt: "Shunchaki raqamni yoz.", words: ["just", "write", "number"], answers: ["Just write the number."] },
      { prompt: "Shunchaki tugmani bos.", words: ["just", "push", "button"], answers: ["Just push the button."] },
      { prompt: "Men hozir shunchaki kuzatyapman.", words: ["just", "watch"], answers: ["I am just watching."] },
      { prompt: "U (erkak) hozirgina uyga keldi.", words: ["just"], answers: ["He just came home.", "He has just come home."] },
      { prompt: "Ular hozirgina suvni almashtirishdi.", words: ["just", "change", "water"], answers: ["They just changed the water.", "They have just changed the water."] },
      { prompt: "Men deyarli har qanday narsani topa olaman.", words: ["just about", "anything", "find"], answers: ["I can find just about anything."] }
    ]
  },
  {
    items: [
      { prompt: "Hozir emas.", words: ["right now"], answers: ["Not right now."] },
      { prompt: "Sen haqsan!", words: ["right"], answers: ["You're right!"] },
      { prompt: "Men hozir qaytaman.", words: ["be right back"], answers: ["I'll be right back."] },
      { prompt: "Hozir ular uyda emas.", words: ["right now"], answers: ["They aren't at home right now."] },
      { prompt: "U (erkak) uni darhol qaytarib olib keladi.", words: ["bring", "right back"], answers: ["He will bring it right back."] },
      { prompt: "Sen haqsan, men uni hozir tuzataman.", words: ["right", "fix", "right now"], answers: ["You're right, I'll fix it right now."] }
    ]
  },
  {
    items: [
      { prompt: "Kecha oyim uzukni shu yerda qoldirdi.", words: ["left", "ring"], answers: ["Mom left the ring here yesterday.", "Mom left the ring in here yesterday."] },
      { prompt: "Kecha men telefonni tushirib yubordim.", words: ["dropped"], answers: ["I dropped the phone yesterday."] },
      { prompt: "Kecha ular kech keldi.", words: ["came"], answers: ["They came late yesterday."] },
      { prompt: "Kecha men ipni unutdim.", words: ["forgot", "thread"], answers: ["I forgot the thread yesterday."] },
      { prompt: "Kecha u (erkak) menga bir narsa dedi.", words: ["said"], answers: ["He said something to me yesterday."] },
      { prompt: "Kecha men oyimdan xat oldim.", words: ["got"], answers: ["I got a letter from my mom yesterday."] },
      { prompt: "Kecha men sifon haqida hech narsa so'ramadim.", words: ["ask", "drain trap"], answers: ["I didn't ask anything about the drain trap yesterday."] },
      { prompt: "Kecha oyim uyga qaytib keldi.", words: ["came back"], answers: ["My mom came back home yesterday.", "Mom came back home yesterday."] },
      { prompt: "Kecha men uzukni sifonga tushirib yubormadim.", words: ["didn't", "drop", "sink"], answers: ["I didn't drop the ring into the sink yesterday.", "I didn't drop the ring in the sink yesterday."] },
      { prompt: "Kecha men uni sifonning tubida topdim.", words: ["find", "bottom", "drain trap"], answers: ["I found it at the bottom of the drain trap yesterday."] },
      { prompt: "Kecha men savol so'radim, lekin hech kim javob bermadi.", words: ["ask", "question", "no one"], answers: ["I asked a question yesterday, but no one answered."] },
      { prompt: "Kecha Tom nima qilganini unutdi.", words: ["forgot", "do"], answers: ["Tom forgot what he did yesterday."] },
      { prompt: "Kecha ular maktabga kelishdi va imtihondan o'tishdi.", words: ["came", "pass an exam"], answers: ["They came to school and passed an exam yesterday."] },
      { prompt: "Kecha oyim uzugini hammomda qoldirdi, men esa uni ko'rmadim.", words: ["left", "ring", "bathroom"], answers: ["Mom left her ring in the bathroom yesterday, and I didn't see it."] },
      { prompt: "Kecha men hamma narsani unutdim va oyimga hech narsa demadim.", words: ["forgot", "said"], answers: ["I forgot everything yesterday and said nothing to my mom."] },
      { prompt: "Kecha u tushunganini aytdi.", words: ["said", "got it"], answers: ["He said he got it yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Kecha men oyimning alohida kunini barbod qildim.", words: ["spoil", "special"], answers: ["I spoiled my mom's special day yesterday."] },
      { prompt: "Men ularning alohida kunini barbod qilmadim.", words: ["spoil", "special"], answers: ["I didn't spoil their special day."] },
      { prompt: "Nega sen dadamning alohida kunini barbod qilding?", words: ["spoil", "special"], answers: ["Why did you spoil my dad's special day?"] },
      { prompt: "Agar sen kech qolsang, ularning alohida kunini barbod qilasan.", words: ["spoil", "special", "late"], answers: ["If you are late, you will spoil their special day."] }
    ]
  },
  {
    items: [
      { prompt: "Bu maxsus asbob.", words: ["special", "tool"], answers: ["This is a special tool."] },
      { prompt: "Ertaga ular maxsus pak-o-matni olishadi.", words: ["special"], answers: ["They will get a special pack-o-mat tomorrow."] }
    ]
  },
  {
    instruction: "Hozirgi zamon tugallangan shakli (Present Perfect) bilan gap tuzing.",
    items: [
      { prompt: "Men nima qilib qo'ydim?", answers: ["What have I done?"] },
      { prompt: "Sen nima qilib qo'yding?", answers: ["What have you done?"] },
      { prompt: "U (ayol) nima qilib qo'ydi?", answers: ["What has she done?"] },
      { prompt: "Mening oyim nima qilib qo'ydi?", answers: ["What has my mom done?"] }
    ]
  },
  {
    instruction: "O'tgan davomli zamon (Past Continuous) bilan gap tuzing.",
    items: [
      { prompt: "Kecha soat beshda men uyda ishlayotgan edim.", words: ["work", "at home"], answers: ["I was working at home at five yesterday.", "I was working at home at five o'clock yesterday."] },
      { prompt: "Uzuk o'sha yerda yotgan edi.", words: ["ring", "lying", "there"], answers: ["The ring was lying there."] },
      { prompt: "O'sha paytda biz tabriknoma bezayotgan edik.", words: ["paint", "card"], answers: ["We were painting a card at that time.", "We were painting a card then."] },
      { prompt: "U (erkak) shunchaki shuni aytayotgan edi.", words: ["just", "say"], answers: ["He was just saying that.", "He was just saying so."] },
      { prompt: "O'sha paytda ular ip qidirayotgan edi.", words: ["thread"], answers: ["They were looking for thread at that time.", "They were looking for the thread at that time."] },
      { prompt: "Uzuk stol ustida yotmagan edi.", words: ["ring", "lying", "table"], answers: ["The ring wasn't lying on the table."] },
      { prompt: "O'sha paytda sen kim bilan gaplashayotgan eding?", words: ["talk with"], answers: ["Who were you talking with at that time?", "Who were you talking with then?"] },
      { prompt: "O'sha paytda ular hech narsa qilmayotgan edi.", words: ["do"], answers: ["They weren't doing anything at that time.", "They weren't doing anything then."] },
      { prompt: "Men sifonni tuzatayotganimda, u suvni almashtirayotgan edi.", words: ["fix", "drain trap", "change", "water"], answers: ["While I was fixing the drain trap, he was changing the water."] },
      { prompt: "Biz pak-o-matni qidirayotganimizda, oyim uyga qaytib keldi.", words: ["look for", "pack-o-mat", "came back"], answers: ["While we were looking for the pack-o-mat, my mom came back home."] }
    ]
  },
  {
    instruction: "«There goes ...» iborasi bilan gap tuzing.",
    items: [
      { prompt: "Tamom, kun barbod bo'ldi!", words: ["day"], answers: ["There goes the day!"] },
      { prompt: "Tamom, mening uzugim ketdi!", words: ["ring"], answers: ["There goes my ring!"] },
      { prompt: "Tamom, bizning imkoniyatimiz ketdi!", words: ["chance"], answers: ["There goes our chance!"] }
    ]
  },
  {
    items: [
      { prompt: "Senda ip bormi?", words: ["any", "thread"], answers: ["Do you have any thread?"] },
      { prompt: "Menda hech qanday ip yo'q.", words: ["any", "thread"], answers: ["I don't have any thread."] },
      { prompt: "Uyda hech kim yo'q.", words: ["no one"], answers: ["There is no one at home.", "No one is at home."] },
      { prompt: "Senga biror narsa kerakmi?", words: ["need", "anything"], answers: ["Do you need anything?"] },
      { prompt: "Kecha u hech qayerga ketmadi.", words: ["anywhere"], answers: ["He didn't go anywhere yesterday."] },
      { prompt: "Hozir ular hech qayerga bormayapti.", words: ["anywhere"], answers: ["They aren't going anywhere now."] },
      { prompt: "Sen sifon haqida biror narsa bilasanmi?", words: ["anything", "drain trap"], answers: ["Do you know anything about the drain trap?", "Do you know anything about a drain trap?"] },
      { prompt: "Hech kim ip olib kelmadi.", words: ["no one", "thread"], answers: ["No one brought thread.", "No one brought any thread."] },
      { prompt: "Hech kim u yerga pastga tushmaydi.", words: ["no one", "go down"], answers: ["No one goes down there."] },
      { prompt: "Hech kim hech narsa demadi.", words: ["no one", "said", "anything"], answers: ["No one said anything."] },
      { prompt: "Menga hech narsa kerak emas va men hozir hech qayerga ketmayapman.", words: ["need", "anything", "anywhere"], answers: ["I don't need anything and I'm not going anywhere now."] },
      { prompt: "Hech kim sifon ichida hech narsa topa olmadi.", words: ["no one", "anything", "find", "drain trap"], answers: ["No one could find anything in the drain trap.", "No one could find anything inside the drain trap."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni tuzataman.", words: ["fix"], answers: ["I'll fix it."] },
      { prompt: "Ertaga men suvni almashtiraman.", words: ["change", "water"], answers: ["I'll change the water tomorrow."] },
      { prompt: "U (erkak) ertaga qaytib keladi.", words: ["be back"], answers: ["He will be back tomorrow."] },
      { prompt: "Biz ertaga asboblarni olib kelamiz.", words: ["bring", "tool"], answers: ["We will bring the tools tomorrow."] },
      { prompt: "Uzuk oqib ketmaydi.", words: ["wash away", "ring"], answers: ["The ring won't wash away."] },
      { prompt: "Ular ertaga bizga yordam bermaydi.", words: ["help"], answers: ["They won't help us tomorrow."] },
      { prompt: "Bu uzuk sifonning tubida qoladi.", words: ["stay", "bottom", "drain trap"], answers: ["The ring will stay at the bottom of the drain trap."] },
      { prompt: "Sen ertaga bu yerda bo'lasanmi?", words: ["be"], answers: ["Will you be here tomorrow?"] },
      { prompt: "Ertaga bizda imkoniyat bo'ladi.", words: ["have", "chance"], answers: ["We will have a chance tomorrow."] },
      { prompt: "Ertaga ular nima qilishadi?", words: ["do"], answers: ["What will they do tomorrow?", "What are they going to do tomorrow?"] },
      { prompt: "Men sening pak-o-matingni ertaga qaytaraman.", words: ["pack-o-mat", "bring back"], answers: ["I'll bring your pack-o-mat back tomorrow."] },
      { prompt: "Xavotir olma, men seni yuqoriga tortib olaman.", words: ["worry", "pull up"], answers: ["Don't worry, I'll pull you up."] },
      { prompt: "Ertaga hech kim uyga qaytib kelmaydi.", words: ["no one", "come back"], answers: ["No one will come back home tomorrow."] },
      { prompt: "Kanalizatsiyadan keladigan hid uy ichiga qaytib kirmaydi.", words: ["smell", "sewer", "get back"], answers: ["The smell from the sewer won't get back into the house."] }
    ]
  },
  {
    items: [
      { prompt: "Suv jo'mrakdan oqib chiqadi.", words: ["flow", "faucet"], answers: ["Water flows out of the faucet."] },
      { prompt: "Fiksi har kuni mashinalarga yordam beradi.", words: ["Fixie", "help"], answers: ["A Fixie helps machines every day."] },
      { prompt: "Suvning bir qismi sifonda qoladi.", words: ["stay", "drain trap"], answers: ["Some of the water stays in the drain trap.", "Some of the water will stay in the drain trap."] },
      { prompt: "Nolik har kuni maktabga boradi.", words: ["go", "school"], answers: ["Nolik goes to school every day."] },
      { prompt: "Bu pak-o-mat tez aylanadi.", words: ["spin around", "quickly"], answers: ["This pack-o-mat spins around quickly."] },
      { prompt: "Mening oyim har kuni uyga kech qaytadi.", words: ["come back", "late"], answers: ["My mom comes back home late every day."] },
      { prompt: "Simka har kuni kompyuter bilan ishlamaydi.", words: ["work with", "computer"], answers: ["Simka doesn't work with a computer every day."] },
      { prompt: "Dadam ertalab hech qachon uyda qolmaydi.", words: ["stay"], answers: ["My dad never stays at home in the morning."] },
      { prompt: "Tom har yili ota-onasi uchun tabriknoma bezaydi.", words: ["paint", "card"], answers: ["Tom paints a card for his parents every year."] },
      { prompt: "Tom Tomas oyisining uzugini hech qachon rakovinaga tushirmaydi.", words: ["drop", "sink"], answers: ["Tom Thomas never drops his mom's ring into the sink."] },
      { prompt: "Suv sifondan kanalizatsiyaga oqadi.", words: ["flow", "sewer"], answers: ["Water flows from the drain trap into the sewer."] },
      { prompt: "Tom Tomasning oyisi pak-o-matdan foydalanmaydi.", words: ["use", "pack-o-mat"], answers: ["Tom Thomas's mom doesn't use a pack-o-mat."] }
    ]
  },
  {
    items: [
      { prompt: "Men nima qilayotganimni bilaman.", words: ["know", "do"], answers: ["I know what I am doing."] },
      { prompt: "Nima qilayotganingga qara.", words: ["watch", "do"], answers: ["Watch what you are doing."] },
      { prompt: "Sifon qanday ishlashini bilasanmi?", words: ["know", "drain trap"], answers: ["Do you know how a drain trap works?"] },
      { prompt: "Dadam bu asbob nima uchun kerakligini bilmaydi.", words: ["know", "tool"], answers: ["My dad doesn't know what this tool is for."] },
      { prompt: "Men uning (erkak) hozir nima deyayotganini tushunmayman.", words: ["understand", "say"], answers: ["I don't understand what he is saying now."] },
      { prompt: "Menga hozir qayerga ketayotganingni ayt.", words: ["tell", "go"], answers: ["Tell me where you are going now."] },
      { prompt: "Oyim uzuk qayerda ekanini bilmaydi.", words: ["know", "ring"], answers: ["Mom doesn't know where the ring is."] },
      { prompt: "Kecha men uzukni qayerga tushirib yuborganimni unutdim.", words: ["forget", "drop"], answers: ["I forgot where I dropped the ring yesterday."] },
      { prompt: "Menga ayt, sen kecha nima uchun kech kelding?", words: ["tell", "late"], answers: ["Tell me why you came late yesterday."] },
      { prompt: "Oyim uzuk qayerda ekanini so'rayapti.", words: ["ask", "ring"], answers: ["Mom is asking where the ring is."] }
    ]
  },
  {
    items: [
      { prompt: "Dars tugaganda, biz uyga boramiz.", words: ["lesson", "go home"], answers: ["When the lesson ends, we go home.", "When the lesson ends, we will go home."] },
      { prompt: "Suvni o'chirganingda, uning bir qismi sifonda qoladi.", words: ["turn off", "stay"], answers: ["When you turn off the water, some of it stays in the drain trap.", "When you turn off the water, some of it will stay in the drain trap."] },
      { prompt: "Maktabdan keyin men har kuni dadamga yordam beraman.", words: ["after", "help"], answers: ["After school I help my dad every day."] },
      { prompt: "Bolalar maktabga borishdan oldin nonushta qilishadi.", words: ["before", "breakfast"], answers: ["Children eat breakfast before they go to school."] },
      { prompt: "Men ipni tortganimda, sen meni yuqoriga tort.", words: ["tug", "pull up"], answers: ["When I tug the thread, pull me up."] },
      { prompt: "Yosh Fiksilar pak-o-mat olishdan oldin imtihondan o'tishlari kerak.", words: ["before", "exam"], answers: ["Young Fixies have to pass an exam before they get pack-o-mats."] },
      { prompt: "Men sifonni tuzatgandan keyin, biz uzukni topdik.", words: ["after", "fix"], answers: ["After I fixed the drain trap, we found the ring."] },
      { prompt: "Kecha oyim uyga qaytib kelganda, men hammomda edim.", words: ["come back", "bathroom"], answers: ["Yesterday when my mom came back home, I was in the bathroom."] },
      { prompt: "Ertaga dars tugaganda, men senga qo'ng'iroq qilaman.", words: ["call", "lesson"], answers: ["When the lesson ends tomorrow, I will call you."] },
      { prompt: "Ertaga ularga yordam berishdan oldin, biz ip olib kelamiz.", words: ["before", "bring"], answers: ["Before we help them tomorrow, we will bring thread."] },
      { prompt: "Mashina ishlamay qolgandan keyin, Fiksilar yordamga keladi.", words: ["machine", "Fixie"], answers: ["After the machine stops working, the Fixies come to help."] },
      { prompt: "Men uzukni rakovinaga tushirib yuborganimdan keyin, bu haqda hech kimga aytmadim.", words: ["after", "drop"], answers: ["After I dropped the ring into the sink, I didn't tell anyone about it."] }
    ]
  },
  {
    items: [
      { prompt: "Kecha men juda charchagan edim, shuning uchun erta uxladim.", words: ["tired", "so"], answers: ["Yesterday I was very tired, so I slept early."] },
      { prompt: "Uzuk og'ir, shuning uchun u oqib ketmaydi.", words: ["heavy", "wash away"], answers: ["The ring is heavy, so it won't wash away.", "The ring is heavy, so it doesn't wash away."] },
      { prompt: "Fiksilar asboblarsiz ishlay olmaydi, shuning uchun ularga pak-o-matlar kerak.", words: ["tool", "need"], answers: ["Fixies can't work without tools, so they need pack-o-mats."] },
      { prompt: "Suv sifonda qoladi, shunda kanalizatsiya hidi uyga kirmaydi.", words: ["so", "smell"], answers: ["Water stays in the drain trap so the smell from the sewer won't get into the house."] },
      { prompt: "Ertaga biz ertaroq ketamiz, shunda hech kim kech qolmaydi.", words: ["so", "late"], answers: ["We will leave early tomorrow so no one will be late."] }
    ]
  },
  {
    items: [
      { prompt: "Uzuk suvdan og'irroq.", words: ["heavy", "ring"], answers: ["The ring is heavier than water."] },
      { prompt: "Mashina Fiksidan kattaroq.", words: ["big", "machine"], answers: ["A machine is bigger than a Fixie."] },
      { prompt: "Bu savol u savoldan qiyinroqmi?", words: ["hard", "question"], answers: ["Is this question harder than that question?"] },
      { prompt: "Bu asbob u asbobdan kichikroq.", words: ["small", "tool"], answers: ["This tool is smaller than that tool."] },
      { prompt: "Mening uzugim sening uzugingdan og'irroq emas.", words: ["ring", "heavy"], answers: ["My ring is not heavier than your ring."] },
      { prompt: "Bu pak-o-mat u pak-o-matdan ancha og'irroq.", words: ["much", "heavy"], answers: ["This pack-o-mat is much heavier than that pack-o-mat."] },
      { prompt: "Katta yoshli Fiksilar yosh Fiksilardan ko'ra ko'proq asbobga ega.", words: ["adult", "young"], answers: ["Adult Fixies have more tools than young Fixies."] },
      { prompt: "Kecha jo'mrakdan bugungidan ko'proq suv oqib chiqdi.", words: ["flow out", "faucet"], answers: ["More water flowed out of the faucet yesterday than today."] },
      { prompt: "Mashinalar Fiksilardan ancha kattaroq.", words: ["much", "big"], answers: ["Machines are much bigger than Fixies."] },
      { prompt: "Bu quvur u quvurdan ancha kichikroq, shuning uchun uzuk unga sig'maydi.", words: ["much", "small"], answers: ["This pipe is much smaller than that pipe, so the ring doesn't fit in it.", "This pipe is much smaller than that pipe, so the ring won't fit in it."] }
    ]
  },
  {
    items: [
      { prompt: "Agar uzukni tushirib yuborsang, u oqib ketmaydi.", words: ["drop", "wash away"], answers: ["If you drop the ring, it won't wash away."] },
      { prompt: "Agar ertaga yomg'ir yog'sa, biz uyda qolamiz.", words: ["rain", "stay"], answers: ["If it rains tomorrow, we will stay at home."] },
      { prompt: "Agar sen ipni tortsang, men seni yuqoriga tortib olaman.", words: ["tug", "pull up"], answers: ["If you tug the thread, I will pull you up."] },
      { prompt: "Agar tasodifan Fiksilarni ko'rsangiz, ularga yordam bering.", words: ["happen to", "Fixie"], answers: ["If you happen to see Fixies, help them."] },
      { prompt: "Agar sen kech qolsang, men seni kutmayman.", words: ["late", "wait"], answers: ["If you are late, I won't wait for you."] },
      { prompt: "Agar ular asbob olib kelishsa, biz mashinani tuzatamiz.", words: ["bring", "fix"], answers: ["If they bring tools, we will fix the machine."] },
      { prompt: "Agar sen hozir ketsang, bizda imkoniyat bo'lmaydi.", words: ["leave", "chance"], answers: ["If you leave now, we won't have a chance."] },
      { prompt: "Agar tasodifan uzukni rakovinaga tushirib yuborsang, u sifonning tubida qoladi.", words: ["happen to", "drop"], answers: ["If you happen to drop the ring into the sink, it will stay at the bottom of the drain trap."] }
    ]
  },
  {
    instruction: "Imkoniyat yoki qobiliyatni can, can't yoki could bilan ifodalang.",
    items: [
      { prompt: "Men suza olaman.", words: ["swim"], answers: ["I can swim."] },
      { prompt: "Sen menga yordam bera olasanmi?", words: ["help"], answers: ["Can you help me?"] },
      { prompt: "Men bu pak-o-matni tuzata olmayman.", words: ["fix", "pack-o-mat"], answers: ["I can't fix this pack-o-mat."] },
      { prompt: "Sizdan bir savol so'rasam bo'ladimi?", words: ["ask", "question"], answers: ["Can I ask you a question?"] },
      { prompt: "Qadimda Fiksilar patlarni topa olishgan.", words: ["feather", "find"], answers: ["Long ago, Fixies could find feathers."] },
      { prompt: "Siz ertalab bu yerga kela olasizmi?", words: ["come"], answers: ["Can you come here in the morning?"] },
      { prompt: "U (ayol) kecha uyga kela olmadi.", words: ["come", "home"], answers: ["She couldn't come home yesterday."] },
      { prompt: "Bola imtihondan o'tmasdan pak-o-mat ola olmaydi.", words: ["child", "exam"], answers: ["A child can't get a pack-o-mat without passing an exam."] },
      { prompt: "U (erkak) kecha hamma narsani takrorlay olmadi.", words: ["repeat", "everything"], answers: ["He couldn't repeat everything yesterday."] },
      { prompt: "Qanday qilib biz uzukni sifondan chiqarib ola olamiz?", words: ["get out", "drain trap"], answers: ["How can we get the ring out of the drain trap?"] },
      { prompt: "Kecha hech kim uzukni sifondan chiqarib ola olmadi.", words: ["no one", "ring"], answers: ["No one could get the ring out of the drain trap yesterday."] },
      { prompt: "Agar sen yordam bersang, biz uni tez tuzata olamiz.", words: ["fix", "quickly"], answers: ["If you help, we can fix it quickly."] }
    ]
  },
  {
    items: [
      { prompt: "Men ertaga maktabga borishim kerak.", words: ["have to", "school"], answers: ["I have to go to school tomorrow."] },
      { prompt: "Bolalar qunt bilan o'qishlari kerak.", words: ["have to", "study"], answers: ["Children have to study hard."] },
      { prompt: "U (ayol) hozir uyga qaytishi kerak.", words: ["have to", "come back"], answers: ["She has to come back home now."] },
      { prompt: "Bugun ertalab bizga hech narsa qilish shart emas.", words: ["have to"], answers: ["We don't have to do anything this morning."] },
      { prompt: "Kecha men suvni almashtirishim kerak edi.", words: ["have to", "change"], answers: ["I had to change the water yesterday."] },
      { prompt: "Nega sen hozir sifonni tuzatishing kerak?", words: ["have to", "fix"], answers: ["Why do you have to fix the drain trap now?"] },
      { prompt: "Yosh Fiksi pak-o-mat olishi uchun imtihondan o'tishi kerak.", words: ["have to", "pass"], answers: ["A young Fixie has to pass an exam to get a pack-o-mat."] }
    ]
  },
  {
    instruction: "«have got to» tuzilmasidan foydalaning.",
    items: [
      { prompt: "Men ketishim kerak.", words: ["go"], answers: ["I have got to go."] },
      { prompt: "Sen hozir bu yerga kelishing kerak.", words: ["come"], answers: ["You have got to come here now."] },
      { prompt: "Biz uzukni topishimiz kerak!", words: ["find", "ring"], answers: ["We have got to find the ring!"] }
    ]
  },
  {
    instruction: "«know how to» tuzilmasidan foydalaning.",
    items: [
      { prompt: "Men suzishni bilaman.", words: ["swim"], answers: ["I know how to swim."] },
      { prompt: "Nolik kompyuterni tuzatishni bilmaydi.", words: ["fix"], answers: ["Nolik doesn't know how to fix a computer."] },
      { prompt: "Menga pak-o-matdan qanday foydalanishni ko'rsat.", words: ["show", "use"], answers: ["Show me how to use the pack-o-mat."] },
      { prompt: "Fiksilar mashinalarga qanday yordam berishni bilishadi.", words: ["Fixie", "machine", "help"], answers: ["Fixies know how to help machines."] }
    ]
  },
  {
    items: [
      { prompt: "Xavotir olma.", words: ["worry"], answers: ["Don't worry."] },
      { prompt: "Borib ipni olib kel.", words: ["go", "thread"], answers: ["Go get the thread."] },
      { prompt: "Tugmani bosma.", words: ["push", "button"], answers: ["Don't push the button."] },
      { prompt: "Mana bu yerga qara!", words: ["look"], answers: ["Look here!"] },
      { prompt: "Hammomga kir va suvni o'chir.", words: ["bathroom", "turn off"], answers: ["Go into the bathroom and turn off the water."] },
      { prompt: "Nima qilayotganingga qara, uzukni rakovinaga tushirib yuborma!", words: ["watch", "drop"], answers: ["Watch what you are doing, don't drop the ring into the sink!"] }
    ]
  },
  {
    instruction: "«should» bilan so'roq gap tuzing.",
    items: [
      { prompt: "Men kutaymi?", words: ["wait"], answers: ["Should I wait?"] },
      { prompt: "Men uni hozir tuzataymi?", words: ["fix"], answers: ["Should I fix it now?"] },
      { prompt: "Men oyimga uzuk haqida aytaymi?", words: ["tell", "ring"], answers: ["Should I tell my mom about the ring?"] },
      { prompt: "Biz yana pastga tushaymi yoki shu yerda kutaylikmi?", words: ["go down", "wait"], answers: ["Should we go down again or wait here?"] }
    ]
  },
  {
    items: [
      { prompt: "Mana shunday qil.", words: ["like this"], answers: ["Do it like this."] },
      { prompt: "Ha, ipni xuddi shunday tort.", words: ["like that", "tug"], answers: ["Yes, tug the thread like that."] },
      { prompt: "Xuddi dadam kabi, men asboblar bilan ishlayman.", words: ["just like", "tool"], answers: ["Just like my dad, I work with tools."] },
      { prompt: "Nega sen buni hozir mana bunday qilyapsan?", words: ["like this"], answers: ["Why are you doing it like this now?"] }
    ]
  },
  {
    items: [
      { prompt: "Kecha uzuk suv bilan oqib ketdi.", words: ["wash away", "ring"], answers: ["The ring washed away with the water yesterday."] },
      { prompt: "Suv hamma narsani oqizib ketmaydi.", words: ["wash away"], answers: ["Water doesn't wash everything away."] },
      { prompt: "Sifon bo'lmasa, uzuk oqib ketadi.", words: ["wash away", "drain trap"], answers: ["Without a drain trap, the ring will wash away."] }
    ]
  },
  {
    items: [
      { prompt: "Suvni o'chir.", words: ["turn off"], answers: ["Turn off the water."] },
      { prompt: "Kecha men kompyuterni o'chirmadim.", words: ["turn off"], answers: ["I didn't turn off the computer yesterday."] },
      { prompt: "Ertaga dadam ventilyatorni o'chiradi.", words: ["turn off", "fan"], answers: ["My dad will turn off the fan tomorrow."] },
      { prompt: "Nega sen jo'mrakni o'chirmading?", words: ["turn off", "faucet"], answers: ["Why didn't you turn off the faucet?"] }
    ]
  },
  {
    items: [
      { prompt: "Suv sifonga pastga tushadi.", words: ["go down"], answers: ["The water goes down into the drain trap."] },
      { prompt: "Nolik hozir pastga tushyapti.", words: ["go down"], answers: ["Nolik is going down now."] },
      { prompt: "Ertaga biz sifon ichiga pastga tushamiz.", words: ["go down"], answers: ["We will go down into the drain trap tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Meni yuqoriga tort!", words: ["pull up"], answers: ["Pull me up!"] },
      { prompt: "Kecha Simka Nolikni yuqoriga tortib oldi.", words: ["pull up"], answers: ["Simka pulled Nolik up yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Oyim ertaga qaytib keladi.", words: ["come back"], answers: ["My mom will come back tomorrow."] },
      { prompt: "Kecha hech kim qaytib kelmadi.", words: ["come back", "no one"], answers: ["No one came back yesterday."] },
      { prompt: "Sen ertaga qachon qaytib kelasan?", words: ["come back"], answers: ["When will you come back tomorrow?"] }
    ]
  },
  {
    items: [
      { prompt: "Mening pak-o-matimni qaytarib olib kel.", words: ["bring back"], answers: ["Bring back my pack-o-mat."] },
      { prompt: "Kecha Tom kitobni qaytarib olib keldi.", words: ["bring back", "book"], answers: ["Tom brought the book back yesterday."] },
      { prompt: "Nega sen mening ipimni qaytarib olib kelmading?", words: ["bring back", "thread"], answers: ["Why didn't you bring back my thread?"] }
    ]
  },
  {
    items: [
      { prompt: "Uzukni sifondan chiqarib ol.", words: ["get out", "ring"], answers: ["Get the ring out of the drain trap."] },
      { prompt: "Ular asbobni quvurdan chiqarib olishdi.", words: ["get out", "tool"], answers: ["They got the tool out of the pipe."] },
      { prompt: "Ertaga biz ipni quti ichidan chiqarib olamiz.", words: ["get out", "thread"], answers: ["We will get the thread out of the box tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Hozir jo'mrakdan suv oqib chiqmayapti.", words: ["flow out", "faucet"], answers: ["Water isn't flowing out of the faucet now."] },
      { prompt: "Kecha rakovinadan suv oqib chiqdi.", words: ["flow out", "sink"], answers: ["Water flowed out of the sink yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Pak-o-mat hozir aylanyapti.", words: ["spin around"], answers: ["The pack-o-mat is spinning around now."] },
      { prompt: "Mashinaning ichidagi g'ildirak juda tez aylanadi.", words: ["spin around", "wheel", "quickly"], answers: ["The wheel inside the machine spins around very quickly."] }
    ]
  },
  {
    items: [
      { prompt: "Pak-o-mat ilgakni otib chiqaradi.", words: ["shoot out", "hook"], answers: ["The pack-o-mat shoots out a hook."] },
      { prompt: "Kecha pak-o-mat hatto parashyutni ham otib chiqardi.", words: ["shoot out", "parachute"], answers: ["Yesterday the pack-o-mat even shot out a parachute."] }
    ]
  },
  {
    items: [
      { prompt: "Hozir men ipni tortyapman.", words: ["tug on"], answers: ["I am tugging on the thread now."] }
    ]
  },
  {
    items: [
      { prompt: "Avval raqamni yozib qo'y, keyin chiziqcha qo'y.", words: ["put down", "dash"], answers: ["First put down the number, and then put a dash."] }
    ]
  },
  {
    items: [
      { prompt: "Kecha Nolik va Simka yana Fiksilarga aylanishdi.", words: ["turn into", "Fixie"], answers: ["Nolik and Simka turned back into Fixies yesterday."] }
    ]
  },
  {
    instruction: "«in a flash» iborasidan foydalaning.",
    items: [
      { prompt: "Men bir zumda qaytaman.", answers: ["I will be back in a flash."] },
      { prompt: "Kecha Simka bir zumda ipni topdi.", answers: ["Yesterday Simka found the thread in a flash."] },
      { prompt: "Ertaga ular mashinani bir zumda tuzatishadi.", answers: ["They will fix the machine in a flash tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Bizda ip juda ko'p.", words: ["plenty of", "thread"], answers: ["We have plenty of thread."] },
      { prompt: "Kecha uyda suv juda ko'p edi.", words: ["plenty of", "water"], answers: ["There was plenty of water at home yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Hammasi nazorat ostida.", words: ["under control"], answers: ["Everything is under control."] },
      { prompt: "Hozir vaziyat nazorat ostida emas.", words: ["under control"], answers: ["The situation is not under control now."] }
    ]
  },
  {
    items: [
      { prompt: "Kecha biz biroz muddatga kutdik.", words: ["wait", "little while"], answers: ["We waited for a little while yesterday."] },
      { prompt: "Men sening pak-o-matingni ertaga biroz muddatga olib turaman.", words: ["borrow", "little while"], answers: ["I will borrow your pack-o-mat for a little while tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Pak-o-mat ichida har xil asboblar bor.", words: ["all sorts", "tool"], answers: ["There are all sorts of tools in the pack-o-mat."] },
      { prompt: "Kecha dadam bizga har xil narsalar haqida aytdi.", words: ["all sorts", "tell"], answers: ["Dad told us about all sorts of things yesterday."] }
    ]
  },
  {
    instruction: "«how in the world» iborasi bilan hayrat yoki qiyinchilikni bildiruvchi savol tuzing.",
    items: [
      { prompt: "Axir qanday qilib Fiksilar bunday og'ir pak-o-matni ko'tarishadi?", answers: ["How in the world do Fixies carry such a heavy pack-o-mat?"] },
      { prompt: "Axir qanday qilib u (erkak) hamma narsani bir kunda unutdi?", answers: ["How in the world did he forget everything in one day?"] }
    ]
  },
  {
    items: [
      { prompt: "Kecha Simka vaziyatni qutqardi.", words: ["save", "day"], answers: ["Simka saved the day yesterday."] },
      { prompt: "Ertaga bu asbob vaziyatni qutqaradi.", words: ["save", "day"], answers: ["This tool will save the day tomorrow."] }
    ]
  },
  {
    instruction: "«That's what ... for» tuzilmasidan foydalaning.",
    items: [
      { prompt: "Do'stlar shuning uchun kerak.", words: ["friend"], answers: ["That's what friends are for."] },
      { prompt: "Asboblar shuning uchun kerak.", words: ["tool"], answers: ["That's what tools are for."] }
    ]
  },
  {
    items: [
      { prompt: "Fiksilar asboblarsiz kun ko'ra olmaydi.", words: ["get by", "tool"], answers: ["Fixies can't get by without tools."] }
    ]
  },
  {
    items: [
      { prompt: "Demak, bizda hali ham imkoniyat bor!", words: ["that means", "still", "chance"], answers: ["That means we still have a chance!"] }
    ]
  },
  {
    items: [
      { prompt: "Ana endi bu tasodif ekan! Biz ikkalamiz ham kecha shu yerga keldik.", words: ["coincidence"], answers: ["Now that's a coincidence! We both came here yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Har bir bola maktabga boradi.", words: ["every", "child"], answers: ["Every child goes to school."] },
      { prompt: "Yosh Fiksilarning hali o'z pak-o-matlari yo'q.", words: ["young", "own"], answers: ["Young Fixies don't have their own pack-o-mats yet."] },
      { prompt: "Har bir katta yoshli Fiksi o'z pak-o-matiga ega.", words: ["every", "adult", "own"], answers: ["Every adult Fixie has their own pack-o-mat.", "Every adult Fixie has his or her own pack-o-mat."] },
      { prompt: "Har bir Fiksi o'z asboblarini yaxshi biladi.", words: ["every", "own"], answers: ["Every Fixie knows their own tools well.", "Every Fixie knows his or her own tools well."] },
      { prompt: "Kecha har bir bola o'z ipini olib keldi.", words: ["every", "own"], answers: ["Every child brought their own thread yesterday.", "Every child brought his or her own thread yesterday."] },
      { prompt: "Katta yoshli Fiksilar yosh Fiksilarga har kuni yordam berishadi.", words: ["adult", "young"], answers: ["Adult Fixies help young Fixies every day."] }
    ]
  },
  {
    instruction: "Aytilgan gapni said yoki told bilan ifodalang (reported speech).",
    items: [
      { prompt: "Nolik (erkak) pak-o-mat kerakligini aytdi.", words: ["said", "need"], answers: ["Nolik said he needed a pack-o-mat.", "Nolik said he needs a pack-o-mat."] },
      { prompt: "Simka (ayol) ip bor ekanini aytdi.", words: ["said", "thread"], answers: ["Simka said she had thread.", "Simka said she has thread."] },
      { prompt: "Dadam ertaga uyga qaytishini aytdi.", words: ["said", "come back"], answers: ["My dad said he would come back home tomorrow.", "My dad said he will come back home tomorrow."] },
      { prompt: "Oyim menga uzukni qaytarib olib kelishimni aytdi.", words: ["tell", "bring back"], answers: ["Mom told me to bring back the ring."] },
      { prompt: "Dadam menga hammomdagi suvni o'chirishimni aytdi.", words: ["tell", "turn off"], answers: ["Dad told me to turn off the water in the bathroom."] }
    ]
  },
  {
    instruction: "Inkor shakldagi so'roq gap (Don't you ...?, Didn't you ...?) tuzing.",
    items: [
      { prompt: "Nahotki sen hech narsa bilmaysan?", words: ["know", "anything"], answers: ["Don't you know anything?"] },
      { prompt: "Nahotki sen uzukni ko'rmading?", words: ["see", "ring"], answers: ["Didn't you see the ring?"] },
      { prompt: "Nahotki ular hozir uyda emas?", words: ["home"], answers: ["Aren't they at home now?"] },
      { prompt: "Nahotki Fiksilar asboblarsiz ishlay olmaydi?", words: ["Fixie", "tool"], answers: ["Can't Fixies work without tools?"] }
    ]
  },
  {
    items: [
      { prompt: "Sen bu yerda bo'lganing juda zo'r.", words: ["great"], answers: ["It's great you're here."] }
    ]
  },
  {
    items: [
      { prompt: "Bu maxsus egri quvur.", words: ["special", "curved", "pipe"], answers: ["This is a special curved pipe."] },
      { prompt: "Sifon rakovina kosasining ostida joylashgan.", words: ["drain trap", "under", "sink basin"], answers: ["The drain trap is under the sink basin."] },
      { prompt: "Kecha men uzukni rakovina kosasiga tushirib yubordim.", words: ["drop", "sink basin"], answers: ["I dropped the ring into the sink basin yesterday."] }
    ]
  },
  {
    instruction: "«be made that way» iborasidan foydalaning.",
    items: [
      { prompt: "Bu quvur shunday yasalgan, shuning uchun suv oqib ketmaydi.", words: ["pipe", "flow out"], answers: ["This pipe is made that way, so the water won't flow out."] },
      { prompt: "Ryukzak shunday yasalgan, shuning uchun asboblar tushib ketmaydi.", words: ["backpack", "tool", "fall out"], answers: ["The backpack is made that way, so the tools won't fall out."] }
    ]
  },
  {
    items: [
      { prompt: "Nima qilayotganingga ehtiyot bo'l, azizim!", words: ["watch", "dear"], answers: ["Watch what you're doing, dear!"] }
    ]
  },
  {
    items: [
      { prompt: "Nomi aytganidek, bu mashina juda tez.", words: ["just like", "name"], answers: ["Just like the name says, this machine is very fast."] },
      { prompt: "Fiksilar yordam berish uchun yashaydi.", words: ["live", "help"], answers: ["Fixies live to help."] },
      { prompt: "Nolik asboblar bilan ishlash uchun yashaydi.", words: ["live", "tool"], answers: ["Nolik lives to work with tools."] },
      { prompt: "Bu maishiy qurilma ishlamayapti.", words: ["appliance"], answers: ["This appliance isn't working."] },
      { prompt: "Kecha men maishiy qurilmani tuzatdim.", words: ["appliance", "fix"], answers: ["I fixed the appliance yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Ularda pak-o-mat deb ataladigan ryukzaklar bor.", words: ["backpack", "call"], answers: ["They have backpacks called pack-o-mats."] },
      { prompt: "Kecha men ryukzakimni uyda qoldirdim.", words: ["backpack", "leave"], answers: ["I left my backpack at home yesterday."] }
    ]
  },
  {
    instruction: "Joy bildiruvchi birikmani gap boshiga qo'yib tuzing (Inside ... are ...).",
    items: [
      { prompt: "Qutining ichida har xil asboblar bor.", words: ["all sorts", "tool", "box"], answers: ["Inside the box are all sorts of tools."] },
      { prompt: "Rakovinaning ostida egri quvur bor.", words: ["under", "curved", "pipe"], answers: ["Under the sink is a curved pipe."] }
    ]
  },
  {
    items: [
      { prompt: "Pak-o-mat magnitni ham otib chiqaradi.", words: ["shoot out", "magnet"], answers: ["The pack-o-mat shoots out a magnet too."] },
      { prompt: "Simka magnit bilan uzukni qidirdi.", words: ["magnet", "look for"], answers: ["Simka looked for the ring with a magnet."] }
    ]
  },
  {
    items: [
      { prompt: "Yosh Fiksi hali to'laqonli Fiksi emas.", words: ["young", "full-fledged"], answers: ["A young Fixie is not a full-fledged Fixie yet."] },
      { prompt: "Katta yoshli Fiksi to'laqonli Fiksi huquqlariga ega.", words: ["adult", "full-fledged", "right"], answers: ["An adult Fixie has the rights of a full-fledged Fixie."] }
    ]
  },
  {
    items: [
      { prompt: "Yosh Fiksilar faqat imtihondan keyin pak-o-mat olishadi.", words: ["young", "only after", "exam"], answers: ["Young Fixies get pack-o-mats only after the exam."] },
      { prompt: "Biz faqat dars tugagandan keyin uyga boramiz.", words: ["only after"], answers: ["We go home only after the lesson ends."] }
    ]
  },
  {
    items: [
      { prompt: "Sen haqiqatan ham ipni topdingmi?", words: ["really", "thread"], answers: ["Did you really find the thread?"] },
      { prompt: "Bu mashina haqiqatan ham og'ir.", words: ["really", "heavy"], answers: ["This machine is really heavy."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
