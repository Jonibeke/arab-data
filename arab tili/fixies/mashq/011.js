const mashq = [
  {
    items: [
      { prompt: "Endi chapga.", words: ["الْآنَ", "يَسَار"], answers: ["الْآنَ عَلَى الْيَسَارِ."] },
      { prompt: "Uni o'ng tomondan aylanib o't (erkak).", words: ["تَجَاوَزَ", "يَمِين"], answers: ["تَجَاوَزْهُ مِنَ الْيَمِينِ."] },
      { prompt: "Bu mashinani chap tomondan aylanib o'tma (ayol).", words: ["تَجَاوَزَ", "يَسَار"], answers: ["لَا تَتَجَاوَزِي هَذِهِ الْآلَةَ مِنَ الْيَسَارِ."] },
      { prompt: "Kecha biz ularni o'ng tomondan aylanib o'tdik.", words: ["تَجَاوَزَ", "يَمِين"], answers: ["تَجَاوَزْنَاهُمْ أَمْسِ مِنَ الْيَمِينِ."] },
      { prompt: "Nega uni hozir chap tomondan aylanib o'tmayapsan (erkak)?", words: ["تَجَاوَزَ", "الْآنَ"], answers: ["لِمَاذَا لَا تَتَجَاوَزُهُ الْآنَ مِنَ الْيَسَارِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Oldinga yur (erkak).", words: ["انْطَلَقَ", "أَمَام"], answers: ["انْطَلِقْ إِلَى الْأَمَامِ."] },
      { prompt: "Qani, oldinga yuraylik.", words: ["انْطَلَقَ", "أَمَام"], answers: ["هَيَّا نَنْطَلِقْ إِلَى الْأَمَامِ."] },
      { prompt: "Endi oldinga yur (ayol).", words: ["انْطَلَقَ", "الْآنَ"], answers: ["انْطَلِقِي الْآنَ إِلَى الْأَمَامِ."] },
      { prompt: "Ular hali oldinga yurishmadi.", words: ["انْطَلَقَ", "أَمَام"], answers: ["لَمْ يَنْطَلِقُوا إِلَى الْأَمَامِ بَعْدُ."] },
      { prompt: "Uni chap tomondan aylanib o't va oldinga yur (ayol).", words: ["تَجَاوَزَ", "انْطَلَقَ"], answers: ["تَجَاوَزِيهِ مِنَ الْيَسَارِ وَانْطَلِقِي إِلَى الْأَمَامِ."] }
    ]
  },
  {
    items: [
      { prompt: "Yangi kelganlarga ehtiyot bo'l (erkak).", words: ["انْتَبَهَ", "جُدُد"], answers: ["انْتَبِهْ عَلَى الْجُدُدِ."] },
      { prompt: "O'ng tomondagi yangi kelganlarga ehtiyot bo'ling (sizlar, erkaklar).", words: ["انْتَبَهَ", "يَمِين"], answers: ["انْتَبِهُوا عَلَى الْجُدُدِ عَلَى الْيَمِينِ."] },
      { prompt: "Men yangi kelganlarga ehtiyot bo'lmadim.", words: ["انْتَبَهَ", "جُدُد"], answers: ["لَمْ أَنْتَبِهْ عَلَى الْجُدُدِ."] },
      { prompt: "Nega yangi kelganlarga ehtiyot bo'lmayapsan (ayol)?", words: ["انْتَبَهَ", "جُدُد"], answers: ["لِمَاذَا لَا تَنْتَبِهِينَ عَلَى الْجُدُدِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Tormozni bos (ayol).", words: ["ضَغَطَ", "مَكَابِح"], answers: ["اضْغَطِي الْمَكَابِحَ."] },
      { prompt: "Men tezda tormozni bosdim.", words: ["ضَغَطَ", "مَكَابِح"], answers: ["ضَغَطْتُ الْمَكَابِحَ بِسُرْعَةٍ."] },
      { prompt: "Hozir tormozni bosma (erkak).", words: ["ضَغَطَ", "الْآنَ"], answers: ["لَا تَضْغَطِ الْمَكَابِحَ الْآنَ."] },
      { prompt: "O'ng tomonga qara va tormozni bos (erkak).", words: ["نَظَرَ", "ضَغَطَ"], answers: ["انْظُرْ إِلَى الْيَمِينِ وَاضْغَطِ الْمَكَابِحَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men to'xtamadim.", words: ["تَوَقَّفَ"], answers: ["لَمْ أَتَوَقَّفْ."] },
      { prompt: "Nega to'xtamading (ayol)?", words: ["لِمَ", "تَوَقَّفَ"], answers: ["لِمَ لَمْ تَتَوَقَّفِي؟"] },
      { prompt: "U (erkak) qo'rqmadi.", words: ["خَافَ"], answers: ["لَمْ يَخَفْ."] },
      { prompt: "U (ayol) menga aytmadi.", words: ["أَخْبَرَ"], answers: ["لَمْ تُخْبِرْنِي."] },
      { prompt: "Biz buni istamadik.", words: ["أَرَادَ"], answers: ["لَمْ نُرِدْ هَذَا."] },
      { prompt: "Kompyuter hali to'xtamadi.", words: ["حَاسُوب", "تَوَقَّفَ"], answers: ["لَمْ يَتَوَقَّفِ الْحَاسُوبُ بَعْدُ."] },
      { prompt: "Ular (erkaklar) maxluqdan qo'rqishmadi.", words: ["خَافَ", "وَحْش"], answers: ["لَمْ يَخَافُوا مِنَ الْوَحْشِ."] },
      { prompt: "Nega tormozni bosmading (erkak)?", words: ["لِمَ", "ضَغَطَ"], answers: ["لِمَ لَمْ تَضْغَطِ الْمَكَابِحَ؟"] },
      { prompt: "Nega bizni kutmadinglar (erkaklar)?", words: ["لِمَ", "انْتَظَرَ"], answers: ["لِمَ لَمْ تَنْتَظِرُونَا؟"] },
      { prompt: "Men seni qo'rqitmoqchi emas edim (ayol).", words: ["أَرَادَ", "أَخَافَ"], answers: ["لَمْ أُرِدْ أَنْ أُخِيفَكِ."] },
      { prompt: "Nega menga kecha aytmading (ayol)?", words: ["لِمَ", "أَخْبَرَ"], answers: ["لِمَ لَمْ تُخْبِرِينِي أَمْسِ؟"] },
      { prompt: "Qizlar o'sha yerda to'xtashmadi.", words: ["فَتَاة", "تَوَقَّفَ"], answers: ["لَمْ تَتَوَقَّفِ الْفَتَيَاتُ هُنَاكَ."] },
      { prompt: "Nega yangi kelganlarga ehtiyot bo'lmading (erkak)?", words: ["لِمَ", "انْتَبَهَ"], answers: ["لِمَ لَمْ تَنْتَبِهْ عَلَى الْجُدُدِ؟"] },
      { prompt: "Siz (ayollar) nega oldinga yurmadingiz?", words: ["لِمَ", "انْطَلَقَ"], answers: ["لِمَ لَمْ تَنْطَلِقْنَ إِلَى الْأَمَامِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) juda qo'rqib ketgan edi.", words: ["خَائِف", "جِدًّا"], answers: ["لَقَدْ كَانَ خَائِفًا جِدًّا."] },
      { prompt: "Sen qo'rqoqsan (erkak).", words: ["جَبَان"], answers: ["أَنْتَ جَبَانٌ."] },
      { prompt: "U (ayol) juda jasur.", words: ["شُجَاع"], answers: ["هِيَ شُجَاعَةٌ جِدًّا."] },
      { prompt: "Bu ovoz qo'rqinchli.", words: ["صَوْت", "مُخِيف"], answers: ["هَذَا الصَّوْتُ مُخِيفٌ."] },
      { prompt: "Meni qo'rqitma (erkak).", words: ["أَخَافَ"], answers: ["لَا تُخِفْنِي."] },
      { prompt: "Nega qo'rqyapsan (ayol)?", words: ["خَافَ"], answers: ["لِمَاذَا تَخَافِينَ؟"] },
      { prompt: "Ey qo'rqoq, oldinga yur (erkak).", words: ["جَبَان", "انْطَلَقَ"], answers: ["انْطَلِقْ إِلَى الْأَمَامِ أَيُّهَا الْجَبَانُ."] },
      { prompt: "Jasur odam maxluqlardan qo'rqmaydi.", words: ["شُجَاع", "وَحْش"], answers: ["الرَّجُلُ الشُّجَاعُ لَا يَخَافُ مِنَ الْوُحُوشِ."] },
      { prompt: "Bu qo'rqinchli qichqiriq bolalarni qo'rqitdi.", words: ["صُرَاخ", "أَخَافَ"], answers: ["أَخَافَ هَذَا الصُّرَاخُ الْمُخِيفُ الْأَطْفَالَ."] },
      { prompt: "U (erkak) qo'rqoq emas, lekin hozir qo'rqyapti.", words: ["جَبَان", "خَائِف"], answers: ["لَيْسَ جَبَانًا لَكِنَّهُ خَائِفٌ الْآنَ."] }
    ]
  },
  {
    items: [
      { prompt: "«Kasal» deganing nimasi (ayol)?", words: ["عَنَى", "مَرِيض"], answers: ["مَاذَا تَعْنِينَ بِمَرِيضٍ؟"] },
      { prompt: "Bu so'z bilan nimani nazarda tutyapsan (erkak)?", words: ["عَنَى", "كَلِمَة"], answers: ["مَاذَا تَعْنِي بِهَذِهِ الْكَلِمَةِ؟"] },
      { prompt: "Ko'zimga biror narsa kirib ketdi.", words: ["شَيْءٌ مَا", "دَخَلَ"], answers: ["دَخَلَ شَيْءٌ مَا فِي عَيْنِي."] },
      { prompt: "«G'alati narsa» deganingiz nimasi (sizlar, erkaklar)?", words: ["عَنَى", "غَرِيب"], answers: ["مَاذَا تَعْنُونَ بِشَيْءٍ غَرِيبٍ؟"] }
    ]
  },
  {
    instruction: "«إِنَّمَا» bilan gap tuzing.",
    items: [
      { prompt: "Bu shunchaki ventilyator-ku.", words: ["إِنَّمَا", "مِرْوَحَة"], answers: ["إِنَّمَا هِيَ مِرْوَحَةٌ."] },
      { prompt: "Bular shunchaki sening qo'llaring-ku (erkak).", words: ["إِنَّمَا", "يَد"], answers: ["إِنَّمَا هُمَا يَدَاكَ."] },
      { prompt: "Bular shunchaki sening ko'zlaring-ku (ayol).", words: ["إِنَّمَا", "عَيْن"], answers: ["إِنَّمَا هُمَا عَيْنَاكِ."] },
      { prompt: "Men shunchaki haqiqiy o'yinni ko'rmoqchiman.", words: ["إِنَّمَا", "لَعِب"], answers: ["إِنَّمَا أُرِيدُ أَنْ أَرَى اللَّعِبَ الْحَقِيقِيَّ."] }
    ]
  },
  {
    instruction: "Ruxsat so'rash yoki qo'yib berish ma'nosida «دَعْ» ishlating; aylanish haqidagi buyruqlarda «دَارَ» fe'lidan foydalaning.",
    items: [
      { prompt: "Qo'y, men sinab ko'ray (ayolga).", words: ["دَعْ", "جَرَّبَ"], answers: ["دَعِينِي أُجَرِّبْ."] },
      { prompt: "Aylan (erkak).", words: ["دَارَ"], answers: ["دُرْ."] },
      { prompt: "Qo'y, men kirib ko'ray (erkakka).", words: ["دَعْ", "دَخَلَ"], answers: ["دَعْنِي أَدْخُلْ."] },
      { prompt: "Senga ko'rsatishimga ruxsat ber (erkak).", words: ["دَعْ", "أَرَى"], answers: ["دَعْنِي أُرِكَ."] },
      { prompt: "Qo'yib ber, u (erkak) sinab ko'rsin (erkakka).", words: ["دَعْ", "جَرَّبَ"], answers: ["دَعْهُ يُجَرِّبْ."] },
      { prompt: "Kel, senga haqiqiy o'yinni ko'rsatay (erkakka: qo'yib ber).", words: ["دَعْ", "حَقِيقِيّ"], answers: ["دَعْنِي أُرِكَ اللَّعِبَ الْحَقِيقِيَّ."] },
      { prompt: "Uni aylantirib ko'rishimga qo'yib ber (ayolga).", words: ["دَعْ", "أَدَارَ"], answers: ["دَعِينِي أُدِرْهُ."] },
      { prompt: "Bizga qo'yib bering, oldinga yuraylik (sizlar, erkaklar).", words: ["دَعْ", "انْطَلَقَ"], answers: ["دَعُونَا نَنْطَلِقْ إِلَى الْأَمَامِ."] },
      { prompt: "Qo'y, u (ayol) o'zi sinab ko'rsin (erkakka).", words: ["دَعْ", "بِنَفْسِهَا"], answers: ["دَعْهَا تُجَرِّبْ بِنَفْسِهَا."] },
      { prompt: "Aylan, men senga buni qanday qilishni ko'rsatay (ayol).", words: ["دَارَ", "أَرَى"], answers: ["دُورِي وَدَعِينِي أُرِكِ كَيْفَ تَفْعَلِينَ هَذَا."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) g'alati tutyapti o'zini.", words: ["تَصَرَّفَ", "غَرَابَة"], answers: ["يَتَصَرَّفُ بِغَرَابَةٍ."] },
      { prompt: "Anchadan beri seni kutyapman (erkak).", words: ["مُنْذُ مُدَّةٍ", "انْتَظَرَ"], answers: ["أَنْتَظِرُكَ مُنْذُ مُدَّةٍ."] },
      { prompt: "Nega o'zingni g'alati tutyapsan (ayol)?", words: ["تَصَرَّفَ", "غَرَابَة"], answers: ["لِمَاذَا تَتَصَرَّفِينَ بِغَرَابَةٍ؟"] },
      { prompt: "Kompyuter ertalabdan beri g'alati ishlayapti.", words: ["تَصَرَّفَ", "مُنْذُ"], answers: ["يَتَصَرَّفُ الْحَاسُوبُ بِغَرَابَةٍ مُنْذُ الصَّبَاحِ."] },
      { prompt: "Ular (erkaklar) anchadan beri g'alati tutishyapti o'zlarini.", words: ["تَصَرَّفَ", "مُدَّة"], answers: ["يَتَصَرَّفُونَ بِغَرَابَةٍ مُنْذُ مُدَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Uni yoq (erkak).", words: ["شَغَّلَ"], answers: ["شَغِّلْهُ."] },
      { prompt: "Kompyuter o'z-o'zidan o'chib qoldi.", words: ["انْطَفَأَ", "وَحْدَهُ"], answers: ["انْطَفَأَ الْحَاسُوبُ وَحْدَهُ."] },
      { prompt: "Tom, ventilyatorni o'chir.", words: ["أَطْفَأَ", "مِرْوَحَة"], answers: ["أَطْفِئِ الْمِرْوَحَةَ يَا تُوم."] },
      { prompt: "Ventilyator ba'zan o'z-o'zidan o'chib qoladi.", words: ["انْطَفَأَ", "أَحْيَانًا"], answers: ["تَنْطَفِئُ الْمِرْوَحَةُ أَحْيَانًا وَحْدَهَا."] },
      { prompt: "Men uni hali yoqmadim.", words: ["شَغَّلَ"], answers: ["لَمْ أُشَغِّلْهُ بَعْدُ."] },
      { prompt: "Kompyuterni hozir o'chirma (ayol).", words: ["أَطْفَأَ", "حَاسُوب"], answers: ["لَا تُطْفِئِي الْحَاسُوبَ الْآنَ."] },
      { prompt: "Kompyuterni o'chirish kerak.", words: ["إِطْفَاء", "يَجِبُ"], answers: ["يَجِبُ إِطْفَاءُ الْحَاسُوبِ."] },
      { prompt: "Nega bu qurilma ba'zan o'chib qoladi va yana o'zi yonadi?", words: ["انْطَفَأَ", "اشْتَغَلَ"], answers: ["لِمَاذَا يَنْطَفِئُ هَذَا الْجِهَازُ أَحْيَانًا وَيَشْتَغِلُ وَحْدَهُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Muammo emas.", words: ["مُشْكِلَة"], answers: ["لَا مُشْكِلَةَ."] },
      { prompt: "Uni qayta yoqaman.", words: ["أَعَادَ", "تَشْغِيل"], answers: ["سَأُعِيدُ تَشْغِيلَهُ."] },
      { prompt: "Ventilyatorni qayta yoq (ayol).", words: ["أَعَادَ", "تَشْغِيل"], answers: ["أَعِيدِي تَشْغِيلَ الْمِرْوَحَةِ."] },
      { prompt: "Biz uni yana ishlatamiz.", words: ["أَعَادَ", "عَمَل"], answers: ["سَنُعِيدُهُ إِلَى الْعَمَلِ."] },
      { prompt: "U (erkak) kompyuterni qayta yoqmadi.", words: ["أَعَادَ", "تَشْغِيل"], answers: ["لَمْ يُعِدْ تَشْغِيلَ الْحَاسُوبِ."] },
      { prompt: "Ular (erkaklar) eski mashinani yana ishga tushira olishdimi (o'tgan hafta)?", words: ["أَعَادَ", "آلَة"], answers: ["هَلِ اسْتَطَاعُوا أَنْ يُعِيدُوا الْآلَةَ الْقَدِيمَةَ إِلَى الْعَمَلِ الْأُسْبُوعَ الْمَاضِيَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu menga yoqmayapti.", words: ["أَعْجَبَ"], answers: ["إِنَّ هَذَا لَا يُعْجِبُنِي."] },
      { prompt: "Bu ventilyator senga yoqdimi (erkak)?", words: ["أَعْجَبَ", "مِرْوَحَة"], answers: ["هَلْ أَعْجَبَتْكَ هَذِهِ الْمِرْوَحَةُ؟"] },
      { prompt: "O'yin bizga juda yoqdi.", words: ["أَعْجَبَ", "لَعِب"], answers: ["أَعْجَبَنَا اللَّعِبُ جِدًّا."] },
      { prompt: "Uning (erkak) g'alati xatti-harakati menga yoqmadi.", words: ["أَعْجَبَ", "تَصَرُّف"], answers: ["لَمْ يُعْجِبْنِي تَصَرُّفُهُ الْغَرِيبُ."] },
      { prompt: "Bu ovozlar unga (ayol) yoqmaydi.", words: ["أَعْجَبَ", "صَوْت"], answers: ["هَذِهِ الْأَصْوَاتُ لَا تُعْجِبُهَا."] },
      { prompt: "Umid qilamanki, sovg'a sizlarga (erkaklar) yoqadi.", words: ["أَعْجَبَ", "هَدِيَّة"], answers: ["أَرْجُو أَنْ تُعْجِبَكُمُ الْهَدِيَّةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bir qara (erkak).", words: ["أَلْقَى", "نَظْرَة"], answers: ["أَلْقِ نَظْرَةً."] },
      { prompt: "Davom etaylik.", words: ["تَابَعَ"], answers: ["لِنُتَابِعْ."] },
      { prompt: "Qani, ketdik.", words: ["انْطَلَقَ"], answers: ["هَيَّا بِنَا لِنَنْطَلِقْ.", "لِنَنْطَلِقْ."] },
      { prompt: "Keling, ichkaridan bir ko'rib chiqaylik.", words: ["أَلْقَى", "دَاخِل"], answers: ["لِنُلْقِ نَظْرَةً مِنَ الدَّاخِلِ."] },
      { prompt: "Mayli, endi ishni davom ettiraylik.", words: ["حَسَنًا", "تَابَعَ"], answers: ["حَسَنًا، لِنُتَابِعِ الْعَمَلَ الْآنَ."] },
      { prompt: "Ventilyatorga bir qarang (ayol).", words: ["أَلْقَى", "مِرْوَحَة"], answers: ["أَلْقِي نَظْرَةً عَلَى الْمِرْوَحَةِ."] },
      { prompt: "Kel, o'ng tomonga qaraylik.", words: ["نَظَرَ", "يَمِين"], answers: ["لِنَنْظُرْ إِلَى الْيَمِينِ."] },
      { prompt: "Qani, kompyuterni qayta yoqaylik.", words: ["أَعَادَ", "تَشْغِيل"], answers: ["لِنُعِدْ تَشْغِيلَ الْحَاسُوبِ."] },
      { prompt: "Men qurilmaga bir qarab chiqdim.", words: ["أَلْقَى", "جِهَاز"], answers: ["أَلْقَيْتُ نَظْرَةً عَلَى الْجِهَازِ."] },
      { prompt: "Keling, ketaylik va eski mashinani yana ishlataylik.", words: ["انْطَلَقَ", "أَعَادَ"], answers: ["لِنَنْطَلِقْ وَنُعِيدَ الْآلَةَ الْقَدِيمَةَ إِلَى الْعَمَلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Mashinalar ham kasal bo'ladi.", words: ["أُصِيبَ", "مَرَض"], answers: ["تُصَابُ الْآلَاتُ بِالْمَرَضِ أَيْضًا."] },
      { prompt: "U (erkak) jiddiy kasallikka chalindi.", words: ["أُصِيبَ", "حَادّ"], answers: ["أُصِيبَ بِمَرَضٍ حَادٍّ."] },
      { prompt: "Unda (ayol) harorat ko'tarildi.", words: ["أَصَابَ", "ارْتِفَاعُ الْحَرَارَةِ"], answers: ["أَصَابَهَا ارْتِفَاعُ الْحَرَارَةِ."] },
      { prompt: "Odamlar yo'taladi va aksiradi.", words: ["سَعَلَ", "عَطَسَ"], answers: ["الْبَشَرُ يَسْعُلُونَ وَيَعْطِسُونَ."] },
      { prompt: "Yo'tal va aksirish kasallik belgisidir.", words: ["سُعَال", "عُطَاس"], answers: ["السُّعَالُ وَالْعُطَاسُ مِنْ عَلَامَاتِ الْمَرَضِ."] },
      { prompt: "Qurilma ham qizib ketishi mumkin.", words: ["أُصِيبَ", "جِهَاز"], answers: ["قَدْ يُصَابُ الْجِهَازُ بِارْتِفَاعِ الْحَرَارَةِ أَيْضًا."] },
      { prompt: "Fiksiklar ham xuddi odamlar kabi kasal bo'lishadimi?", words: ["أُصِيبَ", "كَالْبَشَرِ"], answers: ["هَلْ يُصَابُ الْفِيكْسِز بِالْمَرَضِ كَالْبَشَرِ تَمَامًا؟"] },
      { prompt: "Mening kompyuterim hech qachon nosozlikka uchramagan.", words: ["أُصِيبَ", "عُطْل"], answers: ["لَمْ يُصَبْ حَاسُوبِي بِعُطْلٍ قَطُّ."] },
      { prompt: "Agar mashina jiddiy nosozlikka uchrasa, uni o'chir (erkak).", words: ["أُصِيبَ", "آلَة"], answers: ["إِذَا أُصِيبَتِ الْآلَةُ بِعُطْلٍ حَادٍّ فَأَطْفِئْهَا."] },
      { prompt: "Unga (erkak) qanday kasallik yuqdi?", words: ["أَصَابَ", "مَرَض"], answers: ["أَيُّ مَرَضٍ أَصَابَهُ؟"] },
      { prompt: "Bolalar qishda ko'p aksiradi, hatto yo'taladi ham.", words: ["عَطَسَ", "حَتَّى"], answers: ["يَعْطِسُ الْأَطْفَالُ كَثِيرًا فِي الشِّتَاءِ، بَلْ حَتَّى يَسْعُلُونَ."] },
      { prompt: "Xuddi odamga o'xshab, kompyuterda ham harorat ko'tarilishi, hatto u «aksirishi» ham mumkin.", words: ["أَصَابَ", "عُطَاس"], answers: ["كَالْإِنْسَانِ تَمَامًا قَدْ يُصِيبُ الْحَاسُوبَ ارْتِفَاعُ الْحَرَارَةِ أَوْ حَتَّى الْعُطَاسُ."] }
    ]
  },
  {
    items: [
      { prompt: "U (ayol) kasal bo'lishi mumkin.", words: ["قَدْ", "مَرِضَ"], answers: ["قَدْ تَمْرَضُ."] },
      { prompt: "Bu yerda to'xtash mumkin.", words: ["يُمْكِنُ", "تَوَقَّفَ"], answers: ["يُمْكِنُ أَنْ نَتَوَقَّفَ هُنَا."] },
      { prompt: "Ventilyator o'chib qolishi mumkin.", words: ["قَدْ", "انْطَفَأَ"], answers: ["قَدْ تَنْطَفِئُ الْمِرْوَحَةُ."] },
      { prompt: "Unga (erkak) yordam berishimiz mumkinmi?", words: ["يُمْكِنُ", "سَاعَدَ"], answers: ["هَلْ يُمْكِنُ أَنْ نُسَاعِدَهُ؟"] },
      { prompt: "Bu qurilmani qayta yoqib bo'lmaydi.", words: ["لَا يُمْكِنُ", "تَشْغِيل"], answers: ["لَا يُمْكِنُ أَنْ نُعِيدَ تَشْغِيلَ هَذَا الْجِهَازِ."] },
      { prompt: "Kompyuter qizib ketishi va buzilib qolishi mumkin.", words: ["قَدْ", "تَعَطَّلَ"], answers: ["قَدْ يُصَابُ الْحَاسُوبُ بِارْتِفَاعِ الْحَرَارَةِ وَيَتَعَطَّلُ."] },
      { prompt: "Unga (ayol) qizib ketish yoki yo'tal duch kelishi mumkin.", words: ["يُمْكِنُ", "أَصَابَ"], answers: ["يُمْكِنُ أَنْ يُصِيبَهَا ارْتِفَاعُ الْحَرَارَةِ أَوِ السُّعَالُ."] },
      { prompt: "Ular (erkaklar) ertaga kelmasligi mumkin.", words: ["قَدْ", "أَتَى"], answers: ["قَدْ لَا يَأْتُونَ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Agar kech bo'lsa, unda qaytishimiz kerak.", words: ["إِذَا", "مُتَأَخِّر"], answers: ["إِذَا كَانَ الْوَقْتُ مُتَأَخِّرًا فَيَجِبُ أَنْ نَعُودَ."] },
      { prompt: "Uni (ayol) qutqarish uchun yugurdim.", words: ["رَكَضَ", "إِنْقَاذ"], answers: ["رَكَضْتُ لِإِنْقَاذِهَا."] },
      { prompt: "Biz mashinani o'z vaqtida qutqarib qoldik.", words: ["أَنْقَذَ", "آلَة"], answers: ["أَنْقَذْنَا الْآلَةَ فِي الْوَقْتِ الْمُنَاسِبِ."] },
      { prompt: "Agar kompyuter qizib ketsa, unda o'chib qolishi mumkin.", words: ["إِذَا", "انْطَفَأَ"], answers: ["إِذَا ارْتَفَعَتْ حَرَارَةُ الْحَاسُوبِ فَقَدْ يَنْطَفِئُ."] },
      { prompt: "Agar kechiksang (erkak), unda hech kimni topmasliging mumkin.", words: ["إِذَا", "تَأَخَّرَ"], answers: ["إِذَا تَأَخَّرْتَ فَقَدْ لَا تَجِدُ أَحَدًا."] },
      { prompt: "Uni (erkak) qutqarish uchun hali kech emas.", words: ["مُتَأَخِّر", "إِنْقَاذ"], answers: ["لَيْسَ الْوَقْتُ مُتَأَخِّرًا لِإِنْقَاذِهِ بَعْدُ."] },
      { prompt: "Agar ventilyator buzilsa, unda kompyuterni qutqarish qiyin bo'lishi mumkin.", words: ["إِذَا", "أَنْقَذَ"], answers: ["إِذَا تَعَطَّلَتِ الْمِرْوَحَةُ فَقَدْ يَكُونُ مِنَ الصَّعْبِ إِنْقَاذُ الْحَاسُوبِ."] },
      { prompt: "Agar qurilma jiddiy nosozlikka uchrasa, unda uni ta'mirlash uchun juda kech bo'lishi mumkin.", words: ["أُصِيبَ", "مُتَأَخِّر"], answers: ["إِذَا أُصِيبَ الْجِهَازُ بِعُطْلٍ حَادٍّ فَقَدْ يَكُونُ الْوَقْتُ مُتَأَخِّرًا جِدًّا لِإِصْلَاحِهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Shuning uchun men erta keldim.", words: ["لِذَا"], answers: ["لِذَا أَتَيْتُ مُبَكِّرًا."] },
      { prompt: "Bolani olovdan uzoq tutdik.", words: ["أَبْعَدَ"], answers: ["أَبْعَدْنَا الطِّفْلَ عَنِ النَّارِ."] },
      { prompt: "Uni kompyuterdan uzoqlashtir (erkak).", words: ["أَبْعَدَ", "حَاسُوب"], answers: ["أَبْعِدْهُ عَنِ الْحَاسُوبِ."] },
      { prompt: "Qaytganimiz yaxshiroq emasmi?", words: ["أَلَيْسَ", "أَفْضَل"], answers: ["أَلَيْسَ مِنَ الْأَفْضَلِ لَوْ عُدْنَا؟"] },
      { prompt: "Buni boshidanoq aytganing yaxshiroq emasmidi (erkak)?", words: ["مُنْذُ الْبِدَايَةِ", "أَفْضَل"], answers: ["أَلَمْ يَكُنْ مِنَ الْأَفْضَلِ لَوْ قُلْتَ هَذَا مُنْذُ الْبِدَايَةِ؟"] },
      { prompt: "Ventilyatorni changdan uzoqroq tutganimiz yaxshiroq emasmi?", words: ["أَبْعَدَ", "أَفْضَل"], answers: ["أَلَيْسَ مِنَ الْأَفْضَلِ لَوْ أَبْعَدْنَا الْمِرْوَحَةَ عَنِ الْغُبَارِ؟"] },
      { prompt: "Men boshidanoq seni xavfdan uzoq tutmoqchi edim (ayol).", words: ["أَبْعَدَ", "مُنْذُ الْبِدَايَةِ"], answers: ["أَرَدْتُ أَنْ أُبْعِدَكِ عَنِ الْخَطَرِ مُنْذُ الْبِدَايَةِ."] },
      { prompt: "Shunday ekan, bolalarimizni kasallikdan boshidanoq asraganimiz yaxshiroq emasmi?", words: ["لِذَا", "أَبْعَدَ"], answers: ["لِذَا أَلَيْسَ مِنَ الْأَفْضَلِ لَوْ أَبْعَدْنَا أَطْفَالَنَا عَنِ الْمَرَضِ مُنْذُ الْبِدَايَةِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Hamma buni biladi.", words: ["الْجَمِيع"], answers: ["الْجَمِيعُ يَعْلَمُ هَذَا."] },
      { prompt: "Men sog'lig'imga qarayman.", words: ["اعْتَنَى", "صِحَّة"], answers: ["أَعْتَنِي بِصِحَّتِي."] },
      { prompt: "O'z sog'lig'ingga yaxshi qara (ayol).", words: ["اعْتَنَى", "صِحَّة"], answers: ["اعْتَنِي بِصِحَّتِكِ جَيِّدًا."] },
      { prompt: "Mashinalarga qaraydigan odam qayerda?", words: ["الَّذِي", "اعْتَنَى"], answers: ["أَيْنَ الرَّجُلُ الَّذِي يَعْتَنِي بِالْآلَاتِ؟"] },
      { prompt: "Sport bilan shug'ullanadigan odamlar kamroq kasal bo'lishadi.", words: ["الَّذِينَ", "أَقَلّ"], answers: ["النَّاسُ الَّذِينَ يُمَارِسُونَ الرِّيَاضَةَ يَمْرَضُونَ أَقَلَّ."] },
      { prompt: "Bu yil xatolar soni kamroq bo'ldi.", words: ["عَدَد", "أَقَلّ"], answers: ["كَانَ عَدَدُ الْأَخْطَاءِ أَقَلَّ هَذَا الْعَامَ."] },
      { prompt: "Hamma biladiki, bu kompyuterda kamroq nosozlik bor.", words: ["الْجَمِيع", "عَدَد"], answers: ["الْجَمِيعُ يَعْلَمُ أَنَّ فِي هَذَا الْحَاسُوبِ عَدَدًا أَقَلَّ مِنَ الْأَعْطَالِ."] },
      { prompt: "Kasallarga qaraydigan ayollar juda sabrli.", words: ["اللَّوَاتِي", "اعْتَنَى"], answers: ["النِّسَاءُ اللَّوَاتِي يَعْتَنِينَ بِالْمَرْضَى صَبُورَاتٌ جِدًّا."] },
      { prompt: "Mashinalariga qaramaydigan odamlar ko'proq muammoga duch kelishadi.", words: ["الَّذِينَ", "اعْتَنَى"], answers: ["النَّاسُ الَّذِينَ لَا يَعْتَنُونَ بِآلَاتِهِمْ يُوَاجِهُونَ مَشَاكِلَ أَكْثَرَ."] },
      { prompt: "Hamma biladiki, kompyuterini tez-tez tozalaydigan odamlar kamroq nosozlikka duch kelishadi.", words: ["الْجَمِيع", "أُصِيبَ"], answers: ["الْجَمِيعُ يَعْلَمُ أَنَّ النَّاسَ الَّذِينَ يُنَظِّفُونَ حَوَاسِيبَهُمْ كَثِيرًا يُصَابُونَ بِعَدَدٍ أَقَلَّ مِنَ الْأَعْطَالِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menda ham xuddi shunday holat.", words: ["الْأَمْرُ نَفْسُهُ", "لَدَى"], answers: ["وَالْأَمْرُ نَفْسُهُ لَدَيَّ."] },
      { prompt: "Bolalarda ham xuddi shunday holat.", words: ["الْأَمْرُ نَفْسُهُ", "لَدَى"], answers: ["وَالْأَمْرُ نَفْسُهُ لَدَى الْأَطْفَالِ."] },
      { prompt: "Kecha ham ahvol xuddi shunday edi.", words: ["الْأَمْرُ نَفْسُهُ"], answers: ["كَانَ الْأَمْرُ نَفْسُهُ أَمْسِ أَيْضًا."] },
      { prompt: "Sog'lom turmush tarzi odamlar uchun muhim, mashinalarda ham xuddi shunday.", words: ["الْأَمْرُ نَفْسُهُ", "لَدَى"], answers: ["الْعِنَايَةُ مُهِمَّةٌ لِلْبَشَرِ، وَالْأَمْرُ نَفْسُهُ لَدَى الْآلَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Nosozliklar kamaydi.", words: ["قَلَّ", "عُطْل"], answers: ["قَلَّتِ الْأَعْطَالُ."] },
      { prompt: "U (erkak) uzoq vaqt u yerda qoldi.", words: ["بَقِيَ", "مُدَّة"], answers: ["بَقِيَ هُنَاكَ مُدَّةً طَوِيلَةً."] },
      { prompt: "Kompyuter ta'mirlandi.", words: ["تَمَّ", "إِصْلَاح"], answers: ["تَمَّ إِصْلَاحُ الْحَاسُوبِ."] },
      { prompt: "Agar xohlasang (erkak), biz shu yerda qolamiz.", words: ["إِنْ", "بَقِيَ"], answers: ["إِنْ أَرَدْتَ بَقِينَا هُنَا."] },
      { prompt: "Tozalasang (ayol), xatolar kamayadi.", words: ["إِنْ", "قَلَّ"], answers: ["إِنْ نَظَّفْتِ قَلَّتِ الْأَخْطَاءُ."] },
      { prompt: "Yog'langan mashina uzoqroq xizmat qiladi.", words: ["بَقِيَ", "أَطْوَل"], answers: ["الْآلَةُ الْمُزَيَّتَةُ تَبْقَى مُدَّةً أَطْوَلَ."] },
      { prompt: "Agar ventilyatorga g'amxo'rlik qilinsa, u uzoqroq ishlaydi.", words: ["إِنْ", "تَمَّ"], answers: ["إِنْ تَمَّ الِاعْتِنَاءُ بِالْمِرْوَحَةِ عَمِلَتْ مُدَّةً أَطْوَلَ."] },
      { prompt: "Agar qurilmalar muntazam tekshirilsa, ularning nosozliklari ancha kamayadi.", words: ["تَمَّ", "قَلَّ"], answers: ["إِنْ تَمَّ تَفَقُّدُ الْأَجْهِزَةِ بِانْتِظَامٍ قَلَّتْ أَعْطَالُهَا كَثِيرًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men buni qilishim kerak.", words: ["يَجِبُ"], answers: ["يَجِبُ أَنْ أَفْعَلَ هَذَا."] },
      { prompt: "Xonani tozalash kerak.", words: ["يَجِبُ", "تَنْظِيف"], answers: ["يَجِبُ تَنْظِيفُ الْغُرْفَةِ."] },
      { prompt: "Vaqti-vaqti bilan bizni ko'rgani kelib turing (sizlar, erkaklar).", words: ["بَيْنَ وَقْتٍ وَآخَرَ"], answers: ["زُورُونَا بَيْنَ وَقْتٍ وَآخَرَ."] },
      { prompt: "Shuning uchun uni moylash kerak.", words: ["لِهَذَا", "تَزْيِيت"], answers: ["لِهَذَا يَجِبُ تَزْيِيتُهُ."] },
      { prompt: "Ventilyatorni tekshirib chiq (ayol).", words: ["تَفَقَّدَ", "مِرْوَحَة"], answers: ["تَفَقَّدِي الْمِرْوَحَةَ."] },
      { prompt: "Men mashinani kecha tozalab, moyladim.", words: ["نَظَّفَ", "زَيَّتَ"], answers: ["نَظَّفْتُ الْآلَةَ وَزَيَّتُّهَا أَمْسِ."] },
      { prompt: "Kompyuterni vaqti-vaqti bilan tekshirib turishimiz kerak.", words: ["تَفَقَّدَ", "بَيْنَ وَقْتٍ وَآخَرَ"], answers: ["يَجِبُ أَنْ نَتَفَقَّدَ الْحَاسُوبَ بَيْنَ وَقْتٍ وَآخَرَ."] },
      { prompt: "Qurilmani moylashdan oldin uni tozalash kerak.", words: ["تَنْظِيف", "تَزْيِيت"], answers: ["يَجِبُ تَنْظِيفُ الْجِهَازِ قَبْلَ تَزْيِيتِهِ."] },
      { prompt: "Bu mashinani har kuni moylash shart emas.", words: ["لَا يَجِبُ", "تَزْيِيت"], answers: ["لَا يَجِبُ تَزْيِيتُ هَذِهِ الْآلَةِ كُلَّ يَوْمٍ."] },
      { prompt: "Shuning uchun har oyda qurilmalarni tekshirish va tozalash kerak.", words: ["لِهَذَا", "تَفَقُّد"], answers: ["لِهَذَا يَجِبُ تَفَقُّدُ الْأَجْهِزَةِ كُلَّ شَهْرٍ وَتَنْظِيفُهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu nima deb ataladi?", words: ["يُسَمَّى"], answers: ["مَاذَا يُسَمَّى هَذَا؟"] },
      { prompt: "Bu qurilma ventilyator deb ataladi.", words: ["يُسَمَّى", "مِرْوَحَة"], answers: ["يُسَمَّى هَذَا الْجِهَازُ مِرْوَحَةً."] },
      { prompt: "Bu maxluqlar fiksikxo'r deb ataladi.", words: ["يُسَمَّى", "وَحْش"], answers: ["تُسَمَّى هَذِهِ الْوُحُوشُ آكِلَ الْفِيكْسِز."] },
      { prompt: "Profilaktik xizmat juda muhim.", words: ["صِيَانَة", "وِقَائِيّ"], answers: ["الصِّيَانَةُ الْوِقَائِيَّةُ مُهِمَّةٌ جِدًّا."] },
      { prompt: "Bu ish profilaktik texnik xizmat deb atalmaydi.", words: ["يُسَمَّى", "صِيَانَة"], answers: ["هَذَا الْعَمَلُ لَا يُسَمَّى بِالصِّيَانَةِ الْوِقَائِيَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Buni doimo yodda tut (erkak).", words: ["دَوْمًا", "بَال"], answers: ["لِيَكُنْ هَذَا فِي بَالِكَ دَوْمًا."] },
      { prompt: "Har bir o'g'il va qiz buni biladi.", words: ["كُلٌّ مِنْ"], answers: ["يَعْلَمُ هَذَا كُلٌّ مِنَ الْأَوْلَادِ وَالْبَنَاتِ."] },
      { prompt: "Sen doim mening yodimdasan (ayol).", words: ["دَوْمًا", "بَال"], answers: ["أَنْتِ فِي بَالِي دَوْمًا."] },
      { prompt: "Bu kompyuterga texnik xizmat ko'rsatishning to'g'ri usuli.", words: ["عَمَل", "صِيَانَة"], answers: ["هَذَا هُوَ الْعَمَلُ الصَّحِيحُ لِصِيَانَةِ الْحَاسُوبِ."] },
      { prompt: "Odamlar ham, mashinalar ham g'amxo'rlikka muhtoj.", words: ["كُلٌّ مِنْ", "احْتَاجَ"], answers: ["يَحْتَاجُ كُلٌّ مِنَ الْبَشَرِ وَالْآلَاتِ إِلَى الْعِنَايَةِ."] },
      { prompt: "Ham tozalash, ham moylash qurilmalarni asrashning to'g'ri usulidir.", words: ["كُلٌّ مِنْ", "صِيَانَة"], answers: ["كُلٌّ مِنَ التَّنْظِيفِ وَالتَّزْيِيتِ عَمَلٌ صَحِيحٌ لِصِيَانَةِ الْأَجْهِزَةِ."] },
      { prompt: "Sog'liqni asrashni ota-onalar ham, bolalar ham doimo yodda tutishlari kerak.", words: ["دَوْمًا", "كُلٌّ مِنْ"], answers: ["يَجِبُ أَنْ تَبْقَى الْعِنَايَةُ بِالصِّحَّةِ دَوْمًا فِي بَالِ كُلٍّ مِنَ الْآبَاءِ وَالْأَطْفَالِ."] }
    ]
  },
  {
    items: [
      { prompt: "Nima bo'ldi, nega bu yerga kelding (ayol)?", words: ["مَا الْأَمْرُ", "أَتَى"], answers: ["مَا الْأَمْرُ؟ لِمَاذَا أَتَيْتِ إِلَى هُنَا؟"] },
      { prompt: "Bu ovozni eshityapsizmi (sizlar, erkaklar)?", words: ["سَمِعَ", "صَوْت"], answers: ["أَتَسْمَعُونَ هَذَا الصَّوْتَ؟"] },
      { prompt: "Bu yoqqa kel, ovoz shu yerdan kelyapti (erkak).", words: ["تَعَالَ", "صَوْت"], answers: ["تَعَالَ إِلَى هُنَا، الصَّوْتُ يَأْتِي مِنْ هُنَا."] },
      { prompt: "Men eshitayotgan bu tovushlarning hammasi qayerdan kelyapti?", words: ["كُلّ", "صَوْت"], answers: ["مِنْ أَيْنَ تَأْتِي كُلُّ هَذِهِ الْأَصْوَاتِ الَّتِي أَسْمَعُهَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu ovoz, boshqa narsa emas.", words: ["لَا أَكْثَرُ"], answers: ["إِنَّهُ صَوْتٌ لَا أَكْثَرُ."] },
      { prompt: "U (erkak) shunchaki bola.", words: ["لَيْسَ إِلَّا"], answers: ["لَيْسَ إِلَّا طِفْلًا."] },
      { prompt: "Ehtimol u (ayol) uydadir.", words: ["فِي الْأَغْلَبِ"], answers: ["إِنَّهَا فِي الْأَغْلَبِ فِي الْبَيْتِ."] },
      { prompt: "Bu oddiy motordan boshqa narsa emas.", words: ["سِوَى", "مُحَرِّك"], answers: ["لَيْسَ هَذَا سِوَى مُحَرِّكٍ بَسِيطٍ."] },
      { prompt: "Menda bitta savol bor, xolos.", words: ["لَا أَكْثَرُ"], answers: ["عِنْدِي سُؤَالٌ وَاحِدٌ لَا أَكْثَرُ."] },
      { prompt: "Bu nosozlik kichik xatodan boshqa narsa emas edi.", words: ["لَيْسَ إِلَّا", "عُطْل"], answers: ["لَمْ يَكُنْ هَذَا الْعُطْلُ إِلَّا خَطَأً صَغِيرًا."] },
      { prompt: "Fiksikxo'r ehtimol ertakdan boshqa narsa emas.", words: ["فِي الْأَغْلَبِ", "سِوَى"], answers: ["آكِلُ الْفِيكْسِز فِي الْأَغْلَبِ لَيْسَ سِوَى حِكَايَةٍ."] },
      { prompt: "Bu qo'rqinchli ovoz, ehtimol, eski ventilyatornikidir, xolos.", words: ["فِي الْأَغْلَبِ", "لَا أَكْثَرُ"], answers: ["هَذَا الصَّوْتُ الْمُخِيفُ فِي الْأَغْلَبِ صَوْتُ مِرْوَحَةٍ قَدِيمَةٍ لَا أَكْثَرُ."] }
    ]
  },
  {
    items: [
      { prompt: "Nahotki bilmasang (erkak)?", words: ["أَلَا", "عَلِمَ"], answers: ["أَلَا تَعْلَمُ؟"] },
      { prompt: "Ba'zi qurilmalar juda qiziydi.", words: ["بَعْض", "جِهَاز"], answers: ["بَعْضُ الْأَجْهِزَةِ تَسْخُنُ كَثِيرًا."] },
      { prompt: "Kompyuter ichida nima bor?", words: ["دَاخِل"], answers: ["مَاذَا يُوجَدُ دَاخِلَ الْحَاسُوبِ؟"] },
      { prompt: "Nahotki bu yerda maxluqlar yashashini bilmasang (ayol)?", words: ["أَلَا", "وَحْش"], answers: ["أَلَا تَعْلَمِينَ أَنَّ وُحُوشًا تَعِيشُ هُنَا؟"] },
      { prompt: "Ba'zi uylarda qo'rqinchli narsalar borligini eshitmaganmisizlar (erkaklar)?", words: ["أَلَمْ", "مُخِيف"], answers: ["أَلَمْ تَسْمَعُوا أَنَّ فِي بَعْضِ الْبُيُوتِ أَشْيَاءَ مُخِيفَةً؟"] },
      { prompt: "Nahotki ba'zi mashinalar ichida kichkina odamchalar ishlashini bilmaysizlar (erkaklar)?", words: ["أَلَا", "دَاخِل"], answers: ["أَلَا تَعْلَمُونَ أَنَّهُ دَاخِلَ بَعْضِ الْآلَاتِ يَعْمَلُ رِجَالٌ صِغَارٌ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qishni yaxshi ko'raman.", words: ["أَحَبَّ", "قِرَاءَة"], answers: ["أُحِبُّ الْقِرَاءَةَ."] },
      { prompt: "Mushuk baliq yeydi.", words: ["أَكَلَ"], answers: ["يَأْكُلُ الْقِطُّ السَّمَكَ."] },
      { prompt: "Maxluq fiksiklarga hujum qildi.", words: ["هَاجَمَ", "وَحْش"], answers: ["هَاجَمَ الْوَحْشُ الْفِيكْسِز."] },
      { prompt: "U (ayol) mashinalarni ta'mirlashni yaxshi ko'radi.", words: ["أَحَبَّ", "إِصْلَاح"], answers: ["تُحِبُّ إِصْلَاحَ الْآلَاتِ."] },
      { prompt: "Bu maxluqlar kechasi hujum qilishni va ovqatimizni yeyishni yaxshi ko'radi.", words: ["مُهَاجَمَة", "أَكْل"], answers: ["تُحِبُّ هَذِهِ الْوُحُوشُ الْمُهَاجَمَةَ لَيْلًا وَأَكْلَ طَعَامِنَا."] },
      { prompt: "Ular (erkaklar) bizga hujum qilishmaydi va bizni yeyishmaydi.", words: ["هَاجَمَ", "أَكَلَ"], answers: ["لَا يُهَاجِمُونَنَا وَلَا يَأْكُلُونَنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Qancha ko'p o'qisang (erkak), shuncha ko'p bilasan.", words: ["كُلَّمَا", "أَكْثَر"], answers: ["كُلَّمَا قَرَأْتَ أَكْثَرَ عَلِمْتَ أَكْثَرَ."] },
      { prompt: "Bu taom menga juda yoqimli.", words: ["مُحَبَّب"], answers: ["هَذَا الطَّعَامُ مُحَبَّبٌ إِلَيَّ جِدًّا."] },
      { prompt: "Mening ukam sendan kichikroq (erkakka).", words: ["أَصْغَر"], answers: ["أَخِي أَصْغَرُ مِنْكَ."] },
      { prompt: "Har safar uni ko'rganimda, qo'rqaman.", words: ["كُلَّمَا", "خَافَ"], answers: ["كُلَّمَا رَأَيْتُهُ خِفْتُ."] },
      { prompt: "Mashina qanchalik eski bo'lsa, nosozliklari shunchalik ko'p bo'ladi.", words: ["كُلَّمَا", "أَقْدَم"], answers: ["كُلَّمَا كَانَتِ الْآلَةُ أَقْدَمَ كَانَتْ أَعْطَالُهَا أَكْثَرَ."] },
      { prompt: "Ventilyator qanchalik toza bo'lsa, shunchalik yaxshi ishlaydi.", words: ["كُلَّمَا", "أَنْظَف"], answers: ["كُلَّمَا كَانَتِ الْمِرْوَحَةُ أَنْظَفَ عَمِلَتْ أَفْضَلَ."] },
      { prompt: "Qanchalik erta kelsang (ayol), shunchalik yaxshi.", words: ["كُلَّمَا", "أَبْكَر"], answers: ["كُلَّمَا أَتَيْتِ أَبْكَرَ كَانَ ذَلِكَ أَفْضَلَ."] },
      { prompt: "Kompyuter qanchalik ko'p qizisa, uning buzilishi shunchalik yaqinlashadi.", words: ["كُلَّمَا", "تَعَطُّل"], answers: ["كُلَّمَا ارْتَفَعَتْ حَرَارَةُ الْحَاسُوبِ أَكْثَرَ كَانَ تَعَطُّلُهُ أَقْرَبَ."] },
      { prompt: "Sog'lig'ingga qancha ko'p qarasang (erkak), shuncha kam kasal bo'lasan.", words: ["كُلَّمَا", "اعْتَنَى"], answers: ["كُلَّمَا اعْتَنَيْتَ بِصِحَّتِكَ أَكْثَرَ مَرِضْتَ أَقَلَّ."] },
      { prompt: "Bola qanchalik kichik bo'lsa, o'yin unga shunchalik yoqimli bo'ladi.", words: ["كُلَّمَا", "مُحَبَّب"], answers: ["كُلَّمَا كَانَ الطِّفْلُ أَصْغَرَ كَانَ اللَّعِبُ مُحَبَّبًا إِلَيْهِ أَكْثَرَ."] },
      { prompt: "Odam qanchalik jasur bo'lsa, maxluq undan shunchalik ko'p qo'rqadi.", words: ["كُلَّمَا", "شُجَاع"], answers: ["كُلَّمَا كَانَ الْإِنْسَانُ أَشْجَعَ كَانَ خَوْفُ الْوَحْشِ مِنْهُ أَكْثَرَ."] },
      { prompt: "Fiksik qanchalik jasur bo'lsa, unga hujum qilish fiksikxo'rga shunchalik qiyin bo'ladi.", words: ["كُلَّمَا", "مُهَاجَمَة"], answers: ["وَكُلَّمَا كَانَ الْفِيكْسِيُّ أَشْجَعَ كَانَتْ مُهَاجَمَتُهُ أَصْعَبَ عَلَى آكِلِ الْفِيكْسِز."] }
    ]
  },
  {
    items: [
      { prompt: "Keyinroq gaplashamiz.", words: ["فِيمَا بَعْدُ"], answers: ["سَنَتَكَلَّمُ فِيمَا بَعْدُ."] },
      { prompt: "Menga o'zing haqingda aytib ber (erkak).", words: ["أَخْبَرَ"], answers: ["أَخْبِرْنِي عَنْ نَفْسِكَ."] },
      { prompt: "Men buni shu paytgacha bilmasdim.", words: ["قَبْلَ الْآنِ"], answers: ["لَمْ أَعْلَمْ هَذَا قَبْلَ الْآنِ."] },
      { prompt: "Unga (ayol) nosozlik haqida keyinroq aytamiz.", words: ["أَخْبَرَ", "فِيمَا بَعْدُ"], answers: ["سَنُخْبِرُهَا عَنِ الْعُطْلِ فِيمَا بَعْدُ."] },
      { prompt: "U (erkak) ilgari menga oilasi haqida aytmagan edi.", words: ["أَخْبَرَ", "قَبْلَ الْآنِ"], answers: ["لَمْ يُخْبِرْنِي عَنْ أُسْرَتِهِ قَبْلَ الْآنِ."] },
      { prompt: "Nega bizga shu paytgacha bu qurilma haqida aytmadinglar (erkaklar)? Nega yashirdinglar?", words: ["أَخْبَرَ", "أَخْفَى"], answers: ["لِمَاذَا لَمْ تُخْبِرُونَا عَنْ أَمْرِ هَذَا الْجِهَازِ قَبْلَ الْآنِ؟ لِمَاذَا أَخْفَيْتُمُوهُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Iltimos, meni kut (ayol).", words: ["أَرْجُوكَ", "انْتَظَرَ"], answers: ["أَرْجُوكِ انْتَظِرِينِي."] },
      { prompt: "Iltimos, ketma (erkak).", words: ["أَرْجُوكَ", "ذَهَبَ"], answers: ["أَرْجُوكَ لَا تَذْهَبْ."] },
      { prompt: "Ey Tom, mening nonimni yeb qo'yma.", words: ["أَكَلَ"], answers: ["لَا تَأْكُلْ خُبْزِي يَا تُوم."] },
      { prompt: "Iltimos, ventilyatorni o'chirmang (sizlar, erkaklar).", words: ["أَرْجُو", "أَطْفَأَ"], answers: ["أَرْجُوكُمْ لَا تُطْفِئُوا الْمِرْوَحَةَ."] },
      { prompt: "Iltimos, bizga hujum qilma, ey maxluq.", words: ["أَرْجُوكَ", "هَاجَمَ"], answers: ["أَرْجُوكَ لَا تُهَاجِمْنَا أَيُّهَا الْوَحْشُ."] },
      { prompt: "Iltimos, meni yolg'iz qoldirma, ey Simka.", words: ["أَرْجُوكَ", "تَرَكَ"], answers: ["أَرْجُوكِ لَا تَتْرُكِينِي وَحْدِي يَا سِيمْكَا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sen o'ylagandek emas (erkak).", words: ["ظَنَّ"], answers: ["لَيْسَ الْأَمْرُ كَمَا تَظُنُّ."] },
      { prompt: "Bu qiyin deb o'ylaysanmi (ayol)?", words: ["ظَنَّ"], answers: ["هَلْ تَظُنِّينَ أَنَّ هَذَا صَعْبٌ؟"] },
      { prompt: "Men o'ylagandek, ventilyator buzilgan ekan.", words: ["كَمَا", "ظَنَّ"], answers: ["تَعَطَّلَتِ الْمِرْوَحَةُ كَمَا ظَنَنْتُ."] },
      { prompt: "Bular siz o'ylagandek maxluqlar emas (sizlar, erkaklar).", words: ["كَمَا", "وَحْش"], answers: ["لَيْسَتْ هَذِهِ وُحُوشًا كَمَا تَظُنُّونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga yordam kerak.", words: ["احْتَاجَ", "مُسَاعَدَة"], answers: ["أَحْتَاجُ إِلَى الْمُسَاعَدَةِ."] },
      { prompt: "Qara (erkak), bola kasal.", words: ["نَظَرَ", "مَرِيض"], answers: ["انْظُرْ، الطِّفْلُ مَرِيضٌ."] },
      { prompt: "Kasal ayolga dori kerak edi.", words: ["مَرِيض", "احْتَاجَ"], answers: ["كَانَتِ الْمَرْأَةُ الْمَرِيضَةُ تَحْتَاجُ إِلَى الدَّوَاءِ."] },
      { prompt: "Nolik, biz senga muhtoj emasmiz.", words: ["احْتَاجَ"], answers: ["لَا نَحْتَاجُ إِلَيْكَ يَا نُولِك."] },
      { prompt: "Qara (ayol), ventilyator kasal bo'lib qolgan, unga yordam kerak.", words: ["مَرِيض", "احْتَاجَ"], answers: ["انْظُرِي، إِنَّ الْمِرْوَحَةَ مَرِيضَةٌ وَتَحْتَاجُ إِلَى الْمُسَاعَدَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men faqat kechasi ishlayman.", words: ["إِلَّا"], answers: ["لَا أَعْمَلُ إِلَّا لَيْلًا."] },
      { prompt: "Kompyuter faqat tok bo'lganda ishlaydi.", words: ["إِلَّا عِنْدَمَا", "حَاسُوب"], answers: ["لَا يَعْمَلُ الْحَاسُوبُ إِلَّا عِنْدَمَا تُوجَدُ الْكَهْرَبَاءُ."] },
      { prompt: "U (erkak) faqat qo'rqqanida yashirinadi.", words: ["إِلَّا عِنْدَمَا", "اخْتَبَأَ"], answers: ["لَا يَخْتَبِئُ إِلَّا عِنْدَمَا يَخَافُ."] },
      { prompt: "Ventilyator faqat uni yoqqaningda aylanadi (erkak).", words: ["إِلَّا عِنْدَمَا", "دَارَ"], answers: ["لَا تَدُورُ الْمِرْوَحَةُ إِلَّا عِنْدَمَا تُشَغِّلُهَا."] },
      { prompt: "Biz faqat hamma kelganda boshlaymiz.", words: ["جَمِيع", "بَدَأَ"], answers: ["لَا نَبْدَأُ إِلَّا عِنْدَمَا يَأْتِي الْجَمِيعُ."] },
      { prompt: "Mashinaning barcha qismlari toza.", words: ["جَمِيع", "أَجْزَاء"], answers: ["جَمِيعُ أَجْزَاءِ الْآلَةِ نَظِيفَةٌ."] },
      { prompt: "Men faqat barcha darslarimni tugatganimda o'ynayman.", words: ["إِلَّا عِنْدَمَا", "انْتَهَى"], answers: ["لَا أَلْعَبُ إِلَّا عِنْدَمَا أَنْتَهِي مِنْ جَمِيعِ دُرُوسِي."] },
      { prompt: "Kompyuterning barcha qismlari ishlayaptimi?", words: ["جَمِيع", "جُزْء"], answers: ["هَلْ تَعْمَلُ جَمِيعُ أَجْزَاءِ الْحَاسُوبِ؟"] },
      { prompt: "Bu qurilma faqat hamma qismlari toza va moylangan bo'lganda yaxshi ishlaydi.", words: ["إِلَّا عِنْدَمَا", "أَجْزَاء"], answers: ["لَا يَعْمَلُ هَذَا الْجِهَازُ جَيِّدًا إِلَّا عِنْدَمَا تَكُونُ جَمِيعُ أَجْزَائِهِ نَظِيفَةً وَمُزَيَّتَةً."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) charchagan ko'rinadi.", words: ["بَدَا"], answers: ["يَبْدُو مُتْعَبًا."] },
      { prompt: "To'g'ri, motor oddiy.", words: ["صَحِيحٌ أَنَّ", "مُحَرِّك"], answers: ["صَحِيحٌ أَنَّ الْمُحَرِّكَ بَسِيطٌ."] },
      { prompt: "Bu parrak juda katta ko'rinadi.", words: ["بَدَا", "عَنَفَة"], answers: ["تَبْدُو هَذِهِ الْعَنَفَةُ كَبِيرَةً جِدًّا."] },
      { prompt: "Ventilyatorda motor va parrak bor.", words: ["مُحَرِّك", "عَنَفَة"], answers: ["فِي الْمِرْوَحَةِ مُحَرِّكٌ وَعَنَفَةٌ."] },
      { prompt: "To'g'ri, bu qurilma ko'zga kichkina parrakli oddiy motordan boshqa narsa emasdek ko'rinadi.", words: ["صَحِيحٌ أَنَّ", "سِوَى"], answers: ["صَحِيحٌ أَنَّ هَذَا الْجِهَازَ يَبْدُو لِلْعَيْنِ لَيْسَ سِوَى مُحَرِّكٍ بَسِيطٍ مَعَ عَنَفَةٍ صَغِيرَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Men sensiz ketmayman (erkakka).", words: ["بِغَيْرِ"], answers: ["لَنْ أَذْهَبَ بِغَيْرِكَ."] },
      { prompt: "Bu eski, lekin foydali.", words: ["لَكِنَّ"], answers: ["هَذَا قَدِيمٌ لَكِنَّهُ مُفِيدٌ."] },
      { prompt: "Ventilyator tayyor, lekin u motorsiz aylanmaydi.", words: ["لَكِنَّ", "بِغَيْرِ"], answers: ["الْمِرْوَحَةُ جَاهِزَةٌ لَكِنَّهَا لَا تَدُورُ بِغَيْرِ مُحَرِّكٍ."] },
      { prompt: "Fiksiklar kichkina, lekin mashinalar ularsiz uzoq ishlamaydi.", words: ["لَكِنَّ", "بِغَيْرِ"], answers: ["الْفِيكْسِز صِغَارٌ لَكِنَّ الْآلَاتِ لَا تَعْمَلُ مُدَّةً طَوِيلَةً بِغَيْرِهِمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Havo harorati ko'tarildi.", words: ["ارْتَفَعَ", "حَرَارَة"], answers: ["ارْتَفَعَتْ حَرَارَةُ الْجَوِّ."] },
      { prompt: "Uning (erkak) vazifasi juda muhim.", words: ["دَوْر", "مُهِمّ"], answers: ["إِنَّ دَوْرَهُ مُهِمٌّ جِدًّا."] },
      { prompt: "Suvni sovutish uchun vaqt kerak.", words: ["تَبْرِيد"], answers: ["يَحْتَاجُ تَبْرِيدُ الْمَاءِ إِلَى وَقْتٍ."] },
      { prompt: "Moyning mashina qismlarini asrashda o'rni katta.", words: ["دَوْر", "أَجْزَاء"], answers: ["لِلزَّيْتِ دَوْرٌ كَبِيرٌ فِي صِيَانَةِ أَجْزَاءِ الْآلَةِ."] },
      { prompt: "Qismlar qizib ketganda nima qilamiz?", words: ["ارْتَفَعَ", "أَجْزَاء"], answers: ["مَاذَا نَفْعَلُ عِنْدَمَا تَرْتَفِعُ حَرَارَةُ الْأَجْزَاءِ؟"] },
      { prompt: "Albatta, shifokorlarning o'rni bolalar kasal bo'lganda ularni davolashda juda muhim.", words: ["دَوْر", "مُهِمّ"], answers: ["إِنَّ دَوْرَ الْأَطِبَّاءِ مُهِمٌّ جِدًّا فِي عِلَاجِ الْأَطْفَالِ عِنْدَمَا يَمْرَضُونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men xonani tozalayapman.", words: ["قَامَ", "تَنْظِيف"], answers: ["أَقُومُ بِتَنْظِيفِ الْغُرْفَةِ."] },
      { prompt: "Sharga havo pufla (erkak).", words: ["نَفَخَ", "هَوَاء"], answers: ["انْفُخِ الْهَوَاءَ فِي الْبَالُونِ."] },
      { prompt: "Kuchli havo oqimi bor.", words: ["تَيَّار هَوَائِيّ"], answers: ["يُوجَدُ تَيَّارٌ هَوَائِيٌّ قَوِيٌّ."] },
      { prompt: "Ular (erkaklar) kompyuterni ta'mirlashyapti.", words: ["قَامَ", "إِصْلَاح"], answers: ["يَقُومُونَ بِإِصْلَاحِ الْحَاسُوبِ."] },
      { prompt: "Uni internet orqali bilib oldim.", words: ["عَنْ طَرِيقِ"], answers: ["عَرَفْتُ ذَلِكَ عَنْ طَرِيقِ الْإِنْتَرْنِت."] },
      { prompt: "Biz mashinani ichkaridan havo puflash orqali tozaladik.", words: ["عَنْ طَرِيقِ", "نَفْخ"], answers: ["قُمْنَا بِتَنْظِيفِ الْآلَةِ مِنَ الدَّاخِلِ عَنْ طَرِيقِ نَفْخِ الْهَوَاءِ."] },
      { prompt: "Ventilyator nimani sovutadi va buni qanday qiladi?", words: ["قَامَ", "تَبْرِيد"], answers: ["مَا الَّذِي تَقُومُ الْمِرْوَحَةُ بِتَبْرِيدِهِ، وَكَيْفَ تَفْعَلُ ذَلِكَ؟"] },
      { prompt: "Bu qurilma qismlarni kuchli havo oqimini puflash orqali sovutadi.", words: ["عَنْ طَرِيقِ", "تَيَّار هَوَائِيّ"], answers: ["يَقُومُ هَذَا الْجِهَازُ بِتَبْرِيدِ الْأَجْزَاءِ عَنْ طَرِيقِ نَفْخِ تَيَّارٍ هَوَائِيٍّ قَوِيٍّ."] }
    ]
  },
  {
    items: [
      { prompt: "Kiyiming ifloslandi (erkak).", words: ["اتَّسَخَ"], answers: ["اتَّسَخَتْ مَلَابِسُكَ."] },
      { prompt: "Motor to'xtab qoldi.", words: ["تَوَقَّفَ", "مُحَرِّك"], answers: ["تَوَقَّفَ الْمُحَرِّكُ."] },
      { prompt: "U (ayol) ishlashdan to'xtadi.", words: ["تَوَقَّفَ عَنْ"], answers: ["تَوَقَّفَتْ عَنِ الْعَمَلِ."] },
      { prompt: "O'z vazifangni yaxshi bajar (erkak).", words: ["تَأْدِيَة", "عَمَل"], answers: ["قُمْ بِتَأْدِيَةِ عَمَلِكَ جَيِّدًا."] },
      { prompt: "Agar ventilyator ifloslansa, uni tozalash kerak.", words: ["إِنْ", "اتَّسَخَ"], answers: ["إِنِ اتَّسَخَتِ الْمِرْوَحَةُ يَجِبُ تَنْظِيفُهَا."] },
      { prompt: "Nega qurilma o'z vazifasini bajarishdan to'xtadi?", words: ["تَوَقَّفَ عَنْ", "تَأْدِيَة"], answers: ["لِمَاذَا تَوَقَّفَ الْجِهَازُ عَنْ تَأْدِيَةِ عَمَلِهِ؟"] },
      { prompt: "Lekin motor ifloslanib, vazifasini bajarmay qo'ysa, nima bo'ladi?", words: ["اتَّسَخَ", "تَأْدِيَة"], answers: ["لَكِنْ مَاذَا يَحْدُثُ إِنِ اتَّسَخَ الْمُحَرِّكُ وَتَوَقَّفَ عَنْ تَأْدِيَةِ عَمَلِهِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Mashina buzilib qoldi.", words: ["تَعَطَّلَ", "آلَة"], answers: ["تَعَطَّلَتِ الْآلَةُ."] },
      { prompt: "Buni shunchaki aytib qo'ya qol (ayol).", words: ["بِبَسَاطَةٍ"], answers: ["قُولِي هَذَا بِبَسَاطَةٍ."] },
      { prompt: "Telefonim tez-tez buzilib qoladi.", words: ["تَعَطَّلَ"], answers: ["يَتَعَطَّلُ هَاتِفِي كَثِيرًا."] },
      { prompt: "Yoki u (erkak) shunchaki charchagandir.", words: ["أَوْ بِبَسَاطَةٍ"], answers: ["أَوْ بِبَسَاطَةٍ هُوَ مُتْعَبٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen kutishing kerak (erkak).", words: ["عَلَيْكَ", "انْتِظَار"], answers: ["عَلَيْكَ الِانْتِظَارُ."] },
      { prompt: "Ventilyatorni tozalashing kerak (ayol).", words: ["عَلَيْكِ", "تَنْظِيف"], answers: ["عَلَيْكِ تَنْظِيفُ الْمِرْوَحَةِ."] },
      { prompt: "Men buni o'zim qildim.", words: ["بِنَفْسِي"], answers: ["فَعَلْتُ هَذَا بِنَفْسِي."] },
      { prompt: "Menga ketishga to'g'ri keldi.", words: ["تَوَجَّبَ عَلَيَّ", "ذَهَاب"], answers: ["تَوَجَّبَ عَلَيَّ الذَّهَابُ."] },
      { prompt: "Sen u bilan olishishing shart emas (erkak).", words: ["عَلَيْكَ", "قِتَال"], answers: ["لَيْسَ عَلَيْكَ قِتَالُهُ."] },
      { prompt: "Bizga kompyuterni o'chirishga to'g'ri keldi.", words: ["تَوَجَّبَ", "إِطْفَاء"], answers: ["تَوَجَّبَ عَلَيْنَا إِطْفَاءُ الْحَاسُوبِ."] },
      { prompt: "Maxluq bilan olishish oson emas.", words: ["قِتَال", "وَحْش"], answers: ["قِتَالُ الْوَحْشِ لَيْسَ سَهْلًا."] },
      { prompt: "Unga (erkak) mashinani o'zi ta'mirlashga to'g'ri keldi.", words: ["تَوَجَّبَ", "بِنَفْسِهِ"], answers: ["تَوَجَّبَ عَلَيْهِ إِصْلَاحُ الْآلَةِ بِنَفْسِهِ."] },
      { prompt: "Hamma yashirinib olgani uchun, menga maxluq bilan o'zim olishishga to'g'ri keldi.", words: ["تَوَجَّبَ عَلَيَّ", "بِنَفْسِي"], answers: ["لِأَنَّ الْجَمِيعَ اخْتَبَؤُوا تَوَجَّبَ عَلَيَّ قِتَالُ الْوَحْشِ بِنَفْسِي."] }
    ]
  },
  {
    items: [
      { prompt: "Men tugatdim.", words: ["انْتَهَى"], answers: ["لَقَدِ انْتَهَيْتُ."] },
      { prompt: "Motorni ertaga moylayman.", words: ["زَيَّتَ", "مُحَرِّك"], answers: ["سَأُزَيِّتُ الْمُحَرِّكَ غَدًا."] },
      { prompt: "Burningni ham moylab yubording (erkak).", words: ["زَيَّتَ", "أَنْف"], answers: ["وَزَيَّتَّ أَنْفَكَ أَيْضًا."] },
      { prompt: "Uni moylab bo'ldingmi (ayol)?", words: ["انْتَهَى", "تَزْيِيت"], answers: ["هَلِ انْتَهَيْتِ مِنْ تَزْيِيتِهِ؟"] },
      { prompt: "Mayli, avval tugataman, keyin burningni artaman (erkakka).", words: ["انْتَهَى", "أَنْف"], answers: ["حَسَنًا، سَأَنْتَهِي أَوَّلًا ثُمَّ أَمْسَحُ أَنْفَكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Birdaniga chiroq o'chdi.", words: ["فَجْأَةً", "انْطَفَأَ"], answers: ["فَجْأَةً انْطَفَأَ الْمِصْبَاحُ."] },
      { prompt: "Men dahshatli qichqiriq eshitdim.", words: ["صُرَاخ", "مُرْعِب"], answers: ["سَمِعْتُ صُرَاخًا مُرْعِبًا."] },
      { prompt: "O'shanda men kichkina edim.", words: ["عِنْدَئِذٍ"], answers: ["كُنْتُ صَغِيرًا عِنْدَئِذٍ."] },
      { prompt: "Birdaniga bolaning qichqirig'ini eshitdik.", words: ["فَجْأَةً", "صُرَاخ"], answers: ["وَفَجْأَةً سَمِعْنَا صُرَاخَ الطِّفْلِ."] },
      { prompt: "Lekin o'shanda u (ayol) bu dahshatli ovozdan qo'rqmadi.", words: ["عِنْدَئِذٍ", "مُرْعِب"], answers: ["لَكِنَّهَا لَمْ تَخَفْ مِنْ هَذَا الصَّوْتِ الْمُرْعِبِ عِنْدَئِذٍ."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) uyga yugurdi.", words: ["رَكَضَ"], answers: ["رَكَضَ إِلَى الْبَيْتِ."] },
      { prompt: "Stol xonaning o'rtasida.", words: ["وَسَط"], answers: ["الطَّاوِلَةُ فِي وَسَطِ الْغُرْفَةِ."] },
      { prompt: "Men darhol yordamga keldim.", words: ["مِنْ فَوْرِي"], answers: ["أَتَيْتُ لِلْمُسَاعَدَةِ مِنْ فَوْرِي."] },
      { prompt: "Jang boshlandi.", words: ["مَعْرَكَة"], answers: ["بَدَأَتِ الْمَعْرَكَةُ."] },
      { prompt: "Jasur odam darhol jang o'rtasiga yuguradi.", words: ["رَكَضَ", "مَعْرَكَة"], answers: ["يَرْكُضُ الشُّجَاعُ مِنْ فَوْرِهِ إِلَى وَسَطِ الْمَعْرَكَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qituvchi edim.", words: ["كَانَ"], answers: ["كُنْتُ مُعَلِّمًا."] },
      { prompt: "Sen juda jasur eding (ayol).", words: ["كَانَ", "شُجَاع"], answers: ["كُنْتِ شُجَاعَةً جِدًّا."] },
      { prompt: "Ular (erkaklar) qo'rqoq emas edi.", words: ["كَانَ", "جَبَان"], answers: ["لَمْ يَكُونُوا جُبَنَاءَ."] },
      { prompt: "Ventilyator toza emas edi.", words: ["كَانَ", "نَظِيف"], answers: ["لَمْ تَكُنِ الْمِرْوَحَةُ نَظِيفَةً."] },
      { prompt: "Biz ertaga tayyor bo'lamiz.", words: ["كَانَ", "جَاهِز"], answers: ["سَنَكُونُ جَاهِزِينَ غَدًا."] },
      { prompt: "Jasur bo'l va qo'rqma (erkak).", words: ["كَانَ", "خَافَ"], answers: ["كُنْ شُجَاعًا وَلَا تَخَفْ."] },
      { prompt: "Qo'llarim toza emas edi.", words: ["كَانَ", "يَد"], answers: ["لَمْ تَكُنْ يَدَايَ نَظِيفَتَيْنِ."] }
    ]
  },
  {
    items: [
      { prompt: "Simka, qayerdasan?", words: ["أَيْنَ"], answers: ["سِيمْكَا، أَيْنَ أَنْتِ؟"] },
      { prompt: "Qizcha qayerdadir yashirinib oldi.", words: ["فَتَاة", "اخْتَبَأَ"], answers: ["اخْتَبَأَتِ الْفَتَاةُ فِي مَكَانٍ مَا."] },
      { prompt: "Kalit qayerdadir bo'lsa kerak.", words: ["فِي مَكَانٍ مَا"], answers: ["لَا بُدَّ أَنَّ الْمِفْتَاحَ فِي مَكَانٍ مَا."] },
      { prompt: "Qizlarning hammasi aqlli.", words: ["فَتَاة", "كُلُّهُنَّ"], answers: ["الْفَتَيَاتُ كُلُّهُنَّ ذَكِيَّاتٌ."] },
      { prompt: "Ular (ayollar) qo'rqoq emas.", words: ["جَبَان"], answers: ["هُنَّ لَسْنَ جَبَانَاتٍ."] },
      { prompt: "Ayollar qayerga yashirinishdi?", words: ["اخْتَبَأَ", "أَيْنَ"], answers: ["أَيْنَ اخْتَبَأَتِ النِّسَاءُ؟"] },
      { prompt: "U (ayol) qiz bola, lekin qo'rqoq emas va hech qayerga yashirinmadi.", words: ["فَتَاة", "اخْتَبَأَ"], answers: ["هِيَ فَتَاةٌ لَكِنَّهَا لَيْسَتْ جَبَانَةً وَلَمْ تَخْتَبِئْ فِي أَيِّ مَكَانٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Rostdanmi?", words: ["حَقِيقَةً"], answers: ["حَقِيقَةً؟"] },
      { prompt: "Bu yaxshi misol.", words: ["مِثَال"], answers: ["هَذَا مِثَالٌ جَيِّدٌ."] },
      { prompt: "Men qattiq qo'rqdim.", words: ["خَافَ", "بِشِدَّةٍ"], answers: ["خِفْتُ بِشِدَّةٍ."] },
      { prompt: "Menga fiksiklar haqida misol keltir (erkak).", words: ["مِثَال"], answers: ["أَعْطِنِي مِثَالًا عَنِ الْفِيكْسِز."] },
      { prompt: "Bolalar qattiq qo'rqqanlarida yig'lashadi.", words: ["عِنْدَمَا", "بِشِدَّةٍ"], answers: ["يَبْكِي الْأَطْفَالُ عِنْدَمَا يَخَافُونَ بِشِدَّةٍ."] },
      { prompt: "Ayollar qo'rqqanlarida rostdan ham qichqirishadimi?", words: ["حَقِيقَةً", "خَافَ"], answers: ["هَلْ تَصْرُخُ النِّسَاءُ حَقِيقَةً عِنْدَمَا يَخَفْنَ؟"] },
      { prompt: "Qizlar qattiq xursand bo'lganlarida kulishadi.", words: ["عِنْدَمَا", "بِشِدَّةٍ"], answers: ["تَضْحَكُ الْفَتَيَاتُ عِنْدَمَا يَفْرَحْنَ بِشِدَّةٍ."] },
      { prompt: "Bu o'g'il bolalar qattiq charchaganlarida qanday uxlab qolishlariga misol edi.", words: ["مِثَال", "عِنْدَمَا"], answers: ["هَذَا كَانَ مِثَالًا عَنْ نَوْمِ الْأَوْلَادِ عِنْدَمَا يَتْعَبُونَ بِشِدَّةٍ."] }
    ]
  }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}