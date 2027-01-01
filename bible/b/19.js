/* Psalms. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ singer: { like: 'davids', name: ['The singer', 'गायक'], spear: 0 }, asaph: { like: 'levite', name: ['Asaph', 'आसाप'] }, oldsinger: { like: 'davido', name: ['The singer', 'गायक'], hat: 'cloth' }, she: { like: 'woman2', name: ['The singer', 'गायिका'] } });
const PS = (n, en, ne, who) => [who || 'singer', en, ne, 'Psalm ' + n, 'भजन ' + String(n).replace(/\d/g, d => '०१२३४५६७८९'[d])];

part('The shepherd\'s harp', 'गोठालोको वीणा', () => {
  scene('1:1-6,2:1-12,3:1-8,4:1-8', 'river', { light: 'dawn>night', props: 'tree@160,s=1.3 harp@-110,s=.9', cast: 'singer@-60', back: (k, t) => starry(t, 90, seg(k, 2, 3)) }, [
    ['These are the songs of Israel, a hundred and fifty of them. Many carry the name of David.', 'यी इस्राएलका गीत हुन्, एक सय पचास। धेरैमा दाऊदको नाउँ छ।'],
    PS(1, 'Happy is the one who delights in the law of the LORD. He is like a tree planted by streams of water, that gives its fruit in season, and whose leaf does not wither.', 'परमप्रभुको व्यवस्थामा आनन्द मान्ने मानिस धन्य हो। ऊ खोलाको किनारमा रोपेको रूखजस्तै हुन्छ, जसले आफ्नो ऋतुमा फल दिन्छ, र जसको पात ओइलाउँदैन।'),
    PS(2, 'Why do the nations rage? He who sits in the heavens laughs. He said to his king, "You are my son."', 'जातिहरू किन उर्लन्छन्? स्वर्गमा बस्नुहुने हाँस्नुहुन्छ। उहाँले आफ्ना राजालाई भन्नुभयो, "तिमी मेरो पुत्र हौ।"'),
    PS(3, 'LORD, how many are against me! Yet I lie down and sleep, and I wake again, for you hold me.', 'हे परमप्रभु, मेरो विरुद्धमा कति धेरै छन्! तैपनि म ढल्किन्छु र सुत्छु, र फेरि ब्युँझन्छु, किनकि तपाईंले मलाई सम्हाल्नुहुन्छ।'),
    PS(4, 'In peace I will lie down and sleep, for you alone, LORD, keep me safe.', 'शान्तिमा म पल्टिनेछु र निदाउनेछु, किनकि हे परमप्रभु, तपाईंले मात्र मलाई सुरक्षित राख्नुहुन्छ।')]);
  scene('5:1-12,6:1-10,7:1-17,8:1-9,9:1-20', 'hills', { light: 'dawn>night', props: 'moon@190,y=230,s=.9,in=3', cast: 'singer@-20', back: (k, t) => starry(t, 160, seg(k, 2.6, 3.3)) }, [
    PS(5, 'In the morning you hear my voice. In the morning I lay my prayer before you, and wait.', 'बिहान तपाईंले मेरो आवाज सुन्नुहुन्छ। बिहानै म आफ्नो बिन्ती तपाईंको सामु राख्छु, र पर्खन्छु।'),
    PS(6, 'I am weary with my groaning. All night my bed swims with tears. The LORD has heard my weeping.', 'म सुस्केरा हाल्दा-हाल्दा थाकेँ। रातभरि मेरो ओछ्यान आँसुले भिज्छ। परमप्रभुले मेरो रुवाइ सुन्नुभएको छ।'),
    PS(7, 'My God, I take shelter in you. You know the heart. Judge between us.', 'हे मेरा परमेश्वर, म तपाईंमा शरण लिन्छु। तपाईं हृदय जान्नुहुन्छ। हाम्रो न्याय गर्नुहोस्।'),
    PS(8, 'When I look at your heavens, the moon and the stars that you made, what is a human being, that you think of him? Yet you crowned him with glory.', 'तपाईंले बनाउनुभएका आकाश, चन्द्रमा र ताराहरू हेर्दा, मानिस के हो र तपाईंले उसलाई सम्झनुहुन्छ? तैपनि तपाईंले उसलाई महिमाको मुकुट लगाइदिनुभयो।'),
    PS(9, 'The LORD is a strong tower for those who are crushed, and he does not forget the cry of the poor.', 'थिचिएकाहरूको निम्ति परमप्रभु बलियो किल्ला हुनुहुन्छ, र उहाँ गरिबको पुकार बिर्सनुहुन्न।')]);
  scene('10:1-18,11:1-7,12:1-8,13:1-6,14:1-7,15:1-5', 'town', { light: 'dusk>dawn', cast: 'singer@-40 oldwoman@110,sad boy@160,sad merchant@250' }, [
    PS(10, 'Why do you stand far away, LORD? The wicked lie in wait for the helpless. Rise up, and do not forget them!', 'हे परमप्रभु, तपाईं किन टाढा उभिनुहुन्छ? दुष्टहरू असहायलाई ढुकेर बस्छन्। उठ्नुहोस्, र तिनीहरूलाई नबिर्सनुहोस्!'),
    PS(11, 'They tell me, "Fly like a bird to your mountain." But the LORD is in his holy temple, and his eyes see.', 'तिनीहरू मलाई "चराझैँ आफ्नो डाँडामा उडिजा" भन्छन्। तर परमप्रभु आफ्नो पवित्र मन्दिरमा हुनुहुन्छ, र उहाँका आँखाले देख्छन्।'),
    PS(12, 'Everyone lies to his neighbour. But the words of the LORD are pure, like silver refined seven times.', 'हरेकले आफ्नो छिमेकीलाई ढाँट्छ। तर परमप्रभुका वचन सात पटक शुद्ध पारिएको चाँदीझैँ शुद्ध छन्।'),
    PS(13, 'How long, LORD? Will you forget me for ever? Yet I trust your love, and my heart will sing.', 'हे परमप्रभु, कहिलेसम्म? के तपाईं मलाई सधैँको निम्ति बिर्सनुहुन्छ? तैपनि म तपाईंको प्रेममा भरोसा गर्छु, र मेरो हृदयले गाउनेछ।'),
    PS(14, 'The fool says in his heart, "There is no God."', 'मूर्खले आफ्नो हृदयमा भन्छ, "परमेश्वर हुनुहुन्न।"'),
    PS(15, 'Who may live on your holy hill? The one who speaks the truth from his heart, and keeps his promise even when it hurts.', 'तपाईंको पवित्र डाँडामा को बस्न सक्छ? हृदयबाट साँचो बोल्ने, र घाटा परे पनि आफ्नो वाचा पालन गर्ने मानिस।')]);
  scene('16:1-11,17:1-15,18:1-50,19:1-14,20:1-9,21:1-13', 'rocks', { light: 'storm>gold', rain: 0, props: 'lightning@-220,in=2,out=3 rock@160,s=1.2', cast: 'singer@0' }, [
    PS(16, 'You show me the path of life. In your presence is fullness of joy.', 'तपाईंले मलाई जीवनको बाटो देखाउनुहुन्छ। तपाईंको उपस्थितिमा भरिपूर्ण आनन्द छ।'),
    PS(17, 'Keep me as the apple of your eye. Hide me in the shadow of your wings.', 'मलाई आफ्नो आँखाको नानीझैँ जोगाउनुहोस्। आफ्ना पखेटाको छायामा मलाई लुकाउनुहोस्।'),
    PS(18, 'The LORD is my rock. He bent the heavens and came down, he rode upon the wind, and he drew me out of deep waters.', 'परमप्रभु मेरो चट्टान हुनुहुन्छ। उहाँ आकाश झुकाएर तल आउनुभयो, बतासमाथि सवार हुनुभयो, र मलाई गहिरो पानीबाट निकाल्नुभयो।'),
    PS(19, 'The heavens tell the glory of God. There is no speech and no voice, yet their words go out to the end of the world.', 'आकाशले परमेश्वरको महिमा वर्णन गर्छ। न बोली छ, न आवाज, तैपनि तिनका वचन संसारको छेउसम्म पुग्छन्।'),
    PS(20, 'Some trust in chariots, and some in horses, but we trust in the name of the LORD our God.', 'कसैले रथमा, कसैले घोडामा भर पर्छन्, तर हामी परमप्रभु हाम्रा परमेश्वरको नाउँमा भर पर्छौँ।'),
    PS(21, 'The king is glad in your strength. You gave him what his heart longed for.', 'राजा तपाईंको बलमा आनन्दित हुन्छन्। उनको हृदयले चाहेको कुरा तपाईंले दिनुभयो।')]);
  scene('22:1-31', 'skull', { light: 'dark>dusk', cast: 'singer@0,kneel' }, [
    PS(22, 'My God, my God, why have you left me? I cry by day, and you do not answer. All who see me mock me. They share out my clothes among them.', 'हे मेरा परमेश्वर, मेरा परमेश्वर, तपाईंले मलाई किन त्याग्नुभयो? म दिउँसो पुकार्छु, र तपाईं जवाफ दिनुहुन्न। मलाई देख्ने सबैले मेरो हाँसो उडाउँछन्। तिनीहरूले मेरा लुगा आपसमा बाँड्छन्।'),
    PS(22, 'Yet he did not hide his face from me. When I cried to him, he heard.', 'तैपनि उहाँले मबाट आफ्नो मुहार लुकाउनुभएन। मैले पुकार्दा उहाँले सुन्नुभयो।')]);
  scene('23:1-6', 'pasture', { light: 'dawn>gold', props: 'sheep@180,n=8 table@80,in=2.95,s=.8', cast: 'singer@-40' }, [
    PS(23, 'The LORD is my shepherd. I shall lack nothing. He makes me lie down in green pastures, and leads me beside still waters.', 'परमप्रभु मेरो गोठालो हुनुहुन्छ। मलाई कुनै कुराको कमी हुनेछैन। उहाँले मलाई हरिया खर्कमा सुताउनुहुन्छ, र शान्त पानीको छेउमा डोर्याउनुहुन्छ।'),
    PS(23, 'He restores my soul.', 'उहाँले मेरो प्राणलाई पुनर्जीवन दिनुहुन्छ।'),
    PS(23, 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.', 'मृत्युको छायाको बेँसी भएर हिँडे पनि म कुनै खराबीसँग डराउनेछैनँ, किनकि तपाईं मसँग हुनुहुन्छ।'),
    PS(23, 'You set a table for me in front of my enemies. My cup runs over. Goodness and love will follow me all my life, and I will live in the house of the LORD for ever.', 'मेरा शत्रुहरूको सामु तपाईंले मेरो निम्ति टेबल तयार पार्नुहुन्छ। मेरो कचौरा भरिएर पोखिन्छ। भलाइ र प्रेम जीवनभर मेरो पछि लाग्नेछन्, र म सधैँभरि परमप्रभुको भवनमा बस्नेछु।'), .8]);
});

part('Out of the pit', 'खाल्डोबाट', () => {
  scene('24:1-10,25:1-22,26:1-12,27:1-14,28:1-9,29:1-11', 'jerusalem', { light: 'dawn>storm', rain: 0, props: 'covenant@90,s=.8,in=0,out=1 lightning@250,in=5', cast: 'singer@-40 priest@30,out=1,y=692 priest@160,out=1,y=692' }, [
    PS(24, 'Lift up your heads, you gates, and let the King of glory come in! Who is this King? The LORD, strong and mighty.', 'ए ढोकाहरू हो, आफ्ना शिर उठाओ, र महिमाका राजालाई भित्र आउन देओ! यी राजा को हुन्? बलवान् र शक्तिशाली परमप्रभु।'),
    PS(25, 'Show me your ways, LORD. Do not remember the sins of my youth.', 'हे परमप्रभु, तपाईंका मार्गहरू मलाई देखाउनुहोस्। मेरो जवानीका पाप नसम्झनुहोस्।'),
    PS(26, 'Test me, LORD, and try my heart. I love the house where you live.', 'हे परमप्रभु, मलाई जाँच्नुहोस्, र मेरो हृदय परख्नुहोस्। तपाईं बस्नुहुने भवनलाई म प्रेम गर्छु।'),
    PS(27, 'The LORD is my light. Whom shall I fear? Though my father and mother leave me, the LORD will take me in.', 'परमप्रभु मेरो ज्योति हुनुहुन्छ। म कोसँग डराऊँ? मेरा बुबा र आमाले मलाई छोडे पनि परमप्रभुले मलाई ग्रहण गर्नुहुनेछ।'),
    PS(28, 'Do not be silent to me. Save your people, and carry them for ever.', 'मप्रति चुप नरहनुहोस्। आफ्ना मानिसलाई बचाउनुहोस्, र तिनीहरूलाई सधैँ बोक्नुहोस्।'),
    PS(29, 'The voice of the LORD is over the waters. It breaks the cedars, and shakes the desert.', 'परमप्रभुको आवाज पानीमाथि छ। त्यसले देवदारु भाँच्छ, र उजाड-स्थान हल्लाउँछ।')]);
  scene('30:1-12,31:1-24,32:1-11,33:1-22,34:1-22', 'hills', { light: 'night>day', cast: 'singer@0,up' }, [
    PS(30, 'Weeping may stay for the night, but joy comes in the morning. You turned my mourning into dancing.', 'रुवाइ रातभरि रहन सक्छ, तर बिहान आनन्द आउँछ। तपाईंले मेरो शोकलाई नाचमा बदल्नुभयो।'),
    PS(31, 'Into your hand I put my spirit. My times are in your hands.', 'तपाईंको हातमा म आफ्नो आत्मा सुम्पन्छु। मेरो समय तपाईंकै हातमा छ।'),
    PS(32, 'While I kept silent my bones wasted away. I told you my sin, and you forgave me.', 'म चुप रहुन्जेल मेरा हड्डी गल्दै गए। मैले तपाईंलाई आफ्नो पाप बताएँ, र तपाईंले मलाई क्षमा गर्नुभयो।'),
    PS(33, 'Sing to him a new song! By his word the heavens were made.', 'उहाँको निम्ति नयाँ गीत गाओ! उहाँको वचनले आकाश बनिएको हो।'),
    PS(34, 'Taste, and see that the LORD is good. He is close to those whose hearts are broken.', 'चाख, र परमप्रभु भला हुनुहुन्छ भनी हेर। हृदय टुटेकाहरूको नजिक उहाँ हुनुहुन्छ।')]);
  scene('35:1-28,36:1-12,37:1-40,38:1-22,39:1-13,40:1-17,41:1-13', 'rocks', { light: 'day>gold', props: 'well@150,s=1 deer@250', cast: 'oldsinger@0' }, [
    PS(35, 'They paid me back evil for good. Fight those who fight me, LORD.', 'तिनीहरूले मलाई भलाइको सट्टा खराबी गरे। हे परमप्रभु, मसँग लड्नेहरूसँग लड्नुहोस्।', 'oldsinger'),
    PS(36, 'Your love, LORD, reaches to the heavens. With you is the fountain of life. In your light we see light.', 'हे परमप्रभु, तपाईंको प्रेम आकाशसम्म पुग्छ। जीवनको मूल तपाईंसँग छ। तपाईंको ज्योतिमा हामी ज्योति देख्छौँ।', 'oldsinger'),
    PS(37, 'I have been young, and now I am old, and I have never seen a good man left alone, or his children begging bread.', 'म जवान थिएँ, र अहिले वृद्ध भएको छु, र असल मानिस त्यागिएको, वा उसका छोराछोरीले रोटी मागेको मैले कहिल्यै देखेको छैनँ।', 'oldsinger'),
    PS(38, 'My guilt is too heavy for me. My friends stand far off. Do not leave me, LORD.', 'मेरो दोष मेरो निम्ति ज्यादै गह्रौँ छ। मेरा मित्रहरू टाढा उभिन्छन्। हे परमप्रभु, मलाई नछोड्नुहोस्।', 'oldsinger'),
    PS(39, 'You have made my days as short as the width of a hand. Every life is a breath.', 'तपाईंले मेरा दिन बित्ताजत्तिकै छोटा बनाउनुभएको छ। हरेक जीवन एउटा सास हो।', 'oldsinger'),
    PS(40, 'I waited for the LORD, and he lifted me out of the mud, and set my feet on a rock, and put a new song in my mouth.', 'मैले परमप्रभुलाई पर्खेँ, र उहाँले मलाई हिलोबाट निकाल्नुभयो, मेरा खुट्टा चट्टानमाथि राखिदिनुभयो, र मेरो मुखमा नयाँ गीत हालिदिनुभयो।', 'oldsinger'),
    PS(41, 'Even my close friend, who ate my bread, has turned against me. But happy is the one who cares for the weak.', 'मेरो रोटी खाने मेरो प्यारो मित्र पनि मेरो विरुद्धमा उठ्यो। तर कमजोरको वास्ता गर्ने मानिस धन्य हो।', 'oldsinger')]);
  scene('42:1-11,43:1-5,44:1-26,45:1-17,46:1-11', 'river', { light: 'gold>storm', props: 'deer@180,n=2 reeds@-280', cast: 'levite@-20' }, [
    PS('42, 43', 'As the deer longs for streams of water, so my soul longs for you, God. Why are you cast down, my soul? Hope in God.', 'हरिणले खोलाको पानीको तिर्खा गरेझैँ, हे परमेश्वर, मेरो प्राणले तपाईंको तिर्खा गर्छ। हे मेरो प्राण, तँ किन निराश छस्? परमेश्वरमा आशा राख्।', 'levite'),
    PS(44, 'Our fathers told us what you did in their days. Wake up! Why do you sleep?', 'हाम्रा पुर्खाहरूले तिनीहरूका दिनमा तपाईंले गर्नुभएका काम हामीलाई सुनाए। जाग्नुहोस्! तपाईं किन सुत्नुहुन्छ?', 'levite'),
    PS(45, 'A wedding song: My heart overflows. You are the most handsome of men, O king, and at your side stands the queen in gold.', 'विवाहको गीत: मेरो हृदय भरिएर पोखिन्छ। हे राजा, तपाईं मानिसहरूमा सबैभन्दा सुन्दर हुनुहुन्छ, र तपाईंको छेउमा सुनले सजिएकी रानी उभिएकी छिन्।', 'levite'),
    PS(46, 'God is our shelter and strength. We will not fear, though the mountains fall into the heart of the sea.', 'परमेश्वर हाम्रो शरणस्थान र बल हुनुहुन्छ। पर्वतहरू समुद्रको बीचमा ढले पनि हामी डराउनेछैनौँ।', 'levite'),
    ['lord', 'Be still, and know that I am God.', 'शान्त होओ, र म नै परमेश्वर हुँ भनी जान।', 'Psalm 46', 'भजन ४६'], .6]);
});

part('Create in me a clean heart', 'ममा शुद्ध हृदय सृज्नुहोस्', () => {
  scene('47:1-9,48:1-14,49:1-20,50:1-23', 'jerusalem', { light: 'day>gold', props: 'trumpet@-170,y=560,s=1.1', cast: 'levite@-40,up folk@90,up folkw@150,up girl@200,up' }, [
    PS(47, 'Clap your hands, all you peoples! God is king of all the earth.', 'हे सबै जातिहरू हो, ताली बजाओ! परमेश्वर सारा पृथ्वीका राजा हुनुहुन्छ।', 'levite'),
    PS(48, 'Beautiful on its height is Mount Zion, the joy of the whole earth. Walk round it, and count its towers.', 'उच्च ठाउँमा सुन्दर सियोन पर्वत, सारा पृथ्वीको आनन्द। त्यसको वरिपरि हिँड, र त्यसका धरहरा गन।', 'levite'),
    PS(49, 'Do not be afraid when someone grows rich. He will take nothing with him when he dies.', 'कोही धनी हुँदा नडराओ। ऊ मर्दा उसले केही पनि लैजानेछैन।', 'levite'),
    ['lord', 'Every animal of the forest is mine, and the cattle on a thousand hills. I do not need your bulls. Give me thanks, and call on me in the day of trouble.', 'वनका हरेक पशु र हजारौँ पहाडका गाईबस्तु मेरै हुन्। मलाई तिमीहरूका साँढे चाहिँदैन। मलाई धन्यवाद देओ, र सङ्कटको दिनमा मलाई पुकार।', 'Psalm 50', 'भजन ५०']]);
  scene('51:1-19', 'hall', { light: 'dark>dawn', cast: 'david@0,kneel,pray' }, [
    ['David wrote this one after Nathan came to him, because of Bathsheba.', 'बतशेबाको कारण नातान उनीकहाँ आएपछि दाऊदले यो लेखे।'],
    PS(51, 'Have mercy on me, God. My sin is always before me. Wash me, and I will be whiter than snow.', 'हे परमेश्वर, ममाथि दया गर्नुहोस्। मेरो पाप सधैँ मेरो सामु छ। मलाई धुनुहोस्, र म हिउँभन्दा सेतो हुनेछु।', 'david'),
    PS(51, 'Create in me a clean heart, O God. A broken heart you will not turn away.', 'हे परमेश्वर, ममा शुद्ध हृदय सृज्नुहोस्। टुटेको हृदयलाई तपाईं तुच्छ ठान्नुहुन्न।', 'david')]);
  scene('52:1-9,53:1-6,54:1-7,55:1-23,56:1-13,57:1-11', 'cave', { light: 'dusk>dawn', props: 'fire@160,s=.6 harp@-90,s=.8', cast: 'singer@0' }, [
    ['Many of them were sung on the run, hiding from Saul, in the desert and in caves.', 'धेरै गीत शाऊलबाट लुक्दै, भाग्दै, उजाड-स्थान र गुफाहरूमा गाइए।'],
    PS('52 to 54', 'Why do you boast of evil, mighty man? I am like a green olive tree in the house of God. God is my helper.', 'हे शक्तिशाली मानिस, खराबीमा किन घमण्ड गर्छस्? म त परमेश्वरको भवनमा हरियो जैतूनको रूखझैँ छु। परमेश्वर मेरो सहायक हुनुहुन्छ।'),
    PS(55, 'If only I had wings like a dove! I would fly away and be at rest. Cast your burden on the LORD, and he will hold you up.', 'मेरा ढुकुरका जस्ता पखेटा भए हुन्थ्यो! म उडेर जान्थेँ, र विश्राम पाउँथेँ। आफ्नो बोझ परमप्रभुमा राख, र उहाँले तिमीलाई सम्हाल्नुहुनेछ।'),
    PS(56, 'When I am afraid I will trust in you. You have kept my tears in your bottle.', 'म डराउँदा तपाईंमा भरोसा गर्नेछु। तपाईंले मेरा आँसु आफ्नो बोतलमा राख्नुभएको छ।'),
    PS(57, 'In the shadow of your wings I will hide until the storm is past. Wake up, harp! I will wake the dawn.', 'आँधी नबितुन्जेल म तपाईंका पखेटाको छायामा लुक्नेछु। हे वीणा, जाग! म बिहानीलाई जगाउनेछु।')]);
  scene('58:1-11,59:1-17,60:1-12,61:1-8,62:1-12,63:1-11,64:1-10', 'wild', { light: 'noon>night', back: (k, t) => starry(t, 110, seg(k, 3.6, 4.6)), cast: 'singer@0' }, [
    PS('58, 59', 'Judges, do you judge fairly? Save me from those who howl like dogs around the city at night.', 'हे न्यायकर्ताहरू, के तिमीहरू ठिक न्याय गर्छौ? राति सहरको वरिपरि कुकुरझैँ कराउनेहरूबाट मलाई बचाउनुहोस्।'),
    PS(60, 'You have shaken the land. Give us help, for human help is worthless.', 'तपाईंले देशलाई हल्लाउनुभयो। हामीलाई सहायता दिनुहोस्, किनकि मानिसको सहायता बेकम्मा छ।'),
    PS(61, 'From the end of the earth I call to you, when my heart is faint. Lead me to the rock that is higher than I.', 'मेरो हृदय शिथिल हुँदा म पृथ्वीको छेउबाट तपाईंलाई पुकार्छु। मभन्दा उच्च चट्टानमा मलाई लैजानुहोस्।'),
    PS(62, 'For God alone my soul waits in silence.', 'मेरो प्राण परमेश्वरलाई मात्र चुपचाप पर्खन्छ।'),
    PS(63, 'My soul thirsts for you, in a dry and weary land where there is no water. I think of you on my bed, in the watches of the night.', 'पानी नभएको सुक्खा र थकित भूमिमा मेरो प्राण तपाईंको निम्ति तिर्खाउँछ। ओछ्यानमा, रातका पहरहरूमा, म तपाईंलाई सम्झन्छु।'),
    PS(64, 'Hide me from those who sharpen their tongues like swords.', 'तरवारझैँ जिब्रो तिखार्नेहरूबाट मलाई लुकाउनुहोस्।')]);
  scene('65:1-13,66:1-20,67:1-7,68:1-35', 'farm', { light: 'dawn>gold', props: 'sheep@280,n=6 sheaf@-220,n=2', cast: 'folkw@60,up singer@-20,up boy@120,up' }, [
    PS(65, 'You water the furrows, you soften them with showers. The hills are dressed in joy, and the valleys are covered with grain.', 'तपाईंले खेतका सियाहरू सिँच्नुहुन्छ, झरीले नरम पार्नुहुन्छ। पहाडहरू आनन्दले सजिन्छन्, र बेँसीहरू अन्नले ढाकिन्छन्।'),
    PS(66, 'Come, and hear what he has done for me. We went through fire and through water, and you brought us out to a wide place.', 'आओ, र उहाँले मेरो निम्ति गर्नुभएको कुरा सुन। हामी आगो र पानी भएर गयौँ, र तपाईंले हामीलाई फराकिलो ठाउँमा निकाल्नुभयो।'),
    PS(67, 'Let all the peoples praise you, God. Let all the peoples praise you!', 'हे परमेश्वर, सबै जातिले तपाईंको प्रशंसा गरून्। सबै जातिले तपाईंको प्रशंसा गरून्!'),
    PS(68, 'A father of orphans, a defender of widows is God. He gives the lonely a home.', 'परमेश्वर अनाथहरूका बुबा, र विधवाहरूका रक्षक हुनुहुन्छ। उहाँले एक्लाहरूलाई घर दिनुहुन्छ।')]);
  scene('69:1-36,70:1-5,71:1-24,72:1-20', 'sea', { light: 'storm>gold', cast: 'oldsinger@0,y=690', props: 'sun@180,y=260,s=.8,in=2.9' }, [
    PS(69, 'Save me, God, for the waters have come up to my neck. I sink in deep mud. They gave me vinegar for my thirst.', 'हे परमेश्वर, मलाई बचाउनुहोस्, किनकि पानी मेरो घाँटीसम्म आइसक्यो। म गहिरो हिलोमा डुब्दै छु। तिनीहरूले मेरो तिर्खामा सिर्का दिए।', 'oldsinger'),
    PS(70, 'Hurry, God, to help me!', 'हे परमेश्वर, मलाई सहायता गर्न छिटो आउनुहोस्!', 'oldsinger'),
    PS(71, 'Do not throw me away when I am old and my strength is gone, until I have told your power to the next generation.', 'म वृद्ध हुँदा र मेरो बल सकिँदा मलाई नफाल्नुहोस्, अर्को पुस्तालाई तपाईंको शक्ति नसुनाउन्जेल।', 'oldsinger'),
    PS(72, 'May the king be like rain on mown grass. He will save the poor who cry out. Let the whole earth be filled with his glory. Amen, and amen.', 'राजा काटेको घाँसमाथि परेको झरीझैँ होऊन्। उनले पुकार गर्ने गरिबलाई बचाउनेछन्। सारा पृथ्वी उहाँको महिमाले भरियोस्। आमेन, आमेन।', 'oldsinger'), .6]);
});

part('By the ruins of the temple', 'मन्दिरको भग्नावशेष छेउमा', () => {
  scene('73:1-28,74:1-23,75:1-10,76:1-12', 'temple', { light: 'dusk>dark', props: 'harp@-100,s=.9', cast: 'asaph@-40 merchant@170,out=1.9' }, [
    PS(73, 'I almost slipped, for I envied the proud when I saw how well they live.', 'म झन्डै चिप्लिएँ, किनकि घमण्डीहरू कति राम्रो गरी बाँचेका छन् भन्ने देख्दा मलाई डाहा लाग्यो।', 'asaph'),
    PS(73, 'Then I went into the house of God. Whom have I in heaven but you? And there is nothing on earth that I want beside you.', 'त्यसपछि म परमेश्वरको भवनमा गएँ। स्वर्गमा तपाईंबाहेक मेरो को छ? अनि पृथ्वीमा मलाई तपाईंबाहेक केही चाहिँदैन।', 'asaph'),
    PS(74, 'They burned your house to the ground. How long, God, will the enemy mock?', 'तिनीहरूले तपाईंको भवन जलाएर भुइँमा मिलाए। हे परमेश्वर, शत्रुले कहिलेसम्म गिज्याउनेछ?', 'asaph'),
    PS('75, 76', 'God is the judge. He puts down one, and lifts up another. Broken are the arrows, the shield and the sword.', 'न्यायकर्ता परमेश्वर हुनुहुन्छ। उहाँले एकलाई झार्नुहुन्छ, र अर्कोलाई उठाउनुहुन्छ। काँड, ढाल र तरवार भाँचिएका छन्।', 'asaph')]);
  scene('77:1-20,78:1-72', 'shore', { light: 'night>dawn', props: 'firepillar@240,s=.8,in=1', cast: 'asaph@-20 boy@90,in=.95 girl@135,in=.95' }, [
    PS(77, 'I lie awake, and I cannot speak. Has God forgotten to be kind? Your path was through the sea, and your footprints were not seen.', 'म जागै बस्छु, र बोल्न सक्दिनँ। के परमेश्वरले दया गर्न बिर्सनुभयो? तपाईंको बाटो समुद्र भएर गयो, र तपाईंका पाइला देखिएनन्।', 'asaph'),
    PS(78, 'We will tell it to our children: how he split the sea and the rock, and rained down bread, and they forgot him again and again, and he remembered that they were only flesh.', 'हामी यो आफ्ना सन्तानलाई सुनाउनेछौँ: उहाँले कसरी समुद्र र चट्टान चिर्नुभयो, र रोटी बर्साउनुभयो, र तिनीहरूले उहाँलाई पटक-पटक बिर्से, र तिनीहरू मानिस मात्र हुन् भनी उहाँले सम्झनुभयो।', 'asaph'),
    PS(78, 'He chose David his servant, and took him from the sheep.', 'उहाँले आफ्नो दास दाऊदलाई चुन्नुभयो, र भेडाहरूबाट ल्याउनुभयो।', 'asaph')]);
  scene('79:1-13,80:1-19,81:1-16,82:1-8,83:1-18', 'ruins', { light: 'dusk>dawn', props: 'vine@200,s=1,in=1 smoke@-250,s=1', cast: 'asaph@0,sad' }, [
    PS(79, 'They have made Jerusalem a heap of ruins. Why should the nations say, "Where is their God?"', 'तिनीहरूले यरूशलेमलाई भग्नावशेषको थुप्रो बनाए। जातिहरूले "तिनीहरूका परमेश्वर कहाँ छन्?" किन भनून्?', 'asaph'),
    PS(80, 'You brought a vine out of Egypt, and planted it. Now its walls are broken, and it is burned. Turn back to us, God, and let your face shine.', 'तपाईंले मिश्रबाट एउटा दाखको बोट ल्याएर रोप्नुभयो। अब त्यसका पर्खाल भत्केका छन्, र त्यो जलेको छ। हे परमेश्वर, हामीतिर फर्कनुहोस्, र आफ्नो मुहार चम्काउनुहोस्।', 'asaph'),
    ['lord', 'If only my people would listen! Open your mouth wide, and I will fill it.', 'मेरा मानिसले सुने हुन्थ्यो! आफ्नो मुख ठूलो गरी खोल, र म त्यो भर्नेछु।', 'Psalm 81', 'भजन ८१'],
    PS(82, 'God stands among the judges. "Defend the weak and the orphan. Rescue the poor."', 'परमेश्वर न्यायकर्ताहरूका बीचमा उभिनुहुन्छ। "कमजोर र अनाथको रक्षा गर। गरिबलाई छुटाओ।"', 'asaph'),
    PS(83, 'God, do not keep silent, for your enemies make plans against us.', 'हे परमेश्वर, चुप नरहनुहोस्, किनकि तपाईंका शत्रुहरू हाम्रो विरुद्धमा योजना बनाउँछन्।', 'asaph')]);
  scene('84:1-12,85:1-13,86:1-17,87:1-7,88:1-18,89:1-52', 'temple', { light: 'gold>night', props: 'dove@70,h=150,fly=1 dove@120,h=120,fly=1', cast: 'levite@-30 she@90,in=2.9', back: (k, t) => starry(t, 90, seg(k, 4, 5)) }, [
    PS(84, 'Even the sparrow has found a home, and the swallow a nest, near your altars. One day in your courts is better than a thousand elsewhere.', 'भँगेराले पनि घर, र गौँथलीले गुँड तपाईंका वेदीहरूको नजिक भेट्टाएको छ। तपाईंका चोकमा एक दिन अन्त हजार दिनभन्दा असल छ।', 'levite'),
    PS(85, 'Love and faithfulness meet. Justice and peace kiss each other.', 'प्रेम र विश्वास भेटिन्छन्। न्याय र शान्तिले एकअर्कालाई चुम्बन गर्छन्।', 'levite'),
    PS(86, 'Teach me your way, LORD. Give me a heart that is not divided.', 'हे परमप्रभु, मलाई आफ्नो मार्ग सिकाउनुहोस्। मलाई नबाँडिएको हृदय दिनुहोस्।', 'levite'),
    PS(87, 'Of Zion it will be said, "This one, and that one, was born there."', 'सियोनको विषयमा भनिनेछ, "यो र त्यो मानिस त्यहीँ जन्मे।"', 'she'),
    PS(88, 'I cry to you day and night. You have taken my friends from me, and darkness is my only companion.', 'म दिनरात तपाईंलाई पुकार्छु। तपाईंले मेरा मित्रहरूलाई मबाट टाढा लैजानुभयो, र अन्धकार मात्र मेरो साथी छ।', 'she'),
    PS(89, 'I will sing of your love for ever. But where is it now, Lord, the love that you swore to David?', 'म सधैँभरि तपाईंको प्रेमको गीत गाउनेछु। तर हे प्रभु, दाऊदसँग शपथ खानुभएको त्यो प्रेम अहिले कहाँ छ?', 'levite'), .6]);
});

part('A thousand years like one day', 'हजार वर्ष एक दिनजस्तै', () => {
  scene('90:1-17,91:1-16,92:1-15', 'mountain', { light: 'night>dawn', props: 'eagle@120,h=300,in=1', cast: 'moses@0', back: (k, t) => starry(t, 110, 1 - seg(k, .6, 1.4)) }, [
    PS(90, 'Lord, you have been our home in every generation. A thousand years are to you like yesterday. Teach us to count our days, so that our hearts grow wise.', 'हे प्रभु, हरेक पुस्तामा तपाईं हाम्रो वासस्थान हुनुभएको छ। हजार वर्ष तपाईंको निम्ति हिजोजस्तै हो। हाम्रो हृदय बुद्धिमान् होस् भनी हाम्रा दिन गन्न सिकाउनुहोस्।', 'moses'),
    PS(91, 'You will not fear the terror of the night, for he will give his angels charge over you, to carry you in their hands.', 'तिमी रातको त्राससँग डराउनेछैनौ, किनकि उहाँले आफ्ना दूतहरूलाई तिम्रो विषयमा आज्ञा दिनुहुनेछ, र तिनीहरूले तिमीलाई हातमा बोक्नेछन्।', 'moses'),
    PS(92, 'It is good to give thanks in the morning, and to tell of your love at night. The good grow like a palm tree, and still bear fruit when they are old.', 'बिहान धन्यवाद दिनु, र राति तपाईंको प्रेम वर्णन गर्नु असल हो। धर्मी खजूरको रूखझैँ बढ्छ, र वृद्ध हुँदा पनि फल दिन्छ।', 'moses')]);
  scene('93:1-5,94:1-23,95:1-11,96:1-13,97:1-12,98:1-9,99:1-9,100:1-5', 'field', { light: 'dawn>day', props: 'sheep@280,n=7 tree@-270,s=1.2 flowers@100', cast: 'singer@0,up folkw@80,up boy@135,up girl@-80,up' }, [
    PS(93, 'The LORD is king, mightier than the thunder of great waters.', 'परमप्रभु राजा हुनुहुन्छ, धेरै पानीको गर्जनभन्दा शक्तिशाली।'),
    PS(94, 'He who made the ear, does he not hear? He who made the eye, does he not see?', 'कान बनाउनुहुनेले के सुन्नुहुन्न? आँखा बनाउनुहुनेले के देख्नुहुन्न?'),
    PS(95, 'Come, let us kneel before the LORD our maker. Today, if you hear his voice, do not harden your hearts.', 'आओ, हामी आफ्ना सृष्टिकर्ता परमप्रभुको सामु घुँडा टेकौँ। आज उहाँको आवाज सुन्यौ भने आफ्नो हृदय कठोर नबनाओ।'),
    PS('96, 97', 'Sing to the LORD, all the earth! Let the sea roar, let the field be glad, let all the trees sing for joy! Light is sown for the good.', 'हे सारा पृथ्वी, परमप्रभुको निम्ति गाओ! समुद्र गर्जोस्, खेत रमाओस्, सबै रूख आनन्दले गाऊन्! धर्मीको निम्ति ज्योति छरिएको छ।'),
    PS(98, 'Let the rivers clap their hands, and the hills sing together!', 'नदीहरूले ताली बजाऊन्, र पहाडहरूले सँगै गाऊन्!'),
    PS(99, 'He answered Moses, and Aaron, and Samuel. He is holy.', 'उहाँले मोशा, हारून र शमूएललाई जवाफ दिनुभयो। उहाँ पवित्र हुनुहुन्छ।'),
    PS(100, 'Shout for joy! It is he who made us, and we are his, his people, and the sheep of his pasture.', 'आनन्दले कराओ! उहाँले नै हामीलाई बनाउनुभयो, र हामी उहाँकै हौँ, उहाँका मानिस, र उहाँको खर्कका भेडा।')]);
  scene('101:1-8,102:1-28,103:1-22', 'hall', { light: 'dusk>gold', cast: 'david@0' }, [
    PS(101, 'I will walk in my own house with an honest heart.', 'म आफ्नो घरमा सोझो हृदयले हिँड्नेछु।', 'david'),
    PS(102, 'I am like a lonely bird on a roof. The heavens will wear out like a coat, but you are the same, and your years never end.', 'म छानामाथिको एक्लो चराझैँ छु। आकाश लुगाझैँ पुरानो हुनेछ, तर तपाईं उही रहनुहुन्छ, र तपाईंका वर्षहरू कहिल्यै सकिँदैनन्।', 'david'),
    PS(103, 'Bless the LORD, my soul. As far as the east is from the west, so far has he taken our sins from us. As a father pities his children, he pities us. He knows that we are dust.', 'हे मेरो प्राण, परमप्रभुको प्रशंसा गर्। पूर्व पश्चिमबाट जति टाढा छ, उहाँले हाम्रा पाप हामीबाट त्यति नै टाढा हटाउनुभएको छ। बुबाले आफ्ना छोराछोरीलाई दया गरेझैँ उहाँले हामीलाई दया गर्नुहुन्छ। हामी धूलो हौँ भनी उहाँलाई थाहा छ।', 'david')]);
  scene('104:1-35', 'wild', { light: 'dawn>night', props: 'donkey@-220,out=1.9 lion@200,in=1.9 deer@120,out=1.9 birds@0,y=300', cast: 'singer@0', back: (k, t) => starry(t, 90, seg(k, 1.8, 2.6)) }, [
    PS(104, 'You stretched out the heavens like a tent. You send springs into the valleys, and the wild donkeys drink. The birds sing among the branches.', 'तपाईंले आकाशलाई पालझैँ तन्काउनुभयो। तपाईंले बेँसीहरूमा मूल बगाउनुहुन्छ, र वनगधाहरूले पिउँछन्। चराहरू हाँगाहरूमा गाउँछन्।'),
    PS(104, 'You make the darkness, and the young lions roar for their food. The sun rises, and they lie down in their dens.', 'तपाईंले अँध्यारो ल्याउनुहुन्छ, र जवान सिंहहरू खानाको निम्ति गर्जन्छन्। सूर्य उदाउँछ, र ती आफ्ना ओडारमा पल्टन्छन्।'),
    PS(104, 'There is the sea, great and wide, and there Leviathan plays. They all look to you, and you open your hand.', 'त्यहाँ ठूलो र फराकिलो समुद्र छ, र त्यहाँ लिव्यातन् खेल्छ। ती सबैले तपाईंलाई हेर्छन्, र तपाईंले आफ्नो हात खोल्नुहुन्छ।')]);
  scene('105:1-45,106:1-48,107:1-43', 'shore', { light: 'day>storm', rain: 1, props: 'boat@160,y=716,s=.9,in=1.9', cast: 'asaph@-60' }, [
    PS(105, 'He remembers his promise for a thousand generations. He called Abraham, he sent Joseph ahead, he brought his people out with singing.', 'उहाँले हजार पुस्तासम्म आफ्नो प्रतिज्ञा सम्झनुहुन्छ। उहाँले अब्राहामलाई बोलाउनुभयो, योसेफलाई अगि पठाउनुभयो, र आफ्ना मानिसलाई गाउँदै बाहिर ल्याउनुभयो।', 'asaph'),
    PS(106, 'We have sinned, as our fathers did. They made a calf, and forgot the God who saved them. And still he heard their cry.', 'हामीले हाम्रा पुर्खाहरूले झैँ पाप गरेका छौँ। तिनीहरूले बाछो बनाए, र आफूलाई बचाउनुहुने परमेश्वरलाई बिर्से। तैपनि उहाँले तिनीहरूको पुकार सुन्नुभयो।', 'asaph'),
    PS(107, 'Some were lost in the desert, some sat in chains, some were sick, and some went down to the sea in ships. They cried to the LORD in their trouble.', 'कोही उजाड-स्थानमा हराए, कोही साङ्लोमा बसे, कोही बिरामी थिए, र कोही जहाजमा समुद्रमा गए। तिनीहरूले सङ्कटमा परमप्रभुलाई पुकारे।', 'asaph'),
    PS(107, 'He made the storm be still, and brought them to the harbour they longed for. Let them thank him for his love!', 'उहाँले आँधीलाई शान्त पार्नुभयो, र तिनीहरूले चाहेको बन्दरगाहमा पुर्याउनुभयो। तिनीहरूले उहाँको प्रेमको निम्ति धन्यवाद दिऊन्!', 'asaph'), .6]);
});

part('The long road up', 'माथि जाने लामो बाटो', () => {
  scene('108:1-13,109:1-31,110:1-7,111:1-10,112:1-10,113:1-9', 'hills', { light: 'dawn>gold', cast: 'singer@-20 oldwoman@110,in=5,holds=baby:.9' }, [
    PS(108, 'My heart is ready, God. I will wake the dawn.', 'हे परमेश्वर, मेरो हृदय तयार छ। म बिहानीलाई जगाउनेछु।'),
    PS(109, 'They curse me, but you will bless. I am poor, and my heart is wounded.', 'तिनीहरूले मलाई सराप्छन्, तर तपाईंले आशिष् दिनुहुनेछ। म गरिब छु, र मेरो हृदय घाइते छ।'),
    PS(110, 'The LORD said to my lord, "Sit at my right hand. You are a priest for ever, like Melchizedek."', 'परमप्रभुले मेरा प्रभुलाई भन्नुभयो, "मेरो दाहिने हातपट्टि बस। तिमी मल्कीसेदेकझैँ सधैँको पुजारी हौ।"'),
    PS(111, 'The fear of the LORD is the beginning of wisdom.', 'परमप्रभुको भय बुद्धिको सुरु हो।'),
    PS(112, 'The good man lends freely. Light rises for him in the dark.', 'असल मानिसले खुला मनले सापट दिन्छ। अँध्यारोमा उसको निम्ति ज्योति उदाउँछ।'),
    PS(113, 'He lifts the poor from the dust, and gives the childless woman a home full of children.', 'उहाँले गरिबलाई धूलोबाट उठाउनुहुन्छ, र सन्तान नहुने स्त्रीलाई छोराछोरीले भरिएको घर दिनुहुन्छ।')]);
  scene('114:1-8,115:1-18,116:1-19,117:1-2,118:1-29', 'temple', { light: 'day>gold', props: 'altar@-230,s=.9,fire=1 idol@220,s=.8,in=.95,out=2', cast: 'levite@-40,up folk@90,up folkw@150,up' }, [
    PS(114, 'When Israel came out of Egypt the sea looked, and fled. The mountains skipped like rams.', 'इस्राएल मिश्रबाट निस्कँदा समुद्रले देख्यो, र भाग्यो। पर्वतहरू भेडाझैँ उफ्रे।', 'levite'),
    PS(115, 'Not to us, LORD, not to us, but to your name give glory. Their idols have mouths, but cannot speak.', 'हामीलाई होइन, हे परमप्रभु, हामीलाई होइन, तर तपाईंकै नाउँलाई महिमा होस्। तिनीहरूका मूर्तिका मुख छन्, तर बोल्न सक्दैनन्।', 'levite'),
    PS('116, 117', 'The cords of death were round me, and he saved me. How can I repay him? Praise the LORD, all you nations!', 'मृत्युका डोरीले मलाई बेरेका थिए, र उहाँले मलाई बचाउनुभयो। म उहाँलाई के तिरूँ? हे सबै जाति हो, परमप्रभुको प्रशंसा गर!', 'levite'),
    PS(118, 'The stone that the builders threw away has become the cornerstone. This is the day that the LORD has made. Let us be glad in it!', 'डकर्मीहरूले फालेको ढुङ्गा नै कुने-ढुङ्गा भएको छ। यो परमप्रभुले बनाउनुभएको दिन हो। हामी यसमा रमाऔँ!', 'levite')]);
  scene('119:1-176', 'room', { light: 'night>dawn', props: 'lamp@-130,y=560,s=1.2 scroll@30,y=620,s=1.1', cast: 'man3@-40' }, [
    ['The longest song of all has a hundred and seventy-six verses, eight for every letter of the Hebrew alphabet, and nearly all of them love the word of God.', 'सबैभन्दा लामो गीतमा एक सय छयहत्तर पद छन्, हिब्रू वर्णमालाको हरेक अक्षरमा आठ, र झन्डै ती सबैले परमेश्वरको वचनलाई प्रेम गर्छन्।'],
    PS(119, 'How sweet are your words, sweeter than honey! Your word is a lamp to my feet, and a light for my path.', 'तपाईंका वचन कति मिठा छन्, महभन्दा मिठा! तपाईंको वचन मेरा पाउको निम्ति बत्ती, र मेरो बाटोको निम्ति उज्यालो हो।', 'man3'),
    PS(119, 'I have gone astray like a lost sheep. Look for me.', 'म हराएको भेडाझैँ बहकेको छु। मलाई खोज्नुहोस्।', 'man3')]);
  scene('120:1-7,121:1-8,122:1-9,123:1-4,124:1-8,125:1-5,126:1-6,127:1-5', 'road', { light: 'dawn>dusk', props: 'donkey@-170,s=.9', cast: 'man1@-30 woman2@40 boy@95 girl@135 old@-100' }, [
    ['The next fifteen were sung on the road, by families climbing up to Jerusalem for the feasts.', 'अबका पन्ध्र गीत चाडको निम्ति यरूशलेम उक्लने परिवारहरूले बाटोमा गाउँथे।'],
    PS('120, 121', 'I lift up my eyes to the hills. Where will my help come from? He who keeps you will not fall asleep.', 'म आफ्ना आँखा पर्वतहरूतिर उठाउँछु। मेरो सहायता कहाँबाट आउनेछ? तिम्रो रक्षा गर्नुहुने उँघ्नुहुन्न।', 'man1'),
    PS('122, 123', 'I was glad when they said to me, "Let us go to the house of the LORD." Pray for the peace of Jerusalem.', '"परमप्रभुको भवनमा जाऔँ" भनी तिनीहरूले भन्दा म खुसी भएँ। यरूशलेमको शान्तिको निम्ति प्रार्थना गर।', 'woman2'),
    PS('124, 125', 'We have escaped like a bird from the trap. As the mountains are round Jerusalem, so the LORD is round his people.', 'हामी पासोबाट चराझैँ उम्केका छौँ। यरूशलेमको वरिपरि पर्वतहरू भएझैँ परमप्रभु आफ्ना मानिसको वरिपरि हुनुहुन्छ।', 'man1'),
    PS(126, 'When the LORD brought us home, we were like people in a dream. Those who sow in tears will reap with songs of joy.', 'परमप्रभुले हामीलाई घर ल्याउनुहुँदा हामी सपना देख्नेहरूजस्ता थियौँ। आँसु झार्दै बीउ छर्नेहरूले आनन्दको गीत गाउँदै कटनी गर्नेछन्।', 'woman2'),
    PS(127, 'Unless the LORD builds the house, the builders work for nothing.', 'परमप्रभुले घर नबनाउनुभएसम्म बनाउनेहरूको परिश्रम व्यर्थ हुन्छ।', 'old')]);
  scene('128:1-6,129:1-8,130:1-8,131:1-3,132:1-18,133:1-3,134:1-3', 'jerusalem', { light: 'dusk>night', props: 'lamp@-200,y=560 lamp@200,y=560', cast: 'man1@-30 woman2@40,holds=baby:1 boy@95 old@-100 levite@190,in=5', back: (k, t) => starry(t, 80, seg(k, 3, 4)) }, [
    PS('128, 129', 'Your wife will be like a fruitful vine, and your children like olive shoots round your table.', 'तिम्री पत्नी फल्ने दाखको बोटझैँ, र तिम्रा छोराछोरी टेबलको वरिपरि जैतूनका टुसाझैँ हुनेछन्।', 'old'),
    PS(130, 'Out of the depths I cry to you. My soul waits for the Lord, more than watchmen wait for the morning.', 'गहिराइबाट म तपाईंलाई पुकार्छु। पहरेदारले बिहान पर्खेभन्दा बढी मेरो प्राणले प्रभुलाई पर्खन्छ।', 'man1'),
    PS(131, 'I have quieted my soul, like a small child in its mother\'s arms.', 'मैले आफ्नो प्राणलाई आमाको काखको सानो बालकझैँ शान्त पारेको छु।', 'woman2'),
    PS(132, 'David swore he would not sleep until he had found a place for the LORD.', 'परमप्रभुको निम्ति ठाउँ नभेट्टाउन्जेल निदाउनेछैनँ भनी दाऊदले शपथ खाए।', 'old'),
    PS(133, 'How good it is when brothers live together in peace! It is like the dew of Hermon.', 'दाजुभाइ मिलेर बस्नु कति असल छ! त्यो हेर्मोनको शीतजस्तै हो।', 'man1'),
    PS(134, 'Bless the LORD, you who stand in his house by night.', 'राति परमप्रभुको भवनमा उभिने तिमीहरू, उहाँको प्रशंसा गर।', 'levite'), .6]);
});

part('Let everything that breathes', 'सास भएको हरेकले', () => {
  scene('135:1-21,136:1-26', 'temple', { light: 'dawn>day', props: 'harp@-120,s=.9 crowd@340,kind=folk,n=14', cast: 'levite@-60,up levite@60,id=l2,up' }, [
    PS('135, 136', 'Give thanks to the God of gods, for his love goes on for ever. He made the great lights, for his love goes on for ever. He split the Red Sea, for his love goes on for ever.', 'देवहरूका परमेश्वरलाई धन्यवाद देओ, किनकि उहाँको प्रेम सधैँभरि रहन्छ। उहाँले ठूला ज्योतिहरू बनाउनुभयो, किनकि उहाँको प्रेम सधैँभरि रहन्छ। उहाँले लाल समुद्र चिर्नुभयो, किनकि उहाँको प्रेम सधैँभरि रहन्छ।', 'levite')]);
  scene('137:1-9', 'babylon', { light: 'dusk>night', props: 'harp@120,s=.9 reeds@-260', cast: 'levite@-20,sad,sit woman3@60,sad,sit babylonian@220' }, [
    PS(137, 'By the rivers of Babylon we sat down and wept, when we remembered Zion. We hung our harps on the trees.', 'सियोनलाई सम्झँदा हामी बेबिलोनका नदीहरूको छेउमा बसेर रोयौँ। हामीले आफ्ना वीणा रूखहरूमा झुन्ड्यायौँ।', 'levite'),
    PS(137, 'How can we sing the LORD\'s song in a foreign land?', 'परदेशमा हामी परमप्रभुको गीत कसरी गाऔँ?', 'levite'),
    ['It ends in a cry for revenge so bitter that it is hard to read.', 'यो बदलाको यति तीतो पुकारमा सकिन्छ कि पढ्नै कठिन छ।']]);
  scene('138:1-8,139:1-24', 'deep', { light: 'night>dawn', back: (k, t) => starry(t, 180, 1 - seg(k, 2.4, 3)), props: 'dove@60,h=200,fly=1,in=1.9', cast: 'singer@0' }, [
    PS(138, 'The LORD will finish what he has begun in me.', 'ममा सुरु गर्नुभएको कुरा परमप्रभुले पूरा गर्नुहुनेछ।'),
    PS(139, 'LORD, you have searched me, and you know me. You know when I sit and when I rise. Before a word is on my tongue you know it.', 'हे परमप्रभु, तपाईंले मलाई जाँच्नुभएको छ, र चिन्नुहुन्छ। म कहिले बस्छु र उठ्छु तपाईंलाई थाहा छ। मेरो जिब्रोमा शब्द आउनुअगि नै तपाईं जान्नुहुन्छ।'),
    PS(139, 'If I take the wings of the morning and live at the far end of the sea, even there your hand will lead me. The night shines like the day to you.', 'म बिहानका पखेटा लिएर समुद्रको टाढाको छेउमा बसेँ भने, त्यहाँ पनि तपाईंको हातले मलाई डोर्याउनेछ। रात तपाईंको निम्ति दिनझैँ चम्कन्छ।'),
    PS(139, 'You knit me together in my mother\'s womb. I am wonderfully made.', 'तपाईंले मलाई आमाको गर्भमा बुन्नुभयो। म अचम्म किसिमले बनाइएको छु।')]);
  scene('140:1-13,141:1-10,142:1-7,143:1-12,144:1-15,145:1-21', 'rocks', { light: 'dusk>dawn', cast: 'singer@0' }, [
    PS('140, 141', 'Keep me from violent men. Set a guard, LORD, over my mouth. Let my prayer rise like incense.', 'हिंस्रक मानिसहरूबाट मलाई जोगाउनुहोस्। हे परमप्रभु, मेरो मुखमा पहरा राख्नुहोस्। मेरो प्रार्थना धूपझैँ माथि उठोस्।'),
    PS('142, 143', 'No one cares for my soul. My spirit grows faint. Let me hear of your love in the morning.', 'मेरो प्राणको वास्ता कसैले गर्दैन। मेरो आत्मा शिथिल हुन्छ। बिहान मलाई आफ्नो प्रेमको कुरा सुनाउनुहोस्।'),
    PS(144, 'What is a man? He is like a breath, and his days like a passing shadow.', 'मानिस के हो? ऊ एउटा सासझैँ छ, र उसका दिन बितेर जाने छायाझैँ।'),
    PS(145, 'The LORD is gracious, slow to anger, and full of love. He is near to all who call on him.', 'परमप्रभु अनुग्रही, रिसाउनमा ढिलो, र प्रेमले पूर्ण हुनुहुन्छ। उहाँलाई पुकार्ने सबैको नजिक उहाँ हुनुहुन्छ।')]);
  scene('146:1-10,147:1-20,148:1-14,149:1-9,150:1-6', 'field', { light: 'dawn>gold', props: 'harp@-150,s=1 trumpet@-210,y=560,s=1.2 deer@300 sheep@-320,n=5 birds@0,y=280 tree@250,s=1.2', cast: 'singer@-60,up she@20,up boy@75,up girl@115,up old@165,up folk@-280,up' }, [
    PS(146, 'He gives sight to the blind, and lifts up those who are bowed down.', 'उहाँले अन्धालाई दृष्टि दिनुहुन्छ, र झुकेकाहरूलाई उठाउनुहुन्छ।'),
    PS(147, 'He heals the broken-hearted, and binds up their wounds. He counts the stars, and calls each one by its name.', 'उहाँले टुटेको हृदय भएकाहरूलाई निको पार्नुहुन्छ, र तिनीहरूका घाउमा पट्टी बाँध्नुहुन्छ। उहाँले ताराहरू गन्नुहुन्छ, र हरेकलाई नाउँले बोलाउनुहुन्छ।'),
    PS('148, 149', 'Praise him, sun and moon! Praise him, fire and hail, snow and mist, mountains and hills, kings and children! Praise him with dancing!', 'हे सूर्य र चन्द्रमा, उहाँको प्रशंसा गर! हे आगो र असिना, हिउँ र कुहिरो, पर्वत र पहाड, राजा र बालबालिका, उहाँको प्रशंसा गर! नाच्दै उहाँको प्रशंसा गर!'),
    PS(150, 'Praise him with trumpet and harp, with strings and flute, with clashing cymbals!', 'तुरही र वीणाले, तार र बाँसुरीले, बज्ने झ्यालीले उहाँको प्रशंसा गर!'),
    PS(150, 'Let everything that breathes praise the LORD!', 'सास भएको हरेकले परमप्रभुको प्रशंसा गरोस्!'), 1]);
});
