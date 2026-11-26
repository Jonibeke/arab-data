const mashq = [
  {
    items: [
      { prompt: "Muzlatgich qayerda?", words: ["الثَّلَّاجَةُ"], answers: ["أَيْنَ الثَّلَّاجَةُ؟"] },
      { prompt: "Saqich muzlatgichda.", words: ["الثَّلَّاجَةُ"], answers: ["الْعِلْكُ فِي الثَّلَّاجَةِ."] },
      { prompt: "Muzlatgich yangi va katta.", words: ["الثَّلَّاجَةُ"], answers: ["الثَّلَّاجَةُ جَدِيدَةٌ وَكَبِيرَةٌ."] },
      { prompt: "Onam muzlatgichni ochdi.", words: ["الثَّلَّاجَةُ"], answers: ["فَتَحَتْ أُمِّي الثَّلَّاجَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Uy vazifalarim tugadi.", words: ["وَاجِبَاتٌ"], answers: ["انْتَهَتْ وَاجِبَاتِي."] },
      { prompt: "Navbat kimniki?", words: ["دَوْرٌ"], answers: ["لِمَنِ الدَّوْرُ؟"] },
      { prompt: "Yaxshi, hamma uy vazifalarini tugatdim.", words: ["جَيِّدٌ", "كُلٌّ"], answers: ["جَيِّدٌ، أَنْهَيْتُ كُلَّ الْوَاجِبَاتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) senga (erkak) tegdim.", answers: ["لَمَسْتُكَ."] },
      { prompt: "Men (erkak) senga (ayol) tegdim.", answers: ["لَمَسْتُكِ."] },
      { prompt: "Men (erkak) u yerdan chiqdim.", answers: ["خَرَجْتُ مِنْ هُنَاكَ."] },
      { prompt: "Sen (erkak) kecha xonadan chiqding.", words: ["غُرْفَةٌ"], answers: ["خَرَجْتَ مِنَ الْغُرْفَةِ أَمْسِ."] },
      { prompt: "Men (erkak) uni (saqichni) muzlatgichga qo'ydim.", words: ["وَضَعَ"], answers: ["وَضَعْتُهُ فِي الثَّلَّاجَةِ."] },
      { prompt: "Biz kecha uni (ayol) ko'rdik.", answers: ["رَأَيْنَاهَا أَمْسِ."] },
      { prompt: "Men (erkak) senga (erkak) kecha aytdim.", answers: ["أَخْبَرْتُكَ أَمْسِ."] },
      { prompt: "Sen (erkak) menga kecha aytding.", answers: ["أَخْبَرْتَنِي أَمْسِ."] },
      { prompt: "Sen (ayol) menga kecha aytding.", answers: ["أَخْبَرْتِنِي أَمْسِ."] },
      { prompt: "Sen (erkak) meni kecha tashlab ketding.", words: ["تَرَكَ"], answers: ["تَرَكْتَنِي أَمْسِ."] },
      { prompt: "Onam uni (qalamni) stolga qo'ydi.", words: ["وَضَعَ"], answers: ["وَضَعَتْهُ أُمِّي عَلَى الطَّاوِلَةِ."] },
      { prompt: "Simka (ayol) Nolikni ushlab oldi.", words: ["أَمْسَكَ"], answers: ["أَمْسَكَتْ سِيمْكَا بِنُولِكَ."] },
      { prompt: "Biz kecha senga (erkak) yordam berdik.", answers: ["سَاعَدْنَاكَ أَمْسِ."] },
      { prompt: "Ular (erkaklar) bizni kecha ko'rdilar.", answers: ["رَأَوْنَا أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) tiqilib qoldim.", words: ["عَلِقَ"], answers: ["عَلِقْتُ."] },
      { prompt: "Sen (erkak) tiqilib qolibsan.", words: ["عَالِقٌ"], answers: ["أَنْتَ عَالِقٌ."] },
      { prompt: "Simka (ayol) eshikda tiqilib qoldi.", words: ["عَلِقَ"], answers: ["عَلِقَتْ سِيمْكَا فِي الْبَابِ."] },
      { prompt: "Saqich shimimga yopishib qoldi.", words: ["عَلِقَ", "الْعِلْكُ"], answers: ["عَلِقَ الْعِلْكُ بِسِرْوَالِي."] }
    ]
  },
  {
    items: [
      { prompt: "Iltimos, kut (ayolga aytyapman).", words: ["أَرْجُوكِ"], answers: ["أَرْجُوكِ، انْتَظِرِي."] },
      { prompt: "Iltimos, menga yordam bering (sizlar).", words: ["أَرْجُوكُمْ"], answers: ["أَرْجُوكُمْ، سَاعِدُونِي."] }
    ]
  },
  {
    items: [
      { prompt: "Qara (erkak)!", answers: ["انْظُرْ!"] },
      { prompt: "Qara (ayol)!", answers: ["انْظُرِي!"] },
      { prompt: "Qaranglar!", answers: ["انْظُرُوا!"] },
      { prompt: "Qani, menga yordam ber (erkak).", words: ["هَيَّا"], answers: ["هَيَّا سَاعِدْنِي."] },
      { prompt: "Menga yordam ber (ayol).", answers: ["سَاعِدِينِي."] },
      { prompt: "Menga ayt (erkak), sen qayerdasan?", answers: ["أَخْبِرْنِي، أَيْنَ أَنْتَ؟"] },
      { prompt: "Menga ayt (ayol), sen qayerdasan?", answers: ["أَخْبِرِينِي، أَيْنَ أَنْتِ؟"] },
      { prompt: "Shu yerda qol (ayol).", words: ["ابْقَيْ"], answers: ["ابْقَيْ هُنَا."] },
      { prompt: "Shu yerda qolinglar.", words: ["ابْقَوْا"], answers: ["ابْقَوْا هُنَا."] },
      { prompt: "Aqlli bo'linglar.", words: ["أَذْكِيَاءُ"], answers: ["كُونُوا أَذْكِيَاءَ."] },
      { prompt: "Bu saqichni sinab ko'r (erkak).", words: ["جَرِّبْ"], answers: ["جَرِّبْ هَذَا الْعِلْكَ."] },
      { prompt: "Tasavvur qil (erkak), muzlatgich qorong'i.", words: ["افْتَرِضْ"], answers: ["افْتَرِضْ أَنَّ الثَّلَّاجَةَ مُظْلِمَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Meni tashlab ketma (erkak).", answers: ["لَا تَتْرُكْنِي."] },
      { prompt: "Meni tashlab ketma (ayol).", answers: ["لَا تَتْرُكِينِي."] },
      { prompt: "Meni tashlab ketmanglar.", answers: ["لَا تَتْرُكُونِي."] },
      { prompt: "Uni (saqichni) tashlab ketma (erkak).", answers: ["لَا تَتْرُكْهُ."] },
      { prompt: "Uni (ayol) tashlab ketma (ayol).", answers: ["لَا تَتْرُكِيهَا."] },
      { prompt: "Bu yerda gapirma (erkak).", answers: ["لَا تَتَكَلَّمْ هُنَا."] },
      { prompt: "Eshikni ochma (ayol).", answers: ["لَا تَفْتَحِي الْبَابَ."] },
      { prompt: "U (ayol) meni hozir tashlab ketmayapti.", answers: ["هِيَ لَا تَتْرُكُنِي الْآنَ."] }
    ]
  },
  {
    instruction: "«لَنْ» bilan kelasi zamondagi inkor gap tuzing.",
    items: [
      { prompt: "Men (erkak) unday qilmayman.", answers: ["لَنْ أَفْعَلَ."] },
      { prompt: "Biz uni (saqichni) tashlab ketmaymiz.", answers: ["لَنْ نَتْرُكَهُ."] },
      { prompt: "Sen (erkak) uzoq qolmaysan.", words: ["طَوِيلًا"], answers: ["لَنْ تَبْقَى طَوِيلًا."] },
      { prompt: "Sen (ayol) bu yerda qolmaysan.", answers: ["لَنْ تَبْقَيْ هُنَا."] },
      { prompt: "Sen (ayol) meni tashlab ketmaysan.", answers: ["لَنْ تَتْرُكِينِي."] },
      { prompt: "U (ayol) bugun kelmaydi.", answers: ["لَنْ تَأْتِيَ الْيَوْمَ."] },
      { prompt: "Men (erkak) ertaga muzlatgichga kirmayman.", words: ["الثَّلَّاجَةُ"], answers: ["لَنْ أَدْخُلَ الثَّلَّاجَةَ غَدًا."] },
      { prompt: "Biz bu yerda uzoq kutmaymiz.", words: ["طَوِيلًا"], answers: ["لَنْ نَنْتَظِرَ طَوِيلًا هُنَا."] },
      { prompt: "Ular (erkaklar) bizga yordam bermaydilar.", answers: ["لَنْ يُسَاعِدُونَا."] },
      { prompt: "Nolik ertaga muzlatgichga qaytmaydi.", words: ["الثَّلَّاجَةُ"], answers: ["لَنْ يَعُودَ نُولِكُ إِلَى الثَّلَّاجَةِ غَدًا."] }
    ]
  },
  {
    instruction: "«خَشِيَ» fe'lidan foydalaning.",
    items: [
      { prompt: "Men (erkak) qorong'ulikdan qo'rqaman.", answers: ["أَخْشَى الظَّلَامَ."] },
      { prompt: "Hech narsadan qo'rqma (erkak).", answers: ["لَا تَخْشَ شَيْئًا."] },
      { prompt: "Qo'rqma (ayol), men shu yerdaman.", answers: ["لَا تَخْشَيْ، أَنَا هُنَا."] }
    ]
  },
  {
    instruction: "«إِنَّ» yoki «أَنَّ» va olmosh qo'shimchasi bilan gap tuzing.",
    items: [
      { prompt: "Bu saqich.", words: ["الْعِلْكُ"], answers: ["إِنَّهُ الْعِلْكُ."] },
      { prompt: "Bu muzlatgich.", words: ["الثَّلَّاجَةُ"], answers: ["إِنَّهَا الثَّلَّاجَةُ."] },
      { prompt: "Ular odamlar.", words: ["بَشَرٌ"], answers: ["إِنَّهُمْ بَشَرٌ."] },
      { prompt: "Men (erkak) bilaman, sen (erkak) tiqilib qolgansan.", words: ["عَالِقٌ"], answers: ["أَعْلَمُ أَنَّكَ عَالِقٌ."] },
      { prompt: "Men (erkak) bilaman, u (ayol) shu yerda.", answers: ["أَعْلَمُ أَنَّهَا هُنَا."] },
      { prompt: "Men (erkak) bilaman, biz tiqilib qoldik.", words: ["عَالِقٌ"], answers: ["أَعْلَمُ أَنَّنَا عَالِقُونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) qayerdasan?", words: ["أَيْنَ"], answers: ["أَيْنَ أَنْتَ؟"] },
      { prompt: "Bu nima?", answers: ["مَا هَذَا؟"] },
      { prompt: "Nega sen (erkak) yig'layapsan?", words: ["لِمَاذَا"], answers: ["لِمَاذَا تَبْكِي؟"] },
      { prompt: "Sen (ayol) nega ekanini bilasanmi?", words: ["هَلْ", "لِمَاذَا"], answers: ["هَلْ تَعْلَمِينَ لِمَاذَا؟"] },
      { prompt: "Muzlatgich qanday ishlaydi?", words: ["كَيْفَ"], answers: ["كَيْفَ تَعْمَلُ الثَّلَّاجَةُ؟"] },
      { prompt: "Sen (erkak) hozir nima qilyapsan?", words: ["مَاذَا"], answers: ["مَاذَا تَفْعَلُ الْآنَ؟"] },
      { prompt: "Sen (erkak) bu yerga qanday kelding?", words: ["كَيْفَ"], answers: ["كَيْفَ جِئْتَ إِلَى هُنَا؟"] },
      { prompt: "Sen (erkak) bilasanmi, Tom (erkak) qayerda?", words: ["هَلْ", "أَيْنَ"], answers: ["هَلْ تَعْلَمُ أَيْنَ تُومُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Nima bo'ldi?", words: ["حَدَثَ"], answers: ["مَاذَا حَدَثَ؟"] },
      { prompt: "Kecha bu yerda nima bo'ldi?", words: ["حَدَثَ"], answers: ["مَاذَا حَدَثَ هُنَا أَمْسِ؟"] },
      { prompt: "Men (erkak) nima bo'lganini bilmayman.", words: ["حَدَثَ"], answers: ["لَا أَعْلَمُ مَاذَا حَدَثَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu oq bo'lak.", words: ["كُتْلَةٌ"], answers: ["هَذِهِ كُتْلَةٌ بَيْضَاءُ."] },
      { prompt: "Muzlatgichda katta muz bo'lagi bor.", words: ["كُتْلَةٌ"], answers: ["فِي الثَّلَّاجَةِ كُتْلَةٌ كَبِيرَةٌ مِنَ الثَّلْجِ."] }
    ]
  },
  {
    items: [
      { prompt: "Saqichni kim oldi?", words: ["الْعِلْكُ"], answers: ["مَنْ أَخَذَ الْعِلْكَ؟"] },
      { prompt: "Men (erkak) saqichni yaxshi ko'raman.", words: ["الْعِلْكُ"], answers: ["أُحِبُّ الْعِلْكَ."] },
      { prompt: "Men (erkak) yangi shim sotib oldim.", words: ["سِرْوَالٌ"], answers: ["اشْتَرَيْتُ سِرْوَالًا جَدِيدًا."] },
      { prompt: "Tom (erkak) saqichni chaynadi.", words: ["الْعِلْكَةُ"], answers: ["مَضَغَ تُومُ الْعِلْكَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) uni (Nolikni) ozod qildi.", words: ["حَرَّرَ"], answers: ["حَرَّرَهُ تُومُ."] },
      { prompt: "Meni ozod qil, iltimos (erkakka aytyapman)!", words: ["حَرَّرَ"], answers: ["حَرِّرْنِي، أَرْجُوكَ!"] },
      { prompt: "Men (erkak) seni (erkak) bu saqichdan ozod qilaman.", words: ["حَرَّرَ"], answers: ["سَأُحَرِّرُكَ مِنْ هَذَا الْعِلْكِ."] }
    ]
  },
  {
    instruction: "«لَدَى» bilan egalik gapini tuzing.",
    items: [
      { prompt: "Menda savol bor.", answers: ["لَدَيَّ سُؤَالٌ."] },
      { prompt: "Bizda muzlatgich bor.", words: ["الثَّلَّاجَةُ"], answers: ["لَدَيْنَا ثَلَّاجَةٌ."] },
      { prompt: "Senda (erkak) uy vazifasi bormi?", words: ["وَاجِبَاتٌ"], answers: ["هَلْ لَدَيْكَ وَاجِبَاتٌ؟"] },
      { prompt: "Bizda hozir vaqt yo'q.", answers: ["لَيْسَ لَدَيْنَا وَقْتٌ الْآنَ."] },
      { prompt: "Unda (ayol) issiq kiyimlar yo'q.", answers: ["لَيْسَ لَدَيْهَا مَلَابِسُ دَافِئَةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu yaxshi fikr.", words: ["فِكْرَةٌ"], answers: ["هَذِهِ فِكْرَةٌ جَيِّدَةٌ."] },
      { prompt: "Sening (erkak) fikring qanday?", words: ["فِكْرَةٌ"], answers: ["مَا فِكْرَتُكَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Suv muzlab qoldi.", words: ["تَجَمَّدَ"], answers: ["تَجَمَّدَ الْمَاءُ."] },
      { prompt: "Onam go'shtni muzlatdi.", words: ["جَمَّدَ"], answers: ["جَمَّدَتْ أُمِّي اللَّحْمَ."] },
      { prompt: "Biz uni (saqichni) muzlatamiz.", words: ["جَمَّدَ"], answers: ["سَنُجَمِّدُهُ."] },
      { prompt: "Saqich muzlab qoldi va yerga tushdi.", words: ["تَجَمَّدَ", "وَقَعَ"], answers: ["تَجَمَّدَ الْعِلْكُ وَوَقَعَ عَلَى الْأَرْضِ."] }
    ]
  },
  {
    instruction: "«سَـ» bilan kelasi zamon gapini tuzing.",
    items: [
      { prompt: "Men (erkak) kutaman.", answers: ["سَأَنْتَظِرُ."] },
      { prompt: "Men (erkak) shu yerda qolaman.", answers: ["سَأَبْقَى هُنَا."] },
      { prompt: "Sen (erkak) ertaga qolasan.", answers: ["سَتَبْقَى غَدًا."] },
      { prompt: "Sen (ayol) ertaga kelasan.", answers: ["سَتَأْتِينَ غَدًا."] },
      { prompt: "Men (erkak) ertaga u yerga boraman.", answers: ["سَأَذْهَبُ إِلَى هُنَاكَ غَدًا."] },
      { prompt: "Biz ertaga eshikni ochamiz.", answers: ["سَنَفْتَحُ الْبَابَ غَدًا."] },
      { prompt: "Nolik ertaga muzlatgichga kiradi.", words: ["الثَّلَّاجَةُ"], answers: ["سَيَدْخُلُ نُولِكُ الثَّلَّاجَةَ غَدًا."] },
      { prompt: "Ular (erkaklar) bizni kutishadi.", answers: ["سَيَنْتَظِرُونَنَا."] },
      { prompt: "Men (erkak) senga (erkak) issiq kiyimlar olib kelaman.", answers: ["سَأُحْضِرُ لَكَ مَلَابِسَ دَافِئَةً."] },
      { prompt: "Simka (ayol) ertaga bizga hamma narsani tushuntirib beradi.", answers: ["سَتَشْرَحُ سِيمْكَا لَنَا كُلَّ شَيْءٍ غَدًا."] }
    ]
  },
  {
    instruction: "«عِنْدَمَا» bilan gap tuzing.",
    items: [
      { prompt: "Men (erkak) kelganimda, Tom (erkak) uyda edi.", answers: ["عِنْدَمَا جِئْتُ، كَانَ تُومُ فِي الْبَيْتِ."] },
      { prompt: "Sen (erkak) chiqqaningda, men (erkak) shu yerda kutdim.", answers: ["عِنْدَمَا خَرَجْتَ، انْتَظَرْتُ هُنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) ketgandan keyin men (erkak) uxladim.", answers: ["بَعْدَ أَنْ ذَهَبَ تُومُ، نِمْتُ."] },
      { prompt: "Biz ovqatlangandan keyin muzlatgichni yopdik.", words: ["الثَّلَّاجَةُ"], answers: ["بَعْدَ أَنْ أَكَلْنَا، أَغْلَقْنَا الثَّلَّاجَةَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) suv issiq bo'lguncha kutdim.", words: ["سَاخِنٌ"], answers: ["انْتَظَرْتُ حَتَّى صَارَ الْمَاءُ سَاخِنًا."] },
      { prompt: "Simka (ayol) muzlatgichdan chiqqunicha Tom (erkak) kutdi.", words: ["الثَّلَّاجَةُ"], answers: ["انْتَظَرَ تُومُ حَتَّى خَرَجَتْ سِيمْكَا مِنَ الثَّلَّاجَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) bilmoqchiman.", answers: ["أُرِيدُ أَنْ أَعْلَمَ."] },
      { prompt: "Men (erkak) kelishni xohlayman.", answers: ["أُرِيدُ أَنْ آتِيَ."] },
      { prompt: "Sen (erkak) ketishni xohlaysanmi?", answers: ["هَلْ تُرِيدُ أَنْ تَذْهَبَ؟"] },
      { prompt: "Men (erkak) qaytishni xohlamayman.", words: ["الْعَوْدَةُ"], answers: ["لَا أُرِيدُ الْعَوْدَةَ."] },
      { prompt: "Biz hech narsa qilishni xohlamaymiz.", answers: ["لَا نُرِيدُ أَنْ نَفْعَلَ شَيْئًا."] },
      { prompt: "Simka (ayol) muzlatgichga kirishni xohlamaydi.", words: ["الثَّلَّاجَةُ"], answers: ["لَا تُرِيدُ سِيمْكَا أَنْ تَدْخُلَ الثَّلَّاجَةَ."] },
      { prompt: "Sen (ayol) bu yerda qolishni xohlamaysan.", answers: ["لَا تُرِيدِينَ أَنْ تَبْقَيْ هُنَا."] },
      { prompt: "Ular (erkaklar) bizga yordam berishni xohlaydilar.", answers: ["يُرِيدُونَ أَنْ يُسَاعِدُونَا."] }
    ]
  },
  {
    items: [
      { prompt: "O'zingni qo'lga ol (erkak)!", words: ["تَمَاسَكَ"], answers: ["تَمَاسَكْ!"] },
      { prompt: "O'zingni qo'lga ol (ayol), men shu yerdaman.", words: ["تَمَاسَكَ"], answers: ["تَمَاسَكِي، أَنَا هُنَا."] },
      { prompt: "Nolik o'zini qo'lga ola olmadi.", words: ["تَمَاسَكَ"], answers: ["لَمْ يَسْتَطِعْ نُولِكُ أَنْ يَتَمَاسَكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) sen (erkak) bilanman.", answers: ["أَنَا مَعَكَ."] },
      { prompt: "U (ayol) men bilan.", answers: ["هِيَ مَعِي."] },
      { prompt: "Tom (erkak) mendan qo'rqadi.", answers: ["يَخَافُ تُومُ مِنِّي."] },
      { prompt: "Biz sizlardan (erkaklar) qo'rqmaymiz.", answers: ["لَا نَخَافُ مِنْكُمْ."] },
      { prompt: "Nolik uning (ayol) ustiga o'tirdi.", words: ["جَلَسَ"], answers: ["جَلَسَ نُولِكُ عَلَيْهَا."] },
      { prompt: "Meni mahkam ushla (erkak).", words: ["أَمْسَكَ"], answers: ["أَمْسِكْ بِي بِقُوَّةٍ."] },
      { prompt: "Biz sizlar (erkaklar) haqida gapirdik.", answers: ["تَكَلَّمْنَا عَنْكُمْ."] },
      { prompt: "Men (erkak) u (erkak) haqida hech narsa bilmayman.", answers: ["لَا أَعْلَمُ شَيْئًا عَنْهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) senga (erkak) hozir tushuntirib beryapman.", words: ["شَرَحَ"], answers: ["أَشْرَحُ لَكَ الْآنَ."] },
      { prompt: "Tom (erkak) bizga kecha tushuntirdi.", words: ["شَرَحَ"], answers: ["شَرَحَ لَنَا تُومُ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Muzlatgichda nasos bor.", words: ["مِضَخَّةٌ"], answers: ["فِي الثَّلَّاجَةِ مِضَخَّةٌ."] },
      { prompt: "Gaz uzun quvurda.", words: ["غَازٌ", "أُنْبُوبٌ"], answers: ["الْغَازُ فِي الْأُنْبُوبِ الطَّوِيلِ."] },
      { prompt: "Bu quvur muzlatgich uchun maxsus.", words: ["خَاصٌّ", "أُنْبُوبٌ"], answers: ["هَذَا الْأُنْبُوبُ خَاصٌّ بِالثَّلَّاجَةِ."] },
      { prompt: "Nasos maxsus suyuqlikni uzun quvur ichiga haydaydi.", words: ["دَفَعَ", "سَائِلٌ"], answers: ["تَدْفَعُ الْمِضَخَّةُ سَائِلًا خَاصًّا دَاخِلَ أُنْبُوبٍ طَوِيلٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Suv muzga aylandi.", words: ["تَحَوَّلَ"], answers: ["تَحَوَّلَ الْمَاءُ إِلَى ثَلْجٍ."] },
      { prompt: "Gaz suyuqlikka aylanadi.", words: ["تَحَوَّلَ", "غَازٌ"], answers: ["يَتَحَوَّلُ الْغَازُ إِلَى سَائِلٍ."] },
      { prompt: "Suyuqlik gazga, keyin yana suyuqlikka aylanadi.", words: ["تَحَوَّلَ"], answers: ["يَتَحَوَّلُ السَّائِلُ إِلَى غَازٍ ثُمَّ يَتَحَوَّلُ مَرَّةً أُخْرَى إِلَى سَائِلٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Eshik yopiq, shuning uchun men (erkak) kutaman.", words: ["لِذَا"], answers: ["الْبَابُ مُغْلَقٌ، لِذَا أَنْتَظِرُ."] },
      { prompt: "U (ayol) uxlayapti, shuning uchun biz jim turibmiz.", words: ["لِذَا"], answers: ["هِيَ نَائِمَةٌ، لِذَا نَحْنُ هَادِئُونَ."] },
      { prompt: "Men (erkak) qo'rqdim, shuning uchun qochdim.", words: ["لِذَلِكَ"], answers: ["خِفْتُ، لِذَلِكَ هَرَبْتُ."] },
      { prompt: "Muzlatgich sovuq bo'lsa ham, Nolik kirdi.", words: ["مَعَ أَنَّ"], answers: ["مَعَ أَنَّ الثَّلَّاجَةَ بَارِدَةٌ، دَخَلَ نُولِكُ."] },
      { prompt: "Garchi men (erkak) qo'rqsam ham, men (erkak) qolaman.", words: ["مَعَ أَنَّ"], answers: ["مَعَ أَنَّنِي أَخْشَى، سَأَبْقَى."] }
    ]
  },
  {
    items: [
      { prompt: "Muzlatgich orqasida issiqlik bor.", words: ["حَرَارَةٌ"], answers: ["خَلْفَ الثَّلَّاجَةِ حَرَارَةٌ."] },
      { prompt: "Men (erkak) eshikni tortdim.", words: ["سَحَبَ"], answers: ["سَحَبْتُ الْبَابَ."] },
      { prompt: "Tom (erkak) uni (Nolikni) itarib yubordi.", words: ["دَفَعَ"], answers: ["دَفَعَهُ تُومُ."] },
      { prompt: "Bu to'plangan issiqlikka havoga chiqib ketishga imkon beradi.", words: ["سَمَحَ", "الْمَجْمُوعَةُ"], answers: ["هَذَا يَسْمَحُ لِلْحَرَارَةِ الْمَجْمُوعَةِ بِالْهُرُوبِ إِلَى الْهَوَاءِ."] }
    ]
  },
  {
    instruction: "«أَتَمَنَّى لَوْ» bilan gap tuzing.",
    items: [
      { prompt: "Qani edi men (erkak) uyda bo'lsam.", answers: ["أَتَمَنَّى لَوْ كُنْتُ فِي الْبَيْتِ."] },
      { prompt: "Qani edi sen (erkak) shu yerda bo'lsang.", answers: ["أَتَمَنَّى لَوْ كُنْتَ هُنَا."] },
      { prompt: "Qani edi biz hozir iliq joyda bo'lsak.", words: ["مَكَانٌ", "دَافِئٌ"], answers: ["أَتَمَنَّى لَوْ كُنَّا فِي مَكَانٍ دَافِئٍ الْآنَ."] },
      { prompt: "Qani edi u (ayol) muzlatgichda bo'lmasa.", answers: ["أَتَمَنَّى لَوْ لَمْ تَكُنْ فِي الثَّلَّاجَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Muzlatgich sovuq.", words: ["بَارِدٌ"], answers: ["الثَّلَّاجَةُ بَارِدَةٌ."] },
      { prompt: "Bugun havo iliq.", words: ["الْجَوُّ", "دَافِئٌ"], answers: ["الْجَوُّ دَافِئٌ الْيَوْمَ."] },
      { prompt: "Suv issiq.", words: ["سَاخِنٌ"], answers: ["الْمَاءُ سَاخِنٌ.", "الْمَاءُ حَارٌّ."] },
      { prompt: "Muzlatgich orqasidagi quvurlar issiq.", words: ["حَارٌّ"], answers: ["الْأَنَابِيبُ خَلْفَ الثَّلَّاجَةِ حَارَّةٌ."] },
      { prompt: "Sovuq havo xonani sovuq qiladi.", words: ["يَجْعَلُ", "بَارِدٌ"], answers: ["الْهَوَاءُ الْبَارِدُ يَجْعَلُ الْغُرْفَةَ بَارِدَةً."] },
      { prompt: "Qishki kiyim meni (erkak) iliq qiladi.", words: ["يَجْعَلُ", "دَافِئٌ"], answers: ["الْمَلَابِسُ الشِّتَوِيَّةُ تَجْعَلُنِي دَافِئًا."] }
    ]
  },
  {
    items: [
      { prompt: "Qishki kiyimlar shkafda.", words: ["مَلَابِسُ", "شِتَوِيَّةٌ"], answers: ["الْمَلَابِسُ الشِّتَوِيَّةُ فِي الْخِزَانَةِ."] },
      { prompt: "Bir nechta do'stim bu yerda.", words: ["بَعْضُ"], answers: ["بَعْضُ أَصْدِقَائِي هُنَا."] },
      { prompt: "Onam bir nechta qishki kiyim sotib oldi.", words: ["بَعْضُ"], answers: ["اشْتَرَتْ أُمِّي بَعْضَ الْمَلَابِسِ الشِّتَوِيَّةِ."] },
      { prompt: "Sizlarda (erkaklar) biror savol bormi?", words: ["أَيُّ"], answers: ["هَلْ لَدَيْكُمْ أَيُّ سُؤَالٍ؟"] },
      { prompt: "Menda hech qanday kiyim yo'q.", words: ["أَيُّ"], answers: ["لَيْسَ لَدَيَّ أَيُّ مَلَابِسَ."] }
    ]
  },
  {
    items: [
      { prompt: "Bizga vaqt kerak.", words: ["أَحْتَاجُ"], answers: ["نَحْتَاجُ إِلَى وَقْتٍ."] },
      { prompt: "Menga issiq kiyim kerak.", words: ["أَحْتَاجُ"], answers: ["أَحْتَاجُ إِلَى مَلَابِسَ دَافِئَةٍ."] },
      { prompt: "Menga u (saqich) kerak.", words: ["أَحْتَاجُ"], answers: ["أَحْتَاجُ إِلَيْهِ."] },
      { prompt: "Senga (erkak) yordam kerak.", words: ["يَحْتَاجُ"], answers: ["تَحْتَاجُ إِلَى مُسَاعَدَةٍ."] },
      { prompt: "Senga (ayol) u (muzlatgich) kerakmi?", words: ["تَحْتَاجِينَ"], answers: ["هَلْ تَحْتَاجِينَ إِلَيْهَا؟"] },
      { prompt: "Nega ularga (erkaklar) bu kerak?", words: ["يَحْتَاجُ"], answers: ["لِمَاذَا يَحْتَاجُونَ إِلَى هَذَا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Eshikni och (erkak)!", words: ["افْتَحْ"], answers: ["افْتَحِ الْبَابَ!"] },
      { prompt: "Eshikni och (ayol), iltimos.", words: ["افْتَحْ"], answers: ["افْتَحِي الْبَابَ، أَرْجُوكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Azizlarim, men (erkak) sizlarni yaxshi ko'raman.", words: ["أَعِزَّائِي"], answers: ["يَا أَعِزَّائِي، أُحِبُّكُمْ."] },
      { prompt: "Biz xavf-xatarlar qurshovidamiz.", words: ["مُحَاطٌ", "مَخَاطِرُ"], answers: ["نَحْنُ مُحَاطُونَ بِالْمَخَاطِرِ."] },
      { prompt: "Uning (ayol) uyi daraxtlar bilan o'ralgan.", words: ["مُحَاطٌ"], answers: ["بَيْتُهَا مُحَاطٌ بِالْأَشْجَارِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu xona qorong'i.", words: ["مُظْلِمَةٌ"], answers: ["هَذِهِ الْغُرْفَةُ مُظْلِمَةٌ."] },
      { prompt: "Men (erkak) qorong'i muzlatgichda qolishni xohlamayman.", words: ["مُظْلِمَةٌ"], answers: ["لَا أُرِيدُ أَنْ أَبْقَى فِي ثَلَّاجَةٍ مُظْلِمَةٍ."] }
    ]
  },
  {
    instruction: "«يُمْكِنُ لِـ ... أَنْ» tuzilmasi bilan ehtimol gapini tuzing.",
    items: [
      { prompt: "Men (erkak) ertaga u yerga borishim mumkin.", answers: ["يُمْكِنُ لِي أَنْ أَذْهَبَ إِلَى هُنَاكَ غَدًا."] },
      { prompt: "Sen (erkak) bizga yordam berishing mumkin.", answers: ["يُمْكِنُ لَكَ أَنْ تُسَاعِدَنَا."] },
      { prompt: "Odamlar uni (fiksini) ko'rishi mumkin.", words: ["الْبَشَرُ"], answers: ["يُمْكِنُ لِلْبَشَرِ أَنْ يَرَوْهُ."] },
      { prompt: "Fiksi bu quvurda tiqilib qolishi mumkin.", words: ["عَلِقَ", "أُنْبُوبٌ"], answers: ["يُمْكِنُ لِلْفِيكْسِي أَنْ يَعْلَقَ فِي هَذَا الْأُنْبُوبِ."] }
    ]
  },
  {
    instruction: "«قَدْ» bilan ehtimol gapini tuzing.",
    items: [
      { prompt: "Tom (erkak) ertaga kelishi mumkin.", answers: ["قَدْ يَأْتِي تُومُ غَدًا."] },
      { prompt: "Simka (ayol) muzlatgichda qolishi mumkin.", answers: ["قَدْ تَبْقَى سِيمْكَا فِي الثَّلَّاجَةِ."] },
      { prompt: "Ular (erkaklar) bizni ko'rmasligi mumkin.", answers: ["قَدْ لَا يَرَوْنَنَا."] },
      { prompt: "Saqich shimingizga (erkak) yopishib qolishi mumkin.", words: ["عَلِقَ"], answers: ["قَدْ يَعْلَقُ الْعِلْكُ بِسِرْوَالِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Kir yuvish mashinasi uyda.", words: ["غَسَّالَةٌ"], answers: ["الْغَسَّالَةُ فِي الْبَيْتِ."] },
      { prompt: "Onam idish yuvish mashinasini ochdi.", words: ["آلَةُ غَسْلِ الْأَطْبَاقِ"], answers: ["فَتَحَتْ أُمِّي آلَةَ غَسْلِ الْأَطْبَاقِ."] },
      { prompt: "Nolik suvda cho'kib ketdi.", words: ["غَرِقَ"], answers: ["غَرِقَ نُولِكُ فِي الْمَاءِ."] },
      { prompt: "Gul muzlab o'ldi.", words: ["مَاتَ", "تَجَمَّدَ"], answers: ["تَجَمَّدَتِ الْوَرْدَةُ وَمَاتَتْ."] }
    ]
  },
  {
    items: [
      { prompt: "Ehtiyot bo'l (erkak)!", words: ["انْتَبَهَ"], answers: ["انْتَبِهْ!"] },
      { prompt: "Tom (erkak) ehtiyotkor.", words: ["حَذِرٌ"], answers: ["تُومُ حَذِرٌ."] },
      { prompt: "Ehtiyot bo'l (ayol), eshik ochiq!", words: ["انْتَبَهَ"], answers: ["انْتَبِهِي، الْبَابُ مَفْتُوحٌ!"] },
      { prompt: "Men (erkak) e'tiborsiz bo'lmayman.", words: ["مُهْمِلٌ"], answers: ["لَنْ أَكُونَ مُهْمِلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) elektr toki urishiga uchradim.", words: ["صَدْمَةٌ كَهْرَبَائِيَّةٌ"], answers: ["تَلَقَّيْتُ صَدْمَةً كَهْرَبَائِيَّةً."] },
      { prompt: "Bu fiksi xavf ostida.", words: ["مُعَرَّضٌ"], answers: ["هَذَا الْفِيكْسِي مُعَرَّضٌ لِلْخَطَرِ."] },
      { prompt: "Kichik fiksilar doimo elektr toki urishi xavfi ostida.", words: ["مُعَرَّضٌ", "دَوْمًا"], answers: ["الْفِيكْسِيزْ الصِّغَارُ مُعَرَّضُونَ دَوْمًا لِصَدْمَةٍ كَهْرَبَائِيَّةٍ."] }
    ]
  },
  {
    instruction: "«إِنْ» yoki «إِذَا» bilan shart gapini tuzing.",
    items: [
      { prompt: "Agar xohlasang (erkak), kela olasan.", answers: ["إِنْ أَرَدْتَ، يُمْكِنُكَ أَنْ تَأْتِيَ."] },
      { prompt: "Agar ular (erkaklar) xohlasalar, qolishadi.", answers: ["إِنْ أَرَادُوا فَسَيَبْقَوْنَ."] },
      { prompt: "Agar sen (erkak) ehtiyot bo'lmasang, yiqilasan.", words: ["انْتَبَهَ"], answers: ["إِذَا لَمْ تَنْتَبِهْ فَسَتَقَعُ."] },
      { prompt: "Agar men (erkak) qila olmasam, senga (erkak) aytaman.", words: ["اسْتَطَاعَ"], answers: ["إِنْ لَمْ أَسْتَطِعْ فَسَأُخْبِرُكَ."] },
      { prompt: "Agar sen (ayol) kelmasang, biz seni kutmaymiz.", answers: ["إِذَا لَمْ تَأْتِي فَلَنْ نَنْتَظِرَكِ."] },
      { prompt: "Agar biz yordam so'ramasak, hech kim bilmaydi.", answers: ["إِنْ لَمْ نَطْلُبِ الْمُسَاعَدَةَ فَلَنْ يَعْلَمَ أَحَدٌ."] },
      { prompt: "Agar Tom (erkak) eshikni ochmasa, biz chiqa olmaymiz.", words: ["اسْتَطَاعَ"], answers: ["إِنْ لَمْ يَفْتَحْ تُومُ الْبَابَ فَلَنْ نَسْتَطِيعَ الْخُرُوجَ."] },
      { prompt: "Agar ular (erkaklar) bizni ko'rmasalar, bosib yuborishlari mumkin.", words: ["دَاسَ"], answers: ["إِذَا لَمْ يَرَوْنَا فَقَدْ يَدُوسُونَ عَلَيْنَا."] },
      { prompt: "Agar sen (erkak) ehtiyotkor bo'lmasang, saqich shimingga yopishib qoladi.", words: ["حَذِرٌ"], answers: ["إِنْ لَمْ تَكُنْ حَذِرًا فَسَيَعْلَقُ الْعِلْكُ بِسِرْوَالِكَ."] },
      { prompt: "Agar biz muzlatgichdan o'z vaqtida chiqa olmasak, muzlab qolamiz.", words: ["اسْتَطَاعَ", "تَجَمَّدَ"], answers: ["إِنْ لَمْ نَسْتَطِعِ الْخُرُوجَ مِنَ الثَّلَّاجَةِ فِي الْوَقْتِ الْمُنَاسِبِ فَسَنَتَجَمَّدُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu qurilma yangi.", words: ["جِهَازٌ"], answers: ["هَذَا الْجِهَازُ جَدِيدٌ."] },
      { prompt: "Qurilmada qisqa tutashuv bo'ldi.", words: ["دَارَةٌ مَقْصُورَةٌ", "جِهَازٌ"], answers: ["حَدَثَتْ دَارَةٌ مَقْصُورَةٌ فِي الْجِهَازِ."] },
      { prompt: "Qisqa tutashuv yong'in chiqardi.", words: ["أَشْعَلَ", "حَرِيقٌ"], answers: ["أَشْعَلَتِ الدَّارَةُ الْمَقْصُورَةُ حَرِيقًا."] }
    ]
  },
  {
    items: [
      { prompt: "Ular (erkaklar) tez qochdilar.", words: ["هَرَبَ"], answers: ["هَرَبُوا بِسُرْعَةٍ."] },
      { prompt: "Biz omon qolishni xohlaymiz.", words: ["النَّجَاةُ"], answers: ["نُرِيدُ النَّجَاةَ."] },
      { prompt: "Qochish omon qolish yo'li.", words: ["الْهُرُوبُ", "النَّجَاةُ"], answers: ["الْهُرُوبُ طَرِيقُ النَّجَاةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Odamlar bizni ko'rmaydilar.", words: ["الْبَشَرُ"], answers: ["الْبَشَرُ لَا يَرَوْنَنَا."] },
      { prompt: "Men (erkak) senga (erkak) ishonmayman.", words: ["صَدَّقَ"], answers: ["لَا أُصَدِّقُكَ."] },
      { prompt: "Ular (erkaklar) fiksilar haqiqiy ekaniga amin bo'lmadilar.", words: ["اقْتَنَعَ", "حَقِيقِيٌّ"], answers: ["لَمْ يَقْتَنِعُوا بِأَنَّ الْفِيكْسِيزْ حَقِيقِيُّونَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) tasodifan stakanni tushirib yubordim.", words: ["أَسْقَطَ", "خَطَأً"], answers: ["أَسْقَطْتُ الْكُوبَ خَطَأً."] },
      { prompt: "Ular (erkaklar) tasodifan bizning ustimizga biror narsani tushirib yuborishlari mumkin.", words: ["أَسْقَطَ", "خَطَأً"], answers: ["قَدْ يُسْقِطُونَ خَطَأً شَيْئًا مَا عَلَيْنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Kim meni bosib yubordi?", words: ["دَاسَ"], answers: ["مَنْ دَاسَ عَلَيَّ؟"] },
      { prompt: "Tom (erkak) to'pni xonada tepdi.", words: ["رَكَلَ", "غُرْفَةٌ"], answers: ["رَكَلَ تُومُ الْكُرَةَ فِي الْغُرْفَةِ."] },
      { prompt: "Ularning (erkaklar) biri uni (fiksini) bosib yuborishi yoki tepib yuborishi mumkin.", words: ["أَحَدٌ", "دَاسَ", "رَكَلَ"], answers: ["قَدْ يَدُوسُ أَحَدُهُمْ عَلَيْهِ أَوْ يَرْكُلُهُ."] }
    ]
  },
  {
    instruction: "«كَانَ» fe'lining mos shaklidan foydalaning.",
    items: [
      { prompt: "Men (erkak) kutayotgan edim.", answers: ["كُنْتُ أَنْتَظِرُ."] },
      { prompt: "Sen (erkak) uxlayotgan eding.", answers: ["كُنْتَ تَنَامُ."] },
      { prompt: "Simka (ayol) o'qiyotgan edi.", answers: ["كَانَتْ سِيمْكَا تَقْرَأُ."] },
      { prompt: "Biz kecha shu yerda o'ynayotgan edik.", answers: ["كُنَّا نَلْعَبُ هُنَا أَمْسِ."] },
      { prompt: "Ular (erkaklar) bizni kutayotgan edilar.", answers: ["كَانُوا يَنْتَظِرُونَنَا."] },
      { prompt: "Sen (ayol) nima qilayotgan eding?", answers: ["مَاذَا كُنْتِ تَفْعَلِينَ؟"] },
      { prompt: "Tom (erkak) kecha shu yerda edi.", answers: ["لَقَدْ كَانَ تُومُ هُنَا أَمْسِ."] },
      { prompt: "Nolik muzlatgich ichida emas edi.", words: ["الثَّلَّاجَةُ"], answers: ["لَمْ يَكُنْ نُولِكُ فِي الثَّلَّاجَةِ."] }
    ]
  },
  {
    instruction: "«عَلَيْـ» + olmosh + «أَنْ» bilan majburiyat bildiring.",
    items: [
      { prompt: "Men (erkak) kelishim kerak.", answers: ["عَلَيَّ أَنْ آتِيَ."] },
      { prompt: "Sen (erkak) ketishing kerak.", answers: ["عَلَيْكَ أَنْ تَذْهَبَ."] },
      { prompt: "Sen (ayol) shu yerda qolishing kerak.", answers: ["عَلَيْكِ أَنْ تَبْقَيْ هُنَا."] },
      { prompt: "U (erkak) kutishi kerak.", answers: ["عَلَيْهِ أَنْ يَنْتَظِرَ."] },
      { prompt: "U (ayol) eshikni ochishi kerak.", answers: ["عَلَيْهَا أَنْ تَفْتَحَ الْبَابَ."] },
      { prompt: "Biz seni (erkak) sovutishimiz kerak.", words: ["بَرَّدَ"], answers: ["عَلَيْنَا أَنْ نُبَرِّدَكَ."] },
      { prompt: "Sizlar (erkaklar) ehtiyotkor bo'lishingiz kerak.", words: ["حَذِرٌ"], answers: ["عَلَيْكُمْ أَنْ تَكُونُوا حَذِرِينَ."] },
      { prompt: "Ular (erkaklar) tez qochishlari kerak.", words: ["هَرَبَ"], answers: ["عَلَيْهِمْ أَنْ يَهْرُبُوا بِسُرْعَةٍ."] },
      { prompt: "Sen (erkak) kecha uy vazifangni qilishing kerak edi.", words: ["وَاجِبَاتٌ"], answers: ["كَانَ عَلَيْكَ أَنْ تَفْعَلَ وَاجِبَاتِكَ أَمْسِ."] },
      { prompt: "Men (erkak) uni (saqichni) tashlab yuborishim kerak edi.", words: ["رَمَى"], answers: ["كَانَ عَلَيَّ أَنْ أَرْمِيَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) nima sodir bo'layotganini tushunmayapman.", words: ["حَدَثَ"], answers: ["لَا أَفْهَمُ مَا الَّذِي يَحْدُثُ."] },
      { prompt: "Men (erkak) aytmoqchi bo'lganim shuki, muzlatgich sovuq.", words: ["حَاوَلَ"], answers: ["مَا أُحَاوِلُ قَوْلَهُ أَنَّ الثَّلَّاجَةَ بَارِدَةٌ."] },
      { prompt: "Menga muzlatgich qanday ishlashi haqida ayt (erkak).", words: ["طَرِيقَةٌ"], answers: ["أَخْبِرْنِي عَنْ طَرِيقَةِ عَمَلِ الثَّلَّاجَةِ."] },
      { prompt: "Sen (erkak) u (erkak) nima qilmoqchi ekanini bilasanmi?", words: ["حَاوَلَ"], answers: ["هَلْ تَعْلَمُ مَا الَّذِي يُحَاوِلُ فِعْلَهُ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Qiziq, Tom (erkak) qayerda ekan?", words: ["تُرَى"], answers: ["تُرَى أَيْنَ تُومُ؟"] },
      { prompt: "Nolik tirikmi?", words: ["حَيٌّ"], answers: ["هَلْ نُولِكُ حَيٌّ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Yerda oyoq izlari bor.", words: ["آثَارٌ", "أَقْدَامٌ"], answers: ["عَلَى الْأَرْضِ آثَارُ أَقْدَامٍ."] },
      { prompt: "Men (erkak) uning (erkak) izlarini ko'rdim.", words: ["آثَارٌ"], answers: ["رَأَيْتُ آثَارَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (ayol) meni (erkak) juda qo'rqitding.", words: ["أَرْعَبَ", "بِشِدَّةٍ"], answers: ["لَقَدْ أَرْعَبْتِنِي بِشِدَّةٍ."] },
      { prompt: "Bu ovoz bizni qattiq qo'rqitdi.", words: ["أَرْعَبَ", "بِشِدَّةٍ"], answers: ["أَرْعَبَنَا هَذَا الصَّوْتُ بِشِدَّةٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) kalitni topdim.", words: ["عَثَرَ عَلَى"], answers: ["عَثَرْتُ عَلَى الْمِفْتَاحِ."] },
      { prompt: "Nolik quvur bo'ylab chiqdi.", words: ["تَسَلَّقَ", "أُنْبُوبٌ"], answers: ["تَسَلَّقَ نُولِكُ الْأُنْبُوبَ."] },
      { prompt: "Biz uni (quvurni) tirmashib chiqdik va yetib keldik.", words: ["تَسَلَّقَ", "وَصَلَ"], answers: ["تَسَلَّقْنَاهُ فَوَصَلْنَا."] }
    ]
  },
  {
    items: [
      { prompt: "Tutun yuqoriga ko'tarildi.", words: ["تَصَاعَدَ", "دُخَانٌ"], answers: ["تَصَاعَدَ الدُّخَانُ."] },
      { prompt: "Qara (erkak), muzlatgichdan tutun chiqyapti!", words: ["تَصَاعَدَ", "دُخَانٌ"], answers: ["انْظُرْ، الدُّخَانُ يَتَصَاعَدُ مِنَ الثَّلَّاجَةِ!"] },
      { prompt: "Qurilmadan tutun chiqayotgan edi.", words: ["تَصَاعَدَ", "جِهَازٌ"], answers: ["كَانَ الدُّخَانُ يَتَصَاعَدُ مِنَ الْجِهَازِ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) buni haqiqatan bilmayman.", words: ["حَقًّا"], answers: ["لَا أَعْلَمُ هَذَا حَقًّا."] },
      { prompt: "Albatta, men (erkak) yordam beraman.", words: ["بِالطَّبْعِ"], answers: ["بِالطَّبْعِ، سَأُسَاعِدُ."] },
      { prompt: "Tom (erkak) doimo kech keladi.", words: ["دَائِمًا"], answers: ["تُومُ يَأْتِي مُتَأَخِّرًا دَائِمًا."] },
      { prompt: "Eshikni hoziroq och (erkak)!", words: ["فِي الْحَالِ"], answers: ["افْتَحِ الْبَابَ فِي الْحَالِ!"] },
      { prompt: "Men (erkak) qo'rqaman, lekin qolaman.", words: ["لَكِنْ"], answers: ["أَخْشَى لَكِنْ سَأَبْقَى."] },
      { prompt: "Shunday qilib biz uyga qaytdik.", words: ["هَكَذَا"], answers: ["وَهَكَذَا عُدْنَا إِلَى الْبَيْتِ."] },
      { prompt: "Foydasi yo'q, eshik yopiq.", words: ["فَائِدَةٌ"], answers: ["لَا فَائِدَةَ، الْبَابُ مُغْلَقٌ."] },
      { prompt: "Shekilli, u (ayol) uyda.", words: ["يَبْدُو"], answers: ["يَبْدُو أَنَّهَا فِي الْبَيْتِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) hazillashayotgan eding.", words: ["مَزَحَ"], answers: ["كُنْتَ تَمْزَحُ."] },
      { prompt: "Tom (erkak) doim hazillashadi.", words: ["مَزَحَ"], answers: ["يَمْزَحُ تُومُ دَائِمًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) tishlarimni yuvaman.", words: ["أَسْنَانٌ"], answers: ["أَغْسِلُ أَسْنَانِي."] },
      { prompt: "Bu muz tishlarimni sindirib yuboradi.", words: ["كَسَّرَ", "أَسْنَانٌ"], answers: ["سَيُكَسِّرُ هَذَا الثَّلْجُ أَسْنَانِي."] }
    ]
  },
  {
    items: [
      { prompt: "Sen (erkak) nima haqida o'ylayapsan?", words: ["فَكَّرَ"], answers: ["فِي مَاذَا تُفَكِّرُ؟"] },
      { prompt: "Men (erkak) yana bir muzlatgich haqida o'ylayapman.", words: ["فَكَّرَ", "ثَانِيَةٌ"], answers: ["أُفَكِّرُ فِي ثَلَّاجَةٍ ثَانِيَةٍ."] },
      { prompt: "Sen (ayol) yana bir fikr haqida o'ylayapsanmi?", words: ["فَكَّرَ", "ثَانِيَةٌ"], answers: ["هَلْ تُفَكِّرِينَ فِي فِكْرَةٍ ثَانِيَةٍ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Tom (erkak) kursiga o'tirdi.", words: ["جَلَسَ"], answers: ["جَلَسَ تُومُ عَلَى الْكُرْسِيِّ."] },
      { prompt: "Yo'q! Tom (erkak) uning (ayol) ustiga o'tirgandan keyin endi emas.", words: ["جَلَسَ"], answers: ["لَا! لَيْسَ بَعْدَ أَنْ جَلَسَ عَلَيْهَا تُومُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening joyim.", words: ["مَكَانٌ"], answers: ["هَذَا مَكَانِي."] },
      { prompt: "Qalam o'ziga ajratilgan joyda.", words: ["مُخَصَّصٌ"], answers: ["الْقَلَمُ فِي مَكَانِهِ الْمُخَصَّصِ."] },
      { prompt: "Sen (erkak) uni (kitobni) o'z joyiga qo'yishing kerak edi.", words: ["وَضْعٌ"], answers: ["كَانَ عَلَيْكَ وَضْعُهُ فِي مَكَانِهِ."] }
    ]
  },
  {
    items: [
      { prompt: "Kechir, men (erkak) kech qoldim.", words: ["آسِفٌ"], answers: ["أَنَا آسِفٌ، تَأَخَّرْتُ."] },
      { prompt: "Kechir, men (ayol) buni qilmadim.", words: ["آسِفٌ"], answers: ["أَنَا آسِفَةٌ، لَمْ أَفْعَلْ ذَلِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men (erkak) uni (qog'ozni) tashlab yuboraman.", words: ["رَمَى"], answers: ["سَأَرْمِيهِ."] },
      { prompt: "Axlat qutisi qayerda?", words: ["سَلَّةُ الْقُمَامَةِ"], answers: ["أَيْنَ سَلَّةُ الْقُمَامَةِ؟"] },
      { prompt: "Tom (erkak) bu saqichni axlat qutisiga tashladi.", words: ["رَمَى", "سَلَّةُ الْقُمَامَةِ"], answers: ["رَمَى تُومُ هَذَا الْعِلْكَ فِي سَلَّةِ الْقُمَامَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Qimirlama (ayol)!", words: ["سَاكِنٌ"], answers: ["ابْقَيْ سَاكِنَةً!"] },
      { prompt: "Men (erkak) kutishni xohlamayman.", words: ["الِانْتِظَارُ"], answers: ["لَا أُرِيدُ الِانْتِظَارَ."] },
      { prompt: "Axir men (erkak) senga (ayol) aytdim: kutib tur.", words: ["قُلْتُ"], answers: ["قُلْتُ لَكِ انْتَظِرِي."] },
      { prompt: "Bu yerda hamma turdagi xavflar bor.", words: ["أَنْوَاعٌ", "مَخَاطِرُ"], answers: ["هُنَا كُلُّ أَنْوَاعِ الْمَخَاطِرِ."] },
      { prompt: "Bu ishni menga tushuntirib ber (erkak).", words: ["الْأَمْرُ"], answers: ["اشْرَحْ لِي هَذَا الْأَمْرَ."] },
      { prompt: "Omon bo'linglar (sizlar).", words: ["سَلَامٌ"], answers: ["ابْقَوْا فِي سَلَامٍ."] }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}