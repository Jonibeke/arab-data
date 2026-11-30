const mashq = [
  {
    items: [
      { prompt: "Bu shahzoda.", words: ["prince"], answers: ["This is a prince."] },
      { prompt: "U (erkak) eng yaxshi o'quvchi.", words: ["the best"], answers: ["He is the best student."] },
      { prompt: "Kecha men eng yaxshi shahzodani ko'rdim.", words: ["the best", "prince"], answers: ["I saw the best prince yesterday."] },
      { prompt: "Ertaga eng yaxshi o'yinchi va eng yaxshi shahzoda bizning shaharga keladi.", words: ["the best", "prince"], answers: ["Tomorrow the best player and the best prince will come to our city."] }
    ]
  },
  {
    items: [
      { prompt: "Dadam kasal.", words: ["sick"], answers: ["My dad is sick."] },
      { prompt: "Uning (ayol) ahvoli yaxshi.", words: ["condition"], answers: ["Her condition is good."] },
      { prompt: "Kecha opamning ahvoli yomonlashdi.", words: ["condition", "got worse"], answers: ["My sister's condition got worse yesterday."] },
      { prompt: "Ob-havo yomonlashib bormoqda.", words: ["getting worse"], answers: ["The weather is getting worse."] },
      { prompt: "Bobomning ahvoli yomonlashib borayotgan edi.", words: ["condition", "getting worse"], answers: ["My grandfather's condition was getting worse."] },
      { prompt: "Agar siz dori ichmasangiz, ahvolingiz yomonlashadi.", words: ["condition", "get worse"], answers: ["If you don't take medicine, your condition will get worse."] },
      { prompt: "Bola juda kasal edi, shuning uchun shifokor kelmaguncha uning ahvoli tobora yomonlashib bordi.", words: ["sick", "condition", "getting worse"], answers: ["The child was very sick, so his condition kept getting worse until the doctor came."] },
      { prompt: "Qariya Karim juda kasal edi. Uning ahvoli yomonlashib borayotgan edi. Uning to'rtta qizi bor edi. U ularni yaxshi ko'rardi.", words: ["very sick", "condition", "getting worse", "loved"], answers: ["Old Karim was very sick. His condition was getting worse. He had four daughters. He loved them."] }
    ]
  },
  {
    items: [
      { prompt: "Mening ikkita o'g'lim bor.", words: ["sons"], answers: ["I have two sons."] },
      { prompt: "U (ayol) o'z o'g'illarini yaxshi ko'radi.", words: ["loves", "sons"], answers: ["She loves her sons."] },
      { prompt: "Ustaning to'rtta o'g'li bor edi va u hammasini yaxshi ko'rardi.", words: ["sons", "loved"], answers: ["The master had four sons and he loved them all."] },
      { prompt: "Kecha biz bobomizni va buvimizni yaxshi ko'rishimizni aytdik.", words: ["love"], answers: ["Yesterday we said that we love our grandfather and grandmother."] }
    ]
  },
  {
    items: [
      { prompt: "Men e'lon qilishim kerak edi.", words: ["had to announce"], answers: ["I had to announce."] },
      { prompt: "Direktor natijani e'lon qilishi kerak edi.", words: ["had to announce"], answers: ["The director had to announce the result."] },
      { prompt: "Ular kim g'olib bo'lishini e'lon qilishdi.", words: ["announced", "who would"], answers: ["They announced who would win."] },
      { prompt: "O'qituvchi kim sinf sardori bo'lishini e'lon qilishi kerak edi.", words: ["had to announce", "who would become"], answers: ["The teacher had to announce who would become class leader."] },
      { prompt: "Biz kim kapitan bo'lishini bilmasdik.", words: ["who would become"], answers: ["We didn't know who would become captain."] },
      { prompt: "Qirol kim keyingi vazir bo'lishini e'lon qilishi kerak edi.", words: ["had to announce", "who would become"], answers: ["The king had to announce who would become the next minister."] },
      { prompt: "Kecha trener kim kapitan bo'lishini e'lon qilishi kerak edi, ammo u kasal edi.", words: ["had to announce", "who would become"], answers: ["Yesterday the coach had to announce who would become captain, but he was sick."] },
      { prompt: "Hakam kim yangi chempion bo'lishini e'lon qilishi kerak edi, shuning uchun hamma jimgina kutib turdi.", words: ["had to announce", "who would become"], answers: ["The referee had to announce who would become the new champion, so everyone waited quietly."] },
      { prompt: "Direktor ularning hammasini yaxshi ko'rardi. U kim yangi rais bo'lishini e'lon qilishi kerak edi. Xodimlardan ikkitasi tashqarida kutib turishardi.", words: ["had to announce", "who would become", "stood waiting"], answers: ["The director loved them all. He had to announce who would become the new head. Two of the employees stood waiting outside."] }
    ]
  },
  {
    items: [
      { prompt: "Men ko'chada kutib turaman.", words: ["stand waiting"], answers: ["I stand waiting in the street."] },
      { prompt: "Bolalar eshik oldida kutib turishardi.", words: ["stood waiting"], answers: ["The children stood waiting by the door."] },
      { prompt: "Kecha biz bekatda uzoq kutib turdik.", words: ["stood waiting"], answers: ["We stood waiting at the stop for a long time yesterday."] },
      { prompt: "Ular ikki soat davomida tashqarida kutib turishdi.", words: ["stood waiting", "outside"], answers: ["They stood waiting outside for two hours."] },
      { prompt: "Dilnoza kutib turganida, ikki bola uning yonidan yugurib o'tdi.", words: ["stood waiting"], answers: ["While Dilnoza stood waiting, two children ran past her."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) eng katta.", words: ["the oldest"], answers: ["He is the oldest."] },
      { prompt: "Bu eng kuchli odam.", words: ["the strongest"], answers: ["This is the strongest man."] },
      { prompt: "Mening akam eng katta va eng kuchli.", words: ["the oldest", "the strongest"], answers: ["My brother is the oldest and the strongest."] },
      { prompt: "Kecha men sinfdagi eng kuchli bolani ko'rdim.", words: ["the strongest"], answers: ["I saw the strongest boy in the class yesterday."] },
      { prompt: "Karim oilaning eng kattasi va eng kuchlisi edi.", words: ["oldest and strongest"], answers: ["Karim was the oldest and strongest in the family."] },
      { prompt: "Eng katta va eng kuchli o'g'il har doim otasiga yordam berardi.", words: ["oldest and strongest", "always"], answers: ["The oldest and strongest son always helped his father."] }
    ]
  },
  {
    items: [
      { prompt: "Men u kelishini o'yladim.", words: ["thought", "would"], answers: ["I thought he would come."] },
      { prompt: "U (ayol) bu oson bo'lishini o'yladi.", words: ["thought", "would"], answers: ["She thought it would be easy."] },
      { prompt: "Biz ertaga yomg'ir yog'ishini o'ylagan edik.", words: ["thought", "would"], answers: ["We thought it would rain tomorrow."] },
      { prompt: "Ular o'qituvchi ularni maqtashini o'ylashdi.", words: ["thought", "would"], answers: ["They thought the teacher would praise them."] },
      { prompt: "Men dadam menga yangi telefon sotib olishini o'yladim.", words: ["thought", "would"], answers: ["I thought my dad would buy me a new phone."] },
      { prompt: "Bola onasi uni kinoga olib borishini o'ylagan edi.", words: ["thought", "would"], answers: ["The boy thought his mother would take him to the cinema."] },
      { prompt: "Karim direktor uni yangi bo'lim boshlig'i qilishini o'yladi.", words: ["thought", "would make"], answers: ["Karim thought the director would make him the head of the new department."] },
      { prompt: "Qiz ota-onasi uni universitetga yuborishini o'yladi, ammo ular rozi bo'lishmadi.", words: ["thought", "would"], answers: ["The girl thought her parents would send her to university, but they didn't agree."] },
      { prompt: "Men sinfdoshlarim meni sardor qilib tanlashini o'ylamagan edim.", words: ["think", "would choose"], answers: ["I didn't think my classmates would choose me as their leader."] },
      { prompt: "Ustoz o'g'li ishni tez tugatishini o'ylagan edi, lekin u juda sekin ishladi.", words: ["thought", "would"], answers: ["The master thought his son would finish the work quickly, but he worked very slowly."] },
      { prompt: "Ular direktor xonasi oldida kutib turishardi. Sardor eng katta va eng kuchli edi. U otasi uni boshliq qilishini o'ylagan edi.", words: ["oldest and strongest", "thought", "would make"], answers: ["They were waiting in front of the director's room. Sardor was the oldest and strongest. He thought his father would make him the boss."] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) boshqacha o'ylaydi.", words: ["differently"], answers: ["She thinks differently."] },
      { prompt: "Biz boshqacha o'yladik.", words: ["thought differently"], answers: ["We thought differently."] },
      { prompt: "Bu odam usta.", words: ["expert"], answers: ["This man is an expert."] },
      { prompt: "Dadam mashinalar bo'yicha usta.", words: ["expert"], answers: ["My dad is an expert with cars."] },
      { prompt: "Bu qurollar.", words: ["weapons"], answers: ["These are weapons."] },
      { prompt: "Ukam qurollar bo'yicha usta, lekin men boshqacha o'ylayman.", words: ["expert", "weapons", "differently"], answers: ["My brother is an expert with weapons, but I think differently."] },
      { prompt: "Ikkinchi o'g'il qurol ishlatishda usta edi va boshqacha o'ylardi.", words: ["expert", "weapons", "thought differently"], answers: ["The second son was an expert with weapons and thought differently."] }
    ]
  },
  {
    items: [
      { prompt: "Tanlang.", words: ["choose"], answers: ["Choose."] },
      { prompt: "Men bu kitobni tanlayman.", words: ["choose"], answers: ["I choose this book."] },
      { prompt: "Kecha ular yangi kapitanni tanlashdi.", words: ["chose"], answers: ["They chose a new captain yesterday."] },
      { prompt: "Agar siz meni tanlasangiz, men sizga yordam beraman.", words: ["choose"], answers: ["If you choose me, I will help you."] }
    ]
  },
  {
    items: [
      { prompt: "Men katta bo'lganimda, shifokor bo'laman.", words: ["when I'm"], answers: ["When I'm older, I will be a doctor."] },
      { prompt: "Men rais bo'lganimda, hamma bepul o'qiydi.", words: ["when I'm"], answers: ["When I'm president, everyone will study for free."] },
      { prompt: "Karim menga kelishimni aytdi.", words: ["told"], answers: ["Karim told me to come."] },
      { prompt: "Men direktor bo'lganimda, deb aytdi Sardor Karimga, hamma yangi kompyuter oladi.", words: ["when I'm", "told"], answers: ["When I'm the director, Sardor told Karim, everyone will get a new computer."] },
      { prompt: "Men kapitan bo'lganimda, dedi Aziza o'z do'stiga, biz hech qachon yutqazmaymiz.", words: ["when I'm", "told"], answers: ["When I'm captain, Aziza told her friend, we will never lose."] }
    ]
  },
  {
    items: [
      { prompt: "Meni o'ynashga qo'ying.", words: ["let"], answers: ["Let me play."] },
      { prompt: "Men sizga yordam berishga imkon beraman.", words: ["let you"], answers: ["I'll let you help."] },
      { prompt: "Dadam meni mashinani haydashga qo'yadi.", words: ["lets"], answers: ["My dad lets me drive the car."] },
      { prompt: "O'qituvchi bizga erta ketishga imkon berdi.", words: ["let"], answers: ["The teacher let us leave early."] },
      { prompt: "Men bu loyihaga hissa qo'shaman.", words: ["contribute to"], answers: ["I contribute to this project."] },
      { prompt: "Har bir o'quvchi maktab muvaffaqiyatiga hissa qo'shadi.", words: ["contributes to"], answers: ["Every student contributes to the school's success."] },
      { prompt: "Men sizga bu yangi loyihaga hissa qo'shishga imkon beraman.", words: ["let you contribute to"], answers: ["I'll let you contribute to this new project."] },
      { prompt: "Kecha direktor bizga shahar tozaligiga hissa qo'shishga imkon berdi.", words: ["let us contribute to"], answers: ["Yesterday the director let us contribute to the cleanliness of the city."] },
      { prompt: "Ota-onalar bolalarga uy ishlariga hissa qo'shishga imkon berishadi.", words: ["let", "contribute to"], answers: ["Parents let children contribute to the housework."] },
      { prompt: "Rais bizga ertaga kutubxonaning rivojiga hissa qo'shishga imkon beradi.", words: ["let us contribute to"], answers: ["The president will let us contribute to the development of the library tomorrow."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) qo'shinni boshqaradi.", words: ["leads the army"], answers: ["He leads the army."] },
      { prompt: "General qo'shinni boshqardi.", words: ["led the army"], answers: ["The general led the army."] },
      { prompt: "Bu mudofaa.", words: ["defense"], answers: ["This is defense."] },
      { prompt: "Biz shahar mudofaasi haqida gaplashdik.", words: ["defense"], answers: ["We talked about the defense of the city."] },
      { prompt: "Kecha qo'mondon qo'shinni boshqarib, mamlakat mudofaasiga hissa qo'shdi.", words: ["led the army", "defense", "contributed to"], answers: ["Yesterday the commander led the army and contributed to the defense of the country."] }
    ]
  },
  {
    items: [
      { prompt: "Men jahlim chiqdi.", words: ["became angry"], answers: ["I became angry."] },
      { prompt: "U (ayol)ning jahli chiqdi.", words: ["became angry"], answers: ["She became angry."] },
      { prompt: "Agar siz kech qolsangiz, o'qituvchining jahli chiqadi.", words: ["become angry"], answers: ["If you are late, the teacher will become angry."] },
      { prompt: "Bu shahar o'z bog'lari bilan mashhur.", words: ["famous for"], answers: ["This city is famous for its gardens."] },
      { prompt: "Mening buvim o'z oshpazlik mahorati bilan mashhur.", words: ["famous for"], answers: ["My grandmother is famous for her cooking skills."] },
      { prompt: "Bu qiz o'z qilichbozlik mahorati bilan mashhur.", words: ["famous for", "sword skills"], answers: ["This girl is famous for her sword skills."] },
      { prompt: "Raqibimiz bizning qilichbozlik mahoratimiz bilan mashhurligimizni eshitib, jahli chiqdi.", words: ["became angry", "famous for", "sword skills"], answers: ["Our rival became angry when he heard that we were famous for our sword skills."] },
      { prompt: "Ukam qilichbozlik mahorati bilan mashhur, shuning uchun hamma undan qo'rqadi, akam esa buni eshitib jahli chiqdi.", words: ["famous for", "sword skills", "became angry"], answers: ["My brother is famous for his sword skills, so everyone is afraid of him, and my other brother became angry when he heard it."] },
      { prompt: "Eng kuchli jangchi o'z qilichbozlik mahorati bilan mashhur, ammo uning jahli tez chiqadi.", words: ["famous for", "sword skills", "becomes angry"], answers: ["The strongest fighter is famous for his sword skills, but he becomes angry quickly."] },
      { prompt: "Karimning jahli chiqdi. Otam mening haydovchilik mahoratim bilan mashhur ekanimni biladi. U meni boshliq qiladi.", words: ["became angry", "famous for", "He'll make me"], answers: ["Karim became angry. My father knows I'm famous for my driving skills. He'll make me the boss."] }
    ]
  },
  {
    items: [
      { prompt: "Bola baqiradi.", words: ["yells"], answers: ["The boy yells."] },
      { prompt: "Nega siz menga baqiryapsiz?", words: ["yelling"], answers: ["Why are you yelling at me?"] },
      { prompt: "Men bunday qilmayman.", words: ["won't"], answers: ["I won't do that."] },
      { prompt: "Seni, deb baqirdi Sardor, direktor seni tanlamaydi.", words: ["yelled", "won't choose"], answers: ["You, Sardor yelled, the director won't choose you."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qirollik.", words: ["kingdom"], answers: ["This is a kingdom."] },
      { prompt: "Bu kitob meniki.", words: ["mine"], answers: ["This book is mine."] },
      { prompt: "Bu uy meniki, deb da'vo qildi Karim.", words: ["mine", "claimed"], answers: ["This house is mine, Karim claimed."] },
      { prompt: "Qirollik bizniki, deb da'vo qilishdi ular.", words: ["kingdom", "claimed"], answers: ["The kingdom is ours, they claimed."] },
      { prompt: "Bu bog' meniki, deb da'vo qildi qo'shnim, lekin hujjatlar boshqa gapni aytdi.", words: ["mine", "claimed"], answers: ["This garden is mine, my neighbor claimed, but the documents said something else."] }
    ]
  },
  {
    items: [
      { prompt: "Men kuch ishlatmayman.", words: ["use force"], answers: ["I don't use force."] },
      { prompt: "Ular eshikni ochish uchun kuch ishlatishdi.", words: ["used force"], answers: ["They used force to open the door."] },
      { prompt: "Uni oling.", words: ["take"], answers: ["Take it."] },
      { prompt: "Menga bering, yoki men uni olaman.", words: ["or", "take"], answers: ["Give it to me, or I will take it."] },
      { prompt: "Menga pulni bering, aks holda men kuch ishlatib uni olaman.", words: ["or", "use force", "take"], answers: ["Give me the money, or I'll use force to take it."] }
    ]
  },
  {
    items: [
      { prompt: "Men sumkamdan telefonni chiqarib olaman.", words: ["take"], answers: ["I take my phone out of my bag."] },
      { prompt: "U (ayol) cho'ntagidan kalitni chiqarib oldi.", words: ["took"], answers: ["She took a key out of her pocket."] },
      { prompt: "Bu birdan harakat edi.", words: ["sudden move"], answers: ["It was a sudden move."] },
      { prompt: "Kecha u (erkak) birdan harakat qildi va qutini ochdi.", words: ["sudden move"], answers: ["He made a sudden move and opened the box yesterday."] },
      { prompt: "Qo'riqchi birdan harakat qilib, cho'ntagidan qurolini chiqarib oldi.", words: ["sudden move", "take out"], answers: ["The guard made a sudden move to take out his weapon from his pocket."] }
    ]
  },
  {
    items: [
      { prompt: "Men ham xuddi shunday qilaman.", words: ["do the same"], answers: ["I do the same."] },
      { prompt: "Siz ham xuddi shunday qildingiz.", words: ["did the same"], answers: ["You did the same."] },
      { prompt: "Karim eshikni yopdi, keyin Aziza ham xuddi shunday qildi.", words: ["did the same"], answers: ["Karim closed the door, then Aziza did the same."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qiyinchilik.", words: ["challenge"], answers: ["This is a challenge."] },
      { prompt: "Men sizni yenga olaman.", words: ["beat"], answers: ["I can beat you."] },
      { prompt: "Jamoamiz kecha raqibni yengdi.", words: ["beat"], answers: ["Our team beat the rival yesterday."] },
      { prompt: "Bu masalani hal qilish qiyin bo'ladi.", words: ["challenge"], answers: ["Solving this problem will be a challenge."] },
      { prompt: "Sizni shaxmatda yengish qiyin bo'ladi, dedi Karim.", words: ["Beating", "challenge"], answers: ["Beating you at chess will be a challenge, Karim said."] }
    ]
  },
  {
    items: [
      { prompt: "Men bilan jang qiling.", words: ["fight"], answers: ["Fight me."] },
      { prompt: "Ular jang qilishyapti.", words: ["fighting"], answers: ["They are fighting."] },
      { prompt: "Bu g'olib.", words: ["winner"], answers: ["This is the winner."] },
      { prompt: "G'olib sovg'a oladi.", words: ["winner gets"], answers: ["The winner gets a prize."] },
      { prompt: "Hozir men bilan shaxmat o'ynang, g'olib mukofotni oladi.", words: ["winner gets"], answers: ["Play chess with me now, the winner gets the prize."] },
      { prompt: "Kecha ikki jangchi jang qildi va g'olib butun pulni oldi.", words: ["fought", "winner"], answers: ["Two fighters fought yesterday and the winner got all the money."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni eshita olardim.", words: ["could hear"], answers: ["I could hear it."] },
      { prompt: "Biz musiqani eshita olardik.", words: ["could hear"], answers: ["We could hear the music."] },
      { prompt: "U (ayol) bolalarning o'ynayotganini eshita olardi.", words: ["could hear"], answers: ["She could hear the children playing."] },
      { prompt: "Bu eng kichik o'g'il.", words: ["youngest"], answers: ["This is the youngest son."] },
      { prompt: "Mening eng kichik ukam maktabga boradi.", words: ["youngest"], answers: ["My youngest brother goes to school."] },
      { prompt: "U (erkak) yonimda turardi.", words: ["stood beside"], answers: ["He stood beside me."] },
      { prompt: "Men kitob o'qiyotganimda, ukam yonimda turardi.", words: ["stood beside"], answers: ["My brother stood beside me when I was reading a book."] },
      { prompt: "Eng kichik qiz onasining yonida turardi va ota-onasining bahslashayotganini eshita olardi.", words: ["youngest", "stood beside", "could hear"], answers: ["The youngest girl stood beside her mother and could hear her parents arguing."] },
      { prompt: "Kecha biz eshik yonida turardik va xonada kimdir yig'layotganini eshita olardik.", words: ["stood beside", "could hear"], answers: ["Yesterday we stood beside the door and could hear someone crying in the room."] },
      { prompt: "Eng kichik ukam derazaning yonida turib, ko'chada mashinalar kelayotganini eshita olardi.", words: ["youngest", "stood beside", "could hear"], answers: ["My youngest brother stood beside the window and could hear cars coming down the street."] },
      { prompt: "Karim rozi bo'ldi. Direktor Sardor o'g'illarining jang qilayotganini eshita olardi. Eng kichik o'g'li Aziz uning yonida turardi.", words: ["agreed", "could hear", "youngest", "stood beside"], answers: ["Karim agreed. Director Sardor could hear his sons fighting. The youngest son, Aziz, stood beside him."] }
    ]
  },
  {
    items: [
      { prompt: "Men xavfni sezaman.", words: ["sense"], answers: ["I sense danger."] },
      { prompt: "U (ayol) uning (erkak) g'amginligini sezdi.", words: ["sensed", "sadness"], answers: ["She sensed his sadness."] },
      { prompt: "Bu g'amginlik.", words: ["sadness"], answers: ["This is sadness."] },
      { prompt: "Onam qo'lini bolaning yelkasiga qo'ydi.", words: ["laid"], answers: ["My mom laid her hand on the child's shoulder."] },
      { prompt: "Kecha men do'stimning g'amginligini sezdim va qo'limni uning qo'liga qo'ydim.", words: ["sensed", "sadness", "laid"], answers: ["Yesterday I sensed my friend's sadness and laid my hand on his arm."] },
      { prompt: "Qiz otasining g'amginligini sezib, qo'lini uning yelkasiga tekis qo'ydi.", words: ["sensed", "sadness", "laid", "flat"], answers: ["The girl sensed her father's sadness and laid her hand flat on his shoulder."] }
    ]
  },
  {
    items: [
      { prompt: "Siz juda ko'p yeysiz.", words: ["too much"], answers: ["You eat too much."] },
      { prompt: "Ular juda ko'p gapirishadi.", words: ["too much"], answers: ["They talk too much."] },
      { prompt: "U (ayol) juda ko'p ishlaydi.", words: ["too much"], answers: ["She works too much."] },
      { prompt: "Bu zarar.", words: ["harm"], answers: ["This is harm."] },
      { prompt: "Men sizni himoya qilaman.", words: ["protect"], answers: ["I protect you."] },
      { prompt: "Onalar bolalarini xavfdan himoya qilishadi.", words: ["protect", "from"], answers: ["Mothers protect their children from danger."] },
      { prompt: "Bu qalpoq boshingizni zarardan himoya qiladi.", words: ["protects", "from harm"], answers: ["This helmet protects your head from harm."] },
      { prompt: "Kecha men do'stimni har qanday zarardan himoya qilishim kerak edi.", words: ["protect", "from all harm"], answers: ["I had to protect my friend from all harm yesterday."] },
      { prompt: "Opangiz juda ko'p gapiradi, men esa uni har qanday xavfdan himoya qilmoqchiman.", words: ["too much", "protect", "from"], answers: ["Your sister talks too much, and I want to protect her from all danger."] },
      { prompt: "Biz bolalarni internet zararidan himoya qilishimiz kerak, chunki ular juda ko'p vaqt o'tkazishadi.", words: ["protect", "harm", "too much"], answers: ["We must protect children from the harm of the internet because they spend too much time there."] },
      { prompt: "Sizning o'g'illaringiz juda ko'p bahslashishadi, dedi direktor unga. Men kompaniyamni har qanday zarardan himoya qilishim kerak.", words: ["too much", "must protect", "from all harm"], answers: ["Your sons argue too much, the director told him. I must protect my company from all harm."] }
    ]
  },
  {
    items: [
      { prompt: "Pulni ular o'rtasida bo'ling.", words: ["divide", "between"], answers: ["Divide the money between them."] },
      { prompt: "Biz tortni o'zaro bo'lib oldik.", words: ["divided", "between"], answers: ["We divided the cake between us."] },
      { prompt: "Men nima qilishni bilmayman.", words: ["what to do"], answers: ["I don't know what to do."] },
      { prompt: "Ular nima qilishni bilishmadi.", words: ["what to do"], answers: ["They didn't know what to do."] },
      { prompt: "Ota-ona mulkni bolalari o'rtasida bo'lib berdi, ammo ular nima qilishni bilishmasdi.", words: ["divided", "between", "what to do"], answers: ["The parents divided the property between their children, but they didn't know what to do."] },
      { prompt: "Agar siz pulni ular o'rtasida bo'lsangiz, ular nima qilishni bilishadi.", words: ["divide", "between", "what to do"], answers: ["If you divide the money between them, they will know what to do."] }
    ]
  },
  {
    items: [
      { prompt: "Bu urush.", words: ["war"], answers: ["This is war."] },
      { prompt: "Urush bo'ladi.", words: ["war"], answers: ["There will be war."] },
      { prompt: "Dadam menga o'ynashga ruxsat beradi.", words: ["allows"], answers: ["My dad allows me to play."] },
      { prompt: "O'qituvchi bizga telefon ishlatishga ruxsat bermadi.", words: ["allow"], answers: ["The teacher didn't allow us to use phones."] },
      { prompt: "Men ularning birortasiga ham ketishga ruxsat bera olmayman.", words: ["allow", "either of them"], answers: ["I can't allow either of them to leave."] },
      { prompt: "Shuning uchun biz uyda qoldik.", words: ["therefore"], answers: ["Therefore, we stayed at home."] },
      { prompt: "Ob-havo yomon edi, shuning uchun biz piknikka bormadik.", words: ["therefore"], answers: ["The weather was bad. Therefore, we didn't go on a picnic."] },
      { prompt: "Direktor ularning birortasiga ham jang qilishga ruxsat bermadi, shuning uchun urush bo'lmadi.", words: ["allow", "either of them", "therefore", "war"], answers: ["The director didn't allow either of them to fight, therefore there was no war."] },
      { prompt: "Urush boshlanishi mumkin, shuning uchun men hech kimga chegaradan o'tishga ruxsat bermayman.", words: ["war", "therefore", "allow"], answers: ["A war may start, therefore I won't allow anyone to cross the border."] },
      { prompt: "Ota-onam ularning birortasiga ham kechasi ko'chada yurishga ruxsat bermaydi, shuning uchun ular uyda o'ynashadi.", words: ["allow", "either of them", "therefore"], answers: ["My parents don't allow either of them to walk in the street at night, therefore they play at home."] },
      { prompt: "Qirol ularning birortasiga ham o'z o'rnini egallashga ruxsat bera olmaydi, chunki urush boshlanishidan qo'rqadi.", words: ["allow", "either of them", "war"], answers: ["The king can't allow either of them to take his place because he is afraid a war will start."] },
      { prompt: "Janjal bo'ladi. Men ularning birortasiga ham boshliq bo'lishiga yo'l qo'ya olmayman. Shuning uchun men sizni boshliq qilaman.", words: ["allow", "either of them", "therefore"], answers: ["There will be a fight. I can't allow either of them to be the boss. Therefore, I'm making you the boss."] }
    ]
  },
  {
    items: [
      { prompt: "Mehribonlik muhim.", words: ["kindness"], answers: ["Kindness is important."] },
      { prompt: "Sizning mehribonligingiz hammaga yoqadi.", words: ["kindness"], answers: ["Everyone likes your kindness."] },
      { prompt: "Bu sizni o'ziga xos qiladi.", words: ["makes you special"], answers: ["This makes you special."] },
      { prompt: "Bu kitob uni o'ziga xos qildi.", words: ["made him special"], answers: ["This book made him special."] },
      { prompt: "Siz va men o'rtamizdagi farq katta.", words: ["difference between"], answers: ["The difference between you and me is big."] },
      { prompt: "Ikkala shahar o'rtasidagi farq katta emas.", words: ["difference between"], answers: ["The difference between the two cities is not big."] },
      { prompt: "Uning (ayol) mehribonligi uni har doim o'ziga xos qilib kelgan.", words: ["kindness", "has always made"], answers: ["Her kindness has always made her special."] },
      { prompt: "Bu mehribonlik opangiz va siz o'rtangizdagi farqdir, u sizni o'ziga xos qiladi.", words: ["kindness", "difference between", "makes you special"], answers: ["This kindness is the difference between you and your sister, and it makes you special."] },
      { prompt: "Sizning sabringiz sizni har doim o'ziga xos qilib kelgan. Bu siz bilan opalaringiz o'rtasidagi farqdir.", words: ["has always made you special", "difference between"], answers: ["Your patience has always made you special. It's the difference between you and your sisters."] }
    ]
  },
  {
    items: [
      { prompt: "Biz tinchlik xohlaymiz.", words: ["peace"], answers: ["We want peace."] },
      { prompt: "Bu bayram tinchlik olib keladi.", words: ["brings peace"], answers: ["This holiday brings peace."] },
      { prompt: "Shifokorlar tinchlik olib kela olishmaydi.", words: ["bring peace"], answers: ["Doctors can't bring peace."] },
      { prompt: "Bobom o'tgan yili vafot etdi.", words: ["died"], answers: ["My grandfather died last year."] },
      { prompt: "Elchi tinchlik olib keldi, keyin u kasal bo'lib vafot etdi.", words: ["brought peace", "died"], answers: ["The ambassador brought peace, then he got sick and died."] }
    ]
  },
  {
    items: [
      { prompt: "Men hayron qoldim.", words: ["surprised"], answers: ["I was surprised."] },
      { prompt: "U (ayol) hayron qoldi.", words: ["surprised"], answers: ["She was surprised."] },
      { prompt: "Biz xabarga hayron qoldik.", words: ["surprised"], answers: ["We were surprised at the news."] },
      { prompt: "Men anglab yetdim.", words: ["realized"], answers: ["I realized."] },
      { prompt: "Ular xato qilganlarini anglab yetishdi.", words: ["realized that"], answers: ["They realized that they made a mistake."] },
      { prompt: "Kecha men uning (erkak) haq ekanini anglab yetdim va hayron qoldim.", words: ["realized that", "surprised"], answers: ["Yesterday I realized that he was right and I was surprised."] },
      { prompt: "Ular urishganlarining noto'g'ri ekanini anglab yetishdi.", words: ["realized that", "wrong"], answers: ["They realized that their fighting was wrong."] }
    ]
  },
  {
    items: [
      { prompt: "Xayr deb ayting.", words: ["goodbye"], answers: ["Say goodbye."] },
      { prompt: "Men do'stlarim bilan xayrlashdim.", words: ["goodbye"], answers: ["I said goodbye to my friends."] },
      { prompt: "Ertaga biz o'qituvchimiz bilan xayrlashamiz.", words: ["say goodbye"], answers: ["Tomorrow we will say goodbye to our teacher."] },
      { prompt: "Yomg'ir bizni ketishdan to'xtatdi.", words: ["kept"], answers: ["The rain kept us from leaving."] },
      { prompt: "Dadam meni telefondan foydalanishdan to'sdi.", words: ["kept"], answers: ["My dad kept me from using the phone."] },
      { prompt: "Kasallik uni (ayol) buvisi bilan xayrlashishdan to'sdi.", words: ["kept", "from saying goodbye"], answers: ["Her illness kept her from saying goodbye to her grandmother."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tanlov.", words: ["choice"], answers: ["This is a choice."] },
      { prompt: "Bu eng yaxshi tanlov.", words: ["best choice"], answers: ["This is the best choice."] },
      { prompt: "Biz Karimni sardor qilishga rozi bo'ldik.", words: ["agreed to have"], answers: ["We agreed to have Karim as our captain."] },
      { prompt: "Ular Azizani rais qilishga rozi bo'lishdi.", words: ["agreed to have"], answers: ["They agreed to have Aziza as their president."] },
      { prompt: "Men dugonamni o'z sherigim qilishga rozi bo'ldim.", words: ["agreed to have"], answers: ["I agreed to have my friend as my partner."] },
      { prompt: "Kecha hamma Sardorni o'z rahbari qilishga rozi bo'ldi, chunki u eng yaxshi tanlov edi.", words: ["agreed to have", "best choice"], answers: ["Yesterday everyone agreed to have Sardor as their leader because he was the best choice."] },
      { prompt: "Agar siz rozi bo'lsangiz, biz sizni o'z o'qituvchimiz qilib, har kuni sizdan o'rganamiz, chunki bu eng yaxshi tanlov.", words: ["agree", "best choice"], answers: ["If you agree, we will have you as our teacher and learn from you every day because it is the best choice."] },
      { prompt: "Kasallik ularni o'qituvchisi bilan xayrlashishdan to'sdi. Ular Azizni o'z sardori qilishga rozi bo'lishdi.", words: ["kept them from saying goodbye", "agreed to have"], answers: ["The illness kept them from saying goodbye to their teacher. They agreed to have Aziz as their captain."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
