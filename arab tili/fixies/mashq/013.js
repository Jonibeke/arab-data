const mashq = [
  {
    items: [
      { prompt: "Stepler qayerda?", words: ["خَرَّازَة"], answers: ["أَيْنَ الْخَرَّازَةُ؟"] },
      { prompt: "Bu stepler mixi.", words: ["خَرْزَة"], answers: ["هَذِهِ خَرْزَةٌ."] },
      { prompt: "Steplerda mixlar yo'q.", words: ["خَرَّازَة", "خَرَزَات"], answers: ["لَيْسَ فِي الْخَرَّازَةِ خَرَزَاتٌ."] },
      { prompt: "Stol ustida bitta stepler va ikkita mix bor.", words: ["خَرَّازَة", "خَرْزَة"], answers: ["عَلَى الطَّاوِلَةِ خَرَّازَةٌ وَخَرْزَتَانِ."] },
      { prompt: "Menga yangi stepler va uning mixlarini olib kel (erkak).", words: ["خَرَّازَة", "خَرَزَات"], answers: ["أَحْضِرْ لِي خَرَّازَةً جَدِيدَةً وَخَرَزَاتِهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Tom to'pni egalladi.", words: ["اسْتَحْوَذَ", "كُرَة"], answers: ["اسْتَحْوَذَ تُومُ عَلَى الْكُرَةِ."] },
      { prompt: "Akam kompyuterni egallab oldi.", words: ["اسْتَحْوَذَ", "حَاسُوب"], answers: ["اسْتَحْوَذَ أَخِي عَلَى الْحَاسُوبِ."] },
      { prompt: "Mening ruchkamni egallab olma (erkak).", words: ["اسْتَحْوَذَ", "قَلَم"], answers: ["لَا تَسْتَحْوِذْ عَلَى قَلَمِي."] },
      { prompt: "Ular (erkaklar) doim to'pni egallab olishadi.", words: ["اسْتَحْوَذَ", "دَائِمًا"], answers: ["يَسْتَحْوِذُونَ عَلَى الْكُرَةِ دَائِمًا."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) darsni yozyapti.", words: ["قَامَ", "كِتَابَة"], answers: ["يَقُومُ بِكِتَابَةِ الدَّرْسِ."] },
      { prompt: "Tom ajoyib harakat qildi.", words: ["قَامَ", "حَرَكَة"], answers: ["قَامَ تُومُ بِحَرَكَةٍ مُدْهِشَةٍ."] },
      { prompt: "Men xonani tozalayman.", words: ["قَامَ", "تَنْظِيف"], answers: ["أَقُومُ بِتَنْظِيفِ الْغُرْفَةِ."] },
      { prompt: "Biz qog'ozlarni steplerlaymiz.", words: ["قَامَ", "خَرْز"], answers: ["نَقُومُ بِخَرْزِ الْأَوْرَاقِ."] },
      { prompt: "Bolalar g'alati harakatlar qilishyapti.", words: ["قَامَ", "حَرَكَة"], answers: ["يَقُومُ الْأَطْفَالُ بِحَرَكَاتٍ غَرِيبَةٍ."] },
      { prompt: "Ayollar stolni tozalashdi.", words: ["قَامَ", "تَنْظِيف"], answers: ["قَامَتِ النِّسَاءُ بِتَنْظِيفِ الطَّاوِلَةِ."] },
      { prompt: "Metall tish mixni itaradi.", words: ["قَامَ", "دَفْع"], answers: ["يَقُومُ السِّنُّ الْمَعْدَنِيُّ بِدَفْعِ الْخَرْزَةِ."] },
      { prompt: "Kim bu ajoyib harakatni qildi?", words: ["قَامَ", "مُدْهِش"], answers: ["مَنِ الَّذِي قَامَ بِهَذِهِ الْحَرَكَةِ الْمُدْهِشَةِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Yo'l ochiq.", words: ["طَرِيق", "مَكْشُوف"], answers: ["الطَّرِيقُ مَكْشُوفَةٌ."] },
      { prompt: "Darvozabon meni ko'rdi.", words: ["حَارِس", "رَأَى"], answers: ["رَآنِي الْحَارِسُ."] },
      { prompt: "To'pning oldi ochiq.", words: ["مَكْشُوف", "أَمَام"], answers: ["الطَّرِيقُ مَكْشُوفَةٌ أَمَامَ الْكُرَةِ."] },
      { prompt: "Darvozabon uning (erkak) oldida turibdi, u hech narsani ko'rmayapti.", words: ["حَارِس", "أَمَام"], answers: ["الْحَارِسُ يَقِفُ أَمَامَهُ، إِنَّهُ لَا يَرَى شَيْئًا."] }
    ]
  },
  {
    items: [
      { prompt: "Tayyormisizlar (erkaklar)?", words: ["مُسْتَعِدّ"], answers: ["هَلْ أَنْتُمْ مُسْتَعِدُّونَ؟"] },
      { prompt: "Tayyorlan (erkak)!", words: ["اسْتَعَدَّ"], answers: ["اسْتَعِدَّ!"] },
      { prompt: "Bola qo'rqib baqirdi.", words: ["صَرَخَ", "خَائِف"], answers: ["صَرَخَ الطِّفْلُ خَائِفًا."] },
      { prompt: "Men hali imtihonga tayyor emasman.", words: ["مُسْتَعِدّ", "امْتِحَان"], answers: ["لَسْتُ مُسْتَعِدًّا لِلِامْتِحَانِ بَعْدُ."] },
      { prompt: "Darvozabon qo'rqib: «Tayyor bo'ling!» deb baqirdi (erkaklar).", words: ["صَرَخَ", "اسْتَعَدَّ"], answers: ["صَرَخَ الْحَارِسُ خَائِفًا: اسْتَعِدُّوا!"] }
    ]
  },
  {
    items: [
      { prompt: "Gol!", words: ["هَدَف"], answers: ["هَدَفٌ!"] },
      { prompt: "Tom to'pni darvozaga tepdi.", words: ["سَدَّدَ", "كُرَة"], answers: ["سَدَّدَ تُومُ الْكُرَةَ."] },
      { prompt: "U (erkak) zarba beryapti, u gol uradi!", words: ["سَدَّدَ", "هَدَف"], answers: ["إِنَّهُ يُسَدِّدُ، سَيُسَجِّلُ هَدَفًا!"] },
      { prompt: "Ha, biz ikkita gol urdik.", words: ["أَجَلْ", "هَدَف"], answers: ["أَجَلْ، سَجَّلْنَا هَدَفَيْنِ."] }
    ]
  },
  {
    items: [
      { prompt: "To'xtang (erkaklar)!", words: ["تَوَقَّفَ"], answers: ["تَوَقَّفُوا!"] },
      { prompt: "To'p tepishni bas qil (erkak).", words: ["تَوَقَّفَ", "رَكْل"], answers: ["تَوَقَّفْ عَنْ رَكْلِ الْكُرَةِ."] },
      { prompt: "Yig'lashni bas qil (ayol).", words: ["تَوَقَّفَ", "بُكَاء"], answers: ["تَوَقَّفِي عَنِ الْبُكَاءِ."] },
      { prompt: "Men to'p tepishni to'xtatdim.", words: ["تَوَقَّفَ", "رَكْل"], answers: ["تَوَقَّفْتُ عَنْ رَكْلِ الْكُرَةِ."] },
      { prompt: "Nega o'ynashni to'xtatmayapsan (erkak)?", words: ["تَوَقَّفَ", "لَعِب"], answers: ["لِمَاذَا لَا تَتَوَقَّفُ عَنِ اللَّعِبِ؟"] },
      { prompt: "Onam uyda to'p tepishni to'xtatishimizni aytdi.", words: ["تَوَقَّفَ", "رَكْل"], answers: ["قَالَتْ أُمِّي: تَوَقَّفُوا عَنْ رَكْلِ الْكُرَةِ فِي الْبَيْتِ."] },
      { prompt: "Ular (erkaklar) baqirishni to'xtatishmadi.", words: ["تَوَقَّفَ", "صُرَاخ"], answers: ["لَمْ يَتَوَقَّفُوا عَنِ الصُّرَاخِ."] },
      { prompt: "Agar oynani sindirishni istamasang, to'p tepishni bas qil (erkak).", words: ["تَوَقَّفَ", "رَكْل"], answers: ["إِنْ كُنْتَ لَا تُرِيدُ كَسْرَ الزُّجَاجِ فَتَوَقَّفْ عَنْ رَكْلِ الْكُرَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Besh daqiqadan keyin kelaman.", words: ["بَعْدَ", "دَقِيقَة"], answers: ["سَآتِي بَعْدَ خَمْسِ دَقَائِقَ."] },
      { prompt: "Maktab bayrami yarim soatdan keyin.", words: ["حَفْل", "ثَلَاثِينَ"], answers: ["حَفْلُ الْمَدْرَسَةِ بَعْدَ ثَلَاثِينَ دَقِيقَةً."] },
      { prompt: "Tom, o'n daqiqadan keyin jo'naymiz.", words: ["انْطَلَقَ", "دَقِيقَة"], answers: ["يَا تُومُ، سَنَنْطَلِقُ بَعْدَ عَشْرِ دَقَائِقَ."] },
      { prompt: "Bayram bir soatdan keyin boshlanadi.", words: ["حَفْل", "بَعْدَ"], answers: ["يَبْدَأُ الْحَفْلُ بَعْدَ سَاعَةٍ."] },
      { prompt: "Biz o'ttiz daqiqadan keyin uyga qaytamiz.", words: ["ثَلَاثِينَ", "عَادَ"], answers: ["سَنَعُودُ إِلَى الْبَيْتِ بَعْدَ ثَلَاثِينَ دَقِيقَةً."] },
      { prompt: "Poyezd uch daqiqadan keyin jo'naydi.", words: ["انْطَلَقَ", "دَقِيقَة"], answers: ["سَيَنْطَلِقُ الْقِطَارُ بَعْدَ ثَلَاثِ دَقَائِقَ."] },
      { prompt: "Bayramdan keyin qayerga boramiz?", words: ["بَعْدَ", "حَفْل"], answers: ["إِلَى أَيْنَ سَنَذْهَبُ بَعْدَ الْحَفْلِ؟"] },
      { prompt: "Tezroq bo'l (ayol), besh daqiqadan keyin maktab bayramiga jo'naymiz.", words: ["انْطَلَقَ", "حَفْل"], answers: ["أَسْرِعِي، سَنَنْطَلِقُ إِلَى حَفْلِ الْمَدْرَسَةِ بَعْدَ خَمْسِ دَقَائِقَ."] }
    ]
  },
  {
    items: [
      { prompt: "Shimim yirtilgan.", words: ["سَرَاوِيل", "مُمَزَّق"], answers: ["سَرَاوِيلِي مُمَزَّقَةٌ."] },
      { prompt: "Bu sening shiming (erkak).", words: ["سَرَاوِيل"], answers: ["هَذِهِ سَرَاوِيلُكَ."] },
      { prompt: "Men buni yana ko'rishni istamayman.", words: ["أَرَادَ", "مَرَّةً أُخْرَى"], answers: ["لَا أُرِيدُ أَنْ أَرَى هَذَا مَرَّةً أُخْرَى."] },
      { prompt: "Kitob yirtilgan.", words: ["مُمَزَّق"], answers: ["الْكِتَابُ مُمَزَّقٌ."] },
      { prompt: "Xonangni iflos ko'rishni istamayman (erkak).", words: ["أَرَادَ", "رَأَى"], answers: ["لَا أُرِيدُ أَنْ أَرَى غُرْفَتَكَ وَسِخَةً."] },
      { prompt: "Nega shiming yana yirtilgan (ayol)?", words: ["سَرَاوِيل", "مُمَزَّق"], answers: ["لِمَاذَا سَرَاوِيلُكِ مُمَزَّقَةٌ مَرَّةً أُخْرَى؟"] },
      { prompt: "Men kitoblaringni yirtilgan holda ko'rishni istamayman (erkak).", words: ["رَأَى", "مُمَزَّق"], answers: ["لَا أُرِيدُ أَنْ أَرَى كُتُبَكَ مُمَزَّقَةً."] },
      { prompt: "Va men sening daftaringni yana iflos holda ko'rishni istamayman (erkak).", words: ["أَرَادَ", "مَرَّةً أُخْرَى"], answers: ["وَلَا أُرِيدُ أَنْ أَرَى دَفْتَرَكَ وَسِخًا مَرَّةً أُخْرَى."] }
    ]
  },
  {
    items: [
      { prompt: "Nima deysan (erkak)?", words: ["رَأْي"], answers: ["مَا رَأْيُكَ؟"] },
      { prompt: "Yana bir marta urinsak, nima deysan (ayol)?", words: ["رَأْي", "مَرَّةً أُخْرَى"], answers: ["مَا رَأْيُكِ؟ لِنُحَاوِلْ مَرَّةً أُخْرَى."] },
      { prompt: "Bu stepler haqida nima deysan (erkak)?", words: ["رَأْي", "خَرَّازَة"], answers: ["مَا رَأْيُكَ فِي هَذِهِ الْخَرَّازَةِ؟"] },
      { prompt: "Bu fikr haqida nima deysizlar (erkaklar)?", words: ["رَأْي", "فِكْرَة"], answers: ["مَا رَأْيُكُمْ فِي هَذِهِ الْفِكْرَةِ؟"] },
      { prompt: "Choy ichsak, nima deysan (erkak)?", words: ["رَأْي", "شَرِبَ"], answers: ["مَا رَأْيُكَ أَنْ نَشْرَبَ الشَّايَ؟"] },
      { prompt: "Bayramdan keyin futbol o'ynasak, nima deysizlar (erkaklar)?", words: ["رَأْي", "حَفْل"], answers: ["مَا رَأْيُكُمْ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ بَعْدَ الْحَفْلِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) hech narsa demadi.", words: ["قَالَ"], answers: ["لَمْ يَقُلْ شَيْئًا."] },
      { prompt: "Men hech narsani sezmadim.", words: ["لَحِظَ"], answers: ["لَمْ أَلْحَظْ شَيْئًا."] },
      { prompt: "To'pni dumalatish mumkin.", words: ["دَحْرَجَة"], answers: ["يُمْكِنُ دَحْرَجَةُ الْكُرَةِ."] },
      { prompt: "Sen shimingni tikib tugatmading (erkak).", words: ["أَنْهَى", "خِيَاطَة"], answers: ["لَمْ تُنْهِ خِيَاطَةَ سَرَاوِيلِكَ."] },
      { prompt: "Tomning onasi buni sezmadi.", words: ["وَالِدَة", "لَحِظَ"], answers: ["لَمْ تَلْحَظْ وَالِدَةُ تُومَ ذَلِكَ."] },
      { prompt: "U (ayol) bayram haqida hech narsa demadi.", words: ["قَالَ", "حَفْل"], answers: ["لَمْ تَقُلْ شَيْئًا عَنِ الْحَفْلِ."] },
      { prompt: "Nega yirtiqni sezmading (ayol)?", words: ["لَحِظَ", "تَمَزُّق"], answers: ["لِمَاذَا لَمْ تَلْحَظِي التَّمَزُّقَ؟"] },
      { prompt: "Ular (erkaklar) to'pni dumalatishmadi.", words: ["دَحْرَجَ"], answers: ["لَمْ يُدَحْرِجُوا الْكُرَةَ."] },
      { prompt: "Lekin onam to'pni dumalatish haqida hech narsa demadi.", words: ["قَالَ", "دَحْرَجَة"], answers: ["لَكِنَّ أُمِّي لَمْ تَقُلْ شَيْئًا عَنْ دَحْرَجَةِ الْكُرَةِ."] },
      { prompt: "Biz darsimizni hali tugatmadik.", words: ["أَنْهَى", "دَرْس"], answers: ["لَمْ نُنْهِ دَرْسَنَا بَعْدُ."] },
      { prompt: "O'qituvchi mening yirtilgan kitobimni sezmadi.", words: ["لَحِظَ", "مُمَزَّق"], answers: ["لَمْ يَلْحَظِ الْمُعَلِّمُ كِتَابِي الْمُمَزَّقَ."] },
      { prompt: "Otam to'p tepishimizni ko'rdi, lekin bu haqda hech narsa demadi.", words: ["رَكْل", "قَالَ"], answers: ["رَآنَا أَبِي نَرْكُلُ الْكُرَةَ لَكِنَّهُ لَمْ يَقُلْ شَيْئًا عَنْ ذَلِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Buni qila olasan (erkak).", words: ["يُمْكِنُكَ", "فِعْل"], answers: ["يُمْكِنُكَ فِعْلُهَا."] },
      { prompt: "Ketishing mumkin (ayol).", words: ["يُمْكِنُكِ", "ذَهَاب"], answers: ["يُمْكِنُكِ الذَّهَابُ."] },
      { prompt: "Bizga yordam bera olasizlar (erkaklar).", words: ["يُمْكِنُكُمْ", "مُسَاعَدَة"], answers: ["يُمْكِنُكُمْ مُسَاعَدَتُنَا."] },
      { prompt: "Aytish mumkinki, u (erkak) juda aqlli.", words: ["يُمْكِنُكَ", "قَوْل"], answers: ["يُمْكِنُكَ الْقَوْلُ إِنَّهُ ذَكِيٌّ جِدًّا."] },
      { prompt: "Endi aytamiz: ish tugadi.", words: ["الْآنَ", "قَالَ"], answers: ["الْآنَ نَقُولُ: انْتَهَى الْعَمَلُ."] },
      { prompt: "Aytish mumkinki, biz uni yangidan yasayapmiz.", words: ["يُمْكِنُكَ", "صَنَعَ"], answers: ["يُمْكِنُكَ الْقَوْلُ إِنَّنَا نَصْنَعُهُ مِنْ جَدِيدٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bayram uchun shimim.", words: ["الْخَاصُّ", "حَفْل"], answers: ["هَذَا سَرْوَالِي الْخَاصُّ بِالْحَفْلِ."] },
      { prompt: "Bu mening maktab uchun sumkam.", words: ["الْخَاصَّة", "حَقِيبَة"], answers: ["هَذِهِ حَقِيبَتِي الْخَاصَّةُ بِالْمَدْرَسَةِ."] },
      { prompt: "Sport uchun kiyiming qayerda (ayol)?", words: ["الْخَاصَّة", "رِيَاضَة"], answers: ["أَيْنَ مَلَابِسُكِ الْخَاصَّةُ بِالرِّيَاضَةِ؟"] },
      { prompt: "Matematika uchun daftarimni topmadim.", words: ["الْخَاصّ", "رِيَاضِيَّات"], answers: ["لَمْ أَجِدْ دَفْتَرِيَ الْخَاصَّ بِالرِّيَاضِيَّاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening vaqtim yo'q.", words: ["لَدَى", "وَقْت"], answers: ["لَيْسَ لَدَيَّ وَقْتٌ."] },
      { prompt: "Onam shimni tikyapti.", words: ["خَاطَ"], answers: ["تَخِيطُ أُمِّي السَّرَاوِيلَ."] },
      { prompt: "Uning (erkak) o'ynashga vaqti yo'q.", words: ["لَدَى", "وَقْت"], answers: ["لَيْسَ لَدَيْهِ الْوَقْتُ لِيَلْعَبَ."] },
      { prompt: "Shimimni tikib bera olasanmi (ayol)?", words: ["خَاطَ"], answers: ["هَلْ يُمْكِنُكِ أَنْ تَخِيطِي سَرَاوِيلِي؟"] },
      { prompt: "Bizning kutishga vaqtimiz yo'q.", words: ["لَدَى", "انْتَظَرَ"], answers: ["لَيْسَ لَدَيْنَا الْوَقْتُ لِنَنْتَظِرَ."] },
      { prompt: "Onangning uni tikishga vaqti yo'q (erkak).", words: ["لَدَى", "خَاطَ"], answers: ["لَيْسَ لَدَى أُمِّكَ الْوَقْتُ لِتَخِيطَهُ."] },
      { prompt: "Otamning to'pni ta'mirlashga vaqti yo'q.", words: ["لَدَى", "إِصْلَاح"], answers: ["لَيْسَ لَدَى أَبِي الْوَقْتُ لِإِصْلَاحِ الْكُرَةِ."] },
      { prompt: "Men tikishni bilmayman, onamning esa bunga vaqti yo'q.", words: ["خَاطَ", "وَقْت"], answers: ["لَا أَعْرِفُ كَيْفَ أَخِيطُ، وَلَيْسَ لَدَى أُمِّي الْوَقْتُ لِذَلِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men qo'rqyapman.", words: ["خَائِف"], answers: ["أَنَا خَائِفٌ."] },
      { prompt: "Men unga (ayol) aytishga qo'rqyapman.", words: ["خَائِف", "أَخْبَرَ"], answers: ["أَنَا خَائِفٌ أَنْ أُخْبِرَهَا."] },
      { prompt: "U (ayol) kechikishdan qo'rqyapti.", words: ["خَائِف", "تَأَخَّرَ"], answers: ["هِيَ خَائِفَةٌ أَنْ تَتَأَخَّرَ."] },
      { prompt: "U (ayol) mendan yordam so'radi.", words: ["طَلَبَ", "مُسَاعَدَة"], answers: ["طَلَبَتْ إِلَيَّ أَنْ أُسَاعِدَهَا."] },
      { prompt: "Men otamga bu haqda aytdim.", words: ["أَخْبَرَ"], answers: ["أَخْبَرْتُ أَبِي بِهَذَا."] },
      { prompt: "Onam mendan xonamni tozalashimni so'radi.", words: ["طَلَبَ", "نَظَّفَ"], answers: ["طَلَبَتْ إِلَيَّ أُمِّي أَنْ أُنَظِّفَ غُرْفَتِي."] },
      { prompt: "O'qituvchiga uy vazifasini qilmaganimni aytishga qo'rqyapman.", words: ["خَائِف", "أَخْبَرَ"], answers: ["أَنَا خَائِفٌ أَنْ أُخْبِرَ الْمُعَلِّمَ أَنِّي لَمْ أُنْجِزِ الْوَاجِبَ."] },
      { prompt: "Men oynani sindirganimni otamga aytishga qo'rqyapman, chunki u mendan uyda o'ynamaslikni so'ragan edi.", words: ["طَلَبَ", "خَائِف"], answers: ["أَنَا خَائِفٌ أَنْ أُخْبِرَ أَبِي أَنِّي كَسَرْتُ الزُّجَاجَ، طَلَبَ إِلَيَّ أَلَّا أَلْعَبَ فِي الْبَيْتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Yordam bera olamiz.", words: ["اسْتَطَاعَ", "سَاعَدَ"], answers: ["نَسْتَطِيعُ أَنْ نُسَاعِدَ."] },
      { prompt: "Shimda yirtiq bor.", words: ["تَمَزُّق"], answers: ["فِي السَّرَاوِيلِ تَمَزُّقٌ."] },
      { prompt: "Sen u (erkak) keladi deb o'ylaysanmi (erkakka)?", words: ["ظَنَّ"], answers: ["أَتَظُنُّ أَنَّهُ سَيَأْتِي؟"] },
      { prompt: "Yirtiqni tika olasanmi (ayol)?", words: ["اسْتَطَاعَ", "تَمَزُّق"], answers: ["هَلْ تَسْتَطِيعِينَ أَنْ تَخِيطِي التَّمَزُّقَ؟"] },
      { prompt: "Bayramga ulguramiz deb o'ylaysanmi (ayol)?", words: ["ظَنَّ", "اسْتَطَاعَ"], answers: ["أَتَظُنِّينَ أَنَّنَا نَسْتَطِيعُ أَنْ نَلْحَقَ بِالْحَفْلِ؟"] },
      { prompt: "Kitobdagi yirtiqni yelim bilan yopishtira olamiz.", words: ["اسْتَطَاعَ", "تَمَزُّق"], answers: ["نَسْتَطِيعُ أَنْ نُلْصِقَ تَمَزُّقَ الْكِتَابِ بِالصَّمْغِ."] },
      { prompt: "Nima deb o'ylaysan (erkak), yirtilgan sumkani igna bilan tika olamizmi?", words: ["ظَنَّ", "خَاطَ"], answers: ["أَتَظُنُّ أَنَّنَا نَسْتَطِيعُ أَنْ نَخِيطَ الْحَقِيبَةَ الْمُمَزَّقَةَ بِالْإِبْرَةِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu zo'r fikr.", words: ["فِكْرَة", "رَائِع"], answers: ["هَذِهِ فِكْرَةٌ رَائِعَةٌ."] },
      { prompt: "Sening fikring aqlli (erkak).", words: ["فِكْرَة", "ذَكِيّ"], answers: ["فِكْرَتُكَ ذَكِيَّةٌ."] },
      { prompt: "Bu ajoyib emasmi?", words: ["أَلَيْسَ", "رَائِع"], answers: ["أَلَيْسَ هَذَا رَائِعًا؟"] },
      { prompt: "Bu aqlli fikr emasmi?", words: ["أَلَيْسَتْ", "ذَكِيّ"], answers: ["أَلَيْسَتْ فِكْرَةً ذَكِيَّةً؟"] },
      { prompt: "Sumkadan foydalanish aqlli fikr edi.", words: ["فِكْرَة", "اسْتِعْمَال"], answers: ["كَانَتْ فِكْرَةُ اسْتِعْمَالِ الْحَقِيبَةِ ذَكِيَّةً."] },
      { prompt: "Qog'ozdan to'p yasash zo'r fikr emasmidi?", words: ["أَلَمْ", "فِكْرَة"], answers: ["أَلَمْ تَكُنْ فِكْرَةُ صُنْعِ كُرَةٍ مِنَ الْوَرَقِ رَائِعَةً؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men sinab ko'raman.", words: ["جَرَّبَ"], answers: ["سَأُجَرِّبُهَا."] },
      { prompt: "Bayramga qanday borasan (erkak)?", words: ["ذَهَبَ", "حَفْل"], answers: ["كَيْفَ سَتَذْهَبُ إِلَى الْحَفْلِ؟"] },
      { prompt: "Buni sinab ko'rasanmi (ayol)?", words: ["جَرَّبَ"], answers: ["هَلْ سَتُجَرِّبِينَ هَذَا؟"] },
      { prompt: "U (ayol) sezadi.", words: ["فَعَلَ"], answers: ["سَتَفْعَلُ."] },
      { prompt: "Endi qanday o'ynaymiz?", words: ["لَعِبَ", "الْآنَ"], answers: ["كَيْفَ سَنَلْعَبُ الْآنَ؟"] },
      { prompt: "Ular (erkaklar) yangi steplerni ertaga sinab ko'rishadi.", words: ["جَرَّبَ", "خَرَّازَة"], answers: ["سَيُجَرِّبُونَ الْخَرَّازَةَ الْجَدِيدَةَ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Boshlaylik.", words: ["بَدَأَ"], answers: ["لِنَبْدَأْ."] },
      { prompt: "Hech narsa emas.", words: ["شَيْء"], answers: ["لَا شَيْءَ."] },
      { prompt: "Nima bo'ldi (nima gap), nega to'xtadingiz (erkaklar)?", words: ["مَا الْأَمْرُ", "تَوَقَّفَ"], answers: ["مَا الْأَمْرُ؟ لِمَاذَا تَوَقَّفْتُمْ؟"] },
      { prompt: "Hech narsa emas, shunchaki burnim.", words: ["أَنْف"], answers: ["لَا شَيْءَ، إِنَّهُ أَنْفِي."] },
      { prompt: "Hammasi tayyor bo'lsa, darsni boshlaylik.", words: ["بَدَأَ", "جَاهِز"], answers: ["إِنْ كَانَ كُلُّ شَيْءٍ جَاهِزًا فَلْنَبْدَأِ الدَّرْسَ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen haqsan (erkak).", words: ["مُحِقّ"], answers: ["أَنْتَ مُحِقٌّ."] },
      { prompt: "Shunday qilaymi?", words: ["هَكَذَا", "فَعَلَ"], answers: ["هَلْ أَفْعَلُ هَكَذَا؟"] },
      { prompt: "Bu usul ishlayapti.", words: ["طَرِيقَة", "نَجَحَ"], answers: ["هَذِهِ الطَّرِيقَةُ تَنْجَحُ."] },
      { prompt: "Sen haq eding (ayol), shunday qilsak ishlaydi.", words: ["مُحِقّ", "نَجَحَ"], answers: ["كُنْتِ مُحِقَّةً، إِذَا فَعَلْنَا هَكَذَا يَنْجَحُ الْأَمْرُ."] }
    ]
  },
  {
    items: [
      { prompt: "Telefon ajoyib ixtiro.", words: ["اخْتِرَاع", "مُذْهِل"], answers: ["الْهَاتِفُ اخْتِرَاعٌ مُذْهِلٌ."] },
      { prompt: "Bu yangi ixtiro emas.", words: ["لَيْسَ", "اخْتِرَاع"], answers: ["هَذَا لَيْسَ بِالِاخْتِرَاعِ الْجَدِيدِ."] },
      { prompt: "Stepler ajoyib ixtiro emasmi?", words: ["اخْتِرَاع", "مُذْهِل"], answers: ["أَلَيْسَتِ الْخَرَّازَةُ اخْتِرَاعًا مُذْهِلًا؟"] },
      { prompt: "Men unchalik kuchli emasman.", words: ["لَيْسَ", "قَوِيّ"], answers: ["لَسْتُ بِالْقَوِيِّ جِدًّا."] },
      { prompt: "Kompyuter yangi ixtiro emas, lekin u ajoyib.", words: ["اخْتِرَاع", "مُذْهِل"], answers: ["الْحَاسُوبُ لَيْسَ بِالِاخْتِرَاعِ الْجَدِيدِ لَكِنَّهُ مُذْهِلٌ."] },
      { prompt: "Bu ish oson emas.", words: ["لَيْسَ", "سَهْل"], answers: ["هَذَا الْعَمَلُ لَيْسَ بِالسَّهْلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga o'rgating (erkak).", words: ["عَلَّمَ"], answers: ["عَلِّمْنِي."] },
      { prompt: "Meni kuzating (ayol), men sizga aytaman.", words: ["تَابَعَ", "أَخْبَرَ"], answers: ["تَابِعِينِي وَسَأُخْبِرُكِ."] },
      { prompt: "Qaranglar (ikkalangiz).", words: ["نَظَرَ"], answers: ["انْظُرَا."] },
      { prompt: "Menga bu qurilma qanday ishlashini o'rgatasizmi (erkak)?", words: ["عَلَّمَ", "عَمِلَ"], answers: ["هَلْ تُعَلِّمُنِي كَيْفَ يَعْمَلُ هَذَا الْجِهَازُ؟"] },
      { prompt: "Menga tikishni o'rgatasizlarmi (ikkalangiz)?", words: ["عَلَّمَ", "خِيَاطَة"], answers: ["هَلْ تُعَلِّمَانِنِي الْخِيَاطَةَ؟"] },
      { prompt: "Ikkalangiz steplerning qanday ishlashini kuzatinglar.", words: ["تَابَعَ", "خَرَّازَة"], answers: ["تَابِعَا كَيْفَ تَعْمَلُ الْخَرَّازَةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Sahifalar bir-biriga yopishib qolgan.", words: ["مُلْتَصِق", "بَعْضُهَا بِبَعْضٍ"], answers: ["الصَّفَحَاتُ مُلْتَصِقَةٌ بَعْضُهَا بِبَعْضٍ."] },
      { prompt: "Qog'oz stolga yopishib qolgan.", words: ["مُلْتَصِق", "وَرَقَة"], answers: ["الْوَرَقَةُ مُلْتَصِقَةٌ بِالطَّاوِلَةِ."] },
      { prompt: "U (erkak) eshikni sekin yopdi (yopish so'zining o'zidan yasalgan masdar bilan).", words: ["أَغْلَقَ", "خَفِيف"], answers: ["أَغْلَقَ الْبَابَ إِغْلَاقًا خَفِيفًا."] },
      { prompt: "Stepler mixlari bir-biriga yopishgan bo'ladi.", words: ["خَرَزَات", "مُلْتَصِق"], answers: ["تَكُونُ الْخَرَزَاتُ مُلْتَصِقَةً بَعْضُهَا بِبَعْضٍ."] },
      { prompt: "Men uni qattiq urmadim, yengil urdim (masdar bilan).", words: ["ضَرَبَ", "خَفِيف"], answers: ["ضَرَبْتُهُ ضَرْبًا خَفِيفًا."] },
      { prompt: "Do'stlar bir-biriga yordam berishadi.", words: ["سَاعَدَ", "بَعْضُهُمْ"], answers: ["يُسَاعِدُ الْأَصْدِقَاءُ بَعْضُهُمْ بَعْضًا."] },
      { prompt: "Bu ikki qog'oz bir-biriga yengil yopishgan.", words: ["الْتَصَقَ", "خَفِيف"], answers: ["الْتَصَقَتِ الْوَرَقَتَانِ إِحْدَاهُمَا بِالْأُخْرَى الْتِصَاقًا خَفِيفًا."] },
      { prompt: "Qutidagi mixlar bir-biriga shunchalik yengil yopishganki, ularni ajratish oson.", words: ["مُلْتَصِق", "بَعْضُهَا بِبَعْضٍ"], answers: ["الْخَرَزَاتُ فِي الْعُلْبَةِ مُلْتَصِقَةٌ بَعْضُهَا بِبَعْضٍ الْتِصَاقًا خَفِيفًا، فَيَسْهُلُ فَصْلُهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men choy o'rniga suv ichaman.", words: ["بَدَلًا مِنْ"], answers: ["أَشْرَبُ الْمَاءَ بَدَلًا مِنَ الشَّايِ."] },
      { prompt: "Har safar bir xil xato qilasan (erkak).", words: ["فِي كُلِّ مَرَّةٍ", "خَطَأ"], answers: ["تَرْتَكِبُ الْخَطَأَ نَفْسَهُ فِي كُلِّ مَرَّةٍ."] },
      { prompt: "Stolda bir to'plam kalit bor.", words: ["مَجْمُوعَة"], answers: ["عَلَى الطَّاوِلَةِ مَجْمُوعَةٌ مِنَ الْمَفَاتِيحِ."] },
      { prompt: "Qalam o'rniga barmog'ingdan foydalan (erkak).", words: ["اسْتِعْمَال", "بَدَلَ"], answers: ["قُمْ بِاسْتِعْمَالِ إِصْبَعِكَ بَدَلَ الْقَلَمِ."] },
      { prompt: "Bittadan emas, bir nechta qog'oz olsa bo'ladi.", words: ["يُمْكِنُ", "مَجْمُوعَة"], answers: ["يُمْكِنُ أَخْذُ مَجْمُوعَةٍ مِنَ الْأَوْرَاقِ بَدَلًا مِنْ وَاحِدَةٍ."] },
      { prompt: "Shu tariqa har safar bitta o'rniga bir nechta kitob olib yurish mumkin.", words: ["بِهَذَا", "بَدَلًا مِنْ"], answers: ["وَبِهَذَا يُمْكِنُ حَمْلُ مَجْمُوعَةٍ مِنَ الْكُتُبِ بَدَلًا مِنْ وَاحِدٍ فِي كُلِّ مَرَّةٍ."] },
      { prompt: "Aytish mumkinki, biz xat yozyapmiz, lekin qalam o'rniga kompyuterdan foydalanib.", words: ["اسْتِعْمَال", "بَدَلَ"], answers: ["يُمْكِنُكَ الْقَوْلُ إِنَّنَا نَكْتُبُ رِسَالَةً لَكِنْ بِاسْتِعْمَالِ الْحَاسُوبِ بَدَلَ الْقَلَمِ."] },
      { prompt: "Shuning uchun har safar bitta mix qo'yish o'rniga, butun bir to'plamni ketma-ket ishlatish mumkin.", words: ["اسْتِعْمَال", "فِي كُلِّ مَرَّةٍ"], answers: ["وَبِهَذَا يُمْكِنُ اسْتِعْمَالُ مَجْمُوعَةٍ كَامِلَةٍ مِنَ الْخَرَزَاتِ بِالتَّتَابُعِ بَدَلًا مِنْ وَضْعِ وَاحِدَةٍ فِي كُلِّ مَرَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Eshikni it (erkak).", words: ["دَفَعَ"], answers: ["ادْفَعِ الْبَابَ."] },
      { prompt: "Tugmani bosing (erkaklar).", words: ["ضَغَطَ", "زِرّ"], answers: ["اضْغَطُوا الزِّرَّ."] },
      { prompt: "Bu tutqich juda qattiq.", words: ["ذِرَاع"], answers: ["هَذِهِ الذِّرَاعُ قَاسِيَةٌ جِدًّا."] },
      { prompt: "Prujina mixlarni oldinga itaradi.", words: ["نَابِض", "مُقَدِّمَة"], answers: ["يَدْفَعُ النَّابِضُ الْخَرَزَاتِ إِلَى الْمُقَدِّمَةِ."] },
      { prompt: "U (erkak) avtobusning old qismiga o'tirdi.", words: ["مُقَدِّمَة"], answers: ["جَلَسَ فِي مُقَدِّمَةِ الْحَافِلَةِ."] },
      { prompt: "Stepler oson ishlaydi, chunki prujina mixlarni itarib turadi.", words: ["إِذْ", "نَابِض"], answers: ["تَعْمَلُ الْخَرَّازَةُ بِسُهُولَةٍ، إِذْ يَدْفَعُ النَّابِضُ الْخَرَزَاتِ."] },
      { prompt: "Tutqichni bosganingda prujina qisiladi (erkakka).", words: ["ضَغَطَ", "ذِرَاع"], answers: ["عِنْدَمَا تَضْغَطُ الذِّرَاعَ يَنْضَغِطُ النَّابِضُ."] },
      { prompt: "Chunki siz eshikni itarganingizda, prujina uni orqaga qaytaradi (erkaklar).", words: ["إِذْ", "دَفَعَ"], answers: ["إِذْ يُعِيدُ النَّابِضُ الْبَابَ إِلَى الْخَلْفِ عِنْدَمَا تَدْفَعُونَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Metall tish o'tkir.", words: ["سِنّ", "مَعْدَنِيّ"], answers: ["السِّنُّ الْمَعْدَنِيُّ حَادٌّ."] },
      { prompt: "Devorda kichik teshik bor.", words: ["ثُقْب"], answers: ["فِي الْجِدَارِ ثُقْبٌ صَغِيرٌ."] },
      { prompt: "Mix qog'ozni teshdi.", words: ["ثَقَبَ", "وَرَقَة"], answers: ["ثَقَبَتِ الْخَرْزَةُ الْوَرَقَةَ."] },
      { prompt: "U (erkak) yog'ochni teshdi.", words: ["قَامَ", "ثَقْب"], answers: ["قَامَ بِثَقْبِ الْخَشَبِ."] },
      { prompt: "Men deraza orqali qaradim.", words: ["خِلَالَ", "نَافِذَة"], answers: ["نَظَرْتُ مِنْ خِلَالِ النَّافِذَةِ."] },
      { prompt: "Ip kichik teshik orqali o'tadi.", words: ["خِلَالَ", "ثُقْب"], answers: ["يَمُرُّ الْخَيْطُ خِلَالَ ثُقْبٍ صَغِيرٍ."] },
      { prompt: "Metall tish mixni teshik orqali itaradi va mix qog'ozni teshadi.", words: ["دَفَعَ", "ثَقَبَ"], answers: ["يَدْفَعُ السِّنُّ الْمَعْدَنِيُّ الْخَرْزَةَ خِلَالَ الثُّقْبِ فَتَثْقُبُ الْوَرَقَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Kitob uyning orqasida.", words: ["خَلْفَ", "كِتَاب"], answers: ["الْكِتَابُ خَلْفَ الْبَيْتِ."] },
      { prompt: "Metall plastina stol ustida.", words: ["صَفِيحَة"], answers: ["الصَّفِيحَةُ الْمَعْدَنِيَّةُ عَلَى الطَّاوِلَةِ."] },
      { prompt: "Qoshiq bukildi.", words: ["انْثَنَى"], answers: ["انْثَنَتِ الْمِلْعَقَةُ."] },
      { prompt: "Sumka og'irlikdan ezildi.", words: ["انْضَغَطَ", "حَقِيبَة"], answers: ["انْضَغَطَتِ الْحَقِيبَةُ مِنَ الثِّقَلِ."] },
      { prompt: "Mixning uchlari bukiladi.", words: ["انْثَنَى", "نِهَايَات"], answers: ["تَنْثَنِي نِهَايَاتُ الْخَرْزَةِ."] },
      { prompt: "Qog'oz orqasida nima bor?", words: ["خَلْفَ"], answers: ["مَاذَا يُوجَدُ خَلْفَ الْوَرَقَةِ؟"] },
      { prompt: "Mixning uchlari metall plastinaga bosiladi.", words: ["انْضَغَطَ", "صَفِيحَة"], answers: ["تَنْضَغِطُ نِهَايَاتُ الْخَرْزَةِ عَلَى صَفِيحَةٍ مَعْدَنِيَّةٍ."] },
      { prompt: "Shundan keyin mix qog'ozning orqasida bukilib qoladi.", words: ["انْثَنَى", "خَلْفَ"], answers: ["وَبَعْدَهَا تَنْثَنِي الْخَرْزَةُ خَلْفَ الْوَرَقَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Dars tugatildi.", words: ["تَمَّ", "إِنْهَاء"], answers: ["تَمَّ إِنْهَاءُ الدَّرْسِ."] },
      { prompt: "Qog'ozlar shu tariqa steplerlanadi.", words: ["يَتِمُّ", "خَرْز"], answers: ["وَبِهَذَا يَتِمُّ خَرْزُ الْأَوْرَاقِ."] },
      { prompt: "Mashina shu yerda ta'mirlanadi.", words: ["يَتِمُّ", "إِصْلَاح"], answers: ["يَتِمُّ إِصْلَاحُ السَّيَّارَةِ هُنَا."] },
      { prompt: "Kiyimlar qanday tikiladi?", words: ["يَتِمُّ", "خِيَاطَة"], answers: ["كَيْفَ تَتِمُّ خِيَاطَةُ الْمَلَابِسِ؟"] },
      { prompt: "Daftarlarni steplerlash besh daqiqada bajariladi.", words: ["يَتِمُّ", "خَرْز"], answers: ["يَتِمُّ خَرْزُ الدَّفَاتِرِ فِي خَمْسِ دَقَائِقَ."] },
      { prompt: "Qog'ozlar tayyorlanganidan keyin ularni steplerlash boshlanadi.", words: ["خَرْز", "جَاهِز"], answers: ["بَعْدَ أَنْ تُصْبِحَ الْأَوْرَاقُ جَاهِزَةً يَبْدَأُ خَرْزُهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Mana o'zi (kalit haqida).", words: ["هَا هُوَ ذَا"], answers: ["هَا هُوَ ذَا."] },
      { prompt: "Mana, sumkang tayyor (erkak).", words: ["هَا هِيَ", "جَاهِز"], answers: ["هَا هِيَ حَقِيبَتُكَ جَاهِزَةٌ."] },
      { prompt: "Hoy, steplerni topdim, mana o'zi.", words: ["وَجَدَ", "هَا هِيَ ذِي"], answers: ["هَيْ، وَجَدْتُ الْخَرَّازَةَ، هَا هِيَ ذِي."] },
      { prompt: "Mana, tugatdim.", words: ["انْتَهَى"], answers: ["هَا قَدِ انْتَهَيْتُ."] },
      { prompt: "Mana, daftarlaringiz tayyor (erkaklar).", words: ["هَا هِيَ", "دَفْتَر"], answers: ["هَا هِيَ دَفَاتِرُكُمْ جَاهِزَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Suv tugadi (idishda qolmadi).", words: ["فَرَغَ", "مَاء"], answers: ["فَرَغَ الْإِنَاءُ مِنَ الْمَاءِ."] },
      { prompt: "Nima bo'ldi?", words: ["حَدَثَ"], answers: ["مَاذَا حَدَثَ؟"] },
      { prompt: "Balki u (erkak) uxlab qolgandir.", words: ["رُبَّمَا", "نَامَ"], answers: ["رُبَّمَا نَامَ."] },
      { prompt: "Balki steplerda mix tugagandir.", words: ["رُبَّمَا", "فَرَغَ"], answers: ["رُبَّمَا فَرَغَتِ الْخَرَّازَةُ مِنَ الْخَرَزَاتِ."] },
      { prompt: "Nima bo'ldi, qutida shirinlik qolmadimi?", words: ["حَدَثَ", "فَرَغَ"], answers: ["مَاذَا حَدَثَ؟ هَلْ فَرَغَتِ الْعُلْبَةُ مِنَ الْحَلْوَى؟"] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) hali ham shu yerda.", words: ["لَا يَزَالُ"], answers: ["لَا يَزَالُ هُنَا."] },
      { prompt: "Qizlardan biri kasal.", words: ["إِحْدَى", "فَتَاة"], answers: ["إِحْدَى الْفَتَيَاتِ مَرِيضَةٌ."] },
      { prompt: "Qutida hali ko'p narsa bor.", words: ["لَا يَزَالُ", "كَثِير"], answers: ["لَا يَزَالُ فِي الْعُلْبَةِ كَثِيرٌ."] },
      { prompt: "Kalit eshikda tiqilib qolgan.", words: ["عَالِق", "مِفْتَاح"], answers: ["الْمِفْتَاحُ عَالِقٌ فِي الْبَابِ."] },
      { prompt: "Teshik juda kichkina.", words: ["فُتْحَة"], answers: ["الْفُتْحَةُ صَغِيرَةٌ جِدًّا."] },
      { prompt: "To'p hali ham daraxtda tiqilib turibdi.", words: ["لَا يَزَالُ", "عَالِق"], answers: ["لَا تَزَالُ الْكُرَةُ عَالِقَةً فِي الشَّجَرَةِ."] },
      { prompt: "Mixlardan biri teshikda tiqilib qolgan.", words: ["إِحْدَى", "فُتْحَة"], answers: ["إِحْدَى الْخَرَزَاتِ عَالِقَةٌ فِي الْفُتْحَةِ."] },
      { prompt: "Steplerda hali mix ko'p, lekin ulardan bittasi tiqilib qolgan.", words: ["إِحْدَى", "عَالِق"], answers: ["لَا يَزَالُ فِي الْخَرَّازَةِ كَثِيرٌ مِنَ الْخَرَزَاتِ، لَكِنَّ إِحْدَاهَا عَالِقَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Daftaringni chiqar (erkak).", words: ["أَخْرَجَ", "دَفْتَر"], answers: ["أَخْرِجْ دَفْتَرَكَ."] },
      { prompt: "Men kalitimni qidiryapman.", words: ["بَحَثَ", "مِفْتَاح"], answers: ["أَبْحَثُ عَنْ مِفْتَاحِي."] },
      { prompt: "Tiqilgan mixni chiqardingmi (ayol)?", words: ["أَخْرَجَ", "عَالِق"], answers: ["هَلْ أَخْرَجْتِ الْخَرْزَةَ الْعَالِقَةَ؟"] },
      { prompt: "Sumkadan telefonimni topib ber (erkak).", words: ["بَحَثَ", "هَاتِف"], answers: ["ابْحَثْ عَنْ هَاتِفِي فِي الْحَقِيبَةِ."] },
      { prompt: "Bu kalit bizga eshikni ochish imkonini beradi.", words: ["مَكَّنَ", "فَتَحَ"], answers: ["هَذَا الْمِفْتَاحُ يُمَكِّنُنَا مِنْ فَتْحِ الْبَابِ."] },
      { prompt: "Kompyuter menga tez ishlash imkonini berdi.", words: ["مَكَّنَ", "عَمَل"], answers: ["مَكَّنَنِي الْحَاسُوبُ مِنَ الْعَمَلِ بِسُرْعَةٍ."] },
      { prompt: "Men uni chiqara olmadim.", words: ["أَخْرَجَ", "اسْتَطَاعَ"], answers: ["لَمْ أَسْتَطِعْ إِخْرَاجَهَا."] },
      { prompt: "Onam, qidirdim, lekin uni chiqarolmadim.", words: ["بَحَثَ", "إِخْرَاج"], answers: ["يَا أُمِّي، بَحَثْتُ لَكِنِّي لَمْ أَسْتَطِعْ إِخْرَاجَهَا."] },
      { prompt: "Bizga kitobni tortib olish imkonini beradigan uzun tayoq qidir (ayol).", words: ["بَحَثَ", "مَكَّنَ"], answers: ["ابْحَثِي عَنْ عَصًا طَوِيلَةٍ تُمَكِّنُنَا مِنْ إِخْرَاجِ الْكِتَابِ."] },
      { prompt: "Tom, eshikdagi singan kalitni chiqarishga imkon beradigan biror narsa qidirib ko'r.", words: ["بَحَثَ", "مَكَّنَ"], answers: ["يَا تُومُ، ابْحَثْ عَنْ شَيْءٍ يُمَكِّنُنَا مِنْ إِخْرَاجِ الْمِفْتَاحِ الْمَكْسُورِ مِنَ الْبَابِ."] }
    ]
  },
  {
    items: [
      { prompt: "Nega yordam so'ramaymiz?", words: ["طَلَبَ", "مُسَاعَدَة"], answers: ["لِمَاذَا لَا نَطْلُبُ الْمُسَاعَدَةَ؟"] },
      { prompt: "Uning (erkak) asboblar qutisi bor.", words: ["لَدَيْهِ", "حَقِيبَةُ أَدَوَاتٍ"], answers: ["لَدَيْهِ حَقِيبَةُ أَدَوَاتٍ."] },
      { prompt: "Biz uni tuzata olamiz.", words: ["إِصْلَاح"], answers: ["نَسْتَطِيعُ إِصْلَاحَهَا."] },
      { prompt: "Otam kuchli, u yordam beradi.", words: ["قَوِيّ", "سَاعَدَ"], answers: ["أَبِي قَوِيٌّ، سَيُسَاعِدُ."] },
      { prompt: "Nega Papusdan yordam so'ramaymiz (ya'ni undan so'raylik)?", words: ["طَلَبَ", "مُسَاعَدَة"], answers: ["لِمَاذَا لَا نَطْلُبُ مُسَاعَدَةَ بَابُوس؟"] },
      { prompt: "Asboblar sumkasi qayerda (erkak, seniki)?", words: ["حَقِيبَةُ أَدَوَاتٍ"], answers: ["أَيْنَ حَقِيبَةُ أَدَوَاتِكَ؟"] },
      { prompt: "Nega telefonni o'zimiz tuzatmaymiz?", words: ["أَصْلَحَ", "بِأَنْفُسِنَا"], answers: ["لِمَاذَا لَا نُصْلِحُ الْهَاتِفَ بِأَنْفُسِنَا؟"] },
      { prompt: "U yordam bera oladi, axir u usta va uning asboblari ko'p.", words: ["لَدَيْهِ", "أَدَوَات"], answers: ["يَسْتَطِيعُ أَنْ يُسَاعِدَ، فَهُوَ مَاهِرٌ وَلَدَيْهِ أَدَوَاتٌ كَثِيرَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) podshoh edi.", words: ["مَلِك"], answers: ["كَانَ مَلِكًا."] },
      { prompt: "Aytishlaricha, bu uy juda eski.", words: ["يُقَالُ"], answers: ["يُقَالُ إِنَّ هَذَا الْبَيْتَ قَدِيمٌ جِدًّا."] },
      { prompt: "Bugun oyning o'n beshinchisi.", words: ["الْخَامِسَ عَشَرَ"], answers: ["الْيَوْمَ الْخَامِسَ عَشَرَ مِنَ الشَّهْرِ."] },
      { prompt: "Aytishlaricha, qirol katta saroyda yashagan.", words: ["يُقَالُ", "مَلِك"], answers: ["يُقَالُ إِنَّ الْمَلِكَ كَانَ يَعِيشُ فِي قَصْرٍ كَبِيرٍ."] },
      { prompt: "Aytishlaricha, Fransiya qiroli Lyudovik XV mehmonlarni yaxshi ko'rgan.", words: ["يُقَالُ", "الْخَامِسَ عَشَرَ"], answers: ["يُقَالُ إِنَّ الْمَلِكَ لُوِيسَ الْخَامِسَ عَشَرَ مَلِكَ فَرَنْسَا كَانَ يُحِبُّ الضُّيُوفَ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening ukam bor edi.", words: ["لَدَيْهِ"], answers: ["كَانَ لَدَيَّ أَخٌ صَغِيرٌ."] },
      { prompt: "Bu uzuk oltindan yasalgan.", words: ["ذَهَب"], answers: ["هَذَا الْخَاتَمُ مِنَ الذَّهَبِ."] },
      { prompt: "Unda (ayol) qimmatbaho toshlar bor edi.", words: ["لَدَيْهِ", "أَحْجَار كَرِيمَة"], answers: ["كَانَ لَدَيْهَا أَحْجَارٌ كَرِيمَةٌ."] },
      { prompt: "Qirolning oltin stepleri bor edi.", words: ["مَلِك", "ذَهَب"], answers: ["كَانَ لَدَى الْمَلِكِ خَرَّازَةٌ مِنَ الذَّهَبِ."] },
      { prompt: "Unda (erkak) oltin va qimmatbaho toshlardan yasalgan soat bor edi.", words: ["ذَهَب", "أَحْجَار كَرِيمَة"], answers: ["كَانَ لَدَيْهِ سَاعَةٌ مِنَ الذَّهَبِ وَالْأَحْجَارِ الْكَرِيمَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Afsuski, men kela olmayman.", words: ["لِسُوءِ الْحَظِّ"], answers: ["لِسُوءِ الْحَظِّ لَا أَسْتَطِيعُ أَنْ آتِيَ."] },
      { prompt: "Bu quti faqat bitta kitobga sig'adi.", words: ["اتَّسَعَ", "سِوَى"], answers: ["لَا تَتَّسِعُ هَذِهِ الْعُلْبَةُ لِسِوَى كِتَابٍ وَاحِدٍ."] },
      { prompt: "Sumkamda telefonga joy bor.", words: ["اتَّسَعَ", "هَاتِف"], answers: ["تَتَّسِعُ حَقِيبَتِي لِلْهَاتِفِ."] },
      { prompt: "Menda bir so'mdan boshqa pul yo'q edi.", words: ["سِوَى"], answers: ["لَمْ يَكُنْ لَدَيَّ سِوَى سُومٍ وَاحِدٍ."] },
      { prompt: "Afsuski, mashinaga hammamiz sig'madik.", words: ["لِسُوءِ الْحَظِّ", "اتَّسَعَ"], answers: ["لِسُوءِ الْحَظِّ لَمْ تَتَّسِعِ السَّيَّارَةُ لَنَا جَمِيعًا."] },
      { prompt: "Avvalgi steplerlar faqat bitta mixga sig'ar edi.", words: ["اتَّسَعَ", "خَرْزَة"], answers: ["كَانَتِ الْخَرَّازَاتُ الْقَدِيمَةُ لَا تَتَّسِعُ إِلَّا لِخَرْزَةٍ وَاحِدَةٍ."] },
      { prompt: "Sumka chiroyli edi, ammo afsuski, unda kalitdan boshqa narsaga joy yo'q edi.", words: ["لِسُوءِ الْحَظِّ", "سِوَى"], answers: ["كَانَتِ الْحَقِيبَةُ جَمِيلَةً، لَكِنْ لِسُوءِ الْحَظِّ لَمْ تَكُنْ تَتَّسِعُ لِسِوَى مِفْتَاحٍ."] },
      { prompt: "Qirolning stepleri qimmat edi, ammo afsuski, u faqat bitta mixga sig'ardi.", words: ["لِسُوءِ الْحَظِّ", "اتَّسَعَ"], answers: ["كَانَتْ خَرَّازَةُ الْمَلِكِ غَالِيَةً، لَكِنْ لِسُوءِ الْحَظِّ لَمْ تَكُنْ تَتَّسِعُ لِسِوَى خَرْزَةٍ وَاحِدَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yo'l tezroq.", words: ["أَسْرَع"], answers: ["هَذِهِ الطَّرِيقُ أَسْرَعُ."] },
      { prompt: "Zamonaviy telefonlar ko'proq ishlatiladi.", words: ["حَدِيث", "أَكْثَر"], answers: ["الْهَوَاتِفُ الْحَدِيثَةُ تُسْتَعْمَلُ أَكْثَرَ."] },
      { prompt: "Bu usul juda amaliy.", words: ["طَرِيقَة", "عَمَلِيّ"], answers: ["هَذِهِ الطَّرِيقَةُ عَمَلِيَّةٌ جِدًّا."] },
      { prompt: "Kompyuter qalamdan tezroq ishlaydi.", words: ["أَسْرَع", "عَمِلَ"], answers: ["الْحَاسُوبُ يَعْمَلُ أَسْرَعَ مِنَ الْقَلَمِ."] },
      { prompt: "Yangi sumka eskisidan qulayroq.", words: ["أَكْثَر", "عَمَلِيَّة"], answers: ["الْحَقِيبَةُ الْجَدِيدَةُ أَكْثَرُ عَمَلِيَّةً مِنَ الْقَدِيمَةِ."] },
      { prompt: "Ha, u bundan ham tezroq ishlaydi.", words: ["أَسْرَع"], answers: ["أَجَلْ، وَهِيَ تَعْمَلُ أَسْرَعَ."] },
      { prompt: "Zamonaviy mashinalar avvalgilaridan qulayroq va tezroq.", words: ["حَدِيث", "أَسْرَع"], answers: ["الْآلَاتُ الْحَدِيثَةُ أَكْثَرُ عَمَلِيَّةً وَأَسْرَعُ مِنَ الْقَدِيمَةِ."] },
      { prompt: "Zamonaviy steplerlar ancha qulayroq.", words: ["حَدِيث", "عَمَلِيَّة"], answers: ["الْخَرَّازَاتُ الْحَدِيثَةُ أَكْثَرُ عَمَلِيَّةً."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) yog'ochdan stul yasadi.", words: ["صَنَعَ", "خَشَب"], answers: ["صَنَعَ كُرْسِيًّا مِنَ الْخَشَبِ."] },
      { prompt: "Bu charm sumka.", words: ["جِلْد"], answers: ["هَذِهِ حَقِيبَةٌ مِنَ الْجِلْدِ."] },
      { prompt: "Stol yassi yog'ochdan qilingan.", words: ["خَشَب", "مُسَطَّح"], answers: ["الطَّاوِلَةُ مَصْنُوعَةٌ مِنَ الْخَشَبِ الْمُسَطَّحِ."] },
      { prompt: "Odamlar turli xil mashinalar yaratishgan.", words: ["صَنَعَ", "أَنْوَاع"], answers: ["صَنَعَ الْبَشَرُ أَنْوَاعًا مُخْتَلِفَةً مِنَ الْآلَاتِ."] },
      { prompt: "Do'konda qog'ozning har xil turlari bor.", words: ["أَنْوَاع", "وَرَق"], answers: ["فِي الْمَحَلِّ أَنْوَاعٌ مُخْتَلِفَةٌ مِنَ الْوَرَقِ."] },
      { prompt: "Hatto bolalar uchun ham telefon yasashgan.", words: ["صَنَعَ", "حَتَّى"], answers: ["وَقَدْ صَنَعُوا هَوَاتِفَ حَتَّى لِلْأَطْفَالِ."] },
      { prompt: "Ustalar turli xil yelim yaratishgan: qog'oz uchun, yassi yog'och uchun va hatto charm uchun.", words: ["أَنْوَاع", "جِلْد"], answers: ["وَقَدْ صَنَعَ الْمَاهِرُونَ أَنْوَاعًا مُخْتَلِفَةً مِنَ الصَّمْغِ لِلْوَرَقِ وَلِلْخَشَبِ الْمُسَطَّحِ وَحَتَّى لِلْجِلْدِ."] }
    ]
  },
  {
    items: [
      { prompt: "Dars paytida gaplashma (erkak).", words: ["فِي أَثْنَاءِ", "دَرْس"], answers: ["لَا تَتَكَلَّمْ فِي أَثْنَاءِ الدَّرْسِ."] },
      { prompt: "Shifokorlar ish paytida oq kiyim kiyishadi.", words: ["طَبِيب", "فِي أَثْنَاءِ"], answers: ["يَلْبَسُ الْأَطِبَّاءُ الْأَبْيَضَ فِي أَثْنَاءِ عَمَلِهِمْ."] },
      { prompt: "U (ayol) sayohat paytida kitob o'qidi.", words: ["فِي أَثْنَاءِ", "سَفَر"], answers: ["قَرَأَتْ كِتَابًا فِي أَثْنَاءِ السَّفَرِ."] },
      { prompt: "Bayram paytida shimim yirtildi.", words: ["فِي أَثْنَاءِ", "حَفْل"], answers: ["تَمَزَّقَتْ سَرَاوِيلِي فِي أَثْنَاءِ الْحَفْلِ."] },
      { prompt: "Ha, shifokorlar undan ish paytida foydalanishadi.", words: ["اسْتَعْمَلَ", "فِي أَثْنَاءِ"], answers: ["أَجَلْ، يَسْتَعْمِلُهَا الْأَطِبَّاءُ فِي أَثْنَاءِ عَمَلِهِمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Devorga mix qoqdim.", words: ["مِسْمَار", "جِدَار"], answers: ["دَقَقْتُ مِسْمَارًا فِي الْجِدَارِ."] },
      { prompt: "Binolar baland.", words: ["أَبْنِيَة"], answers: ["الْأَبْنِيَةُ عَالِيَةٌ."] },
      { prompt: "Bu mix pistoleti.", words: ["مُسَدَّس", "مَسَامِير"], answers: ["هَذَا مُسَدَّسُ الْمَسَامِيرِ."] },
      { prompt: "Binoning devorlari juda qalin.", words: ["جُدْرَان", "أَبْنِيَة"], answers: ["جُدْرَانُ الْأَبْنِيَةِ سَمِيكَةٌ جِدًّا."] },
      { prompt: "Usta mebellarni qoplayapti.", words: ["قَامَ", "تَنْجِيد"], answers: ["يَقُومُ الْمَاهِرُ بِتَنْجِيدِ الْمَفْرُوشَاتِ."] },
      { prompt: "Kitob javonini devorga mahkamlash kerak.", words: ["تَثْبِيت", "جِدَار"], answers: ["يَجِبُ تَثْبِيتُ رَفِّ الْكُتُبِ إِلَى الْجِدَارِ."] },
      { prompt: "Bu stepler pistoleti mebel qoplashda ishlatiladi.", words: ["مُسَدَّس", "تَنْجِيد"], answers: ["يُسْتَعْمَلُ مُسَدَّسُ الْخَرَزَاتِ هَذَا فِي تَنْجِيدِ الْمَفْرُوشَاتِ."] },
      { prompt: "Uning katta akasi devorlarni mahkamlaydi.", words: ["أَخ", "تَثْبِيت"], answers: ["أَخُوهُ الْكَبِيرُ يَقُومُ بِتَثْبِيتِ الْجُدْرَانِ."] },
      { prompt: "Yana ta'mirlashda ishlatiladigan asboblar qutisi ham bor.", words: ["هُنَاكَ", "الَّذِي"], answers: ["وَهُنَاكَ حَقِيبَةُ الْأَدَوَاتِ الَّتِي تُسْتَعْمَلُ فِي الْإِصْلَاحِ."] },
      { prompt: "Mix pistoleti qurilishda devor qismlarini bir-biriga mahkamlash uchun ishlatiladi.", words: ["مَسَامِير", "تَثْبِيت"], answers: ["مُسَدَّسُ الْمَسَامِيرِ يُسْتَعْمَلُ فِي تَثْبِيتِ جُدْرَانِ الْأَبْنِيَةِ إِلَى بَعْضٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Mana sizlarga sovg'a (erkaklar).", words: ["إِلَيْكُمْ"], answers: ["إِلَيْكُمْ هَدِيَّةً."] },
      { prompt: "Sog'liq juda muhim.", words: ["صِحَّة", "أَهَمِّيَّة"], answers: ["لِلصِّحَّةِ أَهَمِّيَّةٌ كَبِيرَةٌ."] },
      { prompt: "Mana yangi ixtiro.", words: ["إِلَيْكُمْ", "اخْتِرَاع"], answers: ["إِلَيْكُمْ هَذَا الِاخْتِرَاعَ الْجَدِيدَ."] },
      { prompt: "Ilm muhimlikda mehnat bilan teng turadi.", words: ["وَازَى", "أَهَمِّيَّة"], answers: ["الْعِلْمُ يُوَازِي الْعَمَلَ فِي الْأَهَمِّيَّةِ."] },
      { prompt: "Kompyuter muhimlikda telefonga teng.", words: ["وَازَى", "أَهَمِّيَّة"], answers: ["الْحَاسُوبُ يُوَازِي الْهَاتِفَ فِي الْأَهَمِّيَّةِ."] },
      { prompt: "Mana sizlarga yana bir ixtiro, u muhimlikda steplerdan qolishmaydi.", words: ["إِلَيْكُمْ", "وَازَى"], answers: ["وَإِلَيْكُمْ هَذَا الِاخْتِرَاعُ الَّذِي يُوَازِي الْخَرَّازَةَ فِي الْأَهَمِّيَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu stepler mixlarini sug'urgich.", words: ["مُزِيل"], answers: ["إِنَّهُ مُزِيلُ الْخَرَزَاتِ."] },
      { prompt: "Kitobni stolga qo'y (erkak).", words: ["وَضَعَ"], answers: ["ضَعِ الْكِتَابَ عَلَى الطَّاوِلَةِ."] },
      { prompt: "Bu dog' ketkazgich.", words: ["مُزِيل", "بُقْعَة"], answers: ["هَذَا مُزِيلُ الْبُقَعِ."] },
      { prompt: "Sening yordaming bilan ishni tugatdim (erkak).", words: ["بِمُسَاعَدَةِ", "أَنْهَى"], answers: ["بِمُسَاعَدَتِكَ أَنْهَيْتُ الْعَمَلَ."] },
      { prompt: "Chiqindini olib tashlash kerak.", words: ["إِزَالَة"], answers: ["يَجِبُ إِزَالَةُ الْقُمَامَةِ."] },
      { prompt: "Dog'ni sovun yordamida ketkazish mumkin.", words: ["إِزَالَة", "بِمُسَاعَدَةِ"], answers: ["يُمْكِنُ إِزَالَةُ الْبُقْعَةِ بِمُسَاعَدَةِ الصَّابُونِ."] },
      { prompt: "Onam qo'yib ketgan qog'ozlarni olib tashladim.", words: ["وَضَعَ", "أَزَالَ"], answers: ["أَزَلْتُ الْأَوْرَاقَ الَّتِي وَضَعَتْهَا أُمِّي."] },
      { prompt: "Bu asbob yordamida stepler qoqib qo'ygan mixlarni chiqarish mumkin.", words: ["بِمُسَاعَدَةِ", "إِزَالَة"], answers: ["يُمْكِنُ بِمُسَاعَدَةِ هَذِهِ الْأَدَاةِ إِزَالَةُ الْخَرَزَاتِ الَّتِي تَضَعُهَا الْخَرَّازَةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Otvertka kerak.", words: ["مِفَكّ", "احْتَاجَ"], answers: ["نَحْتَاجُ إِلَى الْمِفَكِّ."] },
      { prompt: "Bu juda yaxshi.", words: ["جَيِّد"], answers: ["هَذَا جَيِّدٌ."] },
      { prompt: "Bu pichoq ham bo'ladi (maqsadga yaraydi).", words: ["وَفَى بِالْغَرَضِ"], answers: ["هَذِهِ السِّكِّينُ سَتَفِي بِالْغَرَضِ."] },
      { prompt: "Bu kalit qulfga aynan mos.", words: ["عَلَى قِيَاسِ", "تَمَامًا"], answers: ["هَذَا الْمِفْتَاحُ عَلَى قِيَاسِ الْقُفْلِ تَمَامًا."] },
      { prompt: "Bu otvertka haqida nima deysan (erkak)?", words: ["رَأْي", "مِفَكّ"], answers: ["مَا رَأْيُكَ فِي هَذَا الْمِفَكِّ؟"] },
      { prompt: "Menda otvertka yo'q, lekin qoshiq ham bo'ladi.", words: ["مِفَكّ", "وَفَى بِالْغَرَضِ"], answers: ["لَيْسَ عِنْدِي مِفَكٌّ، لَكِنَّ الْمِلْعَقَةَ سَتَفِي بِالْغَرَضِ."] },
      { prompt: "Qaranglar (ikkalangiz), otvertka teshikka aynan mos ekan.", words: ["مِفَكّ", "فُتْحَة"], answers: ["انْظُرَا، الْمِفَكُّ عَلَى قِيَاسِ الْفُتْحَةِ تَمَامًا."] },
      { prompt: "Bu shim menga aynan mos, bayramga bo'ladi.", words: ["عَلَى قِيَاسِ", "وَفَى بِالْغَرَضِ"], answers: ["هَذِهِ السَّرَاوِيلُ عَلَى قِيَاسِي تَمَامًا، سَتَفِي بِالْغَرَضِ لِلْحَفْلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Barmog'im og'riyapti.", words: ["إِصْبَع"], answers: ["إِصْبَعِي تُؤْلِمُنِي."] },
      { prompt: "Endi pastga bos (erkak).", words: ["دَفَعَ", "أَسْفَل"], answers: ["وَالْآنَ ادْفَعْ إِلَى الْأَسْفَلِ."] },
      { prompt: "Bolalarni olovdan uzoq tuting (erkaklar).", words: ["أَبْقَى", "بَعِيد"], answers: ["أَبْقُوا الْأَطْفَالَ بَعِيدِينَ عَنِ النَّارِ."] },
      { prompt: "Qo'lingni eshikdan uzoqroq tut (ayol).", words: ["أَبْقَى", "بَعِيد"], answers: ["أَبْقِي يَدَكِ بَعِيدَةً عَنِ الْبَابِ."] },
      { prompt: "Mixni otvertka bilan pastga it (erkak).", words: ["دَفَعَ", "أَسْفَل"], answers: ["ادْفَعْ بِالْخَرْزَةِ إِلَى الْأَسْفَلِ بِالْمِفَكِّ."] },
      { prompt: "Lekin barmog'ingni stepler og'zidan uzoqroq tut (erkak).", words: ["أَبْقَى", "إِصْبَع"], answers: ["لَكِنْ أَبْقِ إِصْبَعَكَ بَعِيدًا عَنْ فَمِ الْخَرَّازَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Yo'q, hali emas.", words: ["لَيْسَ بَعْدُ"], answers: ["لَا، لَيْسَ بَعْدُ."] },
      { prompt: "U (ayol) tikishni tugatdi.", words: ["أَنْهَى", "خِيَاطَة"], answers: ["أَنْهَتِ الْخِيَاطَةَ."] },
      { prompt: "Tez bo'l, aks holda kechikasan (erkak).", words: ["وَإِلَّا", "تَأَخَّرَ"], answers: ["أَسْرِعْ وَإِلَّا فَسَتَتَأَخَّرُ."] },
      { prompt: "Qimirlama, aks holda tikishni tugata olmayman (erkak).", words: ["وَإِلَّا", "أَنْهَى"], answers: ["لَا تَتَحَرَّكْ وَإِلَّا فَلَنْ أُنْهِيَ الْخِيَاطَةَ."] },
      { prompt: "Hali emas, shimning yarmini tikdim xolos.", words: ["لَيْسَ بَعْدُ", "خَاطَ"], answers: ["لَيْسَ بَعْدُ، خِطْتُ نِصْفَ السَّرَاوِيلِ فَقَطْ."] },
      { prompt: "O'qi (ayol), aks holda imtihondan o'ta olmaysan.", words: ["وَإِلَّا", "اجْتَازَ"], answers: ["ادْرُسِي وَإِلَّا فَلَنْ تَجْتَازِي الِامْتِحَانَ."] },
      { prompt: "Hozir boshla (erkak), aks holda ishni bayramgacha tugata olmaysan.", words: ["وَإِلَّا", "أَنْهَى"], answers: ["ابْدَأِ الْآنَ وَإِلَّا فَلَنْ تُنْهِيَ الْعَمَلَ قَبْلَ الْحَفْلِ."] },
      { prompt: "Menga xalaqit berma (ayol), aks holda tikishni tugata olmaymiz.", words: ["وَإِلَّا", "خِيَاطَة"], answers: ["لَا تُزْعِجِينِي وَإِلَّا فَلَنْ نُنْهِيَ الْخِيَاطَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Meni kut (erkak).", words: ["انْتَظَرَ"], answers: ["انْتَظِرْنِي."] },
      { prompt: "U (ayol) kiyim yuvyapti.", words: ["غَسَلَ"], answers: ["تَغْسِلُ الْمَلَابِسَ."] },
      { prompt: "Men kelgunimcha kut (ayol).", words: ["انْتَظَرَ", "حَتَّى"], answers: ["انْتَظِرِي حَتَّى آتِيَ."] },
      { prompt: "Onang shimni yuvgunicha kut (erkak).", words: ["حَتَّى", "غَسَلَ"], answers: ["انْتَظِرْ حَتَّى تَغْسِلَ أُمُّكَ السَّرَاوِيلَ."] },
      { prompt: "Bayram tugagunicha kutinglar, keyin u (ayol) buni sezadi (erkaklar).", words: ["حَتَّى", "لَحِظَ"], answers: ["انْتَظِرُوا حَتَّى يَنْتَهِيَ الْحَفْلُ، ثُمَّ سَتَلْحَظُ ذَلِكَ."] }
    ]
  }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}