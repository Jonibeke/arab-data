const mashq = [
  {
    items: [
      { prompt: "Bu qulf.", words: ["قُفْلٌ"], answers: ["هَذَا قُفْلٌ."] },
      { prompt: "Qulf sumkada.", answers: ["الْقُفْلُ فِي الْحَقِيبَةِ."] },
      { prompt: "Bu kombinatsiyali qulf.", words: ["قُفْلٌ تَوَافُقِيٌّ"], answers: ["هَذَا قُفْلٌ تَوَافُقِيٌّ."] },
      { prompt: "Men kombinatsiyali qulfni ko'raman.", answers: ["أَرَى الْقُفْلَ التَّوَافُقِيَّ."] },
      { prompt: "Tomning kombinatsiyali qulfi yangi.", answers: ["قُفْلُ تُوم التَّوَافُقِيُّ جَدِيدٌ."] },
      { prompt: "Bu qulflar.", words: ["أَقْفَالٌ"], answers: ["هَذِهِ أَقْفَالٌ."] },
      { prompt: "Menda ko'p qulflar bor.", answers: ["لَدَيَّ أَقْفَالٌ كَثِيرَةٌ."] },
      { prompt: "Kombinatsiyali qulflar oddiy emas.", answers: ["الْأَقْفَالُ التَّوَافُقِيَّةُ لَيْسَتْ بَسِيطَةً."] }
    ]
  },
  {
    items: [
      { prompt: "Men sumka bilan yashirindim.", answers: ["تَخَفَّيْتُ بِحَقِيبَةٍ."] },
      { prompt: "Tom (erkak) soyabon bilan yashirindi.", answers: ["تَخَفَّى تُوم بِمِظَلَّةٍ."] },
      { prompt: "Sizlar (ko'plik) nima bilan yashirindingizlar?", words: ["بِمَاذَا"], answers: ["بِمَاذَا تَخَفَّيْتُمْ؟"] },
      { prompt: "Sen (erkak) nima bilan yashirinding?", answers: ["بِمَاذَا تَخَفَّيْتَ؟"] },
      { prompt: "Sen (ayol) nima bilan yashirinding?", answers: ["بِمَاذَا تَخَفَّيْتِ؟"] },
      { prompt: "Ular (erkaklar) nima bilan yashirinishdi?", answers: ["بِمَاذَا تَخَفَّوْا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Seni (erkak) topaman.", words: ["سَأَجِدُكَ"], answers: ["سَأَجِدُكَ."] },
      { prompt: "Seni (ayol) topaman.", answers: ["سَأَجِدُكِ."] },
      { prompt: "Sizlarni (ko'plik) topaman.", answers: ["سَأَجِدُكُمْ."] },
      { prompt: "Uni (erkak) topaman.", answers: ["سَأَجِدُهُ."] },
      { prompt: "Sen (erkak) meni topasan.", answers: ["سَتَجِدُنِي."] },
      { prompt: "Biz seni (erkak) topamiz.", answers: ["سَنَجِدُكَ."] },
      { prompt: "Tom (erkak) bizni topadi.", answers: ["سَيَجِدُنَا تُوم."] },
      { prompt: "Ertaga ular (erkaklar) seni (ayol) topa olishmaydi.", answers: ["لَنْ يَجِدُوكِ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu adolatdan emas.", words: ["عَدْلًا"], answers: ["هَذَا لَيْسَ عَدْلًا."] },
      { prompt: "Bu yerda adolat yo'q.", answers: ["لَا عَدْلَ هُنَا."] },
      { prompt: "Sen (erkak) meni ko'rding.", words: ["رَأَيْتَنِي"], answers: ["لَقَدْ رَأَيْتَنِي."] },
      { prompt: "Sen (ayol) meni ko'rding.", answers: ["لَقَدْ رَأَيْتِنِي."] },
      { prompt: "Tom (erkak) bizni ko'rdi.", answers: ["لَقَدْ رَآنَا تُوم."] },
      { prompt: "Bu adolatdan emas, chunki sen (erkak) meni ko'rding.", answers: ["هَذَا لَيْسَ عَدْلًا لِأَنَّكَ رَأَيْتَنِي."] }
    ]
  },
  {
    items: [
      { prompt: "Qani, yana boshidan o'ynaylik.", words: ["نُعِيدُ الْكَرَّةَ"], answers: ["دَعْنَا نُعِيدُ الْكَرَّةَ."] },
      { prompt: "Qani, o'ynaylik.", answers: ["دَعْنَا نَلْعَبُ."] },
      { prompt: "Qani, shu yerda kutaylik.", answers: ["دَعْنَا نَنْتَظِرُ هُنَا."] },
      { prompt: "Qani, qulfni ochaylik.", answers: ["دَعْنَا نَفْتَحُ الْقُفْلَ."] },
      { prompt: "Qo'y (erkak), men yana boshidan o'ynayman.", answers: ["دَعْنِي أُعِيدُ الْكَرَّةَ."] },
      { prompt: "Qo'yinglar, biz yana boshidan o'ynaymiz.", answers: ["دَعُونَا نُعِيدُ الْكَرَّةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yangi o'yinchoq.", words: ["جَدِيدَةٌ"], answers: ["هَذِهِ لُعْبَةٌ جَدِيدَةٌ."] },
      { prompt: "Menda yangi qulf bor.", answers: ["لَدَيَّ قُفْلٌ جَدِيدٌ."] },
      { prompt: "Men bekinmachoq o'ynayman.", words: ["الْغُمَّيْضَةَ"], answers: ["أَلْعَبُ الْغُمَّيْضَةَ."] },
      { prompt: "Sen (erkak) bekinmachoq o'ynaysanmi?", answers: ["هَلْ تَلْعَبُ الْغُمَّيْضَةَ؟"] },
      { prompt: "Ular (erkaklar) bekinmachoq o'ynashmayapti.", answers: ["لَا يَلْعَبُونَ الْغُمَّيْضَةَ."] },
      { prompt: "Sen (erkak) mendan o'ynashimni xohlaysanmi?", answers: ["هَلْ تُرِيدُنِي أَنْ أَلْعَبَ؟"] },
      { prompt: "Tom (erkak) mendan yangi o'yinchoq olib kelishimni xohlaydi.", answers: ["يُرِيدُنِي تُوم أَنْ أُحْضِرَ لُعْبَةً جَدِيدَةً."] },
      { prompt: "Men sendan (erkak) men bilan bekinmachoq o'ynashingni xohlayman.", answers: ["أُرِيدُكَ أَنْ تَلْعَبَ الْغُمَّيْضَةَ مَعِي."] },
      { prompt: "Sizlar (ko'plik) mendan bekinmachoq o'ynashimni xohlaysizlarmi?", answers: ["هَلْ تُرِيدُونِي أَنْ أَلْعَبَ الْغُمَّيْضَةَ؟"] },
      { prompt: "Ular (erkaklar) bizdan yangi o'yin o'ynashimizni xohlamaydi.", answers: ["لَا يُرِيدُونَنَا أَنْ نَلْعَبَ لُعْبَةً جَدِيدَةً."] },
      { prompt: "Sen (erkak) mendan Nolik bilan o'ynashimni xohlaysanmi, holbuki menda yangi qulf bor, men u bilan o'ynayman?", answers: ["هَلْ تُرِيدُنِي أَنْ أَلْعَبَ مَعَ نُولِيكْ وَأَنَا لَدَيَّ قُفْلٌ جَدِيدٌ أَلْعَبُ بِهِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "O'yinchoq qayerda? Men uni xonada ko'rmayapman.", words: ["أَرَاهَا"], answers: ["أَيْنَ اللُّعْبَةُ؟ لَا أَرَاهَا فِي الْغُرْفَةِ."] },
      { prompt: "Sumka qayerda? U shu yerda.", words: ["هِيَ"], answers: ["أَيْنَ الْحَقِيبَةُ؟ هِيَ هُنَا."] },
      { prompt: "Sumka? Men uni ko'rdim.", answers: ["الْحَقِيبَةُ؟ رَأَيْتُهَا."] },
      { prompt: "Tom (erkak) o'yinchoqni sumkada ko'radi.", answers: ["يَرَى تُوم اللُّعْبَةَ فِي الْحَقِيبَةِ."] },
      { prompt: "Sen (erkak) o'yinchoqni ko'rdingmi? Men uni topdim.", answers: ["هَلْ رَأَيْتَ اللُّعْبَةَ؟ وَجَدْتُهَا."] },
      { prompt: "Men sumkani ko'rmayapman, sen (ayol) uni ko'ryapsanmi?", answers: ["لَا أَرَى الْحَقِيبَةَ فَهَلْ تَرَيْنَهَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men maktabdaman.", words: ["الْمَدْرَسَةِ"], answers: ["أَنَا فِي الْمَدْرَسَةِ."] },
      { prompt: "Men maktabga bordim.", answers: ["ذَهَبْتُ إِلَى الْمَدْرَسَةِ."] },
      { prompt: "Men o'yinchoqni o'zim bilan maktabga olib bordim.", words: ["مَعِي"], answers: ["أَخَذْتُ اللُّعْبَةَ مَعِي إِلَى الْمَدْرَسَةِ."] },
      { prompt: "Sen (erkak) sumkani o'zing bilan olib bording.", answers: ["أَخَذْتَ الْحَقِيبَةَ مَعَكَ."] },
      { prompt: "Tom (erkak) o'yinchoqni o'zi bilan olib bordi.", answers: ["أَخَذَ تُوم اللُّعْبَةَ مَعَهُ."] },
      { prompt: "Chunki men sumkani o'zim bilan olib bordim.", answers: ["لِأَنِّي أَخَذْتُ الْحَقِيبَةَ مَعِي."] },
      { prompt: "Chunki sen (ayol) o'yinchoqni o'zing bilan olib bording.", answers: ["لِأَنَّكِ أَخَذْتِ اللُّعْبَةَ مَعَكِ."] },
      { prompt: "Biz ular (erkaklar) bilan maktabga bormadik, chunki ular uyda qolishdi.", answers: ["لَمْ نَذْهَبْ مَعَهُمْ إِلَى الْمَدْرَسَةِ لِأَنَّهُمْ بَقُوا فِي الْبَيْتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'yinchoq bilan maqtanaman.", words: ["أَتَبَاهَى"], answers: ["أَتَبَاهَى بِاللُّعْبَةِ."] },
      { prompt: "Sen (erkak) qulfing bilan maqtanasan.", answers: ["تَتَبَاهَى بِقُفْلِكَ."] },
      { prompt: "Tom (erkak) yangi o'yinchoq bilan maqtanadi.", answers: ["يَتَبَاهَى تُوم بِلُعْبَةٍ جَدِيدَةٍ."] },
      { prompt: "Men maqtanish uchun keldim.", words: ["لِأَتَبَاهَى"], answers: ["أَتَيْتُ لِأَتَبَاهَى."] },
      { prompt: "Biz o'yinchoq bilan maqtanish uchun uni olib keldik.", words: ["لِنَتَبَاهَى"], answers: ["أَحْضَرْنَا اللُّعْبَةَ لِنَتَبَاهَى بِهَا."] },
      { prompt: "Sen (ayol) sumka bilan maqtanish uchun uni olib bording.", answers: ["أَخَذْتِ الْحَقِيبَةَ لِتَتَبَاهَيْ بِهَا."] },
      { prompt: "Ular (erkaklar) bu bilan maqtanishmaydi.", answers: ["لَا يَتَبَاهَوْنَ بِهَذَا."] },
      { prompt: "Ular (erkaklar) maqtanish uchun kelishmadi.", answers: ["لَمْ يَأْتُوا لِيَتَبَاهَوْا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu zo'r (erkak).", words: ["مُذْهِلٌ"], answers: ["هَذَا مُذْهِلٌ."] },
      { prompt: "Bu o'yinchoq ajoyib.", words: ["رَائِعَةٌ"], answers: ["هَذِهِ اللُّعْبَةُ رَائِعَةٌ."] },
      { prompt: "Qulf ajoyib.", answers: ["الْقُفْلُ رَائِعٌ."] },
      { prompt: "Zo'r! Bu yangi o'yinchoq ajoyib ekan.", answers: ["مُذْهِلٌ، هَذِهِ اللُّعْبَةُ الْجَدِيدَةُ رَائِعَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "O'yinchoqni sinab ko'rsam bo'ladimi?", words: ["تَجْرِبَةَ"], answers: ["هَلْ أَسْتَطِيعُ تَجْرِبَةَ اللُّعْبَةِ؟"] },
      { prompt: "Qulfni sinab ko'rsam bo'ladimi?", answers: ["هَلْ أَسْتَطِيعُ تَجْرِبَةَ الْقُفْلِ؟"] },
      { prompt: "Iltimos, rozi bo'l (erkak).", words: ["وَافِقْ"], answers: ["أَرْجُوكَ وَافِقْ."] },
      { prompt: "Iltimos, rozi bo'l (ayol).", answers: ["أَرْجُوكِ وَافِقِي."] },
      { prompt: "Iltimos, rozi bo'linglar.", answers: ["أَرْجُوكُمْ وَافِقُوا."] },
      { prompt: "Tom, qulfni sinab ko'rsam bo'ladimi? Iltimos, rozi bo'l.", answers: ["يَا تُوم هَلْ أَسْتَطِيعُ تَجْرِبَةَ الْقُفْلِ؟ أَرْجُوكَ وَافِقْ."] }
    ]
  },
  {
    items: [
      { prompt: "Men hali tugatganim yo'q.", words: ["بَعْدُ"], answers: ["لَمْ أَنْتَهِ بَعْدُ."] },
      { prompt: "Men o'ynab bo'lganim yo'q.", words: ["لَمْ أَنْتَهِ"], answers: ["لَمْ أَنْتَهِ مِنَ اللَّعِبِ بَعْدُ."] },
      { prompt: "Biz hali o'ynab bo'lmadik.", answers: ["لَمْ نَنْتَهِ مِنَ اللَّعِبِ بَعْدُ."] },
      { prompt: "Tom (erkak) hali uy vazifasini tugatmadi.", answers: ["لَمْ يَنْتَهِ تُوم مِنَ الْفُرُوضِ بَعْدُ."] },
      { prompt: "Sen (erkak) hali o'ynab bo'lmadingmi?", answers: ["أَلَمْ تَنْتَهِ مِنَ اللَّعِبِ بَعْدُ؟"] },
      { prompt: "Sen (ayol) hali o'ynab bo'lganing yo'q.", answers: ["لَمْ تَنْتَهِي مِنَ اللَّعِبِ بَعْدُ."] },
      { prompt: "Ular (erkaklar) hali o'yinchoq bilan o'ynab bo'lishmadi.", answers: ["لَمْ يَنْتَهُوا مِنَ اللَّعِبِ بِاللُّعْبَةِ بَعْدُ."] },
      { prompt: "Men o'yinchoq bilan hali o'ynab bo'lganim yo'q, shuning uchun uni senga bermayman.", answers: ["لَمْ أَنْتَهِ مِنَ اللَّعِبِ بِاللُّعْبَةِ بَعْدُ لِذَلِكَ لَنْ أُعْطِيَهَا لَكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Mendan hech narsa so'rama (erkak).", words: ["إِيَّاكَ"], answers: ["إِيَّاكَ أَنْ تَطْلُبَ إِلَيَّ شَيْئًا."] },
      { prompt: "Mendan hech narsa so'rama (ayol).", answers: ["إِيَّاكِ أَنْ تَطْلُبِي إِلَيَّ شَيْئًا."] },
      { prompt: "Mendan hech narsa so'ramanglar.", answers: ["إِيَّاكُمْ أَنْ تَطْلُبُوا إِلَيَّ شَيْئًا."] },
      { prompt: "Bundan keyin kelma (erkak).", words: ["بَعْدَ الْآنِ"], answers: ["إِيَّاكَ أَنْ تَأْتِيَ بَعْدَ الْآنِ."] },
      { prompt: "Bundan keyin qulfni olma (erkak).", answers: ["إِيَّاكَ أَنْ تَأْخُذَ الْقُفْلَ بَعْدَ الْآنِ."] },
      { prompt: "Tom (erkak) bundan keyin mendan hech narsa so'ramaydi.", answers: ["لَنْ يَطْلُبَ تُوم إِلَيَّ شَيْئًا بَعْدَ الْآنِ."] },
      { prompt: "Bundan keyin men hech narsa so'ramayman.", answers: ["لَنْ أَطْلُبَ شَيْئًا بَعْدَ الْآنِ."] },
      { prompt: "Kecha men sendan (erkak) qulfni so'radim.", answers: ["طَلَبْتُ إِلَيْكَ الْقُفْلَ أَمْسِ."] },
      { prompt: "Bundan keyin o'yinchoq haqida mendan hech narsa so'rama (erkak), tushundingmi?", answers: ["إِيَّاكَ أَنْ تَطْلُبَ إِلَيَّ شَيْئًا عَنِ اللُّعْبَةِ بَعْدَ الْآنِ، فَهِمْتَ؟"] },
      { prompt: "Bundan keyin qulfni ham, o'yinchoqni ham mendan so'rama (ayol), tushundingmi?", answers: ["إِيَّاكِ أَنْ تَطْلُبِي إِلَيَّ الْقُفْلَ أَوِ اللُّعْبَةَ بَعْدَ الْآنِ، فَهِمْتِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu uchta qulf.", words: ["ثَلَاثَةُ"], answers: ["هَذِهِ ثَلَاثَةُ أَقْفَالٍ."] },
      { prompt: "Menda to'rtta qulf bor.", words: ["أَرْبَعَةُ"], answers: ["لَدَيَّ أَرْبَعَةُ أَقْفَالٍ."] },
      { prompt: "Beshta disk bor.", words: ["خَمْسَةُ"], answers: ["هُنَاكَ خَمْسَةُ أَقْرَاصٍ."] },
      { prompt: "Balki u shu yerda.", words: ["رُبَّمَا"], answers: ["رُبَّمَا هُوَ هُنَا."] },
      { prompt: "Balki Tom (erkak) kelgan.", answers: ["رُبَّمَا حَضَرَ تُوم."] },
      { prompt: "Bir daqiqa, bu sening qulfingmi?", words: ["لَحْظَةً"], answers: ["لَحْظَةً، هَلْ هَذَا قُفْلُكَ؟"] },
      { prompt: "U uchtami yoki beshtami?", answers: ["هَلْ هُوَ ثَلَاثَةٌ أَمْ خَمْسَةٌ؟"] },
      { prompt: "Bir daqiqa, to'rtta edimi yoki beshta?", answers: ["لَحْظَةً، هَلْ كَانَ أَرْبَعَةً أَمْ خَمْسَةً؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu kod.", words: ["رَمْزٌ"], answers: ["هَذَا رَمْزٌ."] },
      { prompt: "Men kodni unutdim.", words: ["نَسِيتُ"], answers: ["نَسِيتُ الرَّمْزَ."] },
      { prompt: "Sen (erkak) kodni unutding.", answers: ["نَسِيتَ الرَّمْزَ."] },
      { prompt: "Tom (erkak) qulfning kodini unutdi.", answers: ["نَسِيَ تُوم رَمْزَ الْقُفْلِ."] },
      { prompt: "Sen (ayol) nimani unutding?", answers: ["مَاذَا نَسِيتِ؟"] },
      { prompt: "Siz (ko'plik) qulfning kodini unutdingizlarmi?", answers: ["هَلْ نَسِيتُمْ رَمْزَ الْقُفْلِ؟"] },
      { prompt: "Biz kodni unutmadik.", answers: ["لَمْ نَنْسَ الرَّمْزَ."] },
      { prompt: "Ertaga men kodni unutmayman.", answers: ["لَنْ أَنْسَى الرَّمْزَ غَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening uy vazifalarim.", words: ["فُرُوضِي"], answers: ["هَذِهِ فُرُوضِي."] },
      { prompt: "Men uy vazifamni tugataman.", answers: ["سَأُنْهِي فُرُوضِي."] },
      { prompt: "Sen (erkak) uy vazifangni tugatding.", answers: ["أَنْهَيْتَ فُرُوضَكَ."] },
      { prompt: "Sen (ayol) uy vazifangni tugatding.", answers: ["أَنْهَيْتِ فُرُوضَكِ."] },
      { prompt: "Men uy vazifamni tugata olmayman.", words: ["إِنْهَاءَ"], answers: ["لَنْ أَسْتَطِيعَ إِنْهَاءَ فُرُوضِي."] },
      { prompt: "Biz uy vazifamizni tugata olmaymiz.", answers: ["لَنْ نَسْتَطِيعَ إِنْهَاءَ فُرُوضِنَا."] },
      { prompt: "Tom (erkak) uy vazifasini tugata olmaydi.", answers: ["لَنْ يَسْتَطِيعَ تُوم إِنْهَاءَ فُرُوضِهِ."] },
      { prompt: "Menda qulf yo'q, shuning uchun uy vazifamni tugata olmayman.", words: ["وَلِذَا"], answers: ["لَيْسَ لَدَيَّ قُفْلٌ وَلِذَا لَنْ أَسْتَطِيعَ إِنْهَاءَ فُرُوضِي."] },
      { prompt: "Men sumkaning kodini unutdim, shuning uchun o'yinchoqni topa olmayman.", answers: ["لَقَدْ نَسِيتُ رَمْزَ الْحَقِيبَةِ وَلِذَا لَنْ أَسْتَطِيعَ إِيجَادَ اللُّعْبَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mavzu.", words: ["مَوْضُوعٌ"], answers: ["هَذَا مَوْضُوعٌ."] },
      { prompt: "Mavzu ichkarida.", answers: ["الْمَوْضُوعُ فِي الدَّاخِلِ."] },
      { prompt: "Hamma narsa ichkarida.", answers: ["كُلُّ شَيْءٍ فِي الدَّاخِلِ."] },
      { prompt: "Men tugatishim kerak bo'lgan mavzu ichkarida.", answers: ["الْمَوْضُوعُ الَّذِي عَلَيَّ إِنْهَاؤُهُ فِي الدَّاخِلِ."] },
      { prompt: "Tugatishim kerak bo'lgan hamma narsa ichkarida.", words: ["كُلُّ مَا"], answers: ["كُلُّ مَا عَلَيَّ إِنْهَاؤُهُ فِي الدَّاخِلِ."] },
      { prompt: "Sen (erkak) tugatishing kerak bo'lgan hamma narsa sumkada.", answers: ["كُلُّ مَا عَلَيْكَ إِنْهَاؤُهُ فِي الْحَقِيبَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men u yerga kiraman.", answers: ["أَدْخُلُ إِلَى هُنَاكَ."] },
      { prompt: "Tom (erkak) xonaga kirdi.", words: ["دَخَلَ"], answers: ["دَخَلَ تُوم الْغُرْفَةَ."] },
      { prompt: "Sen (erkak) maktabga kirding.", answers: ["دَخَلْتَ الْمَدْرَسَةَ."] },
      { prompt: "Urinib ko'rma (erkak).", words: ["تُحَاوِلْ"], answers: ["لَا تُحَاوِلْ."] },
      { prompt: "Aslo urinib ko'rma (erkak).", words: ["أَبَدًا"], answers: ["لَا تُحَاوِلْ أَبَدًا."] },
      { prompt: "Sen (ayol) qulfni ochishga urindingmi?", answers: ["هَلْ حَاوَلْتِ فَتْحَ الْقُفْلِ؟"] },
      { prompt: "Men u yerga hech qachon kirmayman.", answers: ["لَنْ أَدْخُلَ إِلَى هُنَاكَ أَبَدًا."] },
      { prompt: "Sizlarga (ko'plik) yordam berish uchun xonaga kirmayman.", answers: ["لَنْ أَدْخُلَ الْغُرْفَةَ لِمُسَاعَدَتِكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) xavotirli.", words: ["مُنْزَعِجٌ"], answers: ["تُوم مُنْزَعِجٌ."] },
      { prompt: "Simka (ayol) xavotirli.", answers: ["سِيمْكَا مُنْزَعِجَةٌ."] },
      { prompt: "Tom (erkak) xavotirli ko'rinadi.", words: ["يَبْدُو"], answers: ["يَبْدُو تُوم مُنْزَعِجًا."] },
      { prompt: "Nega xavotirli ko'rinyapsan (erkak)?", words: ["تَبْدُو"], answers: ["لِمَاذَا تَبْدُو مُنْزَعِجًا؟"] },
      { prompt: "Nega xavotirli ko'rinyapsan (ayol)?", answers: ["لِمَاذَا تَبْدِينَ مُنْزَعِجَةً؟"] },
      { prompt: "Siz (ko'plik) xavotirli ko'rinmayapsizlar.", answers: ["لَا تَبْدُونَ مُنْزَعِجِينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men qulfni ochaman.", words: ["أَفْتَحُ"], answers: ["أَفْتَحُ الْقُفْلَ."] },
      { prompt: "Tom (erkak) sumkani ochdi.", answers: ["فَتَحَ تُوم الْحَقِيبَةَ."] },
      { prompt: "Biz qulfni ochamiz.", answers: ["سَنَفْتَحُ الْقُفْلَ."] },
      { prompt: "Men qulflarga oid hamma narsani bilaman.", words: ["كُلَّ مَا يَتَعَلَّقُ"], answers: ["أَعْرِفُ كُلَّ مَا يَتَعَلَّقُ بِالْأَقْفَالِ."] },
      { prompt: "Tom (erkak) kodlarga oid hamma narsani biladi.", answers: ["يَعْرِفُ تُوم كُلَّ مَا يَتَعَلَّقُ بِالرُّمُوزِ."] },
      { prompt: "Sen (ayol) maktabga oid hamma narsani bilasan.", answers: ["تَعْرِفِينَ كُلَّ مَا يَتَعَلَّقُ بِالْمَدْرَسَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu disk.", words: ["قُرْصٌ"], answers: ["هَذَا قُرْصٌ."] },
      { prompt: "Disklar qulfda.", answers: ["الْأَقْرَاصُ فِي الْقُفْلِ."] },
      { prompt: "Disklarda raqamlar bor.", answers: ["عَلَى الْأَقْرَاصِ أَرْقَامٌ."] },
      { prompt: "Qulf disklardan tashkil topgan.", words: ["يَتَكَوَّنُ"], answers: ["يَتَكَوَّنُ الْقُفْلُ مِنْ أَقْرَاصٍ."] },
      { prompt: "Kod raqamlardan tashkil topgan.", answers: ["يَتَكَوَّنُ الرَّمْزُ مِنْ أَرْقَامٍ."] },
      { prompt: "Bu qulf beshta diskdan tashkil topmagan.", answers: ["لَا يَتَكَوَّنُ هَذَا الْقُفْلُ مِنْ خَمْسَةِ أَقْرَاصٍ."] },
      { prompt: "Oddiy kombinatsiyali qulf uchta diskdan tashkil topgan.", answers: ["يَتَكَوَّنُ الْقُفْلُ التَّوَافُقِيُّ الْبَسِيطُ مِنْ ثَلَاثَةِ أَقْرَاصٍ."] },
      { prompt: "Qulf ustida raqamlar bo'lgan disklardan tashkil topadi.", answers: ["يَتَكَوَّنُ الْقُفْلُ مِنْ أَقْرَاصٍ عَلَيْهَا أَرْقَامٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu teshik.", words: ["حُفْرَةٌ"], answers: ["هَذِهِ حُفْرَةٌ."] },
      { prompt: "Bu tirqish.", words: ["شَقٌّ"], answers: ["هَذَا شَقٌّ."] },
      { prompt: "Teshik diskning markazida.", words: ["وَسَطِ"], answers: ["الْحُفْرَةُ فِي وَسَطِ الْقُرْصِ."] },
      { prompt: "Diskning markazida teshik bor.", answers: ["فِي وَسَطِ الْقُرْصِ حُفْرَةٌ."] },
      { prompt: "Teshikda tirqish bor.", answers: ["لِلْحُفْرَةِ شَقٌّ."] },
      { prompt: "Har bir diskning markazida tirqishli teshik bor.", answers: ["فِي وَسَطِ كُلِّ قُرْصٍ حُفْرَةٌ لَهَا شَقٌّ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bir qator.", words: ["صَفٌّ وَاحِدٌ"], answers: ["هَذَا صَفٌّ وَاحِدٌ."] },
      { prompt: "Disklar bir qatorda.", answers: ["الْأَقْرَاصُ عَلَى صَفٍّ وَاحِدٍ."] },
      { prompt: "Tirqishlar bir qatorda.", answers: ["الشُّقُوقُ عَلَى صَفٍّ وَاحِدٍ."] },
      { prompt: "Hamma disklar joylashadi.", words: ["تَتَوَضَّعُ"], answers: ["تَتَوَضَّعُ جَمِيعُ الْأَقْرَاصِ."] },
      { prompt: "Biz disklarni shunday joylashtiramizki, tirqishlar bir qatorda bo'ladi.", words: ["بِحَيْثُ"], answers: ["نَضَعُ الْأَقْرَاصَ بِحَيْثُ تَكُونُ الشُّقُوقُ عَلَى صَفٍّ وَاحِدٍ."] },
      { prompt: "Sen (erkak) disklarni shunday joylashtirasanki, teshiklar bir qatorda bo'ladi.", answers: ["تَضَعُ الْأَقْرَاصَ بِحَيْثُ تَكُونُ الْحُفَرُ عَلَى صَفٍّ وَاحِدٍ."] },
      { prompt: "Hamma disklar shunday joylashadiki, raqamlar bir qatorda bo'ladi.", answers: ["تَتَوَضَّعُ جَمِيعُ الْأَقْرَاصِ بِحَيْثُ تَكُونُ الْأَرْقَامُ عَلَى صَفٍّ وَاحِدٍ."] },
      { prompt: "Tirqishlarni bir qatorga keltirish uchun disklarni aylantiringlar.", answers: ["وَلِوَضْعِ الشُّقُوقِ عَلَى صَفٍّ وَاحِدٍ دَوِّرُوا الْأَقْرَاصَ."] },
      { prompt: "Barcha disklar shunday joylashganda, ularning teshiklari bir qatorda bo'lib, qulf ochiladi.", answers: ["عِنْدَمَا تَتَوَضَّعُ جَمِيعُ الْأَقْرَاصِ بِحَيْثُ تَكُونُ حُفَرُهَا عَلَى صَفٍّ وَاحِدٍ يُفْتَحُ الْقُفْلُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qulfning tili.", words: ["مِسْمَارُ الْقُفْلِ"], answers: ["هَذَا مِسْمَارُ الْقُفْلِ."] },
      { prompt: "Qulfning tili sirg'anadi.", words: ["يَنْزَلِقُ"], answers: ["يَنْزَلِقُ مِسْمَارُ الْقُفْلِ."] },
      { prompt: "Qulfning tili sirg'anmaydi.", answers: ["لَا يَنْزَلِقُ مِسْمَارُ الْقُفْلِ."] },
      { prompt: "Bola bemalol o'ynaydi.", words: ["بِحُرِّيَّةٍ"], answers: ["يَلْعَبُ الْوَلَدُ بِحُرِّيَّةٍ."] },
      { prompt: "Qulfning tili bemalol sirg'anadi.", answers: ["يَنْزَلِقُ مِسْمَارُ الْقُفْلِ بِحُرِّيَّةٍ."] },
      { prompt: "Disklar to'g'ri joylashganda qulfning tili bemalol sirg'anadi.", answers: ["عِنْدَمَا تَتَوَضَّعُ الْأَقْرَاصُ جَيِّدًا يَنْزَلِقُ مِسْمَارُ الْقُفْلِ بِحُرِّيَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Diskni aylantir (erkak).", words: ["دَوِّرِ"], answers: ["دَوِّرِ الْقُرْصَ."] },
      { prompt: "Disklarni aylantiringlar.", words: ["دَوِّرُوا"], answers: ["دَوِّرُوا الْأَقْرَاصَ."] },
      { prompt: "Disklarni kod bo'yicha aylantiringlar.", words: ["عَلَى الرَّمْزِ"], answers: ["دَوِّرُوا الْأَقْرَاصَ عَلَى الرَّمْزِ."] },
      { prompt: "Biz disklarni aylantiramiz.", words: ["نُدِيرُ"], answers: ["نُدِيرُ الْأَقْرَاصَ."] },
      { prompt: "Men diskni kod bo'yicha aylantiraman.", answers: ["أُدِيرُ الْقُرْصَ عَلَى الرَّمْزِ."] },
      { prompt: "Keyingi diskni aylantir (ayol).", answers: ["أَدِيرِي الْقُرْصَ التَّالِيَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oddiy qulf.", words: ["بَسِيطٌ"], answers: ["هَذَا قُفْلٌ بَسِيطٌ."] },
      { prompt: "Kod oddiy edi.", answers: ["كَانَ الرَّمْزُ بَسِيطًا."] },
      { prompt: "Sening (erkak) koding oddiy edi.", answers: ["كَانَ رَمْزُكَ بَسِيطًا."] },
      { prompt: "Sening (erkak) koding juda oddiy edi.", answers: ["كَانَ رَمْزُكَ بَسِيطًا جِدًّا."] },
      { prompt: "Qulf ochiladi.", words: ["يُفَكُّ"], answers: ["يُفَكُّ الْقُفْلُ."] },
      { prompt: "Qulf ochilmadi.", answers: ["لَمْ يُفَكَّ الْقُفْلُ."] },
      { prompt: "Qulf osongina ochiladi.", words: ["بِبَسَاطَةٍ"], answers: ["يُفَكُّ الْقُفْلُ بِبَسَاطَةٍ."] },
      { prompt: "Agar sening (ayol) kodingni bilsam, qulf osongina ochiladi.", answers: ["إِنْ عَرَفْتُ رَمْزَكِ فَسَيُفَكُّ الْقُفْلُ بِبَسَاطَةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "To'g'ri aytyapsan (erkak).", words: ["مَعَكَ حَقٌّ"], answers: ["مَعَكَ حَقٌّ."] },
      { prompt: "To'g'ri aytyapsan (ayol).", answers: ["مَعَكِ حَقٌّ."] },
      { prompt: "To'g'ri aytasizlar (ko'plik).", answers: ["مَعَكُمْ حَقٌّ."] },
      { prompt: "Ko'rinishidan, u bu yerda emas.", words: ["يَبْدُو أَنَّ"], answers: ["يَبْدُو أَنَّهُ لَيْسَ هُنَا."] },
      { prompt: "Ko'rinishidan, Tom (erkak) kelgan.", answers: ["يَبْدُو أَنَّ تُوم حَضَرَ."] },
      { prompt: "Ko'rinishidan, qulf yangi.", answers: ["يَبْدُو أَنَّ الْقُفْلَ جَدِيدٌ."] },
      { prompt: "Ko'rinishidan, biz kutishimiz kerak.", answers: ["يَبْدُو أَنَّ عَلَيْنَا الِانْتِظَارَ."] },
      { prompt: "Ko'rinishidan, sumkaning ichiga qarashimiz kerak.", answers: ["يَبْدُو أَنَّ عَلَيْنَا النَّظَرَ دَاخِلَ الْحَقِيبَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bola.", words: ["وَلَدٌ"], answers: ["هَذَا وَلَدٌ."] },
      { prompt: "Bu ochko'z bola.", words: ["جَشِعٌ"], answers: ["هَذَا وَلَدٌ جَشِعٌ."] },
      { prompt: "Tom ochko'z.", answers: ["تُوم جَشِعٌ."] },
      { prompt: "Men ochko'z emasman.", answers: ["لَسْتُ جَشِعًا."] },
      { prompt: "Sen (erkak) ochko'zsan.", answers: ["أَنْتَ جَشِعٌ."] },
      { prompt: "Men buni qilmayman.", words: ["لَنْ أَفْعَلَ"], answers: ["لَنْ أَفْعَلَ ذَلِكَ."] },
      { prompt: "Men ochko'z bolaga yordam bermayman.", answers: ["لَنْ أُسَاعِدَ وَلَدًا جَشِعًا."] },
      { prompt: "Men senga (erkak) o'xshagan bolaga yordam bermayman.", words: ["مِثْلَكَ"], answers: ["لَنْ أُسَاعِدَ وَلَدًا مِثْلَكَ."] },
      { prompt: "Biz unga (erkak) o'xshagan ochko'z bolaga yordam bermaymiz.", words: ["مِثْلَهُ"], answers: ["لَنْ نُسَاعِدَ وَلَدًا جَشِعًا مِثْلَهُ."] },
      { prompt: "Nolik (erkak) ochko'z emas, aksincha, u senga (ayol) yordam beradi.", words: ["طَمَّاعًا"], answers: ["نُولِيكْ لَيْسَ طَمَّاعًا بَلْ سَيُسَاعِدُكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Menga ishon (erkak).", words: ["صَدِّقْنِي"], answers: ["صَدِّقْنِي."] },
      { prompt: "Menga ishon (ayol).", answers: ["صَدِّقِينِي."] },
      { prompt: "Menga ishoninglar.", answers: ["صَدِّقُونِي."] },
      { prompt: "Menga yordam bersang-chi (erkak)?", words: ["هَلَّا"], answers: ["هَلَّا سَاعَدْتَنِي؟"] },
      { prompt: "Menga yordam bersang-chi (ayol)?", answers: ["هَلَّا سَاعَدْتِنِي؟"] },
      { prompt: "Poyezdni tuzatsang-chi (erkak)? Menga ishon.", answers: ["هَلَّا أَصْلَحْتَ الْقِطَارَ؟ صَدِّقْنِي."] }
    ]
  },
  {
    items: [
      { prompt: "Ishimiz tugagach, men o'ynayman.", words: ["حِينَ نَنْتَهِي"], answers: ["حِينَ نَنْتَهِي سَأَلْعَبُ."] },
      { prompt: "Ishimiz tugagach, men kelaman.", answers: ["حِينَ نَنْتَهِي سَأَحْضُرُ."] },
      { prompt: "Meni o'ynashimga qo'y (erkak).", answers: ["اتْرُكْنِي أَلْعَبُ."] },
      { prompt: "Sen (erkak) meni o'ynashimga ruxsat berasan.", answers: ["سَتَتْرُكُنِي أَلْعَبُ."] },
      { prompt: "Sen (erkak) meni o'yinchog'ing bilan o'ynashimga ruxsat berasan.", answers: ["سَتَتْرُكُنِي أَلْعَبُ بِلُعْبَتِكَ."] },
      { prompt: "Sen (ayol) meni sumkang bilan o'ynashimga ruxsat bermaysan.", answers: ["لَنْ تَتْرُكِينِي أَلْعَبُ بِحَقِيبَتِكِ."] },
      { prompt: "Ishimiz tugagach, u (erkak) meni o'ynashimga ruxsat beradi.", answers: ["حِينَ نَنْتَهِي سَيَتْرُكُنِي أَلْعَبُ."] },
      { prompt: "Ishimiz tugagach, sen (ayol) bizni qulf bilan o'ynashimizga ruxsat berasan.", answers: ["حِينَ نَنْتَهِي سَتَتْرُكِينَنَا نَلْعَبُ بِالْقُفْلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yer tor.", words: ["ضَيِّقٌ"], answers: ["الْمَكَانُ ضَيِّقٌ."] },
      { prompt: "Bu yer juda tor.", answers: ["الْمَكَانُ ضَيِّقٌ جِدًّا."] },
      { prompt: "Sumka tor.", answers: ["الْحَقِيبَةُ ضَيِّقَةٌ."] },
      { prompt: "Mahkam tur (erkak).", words: ["تَمَاسَكْ"], answers: ["تَمَاسَكْ."] },
      { prompt: "Mahkam turinglar.", answers: ["تَمَاسَكُوا."] },
      { prompt: "Biz navbat bilan o'ynaymiz.", words: ["بِالتَّتَالِي"], answers: ["نَلْعَبُ بِالتَّتَالِي."] }
    ]
  },
  {
    items: [
      { prompt: "Disklar mos keladi.", words: ["تَتَوَافَقُ"], answers: ["تَتَوَافَقُ الْأَقْرَاصُ."] },
      { prompt: "Raqamlar mos kelmaydi.", answers: ["لَا تَتَوَافَقُ الْأَرْقَامُ."] },
      { prompt: "Bizga ayt (erkak).", words: ["أَخْبِرْنَا"], answers: ["أَخْبِرْنَا."] },
      { prompt: "Mos kelganda bizga ayt (erkak).", answers: ["أَخْبِرْنَا عِنْدَمَا تَتَوَافَقُ."] },
      { prompt: "Qulf ochilganda menga ayt (ayol).", answers: ["أَخْبِرِينِي عِنْدَمَا يُفْتَحُ الْقُفْلُ."] },
      { prompt: "Tom, disklar mos kelganda bizga ayt (erkak).", answers: ["يَا تُوم أَخْبِرْنَا عِنْدَمَا تَتَوَافَقُ الْأَقْرَاصُ."] },
      { prompt: "Mahkam turinglar, biz sumkalarni navbat bilan ochamiz, siz esa qulf ochilganda bizga ayting.", answers: ["تَمَاسَكُوا سَنَفْتَحُ الْحَقَائِبَ بِالتَّتَالِي وَأَنْتُمْ أَخْبِرُونَا عِنْدَمَا يُفْتَحُ الْقُفْلُ."] }
    ]
  },
  {
    items: [
      { prompt: "To'xta (erkak).", words: ["تَوَقَّفْ"], answers: ["تَوَقَّفْ."] },
      { prompt: "To'xtanglar.", answers: ["تَوَقَّفُوا."] },
      { prompt: "Endi sinab ko'r (erkak).", words: ["جَرِّبِ"], answers: ["جَرِّبِ الْآنَ."] },
      { prompt: "Endi sinab ko'r (ayol).", answers: ["جَرِّبِي الْآنَ."] },
      { prompt: "Biz muvaffaq bo'ldik.", words: ["نَجَحْنَا"], answers: ["نَجَحْنَا."] },
      { prompt: "Sizlar muvaffaq bo'ldingizlar.", answers: ["نَجَحْتُمْ."] },
      { prompt: "To'xta, endi keyingisini aylantir (erkak).", words: ["أَدِرِ"], answers: ["تَوَقَّفْ وَالْآنَ أَدِرِ التَّالِيَ."] },
      { prompt: "To'xta (ayol), endi keyingi diskni aylantir (ayol).", answers: ["تَوَقَّفِي وَالْآنَ أَدِيرِي الْقُرْصَ التَّالِيَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu harflar.", words: ["حُرُوفٌ"], answers: ["هَذِهِ حُرُوفٌ."] },
      { prompt: "Bu parol.", words: ["كَلِمَةُ مُرُورٍ"], answers: ["هَذِهِ كَلِمَةُ مُرُورٍ."] },
      { prompt: "Bu raqamlar va harflar.", answers: ["هَذِهِ الْأَرْقَامُ وَالْحُرُوفُ."] },
      { prompt: "Parol — bu kod.", answers: ["كَلِمَةُ الْمُرُورِ هِيَ الرَّمْزُ."] },
      { prompt: "Bu parol deb ataladi.", words: ["تُدْعَى"], answers: ["تُدْعَى هَذِهِ بِكَلِمَةِ الْمُرُورِ."] },
      { prompt: "Raqamlar va harflar kod deb ataladi.", answers: ["الْأَرْقَامُ وَالْحُرُوفُ تُدْعَى بِالرَّمْزِ."] },
      { prompt: "Harflar kod yoki parol deb ataladi.", answers: ["الْحُرُوفُ تُدْعَى بِالرَّمْزِ أَوْ كَلِمَةِ الْمُرُورِ."] },
      { prompt: "Qulfni ochish uchun ishlatiladigan raqamlar parol deb ataladi.", answers: ["الْأَرْقَامُ الَّتِي تُسْتَعْمَلُ لِفَتْحِ الْقُفْلِ تُدْعَى بِكَلِمَةِ الْمُرُورِ."] },
      { prompt: "Biror narsani ochish uchun ishlatiladigan raqamlar va harflar kod yoki parol deb ataladi.", answers: ["الْأَرْقَامُ وَالْحُرُوفُ الَّتِي تُسْتَعْمَلُ لِفَتْحِ شَيْءٍ مَا تُدْعَى بِالرَّمْزِ أَوْ كَلِمَةِ الْمُرُورِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tavsiya.", words: ["مُلَاحَظَةٌ"], answers: ["هَذِهِ مُلَاحَظَةٌ."] },
      { prompt: "Mana sizlarga (ko'plik) bir necha tavsiya.", words: ["إِلَيْكُمْ"], answers: ["إِلَيْكُمْ بَعْضُ الْمُلَاحَظَاتِ."] },
      { prompt: "Mana senga (erkak) bir necha tavsiya.", answers: ["إِلَيْكَ بَعْضُ الْمُلَاحَظَاتِ."] },
      { prompt: "Mana senga (ayol) bir necha tavsiya.", answers: ["إِلَيْكِ بَعْضُ الْمُلَاحَظَاتِ."] },
      { prompt: "Parolingiz (erkak) yaxshi bo'lishi uchun men senga yordam beraman.", words: ["لِتَكُونَ"], answers: ["سَأُسَاعِدُكَ لِتَكُونَ كَلِمَةُ مُرُورِكَ جَيِّدَةً."] },
      { prompt: "Parolingiz mustahkam bo'lishi uchun mana sizlarga (ko'plik) tavsiyalar.", answers: ["لِتَكُونَ كَلِمَةُ مُرُورِكُمْ جَيِّدَةً إِلَيْكُمْ بَعْضُ الْمُلَاحَظَاتِ."] },
      { prompt: "Parolingiz (ayol) mustahkam bo'lishi uchun mana senga tavsiyalar.", answers: ["لِتَكُونَ كَلِمَةُ مُرُورِكِ جَيِّدَةً إِلَيْكِ بَعْضُ الْمُلَاحَظَاتِ."] },
      { prompt: "Qulfimiz mustahkam bo'lishi uchun mana sizlarga (ko'plik) bir necha tavsiya.", answers: ["لِيَكُونَ قُفْلُنَا جَيِّدًا إِلَيْكُمْ بَعْضُ الْمُلَاحَظَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu maxfiy so'z.", words: ["كَلِمَةُ سِرٍّ"], answers: ["هَذِهِ كَلِمَةُ سِرٍّ."] },
      { prompt: "Men maxfiy so'z tanlayman.", words: ["أَخْتَارُ"], answers: ["أَخْتَارُ كَلِمَةَ سِرٍّ."] },
      { prompt: "Sen (erkak) oddiy maxfiy so'z tanlading.", answers: ["اخْتَرْتَ كَلِمَةَ سِرٍّ بَسِيطَةً."] },
      { prompt: "Bu maxfiy so'zni topish oson.", words: ["يَسْهُلُ"], answers: ["يَسْهُلُ تَخْمِينُ كَلِمَةِ السِّرِّ هَذِهِ."] },
      { prompt: "Bu kodni topish oson emas.", answers: ["لَا يَسْهُلُ تَخْمِينُ هَذَا الرَّمْزِ."] },
      { prompt: "Topish oson bo'ladigan parol tanlama (erkak).", answers: ["لَا تَخْتَرْ كَلِمَةَ سِرٍّ يَسْهُلُ تَخْمِينُهَا."] },
      { prompt: "Tom (erkak) topish oson bo'ladigan oddiy parol tanladi.", answers: ["اخْتَارَ تُوم كَلِمَةَ سِرٍّ بَسِيطَةً يَسْهُلُ تَخْمِينُهَا."] },
      { prompt: "Sen (ayol) topish qiyin bo'ladigan parol tanlading.", answers: ["اخْتَرْتِ كَلِمَةَ سِرٍّ لَا يَسْهُلُ تَخْمِينُهَا."] },
      { prompt: "Topish oson bo'ladigan oddiy kodni aslo tanlamanglar.", answers: ["إِيَّاكُمْ وَأَنْ تَخْتَارُوا رَمْزًا بَسِيطًا يَسْهُلُ تَخْمِينُهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu harflar.", words: ["أَحْرُفٌ"], answers: ["هَذِهِ أَحْرُفٌ."] },
      { prompt: "Bu bir xil raqamlar.", words: ["مُمَاثِلَةٌ"], answers: ["هَذِهِ أَرْقَامٌ مُمَاثِلَةٌ."] },
      { prompt: "Bu ketma-ket raqamlar.", words: ["مُتَتَالِيَةٌ"], answers: ["هَذِهِ أَرْقَامٌ مُتَتَالِيَةٌ."] },
      { prompt: "Parolda bir xil harflar bor.", answers: ["فِي كَلِمَةِ السِّرِّ أَحْرُفٌ مُمَاثِلَةٌ."] },
      { prompt: "Parolda ketma-ket raqamlar bor.", answers: ["فِي كَلِمَةِ السِّرِّ أَرْقَامٌ مُتَتَالِيَةٌ."] },
      { prompt: "Masalan, bir xil yoki ketma-ket raqamlardan iborat kod.", answers: ["كَرَمْزٍ فِيهِ أَرْقَامٌ مُمَاثِلَةٌ أَوْ مُتَتَالِيَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yomon fikr.", words: ["فِكْرَةٌ سَيِّئَةٌ"], answers: ["هَذِهِ فِكْرَةٌ سَيِّئَةٌ."] },
      { prompt: "Bu yaxshi fikr emas.", answers: ["هَذِهِ لَيْسَتْ فِكْرَةً جَيِّدَةً."] },
      { prompt: "Bu mening tug'ilgan kunim.", words: ["مِيلَادِي"], answers: ["هَذَا يَوْمُ مِيلَادِي."] },
      { prompt: "Parol sening (erkak) isming.", answers: ["كَلِمَةُ السِّرِّ هِيَ اسْمُكَ."] },
      { prompt: "Parol tug'ilgan kundan iborat.", words: ["مُكَوَّنَةٌ"], answers: ["كَلِمَةُ السِّرِّ مُكَوَّنَةٌ مِنْ يَوْمِ الْمِيلَادِ."] },
      { prompt: "Kod ismingizdan (erkak) iborat bo'lishi yomon fikr.", answers: ["إِنَّهَا فِكْرَةٌ سَيِّئَةٌ أَنْ يَكُونَ الرَّمْزُ مُكَوَّنًا مِنِ اسْمِكَ."] },
      { prompt: "Parol tug'ilgan kuningdan (ayol) iborat bo'lishi ham yomon fikr.", answers: ["إِنَّهَا أَيْضًا فِكْرَةٌ سَيِّئَةٌ أَنْ تَكُونَ كَلِمَةُ السِّرِّ مُكَوَّنَةً مِنْ يَوْمِ مِيلَادِكِ."] },
      { prompt: "Kod Tomning ismidan yoki tug'ilgan kunidan iborat bo'lishi yomon fikr.", answers: ["إِنَّهَا فِكْرَةٌ سَيِّئَةٌ أَنْ يَكُونَ الرَّمْزُ مُكَوَّنًا مِنِ اسْمِ تُوم أَوْ يَوْمِ مِيلَادِهِ."] },
      { prompt: "Qulf kodi tug'ilgan kuningiz yoki sinfingiz raqamidan iborat bo'lishi ham yomon fikr.", answers: ["إِنَّهَا أَيْضًا فِكْرَةٌ سَيِّئَةٌ أَنْ يَكُونَ رَمْزُ الْقُفْلِ مُكَوَّنًا مِنْ يَوْمِ مِيلَادِكُمْ أَوْ رَقْمِ صَفِّكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Eng yaxshisi kutish.", words: ["مِنَ الْأَفْضَلِ"], answers: ["مِنَ الْأَفْضَلِ الِانْتِظَارُ."] },
      { prompt: "Eng yaxshisi bu yerda qolish.", answers: ["مِنَ الْأَفْضَلِ الْبَقَاءُ هُنَا."] },
      { prompt: "Bu kod murakkabroq.", words: ["أَكْثَرُ تَعْقِيدًا"], answers: ["هَذَا الرَّمْزُ أَكْثَرُ تَعْقِيدًا."] },
      { prompt: "Mening parolim seningkidan (erkak) murakkabroq.", answers: ["كَلِمَةُ مُرُورِي أَكْثَرُ تَعْقِيدًا مِنْ كَلِمَةِ مُرُورِكَ."] },
      { prompt: "Eng yaxshisi murakkabroq parol o'ylab topish.", answers: ["مِنَ الْأَفْضَلِ التَّفْكِيرُ فِي كَلِمَةِ مُرُورٍ أَكْثَرَ تَعْقِيدًا."] },
      { prompt: "Eng yaxshisi murakkabroq kodlar o'ylab topish.", answers: ["مِنَ الْأَفْضَلِ التَّفْكِيرُ فِي رُمُوزٍ أَكْثَرَ تَعْقِيدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men yangi parol o'ylab topdim.", words: ["ابْتَكَرْتُ"], answers: ["ابْتَكَرْتُ كَلِمَةَ سِرٍّ جَدِيدَةً."] },
      { prompt: "Unutmanglar.", words: ["لَا تَنْسَوْا"], answers: ["لَا تَنْسَوْا."] },
      { prompt: "Parolni unutmanglar.", answers: ["لَا تَنْسَوْا كَلِمَةَ السِّرِّ."] },
      { prompt: "Kodni unutma (erkak).", answers: ["لَا تَنْسَ الرَّمْزَ."] },
      { prompt: "Kodni unutma (ayol).", answers: ["لَا تَنْسَيْ الرَّمْزَ."] },
      { prompt: "Kodni o'ylab topganingdan (erkak) keyin uni unutma.", words: ["بَعْدَ أَنْ"], answers: ["لَا تَنْسَ الرَّمْزَ بَعْدَ أَنْ تَبْتَكِرَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu bir varaq qog'oz.", words: ["قِطْعَةٌ مِنَ الْوَرَقِ"], answers: ["هَذِهِ قِطْعَةٌ مِنَ الْوَرَقِ."] },
      { prompt: "Bu xavfsiz joy.", words: ["آمِنٌ"], answers: ["هَذَا مَكَانٌ آمِنٌ."] },
      { prompt: "Parolni yozinglar.", words: ["اكْتُبُوا"], answers: ["اكْتُبُوا كَلِمَةَ الْمُرُورِ."] },
      { prompt: "Kodni bir varaq qog'ozga yoz (erkak).", answers: ["اكْتُبِ الرَّمْزَ عَلَى قِطْعَةٍ مِنَ الْوَرَقِ."] },
      { prompt: "Kodni bir varaq qog'ozga yoz (ayol).", answers: ["اكْتُبِي الرَّمْزَ عَلَى قِطْعَةٍ مِنَ الْوَرَقِ."] },
      { prompt: "Qulfni xavfsiz joyda saqla (erkak).", words: ["احْفَظِ"], answers: ["احْفَظِ الْقُفْلَ فِي مَكَانٍ آمِنٍ."] },
      { prompt: "Kodni yozib, xavfsiz joyda saqlanglar.", answers: ["اكْتُبُوا الرَّمْزَ وَاحْفَظُوهُ فِي مَكَانٍ آمِنٍ."] },
      { prompt: "Sen (ayol) parolingni bir varaq qog'ozga yozib, xavfsiz joyda saqla.", answers: ["اكْتُبِي كَلِمَةَ مُرُورِكِ عَلَى قِطْعَةٍ مِنَ الْوَرَقِ وَاحْفَظِيهَا فِي مَكَانٍ آمِنٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Parolni hech kimga ko'rsatma (erkak).", words: ["تُظْهِرْ"], answers: ["لَا تُظْهِرْ كَلِمَةَ الْمُرُورِ لِأَحَدٍ."] },
      { prompt: "Parolni hech kimga ko'rsatmanglar.", answers: ["لَا تُظْهِرُوا كَلِمَةَ الْمُرُورِ لِأَحَدٍ."] },
      { prompt: "Kodni boshqa hech kimga ko'rsatma (ayol).", words: ["لِأَيِّ أَحَدٍ آخَرَ"], answers: ["لَا تُظْهِرِي الرَّمْزَ لِأَيِّ أَحَدٍ آخَرَ."] },
      { prompt: "Men sumkani boshqa hech kimga ko'rsatmadim.", answers: ["لَمْ أُظْهِرِ الْحَقِيبَةَ لِأَيِّ أَحَدٍ آخَرَ."] },
      { prompt: "Tom (erkak) o'yinchoqni hech kimga ko'rsatmaydi.", answers: ["لَنْ يُظْهِرَ تُوم اللُّعْبَةَ لِأَحَدٍ."] },
      { prompt: "Lekin parolni boshqa hech kimga ko'rsatmanglar.", answers: ["لَكِنْ لَا تُظْهِرُوا كَلِمَةَ السِّرِّ لِأَيِّ أَحَدٍ آخَرَ."] }
    ]
  },
  {
    items: [
      { prompt: "Shunda men eslayman.", words: ["وَعِنْدَهَا"], answers: ["وَعِنْدَهَا سَأَتَذَكَّرُ."] },
      { prompt: "Sen (erkak) eslay olasan.", words: ["قَادِرٌ"], answers: ["أَنْتَ قَادِرٌ عَلَى التَّذَكُّرِ."] },
      { prompt: "Siz (ko'plik) eslay olasizlar.", answers: ["أَنْتُمْ قَادِرُونَ عَلَى التَّذَكُّرِ."] },
      { prompt: "Shunda, agar parolni unutsang (erkak), men senga yordam beraman.", answers: ["وَعِنْدَهَا إِنْ نَسِيتَ كَلِمَةَ السِّرِّ فَسَأُسَاعِدُكَ."] },
      { prompt: "Shunda, agar kodni unutsangiz (ko'plik), men sizlarga yordam beraman.", answers: ["وَعِنْدَهَا إِنْ نَسِيتُمُ الرَّمْزَ فَسَأُسَاعِدُكُمْ."] },
      { prompt: "Siz (ko'plik) qog'oz yordamida eslay olasizlar.", words: ["بِمُسَاعَدَةِ"], answers: ["سَتَكُونُونَ قَادِرِينَ عَلَى التَّذَكُّرِ بِمُسَاعَدَةِ الْوَرَقَةِ."] },
      { prompt: "Sen (ayol) Tomning yordami bilan eslay olasan.", answers: ["سَتَكُونِينَ قَادِرَةً عَلَى التَّذَكُّرِ بِمُسَاعَدَةِ تُوم."] },
      { prompt: "Men qog'oz yordamisiz eslay olmayman.", answers: ["لَنْ أَكُونَ قَادِرًا عَلَى التَّذَكُّرِ بِلَا مُسَاعَدَةِ الْوَرَقَةِ."] },
      { prompt: "Shunda, agar parolni unutsangiz, o'sha qog'oz yordamida kodni eslay olasizlar.", answers: ["وَعِنْدَهَا إِنْ نَسِيتُمْ كَلِمَةَ السِّرِّ سَتَكُونُونَ قَادِرِينَ عَلَى تَذَكُّرِ الرَّمْزِ بِمُسَاعَدَةِ تِلْكَ الْوَرَقَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men sumkaga qulf qo'ydim.", words: ["وَضَعْتُ"], answers: ["وَضَعْتُ قُفْلًا عَلَى حَقِيبَتِي."] },
      { prompt: "Sen (erkak) sumkangga qulf qo'yding.", answers: ["وَضَعْتَ قُفْلًا عَلَى حَقِيبَتِكَ."] },
      { prompt: "Nega sumkangga qulf qo'yding (erkak)?", answers: ["لِمَ وَضَعْتَ قُفْلًا عَلَى حَقِيبَتِكَ؟"] },
      { prompt: "Nega sumkangga qulf qo'yding (ayol)?", answers: ["لِمَ وَضَعْتِ قُفْلًا عَلَى حَقِيبَتِكِ؟"] },
      { prompt: "Boshqalar o'yinchoqni ko'rishmaydi.", words: ["الْآخَرُونَ"], answers: ["لَا يَرَى الْآخَرُونَ اللُّعْبَةَ."] },
      { prompt: "Men qulf qo'ydim, o'yinchoqni boshqalardan yashirish uchun.", words: ["كَيْ"], answers: ["وَضَعْتُ قُفْلًا كَيْ أُخْفِيَ اللُّعْبَةَ عَنِ الْآخَرِينَ."] },
      { prompt: "Tom (erkak) sumkani boshqalardan yashirish uchun qulf qo'ydi.", answers: ["وَضَعَ تُوم قُفْلًا كَيْ يُخْفِيَ الْحَقِيبَةَ عَنِ الْآخَرِينَ."] },
      { prompt: "Biz kodni boshqalardan yashirish uchun uni qog'ozga yozmadik.", answers: ["لَمْ نَكْتُبِ الرَّمْزَ عَلَى الْوَرَقِ كَيْ نُخْفِيَهُ عَنِ الْآخَرِينَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom sinf oldida.", words: ["أَمَامَ الصَّفِّ"], answers: ["تُوم أَمَامَ الصَّفِّ."] },
      { prompt: "Men sinf oldida maqtandim.", answers: ["تَبَاهَيْتُ أَمَامَ الصَّفِّ."] },
      { prompt: "Sen (erkak) shunday qildingmi?", words: ["وَهَلْ فَعَلْتَ"], answers: ["وَهَلْ فَعَلْتَ؟"] },
      { prompt: "Sen (ayol) shunday qildingmi?", answers: ["هَلْ فَعَلْتِ؟"] },
      { prompt: "Bu mumkin emas.", words: ["مُسْتَحِيلٌ"], answers: ["هَذَا مُسْتَحِيلٌ."] },
      { prompt: "Sen (erkak) sinf oldida maqtandingmi? Mumkin emas!", answers: ["هَلْ تَبَاهَيْتَ أَمَامَ الصَّفِّ؟ مُسْتَحِيلٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Agar o'yinchoqni ko'rsang edi (erkak), menga aytgan bo'larding.", words: ["لَوْ"], answers: ["لَوْ رَأَيْتَ اللُّعْبَةَ لَقُلْتَ لِي."] },
      { prompt: "Agar o'yinchoqni ko'rsang edi (ayol), menga aytgan bo'larding.", answers: ["لَوْ رَأَيْتِ اللُّعْبَةَ لَقُلْتِ لِي."] },
      { prompt: "Agar men o'yinchoqni ko'rsam edi, senga (erkak) aytgan bo'lardim.", answers: ["لَوْ رَأَيْتُ اللُّعْبَةَ لَقُلْتُ لَكَ."] },
      { prompt: "Agar ular (erkaklar) o'yinchoqni ko'rishsa edi, menga aytishgan bo'lardi.", answers: ["لَوْ رَأَوُا اللُّعْبَةَ لَقَالُوا لِي."] },
      { prompt: "Agar Tom (erkak) kodni ko'rsa edi, bizga aytgan bo'lardi.", answers: ["لَوْ رَأَى تُوم الرَّمْزَ لَقَالَ لَنَا."] },
      { prompt: "Agar biz sumkani ko'rsak edi, sizlarga (ko'plik) aytgan bo'lardik.", answers: ["لَوْ رَأَيْنَا الْحَقِيبَةَ لَقُلْنَا لَكُمْ."] },
      { prompt: "Agar ular (erkaklar) kodni bilishsa edi, qulfni ochishgan bo'lardi.", answers: ["لَوْ عَرَفُوا الرَّمْزَ لَفَتَحُوا الْقُفْلَ."] },
      { prompt: "Agar sinf o'yinchoqni ko'rsa edi, ular: «O'yinchoqni sinab ko'rmoqchimiz, u bilan o'ynamoqchimiz», deyishardi.", answers: ["لَوْ رَأَى الصَّفُّ اللُّعْبَةَ لَقَالُوا نُرِيدُ أَنْ نُجَرِّبَهَا وَنُرِيدُ أَنْ نَلْعَبَ بِهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men o'yinchoqni yashirdim.", words: ["خَبَّأْتُ"], answers: ["خَبَّأْتُ اللُّعْبَةَ."] },
      { prompt: "Sen (erkak) o'yinchoqni yashirding.", answers: ["خَبَّأْتَ اللُّعْبَةَ."] },
      { prompt: "Tom (erkak) qog'ozni yashirdi.", answers: ["خَبَّأَ تُوم الْوَرَقَةَ."] },
      { prompt: "Men o'yinchoqni hech kimga ko'rsatmadim.", answers: ["لَمْ أُرِ اللُّعْبَةَ لِأَحَدٍ."] },
      { prompt: "Sen (erkak) o'yinchoqni yashirding va uni hech kimga ko'rsatmading.", answers: ["خَبَّأْتَ اللُّعْبَةَ وَلَمْ تُرِهَا لِأَحَدٍ."] },
      { prompt: "Shuning uchun sen (ayol) kodni yashirding va uni hech kimga ko'rsatmading.", answers: ["لِذَا خَبَّأْتِ الرَّمْزَ وَلَمْ تُرِيهِ لِأَحَدٍ."] }
    ]
  },
  {
    items: [
      { prompt: "E, sen (erkak) juda maqtanchoqsan.", words: ["مُتَبَاهٍ"], answers: ["يَا لَكَ مِنْ مُتَبَاهٍ."] },
      { prompt: "E, sen (erkak) juda ochko'zsan.", words: ["طَمَّاعٍ"], answers: ["يَا لَكَ مِنْ طَمَّاعٍ."] },
      { prompt: "E, sen (ayol) juda maqtanchoqsan.", answers: ["يَا لَكِ مِنْ مُتَبَاهِيَةٍ."] },
      { prompt: "E, sen (ayol) juda ochko'zsan.", answers: ["يَا لَكِ مِنْ طَمَّاعَةٍ."] },
      { prompt: "E, u (erkak) juda ochko'z ekan.", answers: ["يَا لَهُ مِنْ طَمَّاعٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Kechirasiz, men ochko'z edim.", words: ["آسِفٌ"], answers: ["آسِفٌ، كُنْتُ طَمَّاعًا."] },
      { prompt: "Kechirasiz, men maqtanchoq edim.", answers: ["آسِفٌ، كُنْتُ مُتَبَاهِيًا."] },
      { prompt: "Tom (erkak) ochko'z edi.", answers: ["كَانَ تُوم طَمَّاعًا."] },
      { prompt: "Qani, endi o'ynaylik.", words: ["هَيَّا"], answers: ["هَيَّا نَلْعَبِ الْآنَ."] },
      { prompt: "Qani, endi qulf bilan o'ynaylik.", answers: ["هَيَّا نَلْعَبِ الْآنَ بِالْقُفْلِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu stol.", words: ["مَنْضَدَةٌ"], answers: ["هَذِهِ مَنْضَدَةٌ."] },
      { prompt: "Men stolni silkityapman.", answers: ["أَهُزُّ الْمَنْضَدَةَ."] },
      { prompt: "Men sizni (erkak) bezovta qilyapmanmi?", words: ["أُزْعِجُكَ"], answers: ["هَلْ أُزْعِجُكَ؟"] },
      { prompt: "Biz seni (erkak) bezovta qilyapmizmi?", answers: ["هَلْ نَحْنُ نُزْعِجُكَ؟"] },
      { prompt: "Biz sizlarni (ko'plik) bezovta qilyapmizmi?", answers: ["هَلْ نُزْعِجُكُمْ؟"] },
      { prompt: "Tom (erkak) bizni bezovta qilmayapti.", answers: ["لَا يُزْعِجُنَا تُوم."] },
      { prompt: "Ikkalangiz stolni silkityapsizlar.", words: ["تَهُزَّانِ"], answers: ["أَنْتُمَا تَهُزَّانِ الْمَنْضَدَةَ."] },
      { prompt: "Ikkalangiz stolni silkitmayapsizlar, lekin bizni bezovta qilyapsizlar.", answers: ["أَنْتُمَا لَا تَهُزَّانِ الْمَنْضَدَةَ لَكِنَّكُمَا تُزْعِجَانِنَا."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}
