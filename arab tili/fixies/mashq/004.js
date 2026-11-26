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
  },
  {
    items: [
      { prompt: "Bu mavjudotlar kichkina.", words: ["الْمَخْلُوقَاتُ"], answers: ["هَذِهِ الْمَخْلُوقَاتُ صَغِيرَةٌ."] },
      { prompt: "Ular (erkaklar) qurilmalar ichida yashaydilar.", words: ["دَاخِلَ"], answers: ["يَعِيشُونَ دَاخِلَ الْأَجْهِزَةِ."] },
      { prompt: "Chumoli yer ichida yashaydi.", words: ["تَعِيشُ", "دَاخِلَ"], answers: ["تَعِيشُ النَّمْلَةُ دَاخِلَ الْأَرْضِ."] },
      { prompt: "Qurilmaga g'amxo'rlik kerak.", words: ["رِعَايَةٍ"], answers: ["الْجِهَازُ يَحْتَاجُ إِلَى رِعَايَةٍ."] },
      { prompt: "Biz qurilmani tozalaymiz.", words: ["تَنْظِيفِ"], answers: ["نَقُومُ بِتَنْظِيفِ الْجِهَازِ."] },
      { prompt: "Qurilmani moylash kerak.", words: ["تَزْيِيتٍ"], answers: ["الْجِهَازُ يَحْتَاجُ إِلَى تَزْيِيتٍ."] },
      { prompt: "Ular (erkaklar) qurilmalarni tuzatishga, tozalashga va moylashga g'amxo'rlik qiladilar.", words: ["إِصْلَاحِ"], answers: ["يَهْتَمُّونَ بِإِصْلَاحِ الْأَجْهِزَةِ وَتَنْظِيفِهَا وَتَزْيِيتِهَا."] },
      { prompt: "Ular (erkaklar) qurilmalar ichida yashaydilar va ularga g'amxo'rlik qiladilar: tuzatadilar, tozalaydilar va moylaydilar.", answers: ["يَعِيشُونَ دَاخِلَ الْأَجْهِزَةِ وَيَرْعَوْنَهَا يُصْلِحُونَهَا وَيُنَظِّفُونَهَا وَيُزَيِّتُونَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Ular (erkaklar) bizni tanimaydilar.", words: ["لَا يَعْرِفُونَنَا"], answers: ["لَا يَعْرِفُونَنَا."] },
      { prompt: "Biz ularni (erkaklar) tanimaymiz.", answers: ["لَا نَعْرِفُهُمْ."] },
      { prompt: "Odamlar fiksilarni tanimaydilar.", answers: ["الْبَشَرُ لَا يَعْرِفُونَ الْفِيكْسِيزَ."] },
      { prompt: "Ular (erkaklar) qurilma o'z-o'zidan buziladi deb o'ylaydilar.", words: ["يَظُنُّونَ أَنَّ"], answers: ["يَظُنُّونَ أَنَّ الْجِهَازَ يَتَعَطَّلُ مِنْ تِلْقَاءِ نَفْسِهِ."] },
      { prompt: "Agar qurilma buzilsa, odamlar uni tuzatadilar.", answers: ["إِذَا تَعَطَّلَ الْجِهَازُ يُصْلِحُهُ الْبَشَرُ."] },
      { prompt: "Ular (erkaklar) bu tasodifan bo'ldi deb o'ylaydilar.", words: ["مُصَادَفَةً"], answers: ["يَظُنُّونَ أَنَّ هَذَا حَدَثَ مُصَادَفَةً."] },
      { prompt: "Qurilma buzilganda, odamlar fiksilarni emas, tasodifni ayblaydilar.", answers: ["عِنْدَمَا يَتَعَطَّلُ الْجِهَازُ لَا يَلُومُ الْبَشَرُ الْفِيكْسِيزَ بَلْ يَلُومُونَ الْمُصَادَفَةَ."] },
      { prompt: "Odamlar bizni tanimaydilar, shuning uchun qurilma buzilsa, ular buni tasodif deb o'ylaydilar.", answers: ["لَا يَعْرِفُنَا الْبَشَرُ لِذَا إِذَا تَعَطَّلَ الْجِهَازُ يَظُنُّونَ أَنَّ هَذَا مُصَادَفَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sababsiz bo'lmaydi.", words: ["بِلَا سَبَبٍ"], answers: ["لَا يَحْدُثُ هَذَا بِلَا سَبَبٍ."] },
      { prompt: "Hech narsa sababsiz sodir bo'lmaydi.", words: ["لَا شَيْءَ يَحْدُثُ"], answers: ["لَا شَيْءَ يَحْدُثُ بِلَا سَبَبٍ."] },
      { prompt: "Qurilma sababsiz buzilmaydi.", answers: ["لَا يَتَعَطَّلُ الْجِهَازُ بِلَا سَبَبٍ."] },
      { prompt: "Biz bu yerdamiz, chunki sizlarga (ikkovingiz) yordam beramiz.", words: ["لِأَنَّنَا"], answers: ["نَحْنُ هُنَا لِأَنَّنَا نُسَاعِدُكُمَا."] },
      { prompt: "Sen (erkak) xafasan, chunki biz ketdik.", answers: ["أَنْتَ حَزِينٌ لِأَنَّنَا ذَهَبْنَا."] },
      { prompt: "Biz uni yashirdik, chunki hech narsa sababsiz sodir bo'lmasligini bilamiz.", answers: ["أَخْفَيْنَاهُ لِأَنَّنَا نَعْلَمُ أَنَّ لَا شَيْءَ يَحْدُثُ بِلَا سَبَبٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) bo'lmaganingda, men yo'qolgan bo'lardim.", words: ["لَوْلَا"], answers: ["لَوْلَاكَ لَضِعْتُ."] },
      { prompt: "Sen (ayol) bo'lmaganingda, men qo'rqqan bo'lardim.", words: ["لَوْلَا"], answers: ["لَوْلَاكِ لَخِفْتُ."] },
      { prompt: "Agar fiksilar bo'lmaganida, qurilma buzilgan bo'lardi.", words: ["لَوْلَا"], answers: ["لَوْلَا الْفِيكْسِيزُ لَتَعَطَّلَ الْجِهَازُ."] },
      { prompt: "Agar o'qituvchi (ayol) bo'lmaganida, men maqola yozmagan bo'lardim.", words: ["لَوْلَا"], answers: ["لَوْلَا الْمُعَلِّمَةُ لَمَا كَتَبْتُ الْمَقَالَةَ."] },
      { prompt: "Agar mix bo'lmaganida, men muammoga duch kelgan bo'lardim.", words: ["لَوْلَا"], answers: ["لَوْلَا الْمِسْمَارُ لَوَاجَهْتُ مُشْكِلَةً."] },
      { prompt: "Agar sen (erkak) yordam bermaganingda, biz muammoga duch kelardik.", answers: ["لَوْلَا مُسَاعَدَتُكَ لَوَاجَهْنَا مُشْكِلَةً."] },
      { prompt: "Agar sizlar (erkaklar) bo'lmaganingizda, u (erkak) bizga duch kelgan bo'lardi.", answers: ["لَوْلَاكُمْ لَوَاجَهَنَا."] },
      { prompt: "Agar ular (ikkovi) bo'lmaganida, men u (erkak) bilan uchrashmagan bo'lardim va muammoga duch kelmagan bo'lardim.", answers: ["لَوْلَاهُمَا لَمَا الْتَقَيْتُ بِهِ وَلَمَا وَاجَهْتُ مُشْكِلَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Mening ismim Tom.", answers: ["اسْمِي تُومْ."] },
      { prompt: "Uning (ayol) ismi Simka.", answers: ["اسْمُهَا سِيمْكَا."] },
      { prompt: "Sizlarning (ikkovingiz) ismingiz nima?", answers: ["مَا اسْمُكُمَا؟"] },
      { prompt: "Uning (erkak) ismi Nolik, mening ismim esa Tom.", answers: ["اسْمُهُ نُولِكُ وَاسْمِي تُومْ."] }
    ]
  },
  {
    items: [
      { prompt: "Men yana qaytaman.", words: ["ثَانِيَةً"], answers: ["سَأَعُودُ ثَانِيَةً."] },
      { prompt: "Siz ikkovingiz yana qaytasizlarmi?", answers: ["هَلْ سَتَعُودَانِ ثَانِيَةً؟"] },
      { prompt: "Siz ikkovingiz qaytmaysizlar.", words: ["لَنْ تَعُودَا"], answers: ["لَنْ تَعُودَا."] },
      { prompt: "O'shanda men sizlar (ikkovingiz) qaytmaysizlar deb o'yladim.", words: ["وَقْتَهَا"], answers: ["وَقْتَهَا ظَنَنْتُ أَنَّكُمَا لَنْ تَعُودَا."] },
      { prompt: "O'shanda biz ularning (erkaklar) qaytmasligini bilmasdik.", answers: ["وَقْتَهَا لَمْ نَكُنْ نَعْلَمُ أَنَّهُمْ لَنْ يَعُودُوا."] },
      { prompt: "Sen (ayol) yana qaytasan, lekin o'shanda u (erkak) qaytmaydi deb o'ylagan edim.", answers: ["سَتَعُودِينَ ثَانِيَةً وَلَكِنْ وَقْتَهَا ظَنَنْتُ أَنَّهُ لَنْ يَعُودَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men sal qolsa yiqilardim.", words: ["عَلَى وَشْكِ أَنْ"], answers: ["كُنْتُ عَلَى وَشْكِ أَنْ أَسْقُطَ."] },
      { prompt: "U (erkak) ketmoqchi.", words: ["عَلَى وَشْكِ أَنْ"], answers: ["هُوَ عَلَى وَشْكِ أَنْ يَذْهَبَ."] },
      { prompt: "Biz sal qolsa tugatardik.", answers: ["كُنَّا عَلَى وَشْكِ أَنْ نُنْهِيَ."] },
      { prompt: "Men birinchi bola bilan uchrashdim.", words: ["أَوَّلَ طِفْلٍ"], answers: ["الْتَقَيْتُ أَوَّلَ طِفْلٍ."] },
      { prompt: "U (ayol) sal qolsa dunyodagi birinchi bolaning do'sti bo'lardi.", answers: ["كَانَتْ عَلَى وَشْكِ أَنْ تُصْبِحَ صَدِيقَةَ أَوَّلِ طِفْلٍ فِي الْعَالَمِ."] },
      { prompt: "Ular (erkaklar) sal qolsa birinchi bola bilan do'st bo'lardilar, lekin qo'rqishdi.", words: ["أَوَّلَ طِفْلٍ"], answers: ["كَانُوا عَلَى وَشْكِ أَنْ يُصَادِقُوا أَوَّلَ طِفْلٍ وَلَكِنَّهُمْ خَافُوا."] }
    ]
  },
  {
    items: [
      { prompt: "Men buni rejalashtirgan edim.", answers: ["كُنْتُ قَدْ خَطَّطْتُ لِذَلِكَ."] },
      { prompt: "Biz bunga rejalashtirmagan edik.", words: ["لَمْ نَكُنْ نُخَطِّطُ"], answers: ["لَمْ نَكُنْ نُخَطِّطُ لِذَلِكَ."] },
      { prompt: "Haqiqatan ham men xafaman (erkak).", words: ["حَقّاً"], answers: ["أَنَا حَزِينٌ حَقّاً."] },
      { prompt: "Sen (erkak) buni rejalashtirgansan.", answers: ["لَقَدْ خَطَّطْتَ لِهَذَا."] },
      { prompt: "Haqiqatan ham biz bu qadar uzoq qolishni rejalashtirmagan edik.", answers: ["نَحْنُ حَقّاً لَمْ نَكُنْ نُخَطِّطُ لِلْبَقَاءِ طَوِيلاً."] }
    ]
  },
  {
    items: [
      { prompt: "Men yagona do'stman.", words: ["الْوَحِيدُ"], answers: ["أَنَا الصَّدِيقُ الْوَحِيدُ."] },
      { prompt: "Ular ikkovi yagona do'stlar.", words: ["الْوَحِيدَانِ"], answers: ["هُمَا الصَّدِيقَانِ الْوَحِيدَانِ."] },
      { prompt: "U (erkak) bir bola bilan do'st bo'ldi.", words: ["صَادَقَ"], answers: ["صَادَقَ فَتًى."] },
      { prompt: "Ular (ikkovi) bola bilan do'stlashadilar.", words: ["يُصَادِقَانِ"], answers: ["يُصَادِقَانِ الْفَتَى."] },
      { prompt: "Bu men gaplashgan bola.", words: ["الَّذِي"], answers: ["هَذَا هُوَ الْفَتَى الَّذِي تَحَدَّثْتُ إِلَيْهِ."] },
      { prompt: "Men ko'rgan ikki do'st xursand.", words: ["اللَّذَانِ"], answers: ["الصَّدِيقَانِ اللَّذَانِ رَأَيْتُهُمَا سَعِيدَانِ."] },
      { prompt: "Bu ikki fiksi, ular bola bilan do'st bo'lishgan.", words: ["اللَّذَانِ"], answers: ["هَذَانِ هُمَا الْفِيكْسِيزُ اللَّذَانِ صَادَقَا الْفَتَى."] },
      { prompt: "Men yagona do'stim bo'lgan bola bilan uchrashdim.", words: ["الَّذِي", "الْوَحِيدُ"], answers: ["الْتَقَيْتُ الْفَتَى الَّذِي هُوَ صَدِيقِي الْوَحِيدُ."] },
      { prompt: "Biz yagona ikki fiksi edik, ular bir bola bilan do'st bo'lgan.", answers: ["كُنَّا الْفِيكْسِيزَ الْوَحِيدَيْنِ اللَّذَيْنِ صَادَقَا فَتًى."] },
      { prompt: "Fiksilar do'st bo'lgan bola ularning yagona do'sti.", words: ["الَّذِي"], answers: ["الْفَتَى الَّذِي صَادَقَهُ الْفِيكْسِيزُ هُوَ صَدِيقُهُمُ الْوَحِيدُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men qo'limdan kelganini qilaman.", words: ["فِي وُسْعِ"], answers: ["أَفْعَلُ كُلَّ مَا فِي وُسْعِي."] },
      { prompt: "Ular (erkaklar) yashirinish uchun qo'llaridan kelganini qiladilar.", answers: ["يَفْعَلُونَ كُلَّ مَا فِي وُسْعِهِمْ لِيَخْتَبِئُوا."] },
      { prompt: "Men sizlardan (erkaklar) yashirindim.", answers: ["اخْتَبَأْتُ مِنْكُمْ."] },
      { prompt: "Fiksilar odamlardan yashirinadilar.", answers: ["يَخْتَبِئُ الْفِيكْسِيزُ مِنَ الْبَشَرِ."] },
      { prompt: "Biz maktab uchun maqola yozishga qo'limizdan kelganini qilamiz.", answers: ["نَفْعَلُ كُلَّ مَا فِي وُسْعِنَا لِنَكْتُبَ مَقَالَةً لِلْمَدْرَسَةِ."] },
      { prompt: "Ular (erkaklar) ta'qibchilardan yashirinish uchun qo'llaridan kelganini qilishdi.", answers: ["فَعَلُوا كُلَّ مَا فِي وُسْعِهِمْ لِيَخْتَبِئُوا مِنَ الْمُلَاحِقِينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Ular (erkaklar) qo'rqadilar.", answers: ["يَخَافُونَ."] },
      { prompt: "Ular (erkaklar) ta'qib qilinishdan qo'rqadilar.", words: ["الْمُلَاحَقَةِ"], answers: ["يَخَافُونَ مِنَ الْمُلَاحَقَةِ."] },
      { prompt: "Ular (erkaklar) ovlanishdan qo'rqadilar.", words: ["الصَّيْدِ"], answers: ["يَخَافُونَ مِنَ الصَّيْدِ."] },
      { prompt: "Ular (erkaklar) qafaslarda.", words: ["أَقْفَاصٍ"], answers: ["هُمْ فِي أَقْفَاصٍ."] },
      { prompt: "Agar ular (erkaklar) ushlansa, qafaslarga solinadilar.", answers: ["إِنْ أُمْسِكُوا يُوضَعُونَ فِي أَقْفَاصٍ."] },
      { prompt: "Agar odamlar ularning sirini bilib qolsa, ular (erkaklar) qo'rqadilar.", words: ["يَخَافُونَ إِنِ"], answers: ["يَخَافُونَ إِنِ اكْتَشَفَ الْبَشَرُ أَمْرَهُمْ."] },
      { prompt: "Ular (erkaklar) odamlar ularni ushlab, qafaslarga solishlaridan qo'rqadilar.", words: ["يَخَافُونَ أَنْ"], answers: ["يَخَافُونَ أَنْ يُمْسِكَهُمُ الْبَشَرُ وَيَضَعُوهُمْ فِي أَقْفَاصٍ."] },
      { prompt: "Ular (erkaklar) ta'qibdan, ovlanishdan va qafaslardan qo'rqadilar.", answers: ["يَخَافُونَ مِنَ الْمُلَاحَقَةِ وَالصَّيْدِ وَالْأَقْفَاصِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ular (erkaklar) ularni (erkaklar) olib ketishlari mumkin.", words: ["قَدْ"], answers: ["قَدْ يَأْخُذُونَهُمْ."] },
      { prompt: "Balki men ertaga kelarman.", words: ["قَدْ"], answers: ["قَدْ آتِي غَدًا."] },
      { prompt: "Bu laboratoriya.", words: ["مُخْتَبَرٌ"], answers: ["هَذَا مُخْتَبَرٌ."] },
      { prompt: "Bu mikroskop.", words: ["مِجْهَرٌ"], answers: ["هَذَا مِجْهَرٌ."] },
      { prompt: "Bu tajriba.", words: ["تَجْرِبَةٌ"], answers: ["هَذِهِ تَجْرِبَةٌ."] },
      { prompt: "U (erkak) mikroskop ostida tekshiradi.", answers: ["يَفْحَصُ تَحْتَ الْمِجْهَرِ."] },
      { prompt: "Ular (erkaklar) ularni laboratoriyaga olib ketishlari mumkin.", answers: ["قَدْ يَأْخُذُونَهُمْ إِلَى الْمُخْتَبَرِ."] },
      { prompt: "Mikroskop ostida ular (erkaklar) bizni ko'rishlari mumkin va biz qo'rqamiz.", answers: ["قَدْ يَرَوْنَنَا تَحْتَ الْمِجْهَرِ وَنَحْنُ نَخَافُ."] },
      { prompt: "Ular (erkaklar) bizni laboratoriyaga olib ketib, ustimizda tajriba o'tkazishlari mumkin.", words: ["قَدْ", "تَجْرِبَةً"], answers: ["قَدْ يَأْخُذُونَنَا إِلَى الْمُخْتَبَرِ وَيُجْرُونَ عَلَيْنَا تَجْرِبَةً."] },
      { prompt: "Agar ular (erkaklar) bizni tutib olishsa, laboratoriyada mikroskop ostida tajriba o'tkazishlari mumkin.", answers: ["إِنْ أَمْسَكُوا بِنَا قَدْ يُجْرُونَ تَجْرِبَةً فِي الْمُخْتَبَرِ تَحْتَ الْمِجْهَرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Tasavvur qil (erkak), men kelmayman.", words: ["افْتَرِضْ"], answers: ["افْتَرِضْ أَنِّي لَنْ آتِيَ."] },
      { prompt: "Tasavvur qil (ayol), u yo'qoldi.", answers: ["افْتَرِضِي أَنَّهُ ضَاعَ."] },
      { prompt: "Men ketishga qaror qildim.", answers: ["قَرَّرْتُ أَنْ أَذْهَبَ."] },
      { prompt: "U (erkak) qolishga qaror qildi.", words: ["قَرَّرَ"], answers: ["قَرَّرَ أَنْ يَبْقَى."] },
      { prompt: "Mening bunga qiziqishim yo'q.", words: ["اهْتِمَامَ"], answers: ["لَا اهْتِمَامَ لِي بِهَذَا."] },
      { prompt: "Bundan keyin men seni (erkak) kutmayman.", words: ["بَعْدَ الْآنَ"], answers: ["بَعْدَ الْآنَ لَنْ أَنْتَظِرَكَ."] },
      { prompt: "Bundan keyin sizlar (erkaklar) bunga e'tibor bermaysizlar.", answers: ["بَعْدَ الْآنَ لَنْ تَهْتَمُّوا بِهَذَا."] },
      { prompt: "Biz bundan keyin odamlarga e'tibor bermaslikka qaror qildik.", answers: ["قَرَّرْنَا أَنْ لَا نَهْتَمَّ بِالْبَشَرِ بَعْدَ الْآنَ."] },
      { prompt: "Tasavvur qil (erkak), ular bizni qafasga solishdi. Bundan keyin nima qilamiz?", answers: ["افْتَرِضْ أَنَّهُمْ وَضَعُونَا فِي قَفَصٍ مَاذَا سَنَفْعَلُ بَعْدَ الْآنَ؟"] },
      { prompt: "Tasavvur qil (ayol), men yashirinmaslikka qaror qildim, shunda bundan keyin ular menga e'tibor beradilar.", answers: ["افْتَرِضِي أَنَّنِي قَرَّرْتُ أَنْ لَا أَخْتَبِئَ فَسَيَهْتَمُّونَ بِي بَعْدَ الْآنَ."] }
    ]
  },
  {
    items: [
      { prompt: "Agar ular (erkaklar) bizni ko'rishsa, nima bo'ladi?", words: ["مَاذَا سَيَحْدُثُ إِذَا"], answers: ["مَاذَا سَيَحْدُثُ إِذَا رَأَوْنَا؟"] },
      { prompt: "Agar men ketsam, nima bo'ladi?", answers: ["مَاذَا سَيَحْدُثُ إِذَا ذَهَبْتُ؟"] },
      { prompt: "Qancha urinishsa ham, ular (erkaklar) bizni topa olmaydilar.", words: ["مَهْمَا"], answers: ["مَهْمَا حَاوَلُوا لَنْ يَجِدُونَا."] },
      { prompt: "Hatto odamlar ham bizni ko'rmaydilar.", words: ["حَتَّى"], answers: ["حَتَّى الْبَشَرُ لَا يَرَوْنَنَا."] },
      { prompt: "Qancha urinsang (erkak) ham, uni tuzata olmaysan.", words: ["مَهْمَا"], answers: ["مَهْمَا حَاوَلْتَ لَنْ تُصْلِحَهُ."] },
      { prompt: "Agar ular (erkaklar) bizni laboratoriyaga olib ketishsa, nima bo'ladi?", answers: ["مَاذَا سَيَحْدُثُ إِذَا أَخَذُونَا إِلَى الْمُخْتَبَرِ؟"] },
      { prompt: "Qancha yashirinsak ham, hatto bola ham bizni topadi.", words: ["مَهْمَا", "حَتَّى"], answers: ["مَهْمَا اخْتَبَأْنَا حَتَّى الْفَتَى يَجِدُنَا."] },
      { prompt: "Agar qancha urinsak ham, ular (erkaklar) bizni qafasga solishsa, nima bo'ladi?", answers: ["مَاذَا سَيَحْدُثُ إِذَا وَضَعُونَا فِي قَفَصٍ مَهْمَا حَاوَلْنَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu aqlli tanlov.", words: ["خِيَارٌ ذَكِيٌّ"], answers: ["هَذَا خِيَارٌ ذَكِيٌّ."] },
      { prompt: "Shuning uchun biz yashirinamiz.", words: ["لِهَذَا"], answers: ["لِهَذَا نَخْتَبِئُ."] },
      { prompt: "Sen (erkak) aqlli tanlov qildingmi?", answers: ["هَلِ اتَّخَذْتَ خِيَاراً ذَكِيّاً؟"] },
      { prompt: "Shuning uchun fiksilar aqlli tanlov qiladilar va yashirinadilar.", answers: ["لِهَذَا يَتَّخِذُ الْفِيكْسِيزُ خِيَاراً ذَكِيّاً وَيَخْتَبِئُونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Qachonki qurilma buzilsa, boshqa odam uni tuzatadi.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا يَتَعَطَّلُ الْجِهَازُ يُصْلِحُهُ شَخْصٌ آخَرُ."] },
      { prompt: "Qachonki cho'tka buzilsa, men uni tuzataman.", answers: ["عِنْدَمَا تَتَعَطَّلُ الْفُرْشَاةُ أُصْلِحُهَا."] },
      { prompt: "Boshqa odam uni tuzatadi.", answers: ["يُصْلِحُهُ شَخْصٌ آخَرُ."] },
      { prompt: "Qachonki ular (erkaklar) qurilmani buzishsa, boshqa odam ularga yordam beradi.", answers: ["عِنْدَمَا يُعَطِّلُونَ الْجِهَازَ يُسَاعِدُهُمْ شَخْصٌ آخَرُ."] },
      { prompt: "Qachonki qurilma buzilsa, odamlar boshqa odamni chaqiradilar va u uni tuzatadi.", answers: ["عِنْدَمَا يَتَعَطَّلُ الْجِهَازُ يُنَادِي الْبَشَرُ شَخْصاً آخَرَ فَيُصْلِحُهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mix.", answers: ["هَذَا مِسْمَارٌ."] },
      { prompt: "Mening samolyotim kichik.", answers: ["طَائِرَتِي صَغِيرَةٌ."] },
      { prompt: "Uning (erkak) ikki ko'zi ko'k.", answers: ["عَيْنَاهُ زَرْقَاوَانِ."] },
      { prompt: "Bu qurilma buzilgan.", answers: ["هَذَا الْجِهَازُ مُعَطَّلٌ."] },
      { prompt: "Bola qurilmaga qaradi.", answers: ["نَظَرَ الطِّفْلُ إِلَى الْجِهَازِ."] },
      { prompt: "Men qurilmani mix bilan tuzatdim.", answers: ["أَصْلَحْتُ الْجِهَازَ بِمِسْمَارٍ."] },
      { prompt: "Bola samolyotni ko'rdi va uning ko'zlari quvondi.", answers: ["رَأَى الطِّفْلُ الطَّائِرَةَ وَفَرِحَتْ عَيْنَاهُ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}