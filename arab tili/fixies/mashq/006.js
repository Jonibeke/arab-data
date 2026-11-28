const mashq = [
  {
    items: [
      { prompt: "Soch quritgich qayerda?", words: ["مُجَفِّفُ الشَّعْرِ"], answers: ["أَيْنَ مُجَفِّفُ الشَّعْرِ؟"] },
      { prompt: "Soch quritgich yangi va kichik.", words: ["مُجَفِّفُ الشَّعْرِ"], answers: ["مُجَفِّفُ الشَّعْرِ جَدِيدٌ وَصَغِيرٌ."] },
      { prompt: "Onam soch quritgichni oldi.", words: ["مُجَفِّفُ الشَّعْرِ"], answers: ["أَخَذَتْ أُمِّي مُجَفِّفَ الشَّعْرِ."] },
      { prompt: "Men (erkak) uzun sochimni yuvdim.", words: ["شَعْرٌ"], answers: ["غَسَلْتُ شَعْرِي الطَّوِيلَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ajoyib fokus.", words: ["خُدْعَةٌ", "رَائِعٌ"], answers: ["هَذِهِ خُدْعَةٌ رَائِعَةٌ."] },
      { prompt: "Menda yangi fokus bor.", words: ["خُدْعَةٌ"], answers: ["لَدَيَّ خُدْعَةٌ جَدِيدَةٌ."] },
      { prompt: "Bu juda ajoyib narsa.", words: ["عَجِيبٌ"], answers: ["هَذَا شَيْءٌ عَجِيبٌ جِدًّا."] },
      { prompt: "Bu fokus rostdan ham ajoyib edi.", words: ["خُدْعَةٌ", "رَائِعٌ"], answers: ["كَانَتْ هَذِهِ الْخُدْعَةُ رَائِعَةً حَقًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) uni (darsni) o'rgandim.", words: ["تَعَلَّمَ"], answers: ["تَعَلَّمْتُهُ."] },
      { prompt: "Sen (erkak) uni (darsni) o'rgandingmi?", words: ["تَعَلَّمَ"], answers: ["هَلْ تَعَلَّمْتَهُ؟"] },
      { prompt: "Sen (ayol) uni (darsni) o'rgandingmi?", words: ["تَعَلَّمَ"], answers: ["هَلْ تَعَلَّمْتِهِ؟"] },
      { prompt: "Biz uni (darsni) tez o'rgandik.", words: ["تَعَلَّمَ"], answers: ["تَعَلَّمْنَاهُ بِسُرْعَةٍ."] },
      { prompt: "Ular (erkaklar) uni (darsni) kecha o'rgandilar.", words: ["تَعَلَّمَ"], answers: ["تَعَلَّمُوهُ أَمْسِ."] },
      { prompt: "Sen (erkak) uni (kitobni) kecha ko'rdingmi?", answers: ["هَلْ رَأَيْتَهُ أَمْسِ؟"] },
      { prompt: "Ko'rdingmi (ayol)? U (erkak) uni (darsni) o'rgandi.", words: ["تَعَلَّمَ"], answers: ["أَرَأَيْتِ؟ تَعَلَّمَهُ."] },
      { prompt: "Sen (ayol) uni (darsni) maktabda o'rgandingmi?", words: ["تَعَلَّمَ"], answers: ["هَلْ تَعَلَّمْتِهِ فِي الْمَدْرَسَةِ؟"] }
    ]
  },
  {
    instruction: "«لَيْسَ» yoki «لَيْسَتْ» bilan inkor gapini tuzing.",
    items: [
      { prompt: "Bu kitob emas.", answers: ["هَذَا لَيْسَ كِتَابًا."] },
      { prompt: "Bu mening qalamim emas.", answers: ["هَذَا لَيْسَ قَلَمِي."] },
      { prompt: "Tom (erkak) uyda emas.", answers: ["لَيْسَ تُومُ فِي الْبَيْتِ."] },
      { prompt: "Simka (ayol) uyda emas.", answers: ["لَيْسَتْ سِيمْكَا فِي الْبَيْتِ."] },
      { prompt: "Bu fokus emas.", words: ["خُدْعَةٌ"], answers: ["هَذِهِ لَيْسَتْ خُدْعَةً."] },
      { prompt: "Ular (erkaklar) bu yerda emas.", answers: ["لَيْسُوا هُنَا."] },
      { prompt: "Biz tayyor emasmiz.", answers: ["لَسْنَا جَاهِزِينَ."] },
      { prompt: "Men (erkak) kecha uyda emas edim.", answers: ["لَمْ أَكُنْ فِي الْبَيْتِ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Geliy gaz.", words: ["الْهِلْيُومُ", "غَازٌ"], answers: ["الْهِلْيُومُ غَازٌ."] },
      { prompt: "Bu gaz juda yengil.", words: ["غَازٌ", "خَفِيفٌ"], answers: ["هَذَا الْغَازُ خَفِيفٌ جِدًّا."] },
      { prompt: "Geliy nima degani?", words: ["الْهِلْيُومُ", "مَعْنًى"], answers: ["مَا مَعْنَى الْهِلْيُومِ؟"] },
      { prompt: "Bu so'z nima degani?", words: ["مَعْنًى"], answers: ["مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Shar katta.", words: ["النَّفَّاخَةُ"], answers: ["النَّفَّاخَةُ كَبِيرَةٌ."] },
      { prompt: "Menda qizil shar bor.", words: ["النَّفَّاخَةُ"], answers: ["لَدَيَّ نَفَّاخَةٌ حَمْرَاءُ."] },
      { prompt: "Tom (erkak) koptokni uloqtirdi.", words: ["كُرَةٌ"], answers: ["رَمَى تُومُ الْكُرَةَ."] }
    ]
  },
  {
    instruction: "Ish bajaruvchisi aytilmagan, majhul nisbatdagi gap tuzing.",
    items: [
      { prompt: "Shar geliy bilan to'ldiriladi.", words: ["النَّفَّاخَةُ", "الْهِلْيُومُ"], answers: ["تُمْلَأُ النَّفَّاخَةُ بِالْهِلْيُومِ."] },
      { prompt: "Stakan suv bilan to'ldiriladi.", answers: ["يُمْلَأُ الْكُوبُ بِالْمَاءِ."] },
      { prompt: "Kalit shu yerga qo'yiladi.", answers: ["يُوضَعُ الْمِفْتَاحُ هُنَا."] },
      { prompt: "Koptok stol ustiga qo'yiladi.", words: ["كُرَةٌ"], answers: ["تُوضَعُ الْكُرَةُ عَلَى الطَّاوِلَةِ."] },
      { prompt: "Soch quritgich shkafga qo'yiladi.", words: ["مُجَفِّفُ الشَّعْرِ"], answers: ["يُوضَعُ مُجَفِّفُ الشَّعْرِ فِي الْخِزَانَةِ."] },
      { prompt: "Idishlar mashinaga qo'yiladi.", answers: ["تُوضَعُ الْأَطْبَاقُ فِي الْآلَةِ."] },
      { prompt: "Sharlar geliy bilan to'ldiriladi.", words: ["الْهِلْيُومُ"], answers: ["تُمْلَأُ النَّفَّاخَاتُ بِالْهِلْيُومِ."] },
      { prompt: "Bu quti qayerga qo'yiladi?", answers: ["أَيْنَ يُوضَعُ هَذَا الصُّنْدُوقُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Shar yuqoriga ko'tariladi.", words: ["تَعْلُو"], answers: ["تَعْلُو النَّفَّاخَةُ."] },
      { prompt: "Koptok yuqoriga ko'tarildi.", words: ["عَلَا"], answers: ["عَلَتِ الْكُرَةُ."] },
      { prompt: "Geliy bilan to'ldirilgan shar yuqoriga ko'tariladi.", words: ["تَعْلُو", "الْهِلْيُومُ"], answers: ["تَعْلُو النَّفَّاخَةُ الْمَمْلُوءَةُ بِالْهِلْيُومِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menimcha, u (erkak) uyda.", words: ["أَرَى"], answers: ["فِيمَا أَرَى هُوَ فِي الْبَيْتِ."] },
      { prompt: "Menimcha, bu yerda hech kim yo'q.", words: ["أَرَى"], answers: ["فِيمَا أَرَى لَيْسَ هُنَا أَحَدٌ."] },
      { prompt: "Oldin muzlatgichni kim ko'rmagan?", words: ["قَبْلُ"], answers: ["مَنْ لَمْ يَرَ ثَلَّاجَةً مِنْ قَبْلُ؟"] },
      { prompt: "Bunday sharni oldin kim ko'rmagan?", words: ["النَّفَّاخَةُ", "قَبْلُ"], answers: ["مَنْ لَمْ يَرَ نَفَّاخَةً كَهَذِهِ مِنْ قَبْلُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Shar uchyapti.", words: ["تَطِيرُ"], answers: ["النَّفَّاخَةُ تَطِيرُ."] },
      { prompt: "Qushlar uchadi.", words: ["طَارَ"], answers: ["الطُّيُورُ تَطِيرُ."] },
      { prompt: "Men (erkak) uchishni xohlayman.", words: ["طَارَ"], answers: ["أُرِيدُ أَنْ أَطِيرَ."] },
      { prompt: "Uchish juda zo'r.", words: ["طَيَرَانٌ"], answers: ["الطَّيَرَانُ رَائِعٌ جِدًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Biz pastga tushyapmiz.", words: ["نَهْبِطُ"], answers: ["نَحْنُ نَهْبِطُ."] },
      { prompt: "U (erkak) zinadan pastga tushdi.", words: ["نَزَلَ"], answers: ["نَزَلَ مِنَ السُّلَّمِ."] },
      { prompt: "Men (erkak) ertaga pastga tushaman.", words: ["نَزَلَ"], answers: ["سَأَنْزِلُ غَدًا."] },
      { prompt: "Men (erkak) uni (sharni) pastga tushiraman.", words: ["أَنْزَلَ"], answers: ["سَأُنْزِلُهَا."] },
      { prompt: "Biz uni (sharni) qanday pastga tushiramiz?", words: ["أَنْزَلَ"], answers: ["كَيْفَ سَنُنْزِلُهَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Soch quritgichni olib kel (erkak).", words: ["أَحْضِرْ", "مُجَفِّفُ الشَّعْرِ"], answers: ["أَحْضِرْ مُجَفِّفَ الشَّعْرِ."] },
      { prompt: "Qalamni olib kel (ayol).", words: ["أَحْضِرْ"], answers: ["أَحْضِرِي الْقَلَمَ."] },
      { prompt: "Koptokni stol ustiga qo'y (erkak).", words: ["ضَعْ", "كُرَةٌ"], answers: ["ضَعِ الْكُرَةَ عَلَى الطَّاوِلَةِ."] },
      { prompt: "Kitobni shu yerga qo'y (ayol).", words: ["ضَعْ"], answers: ["ضَعِي الْكِتَابَ هُنَا."] },
      { prompt: "Mashinani to'xtat (erkak)!", words: ["أَوْقِفْ"], answers: ["أَوْقِفِ السَّيَّارَةَ!"] },
      { prompt: "Uni (qurilmani) to'xtat (ayol).", words: ["أَوْقِفْ"], answers: ["أَوْقِفِيهِ."] },
      { prompt: "Soatni sozla (erkak).", words: ["اضْبِطْ"], answers: ["اضْبِطِ السَّاعَةَ."] },
      { prompt: "Menga suv ber (erkak).", words: ["أَعْطِ"], answers: ["أَعْطِنِي مَاءً."] }
    ]
  },
  {
    instruction: "«وَلِمَ» bilan savol tuzing.",
    items: [
      { prompt: "Nima uchun bu?", answers: ["وَلِمَ هَذَا؟"] },
      { prompt: "Nima uchun sen (erkak) bu yerdasan?", answers: ["وَلِمَ أَنْتَ هُنَا؟"] }
    ]
  },
  {
    instruction: "«حَتَّى» va mansub fe'l bilan maqsad bildiring («shunda», «-ish uchun»).",
    items: [
      { prompt: "Men (erkak) o'qiyman, shunda bilib olaman.", answers: ["أَقْرَأُ حَتَّى أَعْلَمَ."] },
      { prompt: "Qol (erkak), shunda men (erkak) sen bilan o'ynayman.", answers: ["ابْقَ حَتَّى أَلْعَبَ مَعَكَ."] },
      { prompt: "Men (erkak) eshikni ochaman, shunda sen (erkak) kira olasan.", answers: ["أَفْتَحُ الْبَابَ حَتَّى تَدْخُلَ."] },
      { prompt: "Biz kutamiz, shunda u (ayol) keladi.", answers: ["نَنْتَظِرُ حَتَّى تَأْتِيَ."] },
      { prompt: "Kut (ayol), shunda biz birga ketamiz.", answers: ["انْتَظِرِي حَتَّى نَذْهَبَ مَعًا."] },
      { prompt: "Biz kech qolmaslik uchun erta ketdik.", answers: ["ذَهَبْنَا مُبَكِّرًا حَتَّى لَا نَتَأَخَّرَ."] },
      { prompt: "Men (erkak) sening (erkak) isming yozaman, shunda unutmaysan.", answers: ["سَأَكْتُبُ اسْمَكَ حَتَّى لَا تَنْسَى."] },
      { prompt: "Men (erkak) kitob olib kelaman, shunda sen (erkak) o'qiy olasan.", words: ["اسْتَطَاعَ"], answers: ["سَأُحْضِرُ كِتَابًا حَتَّى تَسْتَطِيعَ أَنْ تَقْرَأَ."] },
      { prompt: "Men (erkak) yuqoriga chiqdim, shunda ular (erkaklar) meni ko'rishdi.", answers: ["صَعِدْتُ حَتَّى يَرَوْنِي."] },
      { prompt: "Biz ularga (erkaklar) yordam beramiz, shunda ular osilib qolishmaydi.", words: ["عَلِقَ"], answers: ["سَنُسَاعِدُهُمْ حَتَّى لَا يَعْلَقُوا."] }
    ]
  },
  {
    instruction: "«أَرَى» (ko'rsatmoq) fe'lining mos shaklidan foydalaning.",
    items: [
      { prompt: "Menga fokusingni ko'rsat (erkak).", words: ["خُدْعَةٌ"], answers: ["أَرِنِي خُدْعَتَكَ."] },
      { prompt: "Menga ko'rsat (ayol).", answers: ["أَرِينِي."] },
      { prompt: "Men (erkak) senga (erkak) fokus ko'rsataman.", words: ["خُدْعَةٌ"], answers: ["سَأُرِيكَ خُدْعَةً."] },
      { prompt: "U (erkak) menga uyini ko'rsatdi.", answers: ["أَرَانِي بَيْتَهُ."] },
      { prompt: "Men (erkak) unga (erkak) kitobni ko'rsatayotgan edim.", answers: ["كُنْتُ أُرِيهِ الْكِتَابَ."] }
    ]
  },
  {
    instruction: "«يُمْكِنُ» va olmosh qo'shimchasi bilan gap tuzing.",
    items: [
      { prompt: "Men (erkak) o'ynay olaman.", answers: ["يُمْكِنُنِي أَنْ أَلْعَبَ."] },
      { prompt: "Sen (erkak) kirishing mumkin.", answers: ["يُمْكِنُكَ أَنْ تَدْخُلَ."] },
      { prompt: "Sen (ayol) kelishing mumkin.", answers: ["يُمْكِنُكِ أَنْ تَأْتِيَ."] },
      { prompt: "U (erkak) kutishi mumkin.", answers: ["يُمْكِنُهُ أَنْ يَنْتَظِرَ."] },
      { prompt: "U (ayol) bizga yordam berishi mumkin.", answers: ["يُمْكِنُهَا أَنْ تُسَاعِدَنَا."] },
      { prompt: "Biz bu yerda o'ynasak bo'ladimi?", answers: ["هَلْ يُمْكِنُنَا أَنْ نَلْعَبَ هُنَا؟"] },
      { prompt: "Ular (erkaklar) ertaga kelishlari mumkin.", answers: ["يُمْكِنُهُمْ أَنْ يَأْتُوا غَدًا."] },
      { prompt: "Sizlar (erkaklar) men bilan kelishingiz mumkin.", answers: ["يُمْكِنُكُمْ أَنْ تَأْتُوا مَعِي."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) soch quritgichni ishlataman.", words: ["اسْتَعْمَلَ", "مُجَفِّفُ الشَّعْرِ"], answers: ["أَسْتَعْمِلُ مُجَفِّفَ الشَّعْرِ."] },
      { prompt: "Ular (erkaklar) bu qurilmani har kuni ishlatishadi.", words: ["اسْتَعْمَلَ"], answers: ["يَسْتَعْمِلُونَ هَذَا الْجِهَازَ كُلَّ يَوْمٍ."] },
      { prompt: "Soch quritgichni ishlatsak bo'ladimi?", words: ["اسْتِعْمَالٌ", "مُجَفِّفُ الشَّعْرِ"], answers: ["هَلْ يُمْكِنُنَا اسْتِعْمَالُ مُجَفِّفِ الشَّعْرِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu foydali ixtiro.", words: ["اخْتِرَاعٌ", "مُفِيدٌ"], answers: ["هَذَا اخْتِرَاعٌ مُفِيدٌ."] },
      { prompt: "Bu juda sodda ixtiro.", words: ["اخْتِرَاعٌ", "بَسِيطٌ"], answers: ["هَذَا اخْتِرَاعٌ بَسِيطٌ جِدًّا."] },
      { prompt: "Bu kitob foydali va sodda.", words: ["مُفِيدٌ", "بَسِيطٌ"], answers: ["هَذَا الْكِتَابُ مُفِيدٌ وَبَسِيطٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Xonada ventilyator bor.", words: ["مِرْوَحَةٌ"], answers: ["فِي الْغُرْفَةِ مِرْوَحَةٌ."] },
      { prompt: "Tom (erkak) mashina oldida turibdi.", words: ["أَمَامَ"], answers: ["تُومُ أَمَامَ السَّيَّارَةِ."] },
      { prompt: "Ventilyator havoni oldinga haydaydi.", words: ["مِرْوَحَةٌ", "دَفَعَ"], answers: ["تَدْفَعُ الْمِرْوَحَةُ الْهَوَاءَ إِلَى الْأَمَامِ."] }
    ]
  },
  {
    items: [
      { prompt: "Suv qizidi.", words: ["سَخَنَ"], answers: ["سَخَنَ الْمَاءُ."] },
      { prompt: "Men (erkak) suvni isitaman.", words: ["سَخَّنَ"], answers: ["أُسَخِّنُ الْمَاءَ."] },
      { prompt: "Onam ovqatni isitdi.", words: ["سَخَّنَ"], answers: ["سَخَّنَتْ أُمِّي الطَّعَامَ."] },
      { prompt: "Bu choynak suvni isitish uchun.", words: ["تَسْخِينٌ"], answers: ["هَذَا الْإِبْرِيقُ لِتَسْخِينِ الْمَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Soch quritgich ichida elektr spirali bor.", words: ["وَشِيعَةٌ كَهْرَبَائِيَّةٌ"], answers: ["فِي مُجَفِّفِ الشَّعْرِ وَشِيعَةٌ كَهْرَبَائِيَّةٌ."] },
      { prompt: "Elektr spirali qiziydi.", words: ["وَشِيعَةٌ كَهْرَبَائِيَّةٌ"], answers: ["تَسْخُنُ الْوَشِيعَةُ الْكَهْرَبَائِيَّةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Quvurdan o'tayotgan suv issiq.", words: ["مَارٌّ"], answers: ["الْمَاءُ الْمَارُّ فِي الْأُنْبُوبِ سَاخِنٌ."] },
      { prompt: "Men (erkak) ko'chadan o'tayotgan mashinani ko'rdim.", words: ["مَارٌّ"], answers: ["رَأَيْتُ السَّيَّارَةَ الْمَارَّةَ فِي الشَّارِعِ."] }
    ]
  },
  {
    items: [
      { prompt: "Kiyim quridi.", words: ["جَفَّ"], answers: ["جَفَّتِ الْمَلَابِسُ."] },
      { prompt: "Onam kiyimni quritdi.", words: ["جَفَّفَ"], answers: ["جَفَّفَتْ أُمِّي الْمَلَابِسَ."] },
      { prompt: "Soch quritgich sochni quritish uchun.", words: ["تَجْفِيفٌ", "مُجَفِّفُ الشَّعْرِ"], answers: ["مُجَفِّفُ الشَّعْرِ لِتَجْفِيفِ الشَّعْرِ."] },
      { prompt: "Issiq havo sochni tez quritadi.", words: ["جَفَّفَ"], answers: ["يُجَفِّفُ الْهَوَاءُ السَّاخِنُ الشَّعْرَ بِسُرْعَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Qurilmani yoq (erkak).", words: ["شَغَّلَ"], answers: ["شَغِّلِ الْجِهَازَ."] },
      { prompt: "Men (erkak) uni (soch quritgichni) yoqdim.", words: ["شَغَّلَ"], answers: ["شَغَّلْتُهُ."] },
      { prompt: "Qurilmani yoqish oson.", words: ["تَشْغِيلٌ"], answers: ["تَشْغِيلُ الْجِهَازِ سَهْلٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Kelish majburiy emas.", words: ["إِلْزَامِيٌّ"], answers: ["الْمَجِيءُ لَيْسَ إِلْزَامِيًّا."] },
      { prompt: "Bu dars majburiy.", words: ["إِلْزَامِيٌّ"], answers: ["هَذَا الدَّرْسُ إِلْزَامِيٌّ."] }
    ]
  },
  {
    instruction: "«مِنَ الْأَفْضَلِ أَنْ» bilan gap tuzing.",
    items: [
      { prompt: "Yaxshisi, sen (erkak) kut.", answers: ["مِنَ الْأَفْضَلِ أَنْ تَنْتَظِرَ."] },
      { prompt: "Yaxshisi, men (erkak) ketaman.", answers: ["مِنَ الْأَفْضَلِ أَنْ أَذْهَبَ."] },
      { prompt: "Yaxshisi, sen (ayol) uyda qol.", answers: ["مِنَ الْأَفْضَلِ أَنْ تَبْقَيْ فِي الْبَيْتِ."] },
      { prompt: "Yaxshisi, biz bugun ketmaylik.", answers: ["مِنَ الْأَفْضَلِ أَلَّا نَذْهَبَ الْيَوْمَ."] },
      { prompt: "Yaxshisi, ular (erkaklar) soch quritgichni yoqsinlar.", words: ["شَغَّلَ", "مُجَفِّفُ الشَّعْرِ"], answers: ["مِنَ الْأَفْضَلِ أَنْ يُشَغِّلُوا مُجَفِّفَ الشَّعْرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bunday holda men (erkak) kutaman.", words: ["عِنْدَئِذٍ"], answers: ["عِنْدَئِذٍ أَنْتَظِرُ."] },
      { prompt: "Agar u (erkak) kelmasa, bunday holda biz ketamiz.", words: ["عِنْدَئِذٍ"], answers: ["إِنْ لَمْ يَأْتِ فَعِنْدَئِذٍ سَنَذْهَبُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) sovuq havoga o'rganib qolganman.", words: ["مُعْتَادٌ"], answers: ["أَنَا مُعْتَادٌ عَلَى الْهَوَاءِ الْبَارِدِ."] },
      { prompt: "Biz bu ovozga o'rganib qolganmiz.", words: ["مُعْتَادٌ"], answers: ["نَحْنُ مُعْتَادُونَ عَلَى هَذَا الصَّوْتِ."] },
      { prompt: "U (ayol) erta turishga o'rganib qolgan.", words: ["مُعْتَادٌ"], answers: ["هِيَ مُعْتَادَةٌ عَلَى الِاسْتِيقَاظِ مُبَكِّرًا."] }
    ]
  },
  {
    items: [
      { prompt: "Havo oqimi kuchli.", words: ["تَيَّارُ الْهَوَاءِ"], answers: ["تَيَّارُ الْهَوَاءِ قَوِيٌّ."] },
      { prompt: "Koptokni havo oqimiga qo'y (erkak).", words: ["مَجْرَى الْهَوَاءِ", "ضَعْ"], answers: ["ضَعِ الْكُرَةَ فِي مَجْرَى الْهَوَاءِ."] },
      { prompt: "Shar havo oqimida uchyapti.", words: ["تَيَّارُ الْهَوَاءِ"], answers: ["النَّفَّاخَةُ تَطِيرُ فِي تَيَّارِ الْهَوَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening navbatim keldi.", words: ["حَانَ", "دَوْرٌ"], answers: ["حَانَ دَوْرِي."] },
      { prompt: "Sening (erkak) navbating keldi.", words: ["حَانَ", "دَوْرٌ"], answers: ["حَانَ دَوْرُكَ."] },
      { prompt: "Uning (ayol) uchish navbati keldi.", words: ["حَانَ", "دَوْرٌ"], answers: ["حَانَ دَوْرُهَا لِتَطِيرَ."] }
    ]
  },
  {
    items: [
      { prompt: "Biz yo'lga chiqdik.", words: ["انْطَلَقَ"], answers: ["انْطَلَقْنَا."] },
      { prompt: "Ular (erkaklar) ertalab yo'lga chiqdilar.", words: ["انْطَلَقَ"], answers: ["انْطَلَقُوا فِي الصَّبَاحِ."] },
      { prompt: "Poyezd soat sakkizda yo'lga chiqadi.", words: ["انْطَلَقَ"], answers: ["يَنْطَلِقُ الْقِطَارُ فِي السَّاعَةِ الثَّامِنَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Shift baland.", words: ["سَقْفٌ"], answers: ["السَّقْفُ عَالٍ."] },
      { prompt: "Shar shiftga yetdi.", words: ["سَقْفٌ"], answers: ["وَصَلَتِ النَّفَّاخَةُ إِلَى السَّقْفِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menda uzun ip bor.", words: ["خَيْطٌ"], answers: ["لَدَيَّ خَيْطٌ طَوِيلٌ."] },
      { prompt: "Men (erkak) ipni ushladim.", words: ["أَمْسَكَ", "خَيْطٌ"], answers: ["أَمْسَكْتُ بِالْخَيْطِ."] },
      { prompt: "Sharni ipdan ushla (erkak).", words: ["أَمْسَكَ", "خَيْطٌ"], answers: ["أَمْسِكْ بِالنَّفَّاخَةِ مِنَ الْخَيْطِ."] }
    ]
  },
  {
    items: [
      { prompt: "Uni (qurilmani) eng yuqori darajaga sozla (erkak).", words: ["اضْبِطْ"], answers: ["اضْبِطْهُ عَلَى أَعْلَى مَا يُمْكِنُ."] },
      { prompt: "Ovozni eng baland darajaga sozla (ayol).", words: ["اضْبِطْ"], answers: ["اضْبِطِي الصَّوْتَ عَلَى أَعْلَى مَا يُمْكِنُ."] },
      { prompt: "Biz uni (isitgichni) eng yuqori darajaga qo'ydik.", words: ["وَضَعَ"], answers: ["وَضَعْنَاهُ عَلَى أَعْلَى مَا يُمْكِنُ."] }
    ]
  },
  {
    instruction: "«إِيَّا» va olmosh bilan gap tuzing.",
    items: [
      { prompt: "Uni (kitobni) menga ber (erkak).", answers: ["أَعْطِنِي إِيَّاهُ."] },
      { prompt: "Uni (qalamni) bizga ber (ayol).", answers: ["أَعْطِينَا إِيَّاهُ."] },
      { prompt: "Uni (shirinlikni) menga ber (erkak).", answers: ["أَعْطِنِي إِيَّاهَا."] },
      { prompt: "Men (erkak) uni (kitobni) senga (erkak) ertaga beraman.", answers: ["سَأُعْطِيكَ إِيَّاهُ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) uni pastga tushira olmayman.", words: ["اسْتَطَاعَ"], answers: ["لَا أَسْتَطِيعُ إِنْزَالَهُ."] },
      { prompt: "Men (erkak) o'ynay olmayman.", words: ["اسْتَطَاعَ"], answers: ["لَا أَسْتَطِيعُ أَنْ أَلْعَبَ."] },
      { prompt: "Sen (ayol) fokus qila olasanmi?", words: ["اسْتَطَاعَ", "خُدْعَةٌ"], answers: ["هَلْ تَسْتَطِيعِينَ عَمَلَ خُدْعَةٍ؟"] },
      { prompt: "Sen (erkak) bizga yordam bera olasanmi?", words: ["اسْتَطَاعَ"], answers: ["هَلْ تَسْتَطِيعُ أَنْ تُسَاعِدَنَا؟"] },
      { prompt: "U (erkak) ertaga kela olmaydi.", words: ["اسْتَطَاعَ"], answers: ["لَنْ يَسْتَطِيعَ أَنْ يَأْتِيَ غَدًا."] },
      { prompt: "Ular (erkaklar) shiftga chiqa olmadilar.", words: ["اسْتَطَاعَ", "سَقْفٌ"], answers: ["لَمْ يَسْتَطِيعُوا الصُّعُودَ إِلَى السَّقْفِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) qancha tortasan?", words: ["يَزِنُ"], answers: ["كَمْ تَزِنُ؟"] },
      { prompt: "Bu qutining vazni besh kilo.", words: ["يَزِنُ"], answers: ["يَزِنُ هَذَا الصُّنْدُوقُ خَمْسَةَ كِيلُوغْرَامَاتٍ."] },
      { prompt: "Men (erkak) deyarli ko'ra olmayman.", words: ["كَادَ"], answers: ["لَا أَكَادُ أَرَى."] },
      { prompt: "U (ayol) deyarli gapirmaydi.", words: ["كَادَ"], answers: ["لَا تَكَادُ تَتَكَلَّمُ."] },
      { prompt: "Shar deyarli hech narsa tortmaydi.", words: ["يَزِنُ", "كَادَ"], answers: ["النَّفَّاخَةُ لَا تَكَادُ تَزِنُ شَيْئًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu quti og'irroq.", words: ["أَثْقَلُ"], answers: ["هَذَا الصُّنْدُوقُ أَثْقَلُ."] },
      { prompt: "Tom (erkak) mendan og'irroq.", words: ["أَثْقَلُ"], answers: ["تُومُ أَثْقَلُ مِنِّي."] },
      { prompt: "Bu kitob undan yaxshiroq.", words: ["أَفْضَلُ"], answers: ["هَذَا الْكِتَابُ أَفْضَلُ مِنْ ذَلِكَ."] },
      { prompt: "Geliy havodan yengilroq.", words: ["الْهِلْيُومُ", "خَفِيفٌ"], answers: ["الْهِلْيُومُ أَخَفُّ مِنَ الْهَوَاءِ."] },
      { prompt: "Men (erkak) og'irroq bo'ldim.", words: ["أَصْبَحَ", "أَثْقَلُ"], answers: ["أَصْبَحْتُ أَثْقَلَ."] },
      { prompt: "Biz kuchliroq bo'lib qoldik.", words: ["أَصْبَحَ"], answers: ["أَصْبَحْنَا أَقْوَى."] },
      { prompt: "Shar og'irroq bo'lib qoldi.", words: ["أَصْبَحَ", "أَثْقَلُ"], answers: ["أَصْبَحَتِ النَّفَّاخَةُ أَثْقَلَ."] },
      { prompt: "Men (erkak) og'irroq bo'lgunimcha kutaman.", words: ["أَثْقَلُ"], answers: ["أَنْتَظِرُ حَتَّى أُصْبِحَ أَثْقَلَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) bilmayman.", words: ["أَدْرِي"], answers: ["لَا أَدْرِي."] },
      { prompt: "Men (erkak) u (erkak) qayerda ekanini bilmayman.", words: ["أَدْرِي"], answers: ["لَا أَدْرِي أَيْنَ هُوَ."] },
      { prompt: "Unda nima qilamiz?", words: ["إِذَنْ"], answers: ["إِذَنْ مَاذَا نَفْعَلُ؟"] },
      { prompt: "Unda bor (ayol).", words: ["إِذَنْ"], answers: ["إِذَنْ اذْهَبِي."] }
    ]
  },
  {
    items: [
      { prompt: "Mening opam shu yerda.", words: ["أُخْتٌ"], answers: ["أُخْتِي هُنَا."] },
      { prompt: "Men (erkak) ketishim kerak.", words: ["يَجِبُ"], answers: ["يَجِبُ أَنْ أَذْهَبَ."] },
      { prompt: "Sen (erkak) bilishing kerak.", words: ["يَجِبُ"], answers: ["يَجِبُ أَنْ تَعْلَمَ."] },
      { prompt: "Men (erkak) nima qilish kerakligini bilmayman.", words: ["يَجِبُ"], answers: ["لَا أَعْلَمُ مَا يَجِبُ فِعْلُهُ."] },
      { prompt: "Opam bizga nima qilish kerakligini aytadi.", words: ["أُخْتٌ", "يَجِبُ"], answers: ["سَتُخْبِرُنَا أُخْتِي بِمَا يَجِبُ فِعْلُهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Uyda nima bo'lyapti?", words: ["يَجْرِي"], answers: ["مَا الَّذِي يَجْرِي فِي الْبَيْتِ؟"] },
      { prompt: "Bu yerda nima bo'lyapti?", words: ["يَجْرِي"], answers: ["مَا الَّذِي يَجْرِي هُنَا؟"] },
      { prompt: "Men (erkak) nima bo'layotganini tushunmayapman.", words: ["يَجْرِي"], answers: ["لَا أَفْهَمُ مَا الَّذِي يَجْرِي."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) uyga yetib keldim.", words: ["وَصَلَ"], answers: ["وَصَلْتُ إِلَى الْبَيْتِ."] },
      { prompt: "Xat ertaga yetib keladi.", words: ["وَصَلَ"], answers: ["سَتَصِلُ الرِّسَالَةُ غَدًا."] },
      { prompt: "Biz shiftga yetib bordik.", words: ["وَصَلَ", "سَقْفٌ"], answers: ["وَصَلْنَا إِلَى السَّقْفِ."] }
    ]
  },
  {
    instruction: "«كَانَ» va hozirgi zamon fe'li bilan davomli o'tgan zamon, «فَ» bilan natija bildiring.",
    items: [
      { prompt: "Men (erkak) o'ynayotgan edim, shunda yiqildim.", answers: ["كُنْتُ أَلْعَبُ فَسَقَطْتُ."] },
      { prompt: "Biz kutayotgan edik, shunda u (erkak) keldi.", answers: ["كُنَّا نَنْتَظِرُ فَجَاءَ."] },
      { prompt: "Sen (erkak) uxlayotgan eding, shunda men (erkak) ketdim.", answers: ["كُنْتَ تَنَامُ فَذَهَبْتُ."] },
      { prompt: "Men (erkak) unga (ayol) fokus ko'rsatayotgan edim, shu tariqa shiftga chiqib qoldim.", words: ["خُدْعَةٌ", "سَقْفٌ"], answers: ["كُنْتُ أُرِيهَا خُدْعَةً فَوَصَلْتُ إِلَى السَّقْفِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu juda kulgili.", words: ["مُضْحِكٌ"], answers: ["هَذَا مُضْحِكٌ جِدًّا."] },
      { prompt: "Bu fokus kulgili.", words: ["مُضْحِكٌ", "خُدْعَةٌ"], answers: ["هَذِهِ الْخُدْعَةُ مُضْحِكَةٌ."] },
      { prompt: "Tom (erkak) kulgili hikoya aytdi.", words: ["مُضْحِكٌ"], answers: ["حَكَى تُومُ قِصَّةً مُضْحِكَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) shiftda osilib qoldim.", words: ["عَلِقَ", "سَقْفٌ"], answers: ["عَلِقْتُ بِالسَّقْفِ."] },
      { prompt: "Sharlar shiftda osilib qoldi.", words: ["عَلِقَ", "سَقْفٌ"], answers: ["عَلِقَتِ النَّفَّاخَاتُ بِالسَّقْفِ."] },
      { prompt: "Biz osilib qolamiz va tusha olmaymiz.", words: ["عَلِقَ"], answers: ["سَنَعْلَقُ وَلَنْ نَسْتَطِيعَ النُّزُولَ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga supurgi kerak.", words: ["مِكْنَسَةٌ"], answers: ["أَحْتَاجُ إِلَى مِكْنَسَةٍ."] },
      { prompt: "Shvabra qayerda?", words: ["مِمْسَحَةٌ"], answers: ["أَيْنَ الْمِمْسَحَةُ؟"] },
      { prompt: "Onam supurgi yoki shvabra bilan tozaladi.", words: ["مِكْنَسَةٌ", "مِمْسَحَةٌ"], answers: ["نَظَّفَتْ أُمِّي بِمِكْنَسَةٍ أَوْ بِمِمْسَحَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Ba'zan men (erkak) kech uxlayman.", words: ["أَحْيَانًا"], answers: ["أَحْيَانًا أَنَامُ مُتَأَخِّرًا."] },
      { prompt: "Ba'zan odamlar kech qolishadi.", words: ["فِي بَعْضِ الْأَحْيَانِ"], answers: ["فِي بَعْضِ الْأَحْيَانِ يَتَأَخَّرُ الْبَشَرُ."] },
      { prompt: "Ba'zan biz shu yerda o'ynaymiz.", words: ["فِي بَعْضِ الْأَحْيَانِ"], answers: ["فِي بَعْضِ الْأَحْيَانِ نَلْعَبُ هُنَا."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) topqirlik bilan o'ylaydi.", words: ["عَبْقَرِيَّةٌ"], answers: ["يُفَكِّرُ بِعَبْقَرِيَّةٍ."] },
      { prompt: "Sening (erkak) fikringda topqirlik bor.", words: ["عَبْقَرِيَّةٌ"], answers: ["فِي فِكْرَتِكَ عَبْقَرِيَّةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy qurilma.", words: ["جِهَازٌ", "عَادِيٌّ"], answers: ["هَذَا جِهَازٌ عَادِيٌّ."] },
      { prompt: "Men (erkak) aqlli usul topdim.", words: ["ذَكِيٌّ"], answers: ["وَجَدْتُ طَرِيقَةً ذَكِيَّةً."] },
      { prompt: "Ular (erkaklar) aqlli usullarni topishadi.", words: ["طَرِيقٌ", "ذَكِيٌّ"], answers: ["يَجِدُونَ طُرُقًا ذَكِيَّةً."] },
      { prompt: "Biz oddiy qurilmadan foydalanishning aqlli usulini topdik.", words: ["ذَكِيٌّ", "عَادِيٌّ"], answers: ["وَجَدْنَا طَرِيقَةً ذَكِيَّةً لِاسْتِعْمَالِ جِهَازٍ عَادِيٍّ."] }
    ]
  },
  {
    items: [
      { prompt: "Kiyimda ho'l dog' bor.", words: ["بُقْعَةٌ", "مُبْتَلٌّ"], answers: ["عَلَى الْمَلَابِسِ بُقْعَةٌ مُبْتَلَّةٌ."] },
      { prompt: "Sening (erkak) kiyiming ho'l.", words: ["مُبْتَلٌّ"], answers: ["مَلَابِسُكَ مُبْتَلَّةٌ."] },
      { prompt: "Men (erkak) ho'l dog'ni quritdim.", words: ["بُقْعَةٌ", "مُبْتَلٌّ"], answers: ["جَفَّفْتُ الْبُقْعَةَ الْمُبْتَلَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Krujkada narx yorlig'i bor.", words: ["لَاصِقَةُ سِعْرٍ"], answers: ["عَلَى الْكُوبِ لَاصِقَةُ سِعْرٍ."] },
      { prompt: "Narx yorlig'ini olib tashlash oson.", words: ["إِزَالَةٌ", "لَاصِقَةُ سِعْرٍ"], answers: ["إِزَالَةُ لَاصِقَةِ السِّعْرِ سَهْلَةٌ."] },
      { prompt: "Men (erkak) yorliqni olib tashlay olmayman.", words: ["إِزَالَةٌ"], answers: ["لَا أَسْتَطِيعُ إِزَالَةَ اللَّاصِقَةِ."] },
      { prompt: "Men (erkak) yopishib qolgan narx yorlig'ini olib tashlashni xohlayman.", words: ["إِزَالَةٌ", "لَاصِقَةُ سِعْرٍ", "عَلِقَ"], answers: ["أُرِيدُ إِزَالَةَ لَاصِقَةِ سِعْرٍ عَالِقَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) yangi krujka sotib oldim.", words: ["اشْتَرَى", "كُوبٌ"], answers: ["اشْتَرَيْتُ كُوبًا جَدِيدًا."] },
      { prompt: "Onam menga krujka sotib oldi.", words: ["اشْتَرَى", "كُوبٌ"], answers: ["اشْتَرَتْ لِي أُمِّي كُوبًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu imkonsiz.", words: ["مُسْتَحِيلٌ"], answers: ["هَذَا مُسْتَحِيلٌ."] },
      { prompt: "Bu menga imkonsizdek tuyuldi.", words: ["بَدَا", "مُسْتَحِيلٌ"], answers: ["بَدَا لِي هَذَا مُسْتَحِيلًا."] },
      { prompt: "Uni (yorliqni) olib tashlash imkonsizdek tuyuldi.", words: ["بَدَا", "مُسْتَحِيلٌ"], answers: ["بَدَتْ إِزَالَتُهَا مُسْتَحِيلَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Sinab ko'ringlar (sizlar).", words: ["جَرِّبْ"], answers: ["جَرِّبُوا."] },
      { prompt: "Xonani isitishni sinab ko'r (erkak).", words: ["جَرِّبْ", "تَدْفِئَةٌ"], answers: ["جَرِّبْ تَدْفِئَةَ الْغُرْفَةِ."] },
      { prompt: "Suvni choynakda isitib ko'ringlar (sizlar).", words: ["جَرِّبْ", "تَدْفِئَةٌ"], answers: ["جَرِّبُوا تَدْفِئَةَ الْمَاءِ بِالْإِبْرِيقِ."] }
    ]
  },
  {
    items: [
      { prompt: "Yelim quridi.", words: ["الصَّمْغُ"], answers: ["جَفَّ الصَّمْغُ."] },
      { prompt: "Bu ish osonlashdi.", words: ["سَهُلَ"], answers: ["سَهُلَ هَذَا الْعَمَلُ."] },
      { prompt: "Yelim quriydi va uni olib tashlash osonlashadi.", words: ["الصَّمْغُ", "سَهُلَ"], answers: ["سَيَجِفُّ الصَّمْغُ وَسَتَسْهُلُ إِزَالَتُهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Shubhasiz, bu foydali.", words: ["لَا شَكَّ"], answers: ["لَا شَكَّ أَنَّ هَذَا مُفِيدٌ."] },
      { prompt: "Shubhasiz, u (ayol) uyda.", words: ["لَا شَكَّ"], answers: ["لَا شَكَّ أَنَّهَا فِي الْبَيْتِ."] },
      { prompt: "Shubhasiz, sen (erkak) yordam bera olasan.", words: ["لَا شَكَّ"], answers: ["لَا شَكَّ أَنَّكَ تَسْتَطِيعُ أَنْ تُسَاعِدَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) juda ehtiyotkor.", words: ["حَذِرٌ"], answers: ["تُومُ حَذِرٌ جِدًّا."] },
      { prompt: "Ehtiyotkor bo'l (ayol).", words: ["حَذِرٌ"], answers: ["كُونِي حَذِرَةً."] },
      { prompt: "Men (erkak) hamma narsani yaxshi ko'raman, ayniqsa shokoladni.", words: ["لَا سِيَّمَا"], answers: ["أُحِبُّ كُلَّ شَيْءٍ لَا سِيَّمَا الشُّوكُولَاتَةَ."] },
      { prompt: "Xavf hamma yerda bor, ayniqsa yo'lda.", words: ["لَا سِيَّمَا", "خَطَرٌ"], answers: ["الْخَطَرُ فِي كُلِّ مَكَانٍ لَا سِيَّمَا فِي الطَّرِيقِ."] }
    ]
  },
  {
    items: [
      { prompt: "Hammom qayerda?", words: ["حَمَّامٌ"], answers: ["أَيْنَ الْحَمَّامُ؟"] },
      { prompt: "Men (erkak) hammomda sochimni yuvdim.", words: ["حَمَّامٌ"], answers: ["غَسَلْتُ شَعْرِي فِي الْحَمَّامِ."] }
    ]
  },
  {
    instruction: "«إِذَا» bilan shart gapini tuzing, javob qismini «فَ» bilan boshlang.",
    items: [
      { prompt: "Agar Tom (erkak) uyga kirsa, biz ketamiz.", words: ["دَخَلَ"], answers: ["إِذَا دَخَلَ تُومُ الْبَيْتَ فَسَنَذْهَبُ."] },
      { prompt: "Agar ular (erkaklar) shu yerga kirishsa, biz ularga yordam beramiz.", words: ["دَخَلَ"], answers: ["إِذَا دَخَلُوا هُنَا فَسَنُسَاعِدُهُمْ."] },
      { prompt: "Agar sen (erkak) hammomga kirsang, ehtiyot bo'l.", words: ["دَخَلَ", "انْتَبَهَ"], answers: ["إِذَا دَخَلْتَ الْحَمَّامَ فَانْتَبِهْ."] },
      { prompt: "Agar suv xonaga kirsa, u yerda xavf bo'ladi.", words: ["دَخَلَ", "خَطَرٌ"], answers: ["إِذَا دَخَلَ الْمَاءُ الْغُرْفَةَ فَسَيَكُونُ هُنَاكَ خَطَرٌ."] },
      { prompt: "Agar Simka (ayol) xonaga kirsa, u (ayol) uni (erkak) ko'radi.", words: ["دَخَلَ"], answers: ["إِذَا دَخَلَتْ سِيمْكَا الْغُرْفَةَ فَسَتَرَاهُ."] },
      { prompt: "Agar suv soch quritgich ichiga kirsa, katta xavf bo'ladi.", words: ["دَخَلَ", "خَطَرٌ"], answers: ["إِذَا دَخَلَ الْمَاءُ إِلَى مُجَفِّفِ الشَّعْرِ فَسَيَكُونُ هُنَاكَ خَطَرٌ كَبِيرٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu katta xavf.", words: ["خَطَرٌ"], answers: ["هَذَا خَطَرٌ كَبِيرٌ."] },
      { prompt: "Men (erkak) kuchli elektr toki urishiga uchradim.", words: ["تَلَقِّي", "صَدْمَةٌ كَهْرَبَائِيَّةٌ", "عَنِيفٌ"], answers: ["تَلَقَّيْتُ صَدْمَةً كَهْرَبَائِيَّةً عَنِيفَةً."] },
      { prompt: "Soch quritgichda kuchli elektr toki urishi xavfi bor.", words: ["خَطَرٌ", "تَلَقِّي", "صَدْمَةٌ كَهْرَبَائِيَّةٌ"], answers: ["فِي مُجَفِّفِ الشَّعْرِ خَطَرُ تَلَقِّي صَدْمَةٍ كَهْرَبَائِيَّةٍ عَنِيفَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Sigaret sog'liqqa zarar qiladi.", words: ["ضَرَّ"], answers: ["التَّدْخِينُ يَضُرُّ بِالصِّحَّةِ."] },
      { prompt: "Shirinliklar tishlarga zarar qiladi.", words: ["ضَرَّ"], answers: ["الْحَلَوِيَّاتُ تَضُرُّ بِالْأَسْنَانِ."] },
      { prompt: "Namlik soch quritgichni buzadi.", words: ["أَفْسَدَ", "مُجَفِّفُ الشَّعْرِ"], answers: ["تُفْسِدُ الرُّطُوبَةُ مُجَفِّفَ الشَّعْرِ."] },
      { prompt: "Bu sizlarga (erkaklar) zarar qilmaydi.", words: ["ضَرَّ"], answers: ["لَا يَضُرُّكُمْ هَذَا."] },
      { prompt: "Qattiq ovoz quloqlarga zarar yetkazadi.", words: ["أَذَى"], answers: ["الصَّوْتُ الْعَالِي يُؤْذِي الْأُذُنَيْنِ."] },
      { prompt: "Elektr toki urishi sizlarga (erkaklar) qattiq zarar yetkazishi mumkin.", words: ["أَذَى", "صَدْمَةٌ كَهْرَبَائِيَّةٌ"], answers: ["قَدْ تُؤْذِيكُمُ الصَّدْمَةُ الْكَهْرَبَائِيَّةُ بِشِدَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Chuqur nafas ol (erkak).", words: ["نَفَسٌ"], answers: ["خُذْ نَفَسًا عَمِيقًا."] },
      { prompt: "Men (erkak) hozir nafas olaman.", words: ["نَفَسٌ"], answers: ["آخُذُ نَفَسًا الْآنَ."] },
      { prompt: "Men (erkak) toza havodan nafas oldim.", words: ["اسْتَنْشَقَ"], answers: ["اسْتَنْشَقْتُ الْهَوَاءَ النَّقِيَّ."] },
      { prompt: "Sen (ayol) birozgina nafas olasan.", words: ["اسْتَنْشَقَ"], answers: ["سَتَسْتَنْشِقِينَ قَلِيلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) fiksi bo'lib qolding.", words: ["أَصْبَحَ"], answers: ["أَصْبَحْتَ فِيكْسِيًّا."] },
      { prompt: "Tom (erkak) tez orada fiksi bo'lib qoladi.", words: ["أَصْبَحَ"], answers: ["سَيُصْبِحُ تُومُ فِيكْسِيًّا."] },
      { prompt: "Men (erkak) endi fiksi emasman.", words: ["عَادَ"], answers: ["لَمْ أَعُدْ فِيكْسِيًّا."] },
      { prompt: "Biz endi bola emasmiz.", words: ["عَادَ"], answers: ["لَمْ نَعُدْ أَطْفَالًا."] },
      { prompt: "U (erkak) endi bu yerda yashamaydi.", words: ["عَادَ"], answers: ["لَمْ يَعُدْ يَعِيشُ هُنَا."] },
      { prompt: "Sen (ayol) endi kichik emassan.", words: ["عَادَ"], answers: ["لَمْ تَعُودِي صَغِيرَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Sening (erkak) ovozing ingichka.", words: ["حَادٌّ"], answers: ["صَوْتُكَ حَادٌّ."] },
      { prompt: "Qanday ingichka ovoz!", words: ["حَادٌّ"], answers: ["يَا لَهُ مِنْ صَوْتٍ حَادٍّ!"] }
    ]
  },
  {
    items: [
      { prompt: "Dorining ta'siri kuchli.", words: ["تَأْثِيرٌ"], answers: ["تَأْثِيرُ الدَّوَاءِ قَوِيٌّ."] },
      { prompt: "Yomg'ir to'xtadi.", words: ["تَوَقَّفَ"], answers: ["تَوَقَّفَ الْمَطَرُ."] },
      { prompt: "U (erkak) bir necha soniyadan keyin to'xtaydi.", words: ["تَوَقَّفَ", "بِضْعُ ثَوَانٍ"], answers: ["يَتَوَقَّفُ بَعْدَ بِضْعِ ثَوَانٍ."] },
      { prompt: "Ta'sir bir necha daqiqadan keyin tugaydi.", words: ["تَأْثِيرٌ", "تَوَقَّفَ"], answers: ["يَتَوَقَّفُ التَّأْثِيرُ بَعْدَ بِضْعِ دَقَائِقَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qutining kattaligi qanday?", words: ["حَجْمٌ"], answers: ["مَا حَجْمُ هَذَا الصُّنْدُوقِ؟"] },
      { prompt: "Men (erkak) shu kattalikdagi shar ko'rdim.", words: ["حَجْمٌ", "النَّفَّاخَةُ"], answers: ["رَأَيْتُ نَفَّاخَةً بِهَذَا الْحَجْمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mashina eski.", words: ["آلَةٌ"], answers: ["هَذِهِ الْآلَةُ قَدِيمَةٌ."] },
      { prompt: "Men (erkak) bu shaharda yashayman.", words: ["عَيْشٌ"], answers: ["أَعِيشُ فِي هَذِهِ الْمَدِينَةِ."] },
      { prompt: "U (erkak) mashina ichida yashay olmaydi.", words: ["عَيْشٌ", "آلَةٌ"], answers: ["لَنْ يَسْتَطِيعَ الْعَيْشَ دَاخِلَ آلَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening sirim.", words: ["سِرٌّ"], answers: ["هَذَا سِرِّي."] },
      { prompt: "Bu qanday shakl?", words: ["شَكْلٌ"], answers: ["مَا شَكْلُ هَذَا؟"] },
      { prompt: "Uning (ayol) ko'rinishi qanday?", words: ["شَكْلٌ"], answers: ["مَا شَكْلُهَا؟"] },
      { prompt: "Sen (erkak) qayerdan kelding?", answers: ["مِنْ أَيْنَ أَتَيْتَ؟"] },
      { prompt: "Ular (erkaklar) qayerdan kelishdi?", answers: ["مِنْ أَيْنَ أَتَوْا؟"] },
      { prompt: "Uning (erkak) sirini kim biladi?", words: ["عَرَفَ", "سِرٌّ"], answers: ["مَنْ يَعْرِفُ سِرَّهُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) uni (rasmni) tasvirlab bera olmayman.", words: ["وَصَفَ"], answers: ["لَا أَسْتَطِيعُ أَنْ أَصِفَهُ."] },
      { prompt: "Men (erkak) manzaraning go'zalligini tasvirlab berdim.", words: ["وَصَفَ", "رَوْعَةٌ"], answers: ["وَصَفْتُ رَوْعَةَ الْمَنْظَرِ."] },
      { prompt: "Sen (erkak) bu fokusning zo'rligini tasvirlab bera olasanmi?", words: ["وَصَفَ", "رَوْعَةٌ"], answers: ["هَلْ تَسْتَطِيعُ أَنْ تَصِفَ رَوْعَةَ هَذِهِ الْخُدْعَةِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Omading (erkak) bor ekan.", words: ["حَظٌّ"], answers: ["مِنْ حُسْنِ حَظِّكَ."] },
      { prompt: "Bir daqiqa kut (erkak).", words: ["لَحْظَةٌ"], answers: ["انْتَظِرْ لَحْظَةً."] },
      { prompt: "Meni kuzat (erkak).", words: ["رَاقَبَ"], answers: ["رَاقِبْنِي."] },
      { prompt: "Biz ularni (erkaklar) bir lahza kuzatdik.", words: ["رَاقَبَ", "لَحْظَةٌ"], answers: ["رَاقَبْنَاهُمْ لَحْظَةً."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
