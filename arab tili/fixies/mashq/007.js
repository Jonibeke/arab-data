const mashq = [
  {
    items: [
      { prompt: "Pult shu yerda.", words: ["جِهَازُ التَّحَكُّمِ"], answers: ["جِهَازُ التَّحَكُّمِ هُنَا."] },
      { prompt: "Televizor shu yerda.", words: ["التِّلْفَاز"], answers: ["التِّلْفَازُ هُنَا."] },
      { prompt: "Bu televizorning tugmasi.", words: ["زِرُّ"], answers: ["هَذَا زِرُّ التِّلْفَازِ."] },
      { prompt: "Pultda tugma yo'q.", words: ["جِهَازِ التَّحَكُّمِ"], answers: ["لَا زِرَّ فِي جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Televizorda tugma bor, lekin pultda yo'q.", answers: ["فِي التِّلْفَازِ زِرٌّ لَكِنْ لَا زِرَّ فِي جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Sen (erkak) televizorni pult bilan boshqarasan.", answers: ["أَنْتَ تَتَحَكَّمُ فِي التِّلْفَازِ بِجِهَازِ التَّحَكُّمِ."] },
      { prompt: "Men ovozni pult bilan boshqaraman.", answers: ["أَتَحَكَّمُ فِي الصَّوْتِ بِجِهَازِ التَّحَكُّمِ."] },
      { prompt: "Pultning tugmasi televizorning ovozini boshqaradi.", answers: ["يَتَحَكَّمُ زِرُّ جِهَازِ التَّحَكُّمِ فِي صَوْتِ التِّلْفَازِ."] },
      { prompt: "Bu pultning tugmasi, bu esa televizorning tugmasi.", answers: ["هَذَا زِرُّ جِهَازِ التَّحَكُّمِ وَهَذَا زِرُّ التِّلْفَازِ."] },
      { prompt: "Biz televizorning ovozini pult bilan boshqaramiz.", answers: ["نَتَحَكَّمُ فِي صَوْتِ التِّلْفَازِ بِجِهَازِ التَّحَكُّمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Tugma tiqilib qoldi.", answers: ["عَلِقَ الزِّرُّ."] },
      { prompt: "Televizorning tugmasi tiqilib qoldi.", answers: ["عَلِقَ زِرُّ التِّلْفَازِ."] },
      { prompt: "Simka (ayol) tiqilib qoldi.", words: ["عَلِقَ"], answers: ["عَلِقَتْ سِيمْكَا."] },
      { prompt: "Kecha pultning tugmasi tiqilib qoldi.", answers: ["عَلِقَ زِرُّ جِهَازِ التَّحَكُّمِ أَمْسِ."] }
    ]
  },
  {
    instruction: "«Qaytarmoq» ma'nosini أَعَادَ fe'li bilan ifodalang.",
    items: [
      { prompt: "Biz pultni qaytaramiz.", answers: ["نُعِيدُ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Men pultni qaytaraman.", answers: ["أُعِيدُ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Pultni qaytarasanmi (erkak)?", answers: ["هَلْ تُعِيدُ جِهَازَ التَّحَكُّمِ؟"] },
      { prompt: "Simka (ayol) pultni qaytarmaydi.", answers: ["لَا تُعِيدُ سِيمْكَا جِهَازَ التَّحَكُّمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Televizorga qara (erkak).", words: ["انْظُرْ"], answers: ["انْظُرْ إِلَى التِّلْفَازِ."] },
      { prompt: "Pultni qo'yib yubor (erkak).", words: ["اتْرُكْ"], answers: ["اتْرُكْ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Menga yordam ber (erkak).", words: ["سَاعِدْ"], answers: ["سَاعِدْنِي."] },
      { prompt: "Tugmani bos (erkak).", answers: ["اضْغَطِ الزِّرَّ."] },
      { prompt: "Tugmani bos (ayol).", answers: ["اضْغَطِي الزِّرَّ."] },
      { prompt: "Tugmani bosinglar.", answers: ["اضْغَطُوا الزِّرَّ."] },
      { prompt: "Nolikni chaqir (erkak).", words: ["نَادِ"], answers: ["نَادِ نُولِيكْ."] },
      { prompt: "Tom, bu yoqqa kel.", words: ["تَعَالَ"], answers: ["تَعَالَ إِلَى هُنَا يَا تُوم."] },
      { prompt: "Chusaka (ayol), bu yoqqa kel.", words: ["تَعَالِي"], answers: ["تَعَالِي إِلَى هُنَا يَا تْشُوسَاكَا."] },
      { prompt: "Buni sinab ko'r (erkak).", words: ["جَرِّبْ"], answers: ["جَرِّبْ هَذَا."] },
      { prompt: "Simka (ayol), biror narsa qil.", answers: ["افْعَلِي شَيْئًا يَا سِيمْكَا."] },
      { prompt: "Simka (ayol), menga yordam ber.", answers: ["سَاعِدِينِي يَا سِيمْكَا."] },
      { prompt: "Qara va o'rgan, Tom.", words: ["انْظُرْ", "تَعَلَّمْ"], answers: ["انْظُرْ وَتَعَلَّمْ يَا تُوم."] },
      { prompt: "Kamerani yoqinglar.", words: ["شَغِّلُوا"], answers: ["شَغِّلُوا الْكَامِيرَا."] },
      { prompt: "Hozir telefon haqida unut (erkak).", words: ["انْسَ", "أَمْرَ"], answers: ["انْسَ أَمْرَ الْهَاتِفِ الْآنَ."] },
      { prompt: "Unga ayt (erkak), tugmani bossin.", words: ["أَخْبِرْ"], answers: ["أَخْبِرْهُ أَنْ يَضْغَطَ الزِّرَّ."] }
    ]
  },
  {
    items: [
      { prompt: "Qani, yashirin (erkak).", words: ["اخْتَبِئْ"], answers: ["هَيَّا اخْتَبِئْ."] },
      { prompt: "Men karavot ostida yashirinaman.", answers: ["أَخْتَبِئُ تَحْتَ السَّرِيرِ."] },
      { prompt: "U (erkak) shu yerda yashirinadi.", answers: ["يَخْتَبِئُ هُنَا."] },
      { prompt: "Sen (erkak) qurilma ichida yashirinasan.", answers: ["تَخْتَبِئُ دَاخِلَ الْجِهَازِ."] },
      { prompt: "Men uyda yashirinmayman.", answers: ["لَا أَخْتَبِئُ فِي الْبَيْتِ."] },
      { prompt: "Biz ertaga shu yerda yashirinamiz.", answers: ["نَخْتَبِئُ هُنَا غَدًا."] },
      { prompt: "Men kecha yashirindim.", answers: ["اخْتَبَأْتُ أَمْسِ."] },
      { prompt: "Chusaka (ayol) kecha karavot ostiga yashirindi.", words: ["اخْتَبَأَتْ"], answers: ["اخْتَبَأَتْ تْشُوسَاكَا تَحْتَ السَّرِيرِ أَمْسِ."] },
      { prompt: "Nolik (erkak) pult ichiga yashirindi.", words: ["اخْتَبَأَ"], answers: ["اخْتَبَأَ نُولِيكْ دَاخِلَ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Sen (ayol) qayerga yashirinding?", answers: ["أَيْنَ اخْتَبَأْتِ؟"] },
      { prompt: "Pult ichiga yashirinma (erkak).", answers: ["لَا تَخْتَبِئْ دَاخِلَ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Chusaka (ayol) tashqarida yashirinmadi.", answers: ["لَمْ تَخْتَبِئْ تْشُوسَاكَا فِي الْخَارِجِ."] }
    ]
  },
  {
    items: [
      { prompt: "Chusaka (ayol) pultni o'g'irladi.", words: ["سَرَقَتْ"], answers: ["سَرَقَتْ تْشُوسَاكَا جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Men hech narsa o'g'irlamadim.", answers: ["لَمْ أَسْرِقْ شَيْئًا."] },
      { prompt: "Siz (ko'plik) pultni o'g'irladingizmi?", answers: ["هَلْ سَرَقْتُمْ جِهَازَ التَّحَكُّمِ؟"] },
      { prompt: "Televizor pultini o'g'irlama (erkak).", words: ["جِهَازَ تَحَكُّمِ التِّلْفَازِ"], answers: ["لَا تَسْرِقْ جِهَازَ تَحَكُّمِ التِّلْفَازِ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom qayerda?", answers: ["أَيْنَ تُوم؟"] },
      { prompt: "Qayerdasan (erkak)?", answers: ["أَيْنَ أَنْتَ؟"] },
      { prompt: "Qayerdasan (ayol)?", answers: ["أَيْنَ أَنْتِ؟"] },
      { prompt: "Biz qayerdamiz?", answers: ["أَيْنَ نَحْنُ؟"] },
      { prompt: "Pult qayerda, Nolik?", answers: ["أَيْنَ جِهَازُ التَّحَكُّمِ يَا نُولِيكْ؟"] },
      { prompt: "Salom, fiksilar, televizor qayerda?", words: ["أَيُّهَا"], answers: ["مَرْحَبًا أَيُّهَا الْفِيكْسِيز، أَيْنَ التِّلْفَازُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Tom kecha keldi.", answers: ["حَضَرَ تُوم أَمْسِ."] },
      { prompt: "U (erkak) pultni olib ketdi.", answers: ["أَخَذَ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Men telefonni olib ketdim.", answers: ["أَخَذْتُ الْهَاتِفَ."] },
      { prompt: "Sen (ayol) ayni vaqtida kelib qolding.", words: ["الْوَقْتِ الْمُنَاسِبِ"], answers: ["لَقَدْ حَضَرْتِ فِي الْوَقْتِ الْمُنَاسِبِ."] },
      { prompt: "Biz ertaga pultni olamiz.", answers: ["سَنَأْخُذُ جِهَازَ التَّحَكُّمِ غَدًا."] },
      { prompt: "Biz ayni vaqtida keldik, sen (erkak) esa pultni olib ketding.", answers: ["حَضَرْنَا فِي الْوَقْتِ الْمُنَاسِبِ وَأَخَذْتَ جِهَازَ التَّحَكُّمِ."] }
    ]
  },
  {
    instruction: "«Usiz ham yurmoq» ma'nosini اسْتَغْنَى عَنْ iborasi bilan ifodalang.",
    items: [
      { prompt: "Muammo yo'q.", answers: ["لَا مُشْكِلَةَ."] },
      { prompt: "Pultda muammo yo'q.", answers: ["لَا مُشْكِلَةَ فِي جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Men televizorsiz ham yuraman.", answers: ["أَسْتَطِيعُ الِاسْتِغْنَاءَ عَنِ التِّلْفَازِ."] },
      { prompt: "Muammo emas, men televizorsiz ham yuraman.", answers: ["لَا مُشْكِلَةَ، أَسْتَطِيعُ الِاسْتِغْنَاءَ عَنِ التِّلْفَازِ."] },
      { prompt: "Sen (erkak) telefonsiz ham yurasan.", answers: ["تَسْتَطِيعُ الِاسْتِغْنَاءَ عَنِ الْهَاتِفِ."] },
      { prompt: "Biz pultsiz yura olmaymiz.", answers: ["لَا نَسْتَطِيعُ الِاسْتِغْنَاءَ عَنْ جِهَازِ التَّحَكُّمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men bu tugmani bosa olaman.", words: ["أَسْتَطِيعُ"], answers: ["أَسْتَطِيعُ أَنْ أَضْغَطَ هَذَا الزِّرَّ."] },
      { prompt: "Sen (erkak) nurni ko'ra olasan.", answers: ["تَسْتَطِيعُ أَنْ تَرَى الشُّعَاعَ."] },
      { prompt: "U (erkak) menga yordam bera oladi.", answers: ["يَسْتَطِيعُ أَنْ يُسَاعِدَنِي."] },
      { prompt: "U (ayol) pultni topa oladi.", answers: ["تَسْتَطِيعُ أَنْ تَجِدَ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Biz televizorni boshqara olamiz.", answers: ["نَسْتَطِيعُ أَنْ نَتَحَكَّمَ فِي التِّلْفَازِ."] },
      { prompt: "Men nurni ko'ra olmayman.", answers: ["لَا أَسْتَطِيعُ رُؤْيَةَ الشُّعَاعِ."] },
      { prompt: "Sen (ayol) ekranda hech narsa ko'ra olmaysan.", answers: ["لَا تَسْتَطِيعِينَ أَنْ تَرَيْ شَيْئًا عَلَى الشَّاشَةِ."] },
      { prompt: "Ular (erkaklar) bu yerda kuta olmaydi.", answers: ["لَا يَسْتَطِيعُونَ أَنْ يَنْتَظِرُوا هُنَا."] },
      { prompt: "Kecha men televizorni ko'ra olmadim.", answers: ["لَمْ أَسْتَطِعْ أَنْ أَرَى التِّلْفَازَ أَمْسِ."] },
      { prompt: "Yo'q, aksincha, men yordam bera olaman.", words: ["بَلْ"], answers: ["بَلْ أَسْتَطِيعُ أَنْ أُسَاعِدَ."] },
      { prompt: "Yo'q, aksincha, ular (erkaklar) tugmani bosa oladi.", words: ["بَلْ"], answers: ["بَلْ يَسْتَطِيعُونَ أَنْ يَضْغَطُوا الزِّرَّ."] },
      { prompt: "Biz pultni qaytara olamiz, lekin tugmani bosa olmaymiz.", answers: ["نَسْتَطِيعُ أَنْ نُعِيدَ جِهَازَ التَّحَكُّمِ لَكِنْ لَا نَسْتَطِيعُ أَنْ نَضْغَطَ الزِّرَّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening sevimli dasturim.", words: ["مُفَضَّلُ"], answers: ["هَذَا بَرْنَامَجِي الْمُفَضَّلُ."] },
      { prompt: "Sening (erkak) sevimli dasturing televizorda.", answers: ["بَرْنَامَجُكَ الْمُفَضَّلُ عَلَى التِّلْفَازِ."] },
      { prompt: "Men sevimli dasturimni kutaman.", answers: ["أَنْتَظِرُ بَرْنَامَجِي الْمُفَضَّلَ."] },
      { prompt: "Mening sevimli dasturim ertaga boshlanadi.", answers: ["سَيَبْدَأُ بَرْنَامَجِي الْمُفَضَّلُ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Dastur tez orada boshlanadi.", answers: ["سَيَبْدَأُ الْبَرْنَامَجُ قَرِيبًا."] },
      { prompt: "Men shu yerda kutaman.", answers: ["سَأَنْتَظِرُ هُنَا."] },
      { prompt: "Biz hozircha shu yerda kutamiz.", words: ["الْوَقْتِ"], answers: ["سَنَنْتَظِرُ هُنَا فِي هَذَا الْوَقْتِ."] },
      { prompt: "Ular (erkaklar) bu yerda kutishadi.", answers: ["سَيَنْتَظِرُونَ هُنَا."] },
      { prompt: "Tom bizga yordam beradi.", answers: ["سَيُسَاعِدُنَا تُوم."] },
      { prompt: "Nolik (erkak) senga (erkak) yordam beradi.", answers: ["سَيُسَاعِدُكَ نُولِيكْ."] },
      { prompt: "Men senga (erkak) tushuntirib beraman.", answers: ["سَأَشْرَحُ لَكَ."] },
      { prompt: "Men sizlarga (ko'plik) tushuntirib beraman.", answers: ["سَأَشْرَحُ لَكُمْ."] },
      { prompt: "Chusaka (ayol) go'shtni yeydi.", answers: ["سَتَأْكُلُ تْشُوسَاكَا اللَّحْمَ."] },
      { prompt: "Chusaka (ayol) meni yeb qo'yadi.", answers: ["سَتَأْكُلُنِي تْشُوسَاكَا."] },
      { prompt: "Men xonani yig'ishtiraman.", words: ["سَأُرَتِّبُ"], answers: ["سَأُرَتِّبُ الْغُرْفَةَ."] },
      { prompt: "Biz ertaga o'yinchoqlarni yig'ishtiramiz.", answers: ["سَنُرَتِّبُ الْأَلْعَابَ غَدًا."] },
      { prompt: "Dastur bugun boshlanmaydi.", answers: ["لَنْ يَبْدَأَ الْبَرْنَامَجُ الْيَوْمَ."] },
      { prompt: "Men ertaga bu yerda kutmayman.", answers: ["لَنْ أَنْتَظِرَ هُنَا غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Pult yo'qolgan.", words: ["مَفْقُودٌ"], answers: ["جِهَازُ التَّحَكُّمِ مَفْقُودٌ."] },
      { prompt: "Chusaka (ayol) yo'qolgan.", answers: ["تْشُوسَاكَا مَفْقُودَةٌ."] },
      { prompt: "Asboblar sumkasi yo'qolgan emas.", answers: ["حَقِيبَةُ الْأَدَوَاتِ لَيْسَتْ مَفْقُودَةً."] }
    ]
  },
  {
    instruction: "«Qo'rqamanki» ma'nosini أَخْشَى أَنَّ tuzilmasi bilan ifodalang.",
    items: [
      { prompt: "Qo'rqamanki, u (erkak) shu yerda.", answers: ["أَخْشَى أَنَّهُ هُنَا."] },
      { prompt: "Qo'rqamanki, pult yo'qolgan.", answers: ["أَخْشَى أَنَّ جِهَازَ التَّحَكُّمِ مَفْقُودٌ."] },
      { prompt: "Qo'rqamanki, pultning tugmasi tiqilib qolgan.", answers: ["أَخْشَى أَنَّ زِرَّ جِهَازِ التَّحَكُّمِ عَلِقَ."] },
      { prompt: "Qo'rqamanki, Nolik (erkak) pult ichida.", answers: ["أَخْشَى أَنَّ نُولِيكْ دَاخِلَ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Qo'rqamanki, Chusaka (ayol) pultni olib ketgan.", answers: ["أَخْشَى أَنَّ تْشُوسَاكَا أَخَذَتْ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Biz qo'rqamizki, u (erkak) televizor ichiga yashirinib qolgan.", answers: ["نَخْشَى أَنَّهُ اخْتَبَأَ دَاخِلَ التِّلْفَازِ."] },
      { prompt: "Sen (ayol) qo'rqasanki, Nolik (erkak) pultni o'g'irlagan.", answers: ["تَخْشَيْنَ أَنَّ نُولِيكْ سَرَقَ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Qo'rqamanki, ular (erkaklar) bizni topa olmaydi.", answers: ["أَخْشَى أَنَّهُمْ لَا يَسْتَطِيعُونَ أَنْ يَجِدُونَا."] }
    ]
  },
  {
    items: [
      { prompt: "Pult karavot ostida.", words: ["تَحْتَ"], answers: ["جِهَازُ التَّحَكُّمِ تَحْتَ السَّرِيرِ."] },
      { prompt: "O'yinchoqlar karavot ostida.", answers: ["الْأَلْعَابُ تَحْتَ السَّرِيرِ."] },
      { prompt: "Nolik (erkak) pult ichida.", words: ["دَاخِلَ"], answers: ["نُولِيكْ دَاخِلَ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Chusaka (ayol) tashqarida.", words: ["الْخَارِجِ"], answers: ["تْشُوسَاكَا فِي الْخَارِجِ."] },
      { prompt: "Tom xonada, Chusaka (ayol) esa tashqarida.", answers: ["تُوم فِي الْغُرْفَةِ وَتْشُوسَاكَا فِي الْخَارِجِ."] },
      { prompt: "Men asboblar sumkasi ichida pultni qidiraman.", answers: ["أَبْحَثُ عَنْ جِهَازِ التَّحَكُّمِ دَاخِلَ حَقِيبَةِ الْأَدَوَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Endi nima qilamiz?", answers: ["مَاذَا نَفْعَلُ الْآنَ؟"] },
      { prompt: "Qanday qilib pultni topamiz?", answers: ["كَيْفَ نَجِدُ جِهَازَ التَّحَكُّمِ؟"] },
      { prompt: "Nega pultning tugmasi tiqilib qoldi?", answers: ["لِمَ عَلِقَ زِرُّ جِهَازِ التَّحَكُّمِ؟"] },
      { prompt: "Nega Nolik (erkak) yashirindi?", answers: ["لِمَ اخْتَبَأَ نُولِيكْ؟"] },
      { prompt: "Sen (erkak) televizorni qanday qilib boshqarasan?", answers: ["كَيْفَ تَتَحَكَّمُ فِي التِّلْفَازِ؟"] },
      { prompt: "Sen (ayol) nimani ko'ryapsan?", answers: ["مَاذَا تَرَيْنَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men muammoga tushib qoldim.", words: ["وَرْطَةٍ"], answers: ["أَنَا فِي وَرْطَةٍ."] },
      { prompt: "Nolik (erkak) muammoga tushib qoldi.", answers: ["نُولِيكْ فِي وَرْطَةٍ."] },
      { prompt: "Biz muammoga tushib qolmadik.", answers: ["لَسْنَا فِي وَرْطَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Iltimos, menga yordam ber (erkak).", words: ["أَرْجُوكَ"], answers: ["سَاعِدْنِي أَرْجُوكَ."] },
      { prompt: "Men istalgan narsani qila olaman.", words: ["أَيَّ شَيْءٍ"], answers: ["أَسْتَطِيعُ أَنْ أَفْعَلَ أَيَّ شَيْءٍ."] },
      { prompt: "Iltimos, istalgan narsani ayt (erkak).", words: ["أَيَّ شَيْءٍ"], answers: ["قُلْ أَيَّ شَيْءٍ أَرْجُوكَ."] },
      { prompt: "Iltimos (ayol), istalgan tugmani bos.", answers: ["اضْغَطِي أَيَّ زِرٍّ أَرْجُوكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Qiziq, pult qayerda?", words: ["غَرِيبٌ"], answers: ["غَرِيبٌ، أَيْنَ جِهَازُ التَّحَكُّمِ؟"] },
      { prompt: "Qiziq, Nolik (erkak) qayerda ekan?", words: ["تُرَى"], answers: ["تُرَى أَيْنَ نُولِيكْ؟"] },
      { prompt: "Qiziq, Chusaka (ayol) nega tashqarida emas ekan?", words: ["تُرَى"], answers: ["تُرَى لِمَ لَيْسَتْ تْشُوسَاكَا فِي الْخَارِجِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men pultni qidiraman.", answers: ["أَبْحَثُ عَنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Biz qolgan xonalarda qidiramiz.", words: ["بَقِيَّةِ"], answers: ["نَبْحَثُ فِي بَقِيَّةِ الْغُرَفِ."] },
      { prompt: "Tom (erkak) kecha telefonni qidirdi.", answers: ["بَحَثَ تُوم عَنِ الْهَاتِفِ أَمْسِ."] },
      { prompt: "Sen (ayol) nimani qidiryapsan?", answers: ["عَنْ مَاذَا تَبْحَثِينَ؟"] },
      { prompt: "Biz ertaga qolgan xonalarni qidiramiz.", answers: ["سَنَبْحَثُ عَنْ بَقِيَّةِ الْغُرَفِ غَدًا."] },
      { prompt: "Men qolgan o'yinchoqlarni qidirmadim.", answers: ["لَمْ أَبْحَثْ عَنْ بَقِيَّةِ الْأَلْعَابِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men asboblar sumkasini olib keldim.", words: ["حَقِيبَةَ الْأَدَوَاتِ"], answers: ["أَحْضَرْتُ حَقِيبَةَ الْأَدَوَاتِ."] },
      { prompt: "Asboblar sumkasi karavot ostida.", answers: ["حَقِيبَةُ الْأَدَوَاتِ تَحْتَ السَّرِيرِ."] },
      { prompt: "Tom (erkak) asboblar sumkasini olib keldi.", answers: ["أَحْضَرَ تُوم حَقِيبَةَ الْأَدَوَاتِ."] },
      { prompt: "Sen (erkak) asboblar sumkasini olib keldingmi?", answers: ["هَلْ أَحْضَرْتَ حَقِيبَةَ الْأَدَوَاتِ؟"] },
      { prompt: "Ertaga men asboblar sumkasini olib kelaman.", answers: ["سَأُحْضِرُ حَقِيبَةَ الْأَدَوَاتِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Biz infraqizil nurlarni qidiramiz.", words: ["الْأَشِعَّةِ تَحْتَ الْحَمْرَاءِ"], answers: ["نَبْحَثُ عَنِ الْأَشِعَّةِ تَحْتَ الْحَمْرَاءِ."] },
      { prompt: "Bu yerda yorug'lik yo'q.", answers: ["لَا ضَوْءَ هُنَا."] },
      { prompt: "Nur pultdan chiqadi.", answers: ["يَخْرُجُ الشُّعَاعُ مِنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Pult infraqizil nurlarni yuboradi.", answers: ["يُرْسِلُ جِهَازُ التَّحَكُّمِ الْأَشِعَّةَ تَحْتَ الْحَمْرَاءِ."] },
      { prompt: "Men yorug'likni ko'raman, lekin infraqizil nurlarni ko'ra olmayman.", answers: ["أَرَى الضَّوْءَ لَكِنْ لَا أَسْتَطِيعُ رُؤْيَةَ الْأَشِعَّةِ تَحْتَ الْحَمْرَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ko'pchilik pultlarda tugma bor.", words: ["مُعْظَمِ"], answers: ["فِي مُعْظَمِ أَجْهِزَةِ التَّحَكُّمِ زِرٌّ."] },
      { prompt: "Ko'pchilik o'yinchoqlar karavot ostida.", answers: ["مُعْظَمُ الْأَلْعَابِ تَحْتَ السَّرِيرِ."] },
      { prompt: "Bu maxsus turdagi pult.", answers: ["هَذَا نَوْعٌ خَاصٌّ مِنْ أَجْهِزَةِ التَّحَكُّمِ."] },
      { prompt: "Bu chiroqlar maxsus turdagi.", words: ["الْمَصَابِيحُ"], answers: ["هَذِهِ الْمَصَابِيحُ نَوْعٌ خَاصٌّ."] },
      { prompt: "Ko'pchilik pultlar ichida maxsus turdagi chiroq bor.", answers: ["دَاخِلَ مُعْظَمِ أَجْهِزَةِ التَّحَكُّمِ نَوْعٌ خَاصٌّ مِنَ الْمَصَابِيحِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu chiroq yorug'lik diodi deb ataladi.", words: ["يُدْعَى"], answers: ["هَذَا الْمِصْبَاحُ يُدْعَى الْمُوَحِّدَ الضَّوْئِيَّ."] },
      { prompt: "Yorug'lik diodi qisqacha LED.", words: ["الْمُوَحِّدُ الضَّوْئِيُّ"], answers: ["الْمُوَحِّدُ الضَّوْئِيُّ أَوْ LED اخْتِصَارًا."] },
      { prompt: "Pult ichida yorug'lik diodi bor.", answers: ["دَاخِلَ جِهَازِ التَّحَكُّمِ مُوَحِّدٌ ضَوْئِيٌّ."] },
      { prompt: "Televizor ichida ham yorug'lik diodi bor.", answers: ["دَاخِلَ التِّلْفَازِ أَيْضًا مُوَحِّدٌ ضَوْئِيٌّ."] },
      { prompt: "Bu maxsus turdagi chiroq qisqacha LED deb ataladi.", words: ["يُدْعَى"], answers: ["هَذَا نَوْعٌ خَاصٌّ مِنَ الْمَصَابِيحِ يُدْعَى LED اخْتِصَارًا."] },
      { prompt: "Ko'pchilik televizorlar ichida ham maxsus turdagi chiroq bor, u yorug'lik diodi deb ataladi, qisqacha LED.", words: ["يُدْعَى"], answers: ["دَاخِلَ مُعْظَمِ أَجْهِزَةِ التِّلْفَازِ أَيْضًا نَوْعٌ خَاصٌّ مِنَ الْمَصَابِيحِ يُدْعَى الْمُوَحِّدَ الضَّوْئِيَّ أَوْ LED اخْتِصَارًا."] }
    ]
  },
  {
    instruction: "«...ganda» ma'nosini عِنْدَمَا bilan ifodalang.",
    items: [
      { prompt: "Chiroq yorug'lik chiqaradi.", answers: ["يُصْدِرُ الْمِصْبَاحُ ضَوْءًا."] },
      { prompt: "U (erkak) maxsus nur chiqaradi.", answers: ["يُصْدِرُ شُعَاعًا خَاصًّا."] },
      { prompt: "Men tugmani bosganimda pult nur yuboradi.", answers: ["عِنْدَمَا أَضْغَطُ الزِّرَّ يُرْسِلُ جِهَازُ التَّحَكُّمِ شُعَاعًا."] },
      { prompt: "Sen (erkak) tugmani bosganingda diod nur yuboradi.", answers: ["عِنْدَمَا تَضْغَطُ الزِّرَّ يُرْسِلُ الْمُوَحِّدُ شُعَاعًا."] },
      { prompt: "Biz kelganimizda Tom (erkak) yashirindi.", answers: ["عِنْدَمَا حَضَرْنَا اخْتَبَأَ تُوم."] },
      { prompt: "Tom (erkak) kelganida Nolik (erkak) yashirinadi.", answers: ["عِنْدَمَا يَحْضُرُ تُوم يَخْتَبِئُ نُولِيكْ."] },
      { prompt: "Siz (ko'plik) kamerani yoqqaningizda nuqtani ko'rasiz.", answers: ["عِنْدَمَا تُشَغِّلُونَ الْكَامِيرَا تَرَوْنَ نُقْطَةً."] },
      { prompt: "Biz pultni yo'naltirganimizda diod ko'rinmas nur chiqaradi.", answers: ["عِنْدَمَا نُوَجِّهُ جِهَازَ التَّحَكُّمِ يُصْدِرُ الْمُوَحِّدُ شُعَاعًا غَيْرَ مَرْئِيٍّ."] },
      { prompt: "Kecha tugmani bosganimda pult nur yubormadi.", answers: ["عِنْدَمَا ضَغَطْتُ الزِّرَّ أَمْسِ لَمْ يُرْسِلْ جِهَازُ التَّحَكُّمِ شُعَاعًا."] },
      { prompt: "Ertaga sen (ayol) tugmani bosganingda chiroq ko'rinmas yorug'lik chiqaradi.", answers: ["عِنْدَمَا تَضْغَطِينَ الزِّرَّ غَدًا يُصْدِرُ الْمِصْبَاحُ ضَوْءًا غَيْرَ مَرْئِيٍّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu nur ko'rinmaydi.", words: ["غَيْرُ مَرْئِيٍّ"], answers: ["هَذَا الشُّعَاعُ غَيْرُ مَرْئِيٍّ."] },
      { prompt: "Bu nurlar yashirin.", words: ["خَفِيَّةٌ"], answers: ["هَذِهِ الْأَشِعَّةُ خَفِيَّةٌ."] },
      { prompt: "Nolik (erkak) yashirin joyda.", answers: ["نُولِيكْ فِي مَكَانٍ خَفِيٍّ."] },
      { prompt: "Ko'rinmas nurlar pultdan chiqadi.", answers: ["الْأَشِعَّةُ غَيْرُ الْمَرْئِيَّةِ تَخْرُجُ مِنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Men ko'rinmas nurni ko'ra olmayman.", answers: ["لَا أَسْتَطِيعُ أَنْ أَرَى شُعَاعًا غَيْرَ مَرْئِيٍّ."] },
      { prompt: "Kecha yashirin nurni ko'ra olmadim.", answers: ["لَمْ أَسْتَطِعْ أَنْ أَرَى الشُّعَاعَ الْخَفِيَّ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Televizorda qabul qiluvchi bor.", words: ["مُتَلَقٍّ"], answers: ["فِي التِّلْفَازِ مُتَلَقٍّ."] },
      { prompt: "Qabul qiluvchi televizorning ichida.", answers: ["الْمُتَلَقِّي دَاخِلَ التِّلْفَازِ."] },
      { prompt: "Pultda qabul qiluvchi yo'q.", answers: ["لَا مُتَلَقِّيَ فِي جِهَازِ التَّحَكُّمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men buyruqni tushunaman.", answers: ["أَفْهَمُ الْأَمْرَ."] },
      { prompt: "Tom (erkak) buyruqlarni tushunadi.", words: ["الْأَوَامِرَ"], answers: ["يَفْهَمُ تُوم الْأَوَامِرَ."] },
      { prompt: "Televizor buyruqlarni bajaradi.", answers: ["يُنَفِّذُ التِّلْفَازُ الْأَوَامِرَ."] },
      { prompt: "Biz buyruqlarni bajaramiz.", answers: ["نُنَفِّذُ الْأَوَامِرَ."] },
      { prompt: "Men pultdan kelayotgan nurni ko'raman.", words: ["الْقَادِمَ"], answers: ["أَرَى الشُّعَاعَ الْقَادِمَ مِنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Televizor pultdan kelayotgan buyruqni tushunmaydi.", answers: ["لَا يَفْهَمُ التِّلْفَازُ الْأَمْرَ الْقَادِمَ مِنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Sen (erkak) telefondan kelayotgan buyruqlarni tushunasan va bajarasan.", answers: ["تَفْهَمُ الْأَوَامِرَ الْقَادِمَةَ مِنَ الْهَاتِفِ وَتُنَفِّذُهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Televizorda ovoz yo'q.", answers: ["لَا صَوْتَ فِي التِّلْفَازِ."] },
      { prompt: "Kanalni almashtirish uchun tugmani bos (erkak).", words: ["الْمَحَطَّةِ"], answers: ["اضْغَطِ الزِّرَّ لِتَغْيِيرِ الْمَحَطَّةِ."] },
      { prompt: "Men ovozni boshqaraman yoki kanalni almashtiraman.", answers: ["أَتَحَكَّمُ فِي الصَّوْتِ أَوْ أُغَيِّرُ الْمَحَطَّةَ."] },
      { prompt: "Bu kanalda ovoz bor, lekin boshqasida yo'q.", answers: ["فِي هَذِهِ الْمَحَطَّةِ صَوْتٌ لَكِنْ لَا صَوْتَ فِي غَيْرِهَا."] },
      { prompt: "Pult bilan ko'p ish qilish mumkin, masalan, kanalni almashtirish yoki ovozni boshqarish.", answers: ["يُمْكِنُ فِعْلُ الْكَثِيرِ بِجِهَازِ التَّحَكُّمِ كَتَغْيِيرِ الْمَحَطَّةِ أَوِ التَّحَكُّمِ فِي الصَّوْتِ."] }
    ]
  },
  {
    instruction: "«Agar..., unda...» tuzilmasini إِنْ ... فَـ bilan ifodalang.",
    items: [
      { prompt: "Agar tugma tiqilib qolsa, unda uni qaytaramiz.", answers: ["إِنْ عَلِقَ الزِّرُّ فَسَنُعِيدُهُ."] },
      { prompt: "Agar sen (erkak) qila olsang, unda menga yordam ber.", answers: ["إِنْ كُنْتَ تَسْتَطِيعُ فَسَاعِدْنِي."] },
      { prompt: "Agar Nolik (erkak) yashirinsa, unda qanday qilib topamiz?", answers: ["إِنِ اخْتَبَأَ نُولِيكْ فَكَيْفَ نَجِدُهُ؟"] },
      { prompt: "Agar nur ko'rinmasa, unda qanday qilib ko'ramiz?", answers: ["إِنْ كَانَ الشُّعَاعُ خَفِيًّا فَكَيْفَ نَرَاهُ؟"] },
      { prompt: "Agar sen (ayol) yorug'likni ko'rmasang, unda ko'zoynak olib kel.", answers: ["إِنْ لَمْ تَرَيْ الضَّوْءَ فَأَحْضِرِي النَّظَّارَاتِ."] },
      { prompt: "Agar men pultni topsam, unda uni sizlarga (ko'plik) qaytaraman.", answers: ["إِنْ وَجَدْتُ جِهَازَ التَّحَكُّمِ فَسَأُعِيدُهُ لَكُمْ."] },
      { prompt: "Agar ular (erkaklar) bu yerda kutishsa, unda biz shu yerda yashirinamiz.", answers: ["إِنِ انْتَظَرُوا هُنَا فَسَنَخْتَبِئُ هُنَا."] },
      { prompt: "Agar televizor buyruqni tushunmasa, unda biz nima qilamiz?", answers: ["إِنْ لَمْ يَفْهَمِ التِّلْفَازُ الْأَمْرَ فَمَاذَا نَفْعَلُ؟"] },
      { prompt: "Agar bu o'yinchoqlar karavot ostida yashirin bo'lsa, unda ularni qanday topasan (ayol)?", answers: ["إِنْ كَانَتْ هَذِهِ الْأَلْعَابُ خَفِيَّةً تَحْتَ السَّرِيرِ فَكَيْفَ سَتَجِدِينَهَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Asboblar sumkasida ko'zoynak bor.", words: ["نَظَّارَاتٌ"], answers: ["فِي حَقِيبَةِ الْأَدَوَاتِ نَظَّارَاتٌ."] },
      { prompt: "Bu maxsus ko'zoynaklar menga yordam beradi.", answers: ["هَذِهِ النَّظَّارَاتُ الْخَاصَّةُ سَتُسَاعِدُنِي."] },
      { prompt: "Ko'zoynaksiz men ko'ra olmayman.", answers: ["لَا أَسْتَطِيعُ أَنْ أَرَى مِنْ غَيْرِ نَظَّارَاتٍ."] }
    ]
  },
  {
    instruction: "«Bor» ma'nosini لَدَى / لَدَيَّ bilan ifodalang.",
    items: [
      { prompt: "Menda fikr bor.", words: ["لَدَيَّ"], answers: ["لَدَيَّ فِكْرَةٌ."] },
      { prompt: "Menda pult bor.", answers: ["لَدَيَّ جِهَازُ تَحَكُّمٍ."] },
      { prompt: "Senda (erkak) ko'zoynak bor.", answers: ["لَدَيْكَ نَظَّارَاتٌ."] },
      { prompt: "Senda (ayol) asboblar sumkasi bor.", answers: ["لَدَيْكِ حَقِيبَةُ الْأَدَوَاتِ."] },
      { prompt: "Tomda telefon bor.", answers: ["لَدَى تُوم هَاتِفٌ."] },
      { prompt: "Bizda muammo yo'q.", answers: ["لَيْسَ لَدَيْنَا مُشْكِلَةٌ."] },
      { prompt: "Ularda (erkaklar) maxsus pult bor.", answers: ["لَدَيْهِمْ جِهَازُ تَحَكُّمٍ خَاصٌّ."] },
      { prompt: "Menda fikr bor, sizda (ko'plik) esa fikr yo'q.", answers: ["لَدَيَّ فِكْرَةٌ وَلَيْسَ لَدَيْكُمْ فِكْرَةٌ."] },
      { prompt: "Kecha menda fikr yo'q edi.", answers: ["لَمْ تَكُنْ لَدَيَّ فِكْرَةٌ أَمْسِ."] },
      { prompt: "Chusakada (ayol) go'sht bo'lagi bor, menda esa yo'q.", answers: ["لَدَى تْشُوسَاكَا قِطْعَةُ لَحْمٍ وَلَيْسَ لَدَيَّ قِطْعَةُ لَحْمٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Chusaka (ayol) go'sht yedi.", answers: ["أَكَلَتْ تْشُوسَاكَا اللَّحْمَ."] },
      { prompt: "Men go'sht yemayman.", answers: ["لَا آكُلُ اللَّحْمَ."] },
      { prompt: "Biz kecha go'sht yedik.", answers: ["أَكَلْنَا اللَّحْمَ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men televizorni ko'ryapman.", answers: ["أَرَى التِّلْفَازَ."] },
      { prompt: "Sen (erkak) nimadir ko'ryapsan.", answers: ["تَرَى شَيْئًا."] },
      { prompt: "U (erkak) hech narsa ko'rmayapti.", answers: ["لَا يَرَى شَيْئًا."] },
      { prompt: "Biz bu joyda nuqtani ko'ryapmiz.", words: ["الْمَكَانِ"], answers: ["نَرَى نُقْطَةً فِي هَذَا الْمَكَانِ."] },
      { prompt: "Sen (ayol) bu yerda nimadir ko'rasan.", answers: ["تَرَيْنَ شَيْئًا هُنَا."] },
      { prompt: "Siz (ko'plik) karavot ostida nimadir ko'rasiz.", answers: ["تَرَوْنَ شَيْئًا تَحْتَ السَّرِيرِ."] },
      { prompt: "Ular (erkaklar) bu joyda hech narsa ko'rmaydi.", answers: ["لَا يَرَوْنَ شَيْئًا فِي هَذَا الْمَكَانِ."] },
      { prompt: "Kecha men pultni ko'rdim.", answers: ["رَأَيْتُ جِهَازَ التَّحَكُّمِ أَمْسِ."] },
      { prompt: "Chusaka (ayol) kecha Nolikni (erkak) ko'rdi.", answers: ["رَأَتْ تْشُوسَاكَا نُولِيكْ أَمْسِ."] },
      { prompt: "Ertaga sen (erkak) bu joyda nimadir ko'rasan.", answers: ["سَتَرَى شَيْئًا فِي هَذَا الْمَكَانِ غَدًا."] },
      { prompt: "Ko'rish uchun kamerani yoqinglar.", answers: ["شَغِّلُوا الْكَامِيرَا لِلرُّؤْيَةِ."] },
      { prompt: "Ko'rishning boshqa usuli bor.", answers: ["هُنَاكَ طَرِيقَةٌ أُخْرَى لِلرُّؤْيَةِ."] },
      { prompt: "Men hech narsa ko'rmadim va sen (erkak) ham hech narsa ko'rmading.", answers: ["لَمْ أَرَ شَيْئًا وَلَمْ تَرَ شَيْئًا أَيْضًا."] },
      { prompt: "Agar sen (erkak) ko'rmasang, unda men ko'raman.", answers: ["إِنْ لَمْ تَرَ فَأَنَا أَرَى."] }
    ]
  },
  {
    items: [
      { prompt: "Chusaka (ayol) shu yerda.", answers: ["تْشُوسَاكَا هُنَا."] },
      { prompt: "Nolik (erkak) ana u yerda.", words: ["هُنَاكَ"], answers: ["نُولِيكْ هُنَاكَ."] },
      { prompt: "Mana pult!", words: ["هَا هُوَ ذَا"], answers: ["هَا هُوَ ذَا جِهَازُ التَّحَكُّمِ!"] },
      { prompt: "Mana u (ayol)!", answers: ["هَا هِيَ ذِي!"] },
      { prompt: "Siz (ko'plik) u yerda emassizlar, balki shu yerdasizlar.", answers: ["لَسْتُمْ هُنَاكَ بَلْ أَنْتُمْ هُنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men go'sht bo'lagini xohlayman.", words: ["قِطْعَةَ لَحْمٍ"], answers: ["أُرِيدُ قِطْعَةَ لَحْمٍ."] },
      { prompt: "Sen (erkak) go'sht bo'lagini xohlaysanmi?", answers: ["هَلْ تُرِيدُ قِطْعَةَ لَحْمٍ؟"] },
      { prompt: "Chusaka (ayol) tashqariga chiqishni xohlaydi.", words: ["الْخُرُوجَ"], answers: ["تُرِيدُ تْشُوسَاكَا الْخُرُوجَ."] },
      { prompt: "Men chiqishni xohlamayman.", answers: ["لَا أُرِيدُ الْخُرُوجَ."] },
      { prompt: "Siz (ko'plik) pultni xohlaysizlarmi?", answers: ["هَلْ تُرِيدُونَ جِهَازَ التَّحَكُّمِ؟"] },
      { prompt: "Sen (ayol) go'shtni xohlamaysanmi?", words: ["أَلَا"], answers: ["أَلَا تُرِيدِينَ اللَّحْمَ؟"] },
      { prompt: "Ular (erkaklar) kecha chiqishni xohlamadi.", answers: ["لَمْ يُرِيدُوا الْخُرُوجَ أَمْسِ."] },
      { prompt: "Biz ertaga chiqishni xohlaymiz, lekin sen (erkak) xohlamaysan.", answers: ["نُرِيدُ الْخُرُوجَ غَدًا لَكِنَّكَ لَا تُرِيدُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu go'sht bo'lagi.", words: ["قِطْعَةُ لَحْمٍ"], answers: ["هَذِهِ قِطْعَةُ لَحْمٍ."] },
      { prompt: "Chusaka (ayol) go'sht bo'lagini oldi.", answers: ["أَخَذَتْ تْشُوسَاكَا قِطْعَةَ لَحْمٍ."] },
      { prompt: "Tashqariga chiqish vaqti bo'ldi.", answers: ["إِنَّهُ وَقْتُ الْخُرُوجِ."] },
      { prompt: "Men senga (erkak) go'sht bo'lagini olib kelaman, keyin biz chiqamiz.", answers: ["سَأُحْضِرُ لَكَ قِطْعَةَ لَحْمٍ ثُمَّ نَخْرُجُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men pultni topdim.", answers: ["وَجَدْتُ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Tom (erkak) asboblar sumkasini topdi.", answers: ["وَجَدَ تُوم حَقِيبَةَ الْأَدَوَاتِ."] },
      { prompt: "Chusaka (ayol) go'sht bo'lagini topdi.", answers: ["وَجَدَتْ تْشُوسَاكَا قِطْعَةَ لَحْمٍ."] },
      { prompt: "Sen (erkak) meni qanday topding?", answers: ["كَيْفَ وَجَدْتَنِي؟"] },
      { prompt: "Siz (ko'plik) Nolikni qayerda topdingiz?", answers: ["أَيْنَ وَجَدْتُمْ نُولِيكْ؟"] },
      { prompt: "Biz ularni (erkaklar) karavot ostida topdik.", answers: ["وَجَدْنَاهُمْ تَحْتَ السَّرِيرِ."] },
      { prompt: "Men seni (ayol) hech qayerda topa olmadim.", answers: ["لَمْ أَجِدْكِ فِي أَيِّ مَكَانٍ."] },
      { prompt: "Ertaga ular (erkaklar) pultni topishadi.", answers: ["سَيَجِدُونَ جِهَازَ التَّحَكُّمِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men yaxshilab qidirdim.", words: ["جَيِّدًا"], answers: ["بَحَثْتُ جَيِّدًا."] },
      { prompt: "Tom (erkak) yaxshilab qidirdi.", answers: ["بَحَثَ تُوم جَيِّدًا."] },
      { prompt: "Qidirdim, ammo afsuski topa olmadim.", answers: ["بَحَثْتُ لَكِنْ لِلْأَسَفِ لَمْ أَجِدْ."] },
      { prompt: "Biz karavot ostidagi o'yinchoqlarni yaxshilab qidirdik, ammo afsuski ularni topa olmaymiz.", answers: ["بَحَثْنَا عَنِ الْأَلْعَابِ تَحْتَ السَّرِيرِ جَيِّدًا لَكِنْ لِلْأَسَفِ لَا نَسْتَطِيعُ أَنْ نَجِدَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Telefonimda kamera bor.", answers: ["فِي هَاتِفِي الْمَحْمُولِ كَامِيرَا."] },
      { prompt: "Bu raqamli kamera.", answers: ["هَذِهِ كَامِيرَا رَقْمِيَّةٌ."] },
      { prompt: "Ekranda nuqta bor.", words: ["الشَّاشَةِ"], answers: ["عَلَى الشَّاشَةِ نُقْطَةٌ."] },
      { prompt: "Men mobil telefonda kamerani yoqaman.", answers: ["أُشَغِّلُ الْكَامِيرَا فِي الْهَاتِفِ الْمَحْمُولِ."] },
      { prompt: "Tomning mobil telefoni ekrani yorqin.", answers: ["شَاشَةُ هَاتِفِ تُوم الْمَحْمُولِ سَاطِعَةٌ."] },
      { prompt: "Biz Nolikni (erkak) raqamli kamera orqali ko'rdik.", words: ["مِنْ خِلَالِ"], answers: ["رَأَيْنَا نُولِيكْ مِنْ خِلَالِ كَامِيرَا رَقْمِيَّةٍ."] },
      { prompt: "Pultning nurini ko'rish uchun mobil telefondagi kamera orqali qarashingiz kerak.", answers: ["لِرُؤْيَةِ شُعَاعِ جِهَازِ التَّحَكُّمِ عَلَيْكُمْ بِالنَّظَرِ مِنْ خِلَالِ كَامِيرَا الْهَاتِفِ الْمَحْمُولِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu pultning old qismi.", words: ["مُقَدِّمَةُ"], answers: ["هَذِهِ مُقَدِّمَةُ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Televizorning old qismida ekran bor.", answers: ["فِي مُقَدِّمَةِ التِّلْفَازِ شَاشَةٌ."] },
      { prompt: "Tugmani bos (erkak), so'ng kamerani yoq (erkak).", words: ["ثُمَّ"], answers: ["اضْغَطِ الزِّرَّ ثُمَّ شَغِّلِ الْكَامِيرَا."] },
      { prompt: "Kamerani televizorga yo'naltir (erkak).", answers: ["وَجِّهِ الْكَامِيرَا نَحْوَ التِّلْفَازِ."] },
      { prompt: "Men pultni oynaga yo'naltirdim, so'ng tugmani bosdim.", answers: ["وَجَّهْتُ جِهَازَ التَّحَكُّمِ إِلَى مِرْآةٍ ثُمَّ ضَغَطْتُ الزِّرَّ."] }
    ]
  },
  {
    items: [
      { prompt: "Ekranda yorqin nuqta bor.", words: ["نُقْطَةٌ سَاطِعَةٌ"], answers: ["عَلَى الشَّاشَةِ نُقْطَةٌ سَاطِعَةٌ."] },
      { prompt: "Men yorqin nuqtani ko'rmayapman.", answers: ["لَا أَرَى نُقْطَةً سَاطِعَةً."] },
      { prompt: "Ertaga sen (ayol) ekranda yorqin nuqtani ko'rasan.", answers: ["سَتَرَيْنَ نُقْطَةً سَاطِعَةً عَلَى الشَّاشَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Pult ishlayapti.", words: ["يَعْمَلُ"], answers: ["جِهَازُ التَّحَكُّمِ يَعْمَلُ."] },
      { prompt: "Televizor ishlamayapti.", answers: ["التِّلْفَازُ لَا يَعْمَلُ."] },
      { prompt: "Kecha televizor ishladi.", answers: ["عَمِلَ التِّلْفَازُ أَمْسِ."] },
      { prompt: "Bu nuqta pult ishlayotganini anglatadi.", words: ["تَعْنِي"], answers: ["تَعْنِي هَذِهِ النُّقْطَةُ أَنَّ جِهَازَ التَّحَكُّمِ يَعْمَلُ."] },
      { prompt: "Bu shuni anglatadiki, kamera ishlayapti.", answers: ["هَذَا يَعْنِي أَنَّ الْكَامِيرَا تَعْمَلُ."] },
      { prompt: "Bu nuqta ekran ishlamayotganini anglatadi.", answers: ["تَعْنِي هَذِهِ النُّقْطَةُ أَنَّ الشَّاشَةَ لَا تَعْمَلُ."] },
      { prompt: "Nolikning (erkak) yashirinib qolgani pult yo'qolganini anglatmaydi.", answers: ["لَا يَعْنِي اخْتِبَاءُ نُولِيكْ أَنَّ جِهَازَ التَّحَكُّمِ مَفْقُودٌ."] },
      { prompt: "Agar nuqta ko'rinsa, bu shuni anglatadiki, pult ishlayapti, lekin televizor ishlamayapti.", answers: ["إِنْ ظَهَرَتْ نُقْطَةٌ فَهَذَا يَعْنِي أَنَّ جِهَازَ التَّحَكُّمِ يَعْمَلُ لَكِنَّ التِّلْفَازَ لَا يَعْمَلُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerda kutish mumkin emas.", words: ["لَا يُمْكِنُ"], answers: ["لَا يُمْكِنُ الِانْتِظَارُ هُنَا."] },
      { prompt: "Nurni ko'rib bo'lmaydi.", answers: ["لَا يُمْكِنُ رُؤْيَةُ الشُّعَاعِ."] },
      { prompt: "Pultni qaytarish mumkin.", answers: ["يُمْكِنُ إِعَادَةُ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Ularni yalang'och ko'z bilan ko'rib bo'lmaydi.", answers: ["لَا يُمْكِنُ رُؤْيَتُهَا بِالْعَيْنِ الْمُجَرَّدَةِ."] },
      { prompt: "Men yalang'och ko'z bilan hech narsa ko'rmayapman.", answers: ["لَا أَرَى شَيْئًا بِالْعَيْنِ الْمُجَرَّدَةِ."] },
      { prompt: "Yalang'och ko'z bilan Nolikni (erkak) ko'rish mumkin.", words: ["مِنَ الْمُمْكِنِ"], answers: ["مِنَ الْمُمْكِنِ رُؤْيَةُ نُولِيكْ بِالْعَيْنِ الْمُجَرَّدَةِ."] },
      { prompt: "Shuningdek, telefon bilan ham qarash mumkin.", answers: ["مِنَ الْمُمْكِنِ أَيْضًا النَّظَرُ بِالْهَاتِفِ."] },
      { prompt: "Kamera orqali buni ko'rish mumkin, lekin yalang'och ko'z bilan mumkin emas.", answers: ["مِنَ الْمُمْكِنِ رُؤْيَةُ هَذَا مِنْ خِلَالِ الْكَامِيرَا لَكِنْ لَا يُمْكِنُ بِالْعَيْنِ الْمُجَرَّدَةِ."] },
      { prompt: "Pult yalang'och ko'z bilan ko'rib bo'lmaydigan maxsus nur chiqaradi.", answers: ["إِنَّ جِهَازَ التَّحَكُّمِ يُصْدِرُ شُعَاعًا خَاصًّا لَا يُمْكِنُ رُؤْيَتُهُ بِالْعَيْنِ الْمُجَرَّدَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Oyna shu yerda.", words: ["الْمِرْآةُ"], answers: ["الْمِرْآةُ هُنَا."] },
      { prompt: "Karavot ostida oyna bor.", answers: ["تَحْتَ السَّرِيرِ مِرْآةٌ."] },
      { prompt: "Nur oynadan aks etadi.", answers: ["يَنْعَكِسُ الشُّعَاعُ عَلَى الْمِرْآةِ."] },
      { prompt: "Kecha oynada yorug'lik aks etdi.", words: ["انْعَكَسَ"], answers: ["انْعَكَسَ الضَّوْءُ عَلَى الْمِرْآةِ أَمْسِ."] },
      { prompt: "Pultni oynaga yo'naltiringlar.", answers: ["وَجِّهُوا جِهَازَ التَّحَكُّمِ إِلَى مِرْآةٍ."] },
      { prompt: "Nurlar telefon kamerasida aks etadi.", answers: ["تَنْعَكِسُ الْأَشِعَّةُ عَلَى كَامِيرَا الْهَاتِفِ."] },
      { prompt: "Karavot ostidagi oynada yorug'lik aks etmaydi.", answers: ["لَا يَنْعَكِسُ الضَّوْءُ عَلَى الْمِرْآةِ تَحْتَ السَّرِيرِ."] },
      { prompt: "Agar nurni oynaga yo'naltirsak, u aks etadi.", answers: ["إِنْ وَجَّهْنَا الشُّعَاعَ إِلَى الْمِرْآةِ فَسَيَنْعَكِسُ."] },
      { prompt: "Oyna orqali esa televizor ekranida yorug'lik aks etayotganini ko'rasizlar.", answers: ["وَمِنْ خِلَالِ الْمِرْآةِ سَتَرَوْنَ أَنَّ الضَّوْءَ يَنْعَكِسُ عَلَى شَاشَةِ التِّلْفَازِ."] },
      { prompt: "Bu shuni anglatadiki, pultning nuri xuddi oddiy yorug'lik kabi telefon ekranida aks etadi.", answers: ["هَذَا يَعْنِي أَنَّ شُعَاعَ جِهَازِ التَّحَكُّمِ يَنْعَكِسُ عَلَى شَاشَةِ الْهَاتِفِ كَمَا يَنْعَكِسُ الضَّوْءُ الطَّبِيعِيُّ."] }
    ]
  },
  {
    items: [
      { prompt: "Shuning uchun men kutaman.", words: ["لِذَا"], answers: ["لِذَا أَنْتَظِرُ."] },
      { prompt: "Shuning uchun Nolik (erkak) yashirindi.", answers: ["لِذَا اخْتَبَأَ نُولِيكْ."] },
      { prompt: "Ko'rinmas nur xuddi yorug'lik kabi aks etadi.", words: ["كَمَا"], answers: ["يَنْعَكِسُ الشُّعَاعُ غَيْرُ الْمَرْئِيِّ كَمَا يَنْعَكِسُ الضَّوْءُ."] },
      { prompt: "Sen (erkak) xuddi Tom kabi yashirinasan, shuning uchun men seni topa olmayman.", answers: ["تَخْتَبِئُ كَمَا يَخْتَبِئُ تُوم لِذَا لَا أَسْتَطِيعُ أَنْ أَجِدَكَ."] },
      { prompt: "Shuning uchun televizorning ovozini pult nurini oynaga yo'naltirib ham boshqarishingiz mumkin.", answers: ["لِذَا يُمْكِنُكُمُ التَّحَكُّمُ فِي صَوْتِ التِّلْفَازِ بِتَوْجِيهِ شُعَاعِ جِهَازِ التَّحَكُّمِ إِلَى الْمِرْآةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men senga (erkak) ishonaman.", answers: ["أُصَدِّقُكَ."] },
      { prompt: "Biz Tomga ishonamiz.", answers: ["نُصَدِّقُ تُوم."] },
      { prompt: "Sen (ayol) menga ishonmaysan.", answers: ["لَا تُصَدِّقِينَنِي."] },
      { prompt: "Siz (ko'plik) o'zingiz sinab ko'ring.", words: ["بِأَنْفُسِكُمْ"], answers: ["جَرِّبُوا بِأَنْفُسِكُمْ."] },
      { prompt: "Menga ishonmayapsizlarmi? O'zingiz kamerani yoqinglar.", answers: ["لَا تُصَدِّقُونَنِي؟ شَغِّلُوا الْكَامِيرَا بِأَنْفُسِكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Men pult qayerdaligini esladim.", words: ["تَذَكَّرْتُ"], answers: ["تَذَكَّرْتُ أَيْنَ جِهَازُ التَّحَكُّمِ."] },
      { prompt: "Tom (erkak) Nolikni esladi.", answers: ["تَذَكَّرَ تُوم نُولِيكْ."] },
      { prompt: "Sen (ayol) hech narsa eslamading.", answers: ["لَمْ تَتَذَكَّرِي شَيْئًا."] }
    ]
  },
  {
    items: [
      { prompt: "Pult bo'lmaganida, men televizorni boshqara olmasdim.", words: ["لَوْلَا"], answers: ["لَوْلَا جِهَازُ التَّحَكُّمِ لَمَا اسْتَطَعْتُ أَنْ أَتَحَكَّمَ فِي التِّلْفَازِ."] },
      { prompt: "Ko'zoynak bo'lmaganida, biz nuqtani ko'rmagan bo'lardik.", answers: ["لَوْلَا النَّظَّارَاتُ لَمَا رَأَيْنَا النُّقْطَةَ."] },
      { prompt: "Kamera bo'lmaganida, sen (erkak) nurni ko'rmagan bo'lar eding.", answers: ["لَوْلَا الْكَامِيرَا لَمَا رَأَيْتَ الشُّعَاعَ."] },
      { prompt: "Sen (erkak) bo'lmaganingda, men muammoga tushgan bo'lardim.", answers: ["لَوْلَاكَ لَكُنْتُ فِي وَرْطَةٍ."] },
      { prompt: "Sen (ayol) bo'lmaganingda, men muammoga tushgan bo'lardim.", answers: ["لَوْلَاكِ لَكُنْتُ فِي وَرْطَةٍ."] },
      { prompt: "Chusaka (ayol) bo'lmaganida, Nolik (erkak) yashirinmagan bo'lardi.", answers: ["لَوْلَا تْشُوسَاكَا لَمَا اخْتَبَأَ نُولِيكْ."] },
      { prompt: "Karavot ostidagi o'yinchoqlar bo'lmaganida, men pultni topgan bo'lardim.", answers: ["لَوْلَا الْأَلْعَابُ تَحْتَ السَّرِيرِ لَوَجَدْتُ جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Agar men pultni topsam edi, uni qaytargan bo'lardim.", words: ["لَوْ"], answers: ["لَوْ وَجَدْتُ جِهَازَ التَّحَكُّمِ لَأَعَدْتُهُ."] },
      { prompt: "Agar sen (erkak) bizga yordam bersang edi, biz pultni topgan bo'lardik.", answers: ["لَوْ سَاعَدْتَنَا لَوَجَدْنَا جِهَازَ التَّحَكُّمِ."] },
      { prompt: "Agar ular (erkaklar) kelishsa edi, Tom (erkak) ularni ko'rgan bo'lardi.", answers: ["لَوْ حَضَرُوا لَرَآهُمْ تُوم."] },
      { prompt: "Agar men senga (ayol) ishonsam edi, men kutgan bo'lardim.", answers: ["لَوْ صَدَّقْتُكِ لَانْتَظَرْتُ."] },
      { prompt: "Agar sen (ayol) kamerani yoqsang edi, nurni ko'rgan bo'lar eding.", answers: ["لَوْ شَغَّلْتِ الْكَامِيرَا لَرَأَيْتِ الشُّعَاعَ."] },
      { prompt: "Agar nuqta yorqin bo'lsa edi, biz uni ko'zoynaksiz ko'rgan bo'lardik.", answers: ["لَوْ كَانَتِ النُّقْطَةُ سَاطِعَةً لَرَأَيْنَاهَا مِنْ غَيْرِ نَظَّارَةٍ."] },
      { prompt: "Agar men tugmani bosmaganimda, televizor ishlamagan bo'lardi.", answers: ["لَوْ لَمْ أَضْغَطِ الزِّرَّ لَمَا عَمِلَ التِّلْفَازُ."] },
      { prompt: "Agar ular (erkaklar) kutmaganida, biz ularni topa olmagan bo'lardik.", answers: ["لَوْ لَمْ يَنْتَظِرُوا لَمَا وَجَدْنَاهُمْ."] },
      { prompt: "Agar xonada sochilib yotgan o'yinchoqlar bo'lmaganida, biz Nolikni (erkak) ko'zoynaksiz topgan bo'lardik.", answers: ["لَوْلَا الْأَلْعَابُ الْمُبَعْثَرَةُ فِي الْغُرْفَةِ لَوَجَدْنَا نُولِيكْ مِنْ غَيْرِ نَظَّارَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "O'yinchoqlar sochilib yotibdi.", words: ["مُبَعْثَرَةٌ"], answers: ["الْأَلْعَابُ مُبَعْثَرَةٌ."] },
      { prompt: "Karavot ostida sochilib yotgan o'yinchoqlar bor.", answers: ["تَحْتَ السَّرِيرِ أَلْعَابٌ مُبَعْثَرَةٌ."] },
      { prompt: "Sening (erkak) sochilib yotgan o'yinchoqlaring karavot ostida.", answers: ["أَلْعَابُكَ الْمُبَعْثَرَةُ تَحْتَ السَّرِيرِ."] },
      { prompt: "Nolik (erkak) sochilib yotgan o'yinchoqlar ichida yashirindi.", answers: ["اخْتَبَأَ نُولِيكْ بَيْنَ الْأَلْعَابِ الْمُبَعْثَرَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'yinchoqlarni yig'ishtirdim.", answers: ["رَتَّبْتُ الْأَلْعَابَ."] },
      { prompt: "Dastur tugadi.", words: ["انْتَهَى"], answers: ["انْتَهَى الْبَرْنَامَجُ."] },
      { prompt: "Tozalash vaqti bo'ldi.", words: ["وَقْتُ التَّنْظِيفِ"], answers: ["إِنَّهُ وَقْتُ التَّنْظِيفِ."] },
      { prompt: "Sen (erkak) xonani yig'ishtirdingmi?", answers: ["هَلْ رَتَّبْتَ الْغُرْفَةَ؟"] },
      { prompt: "Sen (erkak) tugatdingmi?", answers: ["هَلِ انْتَهَيْتَ؟"] },
      { prompt: "Dastur tugagach, men o'yinchoqlarni yig'ishtiraman.", answers: ["سَأُرَتِّبُ الْأَلْعَابَ عِنْدَمَا يَنْتَهِي الْبَرْنَامَجُ."] },
      { prompt: "Siz (ko'plik) tugatdingizlarmi? Endi tozalash vaqti.", answers: ["هَلِ انْتَهَيْتُمْ؟ إِنَّهُ وَقْتُ التَّنْظِيفِ."] },
      { prompt: "Nolik (erkak) yig'ishtirmadi, chunki dastur tugamadi.", answers: ["لَمْ يُرَتِّبْ نُولِيكْ لِأَنَّ الْبَرْنَامَجَ لَمْ يَنْتَهِ."] },
      { prompt: "Ertaga dastur tugagach, biz xonani tozalaymiz va o'yinchoqlarni yig'ishtiramiz.", answers: ["عِنْدَمَا يَنْتَهِي الْبَرْنَامَجُ غَدًا سَنُنَظِّفُ الْغُرْفَةَ وَنُرَتِّبُ الْأَلْعَابَ."] }
    ]
  },
  {
    items: [
      { prompt: "Biz pultdan chiqayotgan nurlarni qidiramiz.", words: ["الصَّادِرَةِ"], answers: ["نَبْحَثُ عَنِ الْأَشِعَّةِ الصَّادِرَةِ عَنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Men qurilmadan chiqayotgan nurni ko'ra olmayman.", words: ["الصَّادِرِ"], answers: ["لَا أَسْتَطِيعُ رُؤْيَةَ الشُّعَاعِ الصَّادِرِ عَنِ الْجِهَازِ."] },
      { prompt: "Nolik (erkak) pultdan chiqayotgan nurdan yashirindi.", words: ["الصَّادِرِ"], answers: ["اخْتَبَأَ نُولِيكْ مِنَ الشُّعَاعِ الصَّادِرِ عَنْ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Kamerani yoqinglar, shunda dioddan chiqayotgan nurni ko'rasizlar.", words: ["الصَّادِرَ"], answers: ["شَغِّلُوا الْكَامِيرَا لِتَرَوُا الشُّعَاعَ الصَّادِرَ عَنِ الْمُوَحِّدِ."] }
    ]
  },
  {
    items: [
      { prompt: "Pultda ko'p tugma bor.", words: ["أَزْرَارٌ"], answers: ["فِي جِهَازِ التَّحَكُّمِ أَزْرَارٌ كَثِيرَةٌ."] },
      { prompt: "Pultdagi hamma tugmalar tiqilib qoldi.", words: ["أَزْرَارِ"], answers: ["عَلِقَتْ جَمِيعُ أَزْرَارِ جِهَازِ التَّحَكُّمِ."] },
      { prompt: "Tom, televizor tugmalaridan birini bos.", words: ["أَحَدِ", "أَزْرَارِ"], answers: ["يَا تُوم، اضْغَطْ عَلَى أَحَدِ أَزْرَارِ التِّلْفَازِ."] },
      { prompt: "Sen (erkak) tugmalardan istalgan birini bos.", words: ["الْأَزْرَارِ"], answers: ["اضْغَطْ أَيَّ زِرٍّ مِنَ الْأَزْرَارِ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
