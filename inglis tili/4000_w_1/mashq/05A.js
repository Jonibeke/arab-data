const mashq = [
  {
    items: [
      { prompt: "Bu chiyabo'ri.", words: ["jackal"], answers: ["This is a jackal."] },
      { prompt: "Chiyabo'ri Quyosh farzandi bilan gaplashdi.", words: ["jackal", "sunchild"], answers: ["The jackal talked to the sunchild."] },
      { prompt: "Ertaga biz chiyabo'ri va Quyosh farzandi haqida ertak o'qiymiz.", words: ["jackal", "sunchild"], answers: ["Tomorrow we will read a story about the jackal and the sunchild."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yovvoyi it.", words: ["wild dog"], answers: ["This is a wild dog."] },
      { prompt: "Yovvoyi itlar o'rmonda yashaydi.", words: ["wild dog"], answers: ["Wild dogs live in the forest."] },
      { prompt: "Menda katta bog'i bo'lgan uy bor.", answers: ["I have a house with a big garden."] },
      { prompt: "U (ayol) uzun sochli qiz.", answers: ["She is a girl with long hair."] },
      { prompt: "Kecha men qora dumli yovvoyi itni ko'rdim.", words: ["wild dog", "black"], answers: ["I saw a wild dog with a black tail yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Bu cho'l.", words: ["desert"], answers: ["This is a desert."] },
      { prompt: "Men shaharda yashayman.", words: ["reside"], answers: ["I reside in the city."] },
      { prompt: "Ularning ba'zilari cho'lda yashaydi.", words: ["reside", "desert"], answers: ["Some of them reside in the desert."] },
      { prompt: "Mening buvim o'tgan yili cho'ldagi kichik qishloqda yashardi.", words: ["reside", "desert"], answers: ["My grandmother resided in a small village in the desert last year."] }
    ]
  },
  {
    items: [
      { prompt: "Qanday qilib u (erkak) bu yerga keldi?", words: ["how did", "get"], answers: ["How did he get here?"] },
      { prompt: "Qanday qilib siz bu kitobni topdingiz?", words: ["how did", "get"], answers: ["How did you get this book?"] },
      { prompt: "Qanday qilib ular uyga qaytishdi?", words: ["how did", "get"], answers: ["How did they get home?"] },
      { prompt: "Qanday qilib sizning mushugingiz bunchalik semirib ketdi?", words: ["how did", "get"], answers: ["How did your cat get so fat?"] },
      { prompt: "Qanday qilib mening ukam bunchalik kuchli bo'ldi?", words: ["how did", "get"], answers: ["How did my brother get so strong?"] },
      { prompt: "Qanday qilib bu qiz shunchalik mashhur bo'lib qoldi?", words: ["how did", "get"], answers: ["How did this girl get so famous?"] },
      { prompt: "Qanday qilib sening ko'ylaging bunchalik iflos bo'lib qoldi?", words: ["how did", "get"], answers: ["How did your shirt get so dirty?"] },
      { prompt: "Ammo qanday qilib tulkining dumi oq bo'lib qoldi?", words: ["how did", "get"], answers: ["But how did the fox get his white tail?"] }
    ]
  },
  {
    items: [
      { prompt: "Bu sodir bo'ldi.", words: ["happened"], answers: ["It happened."] },
      { prompt: "Bu qanday sodir bo'ldi?", words: ["happen"], answers: ["How did it happen?"] },
      { prompt: "Hozir men sizga bu qanday sodir bo'lganini aytaman.", words: ["happened"], answers: ["Now I will tell you how it happened."] },
      { prompt: "Bu shunday sodir bo'lgan: avval yomg'ir yog'di, keyin biz uyga qaytdik.", words: ["this was how", "happened"], answers: ["This was how it happened: first it rained, then we went home."] }
    ]
  },
  {
    items: [
      { prompt: "Bir kuni men sizni ko'rdim.", words: ["one day", "saw"], answers: ["One day I saw you."] },
      { prompt: "Kecha men do'stimni ko'rdim.", words: ["saw"], answers: ["I saw my friend yesterday."] },
      { prompt: "Bir kuni qiz katta ilonni ko'rdi.", words: ["one day", "saw"], answers: ["One day the girl saw a big snake."] },
      { prompt: "Bir kuni biz bog'da g'alati qushni ko'rdik.", words: ["one day", "saw"], answers: ["One day we saw a strange bird in the garden."] },
      { prompt: "Bir kuni men chiyabo'rini ko'rdim, lekin u meni ko'rmadi.", words: ["one day", "saw", "jackal"], answers: ["One day I saw a jackal, but it didn't see me."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qoya.", words: ["rock"], answers: ["This is a rock."] },
      { prompt: "Men qoya ustida o'tiraman.", words: ["sit upon", "rock"], answers: ["I sit upon a rock."] },
      { prompt: "Bola qoya ustida o'tirgan edi.", words: ["was sitting upon", "rock"], answers: ["The boy was sitting upon a rock."] },
      { prompt: "Kecha biz katta qoya ustida o'tirgan edik.", words: ["sitting upon", "rock"], answers: ["We were sitting upon a big rock yesterday."] },
      { prompt: "Nega siz qoya ustida o'tirgan edingiz?", words: ["sitting upon", "rock"], answers: ["Why were you sitting upon a rock?"] },
      { prompt: "Ular qoya ustida o'tirgan edilar, ammo hech narsa demasdi.", words: ["sitting upon", "rock"], answers: ["They were sitting upon a rock, but they weren't saying anything."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy bola.", words: ["normal child"], answers: ["This is a normal child."] },
      { prompt: "U (ayol) oddiy bola emas edi.", words: ["normal child"], answers: ["She wasn't a normal child."] },
      { prompt: "Mening ukam oddiy bola, lekin singlim juda aqlli.", words: ["normal child"], answers: ["My brother is a normal child, but my sister is very smart."] },
      { prompt: "Kecha men oddiy bolani emas, g'alati bolani ko'rdim.", words: ["normal child", "child"], answers: ["I saw a strange child, not a normal child yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Bu noyob gul.", words: ["rare"], answers: ["This is a rare flower."] },
      { prompt: "Bu chiroyli uy.", words: ["beautiful"], answers: ["This is a beautiful house."] },
      { prompt: "Kecha biz noyob va chiroyli qushni ko'rdik.", words: ["rare", "beautiful"], answers: ["We saw a rare and beautiful bird yesterday."] },
      { prompt: "Ertaga muzeyda noyob va chiroyli rasmlar ko'rgazmasi bo'ladi.", words: ["rare", "beautiful"], answers: ["Tomorrow there will be an exhibition of rare and beautiful paintings in the museum."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yorqin chiroq.", words: ["bright"], answers: ["This is a bright light."] },
      { prompt: "Bugun havo iliq.", words: ["warm"], answers: ["The weather is warm today."] },
      { prompt: "U (ayol) yulduz kabi yorqin edi.", words: ["bright", "like"], answers: ["She was bright like a star."] },
      { prompt: "Kecha xona iliq va yorqin edi, yozdagidek.", words: ["warm", "bright", "like"], answers: ["The room was warm and bright like summer yesterday."] },
      { prompt: "Bu qiz Quyoshdek yorqin va iliq, uning kulgisi esa musiqadek yoqimli.", words: ["bright", "warm", "like"], answers: ["This girl is bright and warm like the sun, and her laugh is pleasant like music."] }
    ]
  },
  {
    items: [
      { prompt: "Men jilmayaman.", words: ["smile"], answers: ["I smile."] },
      { prompt: "U (ayol) menga qarab jilmaydi.", words: ["smile"], answers: ["She smiles at me."] },
      { prompt: "Qiz jilmaydi va: Men xursandman, dedi.", words: ["smiled", "said"], answers: ["The girl smiled and said, I am happy."] },
      { prompt: "O'qituvchi jilmaydi va dedi: Bugun darsni erta tugatamiz.", words: ["smiled", "said"], answers: ["The teacher smiled and said, We will finish the lesson early today."] }
    ]
  },
  {
    items: [
      { prompt: "Men ikki soatdan beri kutyapman.", words: ["have been"], answers: ["I have been waiting for two hours."] },
      { prompt: "U (ayol) uzoq vaqtdan beri o'qiyapti.", words: ["has been"], answers: ["She has been reading for a long time."] },
      { prompt: "Ular juda uzoq vaqtdan beri o'ynashyapti.", words: ["have been", "for too long"], answers: ["They have been playing for too long."] },
      { prompt: "Biz bir soatdan beri yomg'irda yuribmiz.", words: ["have been"], answers: ["We have been walking in the rain for an hour."] },
      { prompt: "Nega siz juda uzoq vaqtdan beri telefonda gaplashyapsiz?", words: ["have you been", "for too long"], answers: ["Why have you been talking on the phone for too long?"] },
      { prompt: "Opam uzoq vaqtdan beri xat yozib o'tiribdi.", words: ["has been"], answers: ["My sister has been writing a letter for a long time."] },
      { prompt: "Dadam bu eshikni ikki soatdan beri tuzatyapti.", words: ["has been"], answers: ["My dad has been fixing this door for two hours."] },
      { prompt: "Bolalar hovlida juda uzoq vaqtdan beri o'ynayapti, shuning uchun ular charchagan.", words: ["have been", "for too long"], answers: ["The children have been playing in the yard for too long, so they are tired."] },
      { prompt: "Men sizni bu qoya yonida juda uzoq vaqtdan beri kutayapman va charchadim.", words: ["have been", "for too long", "rock"], answers: ["I have been waiting for you by this rock for too long, and I am tired."] },
      { prompt: "Mening do'stim bu masala ustida kechadan beri ishlayapti, lekin u hali hech narsa topmadi.", words: ["has been"], answers: ["My friend has been working on this problem since yesterday, but he hasn't found anything yet."] },
      { prompt: "Karim, men bu divanda juda uzoq vaqtdan beri dam olib o'tiribman.", words: ["have been relaxing", "for too long"], answers: ["Karim, I have been relaxing on this sofa for too long."] }
    ]
  },
  {
    items: [
      { prompt: "Men hozir ishlashim shart.", words: ["must"], answers: ["I must work now."] },
      { prompt: "Siz uyga tez yetib borishingiz kerak.", words: ["must", "get home", "soon"], answers: ["You must get home soon."] },
      { prompt: "U (ayol) sekin yuradi.", words: ["slow"], answers: ["She is slow."] },
      { prompt: "Bu mashina juda tez.", words: ["fast"], answers: ["This car is very fast."] },
      { prompt: "Men sekinman, sen esa tezsan.", words: ["slow", "fast"], answers: ["I am slow, and you are fast."] },
      { prompt: "Biz bugun kechqurun uyga yetib borishimiz kerak, chunki ertaga erta turamiz.", words: ["must", "get home"], answers: ["We must get home this evening because we will get up early tomorrow."] },
      { prompt: "Siz sekinsiz, lekin sizning akangiz tez, shuning uchun u uyga birinchi yetib boradi.", words: ["slow", "fast", "get home"], answers: ["You are slow, but your brother is fast, so he will get home first."] },
      { prompt: "Menga yo'l uzoq, men sekinman, shuning uchun men hozir yo'lga chiqishim kerak.", words: ["slow", "must"], answers: ["The road is long for me, I am slow, so I must leave now."] },
      { prompt: "Men tez orada maktabga yetib borishim kerak, ammo mening velosipedim sekin, sizniki esa tez.", words: ["must", "soon", "slow", "fast"], answers: ["I must get to school soon, but my bike is slow and yours is fast."] }
    ]
  },
  {
    items: [
      { prompt: "Yomg'ir ehtimol yog'adi.", words: ["likely"], answers: ["It will likely rain."] },
      { prompt: "Siz ehtimol kech qolasiz.", words: ["likely"], answers: ["You will likely be late."] },
      { prompt: "U (ayol) ehtimol ertaga kelmaydi.", words: ["likely"], answers: ["She will likely not come tomorrow."] },
      { prompt: "Men sizni uyga yetkazaman.", words: ["get you home"], answers: ["I will get you home."] },
      { prompt: "Taksi bizni uyga tezroq yetkazadi.", words: ["get us home", "more quickly"], answers: ["A taxi will get us home more quickly."] },
      { prompt: "Poyezd bizni ehtimol uyga tezroq yetkazadi.", words: ["likely", "get us home", "more quickly"], answers: ["The train will likely get us home more quickly."] },
      { prompt: "Agar siz tezroq yursangiz, ehtimol bizni uyga tezroq yetkazasiz.", words: ["likely", "get us home", "more quickly"], answers: ["If you walk faster, you will likely get us home more quickly."] },
      { prompt: "Mening akam sizni uyga mendan ko'ra tezroq yetkazadi, chunki u mashinada.", words: ["get you home", "more quickly"], answers: ["My brother will get you home more quickly than me because he is in a car."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizdan bitta narsani iltimos qilaman.", words: ["request"], answers: ["I request one thing from you."] },
      { prompt: "Kecha ular jimlikni iltimos qilishdi.", words: ["request"], answers: ["They requested silence yesterday."] },
      { prompt: "Keyin u (ayol) mening yordamimni iltimos qildi.", words: ["request"], answers: ["Then she requested my help."] },
      { prompt: "Direktor xodimlardan ertaga erta kelishni iltimos qildi.", words: ["request"], answers: ["The director requested that the employees come early tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Men sumkani ko'taraman.", words: ["carry"], answers: ["I carry the bag."] },
      { prompt: "Meni ko'tarib boring.", words: ["carry"], answers: ["Carry me."] },
      { prompt: "Kecha dadam bizning sumkalarimizni ko'tarib bordi.", words: ["carried"], answers: ["My dad carried our bags yesterday."] },
      { prompt: "Siz bu qutini mashinagacha ko'tarib borasizmi?", words: ["carry"], answers: ["Will you carry this box to the car?"] },
      { prompt: "Agar siz bu og'ir sumkani ko'tarib bora olmasangiz, men uni ko'taraman.", words: ["carry"], answers: ["If you can't carry this heavy bag, I will carry it."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sovg'a.", words: ["gift"], answers: ["This is a gift."] },
      { prompt: "Agar shunday qilsangiz, men xursand bo'laman.", words: ["if you do"], answers: ["If you do, I will be happy."] },
      { prompt: "Agar shunday qilmasangiz, ular g'azablanadi.", words: ["if you don't"], answers: ["If you don't, they will be angry."] },
      { prompt: "Men sizga sovg'a beraman.", words: ["gift"], answers: ["I will give you a gift."] },
      { prompt: "Agar siz menga yordam bersangiz, men sizga kichik sovg'a beraman.", words: ["gift"], answers: ["If you help me, I will give you a small gift."] },
      { prompt: "Agar shunday qilsangiz, ertaga men dugonamga sizning sovg'angizni ko'rsataman.", words: ["if you do", "gift"], answers: ["If you do, I will show my friend your gift tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Bu marjon.", words: ["necklace"], answers: ["This is a necklace."] },
      { prompt: "Bu kitob menga tegishli.", words: ["belongs to"], answers: ["This book belongs to me."] },
      { prompt: "Bu sumka kimga tegishli?", words: ["belong to"], answers: ["Who does this bag belong to?"] },
      { prompt: "Bu qo'g'irchoq mening singlimga tegishli edi.", words: ["belonged to"], answers: ["This doll belonged to my sister."] },
      { prompt: "Bu chiroyli marjon mening buvimga tegishli.", words: ["necklace", "belongs to"], answers: ["This beautiful necklace belongs to my grandmother."] },
      { prompt: "Bu eski marjon kecha menga tegishli edi, lekin endi u dugonamga tegishli.", words: ["necklace", "belonged to", "belongs to"], answers: ["This old necklace belonged to me yesterday, but now it belongs to my friend."] }
    ]
  },
  {
    items: [
      { prompt: "Men rozi bo'ldim.", words: ["agreed"], answers: ["I agreed."] },
      { prompt: "U (ayol) bizning rejamizga rozi bo'ldi, shuning uchun biz ishni boshladik.", words: ["agreed", "so"], answers: ["She agreed to our plan, so we started the work."] },
      { prompt: "Bola stulga o'tirdi.", words: ["sat on"], answers: ["The child sat on a chair."] },
      { prompt: "Karim stulda o'tirdi, shuning uchun men divanda o'tirdim.", words: ["sat on", "so"], answers: ["Karim sat on a chair, so I sat on the sofa."] },
      { prompt: "Dadam bizga yordam berishga rozi bo'ldi, shuning uchun biz uning mashinasining orqa o'rindig'iga o'tirdik.", words: ["agreed", "so", "sat on"], answers: ["My dad agreed to help us, so we sat on the back seat of his car."] },
      { prompt: "Ular rozi bo'lishmadi, shuning uchun men polga o'tirdim.", words: ["agree", "so", "sat on"], answers: ["They didn't agree, so I sat on the floor."] },
      { prompt: "Aqlli ot rozi bo'ldi, shuning uchun yosh qiz otning orqasiga o'tirdi.", words: ["agreed", "so", "sat on"], answers: ["The wise horse agreed, so the young girl sat on the horse's back."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qishni boshlayman.", words: ["start to"], answers: ["I start to read."] },
      { prompt: "Ular ertaga ishlashni boshlashadi.", words: ["start to"], answers: ["They will start to work tomorrow."] },
      { prompt: "Kecha u (ayol) o'zini yomon his qildi.", words: ["felt ill"], answers: ["She felt ill yesterday."] },
      { prompt: "Men o'zimni yomon his qilyapman.", words: ["feel ill"], answers: ["I feel ill."] },
      { prompt: "Ko'p o'tmay yomg'ir yog'a boshladi.", words: ["soon", "started to"], answers: ["Soon it started to rain."] },
      { prompt: "Biz yurishni boshladik, lekin ko'p o'tmay men o'zimni yomon his qildim.", words: ["started to", "soon", "felt ill"], answers: ["We started to walk, but soon I felt ill."] },
      { prompt: "Dugonam ko'p o'tmay o'zini yomon his qila boshladi, shuning uchun u uyga qaytdi.", words: ["soon", "started to", "feel ill"], answers: ["Soon my friend started to feel ill, so she went back home."] },
      { prompt: "Ular tog'ga chiqa boshlashdi, ammo ko'p o'tmay Karim o'zini yomon his qildi.", words: ["started to", "soon", "felt ill"], answers: ["They started to climb the mountain, but soon Karim felt ill."] }
    ]
  },
  {
    items: [
      { prompt: "Bugun juda issiq.", words: ["hot"], answers: ["It is very hot today."] },
      { prompt: "Issiqlik meni charchatdi.", words: ["heat"], answers: ["The heat made me tired."] },
      { prompt: "Mening boshim og'riyapti.", words: ["hurts"], answers: ["My head hurts."] },
      { prompt: "Kecha tishim juda qattiq og'ridi.", words: ["hurt", "badly"], answers: ["My tooth hurt very badly yesterday."] },
      { prompt: "Quyosh issiqligi uning yelkasini og'ritayotgan edi.", words: ["heat", "hurting"], answers: ["The heat of the sun was hurting his shoulder."] },
      { prompt: "Qiz yiqildi va oyog'ini qattiq og'ritdi.", words: ["hurt", "badly"], answers: ["The girl fell and hurt her leg badly."] },
      { prompt: "Choy juda issiq edi va u tilimni yomon og'ritdi.", words: ["hot", "hurt", "badly"], answers: ["The tea was very hot and it hurt my tongue badly."] },
      { prompt: "Issiqlik juda kuchli bo'lgani uchun, odamlarning ko'zlari yomon og'riyotgan edi.", words: ["heat", "hurting", "badly"], answers: ["Because the heat was so strong, people's eyes were hurting badly."] }
    ]
  },
  {
    items: [
      { prompt: "Men xato qildim.", words: ["made an error"], answers: ["I made an error."] },
      { prompt: "Kecha u (erkak) dahshatli xato qildi.", words: ["terrible error"], answers: ["He made a terrible error yesterday."] },
      { prompt: "Bu qaror qilishdagi xato edi.", words: ["error in judgment"], answers: ["This was an error in judgment."] },
      { prompt: "Men dahshatli xato qilmoqchi emas edim.", words: ["terrible error"], answers: ["I didn't want to make a terrible error."] },
      { prompt: "Dadam: Men qaror qilishda dahshatli xato qildim, deb o'yladi.", words: ["thought", "error in judgment"], answers: ["My dad thought, I made a terrible error in judgment."] },
      { prompt: "Dilnoza (ayol): Men qaror qilishda dahshatli xato qildim, deb o'yladi.", words: ["thought", "terrible error", "judgment"], answers: ["Dilnoza thought, I made a terrible error in judgment."] }
    ]
  },
  {
    items: [
      { prompt: "Siz bunday qilmasligingiz kerak edi.", words: ["shouldn't have"], answers: ["You shouldn't have done that."] },
      { prompt: "Men u yerga bormasligim kerak edi.", words: ["shouldn't have"], answers: ["I shouldn't have gone there."] },
      { prompt: "U (ayol) bunchalik ko'p yemasligi kerak edi.", words: ["shouldn't have"], answers: ["She shouldn't have eaten so much."] },
      { prompt: "Biz kechikmasligimiz kerak edi.", words: ["shouldn't have"], answers: ["We shouldn't have been late."] },
      { prompt: "Ular bu haqda hech kimga aytmasliklari kerak edi.", words: ["shouldn't have"], answers: ["They shouldn't have told anyone about this."] },
      { prompt: "Avtobusdan tushing.", words: ["get off"], answers: ["Get off the bus."] },
      { prompt: "Men keyingi bekatda tushaman.", words: ["get off"], answers: ["I get off at the next stop."] },
      { prompt: "Kecha biz poyezdan noto'g'ri bekatda tushdik.", words: ["got off"], answers: ["We got off the train at the wrong stop yesterday."] },
      { prompt: "Siz Karim bilan bahslashmasligingiz kerak edi, shuning uchun men undan tinch turishni so'radim.", words: ["shouldn't have", "asked"], answers: ["You shouldn't have argued with Karim, so I asked him to stay calm."] },
      { prompt: "Dilnoza (ayol) o'zini yomon his qilgani uchun avtobusdan tushishni so'radi.", words: ["get off", "felt ill"], answers: ["Dilnoza felt ill, so she asked to get off the bus."] },
      { prompt: "Kecha men bunchalik ko'p gapirmasligim kerak edi, shuning uchun do'stim mendan jim bo'lishni so'radi.", words: ["shouldn't have", "asked"], answers: ["I shouldn't have talked so much yesterday, so my friend asked me to be quiet."] },
      { prompt: "Dadam bunchalik qimmat mashina sotib olmasligi kerak edi, shuning uchun biz undan uni qaytarishni so'radik.", words: ["shouldn't have", "asked"], answers: ["My dad shouldn't have bought such an expensive car, so we asked him to return it."] },
      { prompt: "Haydovchi (erkak) yo'lovchini (ayol) shahargacha olib borishga rozi bo'lmasligi kerak edi, shuning uchun u undan avtobusdan tushishni so'radi.", words: ["shouldn't have agreed", "asked", "get off"], answers: ["The driver shouldn't have agreed to carry the passenger to the city, so he asked her to get off the bus."] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) buni qilmadi.", words: ["did not"], answers: ["She did not do it."] },
      { prompt: "Ular kecha kelmadi.", words: ["did not"], answers: ["They did not come yesterday."] },
      { prompt: "Biz bu haqda eshitmadik.", words: ["did not"], answers: ["We did not hear about this."] },
      { prompt: "Ammo men to'xtamadim.", words: ["did not"], answers: ["But I did not stop."] },
      { prompt: "Qiz iltimos qildi, ammo bola tushmadi.", words: ["did not", "get off"], answers: ["The girl asked, but the boy did not get off."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qishda davom etaman.", words: ["continue to"], answers: ["I continue to read."] },
      { prompt: "Yomg'ir yog'ishda davom etdi.", words: ["continued to"], answers: ["The rain continued to fall."] },
      { prompt: "Havo tobora issiqroq bo'ldi.", words: ["hotter and hotter"], answers: ["The weather got hotter and hotter."] },
      { prompt: "Xona tobora sovuqroq bo'lib bordi.", words: ["colder and colder"], answers: ["The room got colder and colder."] },
      { prompt: "Kecha soat o'ndan keyin ham u (ayol) ishlashda davom etdi.", words: ["continued to"], answers: ["She continued to work after ten o'clock yesterday."] },
      { prompt: "Qo'ng'iroq tobora balandroq jiringlashda davom etdi.", words: ["continued to", "bell"], answers: ["The bell continued to ring louder and louder."] },
      { prompt: "Cho'lda kun o'tgan sari havo tobora issiqroq bo'lib borishda davom etdi.", words: ["continued to", "hotter and hotter", "desert"], answers: ["In the desert the air continued to get hotter and hotter as the day passed."] },
      { prompt: "Ertaga ham yomg'ir yog'ishda davom etadi va ko'chalar tobora iflosroq bo'ladi.", words: ["continue to"], answers: ["Tomorrow it will also continue to rain, and the streets will get dirtier and dirtier."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketishim kerak edi.", words: ["had to"], answers: ["I had to leave."] },
      { prompt: "Biz reja tuzdik.", words: ["made a plan"], answers: ["We made a plan."] },
      { prompt: "Ular itdan uzoqlashishlari kerak edi.", words: ["had to", "get away from"], answers: ["They had to get away from the dog."] },
      { prompt: "Kecha u (ayol) shovqindan uzoqlashishi kerak edi.", words: ["had to", "get away from"], answers: ["She had to get away from the noise yesterday."] },
      { prompt: "Men yangi reja tuzishim kerak edi.", words: ["had to", "make a new plan"], answers: ["I had to make a new plan."] },
      { prompt: "Biz yomg'irdan uzoqlashishimiz kerak edi, shuning uchun biz reja tuzdik.", words: ["had to", "get away from", "made a plan"], answers: ["We had to get away from the rain, so we made a plan."] },
      { prompt: "Ertaga ular shahardan uzoqlashishlari kerak bo'ladi, shuning uchun hozir yaxshi reja tuzishadi.", words: ["have to", "get away from"], answers: ["They will have to get away from the city tomorrow, so they are making a good plan now."] },
      { prompt: "Qiz yovvoyi itdan uzoqlashishi kerak edi, shuning uchun u aqlli reja tuzdi.", words: ["had to", "get away from", "wild dog"], answers: ["The girl had to get away from the wild dog, so she made a clever plan."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) yugurdi.", words: ["ran"], answers: ["He ran."] },
      { prompt: "Men yugurdim.", words: ["ran"], answers: ["I ran."] },
      { prompt: "U (erkak) qo'lidan kelganicha tez yugurdi.", words: ["as fast as he could"], answers: ["He ran as fast as he could."] },
      { prompt: "Biz qo'limizdan kelganicha tez yurdik.", words: ["as fast as we could"], answers: ["We walked as fast as we could."] },
      { prompt: "Men qo'limdan kelganicha tez javob berdim.", words: ["as fast as I could"], answers: ["I answered as fast as I could."] },
      { prompt: "Avval qiz qo'lidan kelganicha tez yugurdi, keyin to'xtab, sekin yurdi.", words: ["first", "as fast as she could"], answers: ["First the girl ran as fast as she could, then she stopped and walked slowly."] }
    ]
  },
  {
    items: [
      { prompt: "Men umid qilaman.", words: ["hope"], answers: ["I hope."] },
      { prompt: "Men Karim kelishiga umid qildim.", words: ["hoped"], answers: ["I hoped Karim would come."] },
      { prompt: "U (ayol) yomg'ir to'xtashiga umid qildi.", words: ["hoped"], answers: ["She hoped the rain would stop."] },
      { prompt: "Bola velosipeddan tushib ketdi.", words: ["fell off"], answers: ["The child fell off the bike."] },
      { prompt: "Biz qop tushib ketmasligiga umid qildik.", words: ["hoped", "fall off"], answers: ["We hoped the bag would not fall off."] },
      { prompt: "Sardor kitob stoldan tushib ketmasligiga umid qildi, ammo u tushib ketdi.", words: ["hoped", "fall off"], answers: ["Sardor hoped the book would not fall off the table, but it did."] }
    ]
  },
  {
    items: [
      { prompt: "Men kitobni o'qiyotganimda, telefon jiringladi.", words: ["when"], answers: ["When I was reading the book, the phone rang."] },
      { prompt: "U (ayol) osmonga qarayotgan edi.", words: ["was looking at"], answers: ["She was looking at the sky."] },
      { prompt: "Ular bizning rejamizdan bexabar edi.", words: ["not aware of"], answers: ["They were not aware of our plan."] },
      { prompt: "Men bu xavfdan bexabar edim.", words: ["not aware of"], answers: ["I was not aware of this danger."] },
      { prompt: "Bola televizor ko'rayotganida, onasi keyingi qadam haqida o'ylayotgan edi.", words: ["when", "next"], answers: ["When the child was watching TV, his mother was thinking about the next step."] },
      { prompt: "Qiz o'z ukasining keyingi rejasidan bexabar edi.", words: ["not aware of", "next plan"], answers: ["The girl was not aware of her brother's next plan."] },
      { prompt: "Biz xaritaga qarayotganimizda, haydovchi bizning keyingi rejamizdan bexabar edi.", words: ["when", "not aware of", "next plan"], answers: ["When we were looking at the map, the driver was not aware of our next plan."] },
      { prompt: "Hayvonlar osmonga qarayotganida, ular ovchining keyingi rejasidan bexabar edi.", words: ["when", "not aware of", "next plan"], answers: ["When the animals were looking at the sky, they were not aware of the hunter's next plan."] },
      { prompt: "Shuning uchun qiz oynaga qarayotganida, dugonasining keyingi rejasidan bexabar holda,", words: ["when", "was looking at", "not aware of", "next plan"], answers: ["So when the girl was looking at the mirror, not aware of her friend's next plan,"] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) suvga sakradi.", words: ["jumped into"], answers: ["She jumped into the water."] },
      { prompt: "Bu gullar dalasi.", words: ["field of flowers"], answers: ["This is a field of flowers."] },
      { prompt: "Biz gullar dalasida yurdik.", words: ["field of flowers"], answers: ["We walked in a field of flowers."] },
      { prompt: "Natijada, men kech qoldim.", words: ["as a result"], answers: ["As a result, I was late."] },
      { prompt: "Koptok stoldan dumalab tushdi.", words: ["rolled off"], answers: ["The ball rolled off the table."] },
      { prompt: "Bola daryoga sakradi. Natijada, uning kiyimlari ho'l bo'ldi.", words: ["jumped into", "as a result"], answers: ["The boy jumped into the river. As a result, his clothes got wet."] },
      { prompt: "Ertaga ular gullar dalasiga sakrashadi, natijada ularning kiyimlari iflos bo'ladi.", words: ["jump into", "field of flowers", "as a result"], answers: ["Tomorrow they will jump into a field of flowers; as a result, their clothes will get dirty."] },
      { prompt: "Olma tepalikdan dumalab tushdi va natijada hech kim uni topa olmadi.", words: ["rolled off", "as a result"], answers: ["The apple rolled off the hill, and as a result nobody could find it."] },
      { prompt: "Mushuk gullar dalasiga sakradi, natijada ko'plab gullar sindi.", words: ["jumped into", "field of flowers", "as a result"], answers: ["The cat jumped into a field of flowers; as a result, many flowers broke."] },
      { prompt: "Ayol gullar dalasiga sakradi. Natijada, uning sumkasi yelkasidan dumalab tushdi.", words: ["jumped into", "field of flowers", "as a result", "rolled off"], answers: ["The woman jumped into a field of flowers. As a result, her bag rolled off her shoulder."] }
    ]
  },
  {
    items: [
      { prompt: "Mushuk qochib ketdi.", words: ["ran away"], answers: ["The cat ran away."] },
      { prompt: "Men qochib ketmayman.", words: ["run away"], answers: ["I don't run away."] },
      { prompt: "Bu ko'rinadigan iz.", words: ["visible", "mark"], answers: ["This is a visible mark."] },
      { prompt: "Kecha bola qochib ketdi.", words: ["ran away"], answers: ["The boy ran away yesterday."] },
      { prompt: "Ko'k qalam daftarda iz qoldirdi.", words: ["left a mark"], answers: ["The blue pen left a mark in the notebook."] },
      { prompt: "Stakan stolda ko'rinadigan iz qoldirdi.", words: ["visible", "mark"], answers: ["The glass left a visible mark on the table."] },
      { prompt: "Ertaga ular qochib ketishadi, lekin ularning oyoq izlari ko'rinadigan bo'lib qoladi.", words: ["run away", "visible"], answers: ["Tomorrow they will run away, but their footprints will be visible."] },
      { prompt: "Hayvon qochib ketdi, ammo u eshikda ko'rinadigan iz qoldirdi.", words: ["ran away", "visible"], answers: ["The animal ran away, but it left a visible mark on the door."] },
      { prompt: "Mushuk qochib ketdi. Ammo qiz mushukning orqasida iz qoldirdi, ko'rinadigan oq iz.", words: ["ran away", "left a mark", "visible"], answers: ["The cat ran away. But the girl left a mark on the cat's back, a visible white mark."] }
    ]
  },
  {
    items: [
      { prompt: "O'shandan beri men Karimni ko'rmadim.", words: ["ever since"], answers: ["Ever since then I haven't seen Karim."] },
      { prompt: "Bu mening yangi tajribam.", words: ["experience"], answers: ["This is my new experience."] },
      { prompt: "Ustozim katta tajribaga ega.", words: ["experience"], answers: ["My teacher has a lot of experience."] },
      { prompt: "O'shandan beri mening mushugimning qora dumi bor.", words: ["ever since", "has had"], answers: ["Ever since then my cat has had a black tail."] },
      { prompt: "O'tgan yildan beri u (ayol) yangi uyga ega.", words: ["ever since", "has had"], answers: ["Ever since last year she has had a new house."] },
      { prompt: "Maktabdagi voqeadan beri sinfimizda ko'p muammo bo'lib kelgan.", words: ["ever since", "experience", "has had"], answers: ["Ever since the experience at school, our class has had many problems."] },
      { prompt: "Qo'ng'iroq bilan bo'lgan voqeadan beri mening itim yomon odatga ega bo'lib kelgan.", words: ["ever since", "experience", "has had"], answers: ["Ever since his experience with the bell, my dog has had a bad habit."] },
      { prompt: "Cho'ldagi sayohat tajribasidan beri dadamning terisi qora bo'lib kelgan.", words: ["ever since", "experience", "has had"], answers: ["Ever since his experience in the desert, my dad has had dark skin."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
