const mashq = [
  {
    items: [
      { prompt: "Bu poyezd.", words: ["قِطَارٌ"], answers: ["هَذَا قِطَارٌ."] },
      { prompt: "Poyezd shu yerda.", answers: ["الْقِطَارُ هُنَا."] },
      { prompt: "Bu elektr poyezdi.", words: ["قِطَارٌ كَهْرَبَائِيٌّ"], answers: ["هَذَا قِطَارٌ كَهْرَبَائِيٌّ."] },
      { prompt: "Elektr poyezdi bekatda.", answers: ["الْقِطَارُ الْكَهْرَبَائِيُّ فِي الْمَحَطَّةِ."] },
      { prompt: "Men elektr poyezdini ko'raman.", answers: ["أَرَى الْقِطَارَ الْكَهْرَبَائِيَّ."] },
      { prompt: "Poyezdda elektr yo'q.", words: ["كَهْرَبَاءَ"], answers: ["لَا كَهْرَبَاءَ فِي الْقِطَارِ."] },
      { prompt: "Tomning elektr poyezdi katta.", answers: ["قِطَارُ تُوم الْكَهْرَبَائِيُّ كَبِيرٌ."] },
      { prompt: "Nolik (erkak) elektr poyezdini yoqdi.", answers: ["شَغَّلَ نُولِيكْ الْقِطَارَ الْكَهْرَبَائِيَّ."] },
      { prompt: "Bu poyezd elektr bilan ishlaydi.", answers: ["يَعْمَلُ هَذَا الْقِطَارُ بِالْكَهْرَبَاءِ."] },
      { prompt: "Elektr poyezdlari elektrsiz ishlamaydi.", answers: ["لَا تَعْمَلُ الْقِطَارَاتُ الْكَهْرَبَائِيَّةُ بِلَا كَهْرَبَاءَ."] }
    ]
  },
  {
    items: [
      { prompt: "Birdaniga Tom (erkak) keldi.", words: ["فَجْأَةً"], answers: ["فَجْأَةً حَضَرَ تُوم."] },
      { prompt: "Yer hujumga uchradi.", words: ["تَعَرَّضَتِ", "لِهُجُومٍ"], answers: ["تَعَرَّضَتِ الْأَرْضُ لِهُجُومٍ."] },
      { prompt: "Poyezd hujumga uchradi.", answers: ["تَعَرَّضَ الْقِطَارُ لِهُجُومٍ."] },
      { prompt: "Biz hujumga uchradik.", answers: ["تَعَرَّضْنَا لِهُجُومٍ."] },
      { prompt: "Birdaniga poyezd hujumga uchradi.", answers: ["وَفَجْأَةً تَعَرَّضَ الْقِطَارُ لِهُجُومٍ."] },
      { prompt: "Ular (erkaklar) bizga hujum qilishdi.", words: ["هَجَمُوا"], answers: ["هَجَمُوا عَلَيْنَا."] },
      { prompt: "Fazoliklar bizga hujum qilishdi.", answers: ["هَجَمَ عَلَيْنَا فَضَائِيُّونَ."] },
      { prompt: "Kecha biz hujumga uchramadik.", answers: ["لَمْ نَتَعَرَّضْ لِهُجُومٍ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu fazo kemasi.", words: ["سَفِينَةٌ فَضَائِيَّةٌ"], answers: ["هَذِهِ سَفِينَةٌ فَضَائِيَّةٌ."] },
      { prompt: "Men fazoni ko'raman.", words: ["الْفَضَاءَ"], answers: ["أَرَى الْفَضَاءَ."] },
      { prompt: "Fazo kemasi hujum uyushtirdi.", words: ["شَنَّتْ"], answers: ["شَنَّتْ سَفِينَةٌ فَضَائِيَّةٌ هُجُومًا."] },
      { prompt: "Fazo kemasi fazodan keldi.", answers: ["جَاءَتِ السَّفِينَةُ الْفَضَائِيَّةُ مِنَ الْفَضَاءِ."] },
      { prompt: "Bu hujumni fazo kemasi uyushtirdi.", answers: ["شَنَّتْهُ سَفِينَةٌ فَضَائِيَّةٌ."] },
      { prompt: "Bu hujumni Nolik (erkak) uyushtirmadi, fazo kemasi uyushtirdi.", answers: ["لَمْ يَشُنَّهُ نُولِيكْ بَلْ شَنَّتْهُ سَفِينَةٌ فَضَائِيَّةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Xo'sh, endi nima qilish kerak?", words: ["تُرَى"], answers: ["تُرَى مَا الْعَمَلُ؟"] },
      { prompt: "Xo'sh, endi nima qilish kerak, Tom?", answers: ["تُرَى مَا الْعَمَلُ يَا تُوم؟"] },
      { prompt: "Xo'sh, hujumdan keyin nima qilish kerak?", answers: ["تُرَى مَا الْعَمَلُ بَعْدَ الْهُجُومِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Yordam keldi.", words: ["وَصَلَتِ"], answers: ["وَصَلَتِ الْمُسَاعَدَةُ."] },
      { prompt: "Poyezd bekatga yetib keldi.", answers: ["وَصَلَ الْقِطَارُ إِلَى الْمَحَطَّةِ."] },
      { prompt: "Yordam o'z vaqtida keldi.", words: ["فِي الْوَقْتِ الْمُنَاسِبِ"], answers: ["وَصَلَتِ الْمُسَاعَدَةُ فِي الْوَقْتِ الْمُنَاسِبِ."] },
      { prompt: "Tom (erkak) bizni qutqardi.", words: ["أَنْقَذَنَا"], answers: ["أَنْقَذَنَا تُوم."] },
      { prompt: "Men seni (ayol) qutqaraman.", answers: ["سَأُنْقِذُكِ."] },
      { prompt: "Yordam bizni qutqaradi.", answers: ["سَتُنْقِذُنَا الْمُسَاعَدَةُ."] }
    ]
  },
  {
    instruction: "«Agar..., u...» tuzilmasini إِذَا ... فَإِنَّ ... bilan ifodalang.",
    items: [
      { prompt: "Agar Tom (erkak) kelsa, u bizni qutqaradi.", answers: ["إِذَا حَضَرَ تُوم فَإِنَّهُ سَيُنْقِذُنَا."] },
      { prompt: "Agar yordam kelsa, u sizlarni (ko'plik) qutqaradi.", answers: ["إِذَا وَصَلَتِ الْمُسَاعَدَةُ فَإِنَّهَا سَتُنْقِذُكُمْ."] },
      { prompt: "Agar poyezd o'z vaqtida yetib kelsa, u bizni qutqaradi.", answers: ["إِذَا وَصَلَ الْقِطَارُ فِي الْوَقْتِ الْمُنَاسِبِ فَإِنَّهُ سَيُنْقِذُنَا."] },
      { prompt: "Agar sen (ayol) o'z vaqtida kelsang, men seni qutqaraman.", answers: ["إِذَا حَضَرْتِ فِي الْوَقْتِ الْمُنَاسِبِ فَإِنَّنِي سَأُنْقِذُكِ."] },
      { prompt: "Agar ular (erkaklar) kelishsa, ular dunyoni qutqarishadi.", answers: ["إِذَا حَضَرُوا فَإِنَّهُمْ سَيُنْقِذُونَ الْعَالَمَ."] },
      { prompt: "Agar yordam o'z vaqtida yetib kelmasa, u bizni qutqarmaydi.", answers: ["إِذَا لَمْ تَصِلِ الْمُسَاعَدَةُ فِي الْوَقْتِ الْمُنَاسِبِ فَإِنَّهَا لَنْ تُنْقِذَنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Shoshil (erkak), poyezd bekatdan ketyapti.", words: ["أَسْرِعْ"], answers: ["أَسْرِعْ، الْقِطَارُ يُغَادِرُ الْمَحَطَّةَ."] },
      { prompt: "Simka (ayol), shoshil.", answers: ["أَسْرِعِي يَا سِيمْكَا."] },
      { prompt: "Shoshilinglar.", answers: ["أَسْرِعُوا."] },
      { prompt: "Tez harakat qilinglar.", words: ["تَحَرَّكُوا"], answers: ["تَحَرَّكُوا بِسُرْعَةٍ."] },
      { prompt: "Harakat qilma (erkak), Tom.", answers: ["لَا تَتَحَرَّكْ يَا تُوم."] }
    ]
  },
  {
    items: [
      { prompt: "Biz o'ynagani keldik.", words: ["لِنَلْعَبَ"], answers: ["أَتَيْنَا لِنَلْعَبَ."] },
      { prompt: "Men o'ynagani keldim.", answers: ["أَتَيْتُ لِأَلْعَبَ."] },
      { prompt: "Simka (ayol) o'ynagani keldi.", answers: ["أَتَتْ سِيمْكَا لِتَلْعَبَ."] },
      { prompt: "Tom (erkak) o'ynagani keldi.", answers: ["أَتَى تُوم لِيَلْعَبَ."] },
      { prompt: "Sen (erkak) o'ynagani keldingmi?", answers: ["هَلْ أَتَيْتَ لِتَلْعَبَ؟"] },
      { prompt: "Siz (ko'plik) o'ynagani keldingizlarmi?", answers: ["هَلْ أَتَيْتُمْ لِتَلْعَبُوا؟"] },
      { prompt: "Ular (erkaklar) yordam berish uchun keldilar.", answers: ["أَتَوْا لِيُسَاعِدُوا."] },
      { prompt: "Men poyezdni tuzatish uchun keldim.", words: ["لِأُصْلِحَ"], answers: ["أَتَيْتُ لِأُصْلِحَ الْقِطَارَ."] },
      { prompt: "Sen (ayol) poyezdni vayron qilish uchun keldingmi?", words: ["لِتُدَمِّرِي"], answers: ["هَلْ أَتَيْتِ لِتُدَمِّرِي الْقِطَارَ؟"] },
      { prompt: "Biz Yerni vayron qilish uchun kelmadik.", answers: ["لَمْ نَأْتِ لِنُدَمِّرَ الْأَرْضَ."] },
      { prompt: "Fazoliklar Yerni vayron qilish uchun keladi.", answers: ["يَأْتِي الْفَضَائِيُّونَ لِيُدَمِّرُوا الْأَرْضَ."] },
      { prompt: "Kecha Nolik (erkak) poyezdni tuzatish uchun keldi, men esa o'ynagani keldim.", answers: ["أَتَى نُولِيكْ أَمْسِ لِيُصْلِحَ الْقِطَارَ وَأَنَا أَتَيْتُ لِأَلْعَبَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu o'yin.", words: ["لُعْبَةٌ"], answers: ["هَذِهِ لُعْبَةٌ."] },
      { prompt: "Men Tom bilan o'ynayman.", answers: ["أَلْعَبُ مَعَ تُوم."] },
      { prompt: "Poyezding bilan o'ynayver (erkak).", words: ["اِلْعَبْ"], answers: ["اِلْعَبْ بِقِطَارِكَ."] },
      { prompt: "Poyezding bilan o'ynayver (ayol).", answers: ["اِلْعَبِي بِقِطَارِكِ."] },
      { prompt: "Siz (ko'plik) o'yinda o'ynaysizlar.", answers: ["تَلْعَبُونَ فِي اللُّعْبَةِ."] },
      { prompt: "Kecha biz Nolik bilan o'ynadik.", answers: ["لَعِبْنَا مَعَ نُولِيكْ أَمْسِ."] },
      { prompt: "Ertaga men siz bilan (ko'plik) o'ynayman.", answers: ["غَدًا سَأَلْعَبُ مَعَكُمْ."] },
      { prompt: "Men sizlar xohlagandek o'ynayman.", answers: ["سَأَلْعَبُ كَمَا تُرِيدُونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu fazolik.", words: ["فَضَائِيٌّ"], answers: ["هَذَا فَضَائِيٌّ."] },
      { prompt: "Fazoliklar keldi.", answers: ["حَضَرَ الْفَضَائِيُّونَ."] },
      { prompt: "Men fazoliklarni ko'ryapman.", answers: ["أَرَى الْفَضَائِيِّينَ."] },
      { prompt: "Menga fazoliklar kerak.", answers: ["أَحْتَاجُ إِلَى فَضَائِيِّينَ."] },
      { prompt: "Nihoyat keldingizlar.", words: ["أَخِيرًا"], answers: ["أَخِيرًا أَتَيْتُمْ."] },
      { prompt: "Nihoyat Tom (erkak) fazoliklar bilan gaplashdi.", answers: ["أَخِيرًا تَحَدَّثَ تُوم إِلَى الْفَضَائِيِّينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tomga poyezd kerak.", answers: ["يَحْتَاجُ تُوم إِلَى قِطَارٍ."] },
      { prompt: "Qanday poyezd haqida gapiryapsan (ayol)?", words: ["عَنْ أَيِّ"], answers: ["عَنْ أَيِّ قِطَارٍ تَتَحَدَّثِينَ؟"] },
      { prompt: "Qanday o'yin haqida gapiryapsizlar (ko'plik)?", answers: ["عَنْ أَيِّ لُعْبَةٍ تَتَحَدَّثُونَ؟"] },
      { prompt: "Tom qanday fazoliklar haqida gapirdi?", answers: ["عَنْ أَيِّ فَضَائِيِّينَ تَحَدَّثَ تُوم؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy poyezd.", words: ["عَادِيٌّ"], answers: ["هَذَا قِطَارٌ عَادِيٌّ."] },
      { prompt: "Bu qo'rqinchli fazolik.", words: ["مُخِيفٌ"], answers: ["هَذَا فَضَائِيٌّ مُخِيفٌ."] },
      { prompt: "Men oddiy fazoliklarni ko'raman.", answers: ["أَرَى فَضَائِيِّينَ عَادِيِّينَ."] },
      { prompt: "Qo'rqinchli fazoliklar keldi.", answers: ["حَضَرَ الْفَضَائِيُّونَ الْمُخِيفُونَ."] },
      { prompt: "Men qo'rqinchli fazoliklar haqida gapiryapman.", answers: ["أَتَحَدَّثُ عَنْ فَضَائِيِّينَ مُخِيفِينَ."] },
      { prompt: "Bu men olib kelgan poyezd.", words: ["الَّذِي"], answers: ["هَذَا هُوَ الْقِطَارُ الَّذِي أَحْضَرْتُهُ."] },
      { prompt: "Bu men gapirgan poyezd.", answers: ["هَذَا هُوَ الْقِطَارُ الَّذِي تَحَدَّثْتُ عَنْهُ."] },
      { prompt: "Yerga hujum qilgan fazoliklar qo'rqinchli.", words: ["الَّذِينَ"], answers: ["الْفَضَائِيُّونَ الَّذِينَ هَجَمُوا عَلَى الْأَرْضِ مُخِيفُونَ."] },
      { prompt: "Biz vayron qilish uchun kelgan fazoliklarni ko'ramiz.", answers: ["نَرَى الْفَضَائِيِّينَ الَّذِينَ أَتَوْا لِيُدَمِّرُوا."] },
      { prompt: "Sen (erkak) Yerni vayron qilish uchun keladigan oddiy qo'rqinchli fazoliklarni ko'rmading.", answers: ["لَمْ تَرَ الْفَضَائِيِّينَ الْعَادِيِّينَ الْمُخِيفِينَ الَّذِينَ يَأْتُونَ لِيُدَمِّرُوا الْأَرْضَ."] },
      { prompt: "Oddiy qo'rqinchli fazoliklar haqida, ular kelib poyezdni va hamma narsani vayron qiladi.", answers: ["عَنِ الْفَضَائِيِّينَ الْعَادِيِّينَ الْمُخِيفِينَ الَّذِينَ يَأْتُونَ لِيُدَمِّرُوا الْقِطَارَ وَكُلَّ شَيْءٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Men Yerni vayron qilmayman.", words: ["أُدَمِّرُ"], answers: ["لَا أُدَمِّرُ الْأَرْضَ."] },
      { prompt: "Fazoliklar Yerni vayron qildi.", answers: ["دَمَّرَ الْفَضَائِيُّونَ الْأَرْضَ."] },
      { prompt: "Biz poyezdni vayron qilmadik.", answers: ["لَمْ نُدَمِّرِ الْقِطَارَ."] },
      { prompt: "Men hech narsani vayron qilishni xohlamayman.", words: ["تَدْمِيرَ"], answers: ["لَا أُرِيدُ تَدْمِيرَ أَيِّ شَيْءٍ."] },
      { prompt: "Biz poyezdda hech narsani vayron qilishni xohlamaymiz.", words: ["أَيِّ شَيْءٍ"], answers: ["لَا نُرِيدُ تَدْمِيرَ أَيِّ شَيْءٍ فِي الْقِطَارِ."] },
      { prompt: "Sen (erkak) hamma narsani vayron qilding.", words: ["كُلَّ شَيْءٍ"], answers: ["دَمَّرْتَ كُلَّ شَيْءٍ."] },
      { prompt: "Ular (erkaklar) hamma narsani vayron qilmoqchi.", answers: ["يُرِيدُونَ تَدْمِيرَ كُلِّ شَيْءٍ."] },
      { prompt: "Tom (erkak) istalgan narsani olib kela oladi.", answers: ["يَسْتَطِيعُ تُوم أَنْ يُحْضِرَ أَيَّ شَيْءٍ."] },
      { prompt: "Ertaga biz hamma narsani vayron qilmaymiz.", answers: ["لَنْ نُدَمِّرَ كُلَّ شَيْءٍ غَدًا."] },
      { prompt: "Sen (ayol) istalgan narsani vayron qilishni xohlamaysanmi?", answers: ["أَلَا تُرِيدِينَ تَدْمِيرَ أَيِّ شَيْءٍ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Biz fazoliklar bo'lsak bo'lmaydimi?", words: ["أَلَا يُمْكِنُ"], answers: ["أَلَا يُمْكِنُ أَنْ نَكُونَ فَضَائِيِّينَ؟"] },
      { prompt: "Men poyezd mashinisti bo'lsam bo'lmaydimi?", answers: ["أَلَا يُمْكِنُ أَنْ أَكُونَ مُهَنْدِسَ الْقِطَارِ؟"] },
      { prompt: "Sen (erkak) fazolik bo'lsang bo'lmaydimi?", answers: ["أَلَا يُمْكِنُ أَنْ تَكُونَ فَضَائِيًّا؟"] },
      { prompt: "U (ayol) poyezd mashinisti bo'lsa bo'lmaydimi?", answers: ["أَلَا يُمْكِنُ أَنْ تَكُونَ مُهَنْدِسَةَ الْقِطَارِ؟"] },
      { prompt: "Ular (erkaklar) bu yerda bo'lishlari mumkin emasmi?", answers: ["أَلَا يُمْكِنُ أَنْ يَكُونُوا هُنَا؟"] },
      { prompt: "Poyezd bu yerda bo'lishi mumkin emasmi?", answers: ["أَلَا يُمْكِنُ أَنْ يَكُونَ الْقِطَارُ هُنَا؟"] },
      { prompt: "Yerda poyezd bo'lishi mumkin.", answers: ["يُمْكِنُ أَنْ يَكُونَ هُنَاكَ قِطَارٌ عَلَى الْأَرْضِ."] },
      { prompt: "Biz fazoliklar bo'lishimiz mumkin emas.", answers: ["لَا يُمْكِنُ أَنْ نَكُونَ فَضَائِيِّينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men poyezd mashinistiman.", words: ["مُهَنْدِسُ الْقِطَارِ"], answers: ["أَنَا مُهَنْدِسُ الْقِطَارِ."] },
      { prompt: "Nolik (erkak) poyezd mashinisti.", answers: ["نُولِيكْ مُهَنْدِسُ الْقِطَارِ."] },
      { prompt: "Biz poyezd mashinistlarimiz.", answers: ["نَحْنُ مُهَنْدِسُو الْقِطَارِ."] },
      { prompt: "Ular (erkaklar) poyezd mashinistlarini ko'rishdi.", answers: ["رَأَوْا مُهَنْدِسِي الْقِطَارِ."] },
      { prompt: "Men poyezdni boshqarishni bilaman.", words: ["قِيَادَةَ"], answers: ["أَعْرِفُ قِيَادَةَ الْقِطَارِ."] },
      { prompt: "Sen (erkak) poyezdlarni boshqarishni bilmaysan.", answers: ["لَا تَعْرِفُ قِيَادَةَ الْقِطَارَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ikkalangiz hech narsa bilmaysizlar.", words: ["لَا تَعْرِفَانِ"], answers: ["لَا تَعْرِفَانِ شَيْئًا."] },
      { prompt: "Ikkalangiz poyezdlarni bilasizlarmi?", answers: ["هَلْ تَعْرِفَانِ الْقِطَارَاتِ؟"] },
      { prompt: "Ikkalangiz poyezd bilan o'ynaysizlar.", answers: ["تَلْعَبَانِ بِالْقِطَارِ."] },
      { prompt: "Ikkalangiz nimani xohlaysizlar?", words: ["تُرِيدَانِ"], answers: ["مَاذَا تُرِيدَانِ؟"] },
      { prompt: "Ikkalangiz bu yerda kutmaysizlar.", answers: ["لَا تَنْتَظِرَانِ هُنَا."] },
      { prompt: "Ikkalangiz ertaga men bilan o'ynaysizlar.", words: ["سَتَلْعَبَانِ"], answers: ["سَتَلْعَبَانِ مَعِي غَدًا."] },
      { prompt: "Ikkalangiz hech narsani vayron qilishni xohlamaysizlar.", answers: ["لَا تُرِيدَانِ تَدْمِيرَ أَيِّ شَيْءٍ."] },
      { prompt: "Iltimos, ikkalangiz menga yordam beringlar.", words: ["أَرْجُوكُمَا"], answers: ["أَرْجُوكُمَا سَاعِدَانِي."] },
      { prompt: "Iltimos, ikkalangiz poyezdni tuzatinglar.", answers: ["أَرْجُوكُمَا أَصْلِحَا الْقِطَارَ."] },
      { prompt: "Ikkalangiz poyezd mashinistlari bo'lasizlar.", answers: ["سَتَكُونَانِ مُهَنْدِسَيِ الْقِطَارِ."] },
      { prompt: "Ikkalangiz fazoliklar rolini o'ynaysizlar.", words: ["تُؤَدِّيَانِ"], answers: ["تُؤَدِّيَانِ دَوْرَ فَضَائِيَّيْنِ."] },
      { prompt: "Men ikkalangizga ishonmayman.", answers: ["لَا أُصَدِّقُكُمَا."] },
      { prompt: "Ikkalangiz kecha poyezdni ko'rmadingizlar.", answers: ["لَمْ تَرَيَا الْقِطَارَ أَمْسِ."] },
      { prompt: "Ikkalangiz poyezd mashinistlari bo'lishni xohlaysizlarmi?", answers: ["هَلْ تُرِيدَانِ أَنْ تَكُونَا مُهَنْدِسَيِ الْقِطَارِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men elektr haqida juda ko'p narsa bilaman.", words: ["كَثِيرًا"], answers: ["أَعْلَمُ كَثِيرًا عَنِ الْكَهْرَبَاءِ."] },
      { prompt: "Tom (erkak) fazoliklar haqida juda ko'p narsa biladi.", answers: ["يَعْلَمُ تُوم كَثِيرًا عَنِ الْفَضَائِيِّينَ."] },
      { prompt: "Sen (ayol) o'yinlar haqida ko'p narsa bilmaysan.", answers: ["لَا تَعْلَمِينَ كَثِيرًا عَنِ الْأَلْعَابِ."] },
      { prompt: "Biz poyezdlar haqida juda ko'p narsa bilamiz.", answers: ["نَحْنُ نَعْلَمُ كَثِيرًا عَنِ الْقِطَارَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Odamlar poyezdni ixtiro qilishdi.", words: ["اخْتَرَعَ", "الْبَشَرُ"], answers: ["اخْتَرَعَ الْبَشَرُ الْقِطَارَ."] },
      { prompt: "Men o'yin ixtiro qildim.", answers: ["اخْتَرَعْتُ لُعْبَةً."] },
      { prompt: "Tom (erkak) fazoliklarni ixtiro qildi.", answers: ["اخْتَرَعَ تُوم الْفَضَائِيِّينَ."] },
      { prompt: "Odamlar o'yinlarni ixtiro qilishdi.", answers: ["اخْتَرَعَ الْبَشَرُ الْأَلْعَابَ."] },
      { prompt: "Biz juda uzoq vaqt oldin keldik.", words: ["قَبْلَ زَمَنٍ طَوِيلٍ"], answers: ["حَضَرْنَا قَبْلَ زَمَنٍ طَوِيلٍ جِدًّا."] },
      { prompt: "O'sha paytda poyezd yo'q edi.", words: ["وَقْتَهَا"], answers: ["وَقْتَهَا لَمْ يَكُنْ هُنَاكَ قِطَارٌ."] },
      { prompt: "Odamlar o'yinlarni juda uzoq vaqt oldin ixtiro qilishgan.", answers: ["اخْتَرَعَ الْبَشَرُ الْأَلْعَابَ قَبْلَ زَمَنٍ طَوِيلٍ جِدًّا."] },
      { prompt: "O'sha paytda Fiksiklar bu yerda edi, odamlar esa poyezdni ixtiro qilmagan edi.", answers: ["وَقْتَهَا كَانَ الْفِيكْسِيزُ هُنَا وَالْبَشَرُ لَمْ يَخْتَرِعُوا الْقِطَارَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu temir yo'l.", words: ["سِكَّةٌ حَدِيدِيَّةٌ"], answers: ["هَذِهِ سِكَّةٌ حَدِيدِيَّةٌ."] },
      { prompt: "Relslar shu yerda.", words: ["السِّكَكُ"], answers: ["السِّكَكُ هُنَا."] },
      { prompt: "Poyezd relsda.", answers: ["الْقِطَارُ عَلَى السِّكَّةِ."] },
      { prompt: "Men temir yo'lni ko'raman.", answers: ["أَرَى السِّكَّةَ الْحَدِيدِيَّةَ."] },
      { prompt: "Tomning temir yo'li katta.", answers: ["سِكَّةُ تُوم الْحَدِيدِيَّةُ كَبِيرَةٌ."] },
      { prompt: "Biz relslar ustida o'ynaymiz.", answers: ["نَلْعَبُ عَلَى السِّكَكِ."] },
      { prompt: "Odamlar temir yo'lni ixtiro qilishdi.", answers: ["اخْتَرَعَ الْبَشَرُ السِّكَّةَ الْحَدِيدِيَّةَ."] },
      { prompt: "Temir yo'llarda poyezdlar yuradi.", answers: ["تَسِيرُ الْقِطَارَاتُ عَلَى السِّكَكِ الْحَدِيدِيَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezd yog'ochdan yasalgan.", words: ["مِنَ الْخَشَبِ"], answers: ["يُصْنَعُ الْقِطَارُ مِنَ الْخَشَبِ."] },
      { prompt: "O'yinchoqlar yog'ochdan yasaladi.", answers: ["تُصْنَعُ الْأَلْعَابُ مِنَ الْخَشَبِ."] },
      { prompt: "Relslar yog'ochdan yasaladi.", words: ["تُصْنَعُ"], answers: ["تُصْنَعُ السِّكَكُ مِنَ الْخَشَبِ."] },
      { prompt: "Poyezd sanoati katta.", words: ["صِنَاعَةُ"], answers: ["صِنَاعَةُ الْقِطَارَاتِ كَبِيرَةٌ."] },
      { prompt: "Dvigatellar metalldan yasaladi.", answers: ["تُصْنَعُ الْمُحَرِّكَاتُ مِنَ الْمَعَادِنِ."] },
      { prompt: "Bu poyezd metalldan yasalmagan.", answers: ["لَمْ يُصْنَعْ هَذَا الْقِطَارُ مِنَ الْمَعَادِنِ."] },
      { prompt: "O'sha paytda relslar yog'ochdan yasalardi.", answers: ["وَقْتَهَا كَانَتِ السِّكَكُ تُصْنَعُ مِنَ الْخَشَبِ."] },
      { prompt: "Lekin o'sha paytda relslar yog'ochdan yasalardi, hozir esa metalldan yasaladi.", answers: ["لَكِنْ وَقْتَهَا كَانَتِ السِّكَكُ تُصْنَعُ مِنَ الْخَشَبِ أَمَّا الْآنَ فَتُصْنَعُ مِنَ الْمَعَادِنِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu metallar.", words: ["مَعَادِنُ"], answers: ["هَذِهِ مَعَادِنُ."] },
      { prompt: "Bu relsning oxiri.", words: ["نِهَايَةُ"], answers: ["هَذِهِ نِهَايَةُ السِّكَّةِ."] },
      { prompt: "Bu XVIII asr.", answers: ["هَذَا هُوَ الْقَرْنُ الثَّامِنَ عَشَرَ."] },
      { prompt: "XVIII asrda poyezd yo'q edi.", answers: ["فِي الْقَرْنِ الثَّامِنِ عَشَرَ لَمْ يَكُنْ هُنَاكَ قِطَارٌ."] },
      { prompt: "XIX asr oxirida poyezdlar bor edi.", answers: ["فِي نِهَايَةِ الْقَرْنِ التَّاسِعِ عَشَرَ كَانَتِ الْقِطَارَاتُ هُنَاكَ."] },
      { prompt: "Men o'yinchoq poyezdni metalldan yasamadim.", answers: ["لَمْ أَصْنَعْ لُعْبَةَ الْقِطَارِ مِنَ الْمَعَادِنِ."] },
      { prompt: "Biz ertagacha kutmaymiz.", words: ["حَتَّى"], answers: ["لَنْ نَنْتَظِرَ حَتَّى غَدٍ."] },
      { prompt: "Relslarni metalldan yasash boshlanmadi.", words: ["لَمْ تَبْدَأْ"], answers: ["لَمْ تَبْدَأْ صِنَاعَةُ السِّكَكِ مِنَ الْمَعَادِنِ."] },
      { prompt: "Poyezd sanoati XVIII asr oxirigacha boshlanmagan.", answers: ["لَمْ تَبْدَأْ صِنَاعَةُ الْقِطَارَاتِ حَتَّى نِهَايَةِ الْقَرْنِ الثَّامِنِ عَشَرَ."] },
      { prompt: "Dvigatellarni metalldan yasash XIX asr oxirigacha boshlanmagan.", answers: ["لَمْ تَبْدَأْ صِنَاعَةُ الْمُحَرِّكَاتِ مِنَ الْمَعَادِنِ حَتَّى نِهَايَةِ الْقَرْنِ التَّاسِعِ عَشَرَ."] },
      { prompt: "O'yinchoq poyezdlarni metalldan yasash XX asr oxirigacha boshlanmagan.", answers: ["لَمْ تَبْدَأْ صِنَاعَةُ أَلْعَابِ الْقِطَارَاتِ مِنَ الْمَعَادِنِ حَتَّى نِهَايَةِ الْقَرْنِ الْعِشْرِينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu vagon.", words: ["مَقْطُورَةٌ"], answers: ["هَذِهِ مَقْطُورَةٌ."] },
      { prompt: "Vagonlar relsda.", answers: ["الْمَقْطُورَاتُ عَلَى السِّكَّةِ."] },
      { prompt: "Bu birinchi vagon.", answers: ["هَذِهِ الْمَقْطُورَةُ الْأُولَى."] },
      { prompt: "Bosh vagon bekatda.", words: ["الْعَرَبَةُ الْقَائِدَةُ"], answers: ["الْعَرَبَةُ الْقَائِدَةُ فِي الْمَحَطَّةِ."] },
      { prompt: "Vagonda dvigatel yo'q edi.", words: ["لَمْ يَكُنْ"], answers: ["لَمْ يَكُنْ فِي الْمَقْطُورَةِ مُحَرِّكٌ."] },
      { prompt: "Bu vagonlarda o'yinchoqlar yo'q edi.", answers: ["لَمْ يَكُنْ فِي هَذِهِ الْمَقْطُورَاتِ أَلْعَابٌ."] },
      { prompt: "Poyezdda elektr yo'q edi.", answers: ["لَمْ يَكُنْ فِيهِ كَهْرَبَاءُ."] },
      { prompt: "Dastlabki vagonlarda dvigatellar yo'q edi.", answers: ["الْمَقْطُورَاتُ الْأُولَى لَمْ يَكُنْ فِيهَا مُحَرِّكَاتٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu dvigatel.", words: ["مُحَرِّكٌ"], answers: ["هَذَا مُحَرِّكٌ."] },
      { prompt: "Dvigatelda quvvat bor.", words: ["طَاقَةٌ"], answers: ["فِي الْمُحَرِّكِ طَاقَةٌ."] },
      { prompt: "Poyezdga quvvat kerak.", answers: ["يَحْتَاجُ الْقِطَارُ إِلَى طَاقَةٍ."] },
      { prompt: "Men poyezdni quvvat bilan ta'minlayman.", words: ["أُزَوِّدُ"], answers: ["أُزَوِّدُ الْقِطَارَ بِالطَّاقَةِ."] },
      { prompt: "Elektr poyezdni quvvat bilan ta'minlaydi.", answers: ["تُزَوِّدُ الْكَهْرَبَاءُ الْقِطَارَ بِالطَّاقَةِ."] },
      { prompt: "Biz dvigatelni elektr bilan ta'minladik.", answers: ["زَوَّدْنَا الْمُحَرِّكَ بِالْكَهْرَبَاءِ."] },
      { prompt: "Poyezdlarda ularni quvvat bilan ta'minlaydigan dvigatellar bor.", words: ["لِتُزَوِّدَهَا"], answers: ["فِي الْقِطَارَاتِ مُحَرِّكَاتٌ لِتُزَوِّدَهَا بِالطَّاقَةِ."] },
      { prompt: "Tom (erkak) o'yinchoq poyezdni quvvat bilan ta'minlash uchun dvigatel olib keldi.", answers: ["أَحْضَرَ تُوم مُحَرِّكًا لِيُزَوِّدَ لُعْبَةَ الْقِطَارِ بِالطَّاقَةِ."] },
      { prompt: "Lekin dastlabki poyezdlarda ularni elektr bilan ta'minlaydigan dvigatellar bo'lmagan.", answers: ["لَكِنِ الْقِطَارَاتُ الْأُولَى لَمْ يَكُنْ فِيهَا مُحَرِّكَاتٌ لِتُزَوِّدَهَا بِالْكَهْرَبَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ot.", words: ["حِصَانٌ"], answers: ["هَذَا حِصَانٌ."] },
      { prompt: "Otlar shu yerda.", words: ["الْأَحْصِنَةُ"], answers: ["الْأَحْصِنَةُ هُنَا."] },
      { prompt: "Men otni ko'raman.", answers: ["أَرَى حِصَانًا."] },
      { prompt: "Otlar vagonlarni tortardi.", answers: ["كَانَتِ الْأَحْصِنَةُ تَجُرُّ الْمَقْطُورَاتِ."] },
      { prompt: "Otlar vagonlarni tortish uchun ishlatilardi.", words: ["تُسْتَخْدَمُ", "لِتَجُرَّ"], answers: ["كَانَتِ الْأَحْصِنَةُ تُسْتَخْدَمُ لِتَجُرَّ الْمَقْطُورَاتِ."] },
      { prompt: "Poyezdni tortish uchun ot ishlatilmaydi.", answers: ["لَا يُسْتَخْدَمُ الْحِصَانُ لِيَجُرَّ الْقِطَارَ."] },
      { prompt: "Ular dvigatel ishlatishmadi, shuning o'rniga ot ishlatishdi.", words: ["بَدَلًا مِنْ ذَلِكَ"], answers: ["لَمْ يَسْتَخْدِمُوا مُحَرِّكًا وَاسْتَخْدَمُوا حِصَانًا بَدَلًا مِنْ ذَلِكَ."] },
      { prompt: "Hozir vagonlarni tortish uchun otlar emas, dvigatellar ishlatiladi.", answers: ["تُسْتَخْدَمُ الْآنَ الْمُحَرِّكَاتُ لِتَجُرَّ الْمَقْطُورَاتِ بَدَلًا مِنَ الْأَحْصِنَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bug' dvigateli.", words: ["بُخَارِيٌّ"], answers: ["هَذَا مُحَرِّكٌ بُخَارِيٌّ."] },
      { prompt: "Bug' dvigatellari shu yerda.", answers: ["الْمُحَرِّكَاتُ الْبُخَارِيَّةُ هُنَا."] },
      { prompt: "Keyinchalik men keldim.", words: ["فِيمَا بَعْدُ"], answers: ["فِيمَا بَعْدُ أَتَيْتُ."] },
      { prompt: "Keyinchalik Tom (erkak) poyezdni tuzatdi.", answers: ["فِيمَا بَعْدُ أَصْلَحَ تُوم الْقِطَارَ."] },
      { prompt: "Otlar o'rniga dvigatellar qo'llanila boshlandi.", words: ["تَمَّ اسْتِبْدَالُ"], answers: ["تَمَّ اسْتِبْدَالُ الْمُحَرِّكَاتِ بِالْأَحْصِنَةِ."] },
      { prompt: "Keyinchalik bug' dvigatellari o'rniga elektr dvigatellari qo'llanila boshlandi.", answers: ["فِيمَا بَعْدُ تَمَّ اسْتِبْدَالُ الْمُحَرِّكَاتِ الْكَهْرَبَائِيَّةِ بِالْمُحَرِّكَاتِ الْبُخَارِيَّةِ."] },
      { prompt: "Ertaga otlar o'rniga dvigatellar qo'llanilmaydi.", answers: ["لَنْ يَتِمَّ اسْتِبْدَالُ الْمُحَرِّكَاتِ بِالْأَحْصِنَةِ غَدًا."] },
      { prompt: "Kecha o'yinchoq poyezddagi dvigatel almashtirilmadi.", answers: ["لَمْ يَتِمَّ اسْتِبْدَالُ مُحَرِّكِ لُعْبَةِ الْقِطَارِ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ko'mir.", words: ["فَحْمٌ"], answers: ["هَذَا فَحْمٌ."] },
      { prompt: "Bu o'choq.", words: ["فُرْنٌ"], answers: ["هَذَا فُرْنٌ."] },
      { prompt: "Bu bug' qozoni.", words: ["مِرْجَلٌ"], answers: ["هَذَا مِرْجَلٌ."] },
      { prompt: "Ko'mir yoqiladi.", words: ["يَتِمُّ حَرْقُ"], answers: ["يَتِمُّ حَرْقُ الْفَحْمِ."] },
      { prompt: "Yog'och yoqiladi.", answers: ["يَتِمُّ حَرْقُ الْخَشَبِ."] },
      { prompt: "Ko'mir va yog'och o'choqda yoqiladi.", answers: ["يَتِمُّ حَرْقُ الْفَحْمِ وَالْخَشَبِ فِي الْفُرْنِ."] },
      { prompt: "Suvni qaynatish uchun yog'och yoqiladi.", words: ["لِغَلْيِ"], answers: ["يَتِمُّ حَرْقُ الْخَشَبِ لِغَلْيِ الْمَاءِ."] },
      { prompt: "Biz suvni qaynatish uchun o'choqda ko'mir yoqamiz.", answers: ["نَحْرِقُ الْفَحْمَ فِي الْفُرْنِ لِغَلْيِ الْمَاءِ."] },
      { prompt: "O'choqda ko'mir yoqilmaydi.", answers: ["لَا يَتِمُّ حَرْقُ الْفَحْمِ فِي الْفُرْنِ."] },
      { prompt: "Kecha qozondagi suvni qaynatish uchun ko'mir yoqilmadi.", answers: ["لَمْ يَتِمَّ حَرْقُ الْفَحْمِ لِغَلْيِ الْمَاءِ فِي الْمَرَاجِلِ أَمْسِ."] },
      { prompt: "Yog'och va ko'mir o'choqda poyezd qozonidagi suvni qaynatish uchun yoqiladi.", answers: ["يَتِمُّ حَرْقُ الْخَشَبِ وَالْفَحْمِ فِي الْفُرْنِ لِغَلْيِ الْمَاءِ فِي مِرْجَلِ الْقِطَارِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu g'ildirak.", words: ["دُولَابٌ"], answers: ["هَذَا دُولَابٌ."] },
      { prompt: "G'ildiraklar harakat qiladi.", answers: ["تَتَحَرَّكُ الدَّوَالِيبُ."] },
      { prompt: "Qozon bug' hosil qiladi.", words: ["يُوَلِّدُ"], answers: ["يُوَلِّدُ الْمِرْجَلُ الْبُخَارَ."] },
      { prompt: "Dvigatel g'ildiraklarni harakatlantiradi.", answers: ["يُحَرِّكُ الْمُحَرِّكُ الدَّوَالِيبَ."] },
      { prompt: "Bug' g'ildiraklarni harakatlantiradi.", words: ["يُحَرِّكُ"], answers: ["يُحَرِّكُ الْبُخَارُ الدَّوَالِيبَ."] },
      { prompt: "Elektr dvigatelni harakatlantiradi.", answers: ["تُحَرِّكُ الْكَهْرَبَاءُ الْمُحَرِّكَ."] },
      { prompt: "Ko'mir yoqish bug' hosil qiladi.", answers: ["حَرْقُ الْفَحْمِ يُوَلِّدُ الْبُخَارَ."] },
      { prompt: "Suvni qaynatish bug' hosil qiladi, u esa g'ildiraklarni harakatlantiradi.", answers: ["غَلْيُ الْمَاءِ يُوَلِّدُ الْبُخَارَ الَّذِي يُحَرِّكُ الدَّوَالِيبَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qism.", words: ["جُزْءٌ"], answers: ["هَذَا جُزْءٌ."] },
      { prompt: "Bu poyezd qismlari.", answers: ["هَذِهِ أَجْزَاءُ الْقِطَارِ."] },
      { prompt: "Dvigatel ravon ishlaydi.", words: ["بِسَلَاسَةٍ"], answers: ["يَعْمَلُ الْمُحَرِّكُ بِسَلَاسَةٍ."] },
      { prompt: "Dvigatel aniq ishlaydi.", words: ["بِدِقَّةٍ"], answers: ["يَعْمَلُ الْمُحَرِّكُ بِدِقَّةٍ."] },
      { prompt: "Poyezd ravon va aniq ishlaydi.", answers: ["يَعْمَلُ الْقِطَارُ بِسَلَاسَةٍ وَدِقَّةٍ."] },
      { prompt: "Men hamma qismlar ishlayotganini tekshiraman.", answers: ["أَتَحَقَّقُ أَنَّ كُلَّ الْأَجْزَاءِ تَعْمَلُ."] },
      { prompt: "Tom (erkak) dvigatel ishlayotganini tekshirdi.", answers: ["تَحَقَّقَ تُوم أَنَّ الْمُحَرِّكَ يَعْمَلُ."] },
      { prompt: "Sen (ayol) hamma qismlar ravon va aniq ishlayotganini tekshir.", answers: ["تَحَقَّقِي أَنَّ كُلَّ الْأَجْزَاءِ تَعْمَلُ بِسَلَاسَةٍ وَدِقَّةٍ."] },
      { prompt: "Nolik va Simka bu dvigatellarga yordam berish va barcha g'ildiraklar ravon hamda aniq harakatlanayotganini tekshirish uchun o'sha yerda bo'lishardi.", answers: ["لَقَدْ كَانَ نُولِيكْ وَسِيمْكَا هُنَاكَ لِيُسَاعِدَا هَذِهِ الْمُحَرِّكَاتِ وَلِيَتَحَقَّقَا أَنَّ كُلَّ الدَّوَالِيبِ تَتَحَرَّكُ بِسَلَاسَةٍ وَدِقَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bug' dvigatellari yo'q bo'lib ketdi.", words: ["انْقَرَضَتِ"], answers: ["انْقَرَضَتِ الْمُحَرِّكَاتُ الْبُخَارِيَّةُ."] },
      { prompt: "Fazoliklar yo'q bo'lib ketmadi.", answers: ["لَمْ يَنْقَرِضِ الْفَضَائِيُّونَ."] },
      { prompt: "Yog'ochdan yasalgan relslar yo'q bo'lib ketgan.", answers: ["انْقَرَضَتِ السِّكَكُ الَّتِي تُصْنَعُ مِنَ الْخَشَبِ."] },
      { prompt: "Hozir ko'mir bilan ishlaydigan poyezdlar yo'q bo'lib ketgan.", answers: ["الْآنَ انْقَرَضَتِ الْقِطَارَاتُ الَّتِي تَعْمَلُ بِالْفَحْمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezdlar elektrdan foydalanadi.", words: ["تَسْتَعْمِلُ"], answers: ["تَسْتَعْمِلُ الْقِطَارَاتُ الْكَهْرَبَاءَ."] },
      { prompt: "Elektr energiya manbai.", words: ["مَصْدَرٌ"], answers: ["الْكَهْرَبَاءُ مَصْدَرٌ لِلطَّاقَةِ."] },
      { prompt: "Otlar energiya manbai emas.", answers: ["الْأَحْصِنَةُ لَيْسَتْ مَصْدَرًا لِلطَّاقَةِ."] },
      { prompt: "Men ko'mirni energiya manbai sifatida ishlataman.", answers: ["أَسْتَعْمِلُ الْفَحْمَ مَصْدَرًا لِلطَّاقَةِ."] },
      { prompt: "Ular (erkaklar) bug'ni energiya manbai sifatida ishlatishmadi.", answers: ["لَمْ يَسْتَعْمِلُوا الْبُخَارَ مَصْدَرًا لِلطَّاقَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu samolyot.", words: ["طَائِرَةٌ"], answers: ["هَذِهِ طَائِرَةٌ."] },
      { prompt: "Poyezd yo'lga chiqdi.", words: ["انْطَلَقَ"], answers: ["انْطَلَقَ الْقِطَارُ."] },
      { prompt: "Samolyotlarning tezligi katta.", answers: ["سُرْعَةُ الطَّائِرَاتِ كَبِيرَةٌ."] },
      { prompt: "Poyezd katta tezlikda yo'lga chiqadi.", answers: ["يَنْطَلِقُ الْقِطَارُ بِسُرْعَةٍ كَبِيرَةٍ."] },
      { prompt: "Poyezdning tezligi samolyotning tezligiga yaqin.", words: ["تُقَارِبُ"], answers: ["سُرْعَةُ الْقِطَارِ تُقَارِبُ سُرْعَةَ الطَّائِرَةِ."] },
      { prompt: "Elektr poyezdlari relslarda tez yo'lga chiqadi.", answers: ["تَنْطَلِقُ الْقِطَارَاتُ الْكَهْرَبَائِيَّةُ عَلَى السِّكَكِ بِسُرْعَةٍ."] },
      { prompt: "Bu o'yinchoq poyezdlar relslarda haqiqiy poyezdlar tezligiga yaqin tezlikda yo'lga chiqadi.", answers: ["تَنْطَلِقُ قِطَارَاتُ اللُّعَبِ هَذِهِ عَلَى السِّكَكِ بِسُرْعَةٍ تُقَارِبُ سُرْعَةَ الْقِطَارَاتِ الْحَقِيقِيَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men rol o'ynayman.", words: ["أُؤَدِّي"], answers: ["أُؤَدِّي دَوْرًا."] },
      { prompt: "Biz fazoliklar rolini o'ynaymiz.", answers: ["نُؤَدِّي دَوْرَ الْفَضَائِيِّينَ."] },
      { prompt: "Tom (erkak) poyezd mashinisti rolini o'ynaydi.", answers: ["يُؤَدِّي تُوم دَوْرَ مُهَنْدِسِ الْقِطَارِ."] },
      { prompt: "Sen (erkak) fazolik rolini o'ynading.", answers: ["أَدَّيْتَ دَوْرَ فَضَائِيٍّ."] },
      { prompt: "Siz (ko'plik) poyezdlarni bilatura, fazoliklar rolini o'ynaysizlarmi?", words: ["عِلْمِكُمْ"], answers: ["هَلْ تُؤَدُّونَ دَوْرَ الْفَضَائِيِّينَ مَعَ عِلْمِكُمْ بِالْقِطَارَاتِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu poyezd meniki.", words: ["لِي"], answers: ["هَذَا الْقِطَارُ لِي."] },
      { prompt: "Temir yo'l meniki.", answers: ["السِّكَّةُ الْحَدِيدِيَّةُ لِي."] },
      { prompt: "Bu o'yin seniki (erkak).", answers: ["هَذِهِ اللُّعْبَةُ لَكَ."] },
      { prompt: "Poyezd Tomniki.", answers: ["الْقِطَارُ لِتُوم."] },
      { prompt: "Sen (erkak) men xohlagan usulda o'ynaysan.", words: ["الطَّرِيقَةِ"], answers: ["سَتَلْعَبُ بِالطَّرِيقَةِ الَّتِي أُرِيدُهَا."] },
      { prompt: "Temir yo'l meniki va sen (ayol) Tom xohlagan usulda o'ynaysan.", answers: ["السِّكَّةُ لِي وَسَتَلْعَبِينَ بِالطَّرِيقَةِ الَّتِي يُرِيدُهَا تُوم."] }
    ]
  },
  {
    items: [
      { prompt: "Men yukimni tushirdim.", words: ["حُمُولَتِي"], answers: ["أَنْزَلْتُ حُمُولَتِي."] },
      { prompt: "Poyezd yukini bekatda tushirdi.", words: ["أَنْزَلَ"], answers: ["أَنْزَلَ الْقِطَارُ حُمُولَتَهُ فِي الْمَحَطَّةِ."] },
      { prompt: "Poyezd bekatdan chiqib ketdi.", words: ["غَادَرَ"], answers: ["غَادَرَ الْقِطَارُ الْمَحَطَّةَ."] },
      { prompt: "Poyezd bekatdan chiqib ketmoqda.", answers: ["الْقِطَارُ يُغَادِرُ الْمَحَطَّةَ."] },
      { prompt: "Biz ertaga bekatdan chiqib ketamiz.", answers: ["سَنُغَادِرُ الْمَحَطَّةَ غَدًا."] },
      { prompt: "Sen (erkak) bekatdan chiqma.", answers: ["لَا تُغَادِرِ الْمَحَطَّةَ."] },
      { prompt: "Poyezd yukini tushirdi va u bekatdan chiqib ketmoqda.", answers: ["لَقَدْ أَنْزَلَ الْقِطَارُ حُمُولَتَهُ وَهُوَ يُغَادِرُ الْمَحَطَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezding bilan o'zing o'yna (erkak).", words: ["وَحْدَكَ"], answers: ["اِلْعَبْ بِقِطَارِكَ وَحْدَكَ."] },
      { prompt: "Poyezding bilan o'zing o'yna (ayol).", words: ["وَحْدَكِ"], answers: ["اِلْعَبِي بِقِطَارِكِ وَحْدَكِ."] },
      { prompt: "Men o'zim o'ynayman.", answers: ["أَلْعَبُ وَحْدِي."] },
      { prompt: "Tom (erkak) o'zi ishlaydi.", answers: ["يَعْمَلُ تُوم وَحْدَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezd to'xtadi.", words: ["تَوَقَّفَ"], answers: ["تَوَقَّفَ الْقِطَارُ."] },
      { prompt: "Men to'xtadim.", answers: ["تَوَقَّفْتُ."] },
      { prompt: "Nega poyezd to'xtadi?", answers: ["لِمَاذَا تَوَقَّفَ الْقِطَارُ؟"] },
      { prompt: "Sen (erkak) nega to'xtading?", answers: ["لِمَاذَا تَوَقَّفْتَ؟"] },
      { prompt: "Bu poyezd to'xtashining sababi.", words: ["سَبَبُ"], answers: ["هَذَا سَبَبُ تَوَقُّفِ الْقِطَارِ."] },
      { prompt: "Bu Nolikning (erkak) to'xtab qolganiga sabab.", answers: ["هَذَا سَبَبُ تَوَقُّفِ نُولِيكْ."] },
      { prompt: "Poyezd ertaga bekatda to'xtamaydi.", answers: ["لَنْ يَتَوَقَّفَ الْقِطَارُ فِي الْمَحَطَّةِ غَدًا."] },
      { prompt: "Men o'zim to'xtaganimning sababini bilaman, lekin sen (ayol) bilmaysan.", answers: ["أَعْلَمُ سَبَبَ تَوَقُّفِي لَكِنَّكِ لَا تَعْلَمِينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men muvaffaq bo'ldim.", words: ["نَجَحْتُ"], answers: ["نَجَحْتُ."] },
      { prompt: "Tom (erkak) muvaffaq bo'ldi.", answers: ["نَجَحَ تُوم."] },
      { prompt: "Bu ish bermadi.", words: ["لَمْ يَنْجَحْ"], answers: ["هَذَا لَمْ يَنْجَحْ."] },
      { prompt: "Bu ham ish bermadi.", answers: ["هَذَا لَمْ يَنْجَحْ أَيْضًا."] },
      { prompt: "Poyezd yurmayapti.", words: ["لَا يَمْشِي"], answers: ["الْقِطَارُ لَا يَمْشِي."] },
      { prompt: "Ertaga poyezd yuradi.", answers: ["سَيَمْشِي الْقِطَارُ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men afsusdaman.", words: ["آسِفٌ"], answers: ["أَنَا آسِفٌ."] },
      { prompt: "Men rostdan ham afsusdaman.", words: ["حَقًّا"], answers: ["أَنَا آسِفٌ حَقًّا."] },
      { prompt: "Sen (ayol) rostdan ham afsusdasan.", answers: ["أَنْتِ آسِفَةٌ حَقًّا."] },
      { prompt: "Tom (erkak) rostdan ham afsusda.", answers: ["تُوم آسِفٌ حَقًّا."] },
      { prompt: "Bu mening his-tuyg'um.", words: ["شُعُورِي"], answers: ["هَذَا شُعُورِي."] },
      { prompt: "Meni kechir (erkak).", answers: ["سَامِحْنِي."] },
      { prompt: "Men sening (ayol) ko'nglingni ranjitdimmi?", words: ["جَرَحْتُ"], answers: ["هَلْ جَرَحْتُ شُعُورَكِ؟"] },
      { prompt: "Sen (erkak) mening his-tuyg'ularimni ranjitding.", words: ["مَشَاعِرِي"], answers: ["جَرَحْتَ مَشَاعِرِي."] },
      { prompt: "Biz Tomning (erkak) his-tuyg'ularini ranjitmadik.", answers: ["لَمْ نَجْرَحْ مَشَاعِرَ تُوم."] },
      { prompt: "Iltimos, meni kechir (ayol), agar men sening his-tuyg'ularingni og'ritgan bo'lsam.", words: ["آذَيْتُ"], answers: ["أَرْجُوكِ سَامِحِينِي إِنْ كُنْتُ آذَيْتُ مَشَاعِرَكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Muammo bormi?", words: ["أَهُنَاكَ"], answers: ["أَهُنَاكَ مُشْكِلَةٌ؟"] },
      { prompt: "U yerda poyezd bormi?", answers: ["أَهُنَاكَ قِطَارٌ؟"] },
      { prompt: "Dadam erta keldi.", words: ["بَاكِرًا"], answers: ["حَضَرَ وَالِدِي بَاكِرًا."] },
      { prompt: "Men erta qaytaman.", answers: ["سَأَعُودُ بَاكِرًا."] },
      { prompt: "Bu fazolik yovuz.", words: ["شِرِّيرٌ"], answers: ["هَذَا الْفَضَائِيُّ شِرِّيرٌ."] },
      { prompt: "Yovuz fazoliklar bormi?", words: ["أَشْرَارٌ"], answers: ["أَهُنَاكَ فَضَائِيُّونَ أَشْرَارٌ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men poyezdni tuzatishim kerak.", words: ["يَجِبُ أَنْ"], answers: ["يَجِبُ أَنْ أُصْلِحَ الْقِطَارَ."] },
      { prompt: "Men yechim topishim kerak.", words: ["عَلَيَّ أَنْ"], answers: ["عَلَيَّ أَنْ أَجِدَ حَلًّا."] },
      { prompt: "Sen (erkak) bekatda kutishing kerak.", answers: ["يَجِبُ أَنْ تَنْتَظِرَ فِي الْمَحَطَّةِ."] },
      { prompt: "Sen (erkak) poyezdni tuzatishing kerak.", answers: ["عَلَيْكَ أَنْ تُصْلِحَ الْقِطَارَ."] },
      { prompt: "Sen (ayol) yechim topishing kerak.", answers: ["يَجِبُ أَنْ تَجِدِي حَلًّا."] },
      { prompt: "Tom (erkak) bekatga borishi kerak.", answers: ["عَلَى تُوم أَنْ يَذْهَبَ إِلَى الْمَحَطَّةِ."] },
      { prompt: "Ular (erkaklar) shoshilishlari kerak.", answers: ["يَجِبُ أَنْ يُسْرِعُوا."] },
      { prompt: "Men qochishim kerak.", words: ["أَهْرُبَ"], answers: ["عَلَيَّ أَنْ أَهْرُبَ."] },
      { prompt: "Kecha ular (erkaklar) fazoliklardan qochishdi.", words: ["هَرَبُوا"], answers: ["هَرَبُوا مِنَ الْفَضَائِيِّينَ أَمْسِ."] },
      { prompt: "Shoshilishimiz kerak, aks holda qocha olmaymiz.", words: ["وَإِلَّا"], answers: ["يَجِبُ أَنْ نُسْرِعَ وَإِلَّا فَلَنْ نَسْتَطِيعَ الْهَرَبَ."] },
      { prompt: "Tom (erkak) kelishi kerak, aks holda biz poyezdni tuzata olmaymiz.", answers: ["عَلَى تُوم أَنْ يَحْضُرَ وَإِلَّا فَلَنْ نَسْتَطِيعَ إِصْلَاحَ الْقِطَارِ."] },
      { prompt: "Biz fazoliklardan qochishimiz kerak, aks holda ular bizni vayron qiladi.", answers: ["يَجِبُ أَنْ نَهْرُبَ مِنَ الْفَضَائِيِّينَ وَإِلَّا فَسَيُدَمِّرُونَنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) choy ichasanmi?", words: ["الشَّايَ"], answers: ["أَتُرِيدُ الشَّايَ؟"] },
      { prompt: "Sen (ayol) choy ichasanmi?", answers: ["أَتُرِيدِينَ الشَّايَ؟"] },
      { prompt: "Men yechim topaman.", answers: ["أَجِدُ حَلًّا."] },
      { prompt: "Siz (ko'plik) choy ichasizlarmi? Men esa yechim topaman.", answers: ["أَتُرِيدُونَ الشَّايَ؟ وَأَنَا أَجِدُ حَلًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Men dunyoni qutqaraman.", words: ["الْعَالَمَ"], answers: ["أُنْقِذُ الْعَالَمَ."] },
      { prompt: "Dunyoni qutqarish mening vazifam.", words: ["إِنْقَاذُ"], answers: ["إِنْقَاذُ الْعَالَمِ وَاجِبِي."] },
      { prompt: "Hech kim dunyoni qutqara olmaydi.", words: ["لَا أَحَدَ"], answers: ["لَا أَحَدَ يَسْتَطِيعُ إِنْقَاذَ الْعَالَمِ."] },
      { prompt: "Mendan boshqa hech kim poyezdni tuzata olmaydi.", words: ["سِوَايَ"], answers: ["لَا أَحَدَ يَسْتَطِيعُ سِوَايَ إِصْلَاحَ الْقِطَارِ."] },
      { prompt: "Sendan (erkak) boshqa hech kim dunyoni qutqara olmaydi.", answers: ["لَا أَحَدَ يَسْتَطِيعُ سِوَاكَ إِنْقَاذَ الْعَالَمِ."] },
      { prompt: "Sizlardan (ikkalangiz) boshqa hech kim Yerni fazoliklardan qutqara olmaydi.", answers: ["لَا أَحَدَ يَسْتَطِيعُ سِوَاكُمَا إِنْقَاذَ الْأَرْضِ مِنَ الْفَضَائِيِّينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom bizni ishontirdi.", words: ["أَقْنَعَنَا"], answers: ["أَقْنَعَنَا تُوم."] },
      { prompt: "Sen (erkak) meni ishontirding.", answers: ["أَقْنَعْتَنِي."] },
      { prompt: "Men sizlarni (ko'plik) ishontirmadim.", answers: ["لَمْ أُقْنِعْكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Relsni tekshirib ko'raylik.", words: ["لِنَتَفَقَّدِ"], answers: ["لِنَتَفَقَّدِ السِّكَّةَ."] },
      { prompt: "Men dvigatelni tekshiraman.", answers: ["أَتَفَقَّدُ الْمُحَرِّكَ."] },
      { prompt: "Tom (erkak) relsni tekshirdi.", answers: ["تَفَقَّدَ تُوم السِّكَّةَ."] },
      { prompt: "Ortimdan yur (erkak).", words: ["اتْبَعْنِي"], answers: ["اتْبَعْنِي."] },
      { prompt: "Simka (ayol), ortimdan yur.", answers: ["سِيمْكَا، اتْبَعِينِي."] },
      { prompt: "Ortimdan yuringlar.", answers: ["اتْبَعُونِي."] },
      { prompt: "Nolik, ortimdan yur (erkak), poyezdni tekshirib ko'raylik.", answers: ["نُولِيكْ، اتْبَعْنِي وَلِنَتَفَقَّدِ الْقِطَارَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men tezroqman.", words: ["أَسْرَعُ"], answers: ["أَنَا أَسْرَعُ."] },
      { prompt: "Tom (erkak) mendan tezroq.", answers: ["تُوم أَسْرَعُ مِنِّي."] },
      { prompt: "Poyezd samolyotdan tezroq emas.", answers: ["الْقِطَارُ لَيْسَ أَسْرَعَ مِنَ الطَّائِرَةِ."] },
      { prompt: "Sen (erkak) bunga loyiqsan.", words: ["تَسْتَحِقُّ"], answers: ["تَسْتَحِقُّ هَذَا."] },
      { prompt: "Sen (ayol) bunga loyiqsan.", answers: ["تَسْتَحِقِّينَ هَذَا."] },
      { prompt: "Ular (erkaklar) bunga loyiq emas.", answers: ["لَا يَسْتَحِقُّونَ هَذَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men nosozlikni topdim.", words: ["الْعُطْلَ"], answers: ["وَجَدْتُ الْعُطْلَ."] },
      { prompt: "Tom (erkak) nosozlikni topdi.", answers: ["وَجَدَ تُوم الْعُطْلَ."] },
      { prompt: "Bu poyezd singan.", words: ["مَكْسُورٌ"], answers: ["هَذَا الْقِطَارُ مَكْسُورٌ."] },
      { prompt: "Rels singan.", answers: ["السِّكَّةُ مَكْسُورَةٌ."] },
      { prompt: "Dvigatel singan emas.", answers: ["الْمُحَرِّكُ لَيْسَ مَكْسُورًا."] },
      { prompt: "Rels sindi.", words: ["تَحَطَّمَتِ"], answers: ["تَحَطَّمَتِ السِّكَّةُ."] },
      { prompt: "Kecha poyezd sindi, men esa nosozlikni topdim.", answers: ["تَحَطَّمَ الْقِطَارُ أَمْسِ وَأَنَا وَجَدْتُ الْعُطْلَ."] },
      { prompt: "Ha, lekin men nosozlikni topdim, rels esa singan.", words: ["أَجَلْ"], answers: ["أَجَلْ وَلَكِنَّنِي وَجَدْتُ الْعُطْلَ وَالسِّكَّةُ مَكْسُورَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu haqiqiy poyezd.", words: ["حَقِيقِيٌّ"], answers: ["هَذَا قِطَارٌ حَقِيقِيٌّ."] },
      { prompt: "Men haqiqiy poyezd kabi ishlayman.", answers: ["أَعْمَلُ كَالْقِطَارِ الْحَقِيقِيِّ."] },
      { prompt: "Bu o'yinchoq haqiqiy elektr poyezdi kabi.", answers: ["هَذِهِ اللُّعْبَةُ كَالْقِطَارِ الْكَهْرَبَائِيِّ الْحَقِيقِيِّ."] },
      { prompt: "O'yinchoq poyezdlar haqiqiy elektr poyezdlari kabi ishlaydi.", answers: ["تَعْمَلُ أَلْعَابُ الْقِطَارَاتِ كَالْقِطَارَاتِ الْكَهْرَبَائِيَّةِ الْحَقِيقِيَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerda hech qanday dvigatel yo'q.", words: ["لَيْسَ هُنَاكَ أَيُّ"], answers: ["لَيْسَ هُنَاكَ أَيُّ مُحَرِّكٍ."] },
      { prompt: "Vagonda hech qanday dvigatel yo'q.", answers: ["لَيْسَ هُنَاكَ أَيُّ مُحَرِّكٍ فِي الْمَقْطُورَةِ."] },
      { prompt: "Qolgan vagonlar relsda.", words: ["بَقِيَّةُ"], answers: ["بَقِيَّةُ الْمَقْطُورَاتِ عَلَى السِّكَّةِ."] },
      { prompt: "Bosh vagonda hech qanday o'yinchoq yo'q.", answers: ["لَيْسَ هُنَاكَ أَيُّ لُعْبَةٍ فِي الْعَرَبَةِ الْقَائِدَةِ."] },
      { prompt: "Lekin o'yinchoq poyezdda qolgan vagonlarni tortadigan hech qanday dvigatel yo'q.", answers: ["لَكِنْ لَيْسَ هُنَاكَ أَيُّ مُحَرِّكٍ فِي لُعْبَةِ الْقِطَارِ لِيَجُرَّ الْبَقِيَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sim.", words: ["سِلْكٌ"], answers: ["هَذَا سِلْكٌ."] },
      { prompt: "Bu rels bo'lagi.", words: ["قِطْعَةٌ"], answers: ["هَذِهِ قِطْعَةٌ مِنَ السِّكَّةِ."] },
      { prompt: "Men sim oldim.", answers: ["حَصَلْتُ عَلَى سِلْكٍ."] },
      { prompt: "Dvigatel elektrni oladi.", answers: ["يَحْصُلُ الْمُحَرِّكُ عَلَى الْكَهْرَبَاءِ."] },
      { prompt: "Dvigatel elektrni relsdan oladi.", answers: ["يَحْصُلُ الْمُحَرِّكُ عَلَى الْكَهْرَبَاءِ مِنَ السِّكَّةِ."] },
      { prompt: "Har bir poyezd bo'lagi simni o'z ichiga oladi.", words: ["تَحْوِي"], answers: ["كُلُّ قِطْعَةٍ مِنَ الْقِطَارِ تَحْوِي سِلْكًا."] },
      { prompt: "Har bir rels bo'lagida sim bor, dvigatel esa undan elektr oladi.", answers: ["كُلُّ قِطْعَةٍ مِنَ السِّكَّةِ تَحْوِي سِلْكًا وَالْمُحَرِّكُ يَحْصُلُ مِنْهَا عَلَى الْكَهْرَبَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Elektr simdan oqib o'tadi.", words: ["تَتَدَفَّقُ"], answers: ["تَتَدَفَّقُ الْكَهْرَبَاءُ فِي السِّلْكِ."] },
      { prompt: "Elektr relsdan oqib o'tmaydi.", words: ["خِلَالَ"], answers: ["لَا تَتَدَفَّقُ الْكَهْرَبَاءُ خِلَالَ السِّكَّةِ."] },
      { prompt: "Elektr relsdan oqib o'tib, poyezdga yetib boradi.", answers: ["تَتَدَفَّقُ الْكَهْرَبَاءُ خِلَالَ السِّكَّةِ لِتَصِلَ إِلَى الْقِطَارِ."] },
      { prompt: "Agar sim sinsa, elektr oqib o'tmaydi.", answers: ["فَإِذَا تَحَطَّمَ السِّلْكُ فَلَنْ تَتَدَفَّقَ الْكَهْرَبَاءُ."] },
      { prompt: "Agar dvigatel sinsa, poyezd ishlamaydi.", answers: ["فَإِذَا تَحَطَّمَ الْمُحَرِّكُ فَلَنْ يَعْمَلَ الْقِطَارُ."] },
      { prompt: "Agar rels sinsa, elektr poyezdga yetib bormaydi.", answers: ["فَإِذَا تَحَطَّمَتِ السِّكَّةُ فَلَنْ تَصِلَ الْكَهْرَبَاءُ إِلَى الْقِطَارِ."] },
      { prompt: "Agar sim sinsa, elektr uning ichidan o'tib dvigatelga yetib bormaydi.", answers: ["فَإِذَا تَحَطَّمَ السِّلْكُ فَلَنْ تَتَدَفَّقَ الْكَهْرَبَاءُ خِلَالَهُ لِتَصِلَ إِلَى الْمُحَرِّكِ."] },
      { prompt: "Agar vagon sinsa, elektr uning ichidan o'tib bosh vagonga yetib bormaydi.", answers: ["فَإِذَا تَحَطَّمَتِ الْمَقْطُورَةُ فَلَنْ تَتَدَفَّقَ الْكَهْرَبَاءُ خِلَالَهَا لِتَصِلَ إِلَى الْعَرَبَةِ الْقَائِدَةِ."] },
      { prompt: "Agar rels bo'lagi sinsa, elektr uning ichidan o'tib bekatdagi poyezdga yetib bormaydi.", answers: ["فَإِذَا تَحَطَّمَتْ قِطْعَةُ السِّكَّةِ فَلَنْ تَتَدَفَّقَ الْكَهْرَبَاءُ خِلَالَهَا لِتَصِلَ إِلَى الْقِطَارِ فِي الْمَحَطَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Elektrsiz poyezd ishlamaydi.", words: ["بِلَا"], answers: ["لَا يَعْمَلُ الْقِطَارُ بِلَا كَهْرَبَاءَ."] },
      { prompt: "Elektrsiz dvigatel ishlamay qoladi.", words: ["سَيَتَوَقَّفُ"], answers: ["بِلَا كَهْرَبَاءَ سَيَتَوَقَّفُ الْمُحَرِّكُ عَنِ الْعَمَلِ."] },
      { prompt: "Suvsiz qozon ishlamay qoladi.", answers: ["بِلَا مَاءٍ سَيَتَوَقَّفُ الْمِرْجَلُ عَنِ الْعَمَلِ."] },
      { prompt: "Elektrsiz o'yinchoq poyezd ertaga ishlamay qoladi.", answers: ["بِلَا كَهْرَبَاءَ سَيَتَوَقَّفُ قِطَارُ اللُّعْبَةِ عَنِ الْعَمَلِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men relsni ulayman.", words: ["أُوَصِّلُ"], answers: ["أُوَصِّلُ السِّكَّةَ."] },
      { prompt: "Unda men simni ulayman.", answers: ["إِذَنْ سَأُوَصِّلُ السِّلْكَ."] },
      { prompt: "Simni ulang (erkak).", words: ["قُمْ بِتَوْصِيلِ"], answers: ["قُمْ بِتَوْصِيلِ السِّلْكِ."] },
      { prompt: "Simni ulang (ayol).", answers: ["قُومِي بِتَوْصِيلِ السِّلْكِ."] },
      { prompt: "Poyezd ishlashi uchun relsni ulang (erkak).", answers: ["قُمْ بِتَوْصِيلِ السِّكَّةِ لِيَعْمَلَ الْقِطَارُ."] },
      { prompt: "Shuning uchun poyezd ishlashi uchun dvigatelni ulanglar.", answers: ["لِذَا قُومُوا بِتَوْصِيلِ الْمُحَرِّكِ لِيَعْمَلَ الْقِطَارُ."] }
    ]
  },
  {
    items: [
      { prompt: "Poyezd yurmoqda.", words: ["يَسِيرُ"], answers: ["الْقِطَارُ يَسِيرُ."] },
      { prompt: "Poyezd yo'l bo'ylab yurdi.", words: ["أَسْفَلَ"], answers: ["سَارَ الْقِطَارُ أَسْفَلَ الطَّرِيقِ."] },
      { prompt: "Poyezd shiddat bilan yo'lga otildi.", words: ["انْدَفَعَ"], answers: ["انْدَفَعَ الْقِطَارُ."] },
      { prompt: "Bu safar poyezd yuradi.", words: ["هَذِهِ الْمَرَّةَ"], answers: ["هَذِهِ الْمَرَّةَ سَيَسِيرُ الْقِطَارُ."] },
      { prompt: "Bu safar men qanday o'ynayman?", answers: ["كَيْفَ سَأَلْعَبُ هَذِهِ الْمَرَّةَ؟"] },
      { prompt: "Poyezd mashinisti Tom bilan yo'l bo'ylab harakatlandi.", answers: ["اِنْدَفَعَ الْقِطَارُ أَسْفَلَ الطَّرِيقِ مَعَ مُهَنْدِسِهِ تُوم."] },
      { prompt: "Bu safar poyezd mashinisti bilan yo'l bo'ylab harakatlanmadi.", answers: ["لَمْ يَنْدَفِعِ الْقِطَارُ أَسْفَلَ الطَّرِيقِ مَعَ مُهَنْدِسِهِ هَذِهِ الْمَرَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu Yer sayyorasi.", words: ["كَوْكَبُ"], answers: ["هَذَا كَوْكَبُ الْأَرْضِ."] },
      { prompt: "Salom, Yer aholisi!", words: ["تَحِيَّاتِي", "سُكَّانَ"], answers: ["تَحِيَّاتِي يَا سُكَّانَ الْأَرْضِ."] },
      { prompt: "Salom, sayyora aholisi!", answers: ["تَحِيَّاتِي يَا سُكَّانَ الْكَوْكَبِ."] },
      { prompt: "Men boshqa galaktikadan keldim.", words: ["مَجَرَّةٍ أُخْرَى"], answers: ["أَتَيْتُ مِنْ مَجَرَّةٍ أُخْرَى."] },
      { prompt: "Fazolik juda uzoqdan keldi.", words: ["مِنْ بَعِيدٍ"], answers: ["أَتَى الْفَضَائِيُّ مِنْ بَعِيدٍ."] },
      { prompt: "Biz uzoqdagi boshqa sayyoradan keldik.", answers: ["لَقَدْ أَتَيْنَا مِنْ بَعِيدٍ مِنْ كَوْكَبٍ آخَرَ."] },
      { prompt: "Salom, Yer sayyorasi aholisi! Men boshqa galaktikadan keldim.", answers: ["تَحِيَّاتِي يَا سُكَّانَ كَوْكَبِ الْأَرْضِ لَقَدْ أَتَيْتُ مِنْ مَجَرَّةٍ أُخْرَى."] }
    ]
  },
  {
    items: [
      { prompt: "Men poyezdni tuzatdim.", words: ["أَصْلَحْتُ"], answers: ["أَصْلَحْتُ الْقِطَارَ."] },
      { prompt: "Tom (erkak) relsni tuzatdi.", answers: ["أَصْلَحَ تُوم السِّكَّةَ."] },
      { prompt: "Biz hamma narsani tuzatamiz.", answers: ["سَنُصْلِحُ كُلَّ شَيْءٍ."] },
      { prompt: "Sen (ayol) dvigatelni tuzatmading.", answers: ["لَمْ تُصْلِحِي الْمُحَرِّكَ."] },
      { prompt: "Yo'q, aksincha, men poyezdni tuzatish uchun keldim.", answers: ["لَا بَلْ أَتَيْتُ لِأُصْلِحَ الْقِطَارَ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
