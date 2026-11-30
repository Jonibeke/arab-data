const mashq = [
  {
    items: [
      { prompt: "Bu qo'ng'iroq.", words: ["bell"], answers: ["This is a bell."] },
      { prompt: "Eshik oldida qo'ng'iroq bor.", words: ["bell"], answers: ["There is a bell by the door."] },
      { prompt: "Ertaga biz yangi qo'ng'iroq sotib olamiz.", words: ["bell"], answers: ["We will buy a new bell tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yomon it.", words: ["bad dog"], answers: ["This is a bad dog."] },
      { prompt: "Karimning iti katta.", answers: ["Karim's dog is big."] },
      { prompt: "Azizaning mushugi yomon mushuk emas edi.", words: ["bad"], answers: ["Aziza's cat wasn't a bad cat."] },
      { prompt: "Mening do'stimning iti yomon it edi, lekin mening itim yaxshi it edi.", words: ["bad dog"], answers: ["My friend's dog was a bad dog, but my dog was a good dog."] }
    ]
  },
  {
    items: [
      { prompt: "It tishlaydi.", words: ["bite"], answers: ["The dog bites."] },
      { prompt: "Mening itim hech kimni tishlamaydi.", words: ["bite"], answers: ["My dog doesn't bite anyone."] },
      { prompt: "Kecha mushuk meni tishladi.", words: ["bit"], answers: ["The cat bit me yesterday."] },
      { prompt: "Bu it odamlarni tez-tez tishlaydi.", words: ["frequently"], answers: ["This dog bites people frequently."] },
      { prompt: "Ularning iti o'tgan yili bolalarni tez-tez tishlardi.", words: ["bit", "frequently"], answers: ["Their dog bit children frequently last year."] },
      { prompt: "Nega sizning itingiz mehmonlarni tez-tez tishlaydi?", words: ["frequently"], answers: ["Why does your dog bite guests frequently?"] }
    ]
  },
  {
    items: [
      { prompt: "Menda tashvish bor.", words: ["concern"], answers: ["I have a concern."] },
      { prompt: "U (ayol)da imtihon haqida katta tashvish bor.", words: ["great concern"], answers: ["She has great concern about the exam."] },
      { prompt: "Bizda bu masala haqida katta tashvish bor.", words: ["great concern", "issue"], answers: ["We have great concern about this issue."] },
      { prompt: "Kecha dadamda mening sog'ligim haqida katta tashvish bor edi.", words: ["great concern"], answers: ["My dad had great concern about my health yesterday."] },
      { prompt: "O'qituvchilar bu natija haqida katta tashvishda edilar.", words: ["great concern"], answers: ["The teachers had great concern about this result."] },
      { prompt: "Agar siz bu haqda tashvishlansangiz, menga ayting, chunki menda ham katta tashvish bor.", words: ["concern", "also"], answers: ["If you have concern about this, tell me, because I also have great concern."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mos.", words: ["appropriate"], answers: ["This is appropriate."] },
      { prompt: "Bu mos emas.", words: ["appropriate"], answers: ["This isn't appropriate."] },
      { prompt: "Bolalar o'zini yaxshi tutadi.", words: ["behave"], answers: ["The children behave well."] },
      { prompt: "Kecha mehmonlar o'zini yaxshi tutishmadi.", words: ["behave"], answers: ["The guests didn't behave well yesterday."] },
      { prompt: "Bu bolaning o'zini bunday tutishi mos emas.", words: ["appropriate", "behave"], answers: ["It isn't appropriate for a child to behave this way."] },
      { prompt: "Bu o'qituvchi bilan gaplashish uchun mos usul.", words: ["appropriate way"], answers: ["This is an appropriate way to talk to a teacher."] },
      { prompt: "Mehmonning stolga oyoqlarini qo'yishi mos usul emas edi.", words: ["appropriate way"], answers: ["It wasn't an appropriate way for a guest to put his feet on the table."] },
      { prompt: "Ertaga biz restoranda o'zini tutishning mos usullari haqida gaplashamiz.", words: ["appropriate", "behave"], answers: ["Tomorrow we will talk about appropriate ways to behave in a restaurant."] },
      { prompt: "Bu mushukning mehmonlar oldida o'zini tutishi uchun mos usul emas edi.", words: ["appropriate way", "behave"], answers: ["It was not an appropriate way for a cat to behave in front of guests."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizdan kelishingizni kutaman.", words: ["expect"], answers: ["I expect you to come."] },
      { prompt: "U (ayol) bizdan yordam berishimizni kutadi.", words: ["expect"], answers: ["She expects us to help."] },
      { prompt: "O'qituvchi bizning hisobotni o'qishimizni kutadi.", words: ["expect"], answers: ["The teacher expects us to read the report."] },
      { prompt: "Ular mendan qo'ng'iroq qilishimni kutishmayapti.", words: ["expect"], answers: ["They don't expect me to call."] },
      { prompt: "Kecha dadam mening uyda bo'lishimni kutdi.", words: ["expect"], answers: ["My dad expected me to be at home yesterday."] },
      { prompt: "Siz mendan nimani kutyapsiz?", words: ["expect"], answers: ["What do you expect me to do?"] },
      { prompt: "Do'stlarim mening ertaga erta kelishimni kutishadi.", words: ["expect"], answers: ["My friends expect me to come early tomorrow."] },
      { prompt: "Biz o'qituvchining bizga qiyin vazifa berishini kutmagan edik.", words: ["expect"], answers: ["We didn't expect the teacher to give us a hard task."] },
      { prompt: "Qo'shnilar mushukning har doim bog'da o'ynashini kutishardi.", words: ["expect", "always"], answers: ["The neighbors always expected the cat to play in the garden."] },
      { prompt: "Qishloqdagi odamlar mehmonning ularga yordam berishini kutishmadi.", words: ["expect"], answers: ["The people in the village didn't expect the guest to help them."] },
      { prompt: "Men sizning bu muammo haqida o'ylashingizni kutgandim, ammo siz hech narsa qilmadingiz.", words: ["expect"], answers: ["I expected you to think about this problem, but you did nothing."] },
      { prompt: "Opam doim do'stlarining uning tug'ilgan kunini eslashini kutadi, lekin ular tez-tez unutishadi.", words: ["expect", "always", "frequently"], answers: ["My sister always expects her friends to remember her birthday, but they frequently forget."] },
      { prompt: "Mening qishloqdagi qo'shnilarim har doim ularning iti mehmonlarni tishlashini kutishardi.", words: ["expect", "always", "bite"], answers: ["My neighbors in the village always expected their dog to bite the guests."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yangilik.", words: ["news"], answers: ["This is news."] },
      { prompt: "Menda sizning ishingiz haqida yangilik bor.", words: ["news about"], answers: ["I have news about your job."] },
      { prompt: "Xabar shahar bo'ylab tarqaldi.", words: ["news", "spread"], answers: ["The news spread through the city."] },
      { prompt: "Yomg'ir haqidagi xabar tez tarqaldi.", words: ["news about", "spread"], answers: ["The news about the rain spread quickly."] },
      { prompt: "Ertaga yangi maktab haqidagi xabar butun qishloq bo'ylab tarqaladi.", words: ["news about", "spread through"], answers: ["Tomorrow the news about the new school will spread through the whole village."] }
    ]
  },
  {
    items: [
      { prompt: "Men borishni xohlayman.", words: ["want to go"], answers: ["I want to go."] },
      { prompt: "Biz u yerga borishni xohlamadik.", words: ["want to go"], answers: ["We didn't want to go there."] },
      { prompt: "Ularning hech biri kelmadi.", words: ["none of"], answers: ["None of them came."] },
      { prompt: "Mehmonlarning hech biri ovqat yemadi.", words: ["none of"], answers: ["None of the guests ate."] },
      { prompt: "Mening do'stlarimning hech biri kecha kinoga borishni xohlamadi.", words: ["none of", "wanted to go"], answers: ["None of my friends wanted to go to the cinema yesterday."] },
      { prompt: "Qizlarning hech biri bu qorong'u uyga borishni xohlamadi, shuning uchun ular qaytib ketishdi.", words: ["none of", "dark"], answers: ["None of the girls wanted to go to this dark house, so they went back."] },
      { prompt: "Mehmonlarning hech biri Karimning kafesiga borishni xohlamadi.", words: ["none of"], answers: ["None of the guests wanted to go to Karim's café."] }
    ]
  },
  {
    items: [
      { prompt: "Men yodlashga harakat qilaman.", words: ["try to"], answers: ["I try to remember."] },
      { prompt: "Kecha u (ayol) eshikni ochishga harakat qildi.", answers: ["She tried to open the door yesterday."] },
      { prompt: "O'qituvchi bolalarga yo'l ko'rsatmalarini beradi.", words: ["instruct"], answers: ["The teacher instructs the children."] },
      { prompt: "U (erkak) o'g'liga qanday yurishni o'rgatishga harakat qildi.", words: ["instruct"], answers: ["He tried to instruct his son how to walk."] },
      { prompt: "Men itga o'tirishni o'rgatishga harakat qildim.", words: ["instruct"], answers: ["I tried to instruct the dog to sit."] },
      { prompt: "Ertaga men sizga bu mashinani qanday boshqarishni o'rgatishga harakat qilaman.", words: ["try to", "instruct"], answers: ["Tomorrow I will try to instruct you how to drive this car."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ish beradi.", words: ["work"], answers: ["This works."] },
      { prompt: "Bu usul ish bermaydi.", words: ["work"], answers: ["This method doesn't work."] },
      { prompt: "Kecha mening rejam ish bermadi.", words: ["work"], answers: ["My plan didn't work yesterday."] },
      { prompt: "Sabrli bo'ling.", words: ["patient"], answers: ["Be patient."] },
      { prompt: "Men tinchman.", words: ["calm"], answers: ["I am calm."] },
      { prompt: "Kecha u (ayol) sabrli edi.", words: ["patient"], answers: ["She was patient yesterday."] },
      { prompt: "Bu ham ish bermadi.", words: ["also"], answers: ["That also didn't work."] },
      { prompt: "Men o'g'limga tinch bo'lishni o'rgataman.", words: ["teach", "calm"], answers: ["I teach my son to be calm."] },
      { prompt: "U (erkak) sabrli bo'lishga harakat qildi, ammo bu hech qachon ish bermadi.", words: ["patient", "never"], answers: ["He tried to be patient, but it never worked."] },
      { prompt: "Opam ukasiga tinch bo'lishni o'rgatishga harakat qildi, bu ham ish bermadi.", words: ["teach", "calm", "also"], answers: ["My sister tried to teach her brother to be calm; that also didn't work."] },
      { prompt: "Ammo bu hech qachon ish bermadi. U sabrli bo'lishga va ukasiga tinch bo'lishni o'rgatishga harakat qildi. Bu ham ish bermadi.", words: ["patient", "teach", "calm", "never"], answers: ["But it never worked. He tried to be patient and teach his brother to be calm. That also didn't work."] }
    ]
  },
  {
    items: [
      { prompt: "Ota o'g'lini jazolaydi.", words: ["punish"], answers: ["The father punishes his son."] },
      { prompt: "Bu yomon odat.", words: ["bad habit"], answers: ["This is a bad habit."] },
      { prompt: "Kecha o'qituvchi hech kimni jazolamadi.", words: ["punish"], answers: ["The teacher didn't punish anyone yesterday."] },
      { prompt: "Qanday qilib men to'xtataman?", words: ["stop"], answers: ["How will I stop?"] },
      { prompt: "Qanday qilib biz bu yomon odatni to'xtatamiz?", words: ["stop", "bad habit"], answers: ["How will we stop this bad habit?"] },
      { prompt: "Men o'zimdan so'radim.", words: ["asked"], answers: ["I asked myself."] },
      { prompt: "U (ayol) o'zidan so'radi.", words: ["asked"], answers: ["She asked herself."] },
      { prompt: "Dadam meni jazolashni xohlamadi, shuning uchun menga yangi qoidalarni tushuntirdi.", words: ["punish"], answers: ["My dad didn't want to punish me, so he explained the new rules to me."] },
      { prompt: "Akam: telefonga qarash odatini qanday to'xtataman, deb o'zidan so'radi.", words: ["asked", "stop"], answers: ["My brother asked himself, How will I stop my bad habit of looking at the phone?"] },
      { prompt: "Qiz itini jazolamoqchi emas edi, ammo uning yomon odatini qanday to'xtatishni bilmasdi.", words: ["punish", "bad habit"], answers: ["The girl didn't want to punish her dog, but she didn't know how to stop its bad habit."] },
      { prompt: "Karim mushugini jazolashni xohlamadi. Mushugimning yomon odatini qanday to'xtataman? deb Karim o'zidan so'radi.", words: ["punish", "bad habit", "stop"], answers: ["Karim didn't want to punish the cat. How will I stop my cat's bad habit? Karim asked himself."] }
    ]
  },
  {
    items: [
      { prompt: "Men u (erkak) bilan gaplashaman.", answers: ["I talk to him."] },
      { prompt: "Biz o'qituvchi bilan gaplashdik.", answers: ["We talked to the teacher."] },
      { prompt: "Bu muammo.", words: ["issue"], answers: ["This is an issue."] },
      { prompt: "Kecha men do'stim bilan bu muammo haqida gaplashdim.", words: ["issue"], answers: ["I talked to my friend about this issue yesterday."] },
      { prompt: "Dars davomida u (ayol) hech narsa demadi.", words: ["during"], answers: ["During the lesson she didn't say anything."] },
      { prompt: "Muhim uchrashuv davomida direktor xodimlar bilan muammo haqida gaplashdi.", words: ["during", "important meeting", "issue"], answers: ["During the important meeting the director talked to the employees about the issue."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizdan yordam berishni so'rayman.", words: ["ask"], answers: ["I ask you to help."] },
      { prompt: "U (ayol) mendan kelishimni so'radi.", words: ["asked"], answers: ["She asked me to come."] },
      { prompt: "O'qituvchi bizdan hisobotni o'qishni so'radi.", words: ["asked"], answers: ["The teacher asked us to read the report."] },
      { prompt: "Men sizdan eshikni yopishni so'ramayman.", words: ["ask"], answers: ["I don't ask you to close the door."] },
      { prompt: "Men guruhimning vakili bo'laman.", words: ["represent"], answers: ["I represent my group."] },
      { prompt: "Kecha sinfdoshlarim mendan ularning vakili bo'lishimni so'rashdi.", words: ["represent"], answers: ["My classmates asked me to represent them yesterday."] },
      { prompt: "Ertaga Dilnoza (ayol) kompaniyamizning vakili bo'ladi.", words: ["represent"], answers: ["Tomorrow Dilnoza will represent our company."] },
      { prompt: "Qishloq odamlari mendan ularning vakili bo'lishni so'ramadi, chunki ular boshqa odamni xohlashdi.", words: ["ask", "represent"], answers: ["The people of the village didn't ask me to represent them because they wanted another person."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizning qolishingizni xohlayman.", words: ["want"], answers: ["I want you to stay."] },
      { prompt: "U (ayol) mening yordam berishimni xohlaydi.", words: ["want"], answers: ["She wants me to help."] },
      { prompt: "Biz mushugingiz bu odatni to'xtatishini xohlaymiz.", words: ["want", "stop"], answers: ["We want your cat to stop this habit."] },
      { prompt: "Men bolalarning ko'chada o'ynashini xohlamayman.", words: ["want"], answers: ["I don't want the children to play in the street."] },
      { prompt: "Kecha ular mening ularning vakili bo'lishimni xohlashdi.", words: ["want", "represent"], answers: ["They wanted me to represent them yesterday."] },
      { prompt: "Ertaga o'qituvchi sizning hisobotni topshirishingizni xohlaydi.", words: ["want"], answers: ["The teacher wants you to turn in the report tomorrow."] },
      { prompt: "Dadam mening yomon odatimni to'xtatishimni xohladi.", words: ["want", "bad habit"], answers: ["My dad wanted me to stop my bad habit."] },
      { prompt: "Siz mening nima qilishimni xohlaysiz va qachon?", words: ["want"], answers: ["What do you want me to do and when?"] },
      { prompt: "Qishloq odamlari qo'shnilarining itlari kechasi o'zini yaxshi tutishini xohlashadi.", words: ["want", "behave"], answers: ["The village people want their neighbors' dogs to behave well at night."] },
      { prompt: "Karim ukasining sabrli bo'lishini, singlisining esa tinch bo'lishini xohladi.", words: ["want", "patient", "calm"], answers: ["Karim wanted his brother to be patient and his sister to be calm."] }
    ]
  },
  {
    items: [
      { prompt: "Nega siz kelmaysiz?", answers: ["Why don't you come?"] },
      { prompt: "Nega siz o'qituvchidan so'ramaysiz?", answers: ["Why don't you ask the teacher?"] },
      { prompt: "Nega siz mushukning bo'yniga qo'ng'iroq taqmaysiz?", words: ["bell", "neck"], answers: ["Why don't you put a bell around the cat's neck?"] },
      { prompt: "Nega siz bu muammo haqida u (ayol) bilan gaplashmaysiz?", words: ["issue"], answers: ["Why don't you talk to her about this issue?"] },
      { prompt: "Nega siz ukangizning bo'yniga sharf o'ramaysiz?", words: ["around", "neck"], answers: ["Why don't you put a scarf around your brother's neck?"] },
      { prompt: "Nega siz itning bo'yniga yangi qo'ng'iroq taqib, uni bog'da yurgizmaysiz?", words: ["bell", "neck"], answers: ["Why don't you put a new bell around the dog's neck and let him walk in the garden?"] }
    ]
  },
  {
    items: [
      { prompt: "Shu tarzda siz tezroq o'rganasiz.", words: ["this way"], answers: ["This way you will learn faster."] },
      { prompt: "Shu tarzda biz ularni eshitardik.", words: ["this way", "would hear"], answers: ["This way, we would hear them."] },
      { prompt: "Men bolalarning o'ynayotganini eshitaman.", words: ["hear"], answers: ["I hear the children playing."] },
      { prompt: "Biz qo'shnining gapirayotganini eshitdik.", words: ["heard"], answers: ["We heard the neighbor talking."] },
      { prompt: "Shu tarzda siz mening kelayotganimni eshitardingiz.", words: ["this way", "would hear"], answers: ["This way, you would hear me coming."] },
      { prompt: "Kecha men kimdir eshik oldida yurganini eshitdim.", words: ["heard"], answers: ["I heard someone walking near the door yesterday."] },
      { prompt: "Shu tarzda ona bolaning bog'da o'ynayotganini eshitardi.", words: ["this way", "would hear"], answers: ["This way, the mother would hear the child playing in the garden."] },
      { prompt: "Agar derazani ochsak, shu tarzda biz mashinalarning ko'cha bo'ylab ketayotganini eshitardik.", words: ["this way", "would hear"], answers: ["If we opened the window, this way we would hear the cars going down the street."] },
      { prompt: "Shu tarzda, biz sizning ukangiz zinadan tushayotganini eshitardik.", words: ["this way", "would hear"], answers: ["This way, we would hear your brother coming down the stairs."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ajoyib g'oya.", words: ["great idea"], answers: ["This is a great idea."] },
      { prompt: "Men bu ajoyib g'oya deb o'ylayman.", words: ["great idea"], answers: ["I think this is a great idea."] },
      { prompt: "Kecha dadam bu ajoyib g'oya deb o'yladi.", words: ["thought", "great idea"], answers: ["My dad thought this was a great idea yesterday."] },
      { prompt: "Opam yangi reja ajoyib g'oya emas deb o'yladi, lekin men uni yoqtirdim.", words: ["thought", "great idea"], answers: ["My sister thought the new plan wasn't a great idea, but I liked it."] }
    ]
  },
  {
    items: [
      { prompt: "Itdan uzoqroq yuring.", words: ["stay away from"], answers: ["Stay away from the dog."] },
      { prompt: "Bolalar suvdan uzoqroq yuradi.", words: ["stay away from"], answers: ["The children stay away from the water."] },
      { prompt: "Endi odamlar mushukdan uzoqroq yura olardi.", words: ["could stay away"], answers: ["Now people could stay away from the cat."] },
      { prompt: "Kecha men uzoqroq yura olmadim.", words: ["stay away"], answers: ["I couldn't stay away yesterday."] },
      { prompt: "Agar siz bu uydan uzoqroq yursangiz, hech kim sizni ko'ra olmaydi.", words: ["stay away from"], answers: ["If you stay away from this house, nobody can see you."] }
    ]
  },
  {
    items: [
      { prompt: "Siz yordam bera olasiz.", words: ["able to"], answers: ["You are able to help."] },
      { prompt: "U (ayol) kela olmaydi.", words: ["able to"], answers: ["She isn't able to come."] },
      { prompt: "Biz kecha u yerga bora olmadik.", words: ["able to"], answers: ["We weren't able to go there yesterday."] },
      { prompt: "Ertaga men sizga yordam bera olaman.", words: ["able to"], answers: ["I will be able to help you tomorrow."] },
      { prompt: "Eski mashina endi ishlay olmasdi.", words: ["would not be able", "anymore"], answers: ["The old car would not be able to work anymore."] },
      { prompt: "Men endi bu yerda yashay olmayman.", words: ["able to", "anymore"], answers: ["I am not able to live here anymore."] },
      { prompt: "Bolalar endi ko'chada o'ynay olishmadi, chunki yomg'ir yog'ayotgan edi.", words: ["able to", "anymore"], answers: ["The children weren't able to play in the street anymore because it was raining."] },
      { prompt: "Agar siz mushukka qo'ng'iroq taqsangiz, u endi hech kimni tishlay olmasdi.", words: ["would not be able", "anymore", "bite"], answers: ["If you put a bell on the cat, it would not be able to bite anyone anymore."] }
    ]
  },
  {
    items: [
      { prompt: "Menga bu qo'ng'iroq yoqadi.", words: ["like"], answers: ["I like this bell."] },
      { prompt: "Menga ham yoqdi.", words: ["too"], answers: ["I liked it too."] },
      { prompt: "Kecha ukamga bu film yoqdi, menga ham yoqdi.", words: ["too"], answers: ["My brother liked this film yesterday, and I liked it too."] }
    ]
  },
  {
    items: [
      { prompt: "Menga qarang.", words: ["look at"], answers: ["Look at me."] },
      { prompt: "Bolalar mushukka qarashdi.", words: ["look"], answers: ["The children looked at the cat."] },
      { prompt: "Ular qo'ng'iroqni eshitganda, unga qarashdi.", words: ["when", "bell"], answers: ["When they heard the bell, they looked at it."] },
      { prompt: "Men uning (ayol) ovozini eshitganimda, unga qaradim.", words: ["when"], answers: ["When I heard her voice, I looked at her."] },
      { prompt: "Ertaga siz uning (erkak) gapini eshitganingizda, menga qaraysiz.", words: ["when"], answers: ["Tomorrow when you hear his words, you will look at me."] }
    ]
  },
  {
    items: [
      { prompt: "Men mamnunman.", words: ["content"], answers: ["I am content."] },
      { prompt: "Bu meni xursand qiladi.", words: ["makes"], answers: ["This makes me happy."] },
      { prompt: "Bu xabar bizni g'azablantirdi.", words: ["made"], answers: ["This news made us angry."] },
      { prompt: "Yaxshi baho bolani juda mamnun qildi.", words: ["content"], answers: ["A good grade made the child very content."] },
      { prompt: "Bu qo'ng'iroq mushukni juda mamnun qilardi.", words: ["content", "made"], answers: ["This bell made the cat very content."] },
      { prompt: "Karimning tinch ovozi meni mamnun qildi.", words: ["content", "calm"], answers: ["Karim's calm voice made me content."] }
    ]
  },
  {
    items: [
      { prompt: "Qo'ng'iroq ohang chaladi.", words: ["song"], answers: ["The bell plays a song."] },
      { prompt: "Radio kecha qo'shiq chaldi.", words: ["song"], answers: ["The radio played a song yesterday."] },
      { prompt: "U (erkak) yurganida, telefon qo'shiq chalardi.", words: ["song", "walked"], answers: ["The phone played a song when he walked."] },
      { prompt: "Men yurganimda, sumkamdagi qo'ng'iroq qo'shiq chalardi.", words: ["song", "walked"], answers: ["The bell in my bag played a song when I walked."] },
      { prompt: "Bola yurganida, uning poyabzali yoqimli ohang chalardi, shuning uchun hamma unga qarardi.", words: ["song", "walked"], answers: ["When the boy walked, his shoes played a nice song, so everyone looked at him."] }
    ]
  },
  {
    items: [
      { prompt: "Bir kuni men yomg'ir ostida sayr qilib yurdim.", words: ["one day", "strolled"], answers: ["One day I strolled in the rain."] },
      { prompt: "Biz bog'da sayr qilib yurdik.", words: ["strolled"], answers: ["We strolled in the park."] },
      { prompt: "Men do'stimni uchratdim.", words: ["met"], answers: ["I met my friend."] },
      { prompt: "Bir kuni u (ayol) shahar bo'ylab sayr qilib yurib, eski do'stini uchratdi.", words: ["one day", "strolled", "met"], answers: ["One day she strolled through the city and met her old friend."] },
      { prompt: "Ertaga biz boshqa bolalarni uchratamiz.", words: ["some other"], answers: ["Tomorrow we will meet some other children."] },
      { prompt: "Bir kuni mening mushugim ko'cha bo'ylab sayr qilib yurdi va boshqa mushuklarni uchratdi.", words: ["one day", "strolled", "some other"], answers: ["One day my cat strolled through the street and met some other cats."] }
    ]
  },
  {
    items: [
      { prompt: "Men sizniki kabi telefon xohlayman.", words: ["like yours"], answers: ["I want a phone like yours."] },
      { prompt: "U (ayol) meniki kabi sumka xohlaydi.", words: ["like mine"], answers: ["She wants a bag like mine."] },
      { prompt: "Men uning (erkak) o'zinikiga o'xshash mashina xohlashini kutdim.", words: ["expect", "like his"], answers: ["I expected him to want a car like his."] },
      { prompt: "Opam mendan o'zinikiga o'xshash kitob xohlashimni kutdi.", words: ["expect", "like hers"], answers: ["My sister expected me to want a book like hers."] },
      { prompt: "Ular bizdan o'zlarinikiga o'xshash uy xohlashimizni kutishmagan edi.", words: ["expect", "like theirs"], answers: ["They hadn't expected us to want a house like theirs."] }
    ]
  },
  {
    items: [
      { prompt: "Ustimdan kulmang.", words: ["laugh at"], answers: ["Don't laugh at me."] },
      { prompt: "Bolalar mening shlyapam ustidan kulishdi.", words: ["laughed at"], answers: ["The children laughed at my hat."] },
      { prompt: "Nega siz mening rejam ustidan kulyapsiz?", words: ["plan"], answers: ["Why are you laughing at my plan?"] },
      { prompt: "Ertaga ular yangi mashinamiz ustidan kulishadi, lekin men xafa bo'lmayman.", words: ["laugh at"], answers: ["Tomorrow they will laugh at our new car, but I won't be upset."] }
    ]
  },
  {
    items: [
      { prompt: "Bu meni kuldiradi.", words: ["makes"], answers: ["This makes me laugh."] },
      { prompt: "Men xatodan qochaman.", words: ["avoid"], answers: ["I avoid mistakes."] },
      { prompt: "Dars bolalarni o'ylashga majbur qiladi.", words: ["makes"], answers: ["The lesson makes the children think."] },
      { prompt: "Kecha biz yomg'irdan qochdik.", words: ["avoid"], answers: ["We avoided the rain yesterday."] },
      { prompt: "Bu film bizni yig'latdi.", words: ["made"], answers: ["This film made us cry."] },
      { prompt: "Dadam meni xonamni yig'ishtirishga majbur qildi.", words: ["made"], answers: ["My dad made me clean my room."] },
      { prompt: "Yomon ob-havo odamlarni uyda qolishga va ko'chadan qochishga majbur qildi.", words: ["made", "avoid"], answers: ["The bad weather made people stay at home and avoid the street."] },
      { prompt: "Ular shovqin sabab mehmonlar mushukdan qochishlarini aytishdi.", words: ["made", "avoid"], answers: ["They said the noise made guests avoid the cat."] }
    ]
  },
  {
    items: [
      { prompt: "Men boshimni chayqayman.", words: ["shake"], answers: ["I shake my head."] },
      { prompt: "U (ayol) boshini chayqadi.", words: ["shook"], answers: ["She shook her head."] },
      { prompt: "Kecha o'qituvchi (erkak) boshini chayqadi va hech narsa demadi.", words: ["shook", "head"], answers: ["The teacher shook his head and didn't say anything yesterday."] }
    ]
  },
  {
    items: [
      { prompt: "Ular menga qarashadi.", words: ["look at"], answers: ["They look at me."] },
      { prompt: "Ular menga qarashadi, chunki men yangi shlyapa kiydim.", words: ["because"], answers: ["They look at me because I put on a new hat."] },
      { prompt: "Ular menga qarashmadi, chunki men tinch edim.", words: ["because", "calm"], answers: ["They didn't look at me because I was calm."] }
    ]
  },
  {
    items: [
      { prompt: "Boshqa it.", words: ["other"], answers: ["The other dog."] },
      { prompt: "Boshqa qiz uyda qoldi.", words: ["other"], answers: ["The other girl stayed at home."] },
      { prompt: "Boshqa mehmon ertaga kelmoqchi emas edi.", words: ["other"], answers: ["The other guest didn't want to come tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "Bu noto'g'ri fikr.", words: ["wrong idea"], answers: ["This is the wrong idea."] },
      { prompt: "Siz noto'g'ri fikrdasiz.", words: ["wrong idea"], answers: ["You have the wrong idea."] },
      { prompt: "Mening do'stim bu haqda noto'g'ri fikrda.", words: ["wrong idea"], answers: ["My friend has the wrong idea about this."] },
      { prompt: "Sizni nima mashhur qiladi?", words: ["popular"], answers: ["What makes you popular?"] },
      { prompt: "Kecha men Karimni nima mashhur qilishi haqida noto'g'ri fikrda edim.", words: ["wrong idea", "popular"], answers: ["I had the wrong idea of what made Karim popular."] },
      { prompt: "Ko'p odamlar bolalarni nima mashhur qilishi haqida noto'g'ri fikrda.", words: ["wrong idea", "popular"], answers: ["Many people have the wrong idea of what makes children popular."] }
    ]
  },
  {
    items: [
      { prompt: "Albatta, men sizga yordam beraman.", words: ["of course"], answers: ["Of course I will help you."] },
      { prompt: "Albatta, ular bu qo'ng'iroqni yoqtirishadi.", words: ["of course"], answers: ["Of course they like this bell."] },
      { prompt: "Albatta, kecha biz hamma narsani aytdik, lekin siz tinglamadingiz.", words: ["of course"], answers: ["Of course we told everything yesterday, but you didn't listen."] }
    ]
  },
  {
    items: [
      { prompt: "Menga qayerdaligingizni ayting.", words: ["tell"], answers: ["Tell me where you are."] },
      { prompt: "Opam menga maktab qayerdaligini aytdi.", words: ["told"], answers: ["My sister told me where the school is."] },
      { prompt: "Qo'ng'iroq bizga siz qayerdaligingizni bildiradi.", words: ["tells"], answers: ["The bell tells us where you are."] },
      { prompt: "Men sizga qayerdaligimni aytaman, shunda siz meni topa olasiz.", words: ["tell", "so"], answers: ["I will tell you where I am so you can find me."] },
      { prompt: "Kecha ular bizga o'qituvchi (erkak) qayerda ekanini aytishdi, shunda biz unga yordam bera oldik.", words: ["told", "so"], answers: ["Yesterday they told us where the teacher was so we could help him."] },
      { prompt: "Qo'ng'iroq mushuk qayerdaligini bildiradi, shunda odamlar undan qochishlari mumkin.", words: ["tells", "avoid"], answers: ["The bell tells people where the cat is so they can avoid it."] }
    ]
  },
  {
    items: [
      { prompt: "Siz o'qiy olmaysiz.", words: ["aren't able to"], answers: ["You aren't able to read."] },
      { prompt: "Ular hozir bu yerga kela olmaydilar.", words: ["aren't able to"], answers: ["They aren't able to come here now."] },
      { prompt: "Siz endi ularni ko'ra olmaysiz.", words: ["aren't able to", "anymore"], answers: ["You aren't able to see them anymore."] },
      { prompt: "Itlar endi mehmonlarni tishlay olmaydi.", words: ["aren't able to", "anymore"], answers: ["The dogs aren't able to bite guests anymore."] }
    ]
  },
  {
    items: [
      { prompt: "Ko'ryapsizmi, bu qiyin emas.", words: ["you see"], answers: ["You see, this isn't hard."] },
      { prompt: "Mashhur bo'lish yaxshi.", words: ["being popular"], answers: ["Being popular is good."] },
      { prompt: "Menda ijobiy fikr bor.", words: ["positive"], answers: ["I have a positive idea."] },
      { prompt: "Ko'ryapsizmi, mashhur bo'lish doim ijobiy emas.", words: ["you see", "being popular", "positive"], answers: ["You see, being popular isn't always positive."] },
      { prompt: "Siz noto'g'ri sabab tufayli mashhursiz.", words: ["wrong reason", "popular"], answers: ["You are popular for the wrong reason."] },
      { prompt: "Ko'ryapsizmi, bu bolaning mashhur bo'lishi yaxshi narsa emas, agar bu noto'g'ri sabab tufayli bo'lsa.", words: ["you see", "being popular", "positive", "wrong reason"], answers: ["You see, this child's being popular isn't something positive when it's for the wrong reason."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
