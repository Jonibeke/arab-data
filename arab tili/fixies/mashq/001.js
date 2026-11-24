const mashq = [
  {
    items: [
      { prompt: "Fil chumolidan kattaroq.", words: ["أَكْبَرُ"], answers: ["الْفِيلُ أَكْبَرُ مِنَ النَّمْلَةِ."] },
      { prompt: "Bu kabinet u xonadan kattaroq.", words: ["أَكْبَرُ"], answers: ["هَذَا الْمَكْتَبُ أَكْبَرُ مِنْ تِلْكَ الْغُرْفَةِ."] },
      { prompt: "Divan xokkey tayog'idan og'irroq.", words: ["أَثْقَلُ"], answers: ["الْأَرِيكَةُ أَثْقَلُ مِنْ عَصَا الْهُوكِي."] },
      { prompt: "Tom Simkadan kuchliroq emas.", words: ["أَقْوَى"], answers: ["تُومْ لَيْسَ أَقْوَى مِنْ سِيمْكَا."] },
      { prompt: "Xokkey tayog'i qalamdan uzunroq.", words: ["أَطْوَلُ"], answers: ["عَصَا الْهُوكِي أَطْوَلُ مِنْ قَلَمِ رَصَاصٍ."] },
      { prompt: "Men sendan (erkak) kichikroqman.", words: ["أَصْغَرُ"], answers: ["أَنَا أَصْغَرُ مِنْكَ."] },
      { prompt: "Fiksilar odamlardan kuchliroq.", words: ["أَقْوَى"], answers: ["الْفِيكْسِيزُ أَقْوَى مِنَ الْبَشَرِ."] },
      { prompt: "U (erkak) kecha mendan ancha kuchliroq edi.", words: ["أَقْوَى"], answers: ["كَانَ أَقْوَى مِنِّي بِكَثِيرٍ أَمْسِ."] },
      { prompt: "Tom Simkadan ancha kattaroq.", words: ["أَكْبَرُ"], answers: ["تُومْ أَكْبَرُ بِكَثِيرٍ مِنْ سِيمْكَا."] },
      { prompt: "Bu tayanch u tayanchdan yaxshiroq.", words: ["أَفْضَلُ"], answers: ["هَذَا الْمَسْنَدُ أَفْضَلُ مِنْ ذَلِكَ الْمَسْنَدِ."] },
      { prompt: "Qaysi biri og'irroq: divanmi yoki xokkey tayog'imi?", words: ["أَثْقَلُ"], answers: ["أَيُّهُمَا أَثْقَلُ الْأَرِيكَةُ أَمْ عَصَا الْهُوكِي؟"] },
      { prompt: "Ikki uchdan biri ikkinchisidan uzunroq.", words: ["أَطْوَلُ"], answers: ["أَحَدُ الطَّرَفَيْنِ أَطْوَلُ مِنَ الْآخَرِ."] },
      { prompt: "Ertaga sen (erkak) mendan kuchliroq bo'lasan.", words: ["أَقْوَى"], answers: ["غَدًا سَتَكُونُ أَقْوَى مِنِّي."] },
      { prompt: "Menimcha, sen (ayol) mendan kuchliroqsan.", words: ["أَقْوَى"], answers: ["فِيمَا أَظُنُّ أَنْتِ أَقْوَى مِنِّي."] },
      { prompt: "Bu uydagi eng og'ir narsa divandir.", words: ["أَثْقَلُ"], answers: ["أَثْقَلُ شَيْءٍ فِي هَذَا الْبَيْتِ هُوَ الْأَرِيكَةُ."] },
      { prompt: "Qaysi xokkey tayog'i eng uzun?", words: ["أَطْوَلُ"], answers: ["أَيُّ عَصَا هُوكِي هِيَ الْأَطْوَلُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Fil katta, holbuki chumoli kichik.", words: ["بَيْنَمَا"], answers: ["الْفِيلُ كَبِيرٌ بَيْنَمَا النَّمْلَةُ صَغِيرَةٌ."] },
      { prompt: "Garchi chumoli kichkina bo'lsa ham, u juda kuchli.", words: ["مَعَ أَنَّ"], answers: ["مَعَ أَنَّ النَّمْلَةَ صَغِيرَةٌ فَهِيَ قَوِيَّةٌ جِدًّا."] },
      { prompt: "Tom divanni ko'taradi, Simka (ayol) esa xokkey tayog'ini ko'taradi.", words: ["بَيْنَمَا"], answers: ["يَرْفَعُ تُومْ الْأَرِيكَةَ بَيْنَمَا تَرْفَعُ سِيمْكَا عَصَا الْهُوكِي."] },
      { prompt: "Har qancha harakat qilsang (erkak) ham, divanni ko'tara olmaysan.", words: ["مَهْمَا"], answers: ["مَهْمَا حَاوَلْتَ لَنْ تَسْتَطِيعَ رَفْعَ الْأَرِيكَةِ."] },
      { prompt: "Har qancha bossang (erkak) ham, richag ishlamaydi.", words: ["مَهْمَا"], answers: ["مَهْمَا ضَغَطْتَ لَا تَعْمَلُ الْعَتَلَةُ."] },
      { prompt: "Garchi divan juda og'ir bo'lsa ham, biz uni ko'tara olamiz.", words: ["مَعَ أَنَّ", "ثَقِيلَةٌ"], answers: ["مَعَ أَنَّ الْأَرِيكَةَ ثَقِيلَةٌ جِدًّا فَنَحْنُ نَسْتَطِيعُ رَفْعَهَا."] },
      { prompt: "Garchi bolalar kecha harakat qilgan bo'lsa ham, ular divanni ko'tara olishmadi.", words: ["مَعَ أَنَّ"], answers: ["مَعَ أَنَّ الْأَوْلَادَ حَاوَلُوا أَمْسِ لَمْ يَسْتَطِيعُوا رَفْعَ الْأَرِيكَةِ."] },
      { prompt: "Har qancha kattalashtirgich olib kelsang (erkak) ham, fiksilarni ko'ra olmaysan.", words: ["مَهْمَا", "مُكَبِّرَاتٍ"], answers: ["مَهْمَا جَلَبْتَ مُكَبِّرَاتٍ لَنْ تَرَى الْفِيكْسِيزَ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) qayerdasan?", answers: ["أَيْنَ أَنْتَ؟"] },
      { prompt: "Divan qayerda?", answers: ["أَيْنَ الْأَرِيكَةُ؟"] },
      { prompt: "Ana u nima?", answers: ["مَا تِلْكَ؟"] },
      { prompt: "Richag nima?", answers: ["مَا الْعَتَلَةُ؟"] },
      { prompt: "Kim divanni ko'tardi?", answers: ["مَنْ رَفَعَ الْأَرِيكَةَ؟"] },
      { prompt: "Sen (ayol) tayyormisan?", words: ["هَلْ"], answers: ["هَلْ أَنْتِ مُسْتَعِدَّةٌ؟"] },
      { prompt: "Nega sen (erkak) bosmayapsan?", answers: ["لِمَ لَا تَضْغَطُ؟"] },
      { prompt: "Sizlar (erkaklar) qayerdan keldingizlar?", answers: ["مِنْ أَيْنَ أَتَيْتُمْ؟"] },
      { prompt: "Bu richagning sirini kim biladi?", answers: ["مَنْ يَعْرِفُ سِرَّ هَذِهِ الْعَتَلَةِ؟"] },
      { prompt: "Qanday qilib biz yukni ko'tara olamiz?", answers: ["كَيْفَ نَسْتَطِيعُ رَفْعَ الْكُتْلَةِ؟"] },
      { prompt: "Qaysi biri kuchli: Tom yoki Simka?", words: ["أَيُّهُمَا", "أَمْ"], answers: ["أَيُّهُمَا قَوِيٌّ تُومْ أَمْ سِيمْكَا؟"] },
      { prompt: "Nahotki sen (ayol) divan ostida toshlarni ko'rmagan bo'lsang?", words: ["أَلَمْ"], answers: ["أَلَمْ تَرَيْ الْأَثْقَالَ تَحْتَ الْأَرِيكَةِ؟"] }
    ]
  },
  {
    instruction: "Gapni «إِنَّ» yoki «أَنَّ» bilan tuzing: mustaqil gapni «إِنَّ» bilan, «bilaman», «o'ylayman» kabi gapdan keyingi qismni «أَنَّ» bilan.",
    items: [
      { prompt: "Chumoli kuchli.", answers: ["إِنَّ النَّمْلَةَ قَوِيَّةٌ."] },
      { prompt: "U (erkak) juda og'ir.", answers: ["إِنَّهُ ثَقِيلٌ جِدًّا."] },
      { prompt: "Bilaman, otam ertaga keladi.", answers: ["أَعْلَمُ أَنَّ أَبِي سَيَأْتِي غَدًا."] },
      { prompt: "Divan juda og'ir.", answers: ["إِنَّ الْأَرِيكَةَ ثَقِيلَةٌ جِدًّا."] },
      { prompt: "U (ayol) juda yengil.", answers: ["إِنَّهَا خَفِيفَةٌ جِدًّا."] },
      { prompt: "Ular juda kichik.", answers: ["إِنَّهُمْ صِغَارٌ جِدًّا."] },
      { prompt: "Men o'ylayman, ular kabinetda.", answers: ["أَظُنُّ أَنَّهُمْ فِي الْمَكْتَبِ."] },
      { prompt: "Sen (erkak) kuchlisan.", answers: ["إِنَّكَ قَوِيٌّ."] },
      { prompt: "Men (erkak) tayyorman.", answers: ["إِنَّنِي مُسْتَعِدٌّ."] },
      { prompt: "Sen (erkak) bilasanmi, fiksilar juda kuchli ekanini?", answers: ["هَلْ تَعْلَمُ أَنَّ الْفِيكْسِيزَ أَقْوِيَاءُ جِدًّا؟"] },
      { prompt: "Sen (ayol) bilasanmi, fil chumolidan katta ekanini?", answers: ["هَلْ تَعْلَمِينَ أَنَّ الْفِيلَ أَكْبَرُ مِنَ النَّمْلَةِ؟"] },
      { prompt: "Men sen (erkak) divanni ko'tara olmaysan deb o'yladim.", answers: ["ظَنَنْتُ أَنَّكَ لَا تَسْتَطِيعُ رَفْعَ الْأَرِيكَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu juda yengil.", words: ["خَفِيفٌ"], answers: ["هَذَا خَفِيفٌ جِدًّا."] },
      { prompt: "Bu ajoyib rekord.", words: ["رَقْمٌ قِيَاسِيٌّ", "رَائِعٌ"], answers: ["هَذَا رَقْمٌ قِيَاسِيٌّ رَائِعٌ."] },
      { prompt: "Chumoli og'ir narsalarni ko'tara oladi.", words: ["حَمْلَ"], answers: ["تَسْتَطِيعُ النَّمْلَةُ حَمْلَ أَشْيَاءَ ثَقِيلَةٍ."] },
      { prompt: "Men otamning toshlarini ko'taraman.", words: ["أَثْقَالَ"], answers: ["أَرْفَعُ أَثْقَالَ أَبِي."] },
      { prompt: "Ertaga men toshlarni ko'taraman.", words: ["الْأَثْقَالَ"], answers: ["غَدًا سَأَرْفَعُ الْأَثْقَالَ."] },
      { prompt: "Kecha u (erkak) divanni ko'tardi.", words: ["رَفَعَ"], answers: ["رَفَعَ الْأَرِيكَةَ أَمْسِ."] },
      { prompt: "Siz (erkaklar) har qanday og'irlikni ko'tara olasizlarmi?", words: ["وَزْنٍ"], answers: ["هَلْ تَسْتَطِيعُونَ رَفْعَ أَيِّ وَزْنٍ؟"] },
      { prompt: "Sen (erkak) qanday og'irlikni ko'tara olasan?", words: ["وَزْنٍ"], answers: ["أَيَّ وَزْنٍ تَسْتَطِيعُ رَفْعَهُ؟"] },
      { prompt: "Yuk juda og'ir edi, shuning uchun u (erkak) uni ko'tarmadi.", answers: ["كَانَتِ الْكُتْلَةُ ثَقِيلَةً جِدًّا لِذَا لَمْ يَرْفَعْهَا."] },
      { prompt: "Agar bu juda yengil bo'lsa, men uni barmog'im bilan ko'taraman.", answers: ["إِذَا كَانَ خَفِيفًا جِدًّا فَسَأَرْفَعُهُ بِإِصْبَعِي."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni ko'tara olaman.", answers: ["أَسْتَطِيعُ رَفْعَهُ."] },
      { prompt: "Sen (erkak) uni ko'tara olasanmi?", answers: ["هَلْ تَسْتَطِيعُ رَفْعَهُ؟"] },
      { prompt: "Biz uni ko'tara olmaymiz.", answers: ["لَا نَسْتَطِيعُ رَفْعَهُ."] },
      { prompt: "Ular (erkaklar) divanni siljita oladilar.", answers: ["يَسْتَطِيعُونَ تَحْرِيكَ الْأَرِيكَةِ."] },
      { prompt: "Kecha men uni ko'tara olmadim.", answers: ["لَمْ أَسْتَطِعْ رَفْعَهُ أَمْسِ."] },
      { prompt: "Kecha u (ayol) tayoqni siljita olmadi.", answers: ["لَمْ تَسْتَطِعْ تَحْرِيكَ الْعَصَا أَمْسِ."] },
      { prompt: "Hech kim bu yukni ko'tara olmaydi.", answers: ["لَا يَسْتَطِيعُ أَحَدٌ رَفْعَ هَذِهِ الْكُتْلَةِ."] },
      { prompt: "Ertaga u (erkak) xokkey o'ynay oladi.", answers: ["غَدًا سَيَسْتَطِيعُ لَعِبَ الْهُوكِي."] },
      { prompt: "Men u yerda tayanch topa olmayman.", answers: ["لَا أَسْتَطِيعُ أَنْ أَجِدَ مَسْنَدًا هُنَاكَ."] },
      { prompt: "Siz ikkovingiz (Tom va Simka) divanni ko'tara olmaysiz.", answers: ["لَا تَسْتَطِيعَانِ رَفْعَ الْأَرِيكَةِ."] },
      { prompt: "Kecha siz (ayol) tayoqni divan ostidan chiqara olmadingiz.", answers: ["لَمْ تَسْتَطِيعِي إِخْرَاجَ الْعَصَا مِنْ تَحْتِ الْأَرِيكَةِ أَمْسِ."] },
      { prompt: "Sen (erkak) bilasanmi, fiksilar mashinani ko'tara olishini?", answers: ["هَلْ تَعْلَمُ أَنَّ الْفِيكْسِيزَ يَسْتَطِيعُونَ رَفْعَ سَيَّارَةٍ؟"] },
      { prompt: "Men uni ko'tara olmayman deb o'yladim.", answers: ["ظَنَنْتُ أَنِّي لَا أَسْتَطِيعُ رَفْعَهُ."] },
      { prompt: "Agar xohlasang (erkak), uni men bilan birga ko'tara olasan.", words: ["إِذَا أَرَدْتَ"], answers: ["إِذَا أَرَدْتَ فَأَنْتَ تَسْتَطِيعُ رَفْعَهُ مَعِي."] }
    ]
  },
  {
    items: [
      { prompt: "Men bilmayman.", answers: ["لَا أَعْلَمُ."] },
      { prompt: "Biz hozir bormaymiz.", answers: ["لَا نَذْهَبُ الْآنَ."] },
      { prompt: "Men (erkak) tayyor emasman.", answers: ["لَسْتُ مُسْتَعِدًّا."] },
      { prompt: "U (erkak) kuchli emas.", answers: ["لَيْسَ قَوِيًّا."] },
      { prompt: "Siz (ayol) kuchli emassiz.", answers: ["لَسْتِ قَوِيَّةً."] },
      { prompt: "Men uni ko'rmaganman.", answers: ["لَمْ أَرَهُ."] },
      { prompt: "Kecha men divanni ko'tarmadim.", answers: ["لَمْ أَرْفَعِ الْأَرِيكَةَ أَمْسِ."] },
      { prompt: "Ular (erkaklar) kecha kelmadilar.", answers: ["لَمْ يَأْتُوا أَمْسِ."] },
      { prompt: "Kecha ular (ayollar) divanni ko'tarmadilar.", answers: ["لَمْ يَرْفَعْنَ الْأَرِيكَةَ أَمْسِ."] },
      { prompt: "Ertaga men u yerga bormayman.", answers: ["لَنْ أَذْهَبَ إِلَى هُنَاكَ غَدًا."] },
      { prompt: "Nega sen (erkak) xokkey o'ynamaysan?", answers: ["لِمَ لَا تَلْعَبُ الْهُوكِي؟"] },
      { prompt: "Bu divan emas, bu richag.", words: ["بَلْ"], answers: ["هَذِهِ لَيْسَتْ أَرِيكَةً بَلْ عَتَلَةٌ."] },
      { prompt: "Bu og'ir emas, aksincha, juda yengil.", words: ["بَلْ"], answers: ["لَيْسَ هَذَا ثَقِيلًا بَلْ هُوَ خَفِيفٌ جِدًّا."] },
      { prompt: "Tayoqni men emas, Tom ko'tardi.", words: ["بَلْ"], answers: ["لَمْ أَرْفَعِ الْعَصَا بَلْ رَفَعَهَا تُومْ."] },
      { prompt: "Sen (erkak) ertaga ham uni ko'tara olmaysan.", answers: ["لَنْ تَسْتَطِيعَ رَفْعَهُ غَدًا أَيْضًا."] },
      { prompt: "Agar ularni ko'rmagan bo'lsang (erkak), ularning mavjudligini inkor qilma.", answers: ["إِنْ لَمْ تَرَهُمْ فَلَا تَنْفِ وُجُودَهُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Men sinab ko'rdim.", answers: ["جَرَّبْتُ."] },
      { prompt: "Nega sizlar (erkaklar) sinab ko'rmaysizlar?", answers: ["لِمَ لَا تُجَرِّبُونَ؟"] },
      { prompt: "Sen (erkak) menga ishonasanmi?", answers: ["هَلْ تُصَدِّقُنِي؟"] },
      { prompt: "Rostdan ham, ular (erkaklar) muvaffaqiyatsizlikka uchradilar.", words: ["لَقَدْ"], answers: ["لَقَدْ أَخْفَقُوا."] },
      { prompt: "Men ularga ishonmadim, shuning uchun sinab ko'rdim.", answers: ["لَمْ أُصَدِّقْهُمْ لِذَا جَرَّبْتُ."] },
      { prompt: "Agar sen (erkak) bugun sinab ko'rsang, muvaffaqiyatsizlikka uchramaysan.", answers: ["إِذَا جَرَّبْتَ الْيَوْمَ فَلَنْ تُخْفِقَ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening kabinetim kichik.", answers: ["مَكْتَبِي صَغِيرٌ."] },
      { prompt: "Sening (erkak) xonang katta.", answers: ["غُرْفَتُكَ كَبِيرَةٌ."] },
      { prompt: "Ularning (erkaklar) kabineti u yerda.", answers: ["مَكْتَبُهُمْ هُنَاكَ."] },
      { prompt: "Bizning oramizda sir bor.", answers: ["بَيْنَنَا سِرٌّ."] },
      { prompt: "Men sening (erkak) oldingdaman.", answers: ["أَنَا أَمَامَكَ."] },
      { prompt: "Sen (erkak) men bilan birgamisan?", answers: ["هَلْ أَنْتَ مَعِي؟"] },
      { prompt: "Uning (ayol) kabinetida tayoq bor.", answers: ["فِي مَكْتَبِهَا عَصًا."] },
      { prompt: "Tom bizning oldimizda divanni ko'tardi.", answers: ["رَفَعَ تُومْ الْأَرِيكَةَ أَمَامَنَا."] },
      { prompt: "Tayoq divan ostida edi, men uni chiqardim.", answers: ["كَانَتِ الْعَصَا تَحْتَ الْأَرِيكَةِ فَأَخْرَجْتُهَا."] },
      { prompt: "Biz sen (erkak) bilan emas, ular bilan qoldik.", answers: ["بَقِينَا مَعَهُمْ لَا مَعَكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Menimcha, u (erkak) kuchli.", words: ["فِيمَا أَظُنُّ"], answers: ["فِيمَا أَظُنُّ هُوَ قَوِيٌّ."] },
      { prompt: "Men o'ylayman, ular kichik.", answers: ["أَظُنُّ أَنَّهُمْ صِغَارٌ."] },
      { prompt: "Siz (erkaklar) richag og'ir deb o'ylaysizlarmi?", answers: ["هَلْ تَظُنُّونَ أَنَّ الْعَتَلَةَ ثَقِيلَةٌ؟"] },
      { prompt: "Menimcha, biz bu yerda tayanch topa olamiz.", words: ["فِيمَا أَظُنُّ"], answers: ["فِيمَا أَظُنُّ نَسْتَطِيعُ أَنْ نَجِدَ مَسْنَدًا هُنَا."] },
      { prompt: "Tom o'zining tayog'ini yo'qotdi deb o'yladi.", answers: ["ظَنَّ تُومْ أَنَّهُ فَقَدَ عَصَاهُ."] },
      { prompt: "Men u (erkak) divanni ko'targan deb o'yladim.", answers: ["ظَنَنْتُ أَنَّهُ رَفَعَ الْأَرِيكَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Balki u (erkak) kuchli.", words: ["رُبَّمَا"], answers: ["رُبَّمَا هُوَ قَوِيٌّ."] },
      { prompt: "Shubhasiz, bu haqiqat.", words: ["بِلَا شَكٍّ"], answers: ["بِلَا شَكٍّ هَذِهِ حَقِيقَةٌ."] },
      { prompt: "Balki ertaga biz tayanch topa olamiz.", words: ["رُبَّمَا"], answers: ["رُبَّمَا نَسْتَطِيعُ غَدًا أَنْ نَجِدَ مَسْنَدًا."] },
      { prompt: "Ajab emas, chunki divan juda og'ir.", words: ["لَا عَجَبَ"], answers: ["لَا عَجَبَ فَالْأَرِيكَةُ ثَقِيلَةٌ جِدًّا."] },
      { prompt: "Albatta, sen (erkak) uni ko'rasan.", words: ["بِلَا رَيْبٍ"], answers: ["بِلَا رَيْبٍ سَتَرَاهُ."] },
      { prompt: "Balki mushaklaring (erkak) kuchli bo'lar.", words: ["لَعَلَّ"], answers: ["لَعَلَّ عَضَلَاتِكَ تَكُونُ قَوِيَّةً."] }
    ]
  },
  {
    items: [
      { prompt: "Bu xokkey tayog'i o'z uzunligiga nisbatan juda yengil.", words: ["بِالنَّظَرِ إِلَى"], answers: ["عَصَا الْهُوكِي خَفِيفَةٌ جِدًّا بِالنَّظَرِ إِلَى طُولِهَا."] },
      { prompt: "Fiksilar o'z hajmlariga nisbatan fildan kuchliroq.", words: ["بِالنَّظَرِ إِلَى"], answers: ["الْفِيكْسِيزُ أَقْوَى مِنَ الْفِيلِ بِالنَّظَرِ إِلَى حَجْمِهِمْ."] },
      { prompt: "Men uni yuz marta sinab ko'rdim.", words: ["مِائَةَ مَرَّةٍ"], answers: ["جَرَّبْتُهُ مِائَةَ مَرَّةٍ."] },
      { prompt: "Bu yuk mendan ellik baravar og'ir.", words: ["ضِعْفًا"], answers: ["هَذِهِ الْكُتْلَةُ أَثْقَلُ مِنِّي بِخَمْسِينَ ضِعْفًا."] },
      { prompt: "Tom o'z bo'yidan ikki baravar balandga sakray oladi.", words: ["ضِعْفَ"], answers: ["يَسْتَطِيعُ تُومْ الْقَفْزَ ضِعْفَ طُولِهِ."] },
      { prompt: "Bu divan mendan yuz baravar og'ir, shuning uchun uni ko'tara olmayman.", words: ["بِمِائَةِ مَرَّةٍ"], answers: ["هَذِهِ الْأَرِيكَةُ أَثْقَلُ مِنِّي بِمِائَةِ مَرَّةٍ لِذَا لَا أَسْتَطِيعُ رَفْعَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Uni ko'tarish mening imkonimda.", words: ["فِي إِمْكَانِ"], answers: ["فِي إِمْكَانِي رَفْعُهُ."] },
      { prompt: "Divanni siljitish ularning imkonida.", words: ["فِي إِمْكَانِ"], answers: ["فِي إِمْكَانِهِمْ تَحْرِيكُ الْأَرِيكَةِ."] },
      { prompt: "Men uni o'zim ko'taraman.", words: ["بِنَفْسِ"], answers: ["سَأَرْفَعُهُ بِنَفْسِي."] },
      { prompt: "Odamlar divanni o'zlari ko'tarishdi.", words: ["بِأَنْفُسِهِمْ"], answers: ["رَفَعَ الْبَشَرُ الْأَرِيكَةَ بِأَنْفُسِهِمْ."] },
      { prompt: "Sen (erkak) mashinani o'zing ko'tarasan.", words: ["بِنَفْسِ"], answers: ["تَرْفَعُ السَّيَّارَةَ بِنَفْسِكَ."] },
      { prompt: "Agar men kuchli bo'lganimda, uni ko'targan bo'lardim.", words: ["لَوْ"], answers: ["لَوْ كُنْتُ قَوِيًّا لَرَفَعْتُهُ."] },
      { prompt: "Agar tayoq uzunroq bo'lganida, tayanch yaxshiroq bo'lardi.", words: ["لَوْ", "لَكَانَ"], answers: ["لَوْ كَانَتِ الْعَصَا أَطْوَلَ لَكَانَ الْمَسْنَدُ أَفْضَلَ."] },
      { prompt: "Agar sen (erkak) mashq qilganingda, kuchli bo'lar eding.", words: ["لَوْ"], answers: ["لَوْ تَدَرَّبْتَ لَكُنْتَ قَوِيًّا."] },
      { prompt: "Agar sen (ayol) uni sinab ko'rganingda, muvaffaqiyatsizlikka uchramas eding.", words: ["لَوْ"], answers: ["لَوْ جَرَّبْتِهِ لَمَا أَخْفَقْتِ."] },
      { prompt: "Agar sen (erkak) ularni ko'rganingda, ularning mavjudligini inkor qilmas eding.", words: ["لَوْ"], answers: ["لَوْ رَأَيْتَهُمْ لَمَا نَفَيْتَ وُجُودَهُمْ."] },
      { prompt: "Agar kecha biz tayanch topganimizda, richag ishlagan bo'lardi.", words: ["لَوْ"], answers: ["لَوْ وَجَدْنَا مَسْنَدًا أَمْسِ لَكَانَتِ الْعَتَلَةُ تَعْمَلُ."] },
      { prompt: "Agar divan yengil bo'lganida, uni ko'tarish bizning imkonimizda bo'lardi.", words: ["لَوْ", "لَكَانَ", "فِي إِمْكَانِ"], answers: ["لَوْ كَانَتِ الْأَرِيكَةُ خَفِيفَةً لَكَانَ فِي إِمْكَانِنَا رَفْعُهَا."] },
      { prompt: "Agar Tom xokkey tayog'ini olib kelganida, biz divanni siljita olgan bo'lardik.", words: ["لَوْ", "لَكَانَ"], answers: ["لَوْ أَحْضَرَ تُومْ عَصَا الْهُوكِي لَكَانَ فِي إِمْكَانِنَا تَحْرِيكُ الْأَرِيكَةِ."] },
      { prompt: "Agar odamlar fiksilar kabi kuchli bo'lganida, ular divanni o'zlari ko'targan bo'lardilar.", words: ["لَوْ", "لَكَانَ", "بِأَنْفُسِهِمْ"], answers: ["لَوْ كَانَ الْبَشَرُ أَقْوِيَاءَ مِثْلَ الْفِيكْسِيزِ لَكَانَ فِي إِمْكَانِهِمْ رَفْعُ الْأَرِيكَةِ بِأَنْفُسِهِمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Qara (erkak), u juda katta.", words: ["انْظُرْ"], answers: ["انْظُرْ إِنَّهُ كَبِيرٌ جِدًّا."] },
      { prompt: "Qarab tur (erkak), men uni ko'taraman.", words: ["رَاقِبْ"], answers: ["رَاقِبْ سَأَرْفَعُهُ."] },
      { prompt: "Boshla (erkak), men senga yordam beraman.", words: ["ابْدَأْ"], answers: ["ابْدَأْ سَأُسَاعِدُكَ."] },
      { prompt: "Tayoqqa bos (erkak).", words: ["اضْغَطْ"], answers: ["اضْغَطْ عَلَى الْعَصَا."] },
      { prompt: "Chetga tur (erkak), men divanni siljitaman.", words: ["ابْتَعِدْ"], answers: ["ابْتَعِدْ سَأُحَرِّكُ الْأَرِيكَةَ."] },
      { prompt: "Menga qalam olib kel (erkak).", words: ["أَحْضِرْ"], answers: ["أَحْضِرْ لِي قَلَمَ رَصَاصٍ."] },
      { prompt: "Qani, divanni tort (erkak).", words: ["هَيَّا"], answers: ["هَيَّا اسْحَبِ الْأَرِيكَةَ."] },
      { prompt: "Richagni ol (erkak) va xonadan chiq.", words: ["خُذِ", "اخْرُجْ"], answers: ["خُذِ الْعَتَلَةَ وَاخْرُجْ مِنَ الْغُرْفَةِ."] },
      { prompt: "Tom, divan ostiga qara (erkak) va tayoqni ol.", words: ["انْظُرْ", "خُذِ"], answers: ["يَا تُومْ انْظُرْ تَحْتَ الْأَرِيكَةِ وَخُذِ الْعَصَا."] },
      { prompt: "Qattiq bosma (erkak) va divandan uzoqlash.", words: ["ابْتَعِدْ"], answers: ["لَا تَضْغَطْ بِقُوَّةٍ وَابْتَعِدْ عَنِ الْأَرِيكَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Biz (erkaklar) tayyormiz.", answers: ["نَحْنُ مُسْتَعِدُّونَ."] },
      { prompt: "Kecha ular (erkaklar) yo'lga tushishdi.", answers: ["اِنْطَلَقُوا أَمْسِ."] },
      { prompt: "Mashq qilish vaqti keldi.", words: ["حَانَ الْوَقْتُ"], answers: ["حَانَ الْوَقْتُ لِلتَّدَرُّبِ."] },
      { prompt: "Yaxshisi men ertaga mashq qilaman.", words: ["مِنَ الْأَفْضَلِ"], answers: ["مِنَ الْأَفْضَلِ أَنْ أَتَدَرَّبَ غَدًا."] },
      { prompt: "Sen (ayol) tanangni kuchaytirish vaqti keldi.", words: ["حَانَ الْوَقْتُ", "تُقَوِّيَ"], answers: ["حَانَ الْوَقْتُ لِتُقَوِّيَ جِسْمَكِ."] },
      { prompt: "Yaxshisi sizlar (erkaklar) bu toshlar bilan mashq qilmanglar, ular juda og'ir.", words: ["مِنَ الْأَفْضَلِ"], answers: ["مِنَ الْأَفْضَلِ أَنْ لَا تَتَدَرَّبُوا بِهَذِهِ الْأَثْقَالِ فَهِيَ ثَقِيلَةٌ جِدًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Richagni ishlatish mumkin.", words: ["يُمْكِنُ"], answers: ["يُمْكِنُ اسْتِعْمَالُ الْعَتَلَةِ."] },
      { prompt: "Sen (erkak) mening tayog'imdan foydalanishing mumkin.", words: ["يُمْكِنُكَ"], answers: ["يُمْكِنُكَ اسْتِعْمَالُ عَصَايَ."] },
      { prompt: "Biz bu tayoqdan foydalanamiz.", words: ["سَنَسْتَعْمِلُ"], answers: ["سَنَسْتَعْمِلُ هَذِهِ الْعَصَا."] },
      { prompt: "Kecha biz tayoqdan foydalandik.", answers: ["اسْتَعْمَلْنَا الْعَصَا أَمْسِ."] },
      { prompt: "Nega sen (erkak) tayoqni xohlaysan?", answers: ["لِمَ تُرِيدُ الْعَصَا؟"] },
      { prompt: "Agar xohlasang (erkak), men senga yordam beraman.", words: ["إِذَا أَرَدْتَ"], answers: ["إِذَا أَرَدْتَ سَأُسَاعِدُكَ."] },
      { prompt: "Sizlar (erkaklar) xohlasangizlar, bu yerda tayanch topishingiz mumkin.", answers: ["إِذَا أَرَدْتُمْ يُمْكِنُكُمْ أَنْ تَجِدُوا مَسْنَدًا هُنَا."] },
      { prompt: "Ular (erkaklar) tayoqni xohlamadilar, shuning uchun biz uni ishlatmaymiz.", answers: ["لَمْ يُرِيدُوا الْعَصَا لِذَا لَنْ نَسْتَعْمِلَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men uni tortishga harakat qilaman.", words: ["سَأُحَاوِلُ"], answers: ["سَأُحَاوِلُ سَحْبَهُ."] },
      { prompt: "Men divanni siljitishga harakat qildim.", answers: ["حَاوَلْتُ تَحْرِيكَ الْأَرِيكَةِ."] },
      { prompt: "Kecha biz divanni tortdik.", answers: ["سَحَبْنَا الْأَرِيكَةَ أَمْسِ."] },
      { prompt: "Tom divanni bosdi.", words: ["ضَغَطَ"], answers: ["ضَغَطَ تُومْ عَلَى الْأَرِيكَةِ."] },
      { prompt: "Tayoqni divan ostidan chiqar (erkak).", answers: ["أَخْرِجِ الْعَصَا مِنْ تَحْتِ الْأَرِيكَةِ."] },
      { prompt: "Nega sen (erkak) menga tayoqni olib kelmading?", answers: ["لِمَ لَمْ تُحْضِرْ لِي الْعَصَا؟"] },
      { prompt: "Agar sen (erkak) bossang, men uni tortaman.", answers: ["إِذَا ضَغَطْتَ سَأَسْحَبُهُ."] },
      { prompt: "Ular (erkaklar) tayoqni divan ostidan chiqarishga harakat qildilar, lekin uni siljita olmadilar.", answers: ["حَاوَلُوا إِخْرَاجَ الْعَصَا مِنْ تَحْتِ الْأَرِيكَةِ وَلَكِنْ لَمْ يَسْتَطِيعُوا تَحْرِيكَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Tayoq tiqilib qolgan.", words: ["عَالِقَةٌ"], answers: ["الْعَصَا عَالِقَةٌ."] },
      { prompt: "Bu yuk polga yopishib qolgan.", words: ["مُلْتَصِقَةٌ"], answers: ["هَذِهِ الْكُتْلَةُ مُلْتَصِقَةٌ بِالْأَرْضِ."] },
      { prompt: "Taxta polga yopishib qoldi, shuning uchun biz undan uzoqlashdik.", answers: ["اِلْتَصَقَ اللَّوْحُ بِالْأَرْضِ فَابْتَعَدْنَا عَنْهُ."] },
      { prompt: "Kecha tayoq divan ostida tiqilib qoldi va biz uni chiqara olmadik.", answers: ["عَلِقَتِ الْعَصَا تَحْتَ الْأَرِيكَةِ أَمْسِ وَلَمْ نَسْتَطِعْ إِخْرَاجَهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men ertaga kelaman.", answers: ["سَآتِي غَدًا."] },
      { prompt: "Biz ko'ramiz.", answers: ["سَنَرَى."] },
      { prompt: "Men divanni ertaga tortaman.", answers: ["سَأَسْحَبُ الْأَرِيكَةَ غَدًا."] },
      { prompt: "Sen (ayol) ertaga ko'rasan.", answers: ["غَدًا سَتَرَيْنَ."] },
      { prompt: "U (ayol) uni ertaga chiqaradi.", answers: ["سَتُخْرِجُهُ غَدًا."] },
      { prompt: "Ular (erkaklar) richagdan foydalanadilar.", answers: ["سَيَسْتَعْمِلُونَ الْعَتَلَةَ."] },
      { prompt: "Sizlar (erkaklar) bu yerda tayanch topasizlar.", answers: ["سَتَجِدُونَ مَسْنَدًا هُنَا."] },
      { prompt: "Ular (ayollar) tayoqni olib kelishadi, men esa uni ishlataman.", answers: ["سَيُحْضِرْنَ الْعَصَا وَسَأَسْتَعْمِلُهَا."] }
    ]
  },
  {
    items: [
      { prompt: "Men sen (erkak) ga aytdim.", answers: ["قُلْتُ لَكَ."] },
      { prompt: "Kecha ular (erkaklar) keldilar.", answers: ["أَتَوْا أَمْسِ."] },
      { prompt: "Men tayog'imni yo'qotdim.", answers: ["فَقَدْتُ عَصَايَ."] },
      { prompt: "Men tayoqni olib keldim.", answers: ["أَحْضَرْتُ الْعَصَا."] },
      { prompt: "Sen (erkak) tayoqni olib keldingmi?", answers: ["هَلْ أَحْضَرْتَ الْعَصَا؟"] },
      { prompt: "Biz tayanch topdik.", answers: ["وَجَدْنَا مَسْنَدًا."] },
      { prompt: "U (ayol) divanni ko'tardi.", answers: ["رَفَعَتِ الْأَرِيكَةَ."] },
      { prompt: "Sizlar (erkaklar) nima dedingizlar?", answers: ["مَاذَا قُلْتُمْ؟"] },
      { prompt: "Sen (ayol) kecha richagni olib kelding.", answers: ["أَحْضَرْتِ الْعَتَلَةَ أَمْسِ."] },
      { prompt: "Ular (ayollar) uni ko'rdilar.", answers: ["رَأَيْنَهُ."] },
      { prompt: "Tom divanni emas, xokkey tayog'ini yo'qotdi.", answers: ["فَقَدَ تُومْ عَصَا الْهُوكِي لَا الْأَرِيكَةَ."] },
      { prompt: "Men senga (erkak) aytdim, lekin sen menga ishonmading.", answers: ["قُلْتُ لَكَ وَلَكِنَّكَ لَمْ تُصَدِّقْنِي."] }
    ]
  },
  {
    items: [
      { prompt: "Bu tayoq.", answers: ["هَذِهِ عَصًا."] },
      { prompt: "Bu mushak.", answers: ["هَذِهِ عَضَلَةٌ."] },
      { prompt: "Ana u tayoq.", answers: ["تِلْكَ عَصًا."] },
      { prompt: "Bu yuk, u esa taxta.", answers: ["هَذِهِ الْكُتْلَةُ وَذَلِكَ اللَّوْحُ."] },
      { prompt: "Mana tayoq, men uni topdim.", words: ["هَا هِيَ ذِي"], answers: ["هَا هِيَ ذِي الْعَصَا وَجَدْتُهَا."] },
      { prompt: "Bu sir juda qiziqarli.", answers: ["هَذَا السِّرُّ مُثِيرٌ جِدًّا."] }
    ]
  },
  {
    items: [
      { prompt: "Bu arg'imchoq.", words: ["أُرْجُوحَةٌ"], answers: ["هَذِهِ أُرْجُوحَةٌ."] },
      { prompt: "Bu richag uzun.", words: ["عَتَلَةٌ"], answers: ["هَذِهِ الْعَتَلَةُ طَوِيلَةٌ."] },
      { prompt: "Taxta yengil.", answers: ["اللَّوْحُ خَفِيفٌ."] },
      { prompt: "Bu tayanch juda kuchli.", answers: ["هَذَا الْمَسْنَدُ قَوِيٌّ جِدًّا."] },
      { prompt: "Richagning qisqa tomoni divan ostida.", answers: ["الْجَانِبُ الْقَصِيرُ لِلْعَتَلَةِ تَحْتَ الْأَرِيكَةِ."] },
      { prompt: "Arg'imchoqning ikki uchidan biri yerda.", answers: ["أَحَدُ طَرَفَيِ الْأُرْجُوحَةِ عَلَى الْأَرْضِ."] },
      { prompt: "Richag yelkasining uzunligi katta.", words: ["ذِرَاعِ"], answers: ["طُولُ ذِرَاعِ الْعَتَلَةِ كَبِيرٌ."] },
      { prompt: "Tayanch nuqtasi richag ostida.", answers: ["مَسْنَدُ الِارْتِكَازِ تَحْتَ الْعَتَلَةِ."] },
      { prompt: "Biz yukni richagning bir uchiga qo'ydik.", answers: ["وَضَعْنَا الْكُتْلَةَ عَلَى أَحَدِ طَرَفَيِ الْعَتَلَةِ."] },
      { prompt: "Agar taxtani tayanch nuqtasi ustiga qo'ysang (erkak), u arg'imchoq kabi ishlaydi.", answers: ["إِذَا وَضَعْتَ لَوْحًا عَلَى مَسْنَدِ ارْتِكَازٍ يَعْمَلُ مِثْلَ الْأُرْجُوحَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ikki uchdan biri qisqa.", answers: ["أَحَدُ الطَّرَفَيْنِ قَصِيرٌ."] },
      { prompt: "Ikki uchdan biri uzun, ikkinchisi esa qisqa.", answers: ["أَحَدُ الطَّرَفَيْنِ طَوِيلٌ وَالْآخَرُ قَصِيرٌ."] },
      { prompt: "Tom va Simka, siz ikkovingiz tayoqni siljita olmaysiz.", answers: ["يَا تُومْ وَيَا سِيمْكَا لَا تَسْتَطِيعَانِ تَحْرِيكَ الْعَصَا."] },
      { prompt: "Ajab emas, siz ikkovingiz uni ko'tara olmasangiz.", words: ["لَا عَجَبَ"], answers: ["لَا عَجَبَ أَنْ لَا تَسْتَطِيعَا رَفْعَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Divanni bosish qiyin.", words: ["الضَّغْطُ"], answers: ["الضَّغْطُ عَلَى الْأَرِيكَةِ صَعْبٌ."] },
      { prompt: "Tayoq divan ostiga qo'yiladi.", words: ["تُوضَعُ"], answers: ["تُوضَعُ الْعَصَا تَحْتَ الْأَرِيكَةِ."] },
      { prompt: "Yuk tayanch ustiga qo'yildi.", answers: ["وُضِعَتِ الْكُتْلَةُ عَلَى الْمَسْنَدِ."] },
      { prompt: "Tayoqni yuk ostiga qo'yish mumkin.", words: ["وَضْعُ"], answers: ["يُمْكِنُ وَضْعُ الْعَصَا تَحْتَ الْكُتْلَةِ."] },
      { prompt: "Tayoq yordamida divanni siljitish mumkin.", words: ["بِمُسَاعَدَةِ"], answers: ["بِمُسَاعَدَةِ الْعَصَا يُمْكِنُ تَحْرِيكُ الْأَرِيكَةِ."] },
      { prompt: "Uzunligini orttirish bilan richag kuchliroq bo'ladi.", words: ["بِزِيَادَةِ"], answers: ["بِزِيَادَةِ طُولِ الْعَتَلَةِ تُصْبِحُ أَقْوَى."] }
    ]
  },
  {
    items: [
      { prompt: "Bizga ertaga ham mashq qilish kerak.", answers: ["عَلَيْنَا أَنْ نَتَدَرَّبَ غَدًا أَيْضًا."] },
      { prompt: "Sizlarga (erkaklar) faqat bosish kerak.", answers: ["كُلُّ مَا عَلَيْكُمْ فِعْلُهُ هُوَ الضَّغْطُ."] },
      { prompt: "Menga faqat tayoqni olib kelish kerak.", answers: ["كُلُّ مَا عَلَيَّ فِعْلُهُ هُوَ إِحْضَارُ الْعَصَا."] },
      { prompt: "Bu degani bizga bu yerda tayanch topish kerak.", answers: ["هَذَا يَعْنِي أَنَّ عَلَيْنَا إِيجَادَ مَسْنَدٍ هُنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Mashq meni kuchliroq qiladi.", answers: ["التَّمْرِينُ يَجْعَلُنِي أَقْوَى."] },
      { prompt: "Mana shunday qilib richag divanni yengil qiladi.", words: ["وَهَكَذَا"], answers: ["وَهَكَذَا تَجْعَلُ الْعَتَلَةُ الْأَرِيكَةَ خَفِيفَةً."] },
      { prompt: "Uzun yelka richagni kuchliroq qiladi.", answers: ["الذِّرَاعُ الطَّوِيلَةُ تَجْعَلُ الْعَتَلَةَ أَقْوَى."] },
      { prompt: "Men sizlarni (erkaklar) kuchli qilaman.", answers: ["سَأَجْعَلُكُمْ أَقْوِيَاءَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men tayoqni tayanch sifatida ishlataman.", words: ["مَسْنَدًا"], answers: ["أَسْتَعْمِلُ الْعَصَا مَسْنَدًا."] },
      { prompt: "Taxtani tayanch sifatida ishlating (erkak).", words: ["مَسْنَدًا"], answers: ["اسْتَعْمِلِ اللَّوْحَ مَسْنَدًا."] },
      { prompt: "Tom og'irliklarni tayanch qilib qo'ydi.", words: ["مَسْنَدًا"], answers: ["وَضَعَ تُومْ الْأَثْقَالَ مَسْنَدًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men bir nechta toshni ko'taraman.", words: ["بَعْضَ"], answers: ["سَأَرْفَعُ بَعْضَ الْأَثْقَالِ."] },
      { prompt: "Sen (erkak) «Ilm kuchdir» degan maqolni eshitdingmi?", words: ["بِمَقُولَةِ"], answers: ["هَلْ سَمِعْتَ بِمَقُولَةِ «الْعِلْمُ قُوَّةٌ»؟"] },
      { prompt: "Jismoniy mashqlar senga (erkak) zarar qilmaydi.", words: ["تَضُرَّكَ"], answers: ["لَنْ تَضُرَّكَ التَّمْرِينَاتُ الرِّيَاضِيَّةُ."] },
      { prompt: "Bu og'ir, shunga qaramay men uni ko'taraman.", words: ["وَمَعَ ذَلِكَ"], answers: ["هَذَا ثَقِيلٌ وَمَعَ ذَلِكَ سَأَرْفَعُهُ."] },
      { prompt: "Ilm kuchdir, shunga qaramay bizga mashq qilish ham kerak.", words: ["وَمَعَ ذَلِكَ"], answers: ["الْعِلْمُ قُوَّةٌ وَمَعَ ذَلِكَ عَلَيْنَا أَنْ نَتَدَرَّبَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom kuchli, xuddi shuningdek Simka ham.", words: ["وَكَذَلِكَ"], answers: ["تُومْ قَوِيٌّ وَكَذَلِكَ سِيمْكَا."] },
      { prompt: "Men uni hoziroq olib kelaman.", words: ["فِي الْحَالِ"], answers: ["سَأُحْضِرُهُ فِي الْحَالِ."] },
      { prompt: "Aynan sen (erkak) aytganingdek.", words: ["تَمَامًا", "كَمَا"], answers: ["تَمَامًا كَمَا قُلْتَ."] },
      { prompt: "Demak, bu tayanch yaxshi.", words: ["إِذَنْ"], answers: ["إِذَنْ هَذَا الْمَسْنَدُ جَيِّدٌ."] },
      { prompt: "Divan og'ir, shuning uchun biz uni ko'tara olmaymiz.", words: ["لِذَا"], answers: ["الْأَرِيكَةُ ثَقِيلَةٌ لِذَا لَا نَسْتَطِيعُ رَفْعَهَا."] },
      { prompt: "Tayoq uzun, ammo u yengil.", words: ["وَلَكِنَّ"], answers: ["الْعَصَا طَوِيلَةٌ وَلَكِنَّهَا خَفِيفَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening mushaklarim kuchli.", answers: ["عَضَلَاتِي قَوِيَّةٌ."] },
      { prompt: "Men xokkey o'ynashni yaxshi ko'raman.", words: ["لَعِبَ"], answers: ["أُحِبُّ لَعِبَ الْهُوكِي."] },
      { prompt: "Agar mashq qilsang (erkak), mushaklaring kuchli bo'lib qoladi.", words: ["تُصْبِحُ"], answers: ["إِذَا تَدَرَّبْتَ تُصْبِحُ عَضَلَاتُكَ قَوِيَّةً."] },
      { prompt: "Ertaga biz xokkey o'ynash uchun chiqamiz.", answers: ["غَدًا سَنَخْرُجُ لِلَّعِبِ بِالْهُوكِي."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yerda shovqin-suron bor.", answers: ["هُنَا جَلَبَةٌ."] },
      { prompt: "Bu mavjudotlarning shakli qiziqarli.", answers: ["شَكْلُ هَذِهِ الْكَائِنَاتِ مُثِيرٌ."] },
      { prompt: "Mashinaning hajmi katta.", answers: ["حَجْمُ السَّيَّارَةِ كَبِيرٌ."] },
      { prompt: "Bu sirning sababi nima?", answers: ["مَا سَبَبُ هَذَا السِّرِّ؟"] },
      { prompt: "Fil sakray olmaydi.", words: ["الْقَفْزَ"], answers: ["لَا يَسْتَطِيعُ الْفِيلُ الْقَفْزَ."] },
      { prompt: "Haqiqatan ham, ularning mavjudligi sir.", answers: ["حَقِيقَةً وُجُودُهُمْ سِرٌّ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}