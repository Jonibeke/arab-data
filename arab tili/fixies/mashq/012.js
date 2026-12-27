const mashq = [
  {
    items: [
      { prompt: "Termometr qayerda?", words: ["مِيزَانُ الْحَرَارَةِ"], answers: ["أَيْنَ مِيزَانُ الْحَرَارَةِ؟"] },
      { prompt: "Yangi termometr stol ustida.", words: ["مِيزَانُ الْحَرَارَةِ", "جَدِيد"], answers: ["مِيزَانُ الْحَرَارَةِ الْجَدِيدُ عَلَى الطَّاوِلَةِ."] },
      { prompt: "Eski termometrlar qayerda?", words: ["مِيزَان", "قَدِيم"], answers: ["أَيْنَ مَوَازِينُ الْحَرَارَةِ الْقَدِيمَةُ؟"] },
      { prompt: "Bizda ikkita simobli termometr bor edi.", words: ["مِيزَان", "زِئْبَقِيّ"], answers: ["كَانَ عِنْدَنَا مِيزَانَانِ زِئْبَقِيَّانِ."] }
    ]
  },
  {
    items: [
      { prompt: "Telefon buzilib qoldi.", words: ["تَعَطَّلَ"], answers: ["تَعَطَّلَ الْهَاتِفُ."] },
      { prompt: "Men bunga ishonmayman.", words: ["صَدَّقَ"], answers: ["لَا أُصَدِّقُ هَذَا."] },
      { prompt: "Kompyuterim buzilganiga ishonolmayapman.", words: ["صَدَّقَ", "تَعَطَّلَ"], answers: ["لَا أُصَدِّقُ أَنَّ حَاسُوبِي تَعَطَّلَ."] },
      { prompt: "Kechikkaningga ishonolmayapman (erkak).", words: ["صَدَّقَ", "تَأَخَّرَ"], answers: ["لَا أُصَدِّقُ أَنَّكَ تَأَخَّرْتَ."] },
      { prompt: "Eski termometr buzilmaganiga ishonolmayapman.", words: ["صَدَّقَ", "تَعَطَّلَ"], answers: ["لَا أُصَدِّقُ أَنَّ مِيزَانَ الْحَرَارَةِ الْقَدِيمَ لَمْ يَتَعَطَّلْ."] }
    ]
  },
  {
    items: [
      { prompt: "To'shakda qol (erkak), o'rningdan turma.", words: ["بَقِيَ", "سَرِير"], answers: ["ابْقَ فِي السَّرِيرِ."] },
      { prompt: "Uyda qoling (ayol).", words: ["بَقِيَ", "بَيْت"], answers: ["ابْقَيْ فِي الْبَيْتِ."] },
      { prompt: "Men kun bo'yi to'shakda qoldim.", words: ["بَقِيَ", "سَرِير"], answers: ["بَقِيتُ فِي السَّرِيرِ طَوَالَ الْيَوْمِ."] },
      { prompt: "Tom, o'z xonangda qol.", words: ["بَقِيَ", "غُرْفَة"], answers: ["يَا تُومُ، ابْقَ فِي غُرْفَتِكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men harakat qilaman.", words: ["حَاوَلَ"], answers: ["سَأُحَاوِلُ."] },
      { prompt: "Yana bir bor harakat qil (erkak).", words: ["حَاوَلَ", "مَرَّة"], answers: ["حَاوِلْ مَرَّةً أُخْرَى."] },
      { prompt: "U (erkak) uxlashga harakat qilyapti.", words: ["حَاوَلَ", "نَامَ"], answers: ["يُحَاوِلُ أَنْ يَنَامَ."] },
      { prompt: "Men eski kalitni topishga harakat qilaman.", words: ["حَاوَلَ", "وَجَدَ"], answers: ["سَأُحَاوِلُ أَنْ أَجِدَ الْمِفْتَاحَ الْقَدِيمَ."] },
      { prompt: "Nega yordam berishga urinmading (ayol)?", words: ["حَاوَلَ", "سَاعَدَ"], answers: ["لِمَاذَا لَمْ تُحَاوِلِي أَنْ تُسَاعِدِي؟"] },
      { prompt: "Biz telefonni ta'mirlashga urindik.", words: ["حَاوَلَ", "إِصْلَاح"], answers: ["حَاوَلْنَا إِصْلَاحَ الْهَاتِفِ."] },
      { prompt: "Ular (erkaklar) maktabdan qochishga urinishyapti.", words: ["حَاوَلَ", "هَرَبَ"], answers: ["يُحَاوِلُونَ أَنْ يَهْرُبُوا مِنَ الْمَدْرَسَةِ."] },
      { prompt: "Qizlar imtihondan o'tishga urinishadimi?", words: ["حَاوَلَ", "اجْتَازَ"], answers: ["هَلْ تُحَاوِلُ الْفَتَيَاتُ أَنْ يَجْتَزْنَ الِامْتِحَانَ؟"] },
      { prompt: "Tom, shisha naychani topishga urinib ko'r.", words: ["حَاوَلَ", "أُنْبُوب"], answers: ["يَا تُومُ، حَاوِلْ أَنْ تَجِدَ الْأُنْبُوبَ الزُّجَاجِيَّ."] },
      { prompt: "Men senga buni tushuntirishga urinayapman, lekin sen eshitmayapsan (erkak).", words: ["حَاوَلَ", "شَرَحَ"], answers: ["أُحَاوِلُ أَنْ أَشْرَحَ لَكَ هَذَا، لَكِنَّكَ لَا تَسْمَعُ."] }
    ]
  },
  {
    items: [
      { prompt: "Nihoyat keldilaring (erkaklar)!", words: ["أَخِيرًا"], answers: ["أَخِيرًا أَتَيْتُمْ!"] },
      { prompt: "Men kalitimni topdim.", words: ["وَجَدَ", "مِفْتَاح"], answers: ["وَجَدْتُ مِفْتَاحِي."] },
      { prompt: "Simobli termometrni topdingmi (ayol)?", words: ["وَجَدَ", "زِئْبَقِيّ"], answers: ["هَلْ وَجَدْتِ مِيزَانَ الْحَرَارَةِ الزِّئْبَقِيَّ؟"] },
      { prompt: "Nihoyat biz uni topdik.", words: ["أَخِيرًا", "وَجَدَ"], answers: ["أَخِيرًا وَجَدْنَاهُ."] },
      { prompt: "Men hali hech narsa topmadim.", words: ["وَجَدَ", "شَيْء"], answers: ["لَمْ أَجِدْ شَيْئًا بَعْدُ."] }
    ]
  },
  {
    items: [
      { prompt: "Mening imtihonim bor.", words: ["لَدَيَّ", "امْتِحَان"], answers: ["لَدَيَّ امْتِحَانٌ."] },
      { prompt: "Men bugun darsimni o'qimadim.", words: ["دَرَسَ", "الْيَوْمَ"], answers: ["لَمْ أَدْرُسِ الْيَوْمَ."] },
      { prompt: "U (ayol) imtihondan o'tdi.", words: ["اجْتَازَ", "امْتِحَان"], answers: ["اجْتَازَتِ الِامْتِحَانَ."] },
      { prompt: "Ertaga matematika imtihonim bor.", words: ["لَدَيَّ", "رِيَاضِيَّات"], answers: ["لَدَيَّ امْتِحَانُ الرِّيَاضِيَّاتِ غَدًا."] },
      { prompt: "Agar o'qisang (erkak), imtihondan o'tasan.", words: ["دَرَسَ", "اجْتَازَ"], answers: ["إِذَا دَرَسْتَ تَجْتَازُ الِامْتِحَانَ."] },
      { prompt: "Matematika imtihonidan o'tish oson emas.", words: ["اجْتِيَاز", "رِيَاضِيَّات"], answers: ["لَيْسَ اجْتِيَازُ امْتِحَانِ الرِّيَاضِيَّاتِ سَهْلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men qila olmayman.", words: ["اسْتَطَاعَ"], answers: ["لَا أَسْتَطِيعُ."] },
      { prompt: "Menga yordam bera olasanmi (ayol)?", words: ["اسْتَطَاعَ", "سَاعَدَ"], answers: ["هَلْ تَسْتَطِيعِينَ أَنْ تُسَاعِدِينِي؟"] },
      { prompt: "Men buni qila olmayman.", words: ["اسْتَطَاعَ", "ذَلِكَ"], answers: ["لَا أَسْتَطِيعُ ذَلِكَ."] },
      { prompt: "Shunday desangiz ham bo'ladi (sizlar, erkaklar).", words: ["اسْتَطَاعَ", "قَوْل"], answers: ["تَسْتَطِيعُونَ قَوْلَ ذَلِكَ."] },
      { prompt: "Yo'q, men bugun maktabga bora olmayman.", words: ["اسْتَطَاعَ", "مَدْرَسَة"], answers: ["لَا، لَا أَسْتَطِيعُ الذَّهَابَ إِلَى الْمَدْرَسَةِ الْيَوْمَ."] },
      { prompt: "Kecha u (erkak) to'shakdan tura olmadi.", words: ["اسْتَطَاعَ", "سَرِير"], answers: ["لَمْ يَسْتَطِعِ النُّهُوضَ مِنَ السَّرِيرِ أَمْسِ."] }
    ]
  },
  {
    items: [
      { prompt: "Shuning uchun men kechikdim.", words: ["لِذَلِكَ"], answers: ["لِذَلِكَ تَأَخَّرْتُ."] },
      { prompt: "Shuning uchun uxlashni istamayapsanmi (erkak)?", words: ["لِذَلِكَ", "أَرَادَ"], answers: ["لِذَلِكَ لَا تُرِيدُ النَّوْمَ؟"] },
      { prompt: "Men kasalman, shuning uchun to'shakda qolaman.", words: ["مَرِيض", "لِذَلِكَ"], answers: ["أَنَا مَرِيضٌ، لِذَلِكَ سَأَبْقَى فِي السَّرِيرِ."] },
      { prompt: "Uning (ayol) imtihoni bor, shuning uchun sayrga borishni istamadi.", words: ["لِذَلِكَ", "ذَهَاب"], answers: ["لَدَيْهَا امْتِحَانٌ، لِذَلِكَ لَمْ تُرِدِ الذَّهَابَ إِلَى النُّزْهَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) uxlayotgandek qilyapti.", words: ["تَظَاهَرَ", "نَوْم"], answers: ["يَتَظَاهَرُ بِالنَّوْمِ."] },
      { prompt: "Kasaldek ko'rinishga urinma (erkak).", words: ["تَظَاهَرَ", "مَرَض"], answers: ["لَا تَتَظَاهَرْ بِالْمَرَضِ."] },
      { prompt: "Nega o'zingni kasalga solyapsan (ayol)?", words: ["تَظَاهَرَ", "مَرَض"], answers: ["لِمَاذَا تَتَظَاهَرِينَ بِالْمَرَضِ؟"] },
      { prompt: "Men o'qiyotgandek qildim.", words: ["تَظَاهَرَ", "دِرَاسَة"], answers: ["تَظَاهَرْتُ بِالدِّرَاسَةِ."] },
      { prompt: "Ular (erkaklar) hech narsa bilmagandek tutishdi o'zlarini.", words: ["تَظَاهَرَ", "جَهْل"], answers: ["تَظَاهَرُوا بِالْجَهْلِ."] },
      { prompt: "Sen kasal emassan, shunchaki kasal bo'lib ko'rinyapsan (erkak).", words: ["تَظَاهَرَ", "مَرَض"], answers: ["لَسْتَ مَرِيضًا، إِنَّمَا تَتَظَاهَرُ بِالْمَرَضِ."] }
    ]
  },
  {
    instruction: "«لِكَيْ» yoki «لِـ» bilan gap tuzing.",
    items: [
      { prompt: "Men uxlash uchun keldim.", words: ["لِكَيْ", "نَامَ"], answers: ["أَتَيْتُ لِكَيْ أَنَامَ."] },
      { prompt: "Onangni chaqir, senga yordam bersin (erkak).", words: ["نَادَى"], answers: ["نَادِ أُمَّكَ لِتُسَاعِدَكَ."] },
      { prompt: "Yeyishing uchun senga biror narsa olib kelaman (erkak).", words: ["أَحْضَرَ", "أَكَلَ"], answers: ["سَأُحْضِرُ لَكَ شَيْئًا لِتَأْكُلَهُ."] },
      { prompt: "U (ayol) imtihondan o'tish uchun o'qiyapti.", words: ["لِكَيْ", "اجْتَازَ"], answers: ["تَدْرُسُ لِكَيْ تَجْتَازَ الِامْتِحَانَ."] },
      { prompt: "Biz haroratni o'lchash uchun termometr oldik.", words: ["قَاسَ"], answers: ["أَخَذْنَا مِيزَانَ الْحَرَارَةِ لِنَقِيسَ الْحَرَارَةَ."] },
      { prompt: "Bolalar o'ynash uchun tashqariga chiqishdi.", words: ["لِكَيْ", "لَعِبَ"], answers: ["خَرَجَ الْأَطْفَالُ لِكَيْ يَلْعَبُوا."] },
      { prompt: "U (erkak) maktabga bormaslik uchun o'zini kasalga solyapti.", words: ["لِكَيْ", "تَظَاهَرَ"], answers: ["يَتَظَاهَرُ بِالْمَرَضِ لِكَيْ لَا يَذْهَبَ إِلَى الْمَدْرَسَةِ."] },
      { prompt: "Qo'llaringni yuvishing uchun suv olib keldim (ayol).", words: ["غَسَلَ"], answers: ["أَحْضَرْتُ مَاءً لِتَغْسِلِي يَدَيْكِ."] },
      { prompt: "Sizlarga yordam berishim uchun meni chaqiringlar (erkaklar).", words: ["نَادَى"], answers: ["نَادُونِي لِأُسَاعِدَكُمْ."] },
      { prompt: "Men seni xursand qilish uchun keldim, xafa qilish uchun emas (ayol).", words: ["لِكَيْ", "أَفْرَحَ"], answers: ["أَتَيْتُ لِكَيْ أُفْرِحَكِ لَا لِكَيْ أُحْزِنَكِ."] }
    ]
  },
  {
    items: [
      { prompt: "Aldov foyda bermaydi.", words: ["غِشّ", "أَجْدَى"], answers: ["الْغِشُّ لَا يُجْدِي نَفْعًا."] },
      { prompt: "Meni aldama (erkak).", words: ["خَدَعَ"], answers: ["لَا تَخْدَعْنِي."] },
      { prompt: "U (erkak) o'qituvchisini aldadi.", words: ["خَدَعَ", "مُعَلِّم"], answers: ["خَدَعَ مُعَلِّمَهُ."] },
      { prompt: "Ota-onani aldash yaxshi emas.", words: ["خِدَاع", "وَالِدَانِ"], answers: ["خِدَاعُ الْوَالِدَيْنِ لَيْسَ جَيِّدًا."] },
      { prompt: "Imtihonda aldashning foydasi yo'q.", words: ["غِشّ", "أَجْدَى"], answers: ["لَا يُجْدِي الْغِشُّ فِي الِامْتِحَانِ نَفْعًا."] },
      { prompt: "Onangni aldashga urinma (ayol).", words: ["حَاوَلَ", "خِدَاع"], answers: ["لَا تُحَاوِلِي خِدَاعَ أُمِّكِ."] },
      { prompt: "Tom onasini aldash uchun kasal bo'lib ko'rindi.", words: ["تَظَاهَرَ", "خَدَعَ"], answers: ["تَظَاهَرَ تُومُ بِالْمَرَضِ لِكَيْ يَخْدَعَ أُمَّهُ."] },
      { prompt: "Qanday? Men buni ayta olmayman, u (erkak) uni aldamoqchi bo'lganimni bilib qoladi.", words: ["اسْتَطَاعَ", "خِدَاع"], answers: ["كَيْفَ؟ لَا أَسْتَطِيعُ قَوْلَ ذَلِكَ، سَيَعْلَمُ أَنِّي كُنْتُ أُحَاوِلُ خِدَاعَهُ."] },
      { prompt: "Bu sening jazoing (erkak).", words: ["جَزَاء"], answers: ["هَذَا هُوَ جَزَاؤُكَ."] },
      { prompt: "Aldovning jazosi og'ir.", words: ["جَزَاء", "غِشّ"], answers: ["جَزَاءُ الْغِشِّ شَدِيدٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Unchalik emas.", words: ["تَمَامًا"], answers: ["لَيْسَ تَمَامًا."] },
      { prompt: "Men seni nazarda tutmayapman (erkak).", words: ["قَصَدَ"], answers: ["لَا أَقْصِدُكَ."] },
      { prompt: "Demoqchimanki, men birozgina charchadim.", words: ["قَصَدَ", "قَلِيلًا"], answers: ["أَقْصِدُ أَنَا مُتْعَبٌ قَلِيلًا."] },
      { prompt: "Yo'q, unchalik emas, demoqchimanki, birozgina qo'rqyapman.", words: ["تَمَامًا", "قَصَدَ"], answers: ["لَا، لَيْسَ تَمَامًا، أَقْصِدُ أَخَافُ قَلِيلًا."] }
    ]
  },
  {
    items: [
      { prompt: "Men ketmayman (kelajakda).", words: ["لَنْ", "ذَهَبَ"], answers: ["لَنْ أَذْهَبَ."] },
      { prompt: "Sen meni alday olmaysan (erkak).", words: ["لَنْ", "خَدَعَ"], answers: ["لَنْ تَخْدَعَنِي."] },
      { prompt: "U (ayol) bizga ishonmaydi (kelajakda).", words: ["لَنْ", "صَدَّقَ"], answers: ["لَنْ تُصَدِّقَنَا."] },
      { prompt: "Buni boshqa qilmayman.", words: ["لَنْ", "مَرَّةً أُخْرَى"], answers: ["لَنْ أَفْعَلَ هَذَا مَرَّةً أُخْرَى."] },
      { prompt: "Biz ertaga kechikmaymiz.", words: ["لَنْ", "تَأَخَّرَ"], answers: ["لَنْ نَتَأَخَّرَ غَدًا."] },
      { prompt: "O'qimasang, imtihondan o'ta olmaysan (erkak).", words: ["لَنْ", "اجْتَازَ"], answers: ["إِذَا لَمْ تَدْرُسْ فَلَنْ تَجْتَازَ الِامْتِحَانَ."] },
      { prompt: "Ular (erkaklar) bu eski termometrni topa olishmaydi.", words: ["لَنْ", "وَجَدَ"], answers: ["لَنْ يَجِدُوا مِيزَانَ الْحَرَارَةِ الْقَدِيمَ هَذَا."] },
      { prompt: "Endi o'qituvchimni boshqa aldamoqchi bo'lmayman.", words: ["حَاوَلَ", "خِدَاع"], answers: ["وَلَنْ أُحَاوِلَ خِدَاعَ مُعَلِّمِي مَرَّةً أُخْرَى."] },
      { prompt: "Sizlar termometrni alday olmaysizlar (erkaklar).", words: ["لَنْ", "خَدَعَ"], answers: ["لَنْ تَخْدَعُوا مِيزَانَ الْحَرَارَةِ."] },
      { prompt: "Siz shunday deb o'ylaysizmi (ayol)? Lekin shifokorni alday olmaysiz.", words: ["ظَنَّ", "خَدَعَ"], answers: ["تَظُنِّينَ ذَلِكَ؟ لَكِنَّكِ لَنْ تَخْدَعِي الطَّبِيبَ."] }
    ]
  },
  {
    items: [
      { prompt: "Simob metalldir.", words: ["زِئْبَق", "مَعْدِن"], answers: ["الزِّئْبَقُ مَعْدِنٌ."] },
      { prompt: "Suv suyuqlikdir.", words: ["سَائِل"], answers: ["الْمَاءُ سَائِلٌ."] },
      { prompt: "Bu kumushrang qalam.", words: ["ذُو", "فِضِّيّ"], answers: ["هَذَا قَلَمٌ ذُو لَوْنٍ فِضِّيٍّ."] },
      { prompt: "Menda qora rangli mashina bor.", words: ["ذُو", "لَوْن"], answers: ["عِنْدِي سَيَّارَةٌ ذَاتُ لَوْنٍ أَسْوَدَ."] },
      { prompt: "Simob suyuq metalldir.", words: ["مَعْدِن", "سَائِل"], answers: ["الزِّئْبَقُ مَعْدِنٌ سَائِلٌ."] },
      { prompt: "Ko'k rangli shisha idishni ko'rdingmi (erkak)?", words: ["ذُو", "زُجَاجِيّ"], answers: ["هَلْ رَأَيْتَ الْوِعَاءَ الزُّجَاجِيَّ ذَا اللَّوْنِ الْأَزْرَقِ؟"] },
      { prompt: "Sariq rangli suyuqlik zaharli.", words: ["سَائِل", "ذُو"], answers: ["السَّائِلُ ذُو اللَّوْنِ الْأَصْفَرِ سَامٌّ."] },
      { prompt: "Bilasanmi (erkak), simob kumushrang suyuq metalldir.", words: ["عَلِمَ", "فِضِّيّ"], answers: ["أَتَعْلَمُ أَنَّ الزِّئْبَقَ مَعْدِنٌ سَائِلٌ ذُو لَوْنٍ فِضِّيٍّ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Bu sumkada pul yo'q.", words: ["لَيْسَ فِيهَا", "حَقِيبَة"], answers: ["هَذِهِ الْحَقِيبَةُ لَيْسَ فِيهَا نُقُودٌ."] },
      { prompt: "Yangi termometrlarda simob yo'q.", words: ["لَيْسَ فِيهَا", "زِئْبَق"], answers: ["مَوَازِينُ الْحَرَارَةِ الْجَدِيدَةُ لَيْسَ فِيهَا زِئْبَقٌ."] },
      { prompt: "Bu soat batareyasiz ishlaydi, chunki u mexanik.", words: ["فَهِيَ", "بِغَيْرِ"], answers: ["هَذِهِ السَّاعَةُ تَعْمَلُ بِغَيْرِ بَطَّارِيَّةٍ، فَهِيَ مِيكَانِيكِيَّةٌ."] },
      { prompt: "Bu mashinalar shovqinsiz, chunki ular elektron.", words: ["فَهِيَ", "إِلِكْتُرُونِيّ"], answers: ["هَذِهِ الْآلَاتُ لَيْسَ فِيهَا ضَجِيجٌ، فَهِيَ إِلِكْتُرُونِيَّةٌ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu stol yog'ochdan yasalgan.", words: ["صُنِعَ"], answers: ["صُنِعَتْ هَذِهِ الطَّاوِلَةُ مِنَ الْخَشَبِ."] },
      { prompt: "Naycha shishadan yasalgan.", words: ["صُنِعَ", "أُنْبُوب"], answers: ["صُنِعَ الْأُنْبُوبُ مِنَ الزُّجَاجِ."] },
      { prompt: "Derazalar shishadan yasaladi.", words: ["صُنِعَ", "زُجَاج"], answers: ["تُصْنَعُ النَّوَافِذُ مِنَ الزُّجَاجِ."] },
      { prompt: "Ilgari qoshiqlar yog'ochdan yasalar edi.", words: ["كَانَ", "صُنِعَ"], answers: ["كَانَتِ الْمَلَاعِقُ تُصْنَعُ مِنَ الْخَشَبِ."] },
      { prompt: "Bu shisha naycha darajalarga bo'lingan.", words: ["أُنْبُوب", "مُدَرَّج"], answers: ["هَذَا الْأُنْبُوبُ الزُّجَاجِيُّ مُدَرَّجٌ."] },
      { prompt: "Shisha ichida ozgina suv bor.", words: ["دَاخِل", "بَعْض"], answers: ["فِي دَاخِلِ الزُّجَاجَةِ بَعْضُ الْمَاءِ."] },
      { prompt: "Eski pullar qayerda yasalar edi?", words: ["كَانَ", "صُنِعَ"], answers: ["أَيْنَ كَانَتِ النُّقُودُ الْقَدِيمَةُ تُصْنَعُ؟"] },
      { prompt: "Bu o'yinchoqlar xavfli moddalardan yasalmagan.", words: ["صُنِعَ", "خَطِر"], answers: ["لَمْ تُصْنَعْ هَذِهِ الْأَلْعَابُ مِنْ مَوَادَّ خَطِرَةٍ."] },
      { prompt: "Termometr darajali shisha naychadan yasalgan edi.", words: ["صُنِعَ", "مُدَرَّج"], answers: ["كَانَ مِيزَانُ الْحَرَارَةِ يُصْنَعُ مِنْ أُنْبُوبٍ زُجَاجِيٍّ مُدَرَّجٍ."] },
      { prompt: "Eski chiroqlar yupqa shishadan yasalgan bo'lib, ularning ichida ozgina gaz bo'lgan.", words: ["صُنِعَ", "دَاخِل"], answers: ["الْمَصَابِيحُ الْقَدِيمَةُ كَانَتْ تُصْنَعُ مِنْ زُجَاجٍ رَقِيقٍ وَفِي دَاخِلِهَا بَعْضُ الْغَازِ."] }
    ]
  },
  {
    items: [
      { prompt: "Suv qiziyapti.", words: ["سَخُنَ"], answers: ["يَسْخُنُ الْمَاءُ."] },
      { prompt: "Simob naycha bo'ylab yuqoriga ko'tarildi.", words: ["صَعِدَ", "أُنْبُوب"], answers: ["صَعِدَ الزِّئْبَقُ فِي الْأُنْبُوبِ."] },
      { prompt: "Issiqlikdan metall kengayadi.", words: ["تَمَدَّدَ", "مَعْدِن"], answers: ["يَتَمَدَّدُ الْمَعْدِنُ بِالْحَرَارَةِ."] },
      { prompt: "Naychaning uchi hali qizimadi.", words: ["سَخُنَ", "نِهَايَة"], answers: ["لَمْ تَسْخُنْ نِهَايَةُ الْأُنْبُوبِ بَعْدُ."] },
      { prompt: "Havo qiziganda yuqoriga ko'tariladi.", words: ["عِنْدَمَا", "صَعِدَ"], answers: ["عِنْدَمَا يَسْخُنُ الْهَوَاءُ يَصْعَدُ إِلَى الْأَعْلَى."] },
      { prompt: "Suyuqlik qiziganda kengayadimi?", words: ["تَمَدَّدَ", "سَائِل"], answers: ["هَلْ يَتَمَدَّدُ السَّائِلُ عِنْدَمَا يَسْخُنُ؟"] },
      { prompt: "Simob naycha ichida kengayib, asta-sekin ko'tarildi.", words: ["تَمَدَّدَ", "صَعِدَ"], answers: ["تَمَدَّدَ الزِّئْبَقُ فِي دَاخِلِ الْأُنْبُوبِ وَصَعِدَ بِبُطْءٍ."] },
      { prompt: "Choynakning tagi qiziganda ichidagi suv kengayadi va bug' yuqoriga ko'tariladi.", words: ["سَخُنَ", "تَمَدَّدَ"], answers: ["عِنْدَمَا يَسْخُنُ أَسْفَلُ الْإِبْرِيقِ يَتَمَدَّدُ الْمَاءُ فِي دَاخِلِهِ وَيَصْعَدُ الْبُخَارُ إِلَى الْأَعْلَى."] }
    ]
  },
  {
    items: [
      { prompt: "Buni shu tariqa qil (erkak).", words: ["هَكَذَا"], answers: ["افْعَلْ هَذَا هَكَذَا."] },
      { prompt: "Shifokor bemorning haroratini o'lchadi.", words: ["قَاسَ", "دَرَجَةُ الْحَرَارَةِ"], answers: ["قَاسَ الطَّبِيبُ دَرَجَةَ حَرَارَةِ الْمَرِيضِ."] },
      { prompt: "Suvning haroratini qanday o'lchaymiz?", words: ["قَاسَ", "دَرَجَةُ الْحَرَارَةِ"], answers: ["كَيْفَ نَقِيسُ دَرَجَةَ حَرَارَةِ الْمَاءِ؟"] },
      { prompt: "Men stolning uzunligini o'lchadim.", words: ["قَاسَ", "طُول"], answers: ["قِسْتُ طُولَ الطَّاوِلَةِ."] },
      { prompt: "Onam haroratimni shu tariqa o'lchaydi.", words: ["هَكَذَا", "قَاسَ"], answers: ["هَكَذَا تَقِيسُ أُمِّي دَرَجَةَ حَرَارَتِي."] }
    ]
  },
  {
    items: [
      { prompt: "Harorat baland.", words: ["أَعْلَى"], answers: ["الْحَرَارَةُ الْيَوْمَ أَعْلَى."] },
      { prompt: "Bu belgi xavfni bildiradi.", words: ["دَلَّ", "خَطَر"], answers: ["تَدُلُّ هَذِهِ الْعَلَامَةُ عَلَى الْخَطَرِ."] },
      { prompt: "Simobning balandligi ortdi.", words: ["ازْدَادَ", "ارْتِفَاع"], answers: ["ازْدَادَ ارْتِفَاعُ الزِّئْبَقِ."] },
      { prompt: "Yo'tal nimani bildiradi?", words: ["دَلَّ", "سُعَال"], answers: ["عَلَى مَاذَا يَدُلُّ السُّعَالُ؟"] },
      { prompt: "Uning (erkak) qizil yuzi kasalligini bildirdi.", words: ["دَلَّ", "مَرَض"], answers: ["دَلَّ وَجْهُهُ الْأَحْمَرُ عَلَى مَرَضِهِ."] },
      { prompt: "Kitob o'qiganing sari bilimlaring ortadi (erkak).", words: ["كُلَّمَا", "ازْدَادَ"], answers: ["كُلَّمَا قَرَأْتَ ازْدَادَ عِلْمُكَ."] },
      { prompt: "Harorat ko'tarilgani sari simob yuqoriroqqa chiqadi.", words: ["كُلَّمَا", "أَعْلَى"], answers: ["كُلَّمَا ارْتَفَعَتِ الْحَرَارَةُ صَعِدَ الزِّئْبَقُ إِلَى مَكَانٍ أَعْلَى."] },
      { prompt: "Yosh kattalashgani sari mas'uliyat ortadi.", words: ["كُلَّمَا", "ازْدَادَ"], answers: ["كُلَّمَا كَبِرَ الْإِنْسَانُ ازْدَادَتْ مَسْؤُولِيَّتُهُ."] },
      { prompt: "Ko'proq suv ichsang (erkak), harorating shuncha kam ko'tariladi.", words: ["كُلَّمَا", "ازْدَادَ"], answers: ["كُلَّمَا ازْدَادَ شُرْبُكَ لِلْمَاءِ قَلَّ ارْتِفَاعُ حَرَارَتِكَ."] },
      { prompt: "Va shovqin qanchalik kuchaysa, bu mashinada kattaroq nosozlik borligini bildiradi.", words: ["ازْدَادَ", "دَلَّ"], answers: ["وَكُلَّمَا ازْدَادَ ارْتِفَاعُ الضَّجِيجِ دَلَّ هَذَا عَلَى عُطْلٍ أَكْبَرَ فِي الْآلَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu nimani anglatadi?", words: ["عَنَى"], answers: ["مَاذَا يَعْنِي هَذَا؟"] },
      { prompt: "Men uyga qaytishim kerak.", words: ["عَلَيَّ", "عَادَ"], answers: ["عَلَيَّ أَنْ أَعُودَ إِلَى الْبَيْتِ."] },
      { prompt: "Suvni isitishim kerak.", words: ["عَلَيَّ", "تَسْخِين"], answers: ["عَلَيَّ تَسْخِينُ الْمَاءِ."] },
      { prompt: "Ovqatni isit (ayol).", words: ["سَخَّنَ", "طَعَام"], answers: ["سَخِّنِي الطَّعَامَ."] },
      { prompt: "Demak, men darsimni o'qishim kerak ekan.", words: ["يَعْنِي", "عَلَيَّ"], answers: ["هَذَا يَعْنِي أَنَّ عَلَيَّ أَنْ أَدْرُسَ."] },
      { prompt: "Demak, termometrni isitishimiz kerak.", words: ["يَعْنِي", "تَسْخِين"], answers: ["هَذَا يَعْنِي أَنَّ عَلَيْنَا تَسْخِينَ مِيزَانِ الْحَرَارَةِ."] },
      { prompt: "U (erkak) termometrni chiroq ustida isitdi.", words: ["سَخَّنَ", "مِصْبَاح"], answers: ["سَخَّنَ مِيزَانَ الْحَرَارَةِ عَلَى الْمِصْبَاحِ."] },
      { prompt: "Harorating baland ko'rinishi uchun uning uchini isitding (erkak), shundaymi?", words: ["سَخَّنَ", "نِهَايَة"], answers: ["سَخَّنْتَ نِهَايَتَهُ لِكَيْ تَبْدُوَ حَرَارَتُكَ مُرْتَفِعَةً، أَلَيْسَ كَذَلِكَ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Sen dahosan (ayol).", words: ["عَبْقَرِيّ"], answers: ["أَنْتِ عَبْقَرِيَّةٌ."] },
      { prompt: "Menga aytchi (erkak), buni qanday qilding?", words: ["قُلْ لِي", "كَيْفَ"], answers: ["قُلْ لِي كَيْفَ فَعَلْتَ هَذَا؟"] },
      { prompt: "Menga aytchi (ayol), ularni qanday topasan?", words: ["قُلْ لِي", "وَجَدَ"], answers: ["قُولِي لِي كَيْفَ سَتَجِدِينَهُمْ؟"] },
      { prompt: "Sen daho bo'lsang (erkak), menga aytchi, suvni olovsiz qanday isitasan?", words: ["عَبْقَرِيّ", "سَخَّنَ"], answers: ["إِنْ كُنْتَ عَبْقَرِيًّا فَقُلْ لِي كَيْفَ سَتُسَخِّنُ الْمَاءَ بِغَيْرِ نَارٍ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Qornim och.", words: ["جَائِع"], answers: ["أَنَا جَائِعٌ."] },
      { prompt: "Sho'rva juda issiq.", words: ["سَاخِن"], answers: ["الْحَسَاءُ سَاخِنٌ جِدًّا."] },
      { prompt: "Menga suv olib kel (erkak).", words: ["أَحْضَرَ"], answers: ["أَحْضِرْ لِي مَاءً."] },
      { prompt: "Qornim ochligi uchun onam issiq ovqat olib keldi.", words: ["جَائِع", "أَحْضَرَ"], answers: ["أَحْضَرَتْ أُمِّي طَعَامًا سَاخِنًا لِأَنِّي جَائِعٌ."] },
      { prompt: "Kutib turinglar (erkaklar), ularni hozir olib kelaman.", words: ["انْتَظَرَ", "أَحْضَرَ"], answers: ["انْتَظِرُوا، سَأُحْضِرُهُمُ الْآنَ."] },
      { prompt: "Och bolalarga issiq non olib kelasanmi (ayol)?", words: ["أَحْضَرَ", "جَائِع"], answers: ["هَلْ سَتُحْضِرِينَ خُبْزًا سَاخِنًا لِلْأَطْفَالِ الْجَائِعِينَ؟"] },
      { prompt: "Ovqat tayyor, azizim (erkak).", words: ["عَزِيزِي", "طَعَام"], answers: ["الطَّعَامُ جَاهِزٌ يَا عَزِيزِي."] }
    ]
  },
  {
    items: [
      { prompt: "Soat necha bo'ldi?", words: ["كَمْ", "أَصْبَحَ"], answers: ["كَمْ أَصْبَحَتِ السَّاعَةُ؟"] },
      { prompt: "Havo issiq bo'lib qoldi.", words: ["أَصْبَحَ", "حَارّ"], answers: ["أَصْبَحَ الْجَوُّ حَارًّا."] },
      { prompt: "Uning (erkak) harorati baland.", words: ["مُرْتَفِع"], answers: ["حَرَارَتُهُ مُرْتَفِعَةٌ."] },
      { prompt: "Harorat qirq daraja bo'ldi.", words: ["أَصْبَحَ", "دَرَجَة"], answers: ["أَصْبَحَتِ الْحَرَارَةُ أَرْبَعِينَ دَرَجَةً."] },
      { prompt: "Harorat bir yuz sakkiz daraja.", words: ["مِئَة", "دَرَجَة"], answers: ["الْحَرَارَةُ مِئَةٌ وَثَمَانِي دَرَجَاتٍ."] },
      { prompt: "Ertaga havo harorati baland bo'ladimi?", words: ["كَانَ", "مُرْتَفِع"], answers: ["هَلْ سَتَكُونُ حَرَارَةُ الْجَوِّ مُرْتَفِعَةً غَدًا؟"] }
    ]
  },
  {
    items: [
      { prompt: "Men unga (ayol) xat yubordim.", words: ["أَرْسَلَ"], answers: ["أَرْسَلْتُ إِلَيْهَا رِسَالَةً."] },
      { prompt: "Ular uni (erkak) kasalxonaga yuborishdi.", words: ["أَرْسَلَ", "مُشْفَى"], answers: ["أَرْسَلُوهُ إِلَى الْمُشْفَى."] },
      { prompt: "Shifokor seni darhol kasalxonaga yuboradi (erkak).", words: ["أَرْسَلَ", "بِسُرْعَةٍ"], answers: ["سَيُرْسِلُكَ الطَّبِيبُ بِسُرْعَةٍ إِلَى الْمُشْفَى."] },
      { prompt: "Bunday yo'tal bilan seni maktabga yuborishmaydi (ayol).", words: ["أَرْسَلَ", "سُعَال"], answers: ["بِهَذَا السُّعَالِ لَنْ يُرْسِلُوكِ إِلَى الْمَدْرَسَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Ketganimiz yaxshiroq.", words: ["أَفْضَل"], answers: ["مِنَ الْأَفْضَلِ أَنْ نَذْهَبَ."] },
      { prompt: "Rostini aytgan yaxshi.", words: ["أَفْضَل", "قَوْل"], answers: ["مِنَ الْأَفْضَلِ قَوْلُ الْحَقِيقَةِ."] },
      { prompt: "Yaxshisi, uxla (erkak).", words: ["أَفْضَل", "نَامَ"], answers: ["مِنَ الْأَفْضَلِ أَنْ تَنَامَ."] },
      { prompt: "Yaxshisi, onangga rostini ayt (ayol).", words: ["أَفْضَل", "حَقِيقَة"], answers: ["مِنَ الْأَفْضَلِ أَنْ تَقُولِي الْحَقِيقَةَ لِأُمِّكِ."] },
      { prompt: "Kutgan yaxshiroq.", words: ["أَفْضَل", "انْتِظَار"], answers: ["مِنَ الْأَفْضَلِ الِانْتِظَارُ."] },
      { prompt: "Unga (erkak) hozir qo'ng'iroq qilmagan yaxshi.", words: ["أَفْضَل", "اتَّصَلَ"], answers: ["مِنَ الْأَفْضَلِ أَلَّا تَتَّصِلَ بِهِ الْآنَ."] },
      { prompt: "Imtihondan oldin erta uxlash yaxshiroq.", words: ["أَفْضَل", "نَوْم"], answers: ["مِنَ الْأَفْضَلِ النَّوْمُ مُبَكِّرًا قَبْلَ الِامْتِحَانِ."] },
      { prompt: "Aldagandan ko'ra, o'qimaganingni tan olganing yaxshi (erkak).", words: ["أَفْضَل", "غَشَّ"], answers: ["مِنَ الْأَفْضَلِ أَنْ تَعْتَرِفَ بِأَنَّكَ لَمْ تَدْرُسْ مِنْ أَنْ تَغُشَّ."] }
    ]
  },
  {
    items: [
      { prompt: "Shishani silkit (erkak).", words: ["رَجَّ"], answers: ["رُجَّ الزُّجَاجَةَ."] },
      { prompt: "Balki u (erkak) kelar.", words: ["رُبَّمَا"], answers: ["رُبَّمَا يَأْتِي."] },
      { prompt: "Ha, uni ichishdan oldin silkitaman.", words: ["رَجَّ", "شَرِبَ"], answers: ["نَعَمْ، سَأَرُجُّهُ قَبْلَ أَنْ أَشْرَبَهُ."] },
      { prompt: "Balki kechasi harorat biroz pasayar.", words: ["رُبَّمَا", "نَزَلَ"], answers: ["رُبَّمَا تَنْزِلُ الْحَرَارَةُ قَلِيلًا فِي اللَّيْلِ."] },
      { prompt: "Agar termometrni silkitsang (ayol), daraja tushadi.", words: ["رَجَّ", "نَزَلَ"], answers: ["إِذَا رَجَجْتِ الْمِيزَانَ نَزَلَتِ الدَّرَجَةُ."] }
    ]
  },
  {
    items: [
      { prompt: "Bunga tegma (erkak).", words: ["لَمَسَ"], answers: ["لَا تَلْمَسْ هَذَا."] },
      { prompt: "Bas qiling (sizlar, erkaklar)!", words: ["تَوَقَّفَ"], answers: ["تَوَقَّفُوا عَنْ هَذَا!"] },
      { prompt: "Bu suyuqlik zaharli.", words: ["سَامّ", "سَائِل"], answers: ["هَذَا السَّائِلُ سَامٌّ."] },
      { prompt: "Olovga yaqinlashish xavfli.", words: ["خَطِر"], answers: ["الِاقْتِرَابُ مِنَ النَّارِ خَطِرٌ."] },
      { prompt: "O'ynashni bas qil (ayol).", words: ["تَوَقَّفَ عَنْ", "لَعِب"], answers: ["تَوَقَّفِي عَنِ اللَّعِبِ."] },
      { prompt: "Singan shishaga tegmang (sizlar, erkaklar), u xavfli.", words: ["لَمَسَ", "خَطِر"], answers: ["لَا تَلْمَسُوا الزُّجَاجَ الْمَكْسُورَ، إِنَّهُ خَطِرٌ."] },
      { prompt: "Sen ham simobga tegma, Simka.", words: ["لَمَسَ", "أَيْضًا"], answers: ["وَأَنْتِ أَيْضًا يَا سِيمْكَا، لَا تَلْمَسِي الزِّئْبَقَ."] },
      { prompt: "Buni ko'ryapsizmi (sizlar, erkaklar)? Zaharli moddalarga tegishni bas qiling.", words: ["تَوَقَّفَ عَنْ", "سَامّ"], answers: ["هَلْ تَرَوْنَ هَذَا؟ تَوَقَّفُوا عَنْ لَمْسِ الْمَوَادِّ السَّامَّةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Buni tashla (erkak).", words: ["رَمَى"], answers: ["ارْمِ هَذَا."] },
      { prompt: "Akangni chaqir (ayol).", words: ["نَادَى", "أَخ"], answers: ["نَادِي أَخَاكِ."] },
      { prompt: "Singan termometrni qayerga tashladingiz (sizlar, erkaklar)?", words: ["رَمَى", "مَكْسُور"], answers: ["أَيْنَ رَمَيْتُمْ مِيزَانَ الْحَرَارَةِ الْمَكْسُورَ؟"] },
      { prompt: "Lekin bu zaharli narsani qanday tashlaymiz?", words: ["رَمَى", "سَامّ"], answers: ["وَلَكِنْ كَيْفَ سَنَرْمِي هَذَا الشَّيْءَ السَّامَّ؟"] },
      { prompt: "Nolik, Simka bilan Tomni chaqir.", words: ["نَادَى"], answers: ["يَا نُولِك، نَادِ سِيمْكَا وَتُوم."] },
      { prompt: "Chiqindini ko'chaga tashlama (erkak), onangni chaqir.", words: ["رَمَى", "نَادَى"], answers: ["لَا تَرْمِ الْقُمَامَةَ فِي الشَّارِعِ، نَادِ أُمَّكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Ko'rinishicha, u (erkak) uxlayapti.", words: ["بَدَا"], answers: ["يَبْدُو أَنَّهُ نَائِمٌ."] },
      { prompt: "Boshqa chora yo'q.", words: ["خِيَار"], answers: ["لَا خِيَارَ آخَرَ."] },
      { prompt: "Biz darsni tugatdik.", words: ["أَنْهَى", "دَرْس"], answers: ["أَنْهَيْنَا الدَّرْسَ."] },
      { prompt: "Ko'rinishicha, ta'mirlash ishi bajarildi.", words: ["أُنْجِزَ", "إِصْلَاح"], answers: ["يَبْدُو أَنَّ الْإِصْلَاحَ أُنْجِزَ."] },
      { prompt: "Uy vazifasi bajarildimi?", words: ["أُنْجِزَ", "وَاجِب"], answers: ["هَلْ أُنْجِزَ الْوَاجِبُ؟"] },
      { prompt: "Ko'rinishicha, bizda kutishdan boshqa chora yo'q.", words: ["خِيَار", "انْتِظَار"], answers: ["يَبْدُو أَنَّهُ لَا خِيَارَ لَنَا إِلَّا الِانْتِظَارَ."] },
      { prompt: "Ishni tugatmadinglarmi hali (erkaklar)?", words: ["أَنْهَى", "عَمَل"], answers: ["أَلَمْ تُنْهُوا الْعَمَلَ بَعْدُ؟"] },
      { prompt: "Mayli, ko'rinishicha, rostini aytishdan boshqa chora yo'q.", words: ["بَدَا", "خِيَار"], answers: ["حَسَنًا، يَبْدُو أَنَّهُ لَا خِيَارَ آخَرَ غَيْرَ قَوْلِ الْحَقِيقَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Hali emas.", words: ["لَيْسَ بَعْدُ"], answers: ["لَيْسَ بَعْدُ."] },
      { prompt: "U (erkak) hali ham uxlayapti.", words: ["لَا يَزَالُ"], answers: ["لَا يَزَالُ نَائِمًا."] },
      { prompt: "U (ayol) hali ham kasal.", words: ["لَا يَزَالُ", "مَرِيض"], answers: ["لَا تَزَالُ مَرِيضَةً."] },
      { prompt: "Men hali ham och qolyapman.", words: ["لَا يَزَالُ", "جَائِع"], answers: ["لَا أَزَالُ جَائِعًا."] },
      { prompt: "Biz hali xonani tozalashimiz kerak.", words: ["لَا يَزَالُ", "عَلَيْنَا"], answers: ["لَا يَزَالُ عَلَيْنَا تَنْظِيفُ الْغُرْفَةِ."] },
      { prompt: "Biz avval zaharli moddani zararsizlantirishimiz kerak.", words: ["عَلَيْنَا", "عَزْل"], answers: ["عَلَيْنَا أَوَّلًا عَزْلُ الْمَادَّةِ السَّامَّةِ."] },
      { prompt: "Hali emas, bu singan shishani ajratib qo'yishimiz kerak.", words: ["لَا يَزَالُ", "عَزْل"], answers: ["لَيْسَ بَعْدُ، لَا يَزَالُ عَلَيْنَا عَزْلُ هَذَا الزُّجَاجِ الْمَكْسُورِ."] }
    ]
  },
  {
    items: [
      { prompt: "Kimyoviy moddalar xavfli.", words: ["مَوَادّ كِيمَاوِيَّة"], answers: ["الْمَوَادُّ الْكِيمَاوِيَّةُ خَطِرَةٌ."] },
      { prompt: "Bu suv idish yuvish uchun ishlatiladi.", words: ["اسْتُعْمِلَ", "غَسْل"], answers: ["يُسْتَعْمَلُ هَذَا الْمَاءُ لِغَسْلِ الْأَطْبَاقِ."] },
      { prompt: "Men hammomni tozalash uchun buni ishlataman.", words: ["اسْتَعْمَلَ", "حَمَّام"], answers: ["أَسْتَعْمِلُ هَذَا لِتَنْظِيفِ الْحَمَّامِ."] },
      { prompt: "Hasharotlardan qanday qutulamiz?", words: ["تَخَلَّصَ", "حَشَرَة"], answers: ["كَيْفَ نَتَخَلَّصُ مِنَ الْحَشَرَاتِ؟"] },
      { prompt: "Har bir uyda kimyoviy moddalar bor.", words: ["مَوْجُود", "جَمِيع"], answers: ["الْمَوَادُّ الْكِيمَاوِيَّةُ مَوْجُودَةٌ فِي جَمِيعِ الْمَنَازِلِ."] },
      { prompt: "Bu modda kiyim yuvishda ishlatiladimi?", words: ["اسْتُعْمِلَ", "مَلَابِس"], answers: ["هَلْ تُسْتَعْمَلُ هَذِهِ الْمَادَّةُ لِغَسْلِ الْمَلَابِسِ؟"] },
      { prompt: "Onam hasharotlardan qutulish uchun zaharli modda ishlatdi.", words: ["تَخَلُّص", "سَامّ"], answers: ["اسْتَعْمَلَتْ أُمِّي مَادَّةً سَامَّةً لِلتَّخَلُّصِ مِنَ الْحَشَرَاتِ."] },
      { prompt: "Kimyoviy moddalarni bolalar turadigan joyda ishlatmang (sizlar, erkaklar).", words: ["اسْتَعْمَلَ", "مَوَادّ كِيمَاوِيَّة"], answers: ["لَا تَسْتَعْمِلُوا الْمَوَادَّ الْكِيمَاوِيَّةَ فِي مَكَانِ الْأَطْفَالِ."] },
      { prompt: "Sovun qo'l yuvish uchun, bu modda esa idishlarni tozalash uchun ishlatiladi.", words: ["اسْتُعْمِلَ", "أَطْبَاق"], answers: ["يُسْتَعْمَلُ الصَّابُونُ لِغَسْلِ الْيَدَيْنِ، أَمَّا هَذِهِ الْمَادَّةُ فَتُسْتَعْمَلُ لِتَنْظِيفِ الْأَطْبَاقِ."] },
      { prompt: "Bu vositalar pol va derazalarni yuvish, kiyimlarni oqartirish hamda chivinlardan qutulish uchun ishlatiladi.", words: ["اسْتُعْمِلَ", "تَخَلُّص"], answers: ["إِنَّهَا تُسْتَعْمَلُ لِغَسْلِ الْأَرْضِ وَالنَّوَافِذِ وَتَبْيِيضِ الْمَلَابِسِ وَالتَّخَلُّصِ مِنَ الْبَعُوضِ."] }
    ]
  },
  {
    items: [
      { prompt: "Sigaret sog'liqqa zarar yetkazadi.", words: ["سَبَّبَ", "صِحَّة"], answers: ["التَّدْخِينُ يُسَبِّبُ ضَرَرًا لِلصِّحَّةِ."] },
      { prompt: "U (ayol) zaharlandi.", words: ["تَسَمُّم"], answers: ["أُصِيبَتْ بِالتَّسَمُّمِ."] },
      { prompt: "Bu modda ko'zga zarar yetkazishi mumkin.", words: ["أَحْدَثَ ضَرَرًا", "عَيْن"], answers: ["قَدْ تُحْدِثُ هَذِهِ الْمَادَّةُ ضَرَرًا لِلْعَيْنِ."] },
      { prompt: "Eski ovqat zaharlanishga olib keladi.", words: ["سَبَّبَ", "تَسَمُّم"], answers: ["الطَّعَامُ الْقَدِيمُ يُسَبِّبُ التَّسَمُّمَ."] },
      { prompt: "Kimyoviy moddalar inson salomatligiga zarar yetkazishi mumkinmi?", words: ["أَحْدَثَ", "إِنْسَان"], answers: ["هَلْ يُمْكِنُ أَنْ تُحْدِثَ الْمَوَادُّ الْكِيمَاوِيَّةُ ضَرَرًا لِصِحَّةِ الْإِنْسَانِ؟"] },
      { prompt: "Ko'p shirinlik tishlaringizga katta zarar yetkazdi (sizlar, erkaklar).", words: ["سَبَّبَ", "ضَرَر"], answers: ["سَبَّبَتِ الْحَلْوَى الْكَثِيرَةُ ضَرَرًا كَبِيرًا لِأَسْنَانِكُمْ."] },
      { prompt: "Zaharli gaz zaharlanishga olib kelishi mumkin.", words: ["أَحْدَثَ", "تَسَمُّم"], answers: ["قَدْ يُحْدِثُ الْغَازُ السَّامُّ تَسَمُّمًا."] },
      { prompt: "Bu narsa ularning oshqozoniga katta zarar yetkazishi mumkin.", words: ["سَبَّبَ", "مَعِدَة"], answers: ["وَهَذَا قَدْ يُسَبِّبُ ضَرَرًا كَبِيرًا لِمَعِدَتِهِمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Qo'llaringni yuv (erkak).", words: ["غَسَلَ", "يَد"], answers: ["اغْسِلْ يَدَيْكَ."] },
      { prompt: "Men eshikni yopishni unutdim.", words: ["نَسِيَ", "أَغْلَقَ"], answers: ["نَسِيتُ أَنْ أُغْلِقَ الْبَابَ."] },
      { prompt: "Ko'zingni ishqalama (ayol).", words: ["حَكَّ", "عَيْن"], answers: ["لَا تَحُكِّي عَيْنَكِ."] },
      { prompt: "Ba'zi odamlar qo'l yuvishni unutishadi.", words: ["بَعْض", "نَسِيَ"], answers: ["بَعْضُ النَّاسِ يَنْسَوْنَ غَسْلَ أَيْدِيهِمْ."] },
      { prompt: "Bola ko'zini ishqaladi.", words: ["حَكَّ"], answers: ["حَكَّ الطِّفْلُ عَيْنَهُ."] },
      { prompt: "Ovqatdan oldin qo'llaringni yuvishni unutma (erkak).", words: ["نَسِيَ", "غَسَلَ"], answers: ["لَا تَنْسَ أَنْ تَغْسِلَ يَدَيْكَ قَبْلَ الْأَكْلِ."] },
      { prompt: "Kir qo'l bilan ko'zni ishqalash oshqozon va ko'zga zarar.", words: ["حَكَّ", "مَعِدَة"], answers: ["حَكُّ الْعَيْنِ بِيَدٍ وَسِخَةٍ وَالْأَكْلُ بِهَا يَضُرَّانِ الْعَيْنَ وَالْمَعِدَةَ."] },
      { prompt: "Ba'zi bolalar qo'llarini yuvishni unutib, ovqat yeyish yoki o'yin o'ynash uchun o'tirishadi.", words: ["نَسِيَ", "يَد"], answers: ["وَبَعْضُ الْأَطْفَالِ يَنْسَوْنَ غَسْلَ أَيْدِيهِمْ وَيَجْلِسُونَ لِيَأْكُلُوا أَوْ يَلْعَبُوا."] }
    ]
  },
  {
    items: [
      { prompt: "Sira ham yugurma (erkak).", words: ["إِيَّاكَ"], answers: ["إِيَّاكَ أَنْ تَرْكُضَ."] },
      { prompt: "Ruxsatsiz kirma (erkak).", words: ["بِإِذْنِ", "دَخَلَ"], answers: ["لَا تَدْخُلْ إِلَّا بِإِذْنٍ."] },
      { prompt: "Sira ham dorini og'zingga solma (ayol).", words: ["إِيَّاكِ", "دَوَاء"], answers: ["إِيَّاكِ أَنْ تَضَعِي الدَّوَاءَ فِي فَمِكِ."] },
      { prompt: "Telefonni faqat onangning ruxsati bilan olasan (erkak).", words: ["إِلَّا بِإِذْنِ", "هَاتِف"], answers: ["لَا تَأْخُذِ الْهَاتِفَ إِلَّا بِإِذْنِ أُمِّكَ."] },
      { prompt: "Zinhor olov bilan o'ynamanglar (erkaklar).", words: ["إِيَّاكُمْ", "لَعِب"], answers: ["إِيَّاكُمْ أَنْ تَلْعَبُوا بِالنَّارِ."] },
      { prompt: "Ota-onaning ruxsatisiz tashqariga chiqmang (sizlar, erkaklar).", words: ["إِلَّا بِإِذْنِ", "وَالِدَانِ"], answers: ["لَا تَخْرُجُوا إِلَّا بِإِذْنِ الْوَالِدَيْنِ."] },
      { prompt: "Sira ham noma'lum suyuqlikni ichma (erkak).", words: ["إِيَّاكَ", "سَائِل"], answers: ["إِيَّاكَ أَنْ تَشْرَبَ سَائِلًا مَجْهُولًا."] },
      { prompt: "Shifokor ruxsatisiz dori ichish xavfli.", words: ["إِذْن", "طَبِيب"], answers: ["شُرْبُ الدَّوَاءِ بِغَيْرِ إِذْنِ الطَّبِيبِ خَطِرٌ."] },
      { prompt: "Dorini faqat katta kishining ruxsati bilan iching (sizlar, erkaklar).", words: ["إِلَّا بِإِذْنِ", "كَبِير"], answers: ["لَا تَشْرَبُوا الدَّوَاءَ إِلَّا بِإِذْنٍ مِنَ الْكِبَارِ."] },
      { prompt: "Zinhor og'zingizga biror narsa solmang (sizlar, erkaklar), faqat ota-onangiz yoki shifokor ruxsati bilan.", words: ["إِيَّاكُمْ", "إِلَّا بِإِذْنِ"], answers: ["وَإِيَّاكُمْ أَنْ تَضَعُوا شَيْئًا فِي أَفْوَاهِكُمْ إِلَّا بِإِذْنٍ مِنْ آبَائِكُمْ أَوِ الطَّبِيبِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu shirinlik mazali.", words: ["قِطْعَةُ حَلْوَى"], answers: ["قِطْعَةُ الْحَلْوَى هَذِهِ لَذِيذَةٌ."] },
      { prompt: "Agar pul topsangiz (erkaklar), menga ayting.", words: ["إِذَا", "وَجَدَ"], answers: ["إِذَا وَجَدْتُمْ نُقُودًا فَأَخْبِرُونِي."] },
      { prompt: "Yerdan shirinlik bo'lagini olma (erkak).", words: ["قِطْعَةُ حَلْوَى", "أَرْض"], answers: ["لَا تَأْخُذْ قِطْعَةَ حَلْوَى مِنَ الْأَرْضِ."] },
      { prompt: "Agar biror dori topsangiz (erkaklar), unga tegmang.", words: ["وَجَدَ", "دَوَاء"], answers: ["إِذَا وَجَدْتُمْ دَوَاءً فَلَا تَلْمَسُوهُ."] },
      { prompt: "Agar yerda shisha topsangiz (ayollar), kattalarni chaqiring.", words: ["وَجَدَ", "نَادَى"], answers: ["إِذَا وَجَدْتُنَّ زُجَاجَةً عَلَى الْأَرْضِ فَنَادِينَ الْكِبَارَ."] },
      { prompt: "Agar shirinlikka o'xshagan narsa topsangiz (erkaklar), uni sira og'zingizga solmang.", words: ["إِذَا", "قِطْعَةُ حَلْوَى"], answers: ["كَذَلِكَ إِذَا وَجَدْتُمْ شَيْئًا مِثْلَ قِطْعَةِ حَلْوَى فَإِيَّاكُمْ أَنْ تَضَعُوهُ فِي أَفْوَاهِكُمْ."] }
    ]
  },
  {
    items: [
      { prompt: "Sen kutishing kerak (ayol).", words: ["عَلَيْكِ", "انْتَظَرَ"], answers: ["عَلَيْكِ أَنْ تَنْتَظِرِي."] },
      { prompt: "Men otamdan yordam so'radim.", words: ["طَلَبَ", "مُسَاعَدَة"], answers: ["طَلَبْتُ مِنْ أَبِي الْمُسَاعَدَةَ."] },
      { prompt: "Onangdan ruxsat so'ra (erkak).", words: ["طَلَبَ", "إِذْن"], answers: ["اطْلُبِ الْإِذْنَ مِنْ أُمِّكَ."] },
      { prompt: "Sen dorini ichishing kerak (erkak).", words: ["عَلَيْكَ", "دَوَاء"], answers: ["عَلَيْكَ شُرْبُ الدَّوَاءِ."] },
      { prompt: "U (ayol) mendan suv so'radi.", words: ["طَلَبَ"], answers: ["طَلَبَتْ مِنِّي مَاءً."] },
      { prompt: "Siz har doim kattalardan yordam so'rashingiz kerak (erkaklar).", words: ["عَلَيْكُمْ", "طَلَبَ"], answers: ["عَلَيْكُمْ دَائِمًا أَنْ تَطْلُبُوا الْمُسَاعَدَةَ مِنَ الْكِبَارِ."] },
      { prompt: "Tom, sen buni ota-onangdan so'rashing kerak.", words: ["عَلَيْكَ", "وَالِدَانِ"], answers: ["يَا تُومُ، عَلَيْكَ طَلَبُ ذَلِكَ مِنْ وَالِدَيْكَ."] },
      { prompt: "Qurilma buzilsa, ustadan uni ta'mirlashni so'rashing kerak (ayol).", words: ["عَلَيْكِ", "طَلَبَ"], answers: ["إِذَا تَعَطَّلَ الْجِهَازُ فَعَلَيْكِ أَنْ تَطْلُبِي مِنَ الْمُصْلِحِ إِصْلَاحَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Kechikmasliging kerak (erkak).", words: ["يَنْبَغِي", "تَأَخَّرَ"], answers: ["لَا يَنْبَغِي أَنْ تَتَأَخَّرَ."] },
      { prompt: "Yolg'on gapirish yaramaydi.", words: ["يَنْبَغِي", "كَذَبَ"], answers: ["لَا يَنْبَغِي أَنْ نَكْذِبَ."] },
      { prompt: "Sendek odam buni qilmasligi kerak (erkak).", words: ["مِثْل", "يَنْبَغِي"], answers: ["لَا يَنْبَغِي أَنْ يَفْعَلَ هَذَا رَجُلٌ مِثْلُكَ."] },
      { prompt: "Bolalar bunday narsalar bilan o'ynamasligi kerak.", words: ["يَنْبَغِي", "مِثْل"], answers: ["لَا يَنْبَغِي أَنْ يَلْعَبَ الْأَطْفَالُ بِمِثْلِ هَذِهِ الْأَشْيَاءِ."] },
      { prompt: "Imtihondan qochmasliging kerak (ayol).", words: ["يَنْبَغِي", "هَرَبَ"], answers: ["لَا يَنْبَغِي أَنْ تَهْرُبِي مِنَ الِامْتِحَانِ."] },
      { prompt: "Men ham sendek bo'lishni istayman (erkakka).", words: ["مِثْل"], answers: ["أُرِيدُ أَنْ أَكُونَ مِثْلَكَ."] },
      { prompt: "Bunday moddalar oshxonada turmasligi kerak.", words: ["مِثْل", "يَنْبَغِي"], answers: ["لَا يَنْبَغِي أَنْ تَبْقَى مِثْلُ هَذِهِ الْمَوَادِّ فِي الْمَطْبَخِ."] },
      { prompt: "Kasal bo'lib ko'rinish uchun termometrni isitish kabi ishlarni qilmaslik kerak.", words: ["يَنْبَغِي", "مِثْل"], answers: ["لَا يَنْبَغِي أَنْ نَفْعَلَ مِثْلَ تَسْخِينِ مِيزَانِ الْحَرَارَةِ لِلتَّظَاهُرِ بِالْمَرَضِ."] }
    ]
  },
  {
    items: [
      { prompt: "Barakalla (erkak)!", words: ["أَحْسَنَ"], answers: ["أَحْسَنْتَ!"] },
      { prompt: "Bu to'g'ri qaror.", words: ["قَرَار", "صَائِب"], answers: ["هَذَا قَرَارٌ صَائِبٌ."] },
      { prompt: "Darsni yaxshi tushundingmi (ayol)?", words: ["فَهِمَ", "دَرْس"], answers: ["هَلْ فَهِمْتِ الدَّرْسَ جَيِّدًا؟"] },
      { prompt: "Barakalla, to'g'ri qaror qilding va darsni tushunding (erkak).", words: ["صَائِب", "فَهِمَ"], answers: ["أَحْسَنْتَ، لَقَدِ اتَّخَذْتَ قَرَارًا صَائِبًا وَفَهِمْتَ الدَّرْسَ."] }
    ]
  },
  {
    items: [
      { prompt: "Agar bilganimda, kelardim.", words: ["لَوْ", "عَلِمَ"], answers: ["لَوْ عَلِمْتُ لَأَتَيْتُ."] },
      { prompt: "Menga maslahat bering (erkak).", words: ["نَصِيحَة"], answers: ["أَعْطِنِي نَصِيحَةً."] },
      { prompt: "Biz xavfsizlikda yashayapmiz.", words: ["عَاشَ", "أَمَان"], answers: ["نَعِيشُ فِي أَمَانٍ."] },
      { prompt: "Bu oddiy maslahatni eslab qol (ayol).", words: ["تَذَكَّرَ", "بَسِيط"], answers: ["تَذَكَّرِي هَذِهِ النَّصِيحَةَ الْبَسِيطَةَ."] },
      { prompt: "Agar menga quloq solganingda, kasal bo'lmasding (erkak).", words: ["لَوْ", "سَمِعَ"], answers: ["لَوْ سَمِعْتَنِي لَمَا مَرِضْتَ."] },
      { prompt: "Agar u (erkak) o'qiganida, imtihondan o'tgan bo'lardi.", words: ["لَوْ", "اجْتَازَ"], answers: ["لَوْ دَرَسَ لَاجْتَازَ الِامْتِحَانَ."] },
      { prompt: "Maslahatlarni eslasangiz (erkaklar), xavfsizlikda bo'lasiz.", words: ["تَذَكَّرَ", "أَمَان"], answers: ["إِذَا تَذَكَّرْتُمُ النَّصَائِحَ تَكُونُونَ فِي أَمَانٍ."] },
      { prompt: "Agar qoidalarga amal qilganimizda, bunday zarar bo'lmasdi.", words: ["لَوْ", "ضَرَر"], answers: ["لَوِ الْتَزَمْنَا بِالْقَوَاعِدِ لَمَا حَدَثَ مِثْلُ هَذَا الضَّرَرِ."] },
      { prompt: "Agar ota-onangning so'ziga kirsang (erkak), tinch yashaysan.", words: ["لَوْ", "عَاشَ"], answers: ["لَوْ سَمِعْتَ كَلَامَ وَالِدَيْكَ لَعِشْتَ فِي أَمَانٍ."] },
      { prompt: "Agar siz bu oddiy maslahatlarni eslab qolsangiz (erkaklar), xavfsizlikda yashagan bo'lasiz.", words: ["نَصِيحَة", "عَاشَ"], answers: ["لَوْ تَذَكَّرْتُمْ هَذِهِ النَّصَائِحَ الْبَسِيطَةَ لَعِشْتُمْ فِي أَمَانٍ."] }
    ]
  },
  {
    items: [
      { prompt: "Stakan singan.", words: ["مَكْسُور"], answers: ["الْكَأْسُ مَكْسُورَةٌ."] },
      { prompt: "Oynani kim sindirdi?", words: ["كَسَرَ", "زُجَاج"], answers: ["مَنْ كَسَرَ الزُّجَاجَ؟"] },
      { prompt: "Termometr-chi?", words: ["مَاذَا عَنْ"], answers: ["وَمَاذَا عَنْ مِيزَانِ الْحَرَارَةِ؟"] },
      { prompt: "Uni sen sindirdingmi (erkak)?", words: ["كَسَرَ"], answers: ["هَلْ كَسَرْتَهُ؟"] },
      { prompt: "Singan shisha parchalari nima bo'ladi?", words: ["مَاذَا عَنْ", "مَكْسُور"], answers: ["مَاذَا عَنْ قِطَعِ الزُّجَاجِ الْمَكْسُورِ؟"] },
      { prompt: "Ehtiyot bo'ling (erkaklar), yerda singan shisha bor.", words: ["زُجَاج", "مَكْسُور"], answers: ["انْتَبِهُوا، عَلَى الْأَرْضِ زُجَاجٌ مَكْسُورٌ."] },
      { prompt: "Men idishni sindirmadim.", words: ["كَسَرَ"], answers: ["لَمْ أَكْسِرِ الْوِعَاءَ."] },
      { prompt: "Bu shisha naycha sinsa, simob nima bo'ladi?", words: ["كَسَرَ", "مَاذَا عَنْ"], answers: ["إِذَا انْكَسَرَ هَذَا الْأُنْبُوبُ الزُّجَاجِيُّ فَمَاذَا عَنِ الزِّئْبَقِ؟"] }
    ]
  },
  {
    items: [
      { prompt: "Chiqindi olib tashlandi.", words: ["تَمَّ", "إِزَالَة"], answers: ["تَمَّتْ إِزَالَةُ الْقُمَامَةِ."] },
      { prompt: "Simob olib tashlandimi?", words: ["تَمَّ", "إِزَالَة"], answers: ["هَلْ تَمَّتْ إِزَالَةُ الزِّئْبَقِ؟"] },
      { prompt: "Singan shisha hali olib tashlanmadi.", words: ["تَمَّ", "مَكْسُور"], answers: ["لَمْ تَتِمَّ إِزَالَةُ الزُّجَاجِ الْمَكْسُورِ بَعْدُ."] },
      { prompt: "Zaharli moddalar xonadan olib tashlandi.", words: ["إِزَالَة", "سَامّ"], answers: ["تَمَّتْ إِزَالَةُ الْمَوَادِّ السَّامَّةِ مِنَ الْغُرْفَةِ."] },
      { prompt: "Barcha xavfli narsalar olib tashlangach, bolalar qaytishdi.", words: ["إِزَالَة", "خَطِر"], answers: ["عَادَ الْأَطْفَالُ بَعْدَ أَنْ تَمَّتْ إِزَالَةُ جَمِيعِ الْأَشْيَاءِ الْخَطِرَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Bu mening sohamga kirmaydi.", words: ["اخْتِصَاص"], answers: ["هَذَا لَيْسَ مِنِ اخْتِصَاصِي."] },
      { prompt: "Bu ishga kim javobgar?", words: ["مَسْؤُول عَنْ", "عَمَل"], answers: ["مَنِ الْمَسْؤُولُ عَنْ هَذَا الْعَمَلِ؟"] },
      { prompt: "Men tozalikka javobgarman.", words: ["مَسْؤُول عَنْ", "تَنْظِيف"], answers: ["أَنَا مَسْؤُولٌ عَنِ التَّنْظِيفِ."] },
      { prompt: "Ta'mirlash Nolikning sohasi.", words: ["إِصْلَاح", "اخْتِصَاص"], answers: ["الْإِصْلَاحُ مِنِ اخْتِصَاصِ نُولِك."] },
      { prompt: "U (ayol) zaharli moddalarni zararsizlantirishga javobgar.", words: ["مَسْؤُول عَنْ", "عَزْل"], answers: ["هِيَ مَسْؤُولَةٌ عَنْ عَزْلِ الْمَوَادِّ السَّامَّةِ."] },
      { prompt: "Bu singan shishani olib tashlash kattalarning ishi, shuning uchun buni ota-onangdan so'rashing kerak (erkak).", words: ["اخْتِصَاص", "طَلَبَ"], answers: ["إِزَالَةُ هَذَا الزُّجَاجِ الْمَكْسُورِ مِنِ اخْتِصَاصِ الْكِبَارِ، وَعَلَيْكَ طَلَبُ ذَلِكَ مِنْ وَالِدَيْكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Marhamat, mana kitobing (erkakka).", words: ["إِلَيْكَ"], answers: ["إِلَيْكَ كِتَابَكَ."] },
      { prompt: "Nima gap o'zi (nima bo'ldi)?", words: ["مَا الْأَمْرُ"], answers: ["مَا الْأَمْرُ؟"] },
      { prompt: "Mana senga bir maslahat (ayol).", words: ["إِلَيْكِ", "نَصِيحَة"], answers: ["إِلَيْكِ نَصِيحَةً."] },
      { prompt: "Tom, nima bo'ldi, nega yig'layapsan?", words: ["مَا الْأَمْرُ"], answers: ["مَا الْأَمْرُ يَا تُومُ؟ لِمَاذَا تَبْكِي؟"] }
    ]
  },
  {
    items: [
      { prompt: "O'zingga zarar yetkazma (erkak).", words: ["آذَى", "نَفْسَكَ"], answers: ["لَا تُؤْذِ نَفْسَكَ."] },
      { prompt: "U (erkak) o'ziga zarar yetkazdi.", words: ["آذَى", "نَفْس"], answers: ["آذَى نَفْسَهُ."] },
      { prompt: "O'zingni jarohatladingmi (ayol)?", words: ["آذَى", "نَفْس"], answers: ["هَلْ آذَيْتِ نَفْسَكِ؟"] },
      { prompt: "Men hech kimga zarar yetkazmoqchi emasman.", words: ["آذَى"], answers: ["لَا أُرِيدُ أَنْ أُؤْذِيَ أَحَدًا."] },
      { prompt: "Aldab, faqat o'zingga zarar yetkazasan (erkak).", words: ["آذَى", "غَشَّ"], answers: ["عِنْدَمَا تَغُشُّ لَا تُؤْذِي إِلَّا نَفْسَكَ."] }
    ]
  },
  {
    items: [
      { prompt: "Men tushunmadim.", words: ["فَهِمَ"], answers: ["لَمْ أَفْهَمْ."] },
      { prompt: "U (erkak) kelmadi.", words: ["أَتَى"], answers: ["لَمْ يَأْتِ."] },
      { prompt: "Nega uxlamading (erkak)?", words: ["نَامَ"], answers: ["لِمَاذَا لَمْ تَنَمْ؟"] },
      { prompt: "Sen darsni o'qimading (ayol).", words: ["دَرَسَ"], answers: ["لَمْ تَدْرُسِي الدَّرْسَ."] },
      { prompt: "Ular (erkaklar) rostini aytishmadi.", words: ["قَالَ", "حَقِيقَة"], answers: ["لَمْ يَقُولُوا الْحَقِيقَةَ."] },
      { prompt: "Biz hali termometrni topmadik.", words: ["وَجَدَ"], answers: ["لَمْ نَجِدْ مِيزَانَ الْحَرَارَةِ بَعْدُ."] },
      { prompt: "Men sendan buni so'ramadim (erkak).", words: ["طَلَبَ"], answers: ["لَمْ أَطْلُبْ مِنْكَ هَذَا."] },
      { prompt: "U (ayol) imtihondan o'tmadi.", words: ["اجْتَازَ"], answers: ["لَمْ تَجْتَزِ الِامْتِحَانَ."] },
      { prompt: "Nega menga bu haqda aytmadinglar (erkaklar)?", words: ["أَخْبَرَ"], answers: ["لِمَاذَا لَمْ تُخْبِرُونِي بِذَلِكَ؟"] },
      { prompt: "Men hech qachon bunday narsani ko'rmaganman.", words: ["رَأَى", "مِثْل"], answers: ["لَمْ أَرَ مِثْلَ هَذَا قَطُّ."] }
    ]
  },
  {
    items: [
      { prompt: "U (erkak) keladi deb o'ylaysanmi (erkakka)?", words: ["ظَنَّ", "أَتَى"], answers: ["أَتَظُنُّ أَنَّهُ سَيَأْتِي؟"] },
      { prompt: "Men hammasini onamga aytib beraman.", words: ["أَخْبَرَ"], answers: ["سَأُخْبِرُ أُمِّي بِكُلِّ شَيْءٍ."] },
      { prompt: "Onam buni bilib qoladi deb o'ylaysanmi (ayol)?", words: ["ظَنَّ", "عَلِمَ"], answers: ["أَتَظُنِّينَ أَنَّ أُمِّي سَتَعْلَمُ ذَلِكَ؟"] },
      { prompt: "Seni sotib qo'yaman deb o'ylaysanmi (erkak)? Yo'q, o'qituvchiga aytmayman.", words: ["ظَنَّ", "أَخْبَرَ"], answers: ["أَتَظُنُّ أَنِّي سَأُخْبِرُ الْمُعَلِّمَ عَنْكَ؟ لَا، لَنْ أُخْبِرَهُ."] }
    ]
  },
  {
    items: [
      { prompt: "Men uxlamoqchi edim.", words: ["كُنْتُ أُرِيدُ", "نَامَ"], answers: ["كُنْتُ أُرِيدُ أَنْ أَنَامَ."] },
      { prompt: "Men senga yordam bermoqchi edim (erkak).", words: ["أَرَادَ", "سَاعَدَ"], answers: ["كُنْتُ أُرِيدُ أَنْ أُسَاعِدَكَ."] },
      { prompt: "Men uyda qolmoqchi edim.", words: ["أَرَادَ", "بَقِيَ"], answers: ["كُنْتُ أُرِيدُ الْبَقَاءَ فِي الْبَيْتِ."] },
      { prompt: "Men senga rostini aytmoqchi edim (ayol).", words: ["أَرَادَ", "حَقِيقَة"], answers: ["كُنْتُ أُرِيدُ أَنْ أَقُولَ لَكِ الْحَقِيقَةَ."] },
      { prompt: "Men seni xafa qilmoqchi emas edim (erkak).", words: ["أَرَادَ", "أَحْزَنَ"], answers: ["لَمْ أَكُنْ أُرِيدُ أَنْ أُحْزِنَكَ."] },
      { prompt: "Biz seni kasalxonaga yubormoqchi edik (erkak).", words: ["أَرَادَ", "أَرْسَلَ"], answers: ["كُنَّا نُرِيدُ أَنْ نُرْسِلَكَ إِلَى الْمُشْفَى."] },
      { prompt: "Men imtihondan qochish uchun o'zimni kasalga solmoqchi edim.", words: ["أَرَادَ", "تَظَاهَرَ"], answers: ["كُنْتُ أُرِيدُ أَنْ أَتَظَاهَرَ بِالْمَرَضِ لِأَهْرُبَ مِنَ الِامْتِحَانِ."] },
      { prompt: "Men seni aldamoqchi emas edim, faqat maktabga bormaslikni istagandim (ayol).", words: ["خِدَاع", "أَرَادَ"], answers: ["لَمْ أَكُنْ أُرِيدُ خِدَاعَكِ، إِنَّمَا كُنْتُ أُرِيدُ أَلَّا أَذْهَبَ إِلَى الْمَدْرَسَةِ."] }
    ]
  },
  {
    items: [
      { prompt: "Kech bo'lib qoldi.", words: ["تَأَخَّرَ", "وَقْت"], answers: ["لَقَدْ تَأَخَّرَ الْوَقْتُ."] },
      { prompt: "Uyga qaytaylik, kech bo'ldi.", words: ["تَأَخَّرَ", "عَادَ"], answers: ["لِنَعُدْ إِلَى الْبَيْتِ، تَأَخَّرَ الْوَقْتُ."] },
      { prompt: "Kech bo'lib qolmasidan oldin uxla (erkak).", words: ["تَأَخَّرَ", "نَامَ"], answers: ["نَمْ قَبْلَ أَنْ يَتَأَخَّرَ الْوَقْتُ."] }
    ]
  }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mashq;
}