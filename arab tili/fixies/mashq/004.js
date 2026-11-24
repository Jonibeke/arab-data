const mashq = [
  {
    items: [
      { prompt: "Men maqola yozishim kerak.", words: ["عَلَيَّ أَنْ", "مَقَالَةً"], answers: ["عَلَيَّ أَنْ أَكْتُبَ مَقَالَةً."] },
      { prompt: "Sen (erkak) maqola yozishing kerak.", words: ["عَلَيْكَ أَنْ", "مَقَالَةً"], answers: ["عَلَيْكَ أَنْ تَكْتُبَ مَقَالَةً."] },
      { prompt: "Unga (erkak) maqola yozish kerak.", answers: ["عَلَيْهِ أَنْ يَكْتُبَ مَقَالَةً."] },
      { prompt: "Bizga ertaga maktabga borish kerak.", answers: ["عَلَيْنَا أَنْ نَذْهَبَ إِلَى الْمَدْرَسَةِ غَدًا."] },
      { prompt: "Senga (ayol) buni unutish kerak.", answers: ["عَلَيْكِ أَنْ تَنْسَيْ ذَلِكَ."] },
      { prompt: "Sizlarga (erkaklar) maqolani tugatish kerak.", answers: ["عَلَيْكُمْ أَنْ تُنْهُوا الْمَقَالَةَ."] },
      { prompt: "Maktab uchun maqola yozishim kerak edi.", answers: ["كَانَ عَلَيَّ أَنْ أَكْتُبَ مَقَالَةً لِلْمَدْرَسَةِ."] },
      { prompt: "Ular (erkaklar) bu maqolani o'qishlari kerak.", answers: ["عَلَيْهِمْ أَنْ يَقْرَؤُوا هَذِهِ الْمَقَالَةَ."] },
      { prompt: "Sen (erkak) bu sirni hech kimga aytmasliging kerak.", answers: ["عَلَيْكَ أَنْ لَا تُخْبِرَ أَحَداً بِهَذَا السِّرِّ."] },
      { prompt: "Ertaga men maktab haqida maqola yozishim kerak bo'ladi.", answers: ["سَيَكُونُ عَلَيَّ أَنْ أَكْتُبَ مَقَالَةً عَنِ الْمَدْرَسَةِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men sen (erkak) haqingda yozaman.", answers: ["سَأَكْتُبُ عَنْكَ."] },
      { prompt: "U (ayol) men haqimda yozdi.", answers: ["كَتَبَتْ عَنِّي."] },
      { prompt: "Men do'stim haqida yozaman.", answers: ["أَكْتُبُ عَنْ صَدِيقِي."] },
      { prompt: "Sen (erkak) kim haqida yozasan?", words: ["عَمَّنْ"], answers: ["عَمَّنْ تَكْتُبُ؟"] },
      { prompt: "Sen (ayol) kim haqida o'ylayapsan?", answers: ["فِيمَنْ تُفَكِّرِينَ؟"] },
      { prompt: "Bilmayman, nima haqida yozaman.", answers: ["لَا أَعْلَمُ عَمَّا أَكْتُبُ."] },
      { prompt: "Ular (erkaklar) bizning sirimiz haqida yozmadilar.", answers: ["لَمْ يَكْتُبُوا عَنْ سِرِّنَا."] },
      { prompt: "Men boshqa odam haqida yozaman, chunki sen (ayol) haqingda yozishni unutdim.", words: ["شَخْصٍ آخَرَ"], answers: ["سَأَكْتُبُ عَنْ شَخْصٍ آخَرَ لِأَنَّنِي نَسِيتُ أَنْ أَكْتُبَ عَنْكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) mening eng yaxshi do'stimsan.", words: ["أَفْضَلُ"], answers: ["أَنْتَ أَفْضَلُ أَصْدِقَائِي."] },
      { prompt: "Nolik mening eng yaxshi do'stim.", words: ["الْأَفْضَلُ"], answers: ["نُولِكُ صَدِيقِي الْأَفْضَلُ."] },
      { prompt: "Bu dunyodagi eng yaxshi mix.", words: ["أَفْضَلُ"], answers: ["هَذَا أَفْضَلُ مِسْمَارٍ فِي الْعَالَمِ."] },
      { prompt: "Men eng yaxshi do'stlarim haqida o'ylayapman.", answers: ["أُفَكِّرُ فِي أَفْضَلِ أَصْدِقَائِي."] },
      { prompt: "Sen (ayol) mening eng yaxshi o'qituvchimsan.", answers: ["أَنْتِ أَفْضَلُ مُعَلِّمَةٍ لِي."] },
      { prompt: "Menda butun dunyodagi eng yaxshi ikkita do'st bor.", answers: ["لَدَيَّ أَفْضَلُ صَدِيقَيْنِ فِي الْعَالَمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) unutdingmi?", words: ["أَنَسِيتَ"], answers: ["أَنَسِيتَ؟"] },
      { prompt: "Men sening (erkak) do'sting emasmanmi?", words: ["أَلَسْتُ"], answers: ["أَلَسْتُ صَدِيقَكَ؟"] },
      { prompt: "Sen (erkak) mening do'stim emasmisan?", answers: ["أَلَسْتَ صَدِيقِي؟"] },
      { prompt: "Biz do'st emasmizmi?", answers: ["أَلَسْنَا أَصْدِقَاءَ؟"] },
      { prompt: "Sen (erkak) eslamaysanmi?", words: ["أَلَا تَذْكُرُ"], answers: ["أَلَا تَذْكُرُ؟"] },
      { prompt: "Sen (ayol) unutdingmi?", answers: ["أَنَسِيتِ؟"] },
      { prompt: "Sen (ayol) ularni (erkaklar) eslamaysanmi?", answers: ["أَلَا تَذْكُرِينَهُمْ؟"] },
      { prompt: "Sizlar (erkaklar) kim ekanimni eslamaysizlarmi?", answers: ["أَلَا تَذْكُرُونَ مَنْ أَنَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) nimani nazarda tutyapsan?", answers: ["مَاذَا تَقْصِدُ؟"] },
      { prompt: "Sen (erkak) nima haqida o'ylayapsan?", answers: ["فِيمَا تُفَكِّرُ؟"] },
      { prompt: "Tomga nima bo'ldi?", words: ["مَا خَطْبُ"], answers: ["مَا خَطْبُ تُومْ؟"] },
      { prompt: "Unga (erkak) bugun nima bo'ldi?", answers: ["مَا خَطْبُهُ الْيَوْمَ؟"] },
      { prompt: "Senga (ayol) nima bo'ldi?", words: ["مُشْكِلَتُكِ"], answers: ["مَا مُشْكِلَتُكِ؟"] },
      { prompt: "Sizning (ikkovingiz) fikringiz qanday?", words: ["رَأْيُكُمَا"], answers: ["مَا رَأْيُكُمَا؟"] },
      { prompt: "Sizlarning (erkaklar) fikringiz qanday?", answers: ["مَا رَأْيُكُمْ؟"] },
      { prompt: "Sizlarning (erkaklar) muammoyingiz nima va nima haqida o'ylayapsizlar?", answers: ["مَا مُشْكِلَتُكُمْ وَفِيمَ تُفَكِّرُونَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) bilmaysanmi? — Yo'q, bilaman.", words: ["بَلَى"], answers: ["أَلَا تَعْلَمُ؟ بَلَى أَعْلَمُ."] },
      { prompt: "To'g'ri, men unutdim.", words: ["صَحِيحٌ"], answers: ["صَحِيحٌ نَسِيتُ."] },
      { prompt: "Qanday qilib men uni unutdim?", answers: ["كَيْفَ نَسِيتُهُ؟"] },
      { prompt: "Men maqolani yozishni unutdim.", answers: ["نَسِيتُ أَنْ أَكْتُبَ الْمَقَالَةَ."] },
      { prompt: "Sen (erkak) bizga aytishni unutding.", answers: ["نَسِيتَ أَنْ تُخْبِرَنَا."] },
      { prompt: "U (ayol) va'da bergan narsasini eslashni unutdi.", answers: ["نَسِيَتْ أَنْ تَتَذَكَّرَ مَا وَعَدَتْ بِهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men senga (erkak) va'da beraman.", answers: ["أَعِدُكَ."] },
      { prompt: "Sen (erkak) bizga va'da berding.", answers: ["وَعَدْتَنَا."] },
      { prompt: "U (erkak) menga ertaga kelishga va'da berdi.", answers: ["وَعَدَنِي أَنْ يَأْتِيَ غَدًا."] },
      { prompt: "Men sizlarga (erkaklar) kech qolmaslikka va'da beraman.", words: ["أَلَّا"], answers: ["أَعِدُكُمْ أَلَّا أَتَأَخَّرَ."] },
      { prompt: "Sen (erkak) hech kimga aytmaslikka va'da berishing kerak.", words: ["أَنْ تَعِدَ أَلَّا"], answers: ["عَلَيْكَ أَنْ تَعِدَ أَلَّا تُخْبِرَ أَحَداً."] },
      { prompt: "Ular (erkaklar) bizga hech narsani yashirmaslikka va'da berdilar.", answers: ["وَعَدُونَا أَلَّا يُخْفُوا عَنَّا شَيْئاً."] },
      { prompt: "Sen (ayol) maqolani unutmaslikka va'da berasanmi?", answers: ["هَلْ تَعِدِينَ أَلَّا تَنْسَيْ الْمَقَالَةَ؟"] },
      { prompt: "Men sizlarga (ikkovingiz) sizlarni qo'yib yuborishga va'da beraman, siz esa hech kimga aytmaslikka va'da bering.", answers: ["أَعِدُكُمَا أَنْ أَتْرُكَكُمَا وَعِدَانِي أَلَّا تُخْبِرَا أَحَداً."] }
    ]
  },
  {
    items: [
      { prompt: "Biz kecha uchrashdik.", answers: ["الْتَقَيْنَا أَمْسِ."] },
      { prompt: "Men u (erkak) bilan uchrashdim.", answers: ["الْتَقَيْتُ بِهِ."] },
      { prompt: "Uchrashganimizda men senga (erkak) aytaman.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا نَلْتَقِي أَقُولُ لَكَ."] },
      { prompt: "Sen (erkak) menga bergan va'dangni eslaysanmi?", words: ["مَا وَعَدْتَنِي بِهِ"], answers: ["هَلْ تَذْكُرُ مَا وَعَدْتَنِي بِهِ؟"] },
      { prompt: "Men senga (ayol) aytgan narsani unutma.", answers: ["لَا تَنْسَيْ مَا قُلْتُهُ لَكِ."] },
      { prompt: "Ular (erkaklar) uchrashganlarida bizga bergan va'dalarini unutishdi.", answers: ["نَسُوا مَا وَعَدُونَا بِهِ عِنْدَمَا الْتَقَوْا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu shovqin meni bezovta qilyapti.", words: ["تُزْعِجُنِي"], answers: ["هَذِهِ الْجَلَبَةُ تُزْعِجُنِي."] },
      { prompt: "Nima seni (ayol) bezovta qilyapti?", answers: ["مَا الَّذِي يُزْعِجُكِ؟"] },
      { prompt: "Uni (erkak) o'z holiga qo'y (erkak).", words: ["وَشَأْنَهُ"], answers: ["دَعْهُ وَشَأْنَهُ."] },
      { prompt: "Meni o'z holimga qo'y (erkak).", words: ["وَشَأْنِي"], answers: ["دَعْنِي وَشَأْنِي."] },
      { prompt: "Biroz tinchlan (erkak).", words: ["قَلِيلاً"], answers: ["اهْدَأْ قَلِيلاً."] },
      { prompt: "Biroz tinchlanmaysanmi (erkak)?", words: ["هَلَّا"], answers: ["هَلَّا هَدَأْتَ قَلِيلاً؟"] },
      { prompt: "U (erkak) mening ishimni buzdi.", words: ["دَمَّرَ"], answers: ["دَمَّرَ عَمَلِي."] },
      { prompt: "Sen (ayol) mening cho'tkamni buzib tashlaysan.", answers: ["سَتُدَمِّرِينَ فُرْشَاتِي."] }
    ]
  },
  {
    items: [
      { prompt: "Keling, ketaylik.", words: ["لِنَذْهَبْ"], answers: ["لِنَذْهَبْ."] },
      { prompt: "Keling, xonadan chiqaylik.", answers: ["لِنَخْرُجْ مِنَ الْغُرْفَةِ."] },
      { prompt: "Keling, uxlaylik.", answers: ["لِنَنَمْ."] },
      { prompt: "Bizni qo'yib yubor (erkak), ketaylik.", words: ["دَعْنَا"], answers: ["دَعْنَا نَذْهَبْ."] },
      { prompt: "Keling, uni birga tuzataylik.", answers: ["لِنُصْلِحْهُ مَعاً."] },
      { prompt: "Bizni bir daqiqa gaplashishga qo'y (erkak), keyin ketamiz.", answers: ["دَعْنَا نَتَكَلَّمْ دَقِيقَةً ثُمَّ نَذْهَبْ."] }
    ]
  },
  {
    items: [
      { prompt: "Nima bo'lyapti?", words: ["مَا الَّذِي"], answers: ["مَا الَّذِي يَحْدُثُ؟"] },
      { prompt: "Kecha nima bo'ldi?", words: ["حَدَثَ"], answers: ["مَا الَّذِي حَدَثَ أَمْسِ؟"] },
      { prompt: "Ertaga nima bo'ladi?", answers: ["مَا الَّذِي سَيَحْدُثُ غَدًا؟"] },
      { prompt: "Sening (erkak) xonangda nima bo'lyapti?", answers: ["مَا الَّذِي يَحْدُثُ فِي غُرْفَتِكَ؟"] },
      { prompt: "Men nima bo'lganini bilmayman.", answers: ["لَا أَعْلَمُ مَا الَّذِي حَدَثَ."] }
    ]
  },
  {
    items: [
      { prompt: "Agar kelmasang (erkak), men seni kutmayman.", words: ["إِنْ لَمْ"], answers: ["إِنْ لَمْ تَأْتِ فَلَنْ أَنْتَظِرَكَ."] },
      { prompt: "Agar sen (erkak) menga javob bermasang, men seni qo'yib yubormayman.", answers: ["إِنْ لَمْ تُجِبْنِي فَلَنْ أَدَعَكَ تَذْهَبَ."] },
      { prompt: "Agar maqolani yozmasam, maktabga bormayman.", answers: ["إِنْ لَمْ أَكْتُبِ الْمَقَالَةَ فَلَنْ أَذْهَبَ إِلَى الْمَدْرَسَةِ."] },
      { prompt: "Agar sen (erkak) qiyofangni o'zgartirmasang, men seni qo'yib yubormayman.", words: ["غَيَّرَ"], answers: ["إِنْ لَمْ تُغَيِّرْ شَكْلَكَ فَلَنْ أَدَعَكَ تَذْهَبَ."] },
      { prompt: "Agar sen (ayol) ichmasang, kuchli bo'lmaysan.", answers: ["إِنْ لَمْ تَشْرَبِي فَلَنْ تَكُونِي قَوِيَّةً."] },
      { prompt: "Agar ular (erkaklar) batareyani almashtirmasalar, cho'tka ishlamaydi.", answers: ["إِنْ لَمْ يُغَيِّرُوا الْمُدَّخَرَةَ فَلَنْ تَعْمَلَ الْفُرْشَاةُ."] },
      { prompt: "Agar siz ikkovingiz javob bermasangiz, men sizlarni qo'ymayman.", words: ["إِنْ لَمْ"], answers: ["إِنْ لَمْ تُجِيبَا فَلَنْ أَدَعَكُمَا تَذْهَبَا."] },
      { prompt: "Agar sizlar (erkaklar) qiyofangizni o'zgartirmasangizlar, men sizlarni ketishga qo'ymayman.", answers: ["إِنْ لَمْ تُغَيِّرُوا شَكْلَكُمْ فَلَنْ أَدَعَكُمْ تَذْهَبُوا."] },
      { prompt: "Agar men yaxshiroq yozmasam, maqola yaxshi bo'lmaydi.", answers: ["إِنْ لَمْ أَكْتُبْ أَفْضَلَ فَلَنْ تَكُونَ الْمَقَالَةُ جَيِّدَةً."] },
      { prompt: "Agar sen (ayol) hech narsani o'zgartirmasang, hech narsa o'zgarmaydi va biz ketmaymiz.", answers: ["إِنْ لَمْ تُغَيِّرِي شَيْئاً فَلَنْ يَتَغَيَّرَ شَيْءٌ وَلَنْ نَذْهَبَ."] }
    ]
  },
  {
    items: [
      { prompt: "Qo'rqmanglar (ikkovingiz).", answers: ["لَا تَخَافَا."] },
      { prompt: "Menga ishoninglar (ikkovingiz).", answers: ["صَدِّقَانِي."] },
      { prompt: "To'xtanglar (ikkovingiz).", answers: ["انْتَظِرَا."] },
      { prompt: "Siz ikkovingiz, menga ayting.", answers: ["أَخْبِرَانِي."] },
      { prompt: "Men sizlarga (ikkovingiz) hech narsa demayman.", answers: ["لَنْ أَقُولَ لَكُمَا شَيْئاً."] },
      { prompt: "Sizlardan (ikkovingiz) bitta narsani so'rayman.", answers: ["سَأَسْأَلُكُمَا شَيْئاً وَاحِداً."] },
      { prompt: "Siz ikkovingiz kimsizlar?", answers: ["مَنْ أَنْتُمَا؟"] },
      { prompt: "Siz ikkovingiz kecha qo'rqmadingizlar.", answers: ["لَمْ تَخَافَا أَمْسِ."] },
      { prompt: "Siz ikkovingiz bilmaysizlar va ishonmaysizlar.", answers: ["لَا تَعْلَمَانِ وَلَا تُصَدِّقَانِ."] },
      { prompt: "Iltimos, ikkovingiz meni tinglanglar va menga ishoninglar, men sizlarga zarar bermayman.", answers: ["أَرْجُوكُمَا اسْتَمِعَا إِلَيَّ وَصَدِّقَانِي لَنْ أُؤْذِيَكُمَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men bitta savol so'rayman.", words: ["سُؤَالاً وَاحِداً"], answers: ["أَسْأَلُ سُؤَالاً وَاحِداً."] },
      { prompt: "Savolingni ber (erkak).", answers: ["اسْأَلْ سُؤَالَكَ."] },
      { prompt: "Bu mening birinchi savolim.", answers: ["هَذَا سُؤَالِي الْأَوَّلُ."] },
      { prompt: "Bu sening (erkak) uchinchi savoling.", answers: ["هَذَا هُوَ سُؤَالُكَ الثَّالِثُ."] },
      { prompt: "U (erkak) mendan yana bir savol so'radi.", words: ["سُؤَالاً آخَرَ"], answers: ["سَأَلَنِي سُؤَالاً آخَرَ."] },
      { prompt: "Sen (ayol) mendan nechta savol so'ray olasan, ikkitami yoki uchtami?", answers: ["كَمْ سُؤَالاً تَسْتَطِيعِينَ أَنْ تَسْأَلِينِي اثْنَيْنِ أَمْ ثَلَاثَةً؟"] }
    ]
  },
  {
    items: [
      { prompt: "Biz qila olmaymiz.", answers: ["لَا نَسْتَطِيعُ."] },
      { prompt: "Xavotir olma (ayol).", answers: ["لَا تَقْلَقِي."] },
      { prompt: "Xavotir olma (erkak).", answers: ["لَا تَقْلَقْ."] },
      { prompt: "Bu mumkin emas!", words: ["مُسْتَحِيلٌ"], answers: ["مُسْتَحِيلٌ!"] },
      { prompt: "Gaplashishni bas qil (erkak).", words: ["كُفَّ"], answers: ["كُفَّ عَنِ الْكَلَامِ."] },
      { prompt: "Tikilib turishni bas qil (ayol) va xavotir olma.", answers: ["كُفِّي عَنِ التَّحْدِيقِ وَلَا تَقْلَقِي."] }
    ]
  },
  {
    items: [
      { prompt: "Siz ikkovingiz ketishingiz mumkin.", words: ["يُمْكِنُكُمَا"], answers: ["يُمْكِنُكُمَا الذَّهَابُ."] },
      { prompt: "Sizlar (erkaklar) gaplashishingiz mumkin.", answers: ["يُمْكِنُكُمُ التَّكَلُّمُ."] },
      { prompt: "Kechirasiz (men erkakman).", words: ["آسِفٌ"], answers: ["أَنَا آسِفٌ."] },
      { prompt: "Kechirasiz (men ayolman).", answers: ["أَنَا آسِفَةٌ."] },
      { prompt: "Shu yetarli!", words: ["كَافٍ"], answers: ["هَذَا كَافٍ."] },
      { prompt: "Shu yetarli, biz sizlarga (erkaklar) javob berdik.", answers: ["هَذَا كَافٍ لَقَدْ أَجَبْنَاكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Do'st bo'lish nima degani?", answers: ["مَا مَعْنَى أَنْ تَكُونَ صَدِيقاً؟"] },
      { prompt: "Bola bo'lish nima degani?", words: ["مَا مَعْنَى"], answers: ["مَا مَعْنَى أَنْ تَكُونَ طِفْلاً؟"] },
      { prompt: "Uchrashish nima degani?", answers: ["مَا مَعْنَى أَنْ نَلْتَقِيَ؟"] },
      { prompt: "Siz ikkovingiz do'st bo'lish nima ekanini bilasizlarmi?", answers: ["هَلْ تَعْلَمَانِ مَا مَعْنَى أَنْ تَكُونَا صَدِيقَيْنِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) ishonchli.", words: ["ثِقَةٌ"], answers: ["هُوَ ثِقَةٌ."] },
      { prompt: "Uning ko'zlaridan ko'ryapmanki, u yaxshi.", answers: ["أَرَى مِنْ عَيْنَيْهِ أَنَّهُ جَيِّدٌ."] },
      { prompt: "Sening (ayol) ko'zlaringdan ko'ryapmanki, sen xafasan.", answers: ["أَرَى مِنْ عَيْنَيْكِ أَنَّكِ حَزِينَةٌ."] },
      { prompt: "Sen (erkak) ishonchli ekaningni bilaman.", words: ["ثِقَةٌ"], answers: ["أَعْلَمُ أَنَّكَ ثِقَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Men unga (erkak) aytaman.", answers: ["سَأُخْبِرُهُ."] },
      { prompt: "Men unga (ayol) aytmayman.", answers: ["لَنْ أُخْبِرَهَا."] },
      { prompt: "U (erkak) hech kimga aytmadi.", words: ["لَمْ يُخْبِرْ أَحَداً"], answers: ["لَمْ يُخْبِرْ أَحَداً."] },
      { prompt: "Sen (erkak) hech kimga aytmading.", answers: ["لَمْ تُخْبِرْ أَحَداً."] },
      { prompt: "Men hech kimga sir haqida aytmayman.", answers: ["لَنْ أُخْبِرَ أَحَداً بِالسِّرِّ."] },
      { prompt: "Ular (erkaklar) hech kimga aytmadilar, lekin men sizlarga (erkaklar) hammasini aytaman.", answers: ["لَمْ يُخْبِرُوا أَحَداً وَلَكِنِّي سَأُخْبِرُكُمْ بِكُلِّ شَيْءٍ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}