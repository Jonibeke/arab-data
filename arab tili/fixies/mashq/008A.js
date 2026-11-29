const mashq = [
  {
    items: [
      { prompt: "Oqava quvuri rakovina ostida.", words: ["الْبَالُوعَةُ"], answers: ["الْبَالُوعَةُ تَحْتَ الْمِغْسَلَةِ."] },
      { prompt: "Bu oqava quvuri.", answers: ["هَذِهِ بَالُوعَةٌ."] },
      { prompt: "Men oqava quvurining qanday ishlashini bilaman.", words: ["طَرِيقَةَ"], answers: ["أَعْلَمُ طَرِيقَةَ عَمَلِ الْبَالُوعَةِ."] },
      { prompt: "Men televizorning qanday ishlashini bilmayman.", answers: ["لَا أَعْلَمُ طَرِيقَةَ عَمَلِ التِّلْفَازِ."] },
      { prompt: "Sen (erkak) oqava quvurining qanday ishlashini bilasanmi?", answers: ["هَلْ تَعْلَمُ طَرِيقَةَ عَمَلِ الْبَالُوعَةِ؟"] },
      { prompt: "Tom (erkak) kompyuterning qanday ishlashini bilmaydi.", answers: ["لَا يَعْلَمُ تُوم طَرِيقَةَ عَمَلِ الْحَاسُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu kompyuter ventilyatori.", words: ["مِرْوَحَةُ"], answers: ["هَذِهِ مِرْوَحَةُ الْحَاسُوبِ."] },
      { prompt: "Biz kompyuterni tozalaymiz.", answers: ["نُنَظِّفُ الْحَاسُوبَ."] },
      { prompt: "Qani ketdik, ventilyatorni tozalaymiz.", answers: ["هَيَّا بِنَا نُنَظِّفُ الْمِرْوَحَةَ."] },
      { prompt: "Men kompyuter ventilyatorini tozalayman.", answers: ["أُنَظِّفُ مِرْوَحَةَ الْحَاسُوبِ."] },
      { prompt: "Sen (erkak) ventilyatorni tozalamaysan.", answers: ["لَا تُنَظِّفُ الْمِرْوَحَةَ."] },
      { prompt: "Ertaga biz kompyuter ventilyatorini tozalaymiz.", answers: ["سَنُنَظِّفُ مِرْوَحَةَ الْحَاسُوبِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men tabrik kartasini chizyapman.", words: ["بِطَاقَةَ مُعَايَدَةٍ"], answers: ["أَرْسُمُ بِطَاقَةَ مُعَايَدَةٍ."] },
      { prompt: "Bugun nikoh yilligi.", answers: ["الْيَوْمُ ذِكْرَى الزَّوَاجِ."] },
      { prompt: "Mening ota-onam bu yerda.", answers: ["وَالِدَايَ هُنَا."] },
      { prompt: "Tom (erkak) kecha tabrik kartasini chizdi.", answers: ["رَسَمَ تُوم بِطَاقَةَ مُعَايَدَةٍ أَمْسِ."] },
      { prompt: "Men ota-onam uchun tabrik kartasini chizyapman.", answers: ["أَرْسُمُ بِطَاقَةَ مُعَايَدَةٍ لِوَالِدَيَّ."] },
      { prompt: "Biz ota-onamizning nikoh yilligini unutmaymiz.", answers: ["لَنْ نَنْسَى ذِكْرَى زَوَاجِ وَالِدَيْنَا."] },
      { prompt: "Tom (erkak) ota-onasining nikoh yilligini unutdi.", answers: ["نَسِيَ تُوم ذِكْرَى زَوَاجِ وَالِدَيْهِ."] },
      { prompt: "Sen (ayol) ota-onangning nikoh yilligi uchun tabrik kartasini chizasanmi?", answers: ["هَلْ تَرْسُمِينَ بِطَاقَةَ مُعَايَدَةٍ لِذِكْرَى زَوَاجِ وَالِدَيْكِ؟"] },
      { prompt: "Hozir emas, men va Simka ota-onamning nikoh yilligi uchun tabrik kartasi chizyapmiz.", answers: ["لَيْسَ الْآنَ، أَنَا وَسِيمْكَا نَرْسُمُ بِطَاقَةَ مُعَايَدَةٍ لِذِكْرَى زَوَاجِ وَالِدَيَّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu charchatadigan ish.", words: ["مُتْعِبٌ"], answers: ["هَذَا أَمْرٌ مُتْعِبٌ."] },
      { prompt: "Rasm chizish charchatadigan ish.", answers: ["الرَّسْمُ أَمْرٌ مُتْعِبٌ."] },
      { prompt: "Bu ish charchatmaydi.", answers: ["هَذَا الْأَمْرُ لَيْسَ مُتْعِبًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men senga (erkak) savol bermoqchiman.", words: ["سُؤَالًا"], answers: ["أُرِيدُ أَنْ أَسْأَلَكَ سُؤَالًا."] },
      { prompt: "Men senga (ayol) savol bermoqchiman.", answers: ["أُرِيدُ أَنْ أَسْأَلَكِ سُؤَالًا."] },
      { prompt: "Kecha men Tomdan savol so'radim.", answers: ["سَأَلْتُ تُوم سُؤَالًا أَمْسِ."] },
      { prompt: "Tom sizlardan (ko'plik) savol so'ramoqchi.", answers: ["يُرِيدُ تُوم أَنْ يَسْأَلَكُمْ سُؤَالًا."] },
      { prompt: "Yaxshi bo'ldi, sen (ayol) kelding.", answers: ["جَيِّدٌ أَنَّكِ أَتَيْتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu birinchi yillik.", words: ["السَّنَوِيَّةُ"], answers: ["هَذِهِ السَّنَوِيَّةُ الْأُولَى."] },
      { prompt: "Bu ikkinchi yillik.", answers: ["هَذِهِ السَّنَوِيَّةُ الثَّانِيَةُ."] },
      { prompt: "Bu o'ninchi yillik.", answers: ["هَذِهِ السَّنَوِيَّةُ الْعَاشِرَةُ."] },
      { prompt: "Sen (erkak) uchinchi yillikni yozasanmi yoki to'rtinchisinimi?", words: ["أَمِ"], answers: ["هَلْ تَكْتُبُ السَّنَوِيَّةَ الثَّالِثَةَ أَمِ الرَّابِعَةَ؟"] },
      { prompt: "Bu o'n ikkinchi yillik.", answers: ["هَذِهِ السَّنَوِيَّةُ الثَّانِيَةَ عَشْرَةَ."] },
      { prompt: "Men o'n ikkinchi yillikni yozaymi?", answers: ["هَلْ أَكْتُبُ السَّنَوِيَّةَ الثَّانِيَةَ عَشْرَةَ؟"] },
      { prompt: "Bu o'n birinchi yillikmi yoki o'n ikkinchi yillikmi?", answers: ["هَلْ هَذِهِ السَّنَوِيَّةُ الْحَادِيَةَ عَشْرَةَ أَمِ الثَّانِيَةَ عَشْرَةَ؟"] },
      { prompt: "Men o'n ikkinchi yillikni emas, o'n uchinchi yillikni yozdim.", answers: ["لَمْ أَكْتُبِ السَّنَوِيَّةَ الثَّانِيَةَ عَشْرَةَ بَلِ الثَّالِثَةَ عَشْرَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) bilasanmi, Tom qayerda?", words: ["تَعْلَمُ"], answers: ["هَلْ تَعْلَمُ أَيْنَ تُوم؟"] },
      { prompt: "Sen (ayol) bilasanmi, uzuk qayerda?", answers: ["هَلْ تَعْلَمِينَ أَيْنَ الْخَاتَمُ؟"] },
      { prompt: "Men uzuk qayerdaligini bilmayman.", answers: ["لَا أَعْلَمُ أَيْنَ الْخَاتَمُ."] },
      { prompt: "Sen (erkak) bilmaysanmi, uzuk qayerda?", words: ["أَلَا"], answers: ["أَلَا تَعْلَمُ أَيْنَ الْخَاتَمُ؟"] },
      { prompt: "Siz (ko'plik) bilmaysizlarmi, Nolik qayerda?", answers: ["أَلَا تَعْلَمُونَ أَيْنَ نُولِيكْ؟"] },
      { prompt: "Sen (erkak) bu yerga yozishing mumkin.", words: ["إِمْكَانِكَ"], answers: ["فِي إِمْكَانِكَ أَنْ تَكْتُبَ هُنَا."] },
      { prompt: "Sen (ayol) kutishing mumkin.", answers: ["فِي إِمْكَانِكِ أَنْ تَنْتَظِرِي."] },
      { prompt: "Siz (ko'plik) raqamni ham yozishingiz mumkin.", answers: ["فِي إِمْكَانِكُمْ أَنْ تَكْتُبُوا الرَّقْمَ أَيْضًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men raqamni yozaman.", words: ["الرَّقْمَ"], answers: ["أَكْتُبُ الرَّقْمَ."] },
      { prompt: "Raqamni yozma (erkak).", answers: ["لَا تَكْتُبِ الرَّقْمَ."] },
      { prompt: "Raqamdan oldin bitta bo'sh joy yoz (erkak).", words: ["مَسَافَةً"], answers: ["اُكْتُبْ مَسَافَةً قَبْلَ الرَّقْمِ."] },
      { prompt: "Bo'sh joy, keyin raqam yozinglar, bo'ldi.", words: ["وَكَفَى"], answers: ["اُكْتُبُوا مَسَافَةً ثُمَّ رَقْمًا وَكَفَى."] },
      { prompt: "Yillikni raqam bilan yoz (ayol), bo'ldi.", answers: ["اُكْتُبِي السَّنَوِيَّةَ رَقْمًا وَكَفَى."] },
      { prompt: "Kecha Tom (erkak) bo'sh joy qoldirmasdan raqamni yozdi.", answers: ["كَتَبَ تُوم الرَّقْمَ أَمْسِ بِلَا مَسَافَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) kecha qaytdi.", words: ["عَادَ"], answers: ["عَادَ تُوم أَمْسِ."] },
      { prompt: "Simka (ayol) darrov qaytdi.", words: ["فِي الْحَالِ"], answers: ["عَادَتْ سِيمْكَا فِي الْحَالِ."] },
      { prompt: "Kecha men suvni almashtirdim.", answers: ["غَيَّرْتُ الْمَاءَ أَمْسِ."] },
      { prompt: "Sen (erkak) kutib tur, men darrov qaytaman.", answers: ["انْتَظِرْ، سَأَعُودُ فِي الْحَالِ."] },
      { prompt: "Ertaga men avval suvni almashtiraman.", words: ["أَوَّلًا"], answers: ["غَدًا أَوَّلًا سَأُغَيِّرُ الْمَاءَ."] },
      { prompt: "Ertaga biz avval suvni almashtiramiz, keyin qaytamiz.", answers: ["غَدًا أَوَّلًا سَنُغَيِّرُ الْمَاءَ ثُمَّ سَنَعُودُ."] },
      { prompt: "Sen (ayol) avval suvni almashtirding, keyin darrov qaytding.", answers: ["أَوَّلًا غَيَّرْتِ الْمَاءَ ثُمَّ عُدْتِ فِي الْحَالِ."] },
      { prompt: "Men suvni almashtirmadim va qaytmadim.", answers: ["لَمْ أُغَيِّرِ الْمَاءَ وَلَمْ أَعُدْ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu uzuk.", words: ["خَاتَمٌ"], answers: ["هَذَا خَاتَمٌ."] },
      { prompt: "Onamning uzugi shu yerda.", answers: ["خَاتَمُ أُمِّي هُنَا."] },
      { prompt: "Onam uzugini qoldirdi.", words: ["تَرَكَتْ"], answers: ["تَرَكَتْ أُمِّي خَاتَمَهَا."] },
      { prompt: "Men uzugimni shu yerda qoldirdim.", answers: ["تَرَكْتُ خَاتَمِي هُنَا."] },
      { prompt: "Sen (erkak) uzugingni qoldirma.", answers: ["لَا تَتْرُكْ خَاتَمَكَ."] },
      { prompt: "Tom (erkak) kecha uzugini uyda qoldirdi.", answers: ["تَرَكَ تُوم خَاتَمَهُ فِي الْبَيْتِ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening ota-onamning bayrami.", words: ["مُنَاسَبَةُ"], answers: ["هَذِهِ مُنَاسَبَةُ وَالِدَيَّ."] },
      { prompt: "Men bayramni buzdim.", words: ["أَفْسَدْتُ"], answers: ["أَفْسَدْتُ الْمُنَاسَبَةَ."] },
      { prompt: "Sen (erkak) bayramni buzding.", answers: ["أَفْسَدْتَ الْمُنَاسَبَةَ."] },
      { prompt: "Tom (erkak) ota-onasining nikoh yilligini buzdi.", answers: ["أَفْسَدَ تُوم ذِكْرَى زَوَاجِ وَالِدَيْهِ."] },
      { prompt: "Sen (ayol) bayramni buzmading.", answers: ["لَمْ تُفْسِدِي الْمُنَاسَبَةَ."] },
      { prompt: "Ertaga men bayramni buzmayman.", answers: ["لَنْ أُفْسِدَ الْمُنَاسَبَةَ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men nima qildim?", words: ["فَعَلْتُهُ"], answers: ["مَا الَّذِي فَعَلْتُهُ؟"] },
      { prompt: "Sen (erkak) nima qilding?", answers: ["مَا الَّذِي فَعَلْتَهُ؟"] },
      { prompt: "Tom (erkak) nima qildi?", answers: ["مَا الَّذِي فَعَلَهُ تُوم؟"] },
      { prompt: "Sen (ayol) kecha nima qilding?", answers: ["مَا الَّذِي فَعَلْتِهِ أَمْسِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu rakovina.", words: ["مِغْسَلَةٌ"], answers: ["هَذِهِ مِغْسَلَةٌ."] },
      { prompt: "Men uzukni rakovinaga tushirib yubordim.", words: ["أَسْقَطْتُ"], answers: ["أَسْقَطْتُ الْخَاتَمَ فِي الْمِغْسَلَةِ."] },
      { prompt: "Tom (erkak) telefonni rakovinaga tushirib yubordi.", answers: ["أَسْقَطَ تُوم الْهَاتِفَ فِي الْمِغْسَلَةِ."] },
      { prompt: "Sen (ayol) uzukni rakovinaga tushirib yubording.", answers: ["أَسْقَطْتِ الْخَاتَمَ فِي الْمِغْسَلَةِ."] },
      { prompt: "Biz rakovinaga hech narsa tushirmadik.", answers: ["لَمْ نُسْقِطْ شَيْئًا فِي الْمِغْسَلَةِ."] },
      { prompt: "Tomning uzugi u yerda edi, men uni rakovinaga tushirib yubordim, endi esa u uzoqqa ketib qoldi.", answers: ["كَانَ خَاتَمُ تُوم هُنَاكَ وَأَنَا أَسْقَطْتُهُ فِي الْمِغْسَلَةِ وَالْآنَ ذَهَبَ بَعِيدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Uzuk uzoqqa ketdi.", words: ["بَعِيدًا"], answers: ["ذَهَبَ الْخَاتَمُ بَعِيدًا."] },
      { prompt: "Men uzoqqa ketdim.", answers: ["ذَهَبْتُ بَعِيدًا."] },
      { prompt: "Tom (erkak) uzoqqa ketmadi.", answers: ["لَمْ يَذْهَبْ تُوم بَعِيدًا."] },
      { prompt: "Uzuk uzoqqa ketmagan.", answers: ["لَمْ يَذْهَبِ الْخَاتَمُ بَعِيدًا."] },
      { prompt: "Simka (ayol) uzoqqa ketmadi.", answers: ["لَمْ تَذْهَبْ سِيمْكَا بَعِيدًا."] },
      { prompt: "Biz uzoqqa ketmadik.", answers: ["لَمْ نَذْهَبْ بَعِيدًا."] },
      { prompt: "Ular (erkaklar) uzoqqa ketishmadi.", answers: ["لَمْ يَذْهَبُوا بَعِيدًا."] },
      { prompt: "Sen (erkak) uzoqqa ketma.", answers: ["لَا تَذْهَبْ بَعِيدًا."] },
      { prompt: "Ertaga men uzoqqa ketmayman.", answers: ["لَنْ أَذْهَبَ بَعِيدًا غَدًا."] },
      { prompt: "Ertaga u (erkak) uzoqqa ketmaydi.", answers: ["لَنْ يَذْهَبَ بَعِيدًا غَدًا."] },
      { prompt: "Ertaga sen (ayol) uzoqqa ketmaysan.", answers: ["لَنْ تَذْهَبِي بَعِيدًا غَدًا."] },
      { prompt: "Uzuk rakovinadan uzoqqa ketmaydi.", answers: ["لَنْ يَذْهَبَ الْخَاتَمُ بَعِيدًا عَنِ الْمِغْسَلَةِ.", "لَا يَذْهَبُ الْخَاتَمُ بَعِيدًا عَنِ الْمِغْسَلَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu quvur.", words: ["أُنْبُوبٌ"], answers: ["هَذَا أُنْبُوبٌ."] },
      { prompt: "Bu egilgan quvur.", answers: ["هَذَا أُنْبُوبٌ مُنْحَنٍ."] },
      { prompt: "Rakovina ostida egilgan quvur bor.", answers: ["تَحْتَ الْمِغْسَلَةِ أُنْبُوبٌ مُنْحَنٍ."] },
      { prompt: "Bu maxsus egilgan quvur.", answers: ["هَذَا أُنْبُوبٌ مُنْحَنٍ خَاصٌّ."] },
      { prompt: "Uzuk egilgan quvurda.", answers: ["الْخَاتَمُ فِي الْأُنْبُوبِ الْمُنْحَنِي."] },
      { prompt: "Menda egilgan quvur yo'q, senda (erkak) esa bor.", answers: ["لَيْسَ لَدَيَّ أُنْبُوبٌ مُنْحَنٍ وَلَدَيْكَ أُنْبُوبٌ مُنْحَنٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu kanalizatsiya.", words: ["الصَّرْفُ الصِّحِّيُّ"], answers: ["هَذَا هُوَ الصَّرْفُ الصِّحِّيُّ."] },
      { prompt: "Suv kanalizatsiyaga oqib tushadi.", answers: ["يَنْزِلُ الْمَاءُ إِلَى الصَّرْفِ الصِّحِّيِّ."] },
      { prompt: "Suv rakovinadan quvurga oqib tushadi.", answers: ["يَنْزِلُ الْمَاءُ مِنَ الْمِغْسَلَةِ إِلَى الْأُنْبُوبِ."] },
      { prompt: "Uzuk rakovinadan quvurga tushdi.", answers: ["نَزَلَ الْخَاتَمُ مِنَ الْمِغْسَلَةِ إِلَى الْأُنْبُوبِ."] },
      { prompt: "Suvni almashtirdim, shundan keyin qaytdim.", words: ["بَعْدَ ذَلِكَ"], answers: ["غَيَّرْتُ الْمَاءَ وَبَعْدَ ذَلِكَ عُدْتُ."] },
      { prompt: "Kecha uzuk rakovinadan quvurga tushmadi.", answers: ["لَمْ يَنْزِلِ الْخَاتَمُ مِنَ الْمِغْسَلَةِ إِلَى الْأُنْبُوبِ أَمْسِ."] },
      { prompt: "Suv avval quvurga oqib tushadi, shundan keyin kanalizatsiyaga.", answers: ["يَنْزِلُ الْمَاءُ أَوَّلًا إِلَى الْأُنْبُوبِ وَبَعْدَ ذَلِكَ إِلَى الصَّرْفِ الصِّحِّيِّ."] },
      { prompt: "Shundan keyin uzuk kanalizatsiyaga tushmaydi.", answers: ["وَبَعْدَ ذَلِكَ لَا يَنْزِلُ الْخَاتَمُ إِلَى الصَّرْفِ الصِّحِّيِّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu jo'mrak.", words: ["صُنْبُورٌ"], answers: ["هَذَا صُنْبُورٌ."] },
      { prompt: "Men jo'mrakni yopaman.", answers: ["أُغْلِقُ الصُّنْبُورَ."] },
      { prompt: "Kecha Tom (erkak) jo'mrakni yopdi.", answers: ["أَغْلَقَ تُوم الصُّنْبُورَ أَمْسِ."] },
      { prompt: "Suvning hammasi quvurda.", words: ["كُلُّهُ"], answers: ["الْمَاءُ كُلُّهُ فِي الْأُنْبُوبِ."] },
      { prompt: "Suvning hammasi oqib ketmaydi.", answers: ["لَا يَذْهَبُ الْمَاءُ كُلُّهُ."] },
      { prompt: "Jo'mrakni yopganimda men qaytaman.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا أُغْلِقُ الصُّنْبُورَ أَعُودُ."] },
      { prompt: "Sen (erkak) jo'mrakni yopganingda uzukni qoldirma.", answers: ["عِنْدَمَا تُغْلِقُ الصُّنْبُورَ لَا تَتْرُكِ الْخَاتَمَ."] },
      { prompt: "Siz (ko'plik) jo'mrakni yopganingizda suv quvurga tushadi.", answers: ["عِنْدَمَا تُغْلِقُونَ الصُّنْبُورَ يَنْزِلُ الْمَاءُ إِلَى الْأُنْبُوبِ."] },
      { prompt: "Lekin jo'mrakni yopganimizda rakovinadagi suvning hammasi quvurga tushmaydi.", answers: ["لَكِنْ عِنْدَمَا نُغْلِقُ الصُّنْبُورَ لَا يَنْزِلُ الْمَاءُ كُلُّهُ مِنَ الْمِغْسَلَةِ إِلَى الْأُنْبُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Suvning bir qismi quvurda.", words: ["بَعْضُ"], answers: ["بَعْضُ الْمَاءِ فِي الْأُنْبُوبِ."] },
      { prompt: "Men uyda qolaman.", answers: ["أَبْقَى فِي الْبَيْتِ."] },
      { prompt: "Tom (erkak) kecha uyda qoldi.", answers: ["بَقِيَ تُوم فِي الْبَيْتِ أَمْسِ."] },
      { prompt: "Uzuk quvurda qoladi.", words: ["يَبْقَى"], answers: ["يَبْقَى الْخَاتَمُ فِي الْأُنْبُوبِ."] },
      { prompt: "Suvning bir qismi rakovinada qolmaydi.", answers: ["بَعْضُ الْمَاءِ لَا يَبْقَى فِي الْمِغْسَلَةِ."] },
      { prompt: "Biz suvning bir qismini quvurda qoldiramiz.", answers: ["نَتْرُكُ بَعْضَ الْمَاءِ فِي الْأُنْبُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerda hid yo'q.", words: ["رَائِحَةَ"], answers: ["لَا رَائِحَةَ هُنَا."] },
      { prompt: "Kanalizatsiyada hid bor.", words: ["الْمَصَارِفِ"], answers: ["فِي الْمَصَارِفِ رَائِحَةٌ."] },
      { prompt: "Tom (erkak) uyga yetib keldi.", answers: ["وَصَلَ تُوم إِلَى الْمَنْزِلِ."] },
      { prompt: "Hid uyga keladi.", answers: ["تَصِلُ الرَّائِحَةُ إِلَى الْمَنْزِلِ."] },
      { prompt: "Hid uyga kelmaydi.", answers: ["لَا تَصِلُ الرَّائِحَةُ إِلَى الْمَنْزِلِ."] },
      { prompt: "Bu quvur shunday yasalgan.", answers: ["صُنِعَ هَذَا الْأُنْبُوبُ بِهَذِهِ الطَّرِيقَةِ."] },
      { prompt: "Rakovina shunday yasalgan.", answers: ["صُنِعَتِ الْمِغْسَلَةُ بِهَذِهِ الطَّرِيقَةِ."] },
      { prompt: "Bu asboblar sumkasi maxsus tarzda yasalgan.", answers: ["صُنِعَتْ حَقِيبَةُ الْأَدَوَاتِ هَذِهِ بِطَرِيقَةٍ خَاصَّةٍ."] },
      { prompt: "Men jo'mrakni yopaman, shunda suv ketmaydi.", words: ["حَتَّى"], answers: ["أُغْلِقُ الصُّنْبُورَ حَتَّى لَا يَذْهَبَ الْمَاءُ."] },
      { prompt: "Sen (erkak) uzukni qoldirma, shunda u uzoqqa ketmaydi.", words: ["حَتَّى"], answers: ["لَا تَتْرُكِ الْخَاتَمَ حَتَّى لَا يَذْهَبَ بَعِيدًا."] },
      { prompt: "Quvur shunday yasalgan, shunda suv uyga kelmaydi.", words: ["حَتَّى"], answers: ["صُنِعَ الْأُنْبُوبُ بِهَذِهِ الطَّرِيقَةِ حَتَّى لَا يَصِلَ الْمَاءُ إِلَى الْمَنْزِلِ."] },
      { prompt: "Men yozaman, shunda sen (ayol) unutmaysan.", words: ["حَتَّى"], answers: ["أَكْتُبُ حَتَّى لَا تَنْسَيْ."] },
      { prompt: "Bu quvur kanalizatsiyadagi hid rakovinadan uyga kelmasligi uchun shunday qilib yasalgan.", words: ["حَتَّى"], answers: ["لَقَدْ صُنِعَ هَذَا الْأُنْبُوبُ بِهَذِهِ الطَّرِيقَةِ حَتَّى لَا تَصِلَ الرَّائِحَةُ مِنَ الصَّرْفِ الصِّحِّيِّ إِلَى الْمَنْزِلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) mendan og'irroq.", answers: ["تُوم أَثْقَلُ مِنِّي."] },
      { prompt: "Men sendan (erkak) og'irroqman.", answers: ["أَنَا أَثْقَلُ مِنْكَ."] },
      { prompt: "Sumka kompyuterdan og'irroq.", words: ["أَثْقَلُ"], answers: ["الْحَقِيبَةُ أَثْقَلُ مِنَ الْحَاسُوبِ."] },
      { prompt: "Uzuk suvdan og'irroq.", words: ["أَثْقَلُ"], answers: ["الْخَاتَمُ أَثْقَلُ مِنَ الْمَاءِ."] },
      { prompt: "Uzuk suvdan og'irroq emas.", answers: ["الْخَاتَمُ لَيْسَ أَثْقَلَ مِنَ الْمَاءِ."] },
      { prompt: "Simkaning sumkasi mening sumkamdan og'irroq.", answers: ["حَقِيبَةُ سِيمْكَا أَثْقَلُ مِنْ حَقِيبَتِي."] },
      { prompt: "Kecha suv uzukdan og'irroq edi.", answers: ["كَانَ الْمَاءُ أَثْقَلَ مِنَ الْخَاتَمِ أَمْسِ."] },
      { prompt: "Uzuk suvdan og'irroq, shuning uchun quvurda qoladi.", answers: ["الْخَاتَمُ أَثْقَلُ مِنَ الْمَاءِ لِذَلِكَ يَبْقَى فِي الْأُنْبُوبِ."] }
    ]
  },
  {
    instruction: "«Agar..., unda...» tuzilmasini إِنْ ... فَـ bilan ifodalang.",
    items: [
      { prompt: "Agar uzuk rakovinaga tushsa, u uzoqqa ketmaydi.", answers: ["إِنْ سَقَطَ الْخَاتَمُ فِي الْمِغْسَلَةِ فَلَنْ يَذْهَبَ بَعِيدًا."] },
      { prompt: "Agar sen (erkak) jo'mrakni yopsang, suv ketmaydi.", answers: ["إِنْ أَغْلَقْتَ الصُّنْبُورَ فَلَنْ يَذْهَبَ الْمَاءُ."] },
      { prompt: "Agar Tom (erkak) kelsa, men yashirinmayman.", answers: ["إِنْ حَضَرَ تُوم فَلَنْ أَخْتَبِئَ."] },
      { prompt: "U uzoqqa ketmaydi, aksincha, quvurda qoladi.", words: ["بَلْ"], answers: ["لَنْ يَذْهَبَ بَعِيدًا بَلْ سَيَبْقَى فِي الْأُنْبُوبِ."] },
      { prompt: "Uzuk suvda qolmaydi, aksincha, quvurga tushadi.", words: ["بَلْ"], answers: ["لَنْ يَبْقَى الْخَاتَمُ فِي الْمَاءِ بَلْ سَيَنْزِلُ إِلَى الْأُنْبُوبِ."] },
      { prompt: "Agar sizlardan (ko'plik) biri telefonni rakovinaga tushirsa, u uzoqqa ketmaydi.", answers: ["إِنْ سَقَطَ مِنْكُمُ الْهَاتِفُ فِي الْمِغْسَلَةِ فَلَنْ يَذْهَبَ بَعِيدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bizda imkoniyat bor.", words: ["فُرْصَةٌ"], answers: ["لَدَيْنَا فُرْصَةٌ."] },
      { prompt: "Menda imkoniyat yo'q.", answers: ["لَيْسَ لَدَيَّ فُرْصَةٌ."] },
      { prompt: "Bu shuni anglatadiki, uzuk quvurda.", answers: ["هَذَا يَعْنِي أَنَّ الْخَاتَمَ فِي الْأُنْبُوبِ."] },
      { prompt: "Bu shuni anglatadiki, sizlarda (ko'plik) imkoniyat bor.", answers: ["هَذَا يَعْنِي أَنَّ لَدَيْكُمْ فُرْصَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Biz uzukni quvurdan chiqaramiz.", answers: ["نُخْرِجُ الْخَاتَمَ مِنَ الْأُنْبُوبِ."] },
      { prompt: "Men uzukni quvurdan chiqardim.", answers: ["أَخْرَجْتُ الْخَاتَمَ مِنَ الْأُنْبُوبِ."] },
      { prompt: "Sen (erkak) uzukni chiqarding.", answers: ["أَخْرَجْتَ الْخَاتَمَ."] },
      { prompt: "Tom (erkak) uzukni rakovinadan chiqarmadi.", answers: ["لَمْ يُخْرِجْ تُوم الْخَاتَمَ مِنَ الْمِغْسَلَةِ."] },
      { prompt: "Qanday qilib uzukni quvurdan chiqaramiz?", answers: ["كَيْفَ سَنُخْرِجُ الْخَاتَمَ مِنَ الْأُنْبُوبِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men uzuk qayerdaligini bilmayman.", words: ["أَدْرِي"], answers: ["لَا أَدْرِي أَيْنَ الْخَاتَمُ."] },
      { prompt: "Men suzishni bilaman.", words: ["السِّبَاحَةَ"], answers: ["أَعْرِفُ السِّبَاحَةَ."] },
      { prompt: "Men suzishni bilmayman.", answers: ["لَا أَعْرِفُ السِّبَاحَةَ."] },
      { prompt: "Tom (erkak) suzishni biladi.", answers: ["يَعْرِفُ تُوم السِّبَاحَةَ."] },
      { prompt: "Sen (ayol) suzishni bilasanmi?", answers: ["هَلْ تَعْرِفِينَ السِّبَاحَةَ؟"] },
      { prompt: "Siz (ko'plik) suzishni bilmaysizlar, men ham bilmayman.", answers: ["لَا تَعْرِفُونَ السِّبَاحَةَ وَأَنَا لَا أَعْرِفُهَا أَيْضًا."] }
    ]
  },
  {
    items: [
      { prompt: "Xavotir olma (erkak).", words: ["تَقْلَقْ"], answers: ["لَا تَقْلَقْ."] },
      { prompt: "Xavotir olma (ayol).", answers: ["لَا تَقْلَقِي."] },
      { prompt: "Xavotir olmanglar.", answers: ["لَا تَقْلَقُوا."] },
      { prompt: "Har doim yechim bor.", words: ["دَائِمًا"], answers: ["هُنَاكَ حَلٌّ دَائِمًا."] },
      { prompt: "Menda yechim bor.", answers: ["لَدَيَّ حَلٌّ."] },
      { prompt: "Senda (erkak) yechim yo'qmi?", answers: ["أَلَيْسَ لَدَيْكَ حَلٌّ؟"] },
      { prompt: "Tom, uzuk uchun xavotir olma (erkak), bizda yechim bor.", answers: ["يَا تُوم لَا تَقْلَقْ عَلَى الْخَاتَمِ لَدَيْنَا حَلٌّ."] },
      { prompt: "Xavotir olma (ayol), men har doim yechim topaman.", answers: ["لَا تَقْلَقِي، دَائِمًا أَجِدُ حَلًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Menda iplar bor.", words: ["خُيُوطٌ"], answers: ["لَدَيَّ خُيُوطٌ."] },
      { prompt: "Senda (erkak) iplar bormi?", answers: ["هَلْ لَدَيْكَ خُيُوطٌ؟"] },
      { prompt: "Menda juda ko'p.", words: ["الْكَثِيرُ"], answers: ["لَدَيَّ الْكَثِيرُ."] },
      { prompt: "Senda (ayol) ignalar bormi?", words: ["إِبَرٌ"], answers: ["هَلْ لَدَيْكِ إِبَرٌ؟"] },
      { prompt: "Bu kichik patlar.", words: ["رِيشَاتٌ"], answers: ["هَذِهِ رِيشَاتٌ صَغِيرَةٌ."] },
      { prompt: "Bizda ko'p ignalar yo'q.", answers: ["لَيْسَ لَدَيْنَا الْكَثِيرُ مِنَ الْإِبَرِ."] },
      { prompt: "Tomda juda ko'p iplar bor, menda esa ignalar.", answers: ["لَدَى تُوم الْكَثِيرُ مِنَ الْخُيُوطِ وَلَدَيَّ إِبَرٌ."] },
      { prompt: "Kichik patlar, iplar va ignalar sumkada.", answers: ["رِيشَاتٌ صَغِيرَةٌ وَخُيُوطٌ وَإِبَرٌ فِي الْحَقِيبَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ipni olib kel (erkak).", words: ["أَحْضِرِ"], answers: ["أَحْضِرِ الْخَيْطَ."] },
      { prompt: "Ignalarni olib kel (ayol).", answers: ["أَحْضِرِي الْإِبَرَ."] },
      { prompt: "Men bir necha soniyada qaytaman.", words: ["ثَوَانٍ"], answers: ["سَأَعُودُ فِي ثَوَانٍ."] },
      { prompt: "Sen (erkak) iplarni olib kel, men esa bir necha soniyada qaytaman.", answers: ["أَحْضِرِ الْخُيُوطَ وَأَنَا سَأَعُودُ فِي ثَوَانٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu payvandlash uskunasi.", words: ["آلَةُ اللِّحَامِ"], answers: ["هَذِهِ آلَةُ اللِّحَامِ."] },
      { prompt: "Menda payvandlash uskunasi bor.", answers: ["لَدَيَّ آلَةُ اللِّحَامِ."] },
      { prompt: "Kompyuterni tuzatib bo'lmaydi.", words: ["إِصْلَاحُ"], answers: ["لَا يُمْكِنُ إِصْلَاحُ الْحَاسُوبِ."] },
      { prompt: "Rakovinani tuzatish mumkin.", answers: ["يُمْكِنُ إِصْلَاحُ الْمِغْسَلَةِ."] },
      { prompt: "Faqat Tom (erkak) keldi.", words: ["إِلَّا"], answers: ["لَمْ يَحْضُرْ إِلَّا تُوم."] },
      { prompt: "Jo'mrakni faqat Tom (erkak) yopdi.", answers: ["لَمْ يُغْلِقِ الصُّنْبُورَ إِلَّا تُوم."] },
      { prompt: "Quvurni faqat payvandlash uskunasi bilan tuzatish mumkin.", answers: ["لَا يُمْكِنُ إِصْلَاحُ الْأُنْبُوبِ إِلَّا بِآلَةِ اللِّحَامِ."] },
      { prompt: "Men rakovinani faqat iplar bilan tuzata olaman.", answers: ["لَا أَسْتَطِيعُ إِصْلَاحَ الْمِغْسَلَةِ إِلَّا بِالْخُيُوطِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men ipga muhtojman.", words: ["أَحْتَاجُ"], answers: ["أَحْتَاجُ إِلَى خَيْطٍ."] },
      { prompt: "Menga sening (erkak) sumkang kerak.", answers: ["أَحْتَاجُ إِلَى حَقِيبَتِكَ."] },
      { prompt: "Menga sening (ayol) asboblar sumkang kerak.", answers: ["أَحْتَاجُ إِلَى حَقِيبَةِ أَدَوَاتِكِ."] },
      { prompt: "Biz payvandlash uskunasiga muhtojmiz.", answers: ["نَحْتَاجُ إِلَى آلَةِ اللِّحَامِ."] },
      { prompt: "Sen (erkak) nimaga muhtojsan?", answers: ["إِلَى مَاذَا تَحْتَاجُ؟"] },
      { prompt: "Menga biroz vaqt kerak.", answers: ["أَحْتَاجُ إِلَى بَعْضِ الْوَقْتِ."] },
      { prompt: "Tom (erkak) sumkamga biroz vaqtga muhtoj.", words: ["لِبَعْضِ الْوَقْتِ"], answers: ["يَحْتَاجُ تُوم إِلَى حَقِيبَتِي لِبَعْضِ الْوَقْتِ."] },
      { prompt: "Kecha men sening (erkak) sumkangga biroz vaqtga muhtoj edim.", answers: ["كُنْتُ أَحْتَاجُ إِلَى حَقِيبَتِكَ لِبَعْضِ الْوَقْتِ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tasodif.", words: ["مُصَادَفَةٌ"], answers: ["هَذِهِ مُصَادَفَةٌ."] },
      { prompt: "Qarang-a, tasodifni! Menga ham sumka kerak.", answers: ["يَا لِلْمُصَادَفَةِ، أَنَا أَيْضًا أَحْتَاجُ إِلَى حَقِيبَةٍ."] },
      { prompt: "Qanday tasodif, Nolik! Sen (erkak) ham keldingmi?", answers: ["يَا لِلْمُصَادَفَةِ يَا نُولِيكْ، أَنْتَ أَيْضًا حَضَرْتَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men sening (erkak) sumkangni tezda qaytaraman.", words: ["بِسُرْعَةٍ"], answers: ["سَأُعِيدُ حَقِيبَتَكَ بِسُرْعَةٍ."] },
      { prompt: "Men sening (ayol) asboblar sumkangni olaman.", words: ["سَآخُذُ"], answers: ["سَآخُذُ حَقِيبَةَ أَدَوَاتِكِ."] },
      { prompt: "Tom (erkak) tez ishlaydi.", answers: ["يَعْمَلُ تُوم بِسُرْعَةٍ."] },
      { prompt: "Biz ipni tezda olib kelamiz.", answers: ["سَنُحْضِرُ الْخَيْطَ بِسُرْعَةٍ."] },
      { prompt: "Masya (ayol), unda sumkangni olaman va tezda qaytaraman.", answers: ["إِذًا سَآخُذُ حَقِيبَتَكِ وَسَأُعِيدُهَا بِسُرْعَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Biz yordam berish uchun yashaymiz.", words: ["لِلْمُسَاعَدَةِ"], answers: ["نَعِيشُ لِلْمُسَاعَدَةِ."] },
      { prompt: "Tom (erkak) yordam berish uchun yashaydi.", answers: ["يَعِيشُ تُوم لِلْمُسَاعَدَةِ."] },
      { prompt: "Bu mashina va qurilmalar.", words: ["الْآلَاتُ وَالْأَجْهِزَةُ"], answers: ["هَذِهِ الْآلَاتُ وَالْأَجْهِزَةُ."] },
      { prompt: "Biz mashina va qurilmalarga yordam beramiz.", answers: ["نُسَاعِدُ الْآلَاتِ وَالْأَجْهِزَةَ."] },
      { prompt: "Men qurilmalarga yordam berish uchun yashayman.", answers: ["أَعِيشُ لِمُسَاعَدَةِ الْأَجْهِزَةِ."] },
      { prompt: "Fiksiklar mashinalarga yordam berish uchun yashaydi.", answers: ["يَعِيشُ الْفِيكْسِيزُ لِمُسَاعَدَةِ الْآلَاتِ."] },
      { prompt: "Sen (ayol) qurilmalarga yordam berish uchun yashamaysan.", answers: ["لَا تَعِيشِينَ لِمُسَاعَدَةِ الْأَجْهِزَةِ."] },
      { prompt: "Kecha biz mashina va qurilmalarga yordam berdik.", answers: ["سَاعَدْنَا الْآلَاتِ وَالْأَجْهِزَةَ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Mashina katta.", words: ["كَبِيرَةٌ"], answers: ["الْآلَةُ كَبِيرَةٌ."] },
      { prompt: "Fiksiklar kichkina.", words: ["صِغَارٌ"], answers: ["الْفِيكْسِيزُ صِغَارٌ."] },
      { prompt: "Mashinalar juda katta.", answers: ["الْآلَاتُ كَبِيرَةٌ جِدًّا."] },
      { prompt: "Mashinalar katta, Nolik (erkak) esa juda kichkina.", answers: ["الْآلَاتُ كَبِيرَةٌ وَنُولِيكْ صَغِيرٌ جِدًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Ilgari men kichkina edim.", words: ["قَدِيمًا"], answers: ["قَدِيمًا كُنْتُ صَغِيرًا."] },
      { prompt: "Ilgari Tom (erkak) bu yerda ishlardi.", answers: ["قَدِيمًا كَانَ تُوم يَعْمَلُ هُنَا."] },
      { prompt: "Ilgari biz iplardan foydalanardik.", answers: ["قَدِيمًا كُنَّا نَسْتَعِينُ بِالْخُيُوطِ."] },
      { prompt: "Ilgari sen (ayol) ignalar bilan ishlarding.", answers: ["قَدِيمًا كُنْتِ تَعْمَلِينَ بِالْإِبَرِ."] },
      { prompt: "Ular (erkaklar) ilgari qurilmalarga yordam berishardi.", answers: ["قَدِيمًا كَانُوا يُسَاعِدُونَ الْأَجْهِزَةَ."] },
      { prompt: "Ilgari Simka (ayol) iplardan foydalanib ishlardi.", answers: ["قَدِيمًا كَانَتْ سِيمْكَا تَعْمَلُ مُسْتَعِينَةً بِالْخُيُوطِ."] },
      { prompt: "Ilgari ular (erkaklar) topgan har qanday narsadan foydalanishardi.", answers: ["قَدِيمًا كَانُوا يَسْتَعِينُونَ بِأَيِّ شَيْءٍ يَجِدُونَهُ."] },
      { prompt: "Hozir biz topgan har qanday narsadan foydalanmaymiz.", answers: ["الْآنَ لَا نَسْتَعِينُ بِأَيِّ شَيْءٍ نَجِدُهُ."] },
      { prompt: "Ilgari Fiksiklar uyda topgan har qanday ipdan foydalanib ishlashardi.", answers: ["قَدِيمًا كَانَ الْفِيكْسِيزُ يَعْمَلُونَ مُسْتَعِينِينَ بِأَيِّ خَيْطٍ يَجِدُونَهُ فِي الْبَيْتِ."] }
    ]
  },
  {
    instruction: "«...esa» ma'nosini أَمَّا ... فَـ tuzilmasi bilan ifodalang.",
    items: [
      { prompt: "Hozir esa ularda (erkaklar) sumkalar bor.", answers: ["أَمَّا الْآنَ فَلَدَيْهِمْ حَقَائِبُ."] },
      { prompt: "Bolalar esa uyda qoladi.", answers: ["أَمَّا الْأَطْفَالُ فَيَبْقَوْنَ فِي الْبَيْتِ."] },
      { prompt: "Tom (erkak) ishlaydi, Simka (ayol) esa o'qiydi.", answers: ["أَمَّا تُوم فَيَعْمَلُ وَأَمَّا سِيمْكَا فَتَدْرُسُ."] },
      { prompt: "Ilgari men kichkina edim, hozir esa kattaman.", answers: ["قَدِيمًا كُنْتُ صَغِيرًا أَمَّا الْآنَ فَأَنَا كَبِيرٌ."] },
      { prompt: "Menda iplar bor, senda (erkak) esa ignalar bor.", answers: ["أَمَّا أَنَا فَلَدَيَّ خُيُوطٌ وَأَمَّا أَنْتَ فَلَدَيْكَ إِبَرٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ryukzak.", words: ["حَقِيبَةُ ظَهْرٍ"], answers: ["هَذِهِ حَقِيبَةُ ظَهْرٍ."] },
      { prompt: "Menda asboblar uchun ryukzak bor.", answers: ["لَدَيَّ حَقِيبَةُ ظَهْرٍ لِلْأَدَوَاتِ."] },
      { prompt: "Sumka ichida iplar bor.", answers: ["فِي دَاخِلِ الْحَقِيبَةِ خُيُوطٌ."] },
      { prompt: "Sumkada har xil asboblar bor.", words: ["أَنْوَاعِ"], answers: ["فِي الْحَقِيبَةِ جَمِيعُ أَنْوَاعِ الْأَدَوَاتِ."] },
      { prompt: "Sen (ayol) ryukzak ichida har xil iplarni topasan.", answers: ["تَجِدِينَ فِي دَاخِلِ حَقِيبَةِ الظَّهْرِ جَمِيعَ أَنْوَاعِ الْخُيُوطِ."] },
      { prompt: "Ular (erkaklar) ryukzakda hamma turdagi ignalarni topmaydi.", answers: ["لَا يَجِدُونَ فِي حَقِيبَةِ الظَّهْرِ جَمِيعَ أَنْوَاعِ الْإِبَرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ilgak.", words: ["خُطَّافٌ"], answers: ["هَذَا خُطَّافٌ."] },
      { prompt: "Bu magnit.", words: ["مِغْنَاطِيسٌ"], answers: ["هَذَا مِغْنَاطِيسٌ."] },
      { prompt: "Bu soyabon.", words: ["مِظَلَّةٌ"], answers: ["هَذِهِ مِظَلَّةٌ."] },
      { prompt: "Sumka tez aylanadi.", answers: ["تَدُورُ الْحَقِيبَةُ بِسُرْعَةٍ."] },
      { prompt: "Men ilgak yoki magnit olib kelaman.", answers: ["أُحْضِرُ خُطَّافًا أَوْ مِغْنَاطِيسًا."] },
      { prompt: "Sumka soyabonni chiqaradi.", answers: ["تُخْرِجُ الْحَقِيبَةُ مِظَلَّةً."] },
      { prompt: "Tugmani bos (ayol), shunda sumka ilgakni chiqaradi.", answers: ["اضْغَطِي الزِّرَّ حَتَّى تُخْرِجَ الْحَقِيبَةُ خُطَّافًا."] },
      { prompt: "Kecha sumka tez aylanmadi.", answers: ["لَمْ تَدُرِ الْحَقِيبَةُ بِسُرْعَةٍ أَمْسِ."] },
      { prompt: "Tugmani bos (ayol), shunda ryukzak tez aylana boshlaydi va ip, igna yoki magnitni chiqaradi.", answers: ["اضْغَطِي الزِّرَّ حَتَّى تَدُورَ حَقِيبَةُ الظَّهْرِ بِسُرْعَةٍ وَتُخْرِجَ خَيْطًا أَوْ إِبْرَةً أَوْ مِغْنَاطِيسًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu katta Fiksik.", words: ["بَالِغٌ"], answers: ["هَذَا فِيكْسِيٌّ بَالِغٌ."] },
      { prompt: "Har bir Fiksikning sumkasi bor.", words: ["لِكُلِّ"], answers: ["لِكُلِّ فِيكْسِيٍّ حَقِيبَةٌ."] },
      { prompt: "Bu sumka Tomga tegishli.", answers: ["هَذِهِ الْحَقِيبَةُ خَاصَّةٌ بِتُوم."] },
      { prompt: "Har bir bolaning o'ziga tegishli ipi bor.", answers: ["لِكُلِّ طِفْلٍ خَيْطُهُ الْخَاصُّ بِهِ."] },
      { prompt: "Menda o'zimga tegishli asboblar sumkasi bor.", answers: ["لَدَيَّ حَقِيبَةُ أَدَوَاتٍ خَاصَّةٌ بِي."] },
      { prompt: "Har bir katta Fiksikning o'ziga tegishli ryukzagi bor.", answers: ["لِكُلِّ فِيكْسِيٍّ بَالِغٍ حَقِيبَةُ ظَهْرٍ خَاصَّةٌ بِهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men jiddiy o'qiyman.", words: ["بِالْجِدِّ"], answers: ["أَدْرُسُ بِالْجِدِّ."] },
      { prompt: "Bola jiddiy o'qiydi.", answers: ["يَدْرُسُ الطِّفْلُ بِالْجِدِّ."] },
      { prompt: "Bolalar esa jiddiy o'qishlari kerak.", answers: ["أَمَّا الْأَطْفَالُ فَعَلَيْهِمْ أَنْ يَدْرُسُوا بِالْجِدِّ."] }
    ]
  },
  {
    items: [
      { prompt: "Imtihon ertaga.", words: ["الِاخْتِبَارُ"], answers: ["الِاخْتِبَارُ غَدًا."] },
      { prompt: "Imtihondan o'tish charchatadigan ish.", words: ["اجْتِيَازُ"], answers: ["اجْتِيَازُ الِاخْتِبَارِ أَمْرٌ مُتْعِبٌ."] },
      { prompt: "Tom (erkak) imtihondan o'tdi.", answers: ["اجْتَازَ تُوم الِاخْتِبَارَ."] },
      { prompt: "Men sumkani oldim.", answers: ["حَصَلْتُ عَلَى حَقِيبَةٍ."] },
      { prompt: "Men huquqlarimni olaman.", words: ["حُقُوقِي"], answers: ["أَحْصُلُ عَلَى حُقُوقِي."] },
      { prompt: "Sen (ayol) uzukni olishingdan oldin kut.", words: ["قَبْلَ أَنْ"], answers: ["انْتَظِرِي قَبْلَ أَنْ تَحْصُلِي عَلَى الْخَاتَمِ."] },
      { prompt: "Men sumkani olishimdan oldin imtihondan o'taman.", answers: ["أَجْتَازُ الِاخْتِبَارَ قَبْلَ أَنْ أَحْصُلَ عَلَى الْحَقِيبَةِ."] },
      { prompt: "Tom (erkak) katta Fiksik huquqlarini olishdan oldin imtihondan o'tishi kerak.", answers: ["عَلَى تُوم أَنْ يَجْتَازَ اخْتِبَارًا قَبْلَ أَنْ يَحْصُلَ عَلَى حُقُوقِ الْفِيكْسِيِّ الْبَالِغِ."] },
      { prompt: "Shundan keyin, bolalar o'z sumkalarini olishdan oldin, imtihondan o'tish kerak.", answers: ["وَبَعْدَهَا اجْتِيَازُ اخْتِبَارٍ قَبْلَ أَنْ يَحْصُلَ الْأَطْفَالُ عَلَى حَقَائِبِهِمُ الْخَاصَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ha, xuddi shunday.", words: ["أَجَلْ"], answers: ["أَجَلْ، هَكَذَا."] },
      { prompt: "Yo'q, bunday emas.", words: ["الشَّكْلِ"], answers: ["لَيْسَ بِهَذَا الشَّكْلِ."] },
      { prompt: "Bu shakl yaxshi emas.", answers: ["هَذَا الشَّكْلُ لَيْسَ جَيِّدًا."] },
      { prompt: "Men uzukni mana bunday chiqaraman.", words: ["هَكَذَا"], answers: ["أُخْرِجُ الْخَاتَمَ هَكَذَا."] },
      { prompt: "Men yuqoriga chiqaman.", words: ["الْأَعْلَى"], answers: ["أَصْعَدُ إِلَى الْأَعْلَى."] },
      { prompt: "Pastga tush (erkak).", words: ["الْأَسْفَلِ"], answers: ["انْزِلْ إِلَى الْأَسْفَلِ."] },
      { prompt: "Sumka pastda, ip esa yuqorida.", answers: ["الْحَقِيبَةُ فِي الْأَسْفَلِ وَالْخَيْطُ فِي الْأَعْلَى."] },
      { prompt: "Ha, to'g'ri, bu uzuk.", words: ["صَحِيحٌ"], answers: ["أَجَلْ صَحِيحٌ، هَذَا خَاتَمٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Senga (ayol) ip beraman.", words: ["أُعْطِيكِ"], answers: ["أُعْطِيكِ خَيْطًا."] },
      { prompt: "Senga (erkak) igna beraman.", answers: ["أُعْطِيكَ إِبْرَةً."] },
      { prompt: "Tom (erkak) menga uzukni berdi.", answers: ["أَعْطَانِي تُوم الْخَاتَمَ."] },
      { prompt: "Sen (ayol) bizga sumkani berasanmi?", answers: ["هَلْ تُعْطِينَنَا الْحَقِيبَةَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Meni yuqoriga tort (erkak).", words: ["اسْحَبْنِي"], answers: ["اسْحَبْنِي إِلَى أَعْلَى."] },
      { prompt: "Meni yuqoriga tort (ayol).", words: ["اسْحَبِينِي"], answers: ["اسْحَبِينِي إِلَى أَعْلَى."] },
      { prompt: "Meni yuqoriga tortinglar.", answers: ["اسْحَبُونِي إِلَى أَعْلَى."] },
      { prompt: "Ipni tort (erkak).", answers: ["اسْحَبِ الْخَيْطَ."] },
      { prompt: "Ipni tort (ayol).", answers: ["اسْحَبِي الْخَيْطَ."] },
      { prompt: "Sumkani pastga tort (erkak).", answers: ["اسْحَبِ الْحَقِيبَةَ إِلَى الْأَسْفَلِ."] },
      { prompt: "Meni tortma (erkak).", answers: ["لَا تَسْحَبْنِي."] },
      { prompt: "Tom, uzukni quvurdan tort (erkak).", answers: ["يَا تُوم، اسْحَبِ الْخَاتَمَ مِنَ الْأُنْبُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men ipni qattiq tortaman.", words: ["أَشُدُّ"], answers: ["أَشُدُّ الْخَيْطَ بِقُوَّةٍ."] },
      { prompt: "Sen (erkak) ipni qattiq tortasan.", answers: ["تَشُدُّ الْخَيْطَ بِقُوَّةٍ."] },
      { prompt: "Tom (erkak) ipni qattiq tortdi.", answers: ["شَدَّ تُوم الْخَيْطَ بِقُوَّةٍ."] },
      { prompt: "U (ayol) aytyapti: jo'mrakni yop (erkak).", words: ["إِنَّهَا تَقُولُ"], answers: ["إِنَّهَا تَقُولُ أَغْلِقِ الصُّنْبُورَ."] },
      { prompt: "U (erkak) aytyapti: men kelaman.", answers: ["إِنَّهُ يَقُولُ سَأَحْضُرُ."] },
      { prompt: "Simka (ayol) aytyapti: ipni qattiq tortinglar.", answers: ["إِنَّهَا تَقُولُ شُدُّوا الْخَيْطَ بِقُوَّةٍ."] },
      { prompt: "U (erkak) aytyapti: ipni qattiq tortganimda meni pastga tort (erkak).", answers: ["إِنَّهُ يَقُولُ عِنْدَمَا أَشُدُّ الْخَيْطَ بِقُوَّةٍ اسْحَبْنِي إِلَى الْأَسْفَلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men tushundim.", words: ["فَهِمْتُ"], answers: ["فَهِمْتُ."] },
      { prompt: "Sen (erkak) tushundingmi?", answers: ["هَلْ فَهِمْتَ؟"] },
      { prompt: "Tom (erkak) tushundi.", answers: ["فَهِمَ تُوم."] },
      { prompt: "Simka (ayol) tushundi.", answers: ["فَهِمَتْ سِيمْكَا."] },
      { prompt: "Tom (erkak): bilmayman, dedi.", words: ["قَالَ"], answers: ["قَالَ تُوم لَا أَدْرِي."] },
      { prompt: "Simka (ayol): xavotir olma (erkak), dedi.", answers: ["قَالَتْ سِيمْكَا لَا تَقْلَقْ."] },
      { prompt: "Men uning (erkak) aytganini tushundim.", words: ["مَا قَالَهُ"], answers: ["فَهِمْتُ مَا قَالَهُ."] },
      { prompt: "Sen (erkak) uning (ayol) aytganini tushunmading.", answers: ["لَمْ تَفْهَمْ مَا قَالَتْهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) xavotir olishing shart emas.", words: ["لَا دَاعِيَ"], answers: ["لَا دَاعِيَ لِأَنْ تَقْلَقَ."] },
      { prompt: "Sen (ayol) kutishing shart emas.", answers: ["لَا دَاعِيَ لِأَنْ تَنْتَظِرِي."] },
      { prompt: "Men bu yerda kutishim shart emas.", answers: ["لَا دَاعِيَ لِأَنْ أَنْتَظِرَ هُنَا."] },
      { prompt: "Siz (ko'plik) jo'mrakni yopishingiz shart emas.", answers: ["لَا دَاعِيَ لِأَنْ تُغْلِقُوا الصُّنْبُورَ."] },
      { prompt: "Sen (ayol) Tomning aytganini takrorlashing shart emas.", answers: ["لَا دَاعِيَ لِأَنْ تُعِيدِي مَا قَالَهُ تُوم."] },
      { prompt: "Biz Simkaning (ayol) aytganini takrorlashimiz shart emas.", answers: ["لَا دَاعِيَ لِأَنْ نُعِيدَ مَا قَالَتْهُ سِيمْكَا."] }
    ]
  },
  {
    items: [
      { prompt: "Simka va Nolik, ikkalangizga rahmat.", words: ["لَكُمَا"], answers: ["سِيمْكَا، نُولِيكْ، شُكْرًا لَكُمَا."] },
      { prompt: "Ikkalangiz qayerdasizlar?", answers: ["أَيْنَ أَنْتُمَا؟"] },
      { prompt: "Ikkalangiz qaytdingizmi?", words: ["عُدْتُمَا"], answers: ["هَلْ عُدْتُمَا؟"] },
      { prompt: "Ikkalangizning fikringiz qanday?", words: ["رَأْيُكُمَا"], answers: ["مَا رَأْيُكُمَا؟"] },
      { prompt: "Men ikkalangizdan savol so'ramoqchiman.", words: ["أَسْأَلَكُمَا"], answers: ["أُرِيدُ أَنْ أَسْأَلَكُمَا سُؤَالًا."] },
      { prompt: "Sizlar (ikkalangiz) vaziyatni qutqardingizlar.", words: ["أَنْقَذْتُمَا"], answers: ["أَنْقَذْتُمَا الْمَوْقِفَ."] },
      { prompt: "Sizlar (ikkalangiz) uzukni topdingizlar.", answers: ["وَجَدْتُمَا الْخَاتَمَ."] },
      { prompt: "Ikkalangiz bu yerda kutinglar.", answers: ["انْتَظِرَا هُنَا."] },
      { prompt: "Ikkalangizga ip beraman.", answers: ["أُعْطِيكُمَا خَيْطًا."] },
      { prompt: "Ikkalangiz menga yordam berdingizlar.", answers: ["سَاعَدْتُمَانِي."] },
      { prompt: "Ikkalangizning sumkangiz yo'qolgan.", answers: ["حَقِيبَتُكُمَا مَفْقُودَةٌ."] },
      { prompt: "Ikkalangiz rakovinaga uzukni tushirmadingizlar.", answers: ["لَمْ تُسْقِطَا الْخَاتَمَ فِي الْمِغْسَلَةِ."] },
      { prompt: "Ikkalangiz kecha qaytmadingizlar, shuning uchun men sizlardan so'rayman.", answers: ["لَمْ تَعُودَا أَمْسِ لِذَلِكَ أَسْأَلُكُمَا."] },
      { prompt: "Ikkalangiz uzukni olib, quvurdan chiqardingizlar.", answers: ["أَخَذْتُمَا الْخَاتَمَ وَأَخْرَجْتُمَاهُ مِنَ الْأُنْبُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu vazifa.", words: ["وَاجِبٌ"], answers: ["هَذَا وَاجِبٌ."] },
      { prompt: "Bu Fiksiklarning vazifasi.", answers: ["هَذَا وَاجِبُ الْفِيكْسِيزِ."] },
      { prompt: "Senga (erkak) rahmat.", words: ["شُكْرًا"], answers: ["شُكْرًا لَكَ."] },
      { prompt: "Sen (ayol) vaziyatni qutqarding, senga rahmat.", words: ["الْمَوْقِفَ"], answers: ["لَقَدْ أَنْقَذْتِ الْمَوْقِفَ شُكْرًا لَكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Kim bilan gaplashyapsan (erkak)?", words: ["إِلَى مَنْ"], answers: ["إِلَى مَنْ تَتَحَدَّثُ؟"] },
      { prompt: "Tom kim bilan gaplashdi?", answers: ["إِلَى مَنْ تَحَدَّثَ تُوم؟"] },
      { prompt: "Qayoqqa ketyapsan (ayol)?", words: ["إِلَى أَيْنَ"], answers: ["إِلَى أَيْنَ تَذْهَبِينَ؟"] },
      { prompt: "Men Simka (ayol) bilan gaplashyapman, sen (erkak) esa qayoqqa ketyapsan?", answers: ["أَتَحَدَّثُ إِلَى سِيمْكَا وَإِلَى أَيْنَ تَذْهَبُ أَنْتَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Uyda hech kim yo'q.", words: ["لَا أَحَدَ"], answers: ["لَا أَحَدَ فِي الْبَيْتِ."] },
      { prompt: "Men hech kim bilan gaplashmayapman.", answers: ["لَا أَتَحَدَّثُ إِلَى أَحَدٍ."] },
      { prompt: "Onam qaytib keldi.", words: ["لَقَدْ عَادَتْ"], answers: ["لَقَدْ عَادَتْ أُمِّي."] },
      { prompt: "Sening (ayol) onang qaytib keldi.", answers: ["لَقَدْ عَادَتْ أُمُّكِ."] },
      { prompt: "Hech kim qaytmadi, faqat sening (erkak) onang qaytdi.", answers: ["لَمْ يَعُدْ أَحَدٌ إِلَّا أُمُّكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men uzukni olishni unutdim.", words: ["نَسِيتُ"], answers: ["نَسِيتُ أَنْ آخُذَ الْخَاتَمَ."] },
      { prompt: "Sening (erkak) fikring qanday?", words: ["رَأْيُكَ"], answers: ["مَا رَأْيُكَ؟"] },
      { prompt: "Sening (ayol) fikring qanday?", answers: ["مَا رَأْيُكِ؟"] },
      { prompt: "Menga ayt (erkak), uzuk qayerda?", words: ["أَخْبِرْنِي"], answers: ["أَخْبِرْنِي أَيْنَ الْخَاتَمُ؟"] },
      { prompt: "Menga ayting (ko'plik), sizlarning fikringiz qanday?", answers: ["أَخْبِرُونِي، مَا رَأْيُكُمْ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Aniqlik uchun artiklni yoz (erkak).", words: ["لِلتَّعْرِيفِ"], answers: ["اُكْتُبْ أَلْ لِلتَّعْرِيفِ."] },
      { prompt: "Men aniqlik uchun artiklni raqamdan oldin yozaman.", words: ["لِلتَّعْرِيفِ"], answers: ["أَكْتُبُ أَلْ لِلتَّعْرِيفِ قَبْلَ الرَّقْمِ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
