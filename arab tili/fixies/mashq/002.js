const mashq = [
  {
    items: [
      { prompt: "Men ruchka izlayapman.", words: ["أَبْحَثُ عَنْ"], answers: ["أَبْحَثُ عَنْ قَلَمٍ."] },
      { prompt: "U (ayol) kitob izlayapti.", words: ["تَبْحَثُ عَنْ"], answers: ["هِيَ تَبْحَثُ عَنْ كِتَابٍ."] },
      { prompt: "Sen (erkak) nimani izlayapsan?", answers: ["عَمَّ تَبْحَثُ؟"] },
      { prompt: "Sizlar (erkaklar) meni izlayapsizlarmi?", answers: ["هَلْ تَبْحَثُونَ عَنِّي؟"] },
      { prompt: "Kecha biz qizil ruchka izladik.", answers: ["بَحَثْنَا عَنْ قَلَمٍ أَحْمَرَ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga ruchka kerak.", words: ["أَحْتَاجُ إِلَى"], answers: ["أَحْتَاجُ إِلَى قَلَمٍ."] },
      { prompt: "Menga u kerak emas.", answers: ["لَا أَحْتَاجُ إِلَيْهِ."] },
      { prompt: "Senga (erkak) nima kerak?", answers: ["إِلَى مَاذَا تَحْتَاجُ؟"] },
      { prompt: "Bizga yordam kerak.", answers: ["نَحْتَاجُ إِلَى مُسَاعَدَةٍ."] },
      { prompt: "Sizlarga (erkaklar) bu daftar kerakmi?", answers: ["هَلْ تَحْتَاجُونَ إِلَى هَذَا الدَّفْتَرِ؟"] },
      { prompt: "Kecha menga u kerak edi, lekin hozir kerak emas.", answers: ["كُنْتُ أَحْتَاجُ إِلَيْهِ أَمْسِ وَلَكِنْ لَا أَحْتَاجُ إِلَيْهِ الْآنَ."] },
      { prompt: "Ilgari odamlarga ruchkani siyohga botirish kerak edi.", answers: ["كَانَ الْبَشَرُ يَحْتَاجُونَ إِلَى غَمْسِ الْقَلَمِ فِي الْحِبْرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Uning (erkak) xulqi yomon.", answers: ["سُلُوكُهُ سَيِّئٌ."] },
      { prompt: "Xulqing (erkak) yaxshi.", answers: ["سُلُوكُكَ جَيِّدٌ."] },
      { prompt: "U (erkak) dars vaqtida gaplashadi.", words: ["خِلَالَ"], answers: ["يَتَحَدَّثُ خِلَالَ الدَّرْسِ."] },
      { prompt: "U (ayol) uzoq vaqt bezovta o'tiradi.", answers: ["هِيَ تَتَمَلْمَلُ مُدَّةً طَوِيلَةً."] },
      { prompt: "Sening (erkak) xulqing darslar davomida yomon edi.", words: ["خِلَالَ"], answers: ["كَانَ سُلُوكُكَ سَيِّئاً خِلَالَ الدُّرُوسِ."] },
      { prompt: "Ular (erkaklar) dars vaqtida bezovta o'tirishdi va gaplashishdi.", answers: ["تَمَلْمَلُوا وَتَحَدَّثُوا خِلَالَ الدَّرْسِ."] },
      { prompt: "Men dars vaqtida bezovta o'tirmasdim va gaplashmasdim.", answers: ["لَمْ أَكُنْ أَتَمَلْمَلُ وَلَا أَتَحَدَّثُ خِلَالَ الدَّرْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni esladim.", answers: ["تَذَكَّرْتُهُ."] },
      { prompt: "O'qituvchi (ayol) ruchkani unutdi.", answers: ["نَسِيَتِ الْمُعَلِّمَةُ الْقَلَمَ."] },
      { prompt: "Umid qilaman, uni topaman.", words: ["آمُلُ أَنْ"], answers: ["آمُلُ أَنْ أَجِدَهُ."] },
      { prompt: "Menimcha, sen (erkak) bilmaysan.", words: ["أَظُنُّكَ"], answers: ["أَظُنُّكَ لَا تَعْلَمُ."] },
      { prompt: "Sen (ayol) nimanidir unutdingmi?", answers: ["هَلْ نَسِيتِ شَيْئاً؟"] },
      { prompt: "Menimcha, u (ayol) ruchkani unutib qo'ygan.", answers: ["أَظُنُّهَا نَسِيَتِ الْقَلَمَ."] },
      { prompt: "Biz umid qilamiz, ular (erkaklar) ertaga eslab qolishadi.", answers: ["نَأْمُلُ أَنْ يَتَذَكَّرُوا غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men bu ruchkani tuzataman.", answers: ["أُصْلِحُ هَذَا الْقَلَمَ."] },
      { prompt: "Otam ruchkani tuzatdi.", answers: ["أَصْلَحَ وَالِدِي الْقَلَمَ."] },
      { prompt: "Sen (erkak) nimani tuzatyapsan?", answers: ["مَاذَا تُصْلِحُ؟"] },
      { prompt: "Men ruchkani tuzatishni xohlayman.", words: ["إِصْلَاحَ"], answers: ["أُرِيدُ إِصْلَاحَ الْقَلَمِ."] },
      { prompt: "Ertaga o'qituvchi (ayol) uni tuzatadi.", answers: ["سَتُصْلِحُهُ الْمُعَلِّمَةُ غَدًا."] },
      { prompt: "Sen (ayol) buni tuzata olmaysan.", answers: ["لَا تَسْتَطِيعِينَ إِصْلَاحَ هَذَا."] }
    ]
  },
  {
    items: [
      { prompt: "Tom mohir o'quvchi.", words: ["بَارِعٌ"], answers: ["تُومْ طَالِبٌ بَارِعٌ."] },
      { prompt: "Bu namunali o'quvchi.", words: ["مِثَالِيٌّ"], answers: ["هَذَا طَالِبٌ مِثَالِيٌّ."] },
      { prompt: "Bu ruchka sodda va qulay.", words: ["بَسِيطٌ", "عَمَلِيٌّ"], answers: ["هَذَا الْقَلَمُ بَسِيطٌ وَعَمَلِيٌّ."] },
      { prompt: "Sen (ayol) ajoyib va mohir o'qituvchisan.", answers: ["أَنْتِ مُعَلِّمَةٌ رَائِعَةٌ وَبَارِعَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bizga faqat bitta ruchka kerak.", words: ["فَقَطْ"], answers: ["نَحْتَاجُ إِلَى قَلَمٍ وَاحِدٍ فَقَطْ."] },
      { prompt: "Men bir nechta so'z qo'shdim.", answers: ["أَضَفْتُ بَعْضَ الْكَلِمَاتِ."] },
      { prompt: "Oxirida «rahmat» qo'sh (erkak).", words: ["أَضِفْ", "فِي النِّهَايَةِ"], answers: ["أَضِفْ فِي النِّهَايَةِ «شُكْراً»."] },
      { prompt: "Ertaga biz yana bir nechta gap qo'shamiz.", words: ["بَعْضَ"], answers: ["غَدًا سَنُضِيفُ بَعْضَ الْجُمَلِ أَيْضاً."] },
      { prompt: "Sen (ayol) oxirida hech narsa qo'shmading.", answers: ["لَمْ تُضِيفِي شَيْئاً فِي النِّهَايَةِ."] }
    ]
  },
  {
    instruction: "Inkorni «لَا» + ism (nasb) tuzilmasi bilan ifodalang.",
    items: [
      { prompt: "Bu yerda sharcha yo'q.", answers: ["لَا كُرَةَ هُنَا."] },
      { prompt: "Xonada hech qanday ruchka yo'q.", answers: ["لَا قَلَمَ فِي الْغُرْفَةِ."] },
      { prompt: "Bu yerda shovqin-suron yo'q.", answers: ["لَا جَلَبَةَ هُنَا."] },
      { prompt: "Bu ruchkada siyoh yo'q.", answers: ["لَا حِبْرَ فِي هَذَا الْقَلَمِ."] },
      { prompt: "Mening daftarimda yomon izoh yo'q.", answers: ["لَا مَلْحُوظَةَ سَيِّئَةً فِي دَفْتَرِي."] },
      { prompt: "Uyda yomon xulq yo'q.", answers: ["لَا سُلُوكَ سَيِّئاً فِي الْبَيْتِ."] },
      { prompt: "Bizda boshqa yechim yo'q.", answers: ["لَا حَلَّ آخَرَ عِنْدَنَا."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) gaplashmaydi.", answers: ["لَا يَتَحَدَّثُ."] },
      { prompt: "U (ayol) ruchkani unutmaydi.", answers: ["هِيَ لَا تَنْسَى الْقَلَمَ."] },
      { prompt: "Siyoh daftarga yetib bormaydi.", answers: ["لَا يَصِلُ الْحِبْرُ إِلَى الدَّفْتَرِ."] },
      { prompt: "Ular (erkaklar) bezovta o'tirmaydilar va gaplashmaydilar.", answers: ["لَا يَتَمَلْمَلُونَ وَلَا يَتَحَدَّثُونَ."] },
      { prompt: "Men dars vaqtida gaplashmayman va bezovta o'tirmayman.", answers: ["لَا أَتَحَدَّثُ وَلَا أَتَمَلْمَلُ خِلَالَ الدَّرْسِ."] },
      { prompt: "Sen (erkak) bilmaysan va ko'rmaysan.", answers: ["لَا تَعْلَمُ وَلَا تَرَى."] },
      { prompt: "Biz ruchkani ishlatmaymiz va uni yo'qotmaymiz.", answers: ["لَا نَسْتَعْمِلُ الْقَلَمَ وَلَا نَفْقِدُهُ."] },
      { prompt: "Sizlar (erkaklar) bilmaysizlar, nega ular (erkaklar) yozmaydilar.", answers: ["لَا تَعْلَمُونَ لِمَاذَا لَا يَكْتُبُونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchka bu yerda emas.", answers: ["الْقَلَمُ لَيْسَ هُنَا."] },
      { prompt: "Bu ruchka emas.", answers: ["هَذَا لَيْسَ قَلَماً."] },
      { prompt: "Bu pichoq emas.", answers: ["هَذَا لَيْسَ سِكِّيناً."] },
      { prompt: "U (ayol) bu yerda emas.", answers: ["هِيَ لَيْسَتْ هُنَا."] },
      { prompt: "Bu mening ruchkam emas.", answers: ["هَذَا لَيْسَ قَلَمِي."] },
      { prompt: "Sen (erkak) mohir emassan.", answers: ["أَنْتَ لَسْتَ بَارِعاً."] },
      { prompt: "Men (ayol) o'qituvchi emasman.", answers: ["لَسْتُ مُعَلِّمَةً."] },
      { prompt: "Ular (erkaklar) bu xonada emas.", answers: ["لَيْسُوا فِي هَذِهِ الْغُرْفَةِ."] },
      { prompt: "Ular (ayollar) hozir bu yerda emaslar.", answers: ["لَسْنَ هُنَا الْآنَ."] },
      { prompt: "Sizlar (erkaklar) xafa emassizlar.", answers: ["لَسْتُمْ حَزِينِينَ."] },
      { prompt: "Uy uzoq emas.", words: ["لَيْسَ بِالْبَعِيدِ"], answers: ["الْبَيْتُ لَيْسَ بِالْبَعِيدِ."] },
      { prompt: "Bu muammo oson emas va uni hal qilish ham sodda emas.", answers: ["هَذِهِ الْمُشْكِلَةُ لَيْسَتْ سَهْلَةً وَلَيْسَ حَلُّهَا بَسِيطاً."] }
    ]
  },
  {
    instruction: "Gapni «إِنَّ» yoki «أَنَّ» bilan tuzing: mustaqil gapni «إِنَّ» bilan, «bilaman», «o'ylayman» kabi gapdan keyingi qismni «أَنَّ» bilan.",
    items: [
      { prompt: "U (erkak) sharikli ruchka.", answers: ["إِنَّهُ قَلَمٌ جَافٌّ."] },
      { prompt: "Bilaman, u (erkak) ruchkani unutgan.", answers: ["أَعْلَمُ أَنَّهُ نَسِيَ الْقَلَمَ."] },
      { prompt: "Sharcha kichik.", answers: ["إِنَّ الْكُرَةَ صَغِيرَةٌ."] },
      { prompt: "O'ylayman, sen (erkak) bilmaysan.", answers: ["أَظُنُّ أَنَّكَ لَا تَعْلَمُ."] },
      { prompt: "Ular juda yaxshi.", answers: ["إِنَّهُمْ جَيِّدُونَ جِدّاً."] },
      { prompt: "Sen (erkak) mohirsan.", answers: ["إِنَّكَ بَارِعٌ."] },
      { prompt: "Otam sizlar (erkaklar) buni yozganingizni bildi.", answers: ["عَلِمَ وَالِدِي أَنَّكُمْ كَتَبْتُمْ هَذَا."] },
      { prompt: "Men (erkak) xafaman.", answers: ["إِنَّنِي حَزِينٌ."] },
      { prompt: "Qara, u stol ustida.", answers: ["انْظُرْ إِنَّهُ عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Biz bu yerdamiz.", answers: ["إِنَّنَا هُنَا."] },
      { prompt: "Ular (erkaklar) siyoh sarflanishini bilishadi.", answers: ["هُمْ يَعْلَمُونَ أَنَّ الْحِبْرَ يُسْتَهْلَكُ."] },
      { prompt: "Menimcha, ular (ayollar) xafa.", answers: ["أَظُنُّ أَنَّهُنَّ حَزِينَاتٌ."] },
      { prompt: "Men ruchkani unutib qo'yganimni bildim.", answers: ["عَلِمْتُ أَنَّنِي نَسِيتُ الْقَلَمَ."] },
      { prompt: "Sen (ayol) bilasanmi, ruchka ikkovimizga ham kerak ekanini?", answers: ["هَلْ تَعْلَمِينَ أَنَّنَا نَحْتَاجُ إِلَى الْقَلَمِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men ertaga yozaman.", answers: ["سَأَكْتُبُ غَدًا."] },
      { prompt: "Otam bilib qoladi.", answers: ["سَيَعْلَمُ وَالِدِي."] },
      { prompt: "O'qituvchi (ayol) daftarga yozadi.", answers: ["سَتَكْتُبُ الْمُعَلِّمَةُ فِي الدَّفْتَرِ."] },
      { prompt: "Biz ertaga uni tuzatamiz.", answers: ["سَنُصْلِحُهُ غَدًا."] },
      { prompt: "Sen (erkak) bir nechta so'z qo'shasan.", answers: ["سَتُضِيفُ بَعْضَ الْكَلِمَاتِ."] },
      { prompt: "Men senga (ayol) hammasini aytaman.", answers: ["سَأَقُولُ لَكِ كُلَّ شَيْءٍ."] },
      { prompt: "Sizlar (erkaklar) bu ruchkani ishlatasizlar va uni tuzatasizlar.", answers: ["سَتَسْتَعْمِلُونَ هَذَا الْقَلَمَ وَسَتُصْلِحُونَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ruchka go'yo pichoq.", words: ["كَأَنَّهُ"], answers: ["هَذَا الْقَلَمُ كَأَنَّهُ سِكِّينٌ."] },
      { prompt: "Go'yo ular (erkaklar) xafa.", answers: ["كَأَنَّهُمْ حَزِينُونَ."] },
      { prompt: "Go'yo sen (erkak) hech narsa bilmaysan.", answers: ["كَأَنَّكَ لَا تَعْلَمُ شَيْئاً."] }
    ]
  },
  {
    items: [
      { prompt: "Bu sharikli ruchka.", words: ["قَلَمٌ جَافٌّ"], answers: ["هَذَا قَلَمٌ جَافٌّ."] },
      { prompt: "Siyoh qurib qoldi.", words: ["جَفَّ"], answers: ["جَفَّ الْحِبْرُ."] },
      { prompt: "Qog'oz qurib qoldimi?", answers: ["هَلْ جَفَّتِ الْوَرَقَةُ؟"] },
      { prompt: "Sharikli ruchkalar sodda.", words: ["الْأَقْلَامُ الْجَافَّةُ"], answers: ["الْأَقْلَامُ الْجَافَّةُ بَسِيطَةٌ."] },
      { prompt: "Menga qizil sharikli ruchka kerak.", words: ["قَلَمٍ جَافٍّ"], answers: ["أَحْتَاجُ إِلَى قَلَمٍ جَافٍّ أَحْمَرَ."] },
      { prompt: "Sharikli ruchka bilan yozish oson.", answers: ["الْكِتَابَةُ بِالْقَلَمِ الْجَافِّ سَهْلَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchkam yo'qoldi.", words: ["ضَاعَ"], answers: ["ضَاعَ قَلَمِي."] },
      { prompt: "Daftar yo'qolgan.", words: ["مَفْقُودٌ"], answers: ["الدَّفْتَرُ مَفْقُودٌ."] },
      { prompt: "Qoralamalar daftarda.", answers: ["الْخَرْبَشَاتُ فِي الدَّفْتَرِ."] },
      { prompt: "Pichoq o'tkir, lekin u ruchka emas.", answers: ["السِّكِّينُ حَادٌّ وَلَكِنَّهُ لَيْسَ قَلَماً."] },
      { prompt: "Kecha otamning ruchkasi yo'qoldi.", words: ["ضَاعَ"], answers: ["ضَاعَ قَلَمُ وَالِدِي أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Siyoh idishi stol ustida.", answers: ["عُبْوَةُ الْحِبْرِ عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Naycha ichida siyoh bor.", answers: ["فِي الْأُنْبُوبِ حِبْرٌ."] },
      { prompt: "Bu naycha kichik.", answers: ["هَذَا الْأُنْبُوبُ صَغِيرٌ."] },
      { prompt: "Men ruchkani siyohga botirdim.", answers: ["غَمَسْتُ الْقَلَمَ فِي الْحِبْرِ."] },
      { prompt: "Men siyoh idishini to'ldirdim.", answers: ["عَبَّأْتُ عُبْوَةَ الْحِبْرِ."] },
      { prompt: "Siyohli ruchkani siyoh bilan to'ldirish mumkin.", words: ["تَعْبِئَةُ"], answers: ["يُمْكِنُ تَعْبِئَةُ قَلَمِ الْحِبْرِ."] },
      { prompt: "Ruchkani siyohga qayta-qayta botirma (erkak).", answers: ["لَا تَغْمِسِ الْقَلَمَ فِي الْحِبْرِ مِرَاراً."] },
      { prompt: "Naycha siyoh bilan to'ldirildi.", answers: ["تَمَّتْ تَعْبِئَةُ الْأُنْبُوبِ بِالْحِبْرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu ruchka uchi metall.", words: ["مَعْدَنِيٌّ"], answers: ["هَذَا الرَّأْسُ مَعْدَنِيٌّ."] },
      { prompt: "Bu sharcha po'lat.", words: ["فُولَاذِيَّةٌ"], answers: ["هَذِهِ الْكُرَةُ فُولَاذِيَّةٌ."] },
      { prompt: "Metall qidirgich asboblar qutisida.", answers: ["مُتَتَبِّعُ الْمَعَادِنِ فِي حَقِيبَةِ الْأَدَوَاتِ."] },
      { prompt: "Bu qutida po'lat sharchalar bor.", words: ["فُولَاذِيَّةٌ"], answers: ["فِي هَذِهِ الْحَقِيبَةِ كُرَاتٌ فُولَاذِيَّةٌ."] },
      { prompt: "Biz sharchani topa olmadik.", words: ["الْعُثُورَ عَلَى"], answers: ["لَمْ نَسْتَطِعِ الْعُثُورَ عَلَى الْكُرَةِ."] },
      { prompt: "Metall qidirgich metall buyumlarni topadi.", answers: ["يَعْثُرُ مُتَتَبِّعُ الْمَعَادِنِ عَلَى الْأَشْيَاءِ الْمَعْدَنِيَّةِ."] },
      { prompt: "Men metall qidirgichni asboblar qutisidan chiqardim va sharchani topishga harakat qildim.", answers: ["أَخْرَجْتُ مُتَتَبِّعَ الْمَعَادِنِ مِنْ حَقِيبَةِ الْأَدَوَاتِ وَحَاوَلْتُ الْعُثُورَ عَلَى الْكُرَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Chumoli odamlarga nisbatan kichik.", words: ["بِالْقِيَاسِ إِلَى"], answers: ["النَّمْلَةُ صَغِيرَةٌ بِالْقِيَاسِ إِلَى الْبَشَرِ."] },
      { prompt: "Sharcha ruchkaga nisbatan kichik.", words: ["بِالْقِيَاسِ إِلَى"], answers: ["الْكُرَةُ صَغِيرَةٌ بِالْقِيَاسِ إِلَى الْقَلَمِ."] },
      { prompt: "Fiksilarga nisbatan bu xona juda katta.", words: ["بِالْقِيَاسِ إِلَى"], answers: ["هَذِهِ الْغُرْفَةُ كَبِيرَةٌ جِدّاً بِالْقِيَاسِ إِلَى الْفِيكْسِيز."] },
      { prompt: "Bu daftar kichik o'quvchiga nisbatan og'ir.", words: ["بِالْقِيَاسِ إِلَى"], answers: ["هَذَا الدَّفْتَرُ ثَقِيلٌ بِالْقِيَاسِ إِلَى طَالِبٍ صَغِيرٍ."] },
      { prompt: "Metall qidirgich asboblar qutisiga nisbatan kichik, lekin sharchaga nisbatan katta.", words: ["بِالْقِيَاسِ إِلَى"], answers: ["مُتَتَبِّعُ الْمَعَادِنِ صَغِيرٌ بِالْقِيَاسِ إِلَى الْحَقِيبَةِ وَلَكِنَّهُ كَبِيرٌ بِالْقِيَاسِ إِلَى الْكُرَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchkani daftar ustida yurgizdim.", answers: ["مَرَّرْتُ الْقَلَمَ عَلَى الدَّفْتَرِ."] },
      { prompt: "Men ruchkani stolga qo'ydim.", answers: ["وَضَعْتُ الْقَلَمَ عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Ruchkani qog'ozga yurgizganimizda yozamiz.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا نُمَرِّرُ الْقَلَمَ عَلَى الْوَرَقَةِ نَكْتُبُ."] },
      { prompt: "Siyoh sharchaga yopishadi.", words: ["يَعْلَقُ"], answers: ["يَعْلَقُ الْحِبْرُ عَلَى الْكُرَةِ."] },
      { prompt: "Sharcha aylanganda siyohni daftarga qo'yadi.", words: ["تَدُورُ"], answers: ["عِنْدَمَا تَدُورُ الْكُرَةُ تَضَعُ الْحِبْرَ عَلَى الدَّفْتَرِ."] },
      { prompt: "Qachonki ruchka teskari bo'lsa, siyoh sharchaga yopishmaydi.", answers: ["عِنْدَمَا يَكُونُ الْقَلَمُ مَقْلُوباً لَا يَعْلَقُ الْحِبْرُ عَلَى الْكُرَةِ."] },
      { prompt: "U (ayol) ruchkani qog'oz ustida yurgizganda sharcha aylandi.", answers: ["عِنْدَمَا مَرَّرَتِ الْقَلَمَ عَلَى الْوَرَقَةِ دَارَتِ الْكُرَةُ."] },
      { prompt: "Qachonki siz (erkaklar) ruchkani qog'ozga qo'ysangizlar, siyoh sharchaga yopishadi, so'ng u aylanadi.", words: ["ثُمَّ"], answers: ["عِنْدَمَا تَضَعُونَ الْقَلَمَ عَلَى الْوَرَقَةِ يَعْلَقُ الْحِبْرُ بِالْكُرَةِ ثُمَّ تَدُورُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men ertaga unutmayman.", answers: ["لَنْ أَنْسَى غَدًا."] },
      { prompt: "Siyohsiz ruchka yozmaydi.", words: ["مِنْ غَيْرِ", "لَنْ"], answers: ["مِنْ غَيْرِ الْحِبْرِ لَنْ يَكْتُبَ الْقَلَمُ."] },
      { prompt: "Sen (erkak) uni topa olmaysan.", answers: ["لَنْ تَجِدَهُ."] },
      { prompt: "Biz ruchkasiz yoza olmaymiz.", words: ["مِنْ غَيْرِ"], answers: ["لَنْ نَسْتَطِيعَ الْكِتَابَةَ مِنْ غَيْرِ قَلَمٍ."] },
      { prompt: "U (erkak) ruchkani tuzata oladi.", words: ["يَتَمَكَّنُ مِنْ"], answers: ["يَتَمَكَّنُ مِنْ إِصْلَاحِ الْقَلَمِ."] },
      { prompt: "Ular (erkaklar) bu muammoni hal qila olishadi.", answers: ["يَتَمَكَّنُونَ مِنْ حَلِّ هَذِهِ الْمُشْكِلَةِ."] },
      { prompt: "Sizlar (erkaklar) yordamsiz ruchkani tuzata olmaysizlar.", answers: ["لَنْ تَتَمَكَّنُوا مِنْ إِصْلَاحِ الْقَلَمِ مِنْ غَيْرِ مُسَاعَدَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu so'zni tuzatish mumkin.", answers: ["يُمْكِنُ إِصْلَاحُ هَذَا."] },
      { prompt: "Ruchka yozish uchun ishlatiladi.", words: ["يُسْتَعْمَلُ"], answers: ["يُسْتَعْمَلُ الْقَلَمُ لِلْكِتَابَةِ."] },
      { prompt: "Siyoh metall naychada saqlanadi.", words: ["يُخَزَّنُ"], answers: ["يُخَزَّنُ الْحِبْرُ فِي أُنْبُوبٍ مَعْدَنِيٍّ."] },
      { prompt: "Bu ruchkani to'ldirish mumkin.", words: ["يُمْكِنُ"], answers: ["يُمْكِنُ تَعْبِئَةُ هَذَا الْقَلَمِ."] },
      { prompt: "Metall qidirgich po'lat sharchani topish uchun ishlatiladi.", answers: ["يُسْتَعْمَلُ مُتَتَبِّعُ الْمَعَادِنِ لِلْعُثُورِ عَلَى الْكُرَةِ الْفُولَاذِيَّةِ."] },
      { prompt: "Sharikli ruchkalar maktabda ishlatiladi.", answers: ["تُسْتَعْمَلُ الْأَقْلَامُ الْجَافَّةُ فِي الْمَدْرَسَةِ."] },
      { prompt: "Daftarlar sumkada saqlanadi.", words: ["تُخَزَّنُ"], answers: ["تُخَزَّنُ الدَّفَاتِرُ فِي الْحَقِيبَةِ."] },
      { prompt: "Ruchkani qizil siyoh bilan to'ldirish mumkin.", answers: ["يُمْكِنُ تَعْبِئَةُ الْقَلَمِ بِحِبْرٍ أَحْمَرَ."] },
      { prompt: "Qaysi ruchkalar ishlatilgan edi?", answers: ["أَيُّ أَقْلَامٍ اُسْتُعْمِلَتْ؟"] },
      { prompt: "Bu ruchka bilan devorlarga yozib bo'lmaydi.", answers: ["لَا يُمْكِنُ الْكِتَابَةُ بِهَذَا الْقَلَمِ عَلَى الْجُدْرَانِ."] },
      { prompt: "Bu siyoh sharikli ruchkada saqlanadi va uni to'ldirib bo'lmaydi.", answers: ["يُخَزَّنُ هَذَا الْحِبْرُ فِي قَلَمٍ جَافٍّ وَلَا يُمْكِنُ تَعْبِئَتُهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Muammo hal qilindi.", words: ["تَمَّ"], answers: ["تَمَّ حَلُّ الْمُشْكِلَةِ."] },
      { prompt: "Ruchka tuzatildi.", words: ["تَمَّ"], answers: ["تَمَّ إِصْلَاحُ الْقَلَمِ."] },
      { prompt: "Bu ruchka ixtiro qilindi.", words: ["تَمَّ"], answers: ["تَمَّ اخْتِرَاعُ هَذَا الْقَلَمِ."] },
      { prompt: "Sharcha topildi.", words: ["تَمَّ"], answers: ["تَمَّ الْعُثُورُ عَلَى الْكُرَةِ."] },
      { prompt: "Bir nechta so'z qo'shildi.", answers: ["تَمَّتْ إِضَافَةُ بَعْضِ الْكَلِمَاتِ."] },
      { prompt: "Kecha daftarga izoh yozildi.", answers: ["تَمَّتْ كِتَابَةُ مَلْحُوظَةٍ فِي الدَّفْتَرِ أَمْسِ."] },
      { prompt: "Hatto bu ruchka ham tuzatilgan.", words: ["حَتَّى"], answers: ["حَتَّى هَذَا الْقَلَمُ تَمَّ إِصْلَاحُهُ."] },
      { prompt: "Sharcha topilgach, ruchka tuzatildi.", answers: ["عِنْدَ الْعُثُورِ عَلَى الْكُرَةِ تَمَّ إِصْلَاحُ الْقَلَمِ."] },
      { prompt: "Siyohli ruchka ixtiro qilinganda yozish osonlashdi.", answers: ["عِنْدَ اخْتِرَاعِ قَلَمِ الْحِبْرِ تَمَّ جَعْلُ الْكِتَابَةِ أَسْهَلَ."] }
    ]
  },
  {
    items: [
      { prompt: "Sharikli ruchka siyohli ruchkadan osonroq.", words: ["أَسْهَلُ"], answers: ["الْقَلَمُ الْجَافُّ أَسْهَلُ مِنْ قَلَمِ الْحِبْرِ."] },
      { prompt: "Bu ruchka u ruchkadan uzunroq.", words: ["أَطْوَلُ"], answers: ["هَذَا الْقَلَمُ أَطْوَلُ مِنْ ذَلِكَ الْقَلَمِ."] },
      { prompt: "Mening ruchkam sening (erkak) ruchkangdan ancha uzun.", answers: ["قَلَمِي أَطْوَلُ مِنْ قَلَمِكَ بِكَثِيرٍ."] },
      { prompt: "Yozishni osonroq qilish uchun bizga yangi ruchka kerak.", words: ["أَسْهَلَ"], answers: ["نَحْتَاجُ إِلَى قَلَمٍ جَدِيدٍ لِجَعْلِ الْكِتَابَةِ أَسْهَلَ."] },
      { prompt: "Uzoqroq yozish uchun ruchkani siyoh bilan to'ldirish mumkin.", words: ["أَطْوَلَ"], answers: ["يُمْكِنُ تَعْبِئَةُ الْقَلَمِ بِالْحِبْرِ لِلْكِتَابَةِ وَقْتاً أَطْوَلَ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchka qayerda?", answers: ["أَيْنَ الْقَلَمُ؟"] },
      { prompt: "Nega sen (erkak) xafasan?", answers: ["لِمَاذَا أَنْتَ حَزِينٌ؟"] },
      { prompt: "Qaysi ruchka sening (erkak) ruchkang?", answers: ["أَيُّ قَلَمٍ هُوَ قَلَمُكَ؟"] },
      { prompt: "Unga (erkak) nima bo'ldi?", answers: ["مَا خَطْبُهُ؟"] },
      { prompt: "O'qituvchining (ayol) fikri qanday?", answers: ["مَا رَأْيُ الْمُعَلِّمَةِ؟"] },
      { prompt: "Sen (erkak) nima qilasan?", answers: ["مَاذَا سَتَفْعَلُ؟"] },
      { prompt: "Siyoh qayerdan keladi?", answers: ["مِنْ أَيْنَ يَأْتِي الْحِبْرُ؟"] },
      { prompt: "Nahotki bu mening daftarim bo'lsa?", words: ["هَلْ"], answers: ["هَلْ هَذَا هُوَ دَفْتَرِي؟"] },
      { prompt: "Shu metall qidirgichmi?", words: ["هَلْ"], answers: ["هَلْ هَذَا هُوَ مُتَتَبِّعُ الْمَعَادِنِ؟"] },
      { prompt: "Sen (ayol) sharcha qayerda ekanini bilasanmi?", answers: ["هَلْ تَعْلَمِينَ أَيْنَ الْكُرَةُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men izlayotgan ruchka qizil.", words: ["الَّذِي"], answers: ["الْقَلَمُ الَّذِي أَبْحَثُ عَنْهُ أَحْمَرُ."] },
      { prompt: "Bu sen (erkak) yozgan daftar.", words: ["الَّذِي"], answers: ["هَذَا هُوَ الدَّفْتَرُ الَّذِي كَتَبْتَ فِيهِ."] },
      { prompt: "Ruchkadagi siyoh sarflanadi.", words: ["الَّذِي"], answers: ["الْحِبْرُ الَّذِي فِي الْقَلَمِ يُسْتَهْلَكُ."] },
      { prompt: "Nimani tuzatmoqchisan (erkak): ruchkanimi yoki daftarnimi?", words: ["الَّذِي"], answers: ["مَا الَّذِي سَتُصْلِحُهُ الْقَلَمَ أَمِ الدَّفْتَرَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) xafa ko'rinasan.", answers: ["تَبْدُو حَزِيناً."] },
      { prompt: "Ular (ikkovi, erkak) xafa ko'rinishadi.", answers: ["يَبْدُوَانِ حَزِينَيْنِ."] },
      { prompt: "Ikkovingiz (Tom va Simka) bugun xafa ko'rinasizlar.", answers: ["تَبْدُوَانِ حَزِينَيْنِ الْيَوْمَ."] }
    ]
  },
  {
    items: [
      { prompt: "Baxtimga, ruchkam stol ustida.", words: ["لِحُسْنِ حَظِّ"], answers: ["لِحُسْنِ حَظِّي أَنَّ قَلَمِي عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Ba'zan ruchka siyoh sizdiradi.", words: ["أَحْيَاناً"], answers: ["أَحْيَاناً يُسَرِّبُ الْقَلَمُ الْحِبْرَ."] },
      { prompt: "Men bu so'zni qayta-qayta yozdim.", words: ["مِرَاراً وَتَكْرَاراً"], answers: ["كَتَبْتُ هَذِهِ الْكَلِمَةَ مِرَاراً وَتَكْرَاراً."] },
      { prompt: "Baxtimizga, ba'zan sharcha topiladi.", words: ["لِحُسْنِ حَظِّ", "أَحْيَاناً"], answers: ["لِحُسْنِ حَظِّنَا أَنَّهُ يَتِمُّ الْعُثُورُ عَلَى الْكُرَةِ أَحْيَاناً."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchka siyoh sizdiradi.", words: ["يُسَرِّبُ"], answers: ["الْقَلَمُ يُسَرِّبُ الْحِبْرَ."] },
      { prompt: "Sharikli ruchkalar iflos qilmaydi.", words: ["تُلَوِّثُ"], answers: ["الْأَقْلَامُ الْجَافَّةُ لَا تُلَوِّثُ."] },
      { prompt: "Siyoh daftarni iflos qildi.", words: ["لَوَّثَ"], answers: ["لَوَّثَ الْحِبْرُ الدَّفْتَرَ."] },
      { prompt: "Ruchka siyohni sarflaydi.", answers: ["يَسْتَهْلِكُ الْقَلَمُ الْحِبْرَ."] },
      { prompt: "Kecha ruchkam siyoh sizdirdi va sumkamni iflos qildi.", answers: ["سَرَّبَ قَلَمِي الْحِبْرَ أَمْسِ وَلَوَّثَ حَقِيبَتِي."] },
      { prompt: "Agar sharcha siyohni sarflab yuborsa, siyoh ruchka uchigacha yetib bormaydi.", answers: ["إِذَا اسْتَهْلَكَتِ الْكُرَةُ الْحِبْرَ لَا يَصِلُ الْحِبْرُ إِلَى رَأْسِ الْقَلَمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Hatto o'qituvchi (ayol) ham bilmaydi.", words: ["حَتَّى"], answers: ["حَتَّى الْمُعَلِّمَةُ لَا تَعْلَمُ."] },
      { prompt: "Fazogirlar havoda suzib yurishadi.", words: ["رُوَّادُ الْفَضَاءِ"], answers: ["يَطْفُو رُوَّادُ الْفَضَاءِ فِي الْجَوِّ."] },
      { prompt: "Hatto fazogirlar ham sharikli ruchkadan foydalanadilar.", words: ["حَتَّى", "رُوَّادُ الْفَضَاءِ"], answers: ["حَتَّى رُوَّادُ الْفَضَاءِ يَسْتَعْمِلُونَ الْقَلَمَ الْجَافَّ."] },
      { prompt: "Fazogirlar havoda suzib yurgan paytda ham yoza oladilar.", words: ["حَتَّى"], answers: ["يَسْتَطِيعُ رُوَّادُ الْفَضَاءِ الْكِتَابَةَ حَتَّى وَهُمْ يَطْفُونَ فِي الْجَوِّ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchkaning ixtirosi muhim.", words: ["اخْتِرَاعُ"], answers: ["اخْتِرَاعُ الْقَلَمِ مُهِمٌّ."] },
      { prompt: "Kim sharikli ruchkani ixtiro qildi?", answers: ["مَنِ اخْتَرَعَ الْقَلَمَ الْجَافَّ؟"] },
      { prompt: "Men otamni aldamayman.", answers: ["لَا أَحْتَالُ عَلَى وَالِدِي."] },
      { prompt: "U (erkak) o'qituvchini (ayol) aldadi.", words: ["احْتَالَ عَلَى"], answers: ["احْتَالَ عَلَى الْمُعَلِّمَةِ."] },
      { prompt: "Tom o'zini o'zi aldadi.", answers: ["احْتَالَ تُومْ عَلَى نَفْسِهِ."] },
      { prompt: "Sizlar (erkaklar) ota-onangizni aldashga uddaladingizlar.", answers: ["لَقَدِ اسْتَطَعْتُمْ أَنْ تَحْتَالُوا عَلَى وَالِدَيْكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Agar ruchka bu yerda bo'lsa, men uni olaman.", words: ["إِنْ كَانَ"], answers: ["إِنْ كَانَ الْقَلَمُ هُنَا آخُذُهُ."] },
      { prompt: "Qachonki men tayyor bo'lsam, sizlarga (erkaklar) aytaman.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا أَكُونُ مُسْتَعِدّاً أَقُولُ لَكُمْ."] },
      { prompt: "Agar xulqing (erkak) yaxshi bo'lsa, izoh yaxshi bo'ladi.", words: ["إِنْ كَانَ"], answers: ["إِنْ كَانَ سُلُوكُكَ جَيِّداً تَكُونُ الْمَلْحُوظَةُ جَيِّدَةً."] },
      { prompt: "Agar men ruchkani topa olmasam, menga yangisi kerak.", words: ["إِذَا كُنْتُ"], answers: ["إِذَا كُنْتُ لَا أَجِدُ الْقَلَمَ أُرِيدُ قَلَماً جَدِيداً."] },
      { prompt: "Agar bizning xulqimiz yaxshi bo'lsa, o'qituvchi (ayol) xursand bo'ladi.", words: ["إِنْ كَانَ"], answers: ["إِنْ كَانَ سُلُوكُنَا جَيِّداً تَفْرَحُ الْمُعَلِّمَةُ."] },
      { prompt: "Qachonki xulqing (erkak) yomon bo'lsa, o'qituvchi (ayol) daftarga yozadi.", words: ["عِنْدَمَا يَكُونُ"], answers: ["عِنْدَمَا يَكُونُ سُلُوكُكَ سَيِّئاً تَكْتُبُ الْمُعَلِّمَةُ فِي الدَّفْتَرِ."] },
      { prompt: "Agar siyoh bo'lmasa, ruchka yozmaydi.", answers: ["إِنْ لَمْ يَكُنْ هُنَاكَ حِبْرٌ لَا يَكْتُبُ الْقَلَمُ."] },
      { prompt: "Agar men yaxshi izoh ko'rmasam, xafa bo'laman.", words: ["إِذَا كُنْتُ"], answers: ["إِذَا كُنْتُ لَا أَرَى مَلْحُوظَةً جَيِّدَةً أَكُونُ حَزِيناً."] },
      { prompt: "Qachonki ular (erkaklar) yozishsa, siyoh sarflanadi.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا يَكْتُبُونَ يُسْتَهْلَكُ الْحِبْرُ."] },
      { prompt: "Qachonki o'qituvchi (ayol) yaxshi izoh yozsa, otam xursand bo'ladi.", words: ["عِنْدَمَا"], answers: ["عِنْدَمَا تَكْتُبُ الْمُعَلِّمَةُ مَلْحُوظَةً حَسَنَةً يَفْرَحُ وَالِدِي."] },
      { prompt: "Agar sharcha yo'qolsa, ruchka ishlamaydi va menga yangisi kerak bo'ladi.", answers: ["إِذَا ضَاعَتِ الْكُرَةُ لَا يَعْمَلُ الْقَلَمُ فَأَحْتَاجُ إِلَى جَدِيدٍ."] },
      { prompt: "Agar xulqimiz yaxshi bo'lmasa, daftarlarimizga yaxshi izoh yozilmaydi.", words: ["إِنْ"], answers: ["إِنْ لَمْ يَكُنْ سُلُوكُنَا جَيِّداً لَا تُكْتَبُ مَلْحُوظَةٌ حَسَنَةٌ عَلَى دَفَاتِرِنَا."] }
    ]
  },
  {
    instruction: "«لَوْ ... مَا كُنْتُ سَـ» qolipidan foydalaning (shaxsga qarab «كُنْتُ / كُنْتَ / كُنَّا / كَانَ» o'zgaradi): «agar ... bo'lganida, ...magan bo'lardim».",
    items: [
      { prompt: "Agar bilganimda, senga (erkak) yordam bermagan bo'lardim.", answers: ["لَوْ عَلِمْتُ مَا كُنْتُ سَأُسَاعِدُكَ."] },
      { prompt: "Agar sen (erkak) bilganingda, uni ko'tarmagan bo'lar eding.", answers: ["لَوْ عَلِمْتَ مَا كُنْتَ سَتَرْفَعُهُ."] },
      { prompt: "Agar bu ruchka yaxshi bo'lganida, men uni tuzatmagan bo'lardim.", answers: ["لَوْ كَانَ هَذَا الْقَلَمُ جَيِّداً مَا كُنْتُ سَأُصْلِحُهُ."] },
      { prompt: "Agar ruchkani topganimda, yangisini xohlamagan bo'lardim.", answers: ["لَوْ وَجَدْتُ الْقَلَمَ مَا كُنْتُ سَأُرِيدُ قَلَماً جَدِيداً."] },
      { prompt: "Agar ular (erkaklar) bu yerda bo'lganlarida, biz yordam so'ramagan bo'lardik.", answers: ["لَوْ كَانُوا هُنَا مَا كُنَّا سَنَحْتَاجُ إِلَى مُسَاعَدَةٍ."] },
      { prompt: "Agar o'qituvchi (ayol) bilganida, bizga yordam bermagan bo'lardi.", answers: ["لَوْ عَلِمَتِ الْمُعَلِّمَةُ مَا كَانَتْ سَتُسَاعِدُنَا."] },
      { prompt: "Agar sharcha yo'qolmaganida, biz yangi ruchka izlamagan bo'lardik.", answers: ["لَوْ لَمْ تَضِعِ الْكُرَةُ مَا كُنَّا سَنَبْحَثُ عَنْ قَلَمٍ جَدِيدٍ."] },
      { prompt: "Agar men buni yozganimda, otam bilmagan bo'lardi.", answers: ["لَوْ كَتَبْتُ هَذَا مَا كَانَ وَالِدِي سَيَعْلَمُ."] },
      { prompt: "Agar u (erkak) o'qituvchini (ayol) aldaganida, men unga ishonmagan bo'lardim.", answers: ["لَوِ احْتَالَ عَلَى الْمُعَلِّمَةِ مَا كُنْتُ سَأُصَدِّقُهُ."] },
      { prompt: "Agar sen (ayol) metall qidirgichni olib kelganingda, biz izlamagan bo'lardik.", answers: ["لَوْ أَحْضَرْتِ مُتَتَبِّعَ الْمَعَادِنِ مَا كُنَّا سَنَبْحَثُ."] },
      { prompt: "Agar sizlar (erkaklar) gaplashmaganingizda, o'qituvchi (ayol) daftarga yozmagan bo'lardi.", answers: ["لَوْ لَمْ تَتَحَدَّثُوا مَا كَانَتِ الْمُعَلِّمَةُ سَتَكْتُبُ فِي الدَّفْتَرِ."] },
      { prompt: "Agar biz u yerda bo'lganimizda, bu muammo yuz bermagan bo'lardi.", answers: ["لَوْ كُنَّا هُنَاكَ مَا كَانَتْ هَذِهِ الْمُشْكِلَةُ سَتَحْدُثُ."] },
      { prompt: "Agar men bu gaplarni yozmaganimda, o'qituvchi (ayol) daftarimga hech narsa yozmagan bo'lardi.", answers: ["لَوْ لَمْ أَكْتُبْ هَذِهِ الْجُمَلَ مَا كَانَتِ الْمُعَلِّمَةُ سَتَكْتُبُ شَيْئاً فِي دَفْتَرِي."] },
      { prompt: "Agar sharikli ruchka oldinroq ixtiro qilinganida, odamlar ruchkani siyohga botirmagan bo'lardilar.", answers: ["لَوْ تَمَّ اخْتِرَاعُ الْقَلَمِ الْجَافِّ قَبْلَ ذَلِكَ مَا كَانَ الْبَشَرُ سَيَغْمِسُونَ الْقَلَمَ فِي الْحِبْرِ."] }
    ]
  },
  {
    items: [
      { prompt: "Daftarda yaxshi izoh bor.", words: ["مَلْحُوظَةٌ"], answers: ["فِي الدَّفْتَرِ مَلْحُوظَةٌ حَسَنَةٌ."] },
      { prompt: "O'qituvchi (ayol) daftarimga izoh yozdi.", answers: ["كَتَبَتِ الْمُعَلِّمَةُ مَلْحُوظَةً فِي دَفْتَرِي."] },
      { prompt: "Men ruchkani tuzata oldim.", answers: ["اسْتَطَعْتُ أَنْ أُصْلِحَ الْقَلَمَ."] },
      { prompt: "Biz sharchani topishga uddaladik.", answers: ["اسْتَطَعْنَا أَنْ نَجِدَ الْكُرَةَ."] },
      { prompt: "Sen (erkak) o'qituvchini (ayol) aldashga uddaladingmi?", answers: ["هَلِ اسْتَطَعْتَ أَنْ تَحْتَالَ عَلَى الْمُعَلِّمَةِ؟"] },
      { prompt: "Siz ikkovingiz sharchani topishga uddaladingiz, lekin ruchkani tuzata olmadingiz.", answers: ["لَقَدِ اسْتَطَعْتُمَا أَنْ تَجِدَا الْكُرَةَ وَلَكِنْ لَمْ تَسْتَطِيعَا أَنْ تُصْلِحَا الْقَلَمَ."] }
    ]
  },
  {
    items: [
      { prompt: "Qara (erkak), ruchka stol ustida.", words: ["انْظُرْ"], answers: ["انْظُرْ، الْقَلَمُ عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Qani, bizga yordam ber (erkak).", words: ["هَيَّا", "سَاعِدْنَا"], answers: ["هَيَّا سَاعِدْنَا."] },
      { prompt: "Men senga (erkak) yordam berdim.", answers: ["سَاعَدْتُكَ."] },
      { prompt: "Kecha o'qituvchi (ayol) bizga yordam berdi.", answers: ["سَاعَدَتْنَا الْمُعَلِّمَةُ أَمْسِ."] },
      { prompt: "Menga yordam ber (erkak) va oxirida bir nechta so'z qo'sh.", words: ["أَضِفْ"], answers: ["سَاعِدْنِي وَأَضِفْ فِي النِّهَايَةِ بَعْضَ الْكَلِمَاتِ."] },
      { prompt: "Qani, qara (erkak) va ruchkani tuzatishda menga yordam ber.", words: ["هَيَّا", "انْظُرْ"], answers: ["هَيَّا انْظُرْ وَسَاعِدْنِي فِي إِصْلَاحِ الْقَلَمِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ruchka teskari.", words: ["مَقْلُوبٌ"], answers: ["الْقَلَمُ مَقْلُوبٌ."] },
      { prompt: "Biz devorlarga yozmaymiz.", words: ["الْجُدْرَانِ"], answers: ["لَا نَكْتُبُ عَلَى الْجُدْرَانِ."] },
      { prompt: "Men ruchkani teskari qildim.", answers: ["جَعَلْتُ الْقَلَمَ مَقْلُوباً."] },
      { prompt: "Devorlarda qoralamalar bor.", answers: ["عَلَى الْجُدْرَانِ خَرْبَشَاتٌ."] },
      { prompt: "Ruchka yaxshi, ammo sen (erkak) u bilan devorlarga yoza olmaysan.", words: ["غَيْرَ أَنَّ"], answers: ["الْقَلَمُ جَيِّدٌ غَيْرَ أَنَّكَ لَا تَسْتَطِيعُ بِهِ الْكِتَابَةَ عَلَى الْجُدْرَانِ."] },
      { prompt: "Agar ruchka uzoq vaqt teskari tursa, yoza olmaydi.", answers: ["إِذَا كَانَ الْقَلَمُ مَقْلُوباً مُدَّةً طَوِيلَةً لَا يَسْتَطِيعُ الْكِتَابَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu xonada stol bor.", answers: ["فِي هَذِهِ الْغُرْفَةِ مِنْضَدَةٌ."] },
      { prompt: "Sumka stol ustida.", answers: ["الْحَقِيبَةُ عَلَى الْمِنْضَدَةِ."] },
      { prompt: "Ruchka uchi kichik.", answers: ["رَأْسُ الْقَلَمِ صَغِيرٌ."] },
      { prompt: "Bu yagona qizil ruchka.", answers: ["هَذَا هُوَ الْقَلَمُ الْأَحْمَرُ الْوَحِيدُ."] },
      { prompt: "Bu o'quvchining muammosi.", answers: ["هَذِهِ مُشْكِلَةُ الطَّالِبِ."] },
      { prompt: "O'quvchi sharchani sumkasidan chiqardi.", answers: ["أَخْرَجَ الطَّالِبُ الْكُرَةَ مِنْ حَقِيبَتِهِ."] }
    ]
  }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}