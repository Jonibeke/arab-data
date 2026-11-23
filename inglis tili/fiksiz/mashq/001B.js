const mashq = [
  {
    items: [
      { prompt: "Suv oqizgichi rakovinadan suvni olib ketadi.", words: ["drain", "sink"], answers: ["The drain carries water away from the sink."] },
      { prompt: "Sifon rakovina kosasining ostida joylashgan.", words: ["drain trap", "sink basin"], answers: ["The drain trap is under the sink basin."] },
      { prompt: "Sifon rakovina kosasining ostida joylashgan maxsus egri quvurdir.", words: ["drain trap", "special", "curved pipe", "sink basin"], answers: ["A drain trap is a special curved pipe under the sink basin."] }
    ]
  },
  {
    items: [
      { prompt: "Kel, menga yordam ber!", words: ["come help me"], answers: ["Come help me!"] },
      { prompt: "Ventilyatorga bu kerak.", words: ["fan", "that"], answers: ["The fan needs that."] },
      { prompt: "Ventilyator va kompyuterga bu kerak.", words: ["fan", "computer", "that"], answers: ["The fan and the computer need that."] },
      { prompt: "Hoy, Nolik, kel, menga yordam ber! Kompyuterga ham shu narsa kerak.", words: ["come help me", "computer", "that"], answers: ["Hey, Nolik, come help me! The computer needs that."] }
    ]
  },
  {
    items: [
      { prompt: "Hozir emas, men tabriknoma bezayapman.", words: ["not right now", "painting a card"], answers: ["Not right now, I am painting a card."] },
      { prompt: "Hozir emas, Tom Tomas bilan ota-onasi uchun tabriknoma bezayapmiz.", words: ["not right now", "painting a card", "parents"], answers: ["Not right now, Tom Thomas and I are painting a card for his parents."] },
      { prompt: "Hozir emas, biz hozir kompyuter bilan ishlayapmiz.", words: ["not right now"], answers: ["Not right now, we are working with the computer."] }
    ]
  },
  {
    items: [
      { prompt: "Men hozir tabriknoma bezayapman.", words: ["painting a card"], answers: ["I am painting a card now."] },
      { prompt: "Tom Tomas hozir suvni almashtiryapti.", words: ["changing the water"], answers: ["Tom Thomas is changing the water now."] },
      { prompt: "Fiksilar hozir asboblar bilan ishlashyapti.", words: ["working with tools"], answers: ["The Fixies are working with tools now."] },
      { prompt: "Sen hozir qayerga ketyapsan?", answers: ["Where are you going now?"] },
      { prompt: "Sen hozir kim bilan gaplashyapsan?", answers: ["Who are you talking with now?"] },
      { prompt: "U hozir hammomda nima qilyapti?", answers: ["What is she doing in the bathroom now?"] },
      { prompt: "U hozir menga yordam bermayapti.", answers: ["He isn't helping me now."] },
      { prompt: "Men hozir suzmayapman.", answers: ["I am not swimming now."] },
      { prompt: "Pak-o-mat hozir aylanayaptimi?", words: ["spinning around"], answers: ["Is the pack-o-mat spinning around now?"] },
      { prompt: "Ular hozir kompyuterni tuzatishyaptimi?", words: ["fixing the computer"], answers: ["Are they fixing the computer now?"] },
      { prompt: "Nolik hozir ipni tortyaptimi?", words: ["tugging on the thread"], answers: ["Is Nolik tugging on the thread now?"] },
      { prompt: "Biz hozir uzukni sifondan chiqarib olyapmiz.", words: ["getting the ring out of the drain trap"], answers: ["We are getting the ring out of the drain trap now."] }
    ]
  },
  {
    items: [
      { prompt: "Sen juda charchagan bo'lsang kerak.", words: ["tired"], answers: ["You must be so tired."] },
      { prompt: "Tom Tomas juda charchagan bo'lsa kerak.", words: ["tired"], answers: ["Tom Thomas must be very tired."] },
      { prompt: "Ular hozir juda charchagan bo'lsa kerak.", words: ["tired"], answers: ["They must be very tired now."] },
      { prompt: "U hozir hammomda bo'lsa kerak.", words: ["bathroom"], answers: ["She must be in the bathroom now."] },
      { prompt: "Bu sen uchun bo'lsa kerak.", words: ["for you"], answers: ["It must be for you."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerga kelganing juda yaxshi bo'ldi.", words: ["really great", "you're here"], answers: ["It's really great you're here."] },
      { prompt: "Simkaning bu yerda ekanligi juda yaxshi.", words: ["great"], answers: ["It's great that Simka is here."] },
      { prompt: "Menda bir savol bor.", words: ["have a question"], answers: ["I have a question."] },
      { prompt: "Menda uzuk haqida bir savol bor.", words: ["have a question"], answers: ["I have a question about the ring."] },
      { prompt: "Bu so'z F harfi bilan yoziladimi?", words: ["spelled with an F"], answers: ["Is this word spelled with an F?"] },
      { prompt: "12-yillik sana iborasi V harfi bilan yoziladimi?", words: ["12th anniversary", "spelled with a V"], answers: ["Is 12th anniversary spelled with a V?"] },
      { prompt: "Salom, Simka! Bu yerga kelganing juda yaxshi bo'ldi.", words: ["really great", "you're here"], answers: ["Hi, Simka! It's really great you're here."] },
      { prompt: "Anniversary so'zi F harfi bilan yoziladimi yoki V harfimi?", words: ["anniversary", "spelled with an F", "with a V"], answers: ["Is anniversary spelled with an F or with a V?"] }
    ]
  },
  {
    items: [
      { prompt: "Avval 12 raqamini yoz, keyin chiziqcha qo'y.", words: ["first", "put down", "number", "dash"], answers: ["First put down the number 12, then put a dash."] },
      { prompt: "Avval 12 raqamini yoz.", words: ["put down", "number"], answers: ["First put down the number 12."] },
      { prompt: "Uning yoniga chiziqcha qo'y, keyin th harflarini yoz.", words: ["on there", "put a dash", "then a th"], answers: ["Put a dash on there and then a th."] },
      { prompt: "Lekin avval suvni almashtiraman.", words: ["but first", "change the water"], answers: ["But first I'll change the water."] },
      { prompt: "Men hozir qaytaman.", words: ["be right back"], answers: ["I'll be right back."] }
    ]
  },
  {
    items: [
      { prompt: "Onam kecha uzukni hammomda qoldirdi.", words: ["left", "ring", "bathroom"], answers: ["My mom left the ring in the bathroom yesterday."] },
      { prompt: "Tom Tomas kecha tabriknomasini shu yerda qoldirdi.", words: ["left", "card"], answers: ["Tom Thomas left his card here yesterday."] },
      { prompt: "Men kecha uzukni rakovinaga tushirib yubordim.", words: ["dropped", "ring", "into the sink"], answers: ["I dropped the ring into the sink yesterday."] },
      { prompt: "Nolik bugun ertalab ipni polga tushirib yubordi.", words: ["dropped", "thread"], answers: ["Nolik dropped the thread on the floor this morning."] },
      { prompt: "U kecha ota-onasining alohida kunini barbod qildi.", words: ["spoiled", "parents' special day"], answers: ["He spoiled his parents' special day yesterday."] },
      { prompt: "Men ularning alohida kunini barbod qilmadim.", words: ["spoiled"], answers: ["I didn't spoil their special day."] },
      { prompt: "Sen kecha uzukni rakovinaga tushirib yubordingmi?", words: ["drop", "into the sink"], answers: ["Did you drop the ring into the sink yesterday?"] },
      { prompt: "Onang uzukni hammomda qoldirdimi?", words: ["leave", "ring", "bathroom"], answers: ["Did your mom leave the ring in the bathroom?"] },
      { prompt: "U kecha ipni shu yerda qoldirmadi.", words: ["leave", "thread"], answers: ["She didn't leave the thread here yesterday."] },
      { prompt: "Uzuk kecha rakovinaga tushib ketdi.", words: ["dropped", "into the sink"], answers: ["The ring dropped into the sink yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Men nima qilib qo'ydim?", answers: ["What have I done?"] },
      { prompt: "Men uzukni rakovinaga tushirib yubordim, endi u u yerda.", words: ["dropped", "ring", "into the sink"], answers: ["I have dropped the ring into the sink."] },
      { prompt: "Men oyim va dadamning alohida kunini barbod qilib qo'ydim.", words: ["spoiled", "special day"], answers: ["I have spoiled my mom and dad's special day."] },
      { prompt: "U suvni allaqachon almashtirdi.", words: ["changed the water"], answers: ["She has already changed the water."] },
      { prompt: "U uzukni hammomda qoldirib ketgan.", words: ["left", "ring", "bathroom"], answers: ["He has left the ring in the bathroom."] },
      { prompt: "Sen ipni qaytarib olib keldingmi?", words: ["brought", "thread", "back"], answers: ["Have you brought the thread back?"] },
      { prompt: "Ular sifonni tuzatishdimi?", words: ["fixed", "drain trap"], answers: ["Have they fixed the drain trap?"] },
      { prompt: "Suv sifon ichiga oqib tushdi va hozir ham o'sha yerda.", words: ["flowed", "drain trap"], answers: ["The water has flowed into the drain trap."] },
      { prompt: "Biz hali uzukni sifondan chiqarib olmadik.", words: ["got", "ring", "out of the trap"], answers: ["We haven't got the ring out of the trap yet."] },
      { prompt: "Tom Tomas uyga qaytib keldimi?", words: ["come back"], answers: ["Has Tom Thomas come back home?"] }
    ]
  },
  {
    items: [
      { prompt: "Kecha soat sakkizda uzuk rakovina yonida yotgan edi.", words: ["was lying", "ring"], answers: ["The ring was lying by the sink at eight yesterday."] },
      { prompt: "Men kirganimda, u suvni almashtirayotgan edi.", words: ["was changing the water"], answers: ["She was changing the water when I came in."] },
      { prompt: "Tom Tomas o'sha paytda nima deyayotgan edi?", words: ["was saying"], answers: ["What was Tom Thomas saying at that moment?"] },
      { prompt: "Ular kecha soat yettida kompyuter bilan ishlayotgan edilar.", words: ["were working with the computer"], answers: ["They were working with the computer at seven yesterday."] },
      { prompt: "U o'sha paytda men bilan gaplashmayotgan edi.", words: ["wasn't talking with"], answers: ["He wasn't talking with me then."] },
      { prompt: "U kelganida, Simka tabriknoma bezayotgan edimi?", words: ["was painting a card"], answers: ["Was Simka painting a card when he came?"] }
    ]
  },
  {
    items: [
      { prompt: "Mana, butun kunimiz barbod bo'ldi!", words: ["there goes", "the day"], answers: ["There goes the day!"] },
      { prompt: "Endi imkoniyatimiz ham barbod bo'ldi!", words: ["there goes", "chance"], answers: ["There goes our chance!"] },
      { prompt: "Mana, rejamiz ham barbod bo'ldi!", words: ["there goes", "plan"], answers: ["There goes our plan!"] }
    ]
  },
  {
    items: [
      { prompt: "U hech qayerga oqib ketmadi.", words: ["didn't", "wash", "anywhere"], answers: ["It didn't wash anywhere."] },
      { prompt: "Men kecha hech qayerga bormadim.", words: ["didn't", "anywhere"], answers: ["I didn't go anywhere yesterday."] },
      { prompt: "U kecha hech qayerga ketmadi.", words: ["didn't", "anywhere"], answers: ["He didn't go anywhere yesterday."] },
      { prompt: "U kecha hech qayerda ishlamadi.", words: ["didn't", "work", "anywhere"], answers: ["He didn't work anywhere yesterday."] },
      { prompt: "Men ipni hech qayerga qo'ymadim.", words: ["didn't", "thread", "anywhere"], answers: ["I didn't put the thread anywhere."] },
      { prompt: "Ular maktabdan keyin hech qayerga borishmadi.", words: ["didn't", "anywhere"], answers: ["They didn't go anywhere after school."] },
      { prompt: "Biz uzukni hech qayerdan topmadik.", words: ["didn't", "ring", "anywhere"], answers: ["We didn't find the ring anywhere."] },
      { prompt: "Ventilyator kecha ishlamadi.", words: ["fan", "didn't", "work"], answers: ["The fan didn't work yesterday."] },
      { prompt: "Suvni o'chirganimizdan keyin suv hech qayerga oqmadi.", words: ["water", "didn't", "flow", "anywhere"], answers: ["The water didn't flow anywhere after we turned it off."] },
      { prompt: "Men uy ichida uzukni hech qayerga tushirib yubormadim.", words: ["didn't", "drop", "ring", "anywhere"], answers: ["I didn't drop the ring anywhere in the house."] }
    ]
  },
  {
    items: [
      { prompt: "Senda tikuv ipi bormi?", words: ["any", "thread"], answers: ["Do you have any thread?"] },
      { prompt: "Sifon haqida biror savoling bormi?", words: ["any", "question"], answers: ["Do you have any questions about the drain trap?"] },
      { prompt: "Men kanalizatsiya haqida hech narsa bilmayman.", words: ["anything", "sewer"], answers: ["I don't know anything about the sewer."] },
      { prompt: "Nahotki sifon qanday ishlashi haqida hech narsa bilmaysan?", words: ["don't you know", "anything", "drain trap"], answers: ["Don't you know anything about how a drain trap works?"] },
      { prompt: "Sen hammomda biror narsa ko'rdingmi?", words: ["anything", "bathroom"], answers: ["Did you see anything in the bathroom?"] },
      { prompt: "U hozir hech narsaga muhtoj emas.", words: ["anything", "need"], answers: ["She doesn't need anything now."] },
      { prompt: "Ularda biror asbob bormi?", words: ["any", "tools"], answers: ["Do they have any tools?"] },
      { prompt: "Menda hech qanday ip yo'q.", words: ["any", "thread"], answers: ["I don't have any thread."] },
      { prompt: "Nima haqida?", words: ["about a what"], answers: ["About a what?"] },
      { prompt: "Pak-o-mat haqida biror narsa bilasanmi?", words: ["anything", "pack-o-mat"], answers: ["Do you know anything about the pack-o-mat?"] }
    ]
  },
  {
    items: [
      { prompt: "Men sifon qanday ishlashini bilmayman.", words: ["how", "drain trap", "works"], answers: ["I don't know how a drain trap works."] },
      { prompt: "Sen jo'mrak qanday ishlashini bilasanmi?", words: ["how", "faucet", "works"], answers: ["Do you know how a faucet works?"] },
      { prompt: "U suv sifon ichiga qanday oqishini tushuntirdi.", words: ["how", "water", "flows", "drain trap"], answers: ["He explained how water flows into the drain trap."] },
      { prompt: "Ular pak-o-mat qanday aylanishini bilishadi.", words: ["how", "pack-o-mat", "spins around"], answers: ["They know how the pack-o-mat spins around."] },
      { prompt: "Sen uzukni sifondan qanday chiqarib olishni bilasanmi?", words: ["how", "get", "ring", "out of the drain trap"], answers: ["Do you know how to get the ring out of the drain trap?"] }
    ]
  },
  {
    items: [
      { prompt: "Sifon kanalizatsiyadan keladigan hid uyga qaytib kirmasligi uchun shunday tuzilgan.", words: ["made that way", "smell", "sewer", "get back", "house"], answers: ["The drain trap is made that way so the smell from the sewer won't get back into the house."] },
      { prompt: "Quvur kanalizatsiya hidi xonaga kirmasligi uchun shunday yasalgan.", words: ["made that way", "smell", "sewer"], answers: ["The pipe is made that way so the smell from the sewer won't get into the room."] },
      { prompt: "Sifon hid qaytib kirmasligi uchun shunday yasalgan.", words: ["made that way", "smell", "get back"], answers: ["The drain trap is made that way so the smell won't get back."] },
      { prompt: "Sifon oldin kanalizatsiya hidi uyga qaytib kirmasligi uchun shunday yasalgan edi.", words: ["was made that way", "smell", "sewer", "get back"], answers: ["The drain trap was made that way so the smell from the sewer wouldn't get back into the house."] },
      { prompt: "Bu quvurlar hid xonaga kirmasligi uchun shunday yasalgan.", words: ["are made that way", "smell"], answers: ["These pipes are made that way so the smell won't get into the room."] },
      { prompt: "Rakovina suv polga oqib ketmasligi uchun shunday yasalgan.", words: ["is made that way", "water"], answers: ["The sink is made that way so the water won't flow onto the floor."] },
      { prompt: "Sifonning bir qismi suv ichida qolishi uchun shunday tuzilgan.", words: ["made that way", "water", "stays"], answers: ["The drain trap is made that way so some of the water stays inside it."] },
      { prompt: "Uzuk oqib ketmasligi uchun bu sifon shunday yasalgan.", words: ["drain trap", "made that way", "ring", "wash away"], answers: ["The drain trap is made that way so the ring won't wash away."] },
      { prompt: "Quvur suv uyga qaytib oqmasligi uchun shunday tuzilgan.", words: ["pipe", "made that way", "water"], answers: ["The pipe is made that way so the water won't flow back into the house."] },
      { prompt: "Oqizgich hid qaytib kelmasligi uchun shunday yasalgan.", words: ["drain", "made that way", "smell"], answers: ["The drain is made that way so the smell won't come back."] },
      { prompt: "Pak-o-mat ichidagi asboblar tushib ketmasligi uchun u shunday yasalgan.", words: ["pack-o-mat", "made that way", "tools"], answers: ["The pack-o-mat is made that way so the tools won't fall out."] },
      { prompt: "Tugma bosilganda pak-o-mat aylanishi uchun u shunday yasalgan.", words: ["button", "made that way", "pack-o-mat", "spins around"], answers: ["The button is made that way so the pack-o-mat spins around."] }
    ]
  },
  {
    items: [
      { prompt: "Suv jo'mrakdan oqib chiqadi.", words: ["water", "flows out of", "faucet"], answers: ["Water flows out of the faucet."] },
      { prompt: "Suv pastga, sifon ichiga oqadi.", words: ["flows down into", "drain trap"], answers: ["Water flows down into the drain trap."] },
      { prompt: "Shundan keyin suv kanalizatsiyaga oqadi.", words: ["after that", "goes down to", "sewer"], answers: ["After that, the water goes down to the sewer."] },
      { prompt: "Suvning bir qismi sifon ichida qoladi.", words: ["some of", "stays down in", "drain trap"], answers: ["Some of the water stays down in the drain trap."] },
      { prompt: "Uzuk sifonning tubida qoladi.", words: ["ring", "at the bottom of", "drain trap"], answers: ["The ring will stay at the bottom of the drain trap."] },
      { prompt: "Kecha suv jo'mrakdan oqib chiqdi.", words: ["flowed out of", "faucet"], answers: ["The water flowed out of the faucet yesterday."] },
      { prompt: "Suv shundan keyin kanalizatsiyaga pastga oqadi.", words: ["goes down to", "sewer"], answers: ["The water goes down to the sewer after that."] },
      { prompt: "U suvning bir qismi sifon ichida qolishini biladi.", words: ["some of", "stays down in", "drain trap"], answers: ["He knows some of the water stays down in the drain trap."] },
      { prompt: "Jo'mrakdan chiqqan suv pastga, sifon ichiga oqadi.", words: ["flows down into", "drain trap"], answers: ["The water from the faucet flows down into the drain trap."] },
      { prompt: "Uzuk sifonning tubida qoladimi?", words: ["stay", "at the bottom of", "drain trap"], answers: ["Will the ring stay at the bottom of the drain trap?"] }
    ]
  },
  {
    items: [
      { prompt: "Suvni o'chirganingda, uning hammasi ham oqib ketmaydi.", words: ["when", "turn off", "not all", "wash away"], answers: ["When you turn off the water, not all of it washes away."] },
      { prompt: "Men jo'mrakni yopganimda, suvning bir qismi sifonda qoladi.", words: ["when", "turn off", "some of", "stays"], answers: ["When I turn off the faucet, some of the water stays in the drain trap."] },
      { prompt: "U suvni o'chirganda, uning hammasi ham oqib ketmaydimi?", words: ["when", "turn off", "not all", "wash away"], answers: ["When he turns off the water, doesn't all of it wash away?"] },
      { prompt: "Biz jo'mrakni yopganimizda, suvning bir qismi pastda qoladi.", words: ["when", "turn off", "some of", "stays down"], answers: ["When we turn off the faucet, some of the water stays down."] },
      { prompt: "Sen suvni o'chirganingda, uning hammasi oqib ketadimi?", words: ["when", "turn off", "all", "wash away"], answers: ["When you turn off the water, does all of it wash away?"] },
      { prompt: "Ular suvni to'xtatganlarida, suvning bir qismi sifonda qoladi.", words: ["when", "turn off", "some of", "drain trap"], answers: ["When they turn off the water, some of it stays in the drain trap."] },
      { prompt: "Jo'mrakni yopganimda, suv pastga oqishda davom etmaydi.", words: ["when", "turn off", "flow down"], answers: ["When I turn off the faucet, the water doesn't flow down."] },
      { prompt: "U suvni o'chirganda, suvning hammasi ham kanalizatsiyaga oqib ketmaydi.", words: ["when", "turn off", "not all", "sewer"], answers: ["When she turns off the water, not all of it goes down to the sewer."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}