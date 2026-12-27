const mashq = [
  {
    items: [
      { prompt: "Bu mikroto'lqinli pech.", words: ["مُسَخِّن"], answers: ["هَذَا هُوَ الْمُسَخِّنُ."] },
      { prompt: "Salom, bolajonlar!", words: ["صِغَار"], answers: ["مَرْحَبًا يَا صِغَارُ!"] },
      { prompt: "Biz matematikani o'rganamiz.", words: ["تَعَلَّمَ", "رِيَاضِيَّات"], answers: ["نَتَعَلَّمُ الرِّيَاضِيَّاتِ."] },
      { prompt: "Bugungi darsda nima haqida o'rganamiz?", words: ["تَعَلَّمَ", "دَرْس"], answers: ["عَنْ مَاذَا سَنَتَعَلَّمُ فِي دَرْسِ الْيَوْمِ؟"] },
      { prompt: "Xo'sh, bolajonlar, ertangi darsda kompyuter haqida o'rganamiz.", words: ["صِغَار", "تَعَلَّمَ"], answers: ["حَسَنًا يَا صِغَارُ، سَنَتَعَلَّمُ فِي دَرْسِ الْغَدِ عَنِ الْحَاسُوبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ajoyib qurilma.", words: ["جِهَاز", "مُمَيَّز"], answers: ["هَذَا جِهَازٌ مُمَيَّزٌ."] },
      { prompt: "Odamlar undan foydalanishadi.", words: ["بَشَر", "اسْتَعْمَلَ"], answers: ["يَسْتَعْمِلُهُ الْبَشَرُ."] },
      { prompt: "Bu yerda har xil ovqatlar bor.", words: ["كُلُّ أَنْوَاعِ", "طَعَام"], answers: ["هُنَا كُلُّ أَنْوَاعِ الطَّعَامِ."] },
      { prompt: "Onam uni ovqat isitish uchun ishlatadi.", words: ["اسْتَعْمَلَ", "تَسْخِين"], answers: ["تَسْتَعْمِلُهُ أُمِّي لِتَسْخِينِ الطَّعَامِ."] },
      { prompt: "Men suv isitish uchun nimadan foydalanay?", words: ["اسْتَعْمَلَ", "تَسْخِين"], answers: ["مَاذَا أَسْتَعْمِلُ لِتَسْخِينِ الْمَاءِ؟"] },
      { prompt: "Do'konda har xil ajoyib qurilmalar bor.", words: ["كُلُّ أَنْوَاعِ", "مُمَيَّز"], answers: ["فِي الْمَحَلِّ كُلُّ أَنْوَاعِ الْأَجْهِزَةِ الْمُمَيَّزَةِ."] },
      { prompt: "Telefon odamlar gaplashish uchun foydalanadigan qurilmadir.", words: ["جِهَاز", "اسْتَعْمَلَ"], answers: ["الْهَاتِفُ جِهَازٌ يَسْتَعْمِلُهُ الْبَشَرُ لِلتَّكَلُّمِ."] },
      { prompt: "Bu o'quvchilar har xil matnlarni yozish uchun foydalanadigan ajoyib dastur.", words: ["مُمَيَّز", "كُلُّ أَنْوَاعِ"], answers: ["إِنَّهُ بَرْنَامَجٌ مُمَيَّزٌ يَسْتَعْمِلُهُ الطُّلَّابُ لِكِتَابَةِ كُلِّ أَنْوَاعِ النُّصُوصِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ehtimol bormi?", words: ["احْتِمَال"], answers: ["هَلْ هُنَاكَ احْتِمَالٌ؟"] },
      { prompt: "Ovqat isitilmoqda.", words: ["يَتِمُّ", "تَسْخِين"], answers: ["يَتِمُّ تَسْخِينُ الطَّعَامِ."] },
      { prompt: "Yomg'ir yog'ish ehtimoli bormi?", words: ["احْتِمَال", "نَزَلَ"], answers: ["هَلْ هُنَاكَ احْتِمَالٌ أَنْ يَنْزِلَ الْمَطَرُ؟"] },
      { prompt: "Telefonni shu yerda ta'mirlashsa bo'ladi.", words: ["يَتِمُّ", "إِصْلَاح"], answers: ["يُمْكِنُ أَنْ يَتِمَّ إِصْلَاحُ الْهَاتِفِ هُنَا."] },
      { prompt: "Darsni bekor qilishlari ehtimoli bormi?", words: ["احْتِمَال", "إِلْغَاء"], answers: ["هَلْ هُنَاكَ احْتِمَالٌ أَنْ يَتِمَّ إِلْغَاءُ الدَّرْسِ؟"] },
      { prompt: "Bizni ham shu yerda tekshirishlari mumkinmi?", words: ["احْتِمَال", "يَتِمُّ"], answers: ["هَلْ هُنَاكَ احْتِمَالٌ أَنْ يَتِمَّ فَحْصُنَا هُنَا أَيْضًا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Diqqat bilan tingla (erkak).", words: ["أَنْصَتَ"], answers: ["أَنْصِتْ جَيِّدًا."] },
      { prompt: "Men tinglayapman.", words: ["أَنْصَتَ"], answers: ["أَنَا أُنْصِتُ."] },
      { prompt: "Diqqat bilan tinglanglar (erkaklar).", words: ["أَنْصَتَ"], answers: ["أَنْصِتُوا جَيِّدًا."] },
      { prompt: "Agar o'qisang, bilib olasan (erkak).", words: ["إِنْ", "تَعَلَّمَ"], answers: ["إِنْ قَرَأْتَ تَعَلَّمْتَ."] },
      { prompt: "Nega o'qituvchiga quloq solmayapsan (ayol)?", words: ["أَنْصَتَ", "مُعَلِّم"], answers: ["لِمَاذَا لَا تُنْصِتِينَ إِلَى الْمُعَلِّمِ؟"] },
      { prompt: "Agar tinglasang, tushunasan (erkak).", words: ["إِنْ", "أَنْصَتَ"], answers: ["إِنْ أَنْصَتَّ فَسَتَفْهَمُ."] },
      { prompt: "U (erkak) onasiga quloq solmadi.", words: ["أَنْصَتَ", "أُمّ"], answers: ["لَمْ يُنْصِتْ إِلَى أُمِّهِ."] },
      { prompt: "Tinglayapman, rostdan ham sizga quloq solyapman (erkakka).", words: ["أَنْصَتَ"], answers: ["أَنَا أُنْصِتُ، أَنَا أُنْصِتُ إِلَيْكَ."] },
      { prompt: "Agar menga yordam bersangiz, ishni tez tugatamiz (erkaklar).", words: ["إِنْ", "أَنْهَى"], answers: ["إِنْ سَاعَدْتُمُونِي فَسَنُنْهِي الْعَمَلَ بِسُرْعَةٍ."] },
      { prompt: "Agar diqqat bilan tinglasangiz, mikroto'lqinli pech haqida ham bilib olasiz (erkaklar).", words: ["أَنْصَتَ", "تَعَلَّمَ"], answers: ["إِنْ أَنْصَتُّمْ جَيِّدًا فَسَتَتَعَلَّمُونَ عَنِ الْمُسَخِّنِ أَيْضًا."] }
    ]
  },
  {
    items: [
      { prompt: "Tushunmadingmi (erkak)?", words: ["أَلَمْ", "فَهِمَ"], answers: ["أَلَمْ تَفْهَمْ؟"] },
      { prompt: "Ovqatlanmadingmi (ayol)?", words: ["أَكَلَ"], answers: ["أَلَمْ تَأْكُلِي؟"] },
      { prompt: "U (erkak) hali kelmadimi?", words: ["أَتَى"], answers: ["أَلَمْ يَأْتِ بَعْدُ؟"] },
      { prompt: "Darsni tushunmadinglarmi (erkaklar)?", words: ["فَهِمَ", "دَرْس"], answers: ["أَلَمْ تَفْهَمُوا الدَّرْسَ؟"] },
      { prompt: "Onang senga aytmadimi (erkak)?", words: ["أَخْبَرَ"], answers: ["أَلَمْ تُخْبِرْكَ أُمُّكَ؟"] },
      { prompt: "Hali ham tushunmadingmi (ayol)? Yaxshilab quloq sol.", words: ["فَهِمَ", "أَنْصَتَ"], answers: ["أَلَمْ تَفْهَمِي بَعْدُ؟ أَنْصِتِي جَيِّدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Sen ham akang kabisan (erkak).", words: ["مِثْلَ"], answers: ["أَنْتَ مِثْلُ أَخِيكَ."] },
      { prompt: "Bolalar, masalan, futbolni yaxshi ko'rishadi.", words: ["مَثَلًا"], answers: ["يُحِبُّ الْأَطْفَالُ كُرَةَ الْقَدَمِ مَثَلًا."] },
      { prompt: "Mevalarni, masalan, olma kabi mevalarni ye (erkak).", words: ["مَثَلًا"], answers: ["كُلِ الْفَوَاكِهَ كَالتُّفَّاحِ مَثَلًا."] },
      { prompt: "Fiksik bolalari ham maktabga borishadi.", words: ["مَدْرَسَة"], answers: ["يَذْهَبُ أَطْفَالُ الْفِيكْسِزِ إِلَى الْمَدْرَسَةِ أَيْضًا."] },
      { prompt: "Fiksiklar ham odamlar kabi ishlashadi.", words: ["مِثْلَ", "بَشَر"], answers: ["يَعْمَلُ الْفِيكْسِزُ مِثْلَ الْبَشَرِ."] }
    ]
  },
  {
    items: [
      { prompt: "O'qituvchi bizga dars o'rgatadi.", words: ["عَلَّمَ", "دَرْس"], answers: ["يُعَلِّمُنَا الْمُعَلِّمُ الدُّرُوسَ."] },
      { prompt: "Menga arab tilini o'rgating (erkak).", words: ["عَلَّمَ"], answers: ["عَلِّمْنِي اللُّغَةَ الْعَرَبِيَّةَ."] },
      { prompt: "Onam menga tikishni o'rgatdi.", words: ["عَلَّمَ", "خِيَاطَة"], answers: ["عَلَّمَتْنِي أُمِّي الْخِيَاطَةَ."] },
      { prompt: "Ota-onalar bolalariga ko'p narsa o'rgatishadi.", words: ["آبَاء", "عَلَّمَ"], answers: ["يُعَلِّمُ الْآبَاءُ أَطْفَالَهُمْ أَشْيَاءَ كَثِيرَةً."] },
      { prompt: "Ota-onalari ularga darslarni o'rgatishadi.", words: ["آبَاء", "دَرْس"], answers: ["يُعَلِّمُهُمْ آبَاؤُهُمُ الدُّرُوسَ."] },
      { prompt: "Fiksik ota-onalari nimani o'rgatishadi?", words: ["أَهَالِي", "عَلَّمَ"], answers: ["مَاذَا يُعَلِّمُ أَهَالِي الْفِيكْسِزِ؟"] },
      { prompt: "Ularga qurilmalarni ta'mirlashni kim o'rgatdi?", words: ["عَلَّمَ", "إِصْلَاح"], answers: ["مَنْ عَلَّمَهُمْ إِصْلَاحَ الْأَجْهِزَةِ؟"] },
      { prompt: "Lekin ota-onalari ularga yana ko'p darslarni ham o'rgatishadi.", words: ["آبَاء", "كَثِير"], answers: ["لَكِنْ آبَاؤُهُمْ يُعَلِّمُونَهُمْ كَثِيرًا مِنَ الدُّرُوسِ أَيْضًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bizda turli kitoblar bor.", words: ["مُخْتَلِف"], answers: ["عِنْدَنَا كُتُبٌ مُخْتَلِفَةٌ."] },
      { prompt: "Quti ichida nima bor?", words: ["دَاخِلَ", "عُلْبَة"], answers: ["مَاذَا يُوجَدُ دَاخِلَ الْعُلْبَةِ؟"] },
      { prompt: "O'qituvchi bizni sayohatga olib bordi.", words: ["أَخَذَ", "جَوْلَة"], answers: ["أَخَذَنَا الْمُعَلِّمُ فِي جَوْلَةٍ."] },
      { prompt: "Otam bizni shahar bo'ylab sayrga olib boradi.", words: ["أَخَذَ", "جَوْلَة"], answers: ["يَأْخُذُنَا أَبِي فِي جَوْلَةٍ دَاخِلَ الْمَدِينَةِ."] },
      { prompt: "Onalar qizlarini turli do'konlarga olib borishadi.", words: ["أَخَذَ", "مُخْتَلِف"], answers: ["تَأْخُذُ الْأُمَّهَاتُ بَنَاتِهِنَّ إِلَى مَحَلَّاتٍ مُخْتَلِفَةٍ."] },
      { prompt: "Fiksik ota-onalari bolalarini turli mashinalar ichiga sayohatga olib borishadi.", words: ["أَهَالِي", "جَوْلَة"], answers: ["يَأْخُذُ أَهَالِي الْفِيكْسِزِ أَطْفَالَهُمْ فِي جَوَلَاتٍ دَاخِلَ الْآلَاتِ الْمُخْتَلِفَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men yaxshi holatdaman.", words: ["حَال", "جَيِّدَة"], answers: ["أَنَا فِي حَالٍ جَيِّدَةٍ."] },
      { prompt: "Sen buni qila olasan (erkak).", words: ["يُمْكِنُ"], answers: ["يُمْكِنُ لَكَ فِعْلُ هَذَا."] },
      { prompt: "Kitobni yaxshi holatda saqla (erkak).", words: ["أَبْقَى", "حَال"], answers: ["أَبْقِ الْكِتَابَ فِي حَالٍ جَيِّدَةٍ."] },
      { prompt: "Bolalar yordam bera olishadi.", words: ["يُمْكِنُ", "مُسَاعَدَة"], answers: ["يُمْكِنُ لِلْأَطْفَالِ الْمُسَاعَدَةُ."] },
      { prompt: "Xonani toza holda saqlash kerak.", words: ["إِبْقَاء", "غُرْفَة"], answers: ["يَجِبُ إِبْقَاءُ الْغُرْفَةِ نَظِيفَةً."] },
      { prompt: "Odamlar mashinani qanday yaxshi holatda saqlashi mumkin?", words: ["يُمْكِنُ", "إِبْقَاء"], answers: ["كَيْفَ يُمْكِنُ لِلْبَشَرِ إِبْقَاءُ السَّيَّارَةِ فِي حَالٍ جَيِّدَةٍ؟"] },
      { prompt: "Biz ularga tishlarni sog'lom saqlashni o'rgatamiz.", words: ["عَلَّمَ", "إِبْقَاء"], answers: ["نُعَلِّمُهُمْ إِبْقَاءَ الْأَسْنَانِ فِي حَالٍ جَيِّدَةٍ."] },
      { prompt: "Va ularga o'quvchilar sinfni qanday qilib yaxshi holatda saqlashi mumkinligini o'rgatishadi.", words: ["يُمْكِنُ", "إِبْقَاء"], answers: ["وَيُعَلِّمُونَهُمْ كَيْفَ يُمْكِنُ لِلطُّلَّابِ إِبْقَاءُ الْفَصْلِ فِي حَالٍ جَيِّدَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Televizor yangi.", words: ["تِلْفَاز"], answers: ["التِّلْفَازُ جَدِيدٌ."] },
      { prompt: "Menga daftaringni ko'rsat (erkak).", words: ["عَرَضَ"], answers: ["اعْرِضْ عَلَيَّ دَفْتَرَكَ."] },
      { prompt: "O'yin pristavkasi buzildi.", words: ["مُشَغِّل", "أَلْعَاب"], answers: ["تَعَطَّلَ مُشَغِّلُ الْأَلْعَابِ."] },
      { prompt: "Bu qurilma qanday ishlaydi, uning ishlash usuli qanaqa?", words: ["طَرِيقَةُ عَمَلِ", "جِهَاز"], answers: ["مَا طَرِيقَةُ عَمَلِ هَذَا الْجِهَازِ؟"] },
      { prompt: "U (erkak) bizga rasmlarini ko'rsatdi.", words: ["عَرَضَ", "صُورَة"], answers: ["عَرَضَ عَلَيْنَا صُوَرَهُ."] },
      { prompt: "Otam menga televizorning ishlash usulini ko'rsatdi.", words: ["عَرَضَ", "طَرِيقَةُ عَمَلِ"], answers: ["عَرَضَ عَلَيَّ أَبِي طَرِيقَةَ عَمَلِ التِّلْفَازِ."] },
      { prompt: "Ularga kompyuter yoki o'yin pristavkalari qanday ishlashini ko'rsatamiz.", words: ["عَرَضَ", "مُشَغِّلَات"], answers: ["نَعْرِضُ عَلَيْهِمْ طَرِيقَةَ عَمَلِ الْحَاسُوبِ أَوْ مُشَغِّلَاتِ الْأَلْعَابِ."] }
    ]
  },
  {
    items: [
      { prompt: "Oshxonada plita bor.", words: ["مَوْقِد", "مَطْبَخ"], answers: ["فِي الْمَطْبَخِ مَوْقِدٌ."] },
      { prompt: "Qalamlardan istalganini ol (erkak).", words: ["أَيّ", "قَلَم"], answers: ["خُذْ أَيًّا مِنَ الْأَقْلَامِ."] },
      { prompt: "Uyda ko'plab qurilmalar bor.", words: ["مُتَعَدِّد", "أَجْهِزَة"], answers: ["فِي الْمَنْزِلِ أَجْهِزَةٌ مُتَعَدِّدَةٌ."] },
      { prompt: "Kitoblardan birortasini o'qidingmi (ayol)?", words: ["أَيّ"], answers: ["هَلْ قَرَأْتِ أَيًّا مِنَ الْكُتُبِ؟"] },
      { prompt: "Oshxonadagi turli asboblardan birortasiga, masalan, plitaga tegma (erkak).", words: ["أَيّ", "مُتَعَدِّد"], answers: ["لَا تَلْمَسْ أَيًّا مِنَ الْأَدَوَاتِ الْمُتَعَدِّدَةِ فِي الْمَطْبَخِ كَالْمَوْقِدِ مَثَلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Yangi oy paydo bo'ldi.", words: ["ظَهَرَ", "هِلَال"], answers: ["ظَهَرَ الْهِلَالُ."] },
      { prompt: "U (erkak) bizni vaqti-vaqti bilan ziyorat qiladi.", words: ["بَيْنَ الْفِينَةِ وَالْأُخْرَى"], answers: ["يَزُورُنَا بَيْنَ الْفِينَةِ وَالْأُخْرَى."] },
      { prompt: "Ekranda xato paydo bo'ldi.", words: ["ظَهَرَ", "خَطَأ"], answers: ["ظَهَرَ خَطَأٌ عَلَى الشَّاشَةِ."] },
      { prompt: "Vaqti-vaqti bilan telefonda yangi dastur paydo bo'ladi.", words: ["بَيْنَ الْفِينَةِ وَالْأُخْرَى", "ظَهَرَ"], answers: ["بَيْنَ الْفِينَةِ وَالْأُخْرَى يَظْهَرُ بَرْنَامَجٌ جَدِيدٌ فِي الْهَاتِفِ."] },
      { prompt: "Vaqti-vaqti bilan bu muammo yana paydo bo'ladimi?", words: ["ظَهَرَ", "مُشْكِلَة"], answers: ["هَلْ تَظْهَرُ هَذِهِ الْمُشْكِلَةُ بَيْنَ الْفِينَةِ وَالْأُخْرَى؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men bilmadim.", words: ["عَرَفَ"], answers: ["لَمْ أَعْرِفْ."] },
      { prompt: "Men uni (erkak) ilgari ko'rmaganman.", words: ["رَأَى", "مِنْ قَبْلُ"], answers: ["لَمْ أَرَهُ مِنْ قَبْلُ."] },
      { prompt: "U (ayol) ishonmadi.", words: ["صَدَّقَ"], answers: ["لَمْ تُصَدِّقْ."] },
      { prompt: "Sen buni ilgari eshitmaganmisan (erkak)?", words: ["سَمِعَ", "مِنْ قَبْلُ"], answers: ["أَلَمْ تَسْمَعْ هَذَا مِنْ قَبْلُ؟"] },
      { prompt: "Biz bunday qurilmani hech ko'rmaganmiz.", words: ["رَأَى", "مِثْل"], answers: ["لَمْ نَرَ مِثْلَ هَذَا الْجِهَازِ."] },
      { prompt: "Ular (erkaklar) mikroto'lqinli pechni ilgari ishlatishmagan.", words: ["اسْتَعْمَلَ", "مِنْ قَبْلُ"], answers: ["لَمْ يَسْتَعْمِلُوا الْمُسَخِّنَ مِنْ قَبْلُ."] },
      { prompt: "Kechirasiz, men buni bilmasdim.", words: ["عَرَفَ"], answers: ["آسِفٌ، لَمْ أَكُنْ أَعْرِفُ هَذَا."] },
      { prompt: "Sen ichkarida nima bo'lganiga ishonmading (erkak).", words: ["صَدَّقَ", "حَدَثَ"], answers: ["لَمْ تُصَدِّقْ مَا حَدَثَ فِي الدَّاخِلِ."] },
      { prompt: "Men bunday chiroyli narsani ilgari hech ko'rmaganman.", words: ["رَأَى", "جَمِيل"], answers: ["لَمْ أَرَ شَيْئًا جَمِيلًا مِثْلَ هَذَا مِنْ قَبْلُ."] },
      { prompt: "Bu otam ilgari hech qachon ta'mirlamagan narsa.", words: ["إِصْلَاح", "مِنْ قَبْلُ"], answers: ["هَذَا شَيْءٌ لَمْ يُصْلِحْ أَبِي مِثْلَهُ مِنْ قَبْلُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'qish uchun keldim.", words: ["دَرَسَ"], answers: ["أَتَيْتُ لِأَدْرُسَ."] },
      { prompt: "U (erkak) o'ynash uchun chiqdi.", words: ["لِكَيْ", "لَعِبَ"], answers: ["خَرَجَ لِكَيْ يَلْعَبَ."] },
      { prompt: "Men uy vazifamni bajarishga boraman.", words: ["أَنْجَزَ", "وَاجِبَات"], answers: ["سَأَذْهَبُ لِأُنْجِزَ وَاجِبَاتِي."] },
      { prompt: "Ular (erkaklar) tushunish uchun so'rashadi.", words: ["لِكَيْ", "فَهِمَ"], answers: ["يَسْأَلُونَ لِكَيْ يَفْهَمُوا."] },
      { prompt: "Biz fiksiklar bilan tanishish uchun keldik.", words: ["تَعَرَّفَ", "فِيكْسِز"], answers: ["أَتَيْنَا لِنَتَعَرَّفَ عَلَى الْفِيكْسِزِ."] },
      { prompt: "Qurilma qanday ishlashini o'rganish uchun uni ochdik.", words: ["لِكَيْ", "طَرِيقَةُ عَمَلِ"], answers: ["فَتَحْنَا الْجِهَازَ لِكَيْ نَتَعَلَّمَ طَرِيقَةَ عَمَلِهِ."] },
      { prompt: "Kechikmaslik uchun tez yur (ayol).", words: ["لِكَيْ", "تَأَخَّرَ"], answers: ["أَسْرِعِي لِكَيْ لَا تَتَأَخَّرِي."] },
      { prompt: "Kompyuterga oid hamma narsani o'rganishga kutubxonaga boraman.", words: ["تَعَلَّقَ"], answers: ["سَأَذْهَبُ إِلَى الْمَكْتَبَةِ لِأَدْرُسَ كُلَّ مَا يَتَعَلَّقُ بِالْحَاسُوبِ."] },
      { prompt: "Buni tushunishingiz uchun sizlarga ko'rsataman (erkaklar).", words: ["لِكَيْ", "عَرَضَ"], answers: ["سَأَعْرِضُ عَلَيْكُمْ هَذَا لِكَيْ تَفْهَمُوهُ."] },
      { prompt: "Va bu yangi dasturning ishlash usulini o'rganish uchun nima qilamiz?", words: ["لِكَيْ", "طَرِيقَةُ عَمَلِ"], answers: ["وَمَاذَا نَفْعَلُ لِكَيْ نَتَعَلَّمَ طَرِيقَةَ عَمَلِ هَذَا الْبَرْنَامَجِ الْجَدِيدِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Ular yig'ilishdi.", words: ["اجْتَمَعَ"], answers: ["اجْتَمَعُوا."] },
      { prompt: "Men bukletni o'qidim.", words: ["قَرَأَ", "كُتَيِّب"], answers: ["قَرَأْتُ الْكُتَيِّبَ."] },
      { prompt: "Foydalanish yo'riqnomasini o'qi (erkak).", words: ["قَرَأَ", "تَعْلِيمَات"], answers: ["اقْرَأْ تَعْلِيمَاتِ الِاسْتِعْمَالِ."] },
      { prompt: "Bu kitobni kim chop etdi?", words: ["طَبَعَ"], answers: ["مَنْ طَبَعَ هَذَا الْكِتَابَ؟"] },
      { prompt: "Oila kechki ovqatda bir joyga yig'iladi.", words: ["اجْتَمَعَ", "مَعًا"], answers: ["تَجْتَمِعُ الْأُسْرَةُ مَعًا عَلَى الْعَشَاءِ."] },
      { prompt: "Yo'riqnoma kichik bukletga chop etilgan.", words: ["تَعْلِيمَات", "طَبَعَ"], answers: ["طُبِعَتِ التَّعْلِيمَاتُ فِي كُتَيِّبٍ صَغِيرٍ."] },
      { prompt: "Qizlar yig'ilib, birga hikoya o'qishadi.", words: ["اجْتَمَعَ", "قَرَأَ"], answers: ["تَجْتَمِعُ الْفَتَيَاتُ وَيَقْرَأْنَ الْقِصَّةَ مَعًا."] },
      { prompt: "Biz yig'ilamiz va o'qituvchi chop etadigan qoidalar ro'yxatini o'qiymiz.", words: ["طَبَعَ", "اجْتَمَعَ"], answers: ["نَجْتَمِعُ مَعًا وَنَقْرَأُ قَائِمَةَ الْقَوَاعِدِ الَّتِي يَطْبَعُهَا الْمُعَلِّمُ فِي وَرَقَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Menda telefon yo'q.", words: ["مَلَكَ", "هَاتِف"], answers: ["لَا أَمْلِكُ هَاتِفًا."] },
      { prompt: "Yetarli vaqtimiz bor.", words: ["مَلَكَ", "كَافِي"], answers: ["نَمْلِكُ الْوَقْتَ الْكَافِيَ."] },
      { prompt: "Kasal bo'lsa ham, u (erkak) keldi.", words: ["رَغْمَ أَنَّ"], answers: ["رَغْمَ أَنَّهُ مَرِيضٌ إِلَّا أَنَّهُ أَتَى."] },
      { prompt: "Sizda yetarli pul bormi (erkaklar)?", words: ["مَلَكَ", "كَافِي"], answers: ["هَلْ تَمْلِكُونَ الْمَالَ الْكَافِيَ؟"] },
      { prompt: "Kichkina bo'lsa ham, u juda foydali.", words: ["رَغْمَ أَنَّ", "مُفِيد"], answers: ["رَغْمَ أَنَّهُ صَغِيرٌ إِلَّا أَنَّهُ مُفِيدٌ جِدًّا."] },
      { prompt: "Unda (ayol) o'qishga yetarli vaqt yo'q.", words: ["مَلَكَ", "قِرَاءَة"], answers: ["لَا تَمْلِكُ الْوَقْتَ الْكَافِيَ لِلْقِرَاءَةِ."] },
      { prompt: "Charchagan bo'lsam ham, darsimni qildim.", words: ["رَغْمَ أَنَّ", "دَرْس"], answers: ["رَغْمَ أَنِّي مُتْعَبٌ إِلَّا أَنِّي كَتَبْتُ دَرْسِي."] },
      { prompt: "Garchi yo'riqnomani o'qimagan bo'lsalar ham, ular (erkaklar) qurilmadan to'g'ri foydalanishadi.", words: ["رَغْمَ أَنَّ", "صَحِيحَة"], answers: ["رَغْمَ أَنَّهُمْ لَمْ يَقْرَؤُوا التَّعْلِيمَاتِ إِلَّا أَنَّهُمْ يَسْتَعْمِلُونَ الْجِهَازَ بِطَرِيقَةٍ صَحِيحَةٍ."] },
      { prompt: "Garchi uni yozishga yetarli vaqtlari bo'lmasa ham.", words: ["مَلَكَ", "كِتَابَة"], answers: ["رَغْمَ أَنَّهُمْ لَا يَمْلِكُونَ الْوَقْتَ الْكَافِيَ لِكِتَابَتِهَا."] },
      { prompt: "Shunga qaramay, biz bu dasturlardan to'g'ri foydalanishni o'rganamiz.", words: ["إِلَّا أَنَّ", "اسْتِعْمَال"], answers: ["إِلَّا أَنَّنَا نَتَعَلَّمُ اسْتِعْمَالَ هَذِهِ الْبَرَامِجِ بِطَرِيقَةٍ صَحِيحَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Ketish vaqti keldi.", words: ["حَانَ الْوَقْتُ", "ذَهَاب"], answers: ["حَانَ الْوَقْتُ لِلذَّهَابِ."] },
      { prompt: "Manba qayerda?", words: ["مَصْدَر"], answers: ["أَيْنَ الْمَصْدَرُ؟"] },
      { prompt: "Uxlash vaqti keldi.", words: ["حَانَ الْوَقْتُ", "نَامَ"], answers: ["حَانَ الْوَقْتُ لِنَنَامَ."] },
      { prompt: "Quyosh issiqlik manbaidir.", words: ["مَصْدَر", "حَرَارَة"], answers: ["الشَّمْسُ مَصْدَرُ الْحَرَارَةِ."] },
      { prompt: "Kel, yangi o'quvchi bilan tanishaylik.", words: ["تَعَرَّفَ", "طَالِب"], answers: ["لِنَتَعَرَّفْ عَلَى الطَّالِبِ الْجَدِيدِ."] },
      { prompt: "Mikroto'lqinlar qisqa to'lqinlardir.", words: ["مَوْجَات", "قَصِيرَة"], answers: ["هَذِهِ هِيَ الْمَوْجَاتُ الْقَصِيرَةُ."] },
      { prompt: "Ilmiy atama, ya'ni yangi so'z bilan tanishish vaqti keldi.", words: ["حَانَ الْوَقْتُ", "أَيْ"], answers: ["حَانَ الْوَقْتُ لِنَتَعَرَّفَ عَلَى الْمُصْطَلَحِ الْعِلْمِيِّ أَيِ الْكَلِمَةِ الْجَدِيدَةِ."] },
      { prompt: "Endi quyosh batareyasi, ya'ni elektr manbai bilan tanishish vaqti keldi.", words: ["حَانَ الْوَقْتُ", "مَصْدَر"], answers: ["وَالْآنَ حَانَ الْوَقْتُ لِنَتَعَرَّفَ عَلَى اللَّوْحِ الشَّمْسِيِّ أَيْ مَصْدَرِ الْكَهْرَبَاءِ."] }
    ]
  },
  {
    items: [
      { prompt: "Qog'oz suvni shimib oladi.", words: ["امْتَصَّ", "وَرَقَة"], answers: ["تَمْتَصُّ الْوَرَقَةُ الْمَاءَ."] },
      { prompt: "Qora rang issiqlikni yutadi.", words: ["امْتَصَّ", "حَرَارَة"], answers: ["يَمْتَصُّ اللَّوْنُ الْأَسْوَدُ الْحَرَارَةَ."] },
      { prompt: "Non sutni shimib oldi.", words: ["امْتَصَّ", "خُبْز"], answers: ["امْتَصَّ الْخُبْزُ الْحَلِيبَ."] },
      { prompt: "Demak, suv mikroto'lqinlarni yutadi va qiziydi.", words: ["امْتَصَّ", "مَوْجَات"], answers: ["إِذَنْ يَمْتَصُّ الْمَاءُ الْمَوْجَاتِ الْقَصِيرَةَ وَيَسْخُنُ."] }
    ]
  },
  {
    items: [
      { prompt: "O'ng tomoningga qara (erkak).", words: ["نَظَرَ", "يَمِين"], answers: ["انْظُرْ إِلَى يَمِينِكَ."] },
      { prompt: "Chap tomoningga ehtiyot bo'lib qara (ayol).", words: ["بِحَذَرٍ", "يَسَار"], answers: ["انْظُرِي بِحَذَرٍ إِلَى يَسَارِكِ."] },
      { prompt: "Zinadan ehtiyot bo'lib tushinglar (erkaklar).", words: ["نَزَلَ", "بِحَذَرٍ"], answers: ["انْزِلُوا مِنَ السُّلَّمِ بِحَذَرٍ."] },
      { prompt: "U (erkak) likopchani ehtiyotlik bilan chap tomoniga qo'ydi.", words: ["وَضَعَ", "بِحَذَرٍ"], answers: ["وَضَعَ الصَّحْنَ بِحَذَرٍ عَلَى يَسَارِهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ozodlik!", words: ["حُرِّيَّة"], answers: ["الْحُرِّيَّةُ!"] },
      { prompt: "Televizor ko'rishni xohlaysanmi (erkak)?", words: ["أَرَادَ", "مُتَابَعَة"], answers: ["أَتُرِيدُ مُتَابَعَةَ التِّلْفَازِ؟"] },
      { prompt: "Choy ichishni xohlaysanmi (ayol)?", words: ["أَرَادَ", "شُرْب"], answers: ["أَتُرِيدِينَ شُرْبَ الشَّايِ؟"] },
      { prompt: "Darsni davom ettirib kuzatishni xohlaysizlarmi (erkaklar)?", words: ["أَرَادَ", "مُتَابَعَة"], answers: ["أَتُرِيدُونَ مُتَابَعَةَ الدَّرْسِ؟"] },
      { prompt: "Har bir inson erkinlikni istaydi.", words: ["حُرِّيَّة", "أَرَادَ"], answers: ["كُلُّ إِنْسَانٍ يُرِيدُ الْحُرِّيَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketishim kerak.", words: ["عَلَيَّ", "ذَهَبَ"], answers: ["عَلَيَّ أَنْ أَذْهَبَ."] },
      { prompt: "Men uy vazifamni yozishim kerak.", words: ["عَلَيَّ", "وَاجِبَات"], answers: ["عَلَيَّ أَنْ أَكْتُبَ وَاجِبَاتِي."] },
      { prompt: "Biz uni qutqarishimiz kerak.", words: ["عَلَيْنَا", "إِنْقَاذ"], answers: ["عَلَيْنَا إِنْقَاذُهُ."] },
      { prompt: "Men sho'rvani isitishim kerak.", words: ["عَلَيَّ", "سَخَّنَ"], answers: ["عَلَيَّ أَنْ أُسَخِّنَ الْحَسَاءَ."] },
      { prompt: "Sen avval ovqatlanishing kerak emasmi (erkak)?", words: ["أَلَيْسَ", "عَلَيْكَ"], answers: ["أَلَيْسَ عَلَيْكَ أَنْ تَأْكُلَ أَوَّلًا؟"] },
      { prompt: "Biz mushukni qutqarishimiz kerak.", words: ["عَلَيْنَا", "أَنْقَذَ"], answers: ["عَلَيْنَا أَنْ نُنْقِذَ الْقِطَّ."] },
      { prompt: "Onang senga yordam berishi kerak (erkak).", words: ["عَلَى", "سَاعَدَ"], answers: ["عَلَى أُمِّكَ أَنْ تُسَاعِدَكَ."] },
      { prompt: "Siz yo'riqnomani o'qishingiz kerak (erkaklar).", words: ["عَلَيْكُمْ", "قِرَاءَة"], answers: ["عَلَيْكُمْ قِرَاءَةُ التَّعْلِيمَاتِ."] },
      { prompt: "Sen uxlashdan oldin tishlaringni yuvishing kerak emasmidi (ayol)?", words: ["أَلَمْ", "عَلَيْكِ"], answers: ["أَلَمْ يَكُنْ عَلَيْكِ أَنْ تَغْسِلِي أَسْنَانَكِ قَبْلَ النَّوْمِ؟"] },
      { prompt: "Yo'q, men o'ynay olmayman, avval xonamni tozalashim kerak.", words: ["عَلَيَّ", "تَنْظِيف"], answers: ["لَا، لَا أَسْتَطِيعُ اللَّعِبَ، عَلَيَّ تَنْظِيفُ غُرْفَتِي أَوَّلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Unda uni tez tugat (erkak).", words: ["أَنْجَزَ", "بِسُرْعَةٍ"], answers: ["إِذَنْ أَنْجِزْهَا بِسُرْعَةٍ."] },
      { prompt: "Olmani ye (erkak).", words: ["أَكَلَ"], answers: ["كُلِ التُّفَّاحَةَ."] },
      { prompt: "Uni tezda yeb qo'y (erkak, non haqida).", words: ["أَكَلَ", "بِسُرْعَةٍ"], answers: ["كُلْهُ بِسُرْعَةٍ."] },
      { prompt: "Vazifani tez bajaring (erkaklar).", words: ["أَنْجَزَ", "وَاجِب"], answers: ["أَنْجِزُوا الْوَاجِبَ بِسُرْعَةٍ."] },
      { prompt: "Sho'rva sovimasidan uni tez ich (ayol).", words: ["شَرِبَ", "بِسُرْعَةٍ"], answers: ["اشْرَبِي الْحَسَاءَ بِسُرْعَةٍ قَبْلَ أَنْ يَبْرُدَ."] },
      { prompt: "Ovqatingni ye, keyin vazifangni bajar (ayol).", words: ["أَكَلَ", "أَنْجَزَ"], answers: ["كُلِي طَعَامَكِ ثُمَّ أَنْجِزِي وَاجِبَكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Negadir men charchadim.", words: ["لِسَبَبٍ مَا", "تَعِبَ"], answers: ["لِسَبَبٍ مَا أَنَا مُتْعَبٌ."] },
      { prompt: "Men suv ichgim kelyapti.", words: ["شَعَرَ", "رَغْبَة"], answers: ["أَشْعُرُ بِرَغْبَةٍ فِي شُرْبِ الْمَاءِ."] },
      { prompt: "Negadir u (ayol) yig'lagisi kelyapti.", words: ["لِسَبَبٍ مَا", "رَغْبَة"], answers: ["لِسَبَبٍ مَا تَشْعُرُ بِرَغْبَةٍ فِي الْبُكَاءِ."] },
      { prompt: "Har safar kitob ochsam, uyqum keladi.", words: ["كُلَّمَا", "رَغْبَة"], answers: ["كُلَّمَا فَتَحْتُ كِتَابًا شَعَرْتُ بِرَغْبَةٍ فِي النَّوْمِ."] },
      { prompt: "Bolalar yozishni yaxshi ko'rishmaydi, negadir o'ynagisi keladi.", words: ["لِسَبَبٍ مَا", "شَعَرَ"], answers: ["لَا يُحِبُّ الْأَطْفَالُ الْكِتَابَةَ، وَلِسَبَبٍ مَا يَشْعُرُونَ بِرَغْبَةٍ فِي اللَّعِبِ."] },
      { prompt: "Har safar o'qishni boshlasang, televizor ko'rging keladimi (erkak)?", words: ["كُلَّمَا", "بَدَأَ"], answers: ["هَلْ تَشْعُرُ بِرَغْبَةٍ فِي مُتَابَعَةِ التِّلْفَازِ كُلَّمَا بَدَأْتَ بِالدِّرَاسَةِ؟"] },
      { prompt: "Har safar onam ovqat pishirsa, qornim ochadi.", words: ["كُلَّمَا", "شَعَرَ"], answers: ["كُلَّمَا طَبَخَتْ أُمِّي أَشْعُرُ بِالْجُوعِ."] },
      { prompt: "Negadir darsni boshlashim bilan uxlagim keladi.", words: ["لِسَبَبٍ مَا", "كُلَّمَا"], answers: ["لِسَبَبٍ مَا كُلَّمَا بَدَأْتُ بِالدَّرْسِ أَشْعُرُ بِرَغْبَةٍ فِي النَّوْمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Imtihon vaqti yaqin keldi.", words: ["حَانَ", "مَوْعِد"], answers: ["حَانَ مَوْعِدُ الِامْتِحَانِ."] },
      { prompt: "Ovqatlanish vaqti keldimi?", words: ["حَانَ", "مَوْعِد"], answers: ["هَلْ حَانَ مَوْعِدُ الطَّعَامِ؟"] },
      { prompt: "Bu yo'l qisqaroq vaqt oladi.", words: ["أَقْصَر", "وَقْت"], answers: ["هَذِهِ الطَّرِيقُ تَأْخُذُ وَقْتًا أَقْصَرَ."] },
      { prompt: "Agar kech uxlasang, erta tura olmaysan (erkak).", words: ["إِذَا", "نَامَ"], answers: ["إِذَا نِمْتَ مُتَأَخِّرًا فَلَنْ تَسْتَيْقِظَ مُبَكِّرًا."] },
      { prompt: "Agar tez yursak, qisqaroq vaqtda yetib boramiz.", words: ["إِذَا", "أَقْصَر"], answers: ["إِذَا مَشَيْنَا بِسُرْعَةٍ فَسَنَصِلُ فِي وَقْتٍ أَقْصَرَ."] },
      { prompt: "Agar o'yinni tugatsang, uxlash vaqti keladi (erkak).", words: ["إِذَا", "مَوْعِد"], answers: ["إِذَا أَنْهَيْتَ اللَّعِبَ فَسَيَحِينُ مَوْعِدُ النَّوْمِ."] },
      { prompt: "Agar biz uni tez isitsak, u portlashi mumkin.", words: ["إِذَا", "سَخَّنَ"], answers: ["إِذَا سَخَّنَّاهُ بِسُرْعَةٍ فَقَدْ يَنْفَجِرُ."] },
      { prompt: "Yo'q, agar uni tez yozib qo'ysam, o'qish vaqti tezroq keladi.", words: ["أَقْصَر", "حَانَ"], answers: ["لَا، إِذَا كَتَبْتُهُ بِسُرْعَةٍ فَسَيَحِينُ مَوْعِدُ الْقِرَاءَةِ فِي وَقْتٍ أَقْصَرَ."] }
    ]
  },
  {
    items: [
      { prompt: "Choy sovib qoldi.", words: ["أَصْبَحَ", "بَارِد"], answers: ["أَصْبَحَ الشَّايُ بَارِدًا."] },
      { prompt: "Bir daqiqa yetadi.", words: ["كَفَى", "دَقِيقَة"], answers: ["دَقِيقَةٌ تَكْفِي."] },
      { prompt: "Uni isitishim kerak.", words: ["سَخَّنَ"], answers: ["عَلَيَّ أَنْ أُسَخِّنَهُ."] },
      { prompt: "Bu pul bizga yetadimi?", words: ["كَفَى", "مَال"], answers: ["هَلْ يَكْفِينَا هَذَا الْمَالُ؟"] },
      { prompt: "Ovqat sovib qolibdi, uni isitib ber (ayol).", words: ["بَارِد", "سَخَّنَ"], answers: ["لَقَدْ أَصْبَحَ الطَّعَامُ بَارِدًا، سَخِّنِيهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy sim.", words: ["سِلْك", "عَادِيّ"], answers: ["هَذَا سِلْكٌ عَادِيٌّ."] },
      { prompt: "Bular oddiy kitoblar emas.", words: ["لَيْسَتْ", "عَادِيّ"], answers: ["هَذِهِ لَيْسَتْ كُتُبًا عَادِيَّةً."] },
      { prompt: "Bu yerda nima bo'lyapti?", words: ["حَدَثَ"], answers: ["مَا الَّذِي يَحْدُثُ هُنَا؟"] },
      { prompt: "Simlarga tegma (erkak), ular xavfli.", words: ["أَسْلَاك", "خَطِر"], answers: ["لَا تَلْمَسِ الْأَسْلَاكَ، إِنَّهَا خَطِرَةٌ."] },
      { prompt: "Masya, kompyuterga nima bo'lyapti?", words: ["حَدَثَ"], answers: ["يَا مَاسْيَا، مَا الَّذِي يَحْدُثُ لِلْحَاسُوبِ؟"] },
      { prompt: "Televizor ichidagilar oddiy simlar emas.", words: ["أَسْلَاك", "عَادِيّ"], answers: ["الَّتِي دَاخِلَ التِّلْفَازِ لَيْسَتْ أَسْلَاكًا عَادِيَّةً."] }
    ]
  },
  {
    items: [
      { prompt: "Uy yonyapti.", words: ["احْتَرَقَ"], answers: ["يَحْتَرِقُ الْبَيْتُ."] },
      { prompt: "Aftidan, u (erkak) uxlayapti.", words: ["بَدَا"], answers: ["يَبْدُو أَنَّهُ نَائِمٌ."] },
      { prompt: "Sim yonib ketishi mumkin.", words: ["قَدْ", "احْتَرَقَ"], answers: ["قَدْ يَحْتَرِقُ السِّلْكُ."] },
      { prompt: "Telefon xavfga duch kelyapti.", words: ["تَعَرَّضَ", "خَطَر"], answers: ["يَتَعَرَّضُ الْهَاتِفُ لِلْخَطَرِ."] },
      { prompt: "Mashina ortiqcha yuklanib qoldi.", words: ["تَعَرَّضَ", "زِيَادَةُ حِمْلٍ"], answers: ["تَعَرَّضَتِ السَّيَّارَةُ لِزِيَادَةِ حَمْلٍ."] },
      { prompt: "Aftidan, ovqat kuyib ketgan.", words: ["بَدَا", "احْتَرَقَ"], answers: ["يَبْدُو أَنَّ الطَّعَامَ احْتَرَقَ."] },
      { prompt: "Kompyuter issiqlikka duch kelyapti va buzilishi mumkin.", words: ["تَعَرَّضَ", "تَعَطَّلَ"], answers: ["يَتَعَرَّضُ الْحَاسُوبُ لِلْحَرَارَةِ وَقَدْ يَتَعَطَّلُ."] },
      { prompt: "Aftidan, bu qurilma ortiqcha yuklangan.", words: ["بَدَا", "زِيَادَةُ حِمْلٍ"], answers: ["يَبْدُو أَنَّ هَذَا الْجِهَازَ يَتَعَرَّضُ لِزِيَادَةِ حَمْلٍ."] },
      { prompt: "Agar hamma qurilmani birga yoqsak, simlar yonib ketishi mumkin.", words: ["احْتَرَقَ", "أَسْلَاك"], answers: ["إِذَا شَغَّلْنَا كُلَّ الْأَجْهِزَةِ مَعًا فَقَدْ تَحْتَرِقُ الْأَسْلَاكُ."] },
      { prompt: "Aftidan, plita ortiqcha yuklanishga duch kelyapti va yonib ketishi mumkin.", words: ["زِيَادَةُ حِمْلٍ", "احْتَرَقَ"], answers: ["يَبْدُو أَنَّ الْمَوْقِدَ يَتَعَرَّضُ لِزِيَادَةِ حَمْلٍ وَقَدْ يَحْتَرِقُ."] }
    ]
  },
  {
    items: [
      { prompt: "Qochinglar (erkaklar)!", words: ["هَرَبَ"], answers: ["اهْرُبُوا!"] },
      { prompt: "Unda qochganimiz ma'qul.", words: ["أَفْضَل", "هَرَبَ"], answers: ["إِذَنْ مِنَ الْأَفْضَلِ أَنْ نَهْرُبَ."] },
      { prompt: "Mushuk itdan qochdi.", words: ["هَرَبَ", "كَلْب"], answers: ["هَرَبَ الْقِطُّ مِنَ الْكَلْبِ."] },
      { prompt: "Qurilmani o'chirganimiz ma'qul.", words: ["أَفْضَل", "أَطْفَأَ"], answers: ["مِنَ الْأَفْضَلِ أَنْ نُطْفِئَ الْجِهَازَ."] },
      { prompt: "Bu yerdan tez chiqib ketgan yaxshi.", words: ["أَفْضَل", "خُرُوج"], answers: ["مِنَ الْأَفْضَلِ الْخُرُوجُ مِنْ هُنَا بِسُرْعَةٍ."] },
      { prompt: "Muammodan qochmaganing ma'qul (erkak).", words: ["أَفْضَل", "هَرَبَ"], answers: ["مِنَ الْأَفْضَلِ أَلَّا تَهْرُبَ مِنَ الْمُشْكِلَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga yordam ber (ayol).", words: ["سَاعَدَ"], answers: ["سَاعِدِينِي."] },
      { prompt: "Ular ichkarida.", words: ["فِي الدَّاخِلِ"], answers: ["هُمْ فِي الدَّاخِلِ."] },
      { prompt: "Nima demoqchisan (ayol)?", words: ["قَصَدَ"], answers: ["مَا الَّذِي تَقْصِدِينَهُ؟"] },
      { prompt: "Do'stlarimiz hali ham ichkarida, bizga yordam bering (erkaklar).", words: ["فِي الدَّاخِلِ", "سَاعَدَ"], answers: ["لَا يَزَالُ أَصْدِقَاؤُنَا فِي الدَّاخِلِ، سَاعِدُونَا."] },
      { prompt: "Nimani nazarda tutyapsan (erkak)? Men buni o'zim qilolmayman.", words: ["قَصَدَ", "سَاعَدَ"], answers: ["مَا الَّذِي تَقْصِدُهُ؟ لَا أَسْتَطِيعُ فِعْلَ هَذَا، سَاعِدْنِي."] }
    ]
  },
  {
    items: [
      { prompt: "Mashina to'xtadi.", words: ["تَوَقَّفَ"], answers: ["تَوَقَّفَتِ السَّيَّارَةُ."] },
      { prompt: "Men yaxshiman.", words: ["بِخَيْرٍ"], answers: ["أَنَا بِخَيْرٍ."] },
      { prompt: "Kimga qiziq?", words: ["اهْتَمَّ"], answers: ["مَنْ يَهْتَمُّ؟"] },
      { prompt: "Aftidan, televizor buzilibdi.", words: ["بَدَا", "تَعَطَّلَ"], answers: ["يَبْدُو أَنَّ التِّلْفَازَ تَعَطَّلَ."] },
      { prompt: "Muhimi, sen sog'-omonsan (erkak).", words: ["الْمُهِمُّ أَنَّ", "بِخَيْرٍ"], answers: ["الْمُهِمُّ أَنَّكَ بِخَيْرٍ."] },
      { prompt: "Kompyuter to'xtab qolgani kimga muhim?", words: ["اهْتَمَّ", "تَوَقَّفَ"], answers: ["مَنْ يَهْتَمُّ أَنْ تَوَقَّفَ الْحَاسُوبُ؟"] },
      { prompt: "Telefon buzilgani muhim emas, muhimi bolalar omon.", words: ["الْمُهِمُّ أَنَّ", "تَعَطَّلَ"], answers: ["لَيْسَ مُهِمًّا أَنْ تَعَطَّلَ الْهَاتِفُ، الْمُهِمُّ أَنَّ الْأَطْفَالَ بِخَيْرٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerda hech kim yo'q.", words: ["لَا أَحَدَ"], answers: ["لَا أَحَدَ هُنَا."] },
      { prompt: "Sababi shu ekan.", words: ["سَبَب"], answers: ["إِذَنْ هَذَا هُوَ السَّبَبُ."] },
      { prompt: "Eshik orqasida kim bor?", words: ["خَلْفَ"], answers: ["مَنْ خَلْفَ الْبَابِ؟"] },
      { prompt: "Biz devor orqasida edik.", words: ["خَلْفَ", "جِدَار"], answers: ["كُنَّا خَلْفَ الْجِدَارِ."] },
      { prompt: "Meni eshitmadingmi (erkak)? Chunki men qopqoq orqasida edim.", words: ["غِطَاء", "لِأَنَّ"], answers: ["أَلَمْ تَسْمَعْنِي؟ لِأَنِّي كُنْتُ خَلْفَ الْغِطَاءِ."] },
      { prompt: "U yerda hech kim ko'rinmadi, chunki hamma yashiringan edi.", words: ["لَا أَحَدَ", "لِأَنَّ"], answers: ["لَا أَحَدَ ظَهَرَ هُنَاكَ لِأَنَّ الْجَمِيعَ كَانُوا مُخْتَبِئِينَ."] },
      { prompt: "Kechikishimizning sababi shu: biz maktab orqasida edik.", words: ["سَبَب", "خَلْفَ"], answers: ["هَذَا هُوَ سَبَبُ تَأَخُّرِنَا، لِأَنَّنَا كُنَّا خَلْفَ الْمَدْرَسَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sanchqi qayerda?", words: ["شَوْكَة"], answers: ["أَيْنَ الشَّوْكَةُ؟"] },
      { prompt: "Nega bo'lmas ekan?", words: ["لِمَ"], answers: ["لِمَ لَا؟"] },
      { prompt: "Mumkin emasmi?", words: ["جَازَ"], answers: ["أَلَا يَجُوزُ؟"] },
      { prompt: "Sanchqini likopchaga qo'y (erkak).", words: ["وَضَعَ", "شَوْكَة"], answers: ["ضَعِ الشَّوْكَةَ فِي الصَّحْنِ."] },
      { prompt: "Nega telefonni suvga qo'yding (erkak)?", words: ["لِمَ", "وَضَعَ"], answers: ["لِمَ وَضَعْتَ الْهَاتِفَ فِي الْمَاءِ؟"] },
      { prompt: "Dars paytida suv ichish mumkin emasmi?", words: ["جَازَ", "فِي أَثْنَاءِ"], answers: ["أَلَا يَجُوزُ شُرْبُ الْمَاءِ فِي أَثْنَاءِ الدَّرْسِ؟"] },
      { prompt: "Tom, nega qoshiqni televizor orqasiga qo'yding?", words: ["لِمَ", "وَضَعَ"], answers: ["يَا تُومُ، لِمَ وَضَعْتَ الْمِلْعَقَةَ خَلْفَ التِّلْفَازِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Buni eslab qoling (erkaklar).", words: ["تَذَكَّرَ"], answers: ["تَذَكَّرُوا هَذَا."] },
      { prompt: "Zinhor simlarga tegmang (erkaklar).", words: ["إِيَّاكُمْ", "أَسْلَاك"], answers: ["إِيَّاكُمْ أَنْ تَلْمَسُوا الْأَسْلَاكَ."] },
      { prompt: "Bu metall buyum.", words: ["جِسْم", "مَعْدَنِيّ"], answers: ["هَذَا جِسْمٌ مَعْدَنِيٌّ."] },
      { prompt: "Zinhor kech qolmang (erkaklar).", words: ["إِيَّاكُمْ", "تَأَخَّرَ"], answers: ["إِيَّاكُمْ أَنْ تَتَأَخَّرُوا."] },
      { prompt: "Onang aytganini eslab qol (ayol).", words: ["تَذَكَّرَ", "أُمّ"], answers: ["تَذَكَّرِي مَا قَالَتْهُ أُمُّكِ."] },
      { prompt: "Zinhor sanchqini rozetkaga tiqmang (erkaklar).", words: ["إِيَّاكُمْ", "شَوْكَة"], answers: ["إِيَّاكُمْ أَنْ تُدْخِلُوا الشَّوْكَةَ فِي الْمِقْبَسِ."] },
      { prompt: "Plita ustiga metall bo'lmagan idish qo'ymanglar (erkaklar).", words: ["وَضَعَ", "مَعْدَنِيّ"], answers: ["لَا تَضَعُوا وِعَاءً غَيْرَ مَعْدَنِيٍّ عَلَى الْمَوْقِدِ."] },
      { prompt: "Esingizda bo'lsin, zinhor hech qanday dorini og'zingizga solmang (erkaklar).", words: ["تَذَكَّرَ", "إِيَّاكُمْ"], answers: ["تَذَكَّرُوا، إِيَّاكُمْ أَنْ تَضَعُوا أَيَّ دَوَاءٍ فِي أَفْوَاهِكُمْ."] },
      { prompt: "Zinhor mikroto'lqinli pechga metall buyum qo'ymang (erkaklar).", words: ["إِيَّاكُمْ", "جِسْم"], answers: ["إِيَّاكُمْ أَنْ تَضَعُوا أَيَّ جِسْمٍ مَعْدَنِيٍّ فِي الْمُسَخِّنِ."] },
      { prompt: "Esingizda bo'lsin, zinhor yonayotgan qurilmaga metall buyum bilan tegmang (erkaklar).", words: ["تَذَكَّرَ", "مَعْدَنِيّ"], answers: ["تَذَكَّرُوا، إِيَّاكُمْ أَنْ تَلْمَسُوا أَيَّ جِهَازٍ يَحْتَرِقُ بِجِسْمٍ مَعْدَنِيٍّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qoshiq.", words: ["مِلْعَقَة"], answers: ["هَذِهِ مِلْعَقَةٌ."] },
      { prompt: "Olov qog'ozni kuydirdi.", words: ["أَحْرَقَ", "وَرَقَة"], answers: ["أَحْرَقَتِ النَّارُ الْوَرَقَةَ."] },
      { prompt: "Bugun yomg'ir yog'ishi mumkin.", words: ["مِنَ الْمُمْكِنِ", "مَطَر"], answers: ["مِنَ الْمُمْكِنِ أَنْ يَنْزِلَ الْمَطَرُ الْيَوْمَ."] },
      { prompt: "Issiq sho'rva og'zingni kuydirishi mumkin (erkak).", words: ["أَحْرَقَ", "حَسَاء"], answers: ["مِنَ الْمُمْكِنِ أَنْ يُحْرِقَ الْحَسَاءُ السَّاخِنُ فَمَكَ."] },
      { prompt: "Metall qoshiq qurilmani kuydirib yuborishi mumkin.", words: ["مِلْعَقَة", "أَحْرَقَ"], answers: ["مِنَ الْمُمْكِنِ أَنْ تُحْرِقَ الْمِلْعَقَةُ الْمَعْدَنِيَّةُ الْجِهَازَ."] },
      { prompt: "Sanchqi yoki qoshiq butun mikroto'lqinli pechni kuydirib yuborishi mumkin.", words: ["مِلْعَقَة", "أَحْرَقَ"], answers: ["مِنَ الْمُمْكِنِ أَنْ تُحْرِقَ شَوْكَةٌ أَوْ مِلْعَقَةٌ الْمُسَخِّنَ كُلَّهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Hatto men ham bilaman.", words: ["حَتَّى"], answers: ["حَتَّى أَنَا أَعْرِفُ."] },
      { prompt: "U (erkak) kela olmaydi.", words: ["لَنْ", "اسْتَطَاعَ"], answers: ["لَنْ يَسْتَطِيعَ أَنْ يَأْتِيَ."] },
      { prompt: "Telefonni ta'mirlash qiyin.", words: ["إِصْلَاح", "هَاتِف"], answers: ["إِصْلَاحُ الْهَاتِفِ صَعْبٌ."] },
      { prompt: "O'shanda hech kim yordam bera olmaydi.", words: ["عِنْدَهَا"], answers: ["عِنْدَهَا لَنْ يَسْتَطِيعَ أَحَدٌ الْمُسَاعَدَةَ."] },
      { prompt: "Hatto usta ham uni tuzata olmaydi.", words: ["حَتَّى", "إِصْلَاح"], answers: ["حَتَّى الْمَاهِرُ لَنْ يَسْتَطِيعَ إِصْلَاحَهُ."] },
      { prompt: "Agar kompyuter yonib ketsa, o'shanda biz uni ta'mirlay olmaymiz.", words: ["عِنْدَهَا", "إِصْلَاح"], answers: ["إِذَا احْتَرَقَ الْحَاسُوبُ فَعِنْدَهَا لَنْ نَسْتَطِيعَ إِصْلَاحَهُ."] },
      { prompt: "Hatto fiksiklar ham, o'shanda, hech narsa qila olishmaydi.", words: ["حَتَّى", "عِنْدَهَا"], answers: ["وَعِنْدَهَا حَتَّى الْفِيكْسِزُ لَنْ يَسْتَطِيعُوا فِعْلَ شَيْءٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Likopcha toza.", words: ["صَحْن"], answers: ["الصَّحْنُ نَظِيفٌ."] },
      { prompt: "Qog'ozda ingichka chiziq bor.", words: ["خَطّ", "ضَيِّق"], answers: ["فِي الْوَرَقَةِ خَطٌّ ضَيِّقٌ."] },
      { prompt: "Bu katta zarar keltirdi.", words: ["سَبَّبَ", "ضَرَر"], answers: ["سَبَّبَ هَذَا ضَرَرًا جَسِيمًا."] },
      { prompt: "Likopchada tilla chiziq bormi?", words: ["صَحْن", "خَطّ"], answers: ["هَلْ فِي الصَّحْنِ خَطٌّ ذَهَبِيٌّ؟"] },
      { prompt: "Yong'in uyga jiddiy zarar yetkazishi mumkin.", words: ["سَبَّبَ", "جَسِيم"], answers: ["مِنَ الْمُمْكِنِ أَنْ يُسَبِّبَ الْحَرِيقُ ضَرَرًا جَسِيمًا لِلْبَيْتِ."] },
      { prompt: "Hatto likopchadagi ingichka tilla chiziq ham pechga katta zarar yetkazishi mumkin.", words: ["خَطّ", "ضَرَر"], answers: ["حَتَّى خَطٌّ ذَهَبِيٌّ ضَيِّقٌ فِي الصَّحْنِ قَدْ يُسَبِّبُ ضَرَرًا جَسِيمًا لِلْمُسَخِّنِ."] }
    ]
  },
  {
    items: [
      { prompt: "Idishlar oshxonada.", words: ["أَوْعِيَة"], answers: ["الْأَوْعِيَةُ فِي الْمَطْبَخِ."] },
      { prompt: "Shishalar muhrlangan (og'zi berk).", words: ["زُجَاجَات", "مَخْتُوم"], answers: ["الزُّجَاجَاتُ مَخْتُومَةٌ."] },
      { prompt: "Berk idishlarni isitmang (erkaklar).", words: ["سَخَّنَ", "أَوْعِيَة"], answers: ["لَا تُسَخِّنُوا الْأَوْعِيَةَ الْمَخْتُومَةَ."] },
      { prompt: "Muhrlangan shishalar va idishlar portlashi mumkin.", words: ["زُجَاجَات", "أَوْعِيَة"], answers: ["قَدْ تَنْفَجِرُ الزُّجَاجَاتُ وَالْأَوْعِيَةُ الْمَخْتُومَةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oxirgi narsa.", words: ["أَخِير"], answers: ["هَذَا هُوَ الشَّيْءُ الْأَخِيرُ."] },
      { prompt: "Onam ovqat pishiryapti.", words: ["طَهْي"], answers: ["تَقُومُ أُمِّي بِطَهْيِ الطَّعَامِ."] },
      { prompt: "Tuxumni po'chog'i bilan yema (erkak).", words: ["بَيْضَة", "قِشْر"], answers: ["لَا تَأْكُلِ الْبَيْضَةَ بِقِشْرِهَا."] },
      { prompt: "Bu haqda hatto o'ylama ham (erkak).", words: ["فَكَّرَ", "حَتَّى"], answers: ["لَا تُفَكِّرْ حَتَّى فِي هَذَا."] },
      { prompt: "Tuxumni po'chog'i bilan pishirish xavfli.", words: ["طَهْي", "قِشْر"], answers: ["طَهْيُ بَيْضَةٍ بِقِشْرِهَا خَطِرٌ."] },
      { prompt: "Tashqariga chiqishni hatto o'ylama ham, bu oxirgi ogohlantirish (ayol).", words: ["فَكَّرَ", "أَخِير"], answers: ["لَا تُفَكِّرِي حَتَّى فِي الْخُرُوجِ، هَذَا هُوَ التَّحْذِيرُ الْأَخِيرُ."] },
      { prompt: "Va oxirgi narsa: tuxumni po'chog'i bilan isitishni hatto o'ylama ham (erkak).", words: ["فَكَّرَ", "بَيْضَة"], answers: ["وَشَيْءٌ أَخِيرٌ: لَا تُفَكِّرْ حَتَّى فِي تَسْخِينِ بَيْضَةٍ بِقِشْرِهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Shar portladi.", words: ["انْفَجَرَ"], answers: ["انْفَجَرَ الْبَالُونُ."] },
      { prompt: "Tez yur, aks holda kechikamiz.", words: ["وَإِلَّا", "تَأَخَّرَ"], answers: ["أَسْرِعْ وَإِلَّا فَسَوْفَ نَتَأَخَّرُ."] },
      { prompt: "Uni o'chir, aks holda yonib ketadi (erkak).", words: ["وَإِلَّا", "احْتَرَقَ"], answers: ["أَطْفِئْهُ وَإِلَّا فَسَوْفَ يَحْتَرِقُ."] },
      { prompt: "Berk shishani isitma, aks holda portlaydi (erkak).", words: ["وَإِلَّا", "انْفَجَرَ"], answers: ["لَا تُسَخِّنِ الزُّجَاجَةَ الْمَخْتُومَةَ وَإِلَّا فَسَوْفَ تَنْفَجِرُ."] },
      { prompt: "Qopqoqni och, aks holda idish portlab ketadi (ayol).", words: ["وَإِلَّا", "انْفَجَرَ"], answers: ["افْتَحِي الْغِطَاءَ وَإِلَّا فَسَوْفَ يَنْفَجِرُ الْوِعَاءُ."] },
      { prompt: "Tuxumni po'chog'idan tozala, aks holda portlashi mumkin (erkak).", words: ["وَإِلَّا", "قِشْر"], answers: ["قَشِّرِ الْبَيْضَةَ مِنْ قِشْرِهَا وَإِلَّا فَقَدْ تَنْفَجِرُ."] }
    ]
  },
  {
    items: [
      { prompt: "Nima haqida o'ylayapsan (erkak)?", words: ["فَكَّرَ"], answers: ["فِيمَ تُفَكِّرُ؟"] },
      { prompt: "Men seni ogohlantirdim (ayol).", words: ["حَذَّرَ"], answers: ["لَقَدْ حَذَّرْتُكِ."] },
      { prompt: "O'shanda nima haqida o'ylayotgan eding (ayol)?", words: ["فَكَّرَ", "عِنْدَهَا"], answers: ["فِيمَ كُنْتِ تُفَكِّرِينَ عِنْدَهَا؟"] },
      { prompt: "Onam bizni olovdan ogohlantirdi.", words: ["حَذَّرَ", "نَار"], answers: ["حَذَّرَتْنَا أُمِّي مِنَ النَّارِ."] },
      { prompt: "Sizlarni bundan ogohlantirmaganmidim (erkaklar)?", words: ["حَذَّرَ"], answers: ["أَلَمْ أُحَذِّرْكُمْ مِنْ هَذَا؟"] },
      { prompt: "Simga tegayotganingda nima haqida o'ylading (erkak)? Men seni ogohlantirgan edim-ku.", words: ["فَكَّرَ", "حَذَّرَ"], answers: ["فِيمَ كُنْتَ تُفَكِّرُ عِنْدَمَا لَمَسْتَ السِّلْكَ؟ لَقَدْ حَذَّرْتُكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Shuning uchun u (erkak) qochdi.", words: ["لِذَلِكَ", "هَرَبَ"], answers: ["لِذَلِكَ هَرَبَ."] },
      { prompt: "Ular (erkaklar) darsdan qochishdi.", words: ["هَرَبَ", "دَرْس"], answers: ["هَرَبُوا مِنَ الدَّرْسِ."] },
      { prompt: "Sen buni bilmasding (erkak).", words: ["عَرَفَ"], answers: ["لَمْ تَكُنْ تَعْرِفُ هَذَا."] },
      { prompt: "Men darsdan qochdim, shuning uchun hech narsa bilmayman.", words: ["هَرَبَ", "لِذَلِكَ"], answers: ["هَرَبْتُ مِنَ الدَّرْسِ، لِذَلِكَ لَا أَعْرِفُ شَيْئًا."] },
      { prompt: "Sen darsdan qochgansan, shuning uchun bu qoidani bilmasding (ayol).", words: ["هَرَبَ", "لِذَلِكَ"], answers: ["لَقَدْ هَرَبْتِ مِنَ الدَّرْسِ، لِذَلِكَ لَمْ تَكُونِي تَعْرِفِينَ هَذِهِ الْقَاعِدَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Qayoqqa (erkak)?", words: ["إِلَى أَيْنَ"], answers: ["إِلَى أَيْنَ؟"] },
      { prompt: "Men o'qituvchi bilan gaplashmoqchiman.", words: ["تَحَدَّثَ"], answers: ["أُرِيدُ أَنْ أَتَحَدَّثَ إِلَى الْمُعَلِّمِ."] },
      { prompt: "U (erkak) qayoqqa ketyapti?", words: ["إِلَى أَيْنَ", "ذَهَبَ"], answers: ["إِلَى أَيْنَ يَذْهَبُ؟"] },
      { prompt: "Men maktabga oid narsa haqida so'rayapman.", words: ["تَعَلَّقَ", "مَدْرَسَة"], answers: ["أَسْأَلُ عَنْ شَيْءٍ يَتَعَلَّقُ بِالْمَدْرَسَةِ."] },
      { prompt: "Men u (ayol) bilan uy vazifasi haqida gaplashaman.", words: ["تَحَدَّثَ", "وَاجِب"], answers: ["سَأَتَحَدَّثُ إِلَيْهَا عَنِ الْوَاجِبِ."] },
      { prompt: "Qayoqqa? Men senga aytadiganimni tugatmadim (erkak).", words: ["إِلَى أَيْنَ", "أَنْهَى"], answers: ["إِلَى أَيْنَ؟ لَمْ أُنْهِ مَا أَقُولُهُ لَكَ."] },
      { prompt: "Ota-onang bilan sog'lig'ingga oid hamma narsa haqida gaplashish uchun bu yerda qol (erkak).", words: ["تَحَدَّثَ", "تَعَلَّقَ"], answers: ["ابْقَ هُنَا لِتَتَحَدَّثَ إِلَى وَالِدَيْكَ عَنْ كُلِّ مَا يَتَعَلَّقُ بِصِحَّتِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Avval ovqatlan (erkak).", words: ["أَوَّلًا"], answers: ["كُلْ أَوَّلًا."] },
      { prompt: "Men bir soat kutdim.", words: ["سَاعَة", "انْتَظَرَ"], answers: ["انْتَظَرْتُ سَاعَةً."] },
      { prompt: "Men kelmayman.", words: ["لَنْ", "أَتَى"], answers: ["لَنْ آتِيَ."] },
      { prompt: "Sen avval uy vazifangni bajarasan (erkak).", words: ["أَوَّلًا", "أَنْجَزَ"], answers: ["سَتُنْجِزُ وَاجِبَكَ أَوَّلًا."] },
      { prompt: "U (erkak) bir soat o'ynamaydi.", words: ["لَنْ", "سَاعَة"], answers: ["لَنْ يَلْعَبَ سَاعَةً."] },
      { prompt: "Darsni tugatmaguningcha, televizor ko'rmaysan (ayol).", words: ["لَنْ", "حَتَّى"], answers: ["لَنْ تُتَابِعِي التِّلْفَازَ حَتَّى تُنْهِيَ الدَّرْسَ."] },
      { prompt: "Avval xonangni tozalaysan, keyin o'ynaysan (erkak).", words: ["أَوَّلًا", "نَظَّفَ"], answers: ["سَتُنَظِّفُ غُرْفَتَكَ أَوَّلًا ثُمَّ تَلْعَبُ."] },
      { prompt: "Yo'q, bormaysan, bu yerda qolasan va avval bir soat o'qiysan, keyin o'ynashga borasan (erkak).", words: ["أَوَّلًا", "سَاعَة"], answers: ["لَا، لَنْ تَذْهَبَ، سَتَبْقَى هُنَا وَتَقْرَأُ سَاعَةً أَوَّلًا، ثُمَّ تَذْهَبُ لِتَلْعَبَ."] }
    ]
  }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}