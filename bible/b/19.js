/* Psalms. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ singer: { like: 'davids', name: ['The singer', 'गायक'], spear: 0 }, asaph: { like: 'levite', name: ['Asaph', 'आसाप'] }, oldsinger: { like: 'davido', name: ['The singer', 'गायक'], hat: 'cloth' }, she: { like: 'woman2', name: ['The singer', 'गायिका'] } });
const PS = (n, en, ne, who) => [who || 'singer', en, ne, 'Psalm ' + n, 'भजन ' + String(n).replace(/\d/g, d => '०१२३४५६७८९'[d])];

part('The shepherd\'s harp', 'गोठालोको वीणा', () => {
  scene('1:1-6,2:1-12', 'river', { light: 'dawn>gold', props: 'tree@160,s=1.3 harp@-110,s=.9 throne@260,in=3.95,s=.9', cast: 'singer@-60' }, [
    ['These are the songs of Israel, a hundred and fifty of them. Many carry the name of David.', 'यी इस्राएलका गीत हुन्, एक सय पचास। धेरैमा दाऊदको नाउँ छ।'],
    PS(1, 'Happy is the one who delights in the law of the LORD. He is like a tree planted by streams of water, that gives its fruit in season, and whose leaf does not wither.', 'परमप्रभुको व्यवस्थामा आनन्द मान्ने मानिस धन्य हो। ऊ खोलाको किनारमा रोपेको रूखजस्तै हुन्छ, जसले आफ्नो ऋतुमा फल दिन्छ, र जसको पात ओइलाउँदैन।'),
    PS(1, 'The wicked are not so. They are like the chaff that the wind drives away.', 'दुष्टहरू त्यस्ता हुँदैनन्। तिनीहरू बतासले उडाउने भुसजस्ता हुन्।'),
    PS(1, 'The LORD knows the way of the good. But the way of the wicked comes to nothing.', 'परमप्रभुले असलहरूको बाटो चिन्नुहुन्छ। तर दुष्टहरूको बाटो नष्ट हुन्छ।'),
    PS(2, 'Why do the nations rage? He who sits in the heavens laughs. He said to his king, "You are my son."', 'जातिहरू किन उर्लन्छन्? स्वर्गमा बस्नुहुने हाँस्नुहुन्छ। उहाँले आफ्ना राजालाई भन्नुभयो, "तिमी मेरो पुत्र हौ।"'),
    PS(2, '"Let us break their chains," the kings of the earth say, "and throw off their ropes."', '"हामी उनीहरूका साङ्ला चुँडालौँ," पृथ्वीका राजाहरू भन्छन्, "र उनीहरूका डोरी फालिदिऔँ।"'),
    PS(2, 'So be wise, you kings. Happy are all who take shelter in him.', 'यसैले ए राजाहरू हो, बुद्धिमान् होओ। उहाँमा शरण लिने सबै धन्यका हुन्।')]);

  scene('3:1-8,4:1-8', 'camp', { light: 'dawn>night', props: 'tent@220,s=.9 fire@110,s=.5,in=3.95', cast: 'singer@-40', back: (k, t) => starry(t, 120, seg(k, 3, 3 + .8)) }, [
    ['A song, it says, from the days when David was running from his own son Absalom.', 'यो गीत दाऊद आफ्नै छोरा अब्शालोमबाट भाग्दै गरेका दिनहरूको हो भनी लेखिएको छ।'],
    PS(3, 'Many say of me, "God will not help him." But you, LORD, are a shield around me, and you lift up my head.', 'धेरैले मेरो बारेमा भन्छन्, "परमेश्वरले त्यसलाई सहायता गर्नुहुन्न।" तर हे परमप्रभु, तपाईं मेरो चारैतिरको ढाल हुनुहुन्छ, र मेरो शिर उठाउनुहुन्छ।'),
    PS(3, 'LORD, how many are against me! Yet I lie down and sleep, and I wake again, for you hold me.', 'हे परमप्रभु, मेरो विरुद्धमा कति धेरै छन्! तैपनि म ढल्किन्छु र सुत्छु, र फेरि ब्युँझन्छु, किनकि तपाईंले मलाई सम्हाल्नुहुन्छ।'),
    PS(3, 'I am not afraid of ten thousand people set against me on every side.', 'चारैतिरबाट मेरो विरुद्ध उठेका दस हजार मानिससँग म डराउँदिनँ।'),
    PS(4, 'Answer me when I call. You gave me room when I was pressed hard.', 'म पुकार्दा मलाई जवाफ दिनुहोस्। म च्यापिँदा तपाईंले मलाई ठाउँ दिनुभयो।'),
    PS(4, 'In peace I will lie down and sleep, for you alone, LORD, keep me safe.', 'शान्तिमा म पल्टिनेछु र निदाउनेछु, किनकि हे परमप्रभु, तपाईंले मात्र मलाई सुरक्षित राख्नुहुन्छ।'),
    PS(4, 'Be angry, but do not sin. Think about it on your beds, and be still.', 'रिसाऊ, तर पाप नगर। आफ्नो ओछ्यानमा विचार गर, र शान्त होओ।'),
    PS(4, 'You have put more joy in my heart than they have when their grain and wine are plenty.', 'अन्न र दाखमद्य प्रशस्त हुँदा तिनीहरूलाई हुनेभन्दा बढी आनन्द तपाईंले मेरो हृदयमा हालिदिनुभएको छ।')]);

  scene('5:1-12,6:1-10,7:1-17', 'room', { light: 'dawn>night', props: 'bed@170,y=716,s=.9,in=2.95 lamp@-170,y=560,in=2.95', cast: 'singer@-20' }, [
    PS(5, 'In the morning you hear my voice. In the morning I lay my prayer before you, and wait.', 'बिहान तपाईंले मेरो आवाज सुन्नुहुन्छ। बिहानै म आफ्नो बिन्ती तपाईंको सामु राख्छु, र पर्खन्छु।'),
    PS(5, 'You are not a God who is pleased with evil. Lead me, and make your way straight before me.', 'तपाईं खराबीमा खुसी हुनुहुने परमेश्वर होइन। मलाई डोर्याउनुहोस्, र मेरो सामु आफ्नो बाटो सोझो बनाउनुहोस्।'),
    PS(5, 'Let all who take shelter in you be glad. You cover the good with your favour, like a shield.', 'तपाईंमा शरण लिने सबै रमाऊन्। तपाईंले असललाई ढालले झैँ आफ्नो निगाहले ढाक्नुहुन्छ।'),
    PS(6, 'I am weary with my groaning. All night my bed swims with tears. The LORD has heard my weeping.', 'म सुस्केरा हाल्दा-हाल्दा थाकेँ। रातभरि मेरो ओछ्यान आँसुले भिज्छ। परमप्रभुले मेरो रुवाइ सुन्नुभएको छ।'),
    PS(6, 'LORD, do not correct me in your anger. I am weak. My bones shake. How long?', 'हे परमप्रभु, आफ्नो रिसमा मलाई नसुधार्नुहोस्। म कमजोर छु। मेरा हाड काम्छन्। कहिलेसम्म?'),
    PS(6, 'Come back, LORD, and save my life. In the grave, who will thank you?', 'हे परमप्रभु, फर्कनुहोस्, र मेरो ज्यान बचाउनुहोस्। चिहानमा कसले तपाईंलाई धन्यवाद दिनेछ?'),
    PS(7, 'My God, I take shelter in you. You know the heart. Judge between us.', 'हे मेरा परमेश्वर, म तपाईंमा शरण लिन्छु। तपाईं हृदय जान्नुहुन्छ। हाम्रो न्याय गर्नुहोस्।'),
    PS(7, 'Save me from all who hunt me, or they will tear me like a lion.', 'मलाई सिकार गर्ने सबैबाट बचाउनुहोस्, नत्र तिनीहरूले मलाई सिंहले झैँ च्यात्नेछन्।'),
    PS(7, 'If I have done wrong to a friend, let my enemy catch me. He who digs a pit falls into it himself.', 'मैले साथीलाई अन्याय गरेको छु भने, मेरो शत्रुले मलाई समातोस्। खाडल खन्ने आफै त्यसमा खस्छ।')]);

  scene('8:1-9,9:1-20', 'hills', { light: 'night>dawn', props: 'moon@190,y=230,s=.9,out=2.95 sheep@-240,n=5', cast: 'singer@-20', back: (k, t) => starry(t, 160, 1 - seg(k, 2, 2 + .8)) }, [
    PS(8, 'LORD, our Lord, how great is your name in all the earth! Out of the mouths of babies you have made a strong wall.', 'हे परमप्रभु, हाम्रा प्रभु, सारा पृथ्वीमा तपाईंको नाम कति महान् छ! बालकहरूका मुखबाट तपाईंले बलियो पर्खाल बनाउनुभएको छ।'),
    PS(8, 'When I look at your heavens, the moon and the stars that you made, what is a human being, that you think of him? Yet you crowned him with glory.', 'तपाईंले बनाउनुभएका आकाश, चन्द्रमा र ताराहरू हेर्दा, मानिस के हो र तपाईंले उसलाई सम्झनुहुन्छ? तैपनि तपाईंले उसलाई महिमाको मुकुट लगाइदिनुभयो।'),
    PS(8, 'You put everything under his feet, the sheep and the oxen, the birds of the sky and the fish of the sea.', 'तपाईंले सबै कुरा उसको पाउमुनि राख्नुभयो, भेडा र गोरु, आकाशका चरा र समुद्रका माछा।'),
    PS(9, 'The LORD is a strong tower for those who are crushed, and he does not forget the cry of the poor.', 'थिचिएकाहरूको निम्ति परमप्रभु बलियो किल्ला हुनुहुन्छ, र उहाँ गरिबको पुकार बिर्सनुहुन्न।'),
    PS(9, 'I will tell of all your wonders. The needy will not always be forgotten.', 'म तपाईंका सबै अचम्मका काम बताउनेछु। खाँचोमा परेकाहरू सधैँ बिर्सिइनेछैनन्।'),
    PS(9, 'You lift me up from the gates of death, so that I may tell your praise in the gates of Zion.', 'तपाईंले मलाई मृत्युका ढोकाबाट उठाउनुहुन्छ, ताकि म सियोनका ढोकामा तपाईंको प्रशंसा बताऊँ।'), .6]);
});

part('Who may live on your hill?', 'तपाईंको डाँडामा को बस्न सक्छ?', () => {
  scene('10:1-18,11:1-7,12:1-8', 'town', { light: 'dusk>night', props: 'birds@160,y=300,in=2.95,out=6.95,n=3', cast: 'singer@-40 oldwoman@110,sad boy@160,sad merchant@250' }, [
    PS(10, 'Why do you stand far away, LORD? The wicked lie in wait for the helpless. Rise up, and do not forget them!', 'हे परमप्रभु, तपाईं किन टाढा उभिनुहुन्छ? दुष्टहरू असहायलाई ढुकेर बस्छन्। उठ्नुहोस्, र तिनीहरूलाई नबिर्सनुहोस्!'),
    PS(10, 'He says in his heart, "I will never be shaken. God has forgotten. He will never see it."', 'उसले मनमा भन्छ, "म कहिल्यै हल्लिनेछैनँ। परमेश्वरले बिर्सनुभएको छ। उहाँले यो कहिल्यै देख्नुहुनेछैन।"'),
    PS(10, 'You see trouble and sorrow, and you take them in your hand. The orphan has you for a helper.', 'तपाईंले कष्ट र शोक देख्नुहुन्छ, र तिनलाई आफ्नो हातमा लिनुहुन्छ। अनाथको सहायक तपाईं नै हुनुहुन्छ।'),
    PS(11, 'They tell me, "Fly like a bird to your mountain." But the LORD is in his holy temple, and his eyes see.', 'तिनीहरू मलाई "चराझैँ आफ्नो डाँडामा उडिजा" भन्छन्। तर परमप्रभु आफ्नो पवित्र मन्दिरमा हुनुहुन्छ, र उहाँका आँखाले देख्छन्।'),
    PS(11, 'When the foundations are pulled down, what can a good man do?', 'जग नै भत्काइँदा असल मानिसले के गर्न सक्छ?'),
    PS(11, 'The LORD loves what is right, and honest people will see his face.', 'परमप्रभुले ठीक कुरालाई प्रेम गर्नुहुन्छ, र इमानदार मानिसले उहाँको मुख देख्नेछन्।'),
    PS(12, 'Help, LORD! There are no faithful people left.', 'हे परमप्रभु, सहायता गर्नुहोस्! विश्वासी मानिस कोही बाँकी छैनन्।'),
    PS(12, 'Everyone lies to his neighbour. But the words of the LORD are pure, like silver refined seven times.', 'हरेकले आफ्नो छिमेकीलाई ढाँट्छ। तर परमप्रभुका वचन सात पटक शुद्ध पारिएको चाँदीझैँ शुद्ध छन्।'),
    ['lord', '"Because the poor are robbed, and the needy groan, I will now rise up," says the LORD.', '"गरिब लुटिएकाले, र खाँचोमा परेकाहरू कराएकाले, अब म उठ्नेछु," परमप्रभु भन्नुहुन्छ।', 'Psalm 12', 'भजन १२']]);

  scene('13:1-6,14:1-7,15:1-5', 'jerusalem', { light: 'night>dawn', cast: 'singer@-30 folk@100,in=5.95 folkw@150,in=5.95' }, [
    PS(13, 'How long, LORD? Will you forget me for ever? Yet I trust your love, and my heart will sing.', 'हे परमप्रभु, कहिलेसम्म? के तपाईं मलाई सधैँको निम्ति बिर्सनुहुन्छ? तैपनि म तपाईंको प्रेममा भरोसा गर्छु, र मेरो हृदयले गाउनेछ।'),
    PS(13, 'How long will you hide your face from me? Give light to my eyes, or I will sleep the sleep of death.', 'कहिलेसम्म मबाट आफ्नो मुख लुकाउनुहुन्छ? मेरा आँखालाई उज्यालो दिनुहोस्, नत्र म मृत्युको निद्रामा सुत्नेछु।'),
    PS(13, 'Do not let my enemy say, "I have beaten him."', 'मेरो शत्रुले "मैले त्यसलाई जितेँ," नभनोस्।'),
    PS(14, 'The fool says in his heart, "There is no God."', 'मूर्खले आफ्नो हृदयमा भन्छ, "परमेश्वर हुनुहुन्न।"'),
    PS(14, 'The LORD looked down from heaven to see if anyone was wise. All have turned aside. There is no one who does good, not even one.', 'कोही बुद्धिमान् छ कि भनी परमप्रभुले स्वर्गबाट हेर्नुभयो। सबै तर्केका छन्। असल गर्ने कोही छैन, एक जना पनि छैन।'),
    PS(14, 'They eat up my people as they eat bread. But God is with those who do right.', 'तिनीहरूले मेरा मानिसलाई रोटी खाएझैँ खान्छन्। तर परमेश्वर ठीक गर्नेहरूसँग हुनुहुन्छ।'),
    PS(15, 'Who may live on your holy hill? The one who speaks the truth from his heart, and keeps his promise even when it hurts.', 'तपाईंको पवित्र डाँडामा को बस्न सक्छ? हृदयबाट साँचो बोल्ने, र घाटा परे पनि आफ्नो वाचा पालन गर्ने मानिस।'),
    PS(15, 'He does not lend his money for interest, or take a bribe against the innocent. Whoever does these things will never be moved.', 'ऊ ब्याजमा पैसा दिँदैन, न त निर्दोषको विरुद्ध घूस लिन्छ। यी कुरा गर्ने कहिल्यै डगमगाउनेछैन।')]);

  scene('16:1-11,17:1-15', 'garden', { light: 'dawn>night', props: 'lamp@150,y=560,in=2.95', cast: 'singer@-20' }, [
    PS(16, 'Keep me safe, God. I said to the LORD, "You are my Lord. I have no good thing without you."', 'हे परमेश्वर, मलाई सुरक्षित राख्नुहोस्। मैले परमप्रभुलाई भनेँ, "तपाईं मेरा प्रभु हुनुहुन्छ। तपाईंविना मेरो भलो केही छैन।"'),
    PS(16, 'You show me the path of life. In your presence is fullness of joy.', 'तपाईंले मलाई जीवनको बाटो देखाउनुहुन्छ। तपाईंको उपस्थितिमा भरिपूर्ण आनन्द छ।'),
    PS(16, 'The lines have fallen for me in pleasant places. You will not leave my soul in the grave.', 'मेरा निम्ति सिमाना रमाइला ठाउँमा परेका छन्। तपाईंले मेरो प्राणलाई चिहानमा छोड्नुहुनेछैन।'),
    PS(17, 'Keep me as the apple of your eye. Hide me in the shadow of your wings.', 'मलाई आफ्नो आँखाको नानीझैँ जोगाउनुहोस्। आफ्ना पखेटाको छायामा मलाई लुकाउनुहोस्।'),
    PS(17, 'They close up their hearts. They are like a lion waiting in hidden places.', 'तिनीहरूले आफ्नो हृदय बन्द गर्छन्। तिनीहरू लुकेर पर्खिरहेको सिंहजस्ता छन्।'),
    PS(17, 'You tried my heart in the night, and found nothing. When I wake I will be satisfied with seeing you.', 'तपाईंले राति मेरो हृदय जाँच्नुभयो, र केही भेट्टाउनुभएन। ब्यूँझँदा तपाईंलाई देखेर म तृप्त हुनेछु।')]);

  scene('18:1-50', 'rocks', { light: 'storm>gold', props: 'lightning@-220,out=6.95 rock@180,s=1.2', cast: 'singer@0', rain: k => 1 - seg(k, 5, 7) }, [
    ['David sang this one when he was saved from Saul and from all his enemies.', 'शाऊल र आफ्ना सबै शत्रुबाट बचाइएपछि दाऊदले यो गाए।'],
    PS(18, 'The earth shook. Smoke went up, and coals of fire, and he shot his lightning like arrows. Then the bottom of the sea could be seen.', 'पृथ्वी हल्लियो। धुवाँ उठ्यो, र आगोका भुङ्ग्रा, र उहाँले चट्याङ काँडझैँ हान्नुभयो। अनि समुद्रको पिँध देखियो।'),
    PS(18, 'The LORD is my rock. He bent the heavens and came down, he rode upon the wind, and he drew me out of deep waters.', 'परमप्रभु मेरो चट्टान हुनुहुन्छ। उहाँ आकाश झुकाएर तल आउनुभयो, बतासमाथि सवार हुनुभयो, र मलाई गहिरो पानीबाट निकाल्नुभयो।'),
    PS(18, 'You light my lamp. You bring light into my dark.', 'तपाईंले मेरो बत्ती बाल्नुहुन्छ। तपाईंले मेरो अन्धकारमा उज्यालो ल्याउनुहुन्छ।'),
    PS(18, 'He brought me out into a wide place. He saved me, because he delighted in me.', 'उहाँले मलाई फराकिलो ठाउँमा ल्याउनुभयो। ममा खुसी हुनुभएकाले उहाँले मलाई बचाउनुभयो।'),
    PS(18, 'With you I can run at an army. With my God I can jump over a wall. You make my feet like the feet of a deer.', 'तपाईंसँग म सेनामाथि जाइलाग्न सक्छु। मेरा परमेश्वरसँग म पर्खाल नाघ्न सक्छु। तपाईंले मेरा पाउ मृगका जस्ता बनाउनुहुन्छ।'),
    PS(18, 'The LORD lives! Blessed be my rock. He is kind to David, and to his children, for ever.', 'परमप्रभु जीवित हुनुहुन्छ! मेरो चट्टान धन्य होऊन्। उहाँ दाऊदलाई, र उनका सन्तानलाई, सधैँ दया गर्नुहुन्छ।')]);

  scene('19:1-14,20:1-9,21:1-13', 'hills', { light: 'dawn>gold', props: 'sun@200,y=300,s=1,out=3.95 chariot@240,s=.8,in=3.95,out=6.95', cast: 'singer@-20 david@90,in=6.95' }, [
    PS(19, 'The heavens tell the glory of God. There is no speech and no voice, yet their words go out to the end of the world.', 'आकाशले परमेश्वरको महिमा वर्णन गर्छ। न बोली छ, न आवाज, तैपनि तिनका वचन संसारको छेउसम्म पुग्छन्।'),
    PS(19, 'The sun comes out like a bridegroom, and runs his course with joy, and nothing is hidden from his heat.', 'घाम दुलहाझैँ निस्कन्छ, र आनन्दसाथ आफ्नो दौड दौडन्छ, र उसको तापबाट केही लुक्दैन।'),
    PS(19, 'His words are worth more than gold, and sweeter than honey from the comb. Who can see his own mistakes? Forgive me the ones I have hidden.', 'उहाँका वचन सुनभन्दा मूल्यवान्, र चाकाको महभन्दा मीठा छन्। आफ्ना गल्ती कसले देख्न सक्छ? मैले नदेखेका दोष क्षमा गर्नुहोस्।'),
    PS(19, 'The law of the LORD is perfect. Let the words of my mouth, and the thoughts of my heart, please you, LORD, my rock.', 'परमप्रभुको व्यवस्था सिद्ध छ। मेरो मुखका वचन र मेरो हृदयका विचारले तपाईंलाई प्रसन्न पारून्, हे परमप्रभु, मेरो चट्टान।'),
    PS(20, 'Some trust in chariots, and some in horses, but we trust in the name of the LORD our God.', 'कसैले रथमा, कसैले घोडामा भर पर्छन्, तर हामी परमप्रभु हाम्रा परमेश्वरको नाउँमा भर पर्छौँ।'),
    PS(20, 'May the LORD answer you in the day of trouble. May he give you what your heart desires.', 'सङ्कटको दिनमा परमप्रभुले तपाईंलाई जवाफ दिऊन्। तपाईंको हृदयले चाहेको कुरा उहाँले दिऊन्।'),
    PS(20, 'We will shout for joy when you win, and lift up our flags.', 'तपाईंले जित्दा हामी आनन्दले कराउनेछौँ, र आफ्ना झण्डा उठाउनेछौँ।'),
    PS(21, 'The king is glad in your strength. You gave him what his heart longed for.', 'राजा तपाईंको बलमा आनन्दित हुन्छन्। उनको हृदयले चाहेको कुरा तपाईंले दिनुभयो।'),
    PS(21, 'You met him with good things, and put a crown of fine gold on his head.', 'तपाईंले उनलाई असल कुरासँग भेट्नुभयो, र उनको शिरमा चोखो सुनको मुकुट लगाइदिनुभयो।'),
    PS(21, 'He asked you for life, and you gave it to him, long days for ever and ever.', 'उनले तपाईंसँग जीवन मागे, र तपाईंले दिनुभयो, सदासर्वदाका लामा दिन।')]);

  scene('22:1-31', 'skull', { light: 'dark>dusk', cast: 'singer@0,kneel' }, [
    PS(22, 'My God, my God, why have you left me? I cry by day, and you do not answer. All who see me mock me. They share out my clothes among them.', 'हे मेरा परमेश्वर, मेरा परमेश्वर, तपाईंले मलाई किन त्याग्नुभयो? म दिउँसो पुकार्छु, र तपाईं जवाफ दिनुहुन्न। मलाई देख्ने सबैले मेरो हाँसो उडाउँछन्। तिनीहरूले मेरा लुगा आपसमा बाँड्छन्।'),
    PS(22, 'But I am a worm, and not a man. They shake their heads and say, "He trusted in the LORD. Let him save him!"', 'तर म किरा हुँ, मानिस होइन। तिनीहरू टाउको हल्लाउँदै भन्छन्, "यसले परमप्रभुमाथि भरोसा गर्यो। उहाँले यसलाई बचाऊन्!"'),
    PS(22, 'I am poured out like water. My strength is dried up like a broken pot, and my tongue sticks to my mouth.', 'म पानीझैँ पोखिएको छु। मेरो बल फुटेको भाँडोझैँ सुकेको छ, र मेरो जिब्रो मुखमा टाँसिन्छ।'),
    PS(22, 'Dogs have come round me. They have pierced my hands and my feet. I can count all my bones.', 'कुकुरहरूले मलाई घेरेका छन्। तिनीहरूले मेरा हात र मेरा खुट्टा छेडेका छन्। म आफ्ना सबै हाड गन्न सक्छु।'),
    PS(22, 'Yet you took me from my mother\'s womb. Do not be far from me, for trouble is near, and there is no one to help.', 'तैपनि तपाईंले नै मलाई आमाको गर्भबाट निकाल्नुभयो। मबाट टाढा नहुनुहोस्, किनभने सङ्कट नजिकै छ, र सहायता गर्ने कोही छैन।'),
    PS(22, 'Yet he did not hide his face from me. When I cried to him, he heard.', 'तैपनि उहाँले मबाट आफ्नो मुहार लुकाउनुभएन। मैले पुकार्दा उहाँले सुन्नुभयो।'),
    PS(22, 'All the ends of the earth will remember, and turn to the LORD. They will tell it to a people not yet born.', 'पृथ्वीका सबै कुनाले सम्झनेछन्, र परमप्रभुतिर फर्कनेछन्। तिनीहरूले यो अझै नजन्मेका मानिसहरूलाई बताउनेछन्।')]);

  scene('23:1-6', 'pasture', { light: 'dawn>gold', props: 'sheep@180,n=8 table@80,in=4.95,s=.8', cast: 'singer@-40' }, [
    PS(23, 'The LORD is my shepherd. I shall lack nothing. He makes me lie down in green pastures, and leads me beside still waters.', 'परमप्रभु मेरो गोठालो हुनुहुन्छ। मलाई कुनै कुराको कमी हुनेछैन। उहाँले मलाई हरिया खर्कमा सुताउनुहुन्छ, र शान्त पानीको छेउमा डोर्याउनुहुन्छ।'),
    PS(23, 'He restores my soul.', 'उहाँले मेरो प्राणलाई पुनर्जीवन दिनुहुन्छ।'),
    PS(23, 'He guides me in the right paths, for the sake of his own name.', 'उहाँले आफ्नो नामका खातिर मलाई ठीक बाटामा डोर्याउनुहुन्छ।'),
    PS(23, 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.', 'मृत्युको छायाको बेँसी भएर हिँडे पनि म कुनै खराबीसँग डराउनेछैनँ, किनकि तपाईं मसँग हुनुहुन्छ।'),
    PS(23, 'Your rod and your staff, they comfort me.', 'तपाईंको लौरो र तपाईंको लट्ठीले मलाई सान्त्वना दिन्छन्।'),
    PS(23, 'You set a table for me in front of my enemies. My cup runs over. Goodness and love will follow me all my life, and I will live in the house of the LORD for ever.', 'मेरा शत्रुहरूको सामु तपाईंले मेरो निम्ति टेबल तयार पार्नुहुन्छ। मेरो कचौरा भरिएर पोखिन्छ। भलाइ र प्रेम जीवनभर मेरो पछि लाग्नेछन्, र म सधैँभरि परमप्रभुको भवनमा बस्नेछु।'), .6]);
});

part('Out of the pit', 'खाल्डोबाट', () => {
  scene('24:1-10,25:1-22', 'jerusalem', { light: 'dawn>gold', props: 'covenant@90,s=.8,out=2.95', cast: 'singer@-40 priest@30,out=2.95,y=692 priest@160,out=2.95,y=692' }, [
    PS(24, 'The earth is the LORD\'s, and all that fills it. Who may climb his hill? The one with clean hands and a pure heart.', 'पृथ्वी र त्यसमा भरिएको सबै कुरा परमप्रभुकै हो। उहाँको डाँडामा को उक्लन सक्छ? शुद्ध हात र शुद्ध हृदय हुने।'),
    PS(24, 'He set it on the seas, and made it firm on the floods.', 'उहाँले यसलाई समुद्रमाथि बसाल्नुभयो, र बाढीमाथि स्थिर गर्नुभयो।'),
    PS(24, 'Lift up your heads, you gates, and let the King of glory come in! Who is this King? The LORD, strong and mighty.', 'ए ढोकाहरू हो, आफ्ना शिर उठाओ, र महिमाका राजालाई भित्र आउन देओ! यी राजा को हुन्? बलवान् र शक्तिशाली परमप्रभु।'),
    PS(25, 'Show me your ways, LORD. Do not remember the sins of my youth.', 'हे परमप्रभु, तपाईंका मार्गहरू मलाई देखाउनुहोस्। मेरो जवानीका पाप नसम्झनुहोस्।'),
    PS(25, 'No one who waits for you will be put to shame. Lead me in your truth, and teach me, for I wait for you all day long.', 'तपाईंलाई पर्खने कोही लज्जित हुनेछैन। मलाई आफ्नो सत्यमा डोर्याउनुहोस्, र सिकाउनुहोस्, किनभने म दिनभरि तपाईंलाई पर्खन्छु।'),
    PS(25, 'He is good and upright, so he teaches sinners the way. My eyes are always on the LORD, for he will pull my feet out of the net.', 'उहाँ भलो र सोझो हुनुहुन्छ, यसैले पापीहरूलाई बाटो सिकाउनुहुन्छ। मेरा आँखा सधैँ परमप्रभुमा छन्, किनभने उहाँले मेरा पाउ जालबाट निकाल्नुहुनेछ।'),
    PS(25, 'Turn to me, and be kind, for I am alone and in trouble.', 'मतिर फर्कनुहोस्, र दया गर्नुहोस्, किनभने म एक्लो र कष्टमा छु।')]);

  scene('26:1-12,27:1-14', 'temple', { light: 'gold>dusk', props: 'altar@-230,s=.9,fire=1', cast: 'singer@0' }, [
    PS(26, 'Test me, LORD, and try my heart. I love the house where you live.', 'हे परमप्रभु, मलाई जाँच्नुहोस्, र मेरो हृदय परख्नुहोस्। तपाईं बस्नुहुने भवनलाई म प्रेम गर्छु।'),
    PS(26, 'I will wash my hands in innocence, and walk round your altar, singing thanks.', 'म निर्दोषतामा आफ्ना हात धुनेछु, र धन्यवाद गाउँदै तपाईंको वेदीवरिपरि हिँड्नेछु।'),
    PS(26, 'My foot stands on level ground. I will bless the LORD among all the people.', 'मेरो खुट्टा सम्म जमिनमा छ। म सबै मानिसको बीचमा परमप्रभुको प्रशंसा गर्नेछु।'),
    PS(27, 'The LORD is my light. Whom shall I fear? Though my father and mother leave me, the LORD will take me in.', 'परमप्रभु मेरो ज्योति हुनुहुन्छ। म कोसँग डराऊँ? मेरा बुबा र आमाले मलाई छोडे पनि परमप्रभुले मलाई ग्रहण गर्नुहुनेछ।'),
    PS(27, 'Though an army camps around me, my heart will not be afraid.', 'सेनाले मेरो चारैतिर छाउनी हाले पनि मेरो हृदय डराउनेछैन।'),
    PS(27, 'One thing I have asked: to live in the house of the LORD all my days, and to look at his beauty.', 'मैले एउटै कुरा मागेको छु: जीवनभर परमप्रभुको भवनमा बस्न, र उहाँको सुन्दरता हेर्न।'),
    PS(27, 'My heart said of you, "Look for his face." Your face, LORD, I will look for.', 'मेरो हृदयले तपाईंको विषयमा भन्यो, "उहाँको मुख खोज।" हे परमप्रभु, म तपाईंको मुख खोज्नेछु।'),
    PS(27, 'Wait for the LORD. Be strong, let your heart take courage, and wait for the LORD.', 'परमप्रभुको प्रतीक्षा गर। बलियो होऊ, तिम्रो हृदयले साहस लिओस्, र परमप्रभुको प्रतीक्षा गर।')]);

  scene('28:1-9,29:1-11', 'sea', { light: 'dusk>storm', props: 'lightning@220,in=2.95', cast: 'singer@-60,y=690', rain: k => seg(k, 2, 2 + .6) }, [
    PS(28, 'Do not be silent to me. Save your people, and carry them for ever.', 'मप्रति चुप नरहनुहोस्। आफ्ना मानिसलाई बचाउनुहोस्, र तिनीहरूलाई सधैँ बोक्नुहोस्।'),
    PS(28, 'If you are silent, I will be like those who go down into the pit. They speak peace to their neighbours, with evil in their hearts.', 'तपाईं चुप रहनुभयो भने म खाल्टोमा जानेहरूजस्तै हुनेछु। तिनीहरू छिमेकीसँग शान्ति बोल्छन्, मनमा भने खराबी राख्छन्।'),
    PS(28, 'The LORD is my strength and my shield. My heart trusted him, and I was helped.', 'परमप्रभु मेरो बल र मेरो ढाल हुनुहुन्छ। मेरो हृदयले उहाँमा भरोसा गर्यो, र मैले सहायता पाएँ।'),
    PS(29, 'The voice of the LORD is over the waters. It breaks the cedars, and shakes the desert.', 'परमप्रभुको आवाज पानीमाथि छ। त्यसले देवदारु भाँच्छ, र उजाड-स्थान हल्लाउँछ।'),
    PS(29, 'He makes the mountains skip like a calf, and Lebanon like a young wild ox.', 'उहाँले पर्वतहरूलाई बाछोझैँ, र लेबनानलाई जवान जङ्गली गोरुझैँ उफार्नुहुन्छ।'),
    PS(29, 'The voice of the LORD flashes like fire. In his temple everything cries, "Glory!" The LORD will bless his people with peace.', 'परमप्रभुको सोर आगोझैँ चम्कन्छ। उहाँको मन्दिरमा सबैले "महिमा!" भन्छन्। परमप्रभुले आफ्ना मानिसलाई शान्तिको आशिष दिनुहुनेछ।')]);

  scene('30:1-12,31:1-24', 'hills', { light: 'night>day', cast: 'singer@0,up girl@80,up,in=0,out=2.95' }, [
    PS(30, 'Weeping may stay for the night, but joy comes in the morning. You turned my mourning into dancing.', 'रुवाइ रातभरि रहन सक्छ, तर बिहान आनन्द आउँछ। तपाईंले मेरो शोकलाई नाचमा बदल्नुभयो।'),
    PS(30, 'His anger is but for a moment. His favour is for a lifetime.', 'उहाँको रिस एकै छिनको हो। उहाँको कृपा जीवनभरको हो।'),
    PS(30, 'You brought me up from the grave. You took off my sackcloth, and dressed me in gladness, so that my heart will sing, and not be silent.', 'तपाईंले मलाई चिहानबाट माथि ल्याउनुभयो। तपाईंले मेरो भाङ्ग्रा फुकालेर मलाई आनन्द लगाइदिनुभयो, ताकि मेरो हृदय गाओस्, र चुप नरहोस्।'),
    PS(31, 'Into your hand I put my spirit. My times are in your hands.', 'तपाईंको हातमा म आफ्नो आत्मा सुम्पन्छु। मेरो समय तपाईंकै हातमा छ।'),
    PS(31, 'You saw my trouble. You did not shut me up in the enemy\'s hand, but set my feet in a wide place.', 'तपाईंले मेरो कष्ट देख्नुभयो। तपाईंले मलाई शत्रुको हातमा थुन्नुभएन, तर मेरा खुट्टा फराकिलो ठाउँमा राख्नुभयो।'),
    PS(31, 'I am forgotten, like a dead man out of mind. I am like a broken pot. But you hide me in your shelter from the plots of men.', 'म मनबाट हराएको मरेको मानिसझैँ बिर्सिइएको छु। म फुटेको भाँडोजस्तो छु। तर मानिसहरूका षड्यन्त्रबाट तपाईंले मलाई आफ्नो शरणमा लुकाउनुहुन्छ।'),
    PS(31, 'Be strong, all you who hope in the LORD.', 'परमप्रभुमा आशा गर्ने सबै हो, बलियो होओ।')]);

  scene('32:1-11,33:1-22,34:1-22', 'field', { light: 'dawn>gold', props: 'harp@-130,s=.9,in=2.95 sheaf@230,n=2', cast: 'singer@0 folk@110,in=2.95 folkw@160,in=2.95' }, [
    PS(32, 'While I kept silent my bones wasted away. I told you my sin, and you forgave me.', 'म चुप रहुन्जेल मेरा हड्डी गल्दै गए। मैले तपाईंलाई आफ्नो पाप बताएँ, र तपाईंले मलाई क्षमा गर्नुभयो।'),
    PS(32, 'You are my hiding place. You surround me with songs of freedom.', 'तपाईं मेरो लुक्ने ठाउँ हुनुहुन्छ। तपाईंले मलाई छुटकाराका गीतले घेर्नुहुन्छ।'),
    PS(32, 'Happy is the one whose sin is forgiven. Do not be like a horse or a mule, that must be held with a bit.', 'जसको पाप क्षमा भएको छ, त्यो धन्यको हो। लगामले तान्नुपर्ने घोडा वा खच्चरझैँ नहोओ।'),
    PS(33, 'Sing to him a new song! By his word the heavens were made.', 'उहाँको निम्ति नयाँ गीत गाओ! उहाँको वचनले आकाश बनिएको हो।'),
    PS(33, 'He gathers the waters of the sea like a heap, and keeps the deep in his storehouses.', 'उहाँले समुद्रको पानीलाई थुप्रोझैँ जम्मा गर्नुहुन्छ, र गहिरोलाई आफ्ना भण्डारमा राख्नुहुन्छ।'),
    PS(33, 'He spoke, and it was done. No king is saved by the size of his army. The eye of the LORD is on those who hope in his love.', 'उहाँले भन्नुभयो, र भयो। कुनै राजा आफ्नो सेनाको ठूलो सङ्ख्याले बच्दैन। उहाँको प्रेममा आशा गर्नेहरूमाथि परमप्रभुको आँखा छ।'),
    PS(34, 'Taste, and see that the LORD is good. He is close to those whose hearts are broken.', 'चाख, र परमप्रभु भला हुनुहुन्छ भनी हेर। हृदय टुटेकाहरूको नजिक उहाँ हुनुहुन्छ।'),
    PS(34, 'This poor man cried out, and the LORD heard him. His angel camps around those who fear him.', 'यो गरिब मानिसले पुकार्यो, र परमप्रभुले सुन्नुभयो। उहाँको स्वर्गदूतले उहाँको डर मान्नेहरूको वरिपरि छाउनी हाल्छ।'),
    PS(34, 'I looked for the LORD, and he answered me. Young lions may go hungry, but those who seek him lack no good thing. Keep your tongue from evil. Look for peace, and go after it.', 'मैले परमप्रभुलाई खोजेँ, र उहाँले मलाई जवाफ दिनुभयो। जवान सिंहहरू भोकै रहलान्, तर उहाँलाई खोज्नेहरूलाई कुनै असल कुराको कमी हुँदैन। आफ्नो जिब्रोलाई खराबीबाट जोगाओ। शान्ति खोज, र त्यसको पछि लाग।'), .6]);
});

part('The old singer', 'वृद्ध गायक', () => {
  scene('35:1-28,36:1-12', 'rocks', { light: 'day>gold', props: 'well@150,s=1,in=4.95', cast: 'oldsinger@0' }, [
    PS(35, 'They paid me back evil for good. Fight those who fight me, LORD.', 'तिनीहरूले मलाई भलाइको सट्टा खराबी गरे। हे परमप्रभु, मसँग लड्नेहरूसँग लड्नुहोस्।', 'oldsinger'),
    PS(35, 'Let them be like dust in the wind, on a dark and slippery road. They dug a pit for me for no reason.', 'तिनीहरू अँध्यारो र चिप्लो बाटोमा बतासको धूलोझैँ होऊन्। तिनीहरूले विनाकारण मेरो निम्ति खाडल खने।', 'oldsinger'),
    PS(35, 'When they were sick, I put on sackcloth and prayed for them as for a brother. When I stumbled, they were glad.', 'तिनीहरू बिरामी हुँदा मैले भाङ्ग्रा लगाएर दाजुभाइका निम्ति झैँ प्रार्थना गरेँ। म ठेस लाग्दा तिनीहरू खुसी भए।', 'oldsinger'),
    PS(35, 'They open their mouths wide, and say, "Aha! We saw it." You have seen it too, LORD. Do not be silent.', 'तिनीहरू मुख बाएर भन्छन्, "अहा! हामीले देख्यौँ।" हे परमप्रभु, तपाईंले पनि देख्नुभयो। चुप नबस्नुहोस्।', 'oldsinger'),
    PS(36, 'The wicked man praises himself so much in his own eyes that he cannot see his own wrong. He lies on his bed, and plans evil.', 'दुष्ट मानिसले आफ्नै आँखामा आफ्नो यति प्रशंसा गर्छ कि उसले आफ्नो दोष देख्दैन। ऊ ओछ्यानमा सुतेर खराबीको योजना बनाउँछ।', 'oldsinger'),
    PS(36, 'Your love, LORD, reaches to the heavens. With you is the fountain of life. In your light we see light.', 'हे परमप्रभु, तपाईंको प्रेम आकाशसम्म पुग्छ। जीवनको मूल तपाईंसँग छ। तपाईंको ज्योतिमा हामी ज्योति देख्छौँ।', 'oldsinger'),
    PS(36, 'Your goodness is like the high mountains, and your justice like the great deep. You keep both people and animals, LORD.', 'तपाईंको भलाइ अग्ला पर्वतजस्तो, र तपाईंको न्याय ठूलो गहिरोजस्तो छ। हे परमप्रभु, तपाईंले मानिस र जनावर दुवैलाई जोगाउनुहुन्छ।', 'oldsinger'),
    PS(36, 'How precious is your love! People hide in the shadow of your wings. You give them drink from the river of your delights.', 'तपाईंको प्रेम कति अनमोल छ! मानिसहरू तपाईंका पखेटाको छायामा लुक्छन्। तपाईंले तिनीहरूलाई आफ्नो आनन्दको नदीबाट पिउन दिनुहुन्छ।', 'oldsinger')]);

  scene('37:1-40', 'pasture', { light: 'gold>day', props: 'tree@240,s=1.1 sheep@-240,n=5', cast: 'oldsinger@0 boy@90 girl@135' }, [
    PS(37, 'Do not fret because of those who do evil. They will soon fade like the grass.', 'खराब गर्नेहरूका कारण दिक्क नहोओ। तिनीहरू चाँडै घाँसझैँ ओइलाउनेछन्।', 'oldsinger'),
    PS(37, 'Give your way to the LORD. He will make your goodness shine like the light of noon.', 'आफ्नो बाटो परमप्रभुलाई सुम्प। उहाँले तिम्रो भलाइलाई मध्यदिनको उज्यालोझैँ चम्काउनुहुनेछ।', 'oldsinger'),
    PS(37, 'I have been young, and now I am old, and I have never seen a good man left alone, or his children begging bread.', 'म जवान थिएँ, र अहिले वृद्ध भएको छु, र असल मानिस त्यागिएको, वा उसका छोराछोरीले रोटी मागेको मैले कहिल्यै देखेको छैनँ।', 'oldsinger'),
    PS(37, 'Trust in the LORD, and do good. Be still, and wait for him. The gentle will have the land, and delight in great peace.', 'परमप्रभुमा भरोसा गर, र असल गर। शान्त होओ, र उहाँको प्रतीक्षा गर। नम्रहरूले भूमि पाउनेछन्, र ठूलो शान्तिमा रमाउनेछन्।', 'oldsinger'),
    PS(37, 'Better the little that a good man has than the riches of many wicked. Though he falls, he will not lie there, for the LORD holds his hand.', 'धेरै दुष्टको सम्पत्तिभन्दा असल मानिससँग भएको थोरै नै असल हो। ऊ लड्यो भने पनि लडिरहँदैन, किनभने परमप्रभुले उसको हात समात्नुहुन्छ।', 'oldsinger'),
    PS(37, 'I saw a wicked man spread out like a great green tree. I passed by again, and he was gone. I looked for him, and could not find him.', 'मैले एक जना दुष्टलाई ठूलो हरियो रूखझैँ फैलिएको देखेँ। म फेरि त्यो बाटो गएँ, र ऊ थिएन। मैले खोजेँ, तर भेट्टाइनँ।', 'oldsinger')]);

  scene('38:1-22,39:1-13', 'room', { light: 'dusk>night', props: 'lamp@160,y=560 bed@-190,y=716,s=.9', cast: 'oldsinger@0,sit,y=690' }, [
    PS(38, 'My guilt is too heavy for me. My friends stand far off. Do not leave me, LORD.', 'मेरो दोष मेरो निम्ति ज्यादै गह्रौँ छ। मेरा मित्रहरू टाढा उभिन्छन्। हे परमप्रभु, मलाई नछोड्नुहोस्।', 'oldsinger'),
    PS(38, 'My wounds are foul. I go about mourning all day long. I am like a deaf man who hears nothing.', 'मेरा घाउ कुहिएका छन्। म दिनभर शोक गर्दै हिँड्छु। म केही नसुन्ने बहिरो मानिसजस्तो छु।', 'oldsinger'),
    PS(38, 'All that I long for is before you. My groaning is not hidden from you.', 'मैले चाहेका सबै कुरा तपाईंको सामु छन्। मेरो सुस्केरा तपाईंबाट लुकेको छैन।', 'oldsinger'),
    PS(39, 'You have made my days as short as the width of a hand. Every life is a breath.', 'तपाईंले मेरा दिन बित्ताजत्तिकै छोटा बनाउनुभएको छ। हरेक जीवन एउटा सास हो।', 'oldsinger'),
    PS(39, 'People walk about like shadows. They heap up riches, and do not know who will gather them.', 'मानिसहरू छायाझैँ हिँड्छन्। तिनीहरू धन थुपार्छन्, तर कसले बटुल्नेछ भनी जान्दैनन्।', 'oldsinger'),
    PS(39, 'I said, I will guard my tongue. I was silent, and my heart grew hot inside me, and then I spoke: LORD, show me my end.', 'मैले भनेँ, म आफ्नो जिब्रो सम्हाल्नेछु। म चुप रहेँ, र भित्र मेरो हृदय तातियो, अनि म बोलेँ: हे परमप्रभु, मलाई मेरो अन्त्य देखाउनुहोस्।', 'oldsinger'),
    PS(39, 'I am a guest with you, a traveller, as all my fathers were.', 'म तपाईंकहाँ पाहुना हुँ, मेरा सबै पुर्खाजस्तै यात्री।', 'oldsinger')]);

  scene('40:1-17,41:1-13', 'rocks', { light: 'night>dawn', props: 'pit@-180,s=.9,y=716 bread@160,in=3.95', cast: 'oldsinger@0' }, [
    PS(40, 'I waited for the LORD, and he lifted me out of the mud, and set my feet on a rock, and put a new song in my mouth.', 'मैले परमप्रभुलाई पर्खेँ, र उहाँले मलाई हिलोबाट निकाल्नुभयो, मेरा खुट्टा चट्टानमाथि राखिदिनुभयो, र मेरो मुखमा नयाँ गीत हालिदिनुभयो।', 'oldsinger'),
    PS(40, 'Your wonders are more than I can count. I have not hidden your goodness in my heart. I told it to the whole gathering.', 'तपाईंका अचम्मका काम म गन्न सक्दिनँ। मैले तपाईंको भलाइ मनमा लुकाएको छैनँ। सारा सभालाई बताएँ।', 'oldsinger'),
    PS(40, 'You did not want sacrifice. You opened my ears. So I said, "Here I am. I delight to do your will, my God."', 'तपाईंले बलिदान चाहनुभएन। तपाईंले मेरा कान खोलिदिनुभयो। यसैले मैले भनेँ, "म यहाँ छु। हे मेरा परमेश्वर, तपाईंको इच्छा पूरा गर्न मलाई आनन्द लाग्छ।"', 'oldsinger'),
    PS(40, 'Troubles without number are all around me. I am poor and needy, and yet the Lord thinks of me.', 'गन्न नसकिने कष्टहरू मेरो वरिपरि छन्। म गरिब र खाँचोमा छु, तैपनि प्रभुले मेरो विचार गर्नुहुन्छ।', 'oldsinger'),
    PS(41, 'Even my close friend, who ate my bread, has turned against me. But happy is the one who cares for the weak.', 'मेरो रोटी खाने मेरो प्यारो मित्र पनि मेरो विरुद्धमा उठ्यो। तर कमजोरको वास्ता गर्ने मानिस धन्य हो।', 'oldsinger'),
    PS(41, 'They whisper, "When will he die?" But you hold me up. Blessed be the LORD for ever. Amen, and amen.', 'तिनीहरू कानेखुसी गर्छन्, "ऊ कहिले मर्ला?" तर तपाईंले मलाई सम्हाल्नुहुन्छ। परमप्रभु सदा धन्यका होऊन्। आमेन, र आमेन।', 'oldsinger'),
    ['There the first of the five books of Psalms ends.', 'भजनका पाँच पुस्तकमध्ये पहिलो त्यहीँ सकिन्छ।'], .6]);
});

part('As the deer longs for water', 'हरिणले पानीको तिर्सना गरेझैँ', () => {
  scene('42:1-11,43:1-5', 'river', { light: 'dawn>gold', props: 'deer@180,n=2 reeds@-280', cast: 'levite@-20' }, [
    PS(42, 'As the deer longs for streams of water, so my soul longs for you, God.', 'हरिणले खोलाको पानीको तिर्खा गरेझैँ, हे परमेश्वर, मेरो प्राणले तपाईंको तिर्खा गर्छ।', 'levite'),
    PS(42, 'People say to me all day long, "Where is your God?" I remember how I used to go with the crowd, singing, to the house of God.', 'मानिसहरू दिनभरि मलाई भन्छन्, "तेरो परमेश्वर कहाँ हुनुहुन्छ?" म भिडसँग गाउँदै परमेश्वरको भवनमा गएको सम्झन्छु।', 'levite'),
    PS(42, 'My tears have been my food, day and night. Deep calls to deep in the roar of your waterfalls.', 'दिनरात मेरा आँसु नै मेरो आहार भएका छन्। तपाईंका झरनाको गर्जनमा गहिराइले गहिराइलाई बोलाउँछ।', 'levite'),
    PS(42, 'By day the LORD sends his love, and at night his song is with me.', 'दिनमा परमप्रभुले आफ्नो प्रेम पठाउनुहुन्छ, र राति उहाँको गीत मसँग हुन्छ।', 'levite'),
    PS(43, 'Send out your light and your truth. Let them bring me to your holy hill.', 'आफ्नो ज्योति र आफ्नो सत्यता पठाउनुहोस्। तिनले मलाई तपाईंको पवित्र डाँडामा ल्याऊन्।', 'levite'),
    PS(43, 'Then I will go to the altar of God, to God, my greatest joy, and praise you with the harp.', 'अनि म परमेश्वरको वेदीमा जानेछु, मेरो सबभन्दा ठूलो आनन्द परमेश्वरकहाँ, र वीणा बजाएर तपाईंको प्रशंसा गर्नेछु।', 'levite'),
    PS(43, 'Why are you cast down, my soul? Hope in God, for I will praise him yet.', 'हे मेरो प्राण, तँ किन निराश छस्? परमेश्वरमा आशा राख्, किनभने म अझै उहाँको प्रशंसा गर्नेछु।', 'levite')]);

  scene('44:1-26,45:1-17', 'hall', { light: 'storm>gold', props: 'throne@170,in=2.95 flowers@-200,in=2.95', cast: 'levite@-60 solomon@120,in=2.95 woman1@190,in=2.95,mantle=#E8B83E' }, [
    PS(44, 'Our fathers told us what you did in their days. Wake up! Why do you sleep?', 'हाम्रा पुर्खाहरूले तिनीहरूका दिनमा तपाईंले गर्नुभएका काम हामीलाई सुनाए। जाग्नुहोस्! तपाईं किन सुत्नुहुन्छ?', 'levite'),
    PS(44, 'It was not their own sword that gave them the land. It was your right hand, and the light of your face, because you loved them.', 'तिनीहरूलाई देश दिने तिनीहरूकै तरवार थिएन। त्यो तपाईंको दाहिने हात, र तपाईंको मुखको ज्योति थियो, किनभने तपाईंले तिनीहरूलाई प्रेम गर्नुभयो।', 'levite'),
    PS(44, 'You have made us like sheep for the slaughter, and scattered us. And all this though we had not forgotten you.', 'तपाईंले हामीलाई मार्न लगिने भेडाझैँ बनाउनुभयो, र छरपष्ट पार्नुभयो। अनि यो सबै हामीले तपाईंलाई नबिर्संदा पनि भयो।', 'levite'),
    PS(45, 'A wedding song: My heart overflows. You are the most handsome of men, O king, and at your side stands the queen in gold.', 'विवाहको गीत: मेरो हृदय भरिएर पोखिन्छ। हे राजा, तपाईं मानिसहरूमा सबैभन्दा सुन्दर हुनुहुन्छ, र तपाईंको छेउमा सुनले सजिएकी रानी उभिएकी छिन्।', 'levite'),
    PS(45, 'Ride out for truth, and kindness, and justice. Your clothes smell of myrrh and spices, and strings make you glad in halls of ivory.', 'सत्य, नम्रता र न्यायका निम्ति सवार भएर निस्कनुहोस्। तपाईंका लुगा मूर्र र मसलाले बास्ना आउँछ, र हस्तिहाडका महलमा तारका बाजाले तपाईंलाई खुसी बनाउँछन्।', 'levite'),
    PS(45, 'The princess comes in, in robes worked with gold, and her friends follow her with gladness.', 'राजकुमारी सुनले बुट्टा भरेको पोशाकमा भित्र आउँछिन्, र तिनका साथीहरू आनन्दसाथ पछि लाग्छन्।', 'levite')]);

  scene('46:1-11', 'sea', { light: 'storm>dawn', cast: 'levite@-20,y=690', rain: k => 1 - seg(k, 2, 3) }, [
    PS(46, 'God is our shelter and strength. We will not fear, though the mountains fall into the heart of the sea.', 'परमेश्वर हाम्रो शरणस्थान र बल हुनुहुन्छ। पर्वतहरू समुद्रको बीचमा ढले पनि हामी डराउनेछैनौँ।', 'levite'),
    PS(46, 'The nations rage, and kingdoms fall. He speaks, and the earth melts. The LORD of hosts is with us.', 'जातिहरू हुलदङ्गा गर्छन्, र राज्यहरू ढल्छन्। उहाँ बोल्नुहुन्छ, र पृथ्वी पग्लन्छ। सेनाहरूका परमप्रभु हामीसँग हुनुहुन्छ।', 'levite'),
    ['lord', 'Be still, and know that I am God.', 'शान्त होओ, र म नै परमेश्वर हुँ भनी जान।', 'Psalm 46', 'भजन ४६'],
    PS(46, 'There is a river whose streams make glad the city of God. He makes wars stop to the ends of the earth. He breaks the bow.', 'एउटा नदी छ जसका धाराले परमेश्वरको सहरलाई खुसी पार्छन्। उहाँले पृथ्वीको कुनाकुनासम्म युद्ध रोक्नुहुन्छ। उहाँले धनु भाँच्नुहुन्छ।', 'levite')]);

  scene('47:1-9,48:1-14', 'jerusalem', { light: 'day>gold', props: 'trumpet@-170,y=560,s=1.1', cast: 'levite@-40,up folk@90,up folkw@150,up girl@200,up' }, [
    PS(47, 'Clap your hands, all you peoples! God is king of all the earth.', 'हे सबै जातिहरू हो, ताली बजाओ! परमेश्वर सारा पृथ्वीका राजा हुनुहुन्छ।', 'levite'),
    PS(47, 'God has gone up with a shout, with the sound of a trumpet. Sing praises to our King, sing praises!', 'परमेश्वर जयध्वनिसँग, तुरहीको सोरसँग माथि जानुभएको छ। हाम्रा राजाको प्रशंसा गाओ, प्रशंसा गाओ!', 'levite'),
    PS(47, 'The princes of the nations have come together, for the shields of the earth belong to God.', 'जातिहरूका राजकुमारहरू भेला भएका छन्, किनभने पृथ्वीका ढालहरू परमेश्वरका हुन्।', 'levite'),
    PS(48, 'Beautiful on its height is Mount Zion, the joy of the whole earth. Walk round it, and count its towers.', 'उच्च ठाउँमा सुन्दर सियोन पर्वत, सारा पृथ्वीको आनन्द। त्यसको वरिपरि हिँड, र त्यसका धरहरा गन।', 'levite'),
    PS(48, 'The kings came together, and looked, and were afraid, and ran.', 'राजाहरू भेला भए, हेरे, डराए, र भागे।', 'levite'),
    PS(48, 'Tell it to those who come after: this God is our God for ever. He will be our guide, even to the end.', 'पछि आउनेहरूलाई भन: यी परमेश्वर सदा हाम्रै परमेश्वर हुनुहुन्छ। उहाँ अन्त्यसम्मै हाम्रो अगुवा हुनुहुनेछ।', 'levite')]);

  scene('49:1-20,50:1-23', 'temple', { light: 'gold>day', props: 'gold@150,y=716,s=.8,out=2.95 altar@-230,s=.9,in=2.95 cow@230,in=2.95,n=2', cast: 'levite@-20 merchant@100,out=2.95' }, [
    PS(49, 'Do not be afraid when someone grows rich. He will take nothing with him when he dies.', 'कोही धनी हुँदा नडराओ। ऊ मर्दा उसले केही पनि लैजानेछैन।', 'levite'),
    PS(49, 'He names his lands after himself, and like a sheep he goes down to the grave, with death for his shepherd.', 'ऊ आफ्ना जमिनलाई आफ्नै नाम दिन्छ, र भेडाझैँ चिहानमा जान्छ, मृत्यु नै उसको गोठालो हुन्छ।', 'levite'),
    PS(49, 'No one can pay a price to God for his brother\'s life. But God will buy back my soul from the grave.', 'कसैले आफ्नो दाजुभाइको जीवनका निम्ति परमेश्वरलाई मोल तिर्न सक्दैन। तर परमेश्वरले मेरो प्राणलाई चिहानबाट किनेर फर्काउनुहुनेछ।', 'levite'),
    PS(50, 'The Mighty One speaks, and calls the earth, from the rising of the sun to where it goes down.', 'सूर्य उदाउनेदेखि अस्ताउने ठाउँसम्म, शक्तिशाली परमेश्वर बोल्नुहुन्छ, र पृथ्वीलाई बोलाउनुहुन्छ।'),
    ['lord', 'Every animal of the forest is mine, and the cattle on a thousand hills. I do not need your bulls. Give me thanks, and call on me in the day of trouble.', 'वनका हरेक पशु र हजारौँ पहाडका गाईबस्तु मेरै हुन्। मलाई तिमीहरूका साँढे चाहिँदैन। मलाई धन्यवाद देओ, र सङ्कटको दिनमा मलाई पुकार।', 'Psalm 50', 'भजन ५०'],
    ['lord', 'You recite my laws, and then you run with the thief. You did these things, and I was silent, and you thought I was like you.', 'तिमीहरू मेरा व्यवस्था पाठ गर्छौ, अनि चोरसँग दगुर्छौ। तिमीहरूले यी कुरा गर्यौ, र म चुप रहेँ, र तिमीहरूले म तिमीहरूजस्तै छु भनी ठान्यौ।', 'Psalm 50', 'भजन ५०'], .6]);
});

part('Create in me a clean heart', 'ममा शुद्ध हृदय सृष्टि गर्नुहोस्', () => {
  scene('51:1-19', 'hall', { light: 'dark>dawn', cast: 'david@0,kneel,pray' }, [
    ['David wrote this one after Nathan came to him, because of Bathsheba.', 'बतशेबाको कारण नातान उनीकहाँ आएपछि दाऊदले यो लेखे।'],
    PS(51, 'Against you, you only, have I sinned.', 'तपाईंको विरुद्ध, तपाईंकै विरुद्ध मात्र मैले पाप गरेको छु।', 'david'),
    PS(51, 'Have mercy on me, God. My sin is always before me. Wash me, and I will be whiter than snow.', 'हे परमेश्वर, ममाथि दया गर्नुहोस्। मेरो पाप सधैँ मेरो सामु छ। मलाई धुनुहोस्, र म हिउँभन्दा सेतो हुनेछु।', 'david'),
    PS(51, 'Then I will teach others your ways. Lord, open my lips, and my mouth will tell your praise.', 'अनि म अरूलाई तपाईंका बाटा सिकाउनेछु। हे प्रभु, मेरो ओठ खोल्नुहोस्, र मेरो मुखले तपाईंको प्रशंसा गर्नेछ।', 'david'),
    PS(51, 'You want truth deep inside. Let me hear joy again. Do not throw me away from you, or take your Holy Spirit from me.', 'तपाईं भित्री मनमा सत्यता चाहनुहुन्छ। मलाई फेरि आनन्द सुन्न दिनुहोस्। मलाई आफ्नो सामुबाट नफाल्नुहोस्, न त आफ्नो पवित्र आत्मा मबाट लिनुहोस्।', 'david'),
    PS(51, 'Create in me a clean heart, O God. A broken heart you will not turn away.', 'हे परमेश्वर, ममा शुद्ध हृदय सृज्नुहोस्। टुटेको हृदयलाई तपाईं तुच्छ ठान्नुहुन्न।', 'david')]);

  scene('52:1-9,53:1-6,54:1-7', 'cave', { light: 'dusk>dark', props: 'fire@160,s=.6 harp@-90,s=.8 olive@-250,s=.8,out=1.95', cast: 'singer@0' }, [
    PS(52, 'Why do you boast of evil, mighty man? Your tongue is like a sharp razor. But I am like a green olive tree in the house of God.', 'ए शक्तिशाली मानिस, खराबीमा किन घमण्ड गर्छस्? तेरो जिब्रो धारिलो छुराजस्तो छ। तर म परमेश्वरको भवनमा हरियो जैतूनको रूखजस्तो छु।'),
    PS(52, 'People will laugh and say, "See the man who did not make God his strength, but trusted in his riches!"', 'मानिसहरू हाँसेर भन्नेछन्, "हेर, परमेश्वरलाई आफ्नो बल नबनाउने, तर आफ्नो धनमा भरोसा गर्ने मानिस!"'),
    ['It is almost the same song as the fourteenth. The fool says in his heart, "There is no God."', 'यो झन्डै चौधौँ गीत नै हो। मूर्खले आफ्नो हृदयमा भन्छ, "परमेश्वर हुनुहुन्न।"'],
    PS(53, 'They were in great fear where there was nothing to fear. When God brings his people back, Jacob will be glad.', 'डराउनुपर्ने केही नभएको ठाउँमा तिनीहरू साह्रै डराए। परमेश्वरले आफ्ना मानिसलाई फर्काउनुहुँदा याकूब खुसी हुनेछ।'),
    PS(54, 'Save me, God, by your name. See, God is my helper.', 'हे परमेश्वर, आफ्नो नाउँद्वारा मलाई बचाउनुहोस्। हेर, परमेश्वर मेरो सहायक हुनुहुन्छ।'),
    PS(54, 'Strangers have risen up against me. The people of Ziph told Saul, "David is hiding among us."', 'परदेशीहरू मेरो विरुद्ध उठेका छन्। जीफका मानिसहरूले शाऊललाई भने, "दाऊद हामीमाझ लुकेका छन्।"'),
    PS(54, 'The Lord is with those who hold me up. You have pulled me out of every trouble.', 'मलाई सम्हाल्नेहरूसँग प्रभु हुनुहुन्छ। तपाईंले मलाई हरेक सङ्कटबाट निकाल्नुभएको छ।')]);

  scene('55:1-23,56:1-13,57:1-11', 'cave', { light: 'dark>dawn', props: 'fire@160,s=.6 harp@-90,s=.8 dove@70,h=220,fly=1,in=0,out=4.95', cast: 'singer@0' }, [
    ['Many of them were sung on the run, hiding from Saul, in the desert and in caves.', 'धेरै गीत शाऊलबाट लुक्दै, भाग्दै, उजाड-स्थान र गुफाहरूमा गाइए।'],
    PS(55, 'My heart is in pain inside me, and the fear of death has fallen on me. There is violence in the city, and lies in its streets.', 'मेरो हृदय मभित्र पीडामा छ, र मृत्युको डर ममाथि परेको छ। सहरमा हिंसा, र त्यसका सडकमा झूट छ।'),
    PS(55, 'If only I had wings like a dove! I would fly away and be at rest. Cast your burden on the LORD, and he will hold you up.', 'मेरा ढुकुरका जस्ता पखेटा भए हुन्थ्यो! म उडेर जान्थेँ, र विश्राम पाउँथेँ। आफ्नो बोझ परमप्रभुमा राख, र उहाँले तिमीलाई सम्हाल्नुहुनेछ।'),
    PS(55, 'If an enemy had mocked me, I could have borne it. But it was you, my friend, my own companion. We walked together to the house of God.', 'शत्रुले मलाई खिसी गरेको भए म सहनेथिएँ। तर त्यो तिमी थियौ, मेरो मित्र, मेरो आफ्नै साथी। हामी सँगै परमेश्वरको भवनमा जान्थ्यौँ।'),
    PS(55, 'His words were softer than butter, and his heart was war.', 'उसका कुरा नौनीभन्दा नरम थिए, र उसको हृदय युद्ध थियो।'),
    PS(56, 'When I am afraid I will trust in you. You have kept my tears in your bottle.', 'म डराउँदा तपाईंमा भरोसा गर्नेछु। तपाईंले मेरा आँसु आफ्नो बोतलमा राख्नुभएको छ।'),
    PS(56, 'You have counted my wanderings. This I know, that God is for me. What can people do to me?', 'तपाईंले मेरा भौँतारिएका दिन गन्नुभएको छ। म यो जान्दछु, परमेश्वर मेरो पक्षमा हुनुहुन्छ। मानिसले मलाई के गर्न सक्छ?'),
    PS(56, 'You have saved my soul from death, and my feet from falling, so that I may walk before God in the light of life.', 'तपाईंले मेरो प्राणलाई मृत्युबाट, र मेरा खुट्टालाई लड्नबाट बचाउनुभयो, ताकि म जीवनको ज्योतिमा परमेश्वरको सामु हिँडूँ।'),
    PS(57, 'In the shadow of your wings I will hide until the storm is past. Wake up, harp! I will wake the dawn.', 'आँधी नबितुन्जेल म तपाईंका पखेटाको छायामा लुक्नेछु। हे वीणा, जाग! म बिहानीलाई जगाउनेछु।'),
    PS(57, 'My soul lies down among lions, whose teeth are spears. Be lifted up above the heavens, God, and let your glory cover the earth!', 'मेरो प्राण सिंहहरूका बीचमा पल्टन्छ, जसका दाँत भाला हुन्। हे परमेश्वर, आकाशभन्दा माथि उचालिनुहोस्, र तपाईंको महिमाले पृथ्वी ढाकोस्!'),
    PS(57, 'They spread a net for my feet. They dug a pit in front of me, and have fallen into it themselves.', 'तिनीहरूले मेरा खुट्टाको निम्ति जाल फिँजाए। तिनीहरूले मेरो सामु खाडल खने, र आफैँ त्यसमा परे।')]);

  scene('58:1-11,59:1-17,60:1-12', 'wild', { light: 'noon>dusk', props: 'dog@220,n=3,s=.8,in=2.95,out=5.95', cast: 'singer@0' }, [
    PS(58, 'Judges, do you judge fairly? No, in your hearts you plan what is wrong.', 'हे न्यायकर्ताहरू, के तिमीहरू ठीक न्याय गर्छौ? होइन, हृदयमा तिमीहरू गलत योजना बनाउँछौ।'),
    PS(58, 'They are like a snake that shuts its ears, and will not hear the charmer\'s music.', 'तिनीहरू कान थुन्ने सर्पजस्ता छन्, जसले सपेराको धुन सुन्दैन।'),
    ['It is an angry song. "Break the teeth in their mouths, God!" The people who sang it had been crushed, and they gave their anger to God instead of taking it in their own hands.', 'यो रिसको गीत हो। "हे परमेश्वर, तिनीहरूको मुखमै दाँत भाँच्नुहोस्!" यो गाउनेहरू थिचिएका थिए, र तिनीहरूले आफ्नो रिस आफ्नै हातमा नलिई परमेश्वरलाई दिए।'],
    PS(59, 'Save me from my enemies, my God. They lie in wait for my life.', 'हे मेरा परमेश्वर, मेरा शत्रुहरूबाट मलाई बचाउनुहोस्। तिनीहरू मेरो ज्यानका निम्ति ढुकेर बस्छन्।'),
    PS(59, 'It is not for any wrong of mine, LORD. Get up, and see!', 'हे परमप्रभु, यो मेरो कुनै दोषका कारण होइन। उठ्नुहोस्, र हेर्नुहोस्!'),
    PS(59, 'They come back at evening, howling like dogs, and go round the city. But I will sing of your strength. You have been my high tower.', 'तिनीहरू साँझ कुकुरझैँ भुक्दै फर्कन्छन्, र सहर घुम्छन्। तर म तपाईंको बलको गीत गाउनेछु। तपाईं मेरो अग्लो धरहरा हुनुहुन्छ।'),
    PS(60, 'You have shaken the land. Give us help, for human help is worthless.', 'तपाईंले देशलाई हल्लाउनुभयो। हामीलाई सहायता दिनुहोस्, किनकि मानिसको सहायता बेकम्मा छ।'),
    PS(60, 'God has spoken: "Gilead is mine, and Manasseh is mine. Moab is my washbasin, and over Edom I throw my shoe."', 'परमेश्वरले भन्नुभएको छ: "गिलाद मेरो हो, र मनश्शे मेरो हो। मोआब मेरो हात धुने भाँडो हो, र एदोममाथि म मेरो जुत्ता फ्याँक्छु।"'),
    PS(60, 'With God we will do brave things.', 'परमेश्वरसँग हामी बहादुर काम गर्नेछौँ।'), .6]);
});

part('A dry and weary land', 'सुक्खा र थकित देश', () => {
  scene('61:1-8,62:1-12', 'rocks', { light: 'dusk>night', props: 'rock@180,s=1.5 scales@-190,y=700,s=.9,in=1.95', cast: 'singer@0' }, [
    PS(61, 'From the end of the earth I call to you, when my heart is faint. Lead me to the rock that is higher than I.', 'मेरो हृदय शिथिल हुँदा म पृथ्वीको छेउबाट तपाईंलाई पुकार्छु। मभन्दा उच्च चट्टानमा मलाई लैजानुहोस्।'),
    PS(61, 'I will live in your tent for ever, and take shelter under your wings.', 'म सधैँ तपाईंको पालमा बस्नेछु, र तपाईंका पखेटामुनि शरण लिनेछु।'),
    PS(62, 'For God alone my soul waits in silence.', 'मेरो प्राण परमेश्वरलाई मात्र चुपचाप पर्खन्छ।'),
    PS(62, 'How long will you all attack one man, like a leaning wall? Trust in him at all times, you people. Pour out your hearts to him.', 'ढल्केको पर्खालजस्तो एक जना मानिसलाई तिमीहरू कहिलेसम्म आक्रमण गर्छौ? ए मानिसहरू हो, सधैँ उहाँमाथि भरोसा गर। आफ्नो हृदय उहाँको सामु खन्याओ।'),
    PS(62, 'Put people on the scales, high and low together, and they are lighter than a breath. Once God has spoken, twice I have heard it: power belongs to God, and so does love.', 'मानिसहरूलाई, ठूला र साना सँगै, तराजुमा राख, र तिनीहरू सासभन्दा हलुका हुन्छन्। परमेश्वरले एक पल्ट बोल्नुभयो, मैले दुई पल्ट सुनेँ: शक्ति परमेश्वरको हो, र प्रेम पनि।'),
    PS(62, 'If riches grow, do not set your heart on them.', 'धन बढ्यो भने त्यसमा मन नलगाओ।')]);

  scene('63:1-11,64:1-10', 'wild', { light: 'night>dawn', cast: 'singer@0', back: (k, t) => starry(t, 140, 1 - seg(k, 2, 2 + .8)) }, [
    PS(63, 'My soul thirsts for you, in a dry and weary land where there is no water. I think of you on my bed, in the watches of the night.', 'पानी नभएको सुक्खा र थकित भूमिमा मेरो प्राण तपाईंको निम्ति तिर्खाउँछ। ओछ्यानमा, रातका पहरहरूमा, म तपाईंलाई सम्झन्छु।'),
    PS(63, 'I have looked for you in the holy place, and seen your power and your glory.', 'मैले तपाईंलाई पवित्रस्थानमा खोजेको छु, र तपाईंको शक्ति र महिमा देखेको छु।'),
    PS(63, 'Your love is better than life. You have been my help, and I sing in the shadow of your wings. My soul holds on to you, and your right hand holds me up.', 'तपाईंको प्रेम जीवनभन्दा असल छ। तपाईं मेरो सहायक हुनुभयो, र म तपाईंका पखेटाको छायामा गाउँछु। मेरो प्राण तपाईंमा टाँसिन्छ, र तपाईंको दाहिने हातले मलाई सम्हाल्छ।'),
    PS(64, 'Hide me from those who sharpen their tongues like swords.', 'तरवारझैँ जिब्रो तिखार्नेहरूबाट मलाई लुकाउनुहोस्।'),
    PS(64, 'They say, "Who will see us?" The heart of a man is deep. But God will shoot his own arrow, and they will fall by their own tongues.', 'तिनीहरू भन्छन्, "हामीलाई कसले देख्ला?" मानिसको हृदय गहिरो हुन्छ। तर परमेश्वरले आफ्नै काँड हान्नुहुनेछ, र तिनीहरू आफ्नै जिब्रोले ढल्नेछन्।'),
    PS(64, 'Then everyone will fear, and tell what God has done.', 'अनि सबै डराउनेछन्, र परमेश्वरले के गर्नुभयो भनी बताउनेछन्।')]);

  scene('65:1-13,66:1-20', 'farm', { light: 'dawn>gold', props: 'sheep@280,n=6 sheaf@-220,n=2', cast: 'folkw@60,up singer@-20,up boy@120,up' }, [
    PS(65, 'Praise waits for you, God, in Zion. You hear prayer, and everyone will come to you.', 'हे परमेश्वर, सियोनमा प्रशंसाले तपाईंलाई पर्खन्छ। तपाईंले प्रार्थना सुन्नुहुन्छ, र सबै तपाईंकहाँ आउनेछन्।'),
    PS(65, 'You water the furrows, you soften them with showers. The hills are dressed in joy, and the valleys are covered with grain.', 'तपाईंले खेतका सियाहरू सिँच्नुहुन्छ, झरीले नरम पार्नुहुन्छ। पहाडहरू आनन्दले सजिन्छन्, र बेँसीहरू अन्नले ढाकिन्छन्।'),
    PS(65, 'You who still the roaring of the seas, and the noise of the peoples, you crown the year with your goodness.', 'समुद्रको गर्जन र जातिहरूको हल्ला शान्त पार्नुहुने, तपाईंले वर्षलाई आफ्नो भलाइको मुकुट पहिराउनुहुन्छ।'),
    PS(66, 'Come, and see what God has done. He turned the sea into dry land, and they went through the river on foot.', 'आओ, र परमेश्वरले के गर्नुभयो हेर। उहाँले समुद्रलाई सुक्खा भूमि बनाउनुभयो, र तिनीहरू नदी पैदलै तरे।'),
    PS(66, 'Come, and hear what he has done for me. We went through fire and through water, and you brought us out to a wide place.', 'आओ, र उहाँले मेरो निम्ति गर्नुभएको कुरा सुन। हामी आगो र पानी भएर गयौँ, र तपाईंले हामीलाई फराकिलो ठाउँमा निकाल्नुभयो।'),
    PS(66, 'If I had held on to evil in my heart, the Lord would not have listened. But God has listened.', 'मैले हृदयमा खराबी पालिराखेको भए, प्रभुले सुन्नुहुनेथिएन। तर परमेश्वरले सुन्नुभएको छ।')]);

  scene('67:1-7,68:1-35', 'mountain', { light: 'day>gold', props: 'crowd@320,kind=folk,n=14,in=2.95', cast: 'singer@-20,up folkw@70,up' }, [
    PS(67, 'Let all the peoples praise you, God. Let all the peoples praise you!', 'हे परमेश्वर, सबै जातिले तपाईंको प्रशंसा गरून्। सबै जातिले तपाईंको प्रशंसा गरून्!'),
    PS(67, 'Let your way be known on earth. The land has given its harvest. God, our own God, will bless us.', 'तपाईंको मार्ग पृथ्वीमा थाहा होस्। भूमिले आफ्नो उब्जनी दिएको छ। परमेश्वर, हाम्रै परमेश्वरले हामीलाई आशिष दिनुहुनेछ।'),
    PS(68, 'Let God rise up, and let his enemies be scattered, as smoke is driven away by the wind.', 'परमेश्वर उठ्नुहोस्, र उहाँका शत्रुहरू हावाले धुवाँ उडाएझैँ छरिऊन्।'),
    PS(68, 'A father of orphans, a defender of widows is God. He gives the lonely a home.', 'परमेश्वर अनाथहरूका बुबा, र विधवाहरूका रक्षक हुनुहुन्छ। उहाँले एक्लाहरूलाई घर दिनुहुन्छ।'),
    PS(68, 'Blessed be the Lord, who carries our burden every day. Sing to him who rides on the clouds. You marched through the desert, and the earth shook.', 'प्रभु धन्यका होऊन्, जसले हरेक दिन हाम्रो भारी बोक्नुहुन्छ। बादलमाथि सवार हुनुहुनेलाई गाओ। तपाईं मरुभूमि भएर हिँड्नुभयो, र पृथ्वी काँप्यो।'),
    PS(68, 'The singers go in front, and the players behind, and between them the girls with their tambourines.', 'गायकहरू अगि जान्छन्, बजाउनेहरू पछि, र बीचमा खैँजडी लिएका केटीहरू।')]);

  scene('69:1-36,70:1-5', 'sea', { light: 'storm>dusk', cast: 'oldsinger@0,y=690', rain: k => 1 - seg(k, 2 - 1, 2) }, [
    PS(69, 'Save me, God, for the waters have come up to my neck. I sink in deep mud. They gave me vinegar for my thirst.', 'हे परमेश्वर, मलाई बचाउनुहोस्, किनकि पानी मेरो घाँटीसम्म आइसक्यो। म गहिरो हिलोमा डुब्दै छु। तिनीहरूले मेरो तिर्खामा सिर्का दिए।', 'oldsinger'),
    PS(69, 'I am tired of calling out. My eyes grow dim with looking for my God.', 'म पुकार्दा-पुकार्दा थाकेको छु। मेरो परमेश्वरलाई हेर्दा-हेर्दा मेरा आँखा धमिला भएका छन्।', 'oldsinger'),
    PS(69, 'More than the hairs of my head are those who hate me without cause. I looked for someone to pity me, and found none. But the LORD hears the needy.', 'कारणविना मलाई घृणा गर्नेहरू मेरो टाउकोका रौँभन्दा धेरै छन्। मैले दया गर्ने कसैलाई खोजेँ, र भेट्टाइनँ। तर परमप्रभुले खाँचोमा परेकाहरूको सुन्नुहुन्छ।', 'oldsinger'),
    PS(69, 'I have become a stranger to my own brothers. The love of your house burns in me.', 'म आफ्नै दाजुभाइको निम्ति परदेशी भएको छु। तपाईंको भवनको प्रेम ममा जल्छ।', 'oldsinger'),
    PS(70, 'Hurry, God, to help me!', 'हे परमेश्वर, मलाई सहायता गर्न छिटो आउनुहोस्!', 'oldsinger'),
    PS(70, 'I am poor and needy. Come to me quickly, God. Do not be late!', 'म गरिब र खाँचोमा परेको छु। हे परमेश्वर, मकहाँ छिटो आउनुहोस्। ढिलो नगर्नुहोस्!', 'oldsinger')]);

  scene('71:1-24,72:1-20', 'hall', { light: 'dusk>gold', props: 'throne@170,in=2.95', cast: 'oldsinger@-30 boy@60 solomon@170,in=2.95' }, [
    PS(71, 'Do not throw me away when I am old and my strength is gone, until I have told your power to the next generation.', 'म वृद्ध हुँदा र मेरो बल सकिँदा मलाई नफाल्नुहोस्, अर्को पुस्तालाई तपाईंको शक्ति नसुनाउन्जेल।', 'oldsinger'),
    PS(71, 'Many look at me and wonder. But you are my strong shelter.', 'धेरैले मलाई हेरेर छक्क पर्छन्। तर तपाईं मेरो बलियो शरण हुनुहुन्छ।', 'oldsinger'),
    PS(71, 'You have been my hope since I was young. You held me from my birth. You will lift me up again from the depths.', 'मेरो जवानीदेखि तपाईं मेरो आशा हुनुहुन्छ। जन्मदेखि तपाईंले मलाई सम्हाल्नुभयो। तपाईंले मलाई गहिराइबाट फेरि उठाउनुहुनेछ।', 'oldsinger'),
    PS(72, 'May the king be like rain on mown grass. He will save the poor who cry out. Let the whole earth be filled with his glory. Amen, and amen.', 'राजा काटेको घाँसमाथि परेको झरीझैँ होऊन्। उनले पुकार गर्ने गरिबलाई बचाउनेछन्। सारा पृथ्वी उहाँको महिमाले भरियोस्। आमेन, आमेन।', 'oldsinger'),
    PS(72, 'May he live as long as the sun and the moon, and may good people bloom in his days.', 'सूर्य र चन्द्रमा रहुन्जेल उनी बाँचून्, र उनका दिनमा असल मानिस फुलून्।', 'oldsinger'),
    PS(72, 'May the mountains bring peace to the people. May kings bow before him, and may he pity the poor, for their blood is precious in his sight.', 'पहाडहरूले मानिसलाई शान्ति ल्याऊन्। राजाहरू उनको सामु निहुरिऊन्, र उनले गरिबमाथि दया गरून्, किनभने तिनको रगत उनको नजरमा अनमोल छ।', 'oldsinger'),
    ['"The prayers of David, the son of Jesse, are ended," it says. But more songs follow.', '"यिशैका छोरा दाऊदका प्रार्थना सकिए," यसो लेखिएको छ। तर अरू गीत आउँछन्।'], .6]);
});

part('By the ruins of the temple', 'मन्दिरको भग्नावशेषनेर', () => {
  scene('73:1-28', 'temple', { light: 'dusk>gold', props: 'harp@-100,s=.9', cast: 'asaph@-40 merchant@170,out=3.95' }, [
    PS(73, 'I almost slipped, for I envied the proud when I saw how well they live.', 'म झन्डै चिप्लिएँ, किनकि घमण्डीहरू कति राम्रो गरी बाँचेका छन् भन्ने देख्दा मलाई डाहा लाग्यो।', 'asaph'),
    PS(73, 'They have no pain. They wear pride like a necklace, and say, "How would God know?" So have I kept my heart clean for nothing?', 'तिनीहरूलाई पीडा छैन। तिनीहरू घमण्डलाई हारझैँ लगाउँछन्, र भन्छन्, "परमेश्वरले कसरी थाहा पाउनुहुन्छ?" के मैले व्यर्थमा आफ्नो हृदय शुद्ध राखेँ?', 'asaph'),
    PS(73, 'Then I went into the house of God. Whom have I in heaven but you? And there is nothing on earth that I want beside you.', 'त्यसपछि म परमेश्वरको भवनमा गएँ। स्वर्गमा तपाईंबाहेक मेरो को छ? अनि पृथ्वीमा मलाई तपाईंबाहेक केही चाहिँदैन।', 'asaph'),
    PS(73, 'When my heart was bitter, I was as stupid as an animal. Yet I am always with you. You hold my right hand.', 'मेरो हृदय तीतो हुँदा म पशुझैँ मूर्ख थिएँ। तैपनि म सधैँ तपाईंसँग छु। तपाईंले मेरो दाहिने हात समात्नुहुन्छ।', 'asaph'),
    PS(73, 'My flesh and my heart may fail, but God is the strength of my heart, and mine for ever.', 'मेरो शरीर र मेरो हृदय कमजोर होलान्, तर परमेश्वर मेरो हृदयको बल हुनुहुन्छ, र सदा मेरो हुनुहुन्छ।', 'asaph')]);

  scene('74:1-23,75:1-10,76:1-12', 'ruins', { light: 'dark>dawn', props: 'smoke@-250,s=1,out=2.95 cup@180,y=640,s=1.4,in=2.95,out=5.95', cast: 'asaph@0' }, [
    PS(74, 'They burned your house to the ground. How long, God, will the enemy mock?', 'तिनीहरूले तपाईंको भवन जलाएर भुइँमा मिलाए। हे परमेश्वर, शत्रुले कहिलेसम्म गिज्याउनेछ?', 'asaph'),
    PS(74, 'They came with axes, as if into a forest, and smashed all the carved wood.', 'तिनीहरू वनमा आएझैँ बन्चरो लिएर आए, र कुँदिएका सबै काठ फुटाए।', 'asaph'),
    PS(74, 'We see no signs any more. There is no prophet left. Yet the day is yours, and the night is yours. You made summer and winter. Remember your promise.', 'हामी अब कुनै चिन्ह देख्दैनौँ। कुनै अगमवक्ता बाँकी छैन। तैपनि दिन तपाईंकै हो, र रात तपाईंकै हो। गर्मी र जाडो तपाईंले बनाउनुभयो। आफ्नो प्रतिज्ञा सम्झनुहोस्।', 'asaph'),
    ['lord', '"When I choose the time, I will judge rightly. The earth may shake, but I hold its pillars firm."', '"म तोकिएको समय छान्दा ठीक न्याय गर्नेछु। पृथ्वी हल्लिए पनि, त्यसका खम्बा म नै थाम्छु।"', 'Psalm 75', 'भजन ७५'],
    PS(75, 'It is God who judges. He puts one down, and lifts up another. In his hand there is a cup of foaming wine.', 'न्याय गर्नुहुने परमेश्वर नै हुनुहुन्छ। उहाँले एउटालाई झार्नुहुन्छ, र अर्कोलाई उठाउनुहुन्छ। उहाँको हातमा फिँज उठेको दाखमद्यको कचौरा छ।', 'asaph'),
    PS(76, 'In Judah God is known, and his name is great in Israel. His tent is in Salem.', 'यहूदामा परमेश्वर चिनिनुहुन्छ, र इस्राएलमा उहाँको नाम महान् छ। उहाँको पाल सालेममा छ।', 'asaph'),
    PS(76, 'There he broke the flashing arrows, the shield and the sword. The horse and the rider fell into a deep sleep.', 'त्यहाँ उहाँले चम्कने काँड, ढाल र तरवार भाँच्नुभयो। घोडा र घोडचढी गहिरो निद्रामा परे।', 'asaph'),
    PS(76, 'The earth was afraid, and was still, when God rose up to save all the humble of the land.', 'देशका सबै नम्रलाई बचाउन परमेश्वर उठ्नुहुँदा, पृथ्वी डरायो, र चुप लाग्यो।', 'asaph')]);

  scene('77:1-20', 'shore', { light: 'night>dawn', props: 'lightning@240,in=2.95', cast: 'asaph@-20' }, [
    PS(77, 'I lie awake, and I cannot speak. Has God forgotten to be kind? Your path was through the sea, and your footprints were not seen.', 'म जागै बस्छु, र बोल्न सक्दिनँ। के परमेश्वरले दया गर्न बिर्सनुभयो? तपाईंको बाटो समुद्र भएर गयो, र तपाईंका पाइला देखिएनन्।', 'asaph'),
    PS(77, 'Then I said, I will remember what you did long ago. You led your people like a flock, by the hand of Moses and Aaron.', 'त्यसपछि मैले भनेँ, तपाईंले उहिले गर्नुभएका काम म सम्झनेछु। मोशा र हारूनको हातद्वारा तपाईंले आफ्ना मानिसलाई बगालझैँ डोर्याउनुभयो।', 'asaph'),
    PS(77, 'The waters saw you, God, and were afraid. The clouds poured down rain, and your thunder was in the whirlwind.', 'हे परमेश्वर, पानीले तपाईंलाई देख्यो, र डरायो। बादलले पानी खन्यायो, र तपाईंको गर्जन भुमरीमा थियो।', 'asaph')]);

  scene('78:1-72', 'shore', { light: 'night>gold', props: 'firepillar@240,s=.8', cast: 'asaph@-20 boy@90 girl@135' }, [
    PS(78, 'Listen, my people. I will tell old things, that we have heard and known, and we will not hide them from our children.', 'मेरा मानिसहरू, सुन। हामीले सुनेका र जानेका पुराना कुरा म बताउनेछु, र ती हामी आफ्ना छोराछोरीबाट लुकाउनेछैनौँ।', 'asaph'),
    PS(78, 'We will tell it to our children: how he split the sea and the rock, and rained down bread, and they forgot him again and again, and he remembered that they were only flesh.', 'हामी यो आफ्ना सन्तानलाई सुनाउनेछौँ: उहाँले कसरी समुद्र र चट्टान चिर्नुभयो, र रोटी बर्साउनुभयो, र तिनीहरूले उहाँलाई पटक-पटक बिर्से, र तिनीहरू मानिस मात्र हुन् भनी उहाँले सम्झनुभयो।', 'asaph'),
    PS(78, 'They ate, and were full, and their hearts turned proud. He sent flies and frogs, hail and locusts on Egypt, and led his own people out like sheep.', 'तिनीहरूले खाए, अघाए, र तिनीहरूको हृदय घमण्डी भयो। उहाँले मिश्रमाथि झिँगा र भ्यागुता, असिना र सलह पठाउनुभयो, र आफ्ना मानिसलाई भेडाझैँ निकालेर ल्याउनुभयो।', 'asaph'),
    PS(78, 'He chose David his servant, and took him from the sheep.', 'उहाँले आफ्नो दास दाऊदलाई चुन्नुभयो, र भेडाहरूबाट ल्याउनुभयो।', 'asaph'),
    PS(78, 'How often they made him sad in the desert! They said, "Can God set a table in the wilderness?"', 'मरुभूमिमा तिनीहरूले उहाँलाई कति पल्ट दुःखी बनाए! तिनीहरूले भने, "के परमेश्वरले उजाडमा टेबल लगाउन सक्नुहुन्छ?"', 'asaph'),
    PS(78, 'And David looked after them with an honest heart, and led them with skilful hands.', 'अनि दाऊदले इमानदार हृदयले तिनीहरूको हेरचाह गरे, र सिपालु हातले तिनीहरूलाई डोर्याए।', 'asaph')]);

  scene('79:1-13,80:1-19', 'ruins', { light: 'dusk>dawn', props: 'vine@200,s=1,in=2.95 smoke@-250,s=1', cast: 'asaph@0,sad' }, [
    PS(79, 'They have made Jerusalem a heap of ruins. Why should the nations say, "Where is their God?"', 'तिनीहरूले यरूशलेमलाई भग्नावशेषको थुप्रो बनाए। जातिहरूले "तिनीहरूका परमेश्वर कहाँ छन्?" किन भनून्?', 'asaph'),
    PS(79, 'They left the bodies of your servants for the birds, and there was no one to bury them.', 'तिनीहरूले तपाईंका सेवकका लाश चराहरूका निम्ति छोडे, र तिनलाई गाड्ने कोही थिएन।', 'asaph'),
    PS(79, 'Let the groaning of the prisoner come before you. We are your people, the sheep of your pasture.', 'कैदीको सुस्केरा तपाईंको सामु पुगोस्। हामी तपाईंका मानिस, तपाईंको खर्कका भेडा हौँ।', 'asaph'),
    PS(80, 'You brought a vine out of Egypt, and planted it. Now its walls are broken, and it is burned. Turn back to us, God, and let your face shine.', 'तपाईंले मिश्रबाट एउटा दाखको बोट ल्याएर रोप्नुभयो। अब त्यसका पर्खाल भत्केका छन्, र त्यो जलेको छ। हे परमेश्वर, हामीतिर फर्कनुहोस्, र आफ्नो मुहार चम्काउनुहोस्।', 'asaph'),
    PS(80, 'Its shade covered the mountains, and its branches reached the sea. Why did you break down its walls, so that everyone who goes by picks its fruit?', 'त्यसको छायाले पर्वतहरू ढाक्यो, र त्यसका हाँगा समुद्रसम्म पुगे। तपाईंले त्यसका पर्खाल किन भत्काउनुभयो, कि बाटो हिँड्ने सबैले त्यसको फल टिप्छन्?', 'asaph'),
    PS(80, 'You feed us with the bread of tears. Look down from heaven, and see, and take care of this vine.', 'तपाईंले हामीलाई आँसुको रोटी खुवाउनुहुन्छ। स्वर्गबाट हेर्नुहोस्, र देख्नुहोस्, र यो दाखको हेरचाह गर्नुहोस्।', 'asaph')]);

  scene('81:1-16,82:1-8,83:1-18', 'temple', { light: 'dawn>dusk', props: 'trumpet@-170,y=560,s=1.1,out=2.95 jar@150,y=716,out=2.95', cast: 'asaph@0 elder@120,in=2.95,out=4.95 elder@170,id=e2,in=2.95,out=4.95' }, [
    PS(81, 'Blow the trumpet at the new moon, on the day of our feast!', 'औँसीमा, हाम्रो चाडको दिनमा, तुरही फुक!'),
    ['lord', 'If only my people would listen! Open your mouth wide, and I will fill it.', 'मेरा मानिसले सुने हुन्थ्यो! आफ्नो मुख ठूलो गरी खोल, र म त्यो भर्नेछु।', 'Psalm 81', 'भजन ८१'],
    ['lord', 'I would feed you with the finest wheat, and with honey from the rock.', 'म तिमीहरूलाई असल गहुँ, र चट्टानबाट मह खुवाउनेथिएँ।', 'Psalm 81', 'भजन ८१'],
    PS(82, 'God stands among the judges. "Defend the weak and the orphan. Rescue the poor."', 'परमेश्वर न्यायकर्ताहरूका बीचमा उभिनुहुन्छ। "कमजोर र अनाथको रक्षा गर। गरिबलाई छुटाओ।"', 'asaph'),
    ['lord', 'I said, "You are gods, all of you sons of the Most High. Yet you will die like men."', 'मैले भनेँ, "तिमीहरू देवता हौ, सबै सर्वोच्चका छोरा हौ। तैपनि तिमीहरू मानिसझैँ मर्नेछौ।"', 'Psalm 82', 'भजन ८२'],
    PS(83, 'God, do not keep silent, for your enemies make plans against us.', 'हे परमेश्वर, चुप नरहनुहोस्, किनकि तपाईंका शत्रुहरू हाम्रो विरुद्धमा योजना बनाउँछन्।', 'asaph'),
    PS(83, 'Edom and Moab, Ammon and Amalek, Philistia and Tyre, and Assyria too, have all made one plan.', 'एदोम र मोआब, अम्मोन र अमालेक, पलिश्त र टुरोस, र अश्शूर पनि, सबैले एउटै योजना बनाएका छन्।', 'asaph'),
    PS(83, '"Come," they say, "let us wipe them out, so that the name of Israel is remembered no more." Make them like dust in the wind, my God, until they look for your name.', '"आओ," तिनीहरू भन्छन्, "तिनीहरूलाई मेटाइदिऔँ, र इस्राएलको नाउँ फेरि नसम्झियोस्।" हे मेरा परमेश्वर, तिनीहरूले तपाईंको नाउँ नखोजुन्जेल, तिनीहरूलाई बतासको धूलोझैँ बनाउनुहोस्।', 'asaph'), .6]);
});

part('Even the sparrow has a home', 'भँगेराले पनि घर पाएको छ', () => {
  scene('84:1-12,85:1-13', 'temple', { light: 'gold>day', props: 'dove@70,h=150,fly=1 dove@120,h=120,fly=1', cast: 'levite@-30' }, [
    PS(84, 'Even the sparrow has found a home, and the swallow a nest, near your altars. One day in your courts is better than a thousand elsewhere.', 'भँगेराले पनि घर, र गौँथलीले गुँड तपाईंका वेदीहरूको नजिक भेट्टाएको छ। तपाईंका चोकमा एक दिन अन्त हजार दिनभन्दा असल छ।', 'levite'),
    PS(84, 'My soul faints with longing for the courts of the LORD. They go from strength to strength, until each one stands before God.', 'परमप्रभुका चोकका निम्ति मेरो प्राण तृष्णाले मूर्छित हुन्छ। तिनीहरू बलमाथि बल पाउँदै जान्छन्, र हरेक परमेश्वरको सामु उभिन्छ।', 'levite'),
    PS(84, 'When they walk through the Valley of Weeping they make it a place of springs. I would rather stand at the door of my God\'s house than live in the tents of the wicked.', 'रुवाइको उपत्यका हुँदै जाँदा तिनीहरूले त्यसलाई मुहानहरूको ठाउँ बनाउँछन्। दुष्टहरूका पालमा बस्नुभन्दा म आफ्नो परमेश्वरको भवनको ढोकामा उभिन चाहन्छु।', 'levite'),
    PS(85, 'Love and faithfulness meet. Justice and peace kiss each other.', 'प्रेम र विश्वास भेटिन्छन्। न्याय र शान्तिले एकअर्कालाई चुम्बन गर्छन्।', 'levite'),
    PS(85, 'Will you not give us life again? I will listen to what God says, for he speaks peace to his people.', 'के तपाईं हामीलाई फेरि जीवन दिनुहुन्न? परमेश्वर के भन्नुहुन्छ म सुन्नेछु, किनभने उहाँ आफ्ना मानिसलाई शान्तिको कुरा गर्नुहुन्छ।', 'levite'),
    PS(85, 'Truth springs up from the earth, and goodness looks down from heaven.', 'सत्य पृथ्वीबाट उम्रन्छ, र भलाइ स्वर्गबाट तल हेर्छ।', 'levite')]);

  scene('86:1-17,87:1-7', 'jerusalem', { light: 'day>gold', props: 'well@180,in=2.95', cast: 'levite@-30 she@90,in=2.95 folk@150,in=2.95' }, [
    PS(86, 'Teach me your way, LORD. Give me a heart that is not divided.', 'हे परमप्रभु, मलाई आफ्नो मार्ग सिकाउनुहोस्। मलाई नबाँडिएको हृदय दिनुहोस्।', 'levite'),
    PS(86, 'Bow down your ear, LORD, and answer me, for I am poor. Make my heart glad.', 'हे परमप्रभु, आफ्नो कान थाप्नुहोस्, र मलाई जवाफ दिनुहोस्, किनभने म गरिब छु। मेरो हृदयलाई खुसी बनाउनुहोस्।', 'levite'),
    PS(86, 'You are good, and ready to forgive. All the nations you have made will come and bow before you.', 'तपाईं भलो हुनुहुन्छ, र क्षमा गर्न तयार। तपाईंले बनाउनुभएका सबै जातिहरू आएर तपाईंको सामु निहुरिनेछन्।', 'levite'),
    PS(87, 'Of Zion it will be said, "This one, and that one, was born there."', 'सियोनको विषयमा भनिनेछ, "यो र त्यो मानिस त्यहीँ जन्मे।"', 'she'),
    PS(87, 'I will name Egypt and Babylon among those who know me, Philistia too, and Tyre, and Cush. The singers and the dancers say, "All my springs are in you."', 'मलाई चिन्नेहरूमा म मिश्र र बेबिलोनको नाउँ लिनेछु, पलिश्त, टुरोस र कूशको पनि। गाउने र नाच्नेहरू भन्छन्, "मेरा सबै मूल तँमै छन्।"', 'she')]);

  scene('88:1-18', 'cave', { light: 'dusk>dark', cast: 'she@0,sad' }, [
    PS(88, 'I cry to you day and night. You have taken my friends from me, and darkness is my only companion.', 'म दिनरात तपाईंलाई पुकार्छु। तपाईंले मेरा मित्रहरूलाई मबाट टाढा लैजानुभयो, र अन्धकार मात्र मेरो साथी छ।', 'she'),
    PS(88, 'My soul is full of trouble. You have put me in the lowest pit. I am shut in, and I cannot get out.', 'मेरो प्राण कष्टले भरिएको छ। तपाईंले मलाई सबभन्दा तलको खाल्टोमा राख्नुभयो। म थुनिएको छु, र निस्कन सक्दिनँ।', 'she'),
    PS(88, 'Do the dead rise up and praise you? Why, LORD, do you turn your face from me?', 'के मरेकाहरू उठेर तपाईंको प्रशंसा गर्छन्? हे परमप्रभु, तपाईं किन मबाट आफ्नो मुख फर्काउनुहुन्छ?', 'she'),
    ['It is the darkest of the psalms, and it ends without an answer. It was kept, and sung, all the same.', 'यो भजनहरूमध्ये सबभन्दा अँध्यारो हो, र यो जवाफविना सकिन्छ। तैपनि यो जोगाइयो, र गाइयो।']]);

  scene('89:1-52', 'jerusalem', { light: 'gold>night', props: 'throne@160,s=.9', cast: 'levite@-30', back: (k, t) => starry(t, 90, seg(k, 2, 3)) }, [
    PS(89, 'I will sing of your love for ever. But where is it now, Lord, the love that you swore to David?', 'म सधैँभरि तपाईंको प्रेमको गीत गाउनेछु। तर हे प्रभु, दाऊदसँग शपथ खानुभएको त्यो प्रेम अहिले कहाँ छ?', 'levite'),
    PS(89, 'You rule the proud sea. When its waves rise, you quiet them. The heavens are yours, and the earth is yours.', 'तपाईंले घमण्डी समुद्रमाथि राज गर्नुहुन्छ। त्यसका छाल उठ्दा तपाईंले तिनलाई शान्त पार्नुहुन्छ। आकाश तपाईंको हो, र पृथ्वी तपाईंको हो।', 'levite'),
    PS(89, '"I have found David my servant. His throne will stand like the moon." But you have thrown his crown in the dust. How long, LORD?', '"मैले मेरो दास दाऊदलाई भेट्टाएको छु। उसको सिंहासन चन्द्रमाझैँ स्थिर रहनेछ।" तर तपाईंले उनको मुकुट धूलोमा फाल्नुभएको छ। हे परमप्रभु, कहिलेसम्म?', 'levite'),
    PS(89, 'Blessed be the LORD for ever. Amen, and amen.', 'परमप्रभु सदा धन्यका होऊन्। आमेन, र आमेन।', 'levite'), .6]);
});

part('A thousand years like one day', 'हजार वर्ष एक दिनजस्तै', () => {
  scene('90:1-17', 'mountain', { light: 'night>dawn', cast: 'moses@0', back: (k, t) => starry(t, 110, 1 - seg(k, 0.8, 1.8)) }, [
    ['One song carries the name of Moses, and it may be the oldest of them all.', 'एउटा गीतमा मोशाको नाउँ छ, र त्यो सबभन्दा पुरानो हुन सक्छ।'],
    PS(90, 'Lord, you have been our home in every generation. A thousand years are to you like yesterday. Teach us to count our days, so that our hearts grow wise.', 'हे प्रभु, हरेक पुस्तामा तपाईं हाम्रो वासस्थान हुनुभएको छ। हजार वर्ष तपाईंको निम्ति हिजोजस्तै हो। हाम्रो हृदय बुद्धिमान् होस् भनी हाम्रा दिन गन्न सिकाउनुहोस्।', 'moses'),
    PS(90, 'You see all our wrongs, even the secret ones, in the light of your face.', 'तपाईंले हाम्रा सबै अपराध, गुप्तका पनि, आफ्नो मुखको ज्योतिमा देख्नुहुन्छ।', 'moses'),
    PS(90, 'Before the mountains were born, from age to age, you are God. We are like grass that is new in the morning, and by evening it is dry.', 'पहाडहरू जन्मनुभन्दा अगि, युगदेखि युगसम्म, तपाईं परमेश्वर हुनुहुन्छ। हामी बिहान नयाँ पलाएको घाँसजस्ता हौँ, र साँझसम्म त्यो सुक्छ।', 'moses'),
    PS(90, 'The days of our years are seventy, or eighty if we are strong. Satisfy us in the morning with your love, and make us glad. Let the work of our hands last.', 'हाम्रो आयु सत्तरी वर्ष हो, वा बलियो भए असी। बिहानै हामीलाई आफ्नो प्रेमले तृप्त पार्नुहोस्, र हामीलाई आनन्दित बनाउनुहोस्। हाम्रा हातको काम टिकाइदिनुहोस्।', 'moses')]);

  scene('91:1-16,92:1-15', 'mountain', { light: 'dawn>gold', props: 'eagle@120,h=300,out=4.95 palm@220,s=1,in=4.95', cast: 'moses@0' }, [
    PS(91, 'He who lives in the shelter of the Most High will rest in the shadow of the Almighty. He will cover you with his feathers.', 'सर्वोच्चको शरणमा बस्ने सर्वशक्तिमान्को छायामा विश्राम गर्नेछ। उहाँले तिमीलाई आफ्ना प्वाँखले ढाक्नुहुनेछ।', 'moses'),
    PS(91, 'A thousand may fall at your side, and it will not come near you.', 'तिम्रो छेउमा हजार ढल्न सक्छन्, तर त्यो तिम्रो नजिक आउनेछैन।', 'moses'),
    PS(91, 'You will not fear the terror of the night, for he will give his angels charge over you, to carry you in their hands.', 'तिमी रातको त्राससँग डराउनेछैनौ, किनकि उहाँले आफ्ना दूतहरूलाई तिम्रो विषयमा आज्ञा दिनुहुनेछ, र तिनीहरूले तिमीलाई हातमा बोक्नेछन्।', 'moses'),
    ['lord', '"Because he loves me, I will save him," says the LORD. "I will be with him in trouble."', '"उसले मलाई प्रेम गरेकाले म उसलाई बचाउनेछु," परमप्रभु भन्नुहुन्छ। "सङ्कटमा म ऊसँग हुनेछु।"', 'Psalm 91', 'भजन ९१'],
    PS(91, 'You will walk on the lion and the snake.', 'तिमी सिंह र सर्पमाथि हिँड्नेछौ।', 'moses'),
    PS(92, 'It is good to give thanks in the morning, and to tell of your love at night. The good grow like a palm tree, and still bear fruit when they are old.', 'बिहान धन्यवाद दिनु, र राति तपाईंको प्रेम वर्णन गर्नु असल हो। धर्मी खजूरको रूखझैँ बढ्छ, र वृद्ध हुँदा पनि फल दिन्छ।', 'moses'),
    PS(92, 'How great are your works, LORD! Your thoughts are very deep.', 'हे परमप्रभु, तपाईंका काम कति महान् छन्! तपाईंका विचार साह्रै गहिरा छन्।', 'moses'),
    PS(92, 'The wicked come up like grass, but it is only for a while. You, LORD, are on high for ever.', 'दुष्टहरू घाँसझैँ उम्रन्छन्, तर केही समयका निम्ति मात्र। हे परमप्रभु, तपाईं सधैँ उच्चमा हुनुहुन्छ।', 'moses')]);

  scene('93:1-5,94:1-23', 'sea', { light: 'storm>day', cast: 'singer@-20,y=690' }, [
    PS(93, 'The LORD is king, mightier than the thunder of great waters.', 'परमप्रभु राजा हुनुहुन्छ, धेरै पानीको गर्जनभन्दा शक्तिशाली।'),
    PS(93, 'The floods have lifted up their voice, LORD. Your throne has stood from long ago.', 'हे परमप्रभु, बाढीहरूले आफ्नो सोर उचालेका छन्। तपाईंको सिंहासन उहिलेदेखि स्थिर छ।'),
    PS(94, 'He who made the ear, does he not hear? He who made the eye, does he not see?', 'कान बनाउनुहुनेले के सुन्नुहुन्न? आँखा बनाउनुहुनेले के देख्नुहुन्न?'),
    PS(94, 'They kill the widow and the stranger, and say, "The LORD does not see." When I thought my foot was slipping, your love held me up.', 'तिनीहरू विधवा र परदेशीलाई मार्छन्, र भन्छन्, "परमप्रभुले देख्नुहुन्न।" मेरो खुट्टा चिप्लिँदै छ भनी ठान्दा, तपाईंको प्रेमले मलाई सम्हाल्यो।'),
    PS(94, 'When worries crowd inside me, your comfort makes my soul glad.', 'मभित्र चिन्ताहरूको भिड लाग्दा तपाईंको सान्त्वनाले मेरो प्राणलाई खुसी बनाउँछ।')]);

  scene('95:1-11,96:1-13,97:1-12', 'field', { light: 'dawn>gold', props: 'tree@-270,s=1.2 flowers@100', cast: 'singer@0,up folkw@80,up boy@135,up girl@-80,up' }, [
    PS(95, 'Come, let us kneel before the LORD our maker. Today, if you hear his voice, do not harden your hearts.', 'आओ, हामी आफ्ना सृष्टिकर्ता परमप्रभुको सामु घुँडा टेकौँ। आज उहाँको आवाज सुन्यौ भने आफ्नो हृदय कठोर नबनाओ।'),
    PS(95, 'In his hand are the deep places of the earth, and the tops of the mountains. We are the sheep of his hand.', 'पृथ्वीका गहिरा ठाउँहरू र पहाडका टुप्पाहरू उहाँकै हातमा छन्। हामी उहाँको हातका भेडा हौँ।'),
    PS(95, 'Forty years I was sad over them, he says. Their hearts went astray, and they did not learn my ways.', 'चालीस वर्ष म तिनीहरूसँग दुःखी भएँ, उहाँ भन्नुहुन्छ। तिनीहरूको हृदय बरालियो, र तिनीहरूले मेरा बाटा सिकेनन्।'),
    PS(96, 'Sing to the LORD, all the earth! Let the sea roar, and let the field be glad!', 'हे सारा पृथ्वी, परमप्रभुको निम्ति गाओ! समुद्र गर्जोस्, र खेत रमाओस्!'),
    PS(96, 'All the gods of the peoples are idols. But the LORD made the heavens.', 'मानिसहरूका सबै देवता मूर्ति हुन्। तर परमप्रभुले आकाश बनाउनुभयो।'),
    PS(96, 'Tell his glory among the nations. Let the trees of the forest sing for joy, for he is coming to judge the world rightly.', 'जातिहरूमा उहाँको महिमा बताओ। वनका रूखहरूले आनन्दले गाऊन्, किनभने उहाँ संसारको ठीक न्याय गर्न आउँदै हुनुहुन्छ।'),
    PS(97, 'The LORD is king! Let the earth be glad. Clouds and darkness are round him, and his throne rests on what is right.', 'परमप्रभु राजा हुनुहुन्छ! पृथ्वी रमाओस्। बादल र अन्धकार उहाँको वरिपरि छन्, र उहाँको सिंहासन धार्मिकतामा अडेको छ।'),
    PS(97, 'Fire goes before him. His lightning lights up the world, and the earth sees it, and trembles.', 'उहाँको अगिअगि आगो जान्छ। उहाँको चट्याङले संसारलाई उज्यालो पार्छ, र पृथ्वीले त्यो देखेर काम्छ।'),
    PS(97, 'The mountains melt like wax before the LORD. Light is sown for the good, and gladness for the honest heart.', 'परमप्रभुको सामु पहाडहरू मैनझैँ पग्लन्छन्। असल मानिसका निम्ति ज्योति छरिएको छ, र सोझो हृदयका निम्ति आनन्द।')]);

  scene('98:1-9,99:1-9,100:1-5', 'temple', { light: 'day>gold', props: 'harp@-130,s=.9 trumpet@-190,y=560,s=1.1 sheep@290,n=6,in=4.95', cast: 'singer@0,up folk@100,up folkw@150,up' }, [
    PS(98, 'Sing to the LORD a new song! All the ends of the earth have seen how our God saves.', 'परमप्रभुका निम्ति नयाँ गीत गाओ! हाम्रा परमेश्वरले कसरी बचाउनुहुन्छ, पृथ्वीका सबै कुनाले देखेका छन्।'),
    PS(98, 'Sing to him with the harp, with trumpets, and with the sound of the ram\'s horn.', 'वीणा बजाएर, तुरही बजाएर, र भेडाको सिङको आवाजसँग उहाँको निम्ति गाओ।'),
    PS(98, 'Let the rivers clap their hands, and the hills sing together!', 'नदीहरूले ताली बजाऊन्, र पहाडहरूले सँगै गाऊन्!'),
    PS(99, 'He answered Moses, and Aaron, and Samuel. He is holy.', 'उहाँले मोशा, हारून र शमूएललाई जवाफ दिनुभयो। उहाँ पवित्र हुनुहुन्छ।'),
    PS(99, 'The King is strong, and he loves justice. You were a God who forgave them.', 'राजा शक्तिशाली हुनुहुन्छ, र उहाँ न्यायलाई प्रेम गर्नुहुन्छ। तपाईं तिनीहरूलाई क्षमा गर्नुहुने परमेश्वर हुनुहुन्थ्यो।'),
    PS(100, 'Shout for joy! It is he who made us, and we are his, his people, and the sheep of his pasture.', 'आनन्दले कराओ! उहाँले नै हामीलाई बनाउनुभयो, र हामी उहाँकै हौँ, उहाँका मानिस, र उहाँको खर्कका भेडा।'),
    PS(100, 'Come in through his gates with thanks. For the LORD is good. His love lasts for ever, and he is faithful from one generation to the next.', 'धन्यवाद दिँदै उहाँका ढोकाभित्र आओ। किनभने परमप्रभु भलो हुनुहुन्छ। उहाँको प्रेम सदा रहन्छ, र पुस्तादेखि पुस्तासम्म उहाँ विश्वासयोग्य हुनुहुन्छ।')]);

  scene('101:1-8,102:1-28', 'hall', { light: 'day>night', props: 'birds@180,y=300,n=1,in=2.95', cast: 'david@0' }, [
    PS(101, 'I will walk in my own house with an honest heart.', 'म आफ्नो घरमा सोझो हृदयले हिँड्नेछु।', 'david'),
    PS(101, 'I will not set any worthless thing before my eyes. No one who tells lies will live in my house.', 'म कुनै बेकामको कुरा आफ्ना आँखाअगि राख्नेछैनँ। झूट बोल्ने कोही मेरो घरमा बस्नेछैन।', 'david'),
    PS(101, 'My eyes will be on the faithful of the land, so that they may live with me.', 'मेरा आँखा देशका विश्वासीहरूमाथि हुनेछन्, ताकि तिनीहरू मसँग बसून्।', 'david'),
    PS(102, 'My days pass away like smoke. I forget to eat my bread.', 'मेरा दिन धुवाँझैँ बित्छन्। म आफ्नो रोटी खानै बिर्सन्छु।', 'david'),
    PS(102, 'I eat ashes like bread, and mix my drink with tears.', 'म रोटीझैँ खरानी खान्छु, र मेरो पिउने कुरामा आँसु मिसाउँछु।', 'david'),
    PS(102, 'I am like a lonely bird on a roof. The heavens will wear out like a coat, but you are the same, and your years never end.', 'म छानामाथिको एक्लो चराझैँ छु। आकाश लुगाझैँ पुरानो हुनेछ, तर तपाईं उही रहनुहुन्छ, र तपाईंका वर्षहरू कहिल्यै सकिँदैनन्।', 'david'),
    PS(102, 'You will rise up, and have pity on Zion. From heaven the LORD looked at the earth, to hear the groaning of the prisoners.', 'तपाईं उठ्नुहुनेछ, र सियोनमाथि दया गर्नुहुनेछ। कैदीहरूको सुस्केरा सुन्न परमप्रभुले स्वर्गबाट पृथ्वीलाई हेर्नुभयो।', 'david')]);

  scene('103:1-22', 'mountain', { light: 'dawn>gold', props: 'eagle@150,h=300 flowers@-180', cast: 'david@0,up' }, [
    PS(103, 'Bless the LORD, my soul. As far as the east is from the west, so far has he taken our sins from us. As a father pities his children, he pities us. He knows that we are dust.', 'हे मेरो प्राण, परमप्रभुको प्रशंसा गर्। पूर्व पश्चिमबाट जति टाढा छ, उहाँले हाम्रा पाप हामीबाट त्यति नै टाढा हटाउनुभएको छ। बुबाले आफ्ना छोराछोरीलाई दया गरेझैँ उहाँले हामीलाई दया गर्नुहुन्छ। हामी धूलो हौँ भनी उहाँलाई थाहा छ।', 'david'),
    PS(103, 'The LORD is full of pity, slow to anger, and rich in love. He will not be angry for ever.', 'परमप्रभु दयाले भरिपूर्ण, रिसाउनमा ढिलो, र प्रेममा धनी हुनुहुन्छ। उहाँ सधैँ रिसाउनुहुनेछैन।', 'david'),
    PS(103, 'He forgives all your sins, and heals all your sicknesses, so that your youth is renewed like the eagle\'s.', 'उहाँले तेरा सबै पाप क्षमा गर्नुहुन्छ, र तेरा सबै रोग निको पार्नुहुन्छ, र तेरो जवानी गरुडको जस्तै नयाँ हुन्छ।', 'david'),
    PS(103, 'Man\'s days are like grass. He blooms like a flower in the field, and the wind passes over it, and it is gone. But the love of the LORD is for ever.', 'मानिसका दिन घाँसजस्ता छन्। ऊ मैदानको फूलझैँ फुल्छ, र बतास त्यसमाथि बहन्छ, र त्यो रहँदैन। तर परमप्रभुको प्रेम सदासर्वदा रहन्छ।', 'david'),
    PS(103, 'Bless the LORD, you his angels, and everything that he has made!', 'ए उहाँका स्वर्गदूत, र उहाँले बनाउनुभएका सबै कुरा, परमप्रभुको प्रशंसा गर!', 'david')]);

  scene('104:1-35', 'wild', { light: 'dawn>night', props: 'donkey@-220,out=3.95 lion@200,in=3.95 deer@120,out=3.95 birds@0,y=300', cast: 'singer@0', back: (k, t) => starry(t, 90, seg(k, 2.8, 4.6)) }, [
    PS(104, 'You stretched out the heavens like a tent. You send springs into the valleys, and the wild donkeys drink. The birds sing among the branches.', 'तपाईंले आकाशलाई पालझैँ तन्काउनुभयो। तपाईंले बेँसीहरूमा मूल बगाउनुहुन्छ, र वनगधाहरूले पिउँछन्। चराहरू हाँगाहरूमा गाउँछन्।'),
    PS(104, 'You make grass for the cattle, and wine that makes the heart glad, and oil that makes the face shine, and bread that makes us strong.', 'तपाईंले गाईबस्तुका निम्ति घाँस, हृदयलाई खुसी बनाउने दाखमद्य, अनुहार चम्काउने तेल, र हामीलाई बलियो बनाउने रोटी दिनुहुन्छ।'),
    PS(104, 'You make the darkness, and the young lions roar for their food. The sun rises, and they lie down in their dens.', 'तपाईंले अँध्यारो ल्याउनुहुन्छ, र जवान सिंहहरू खानाको निम्ति गर्जन्छन्। सूर्य उदाउँछ, र ती आफ्ना ओडारमा पल्टन्छन्।'),
    PS(104, 'People go out to their work, until the evening. LORD, how many are the things you have made!', 'मानिसहरू साँझसम्म काम गर्न निस्कन्छन्। हे परमप्रभु, तपाईंले बनाउनुभएका कुरा कति धेरै छन्!'),
    PS(104, 'There is the sea, great and wide, and there Leviathan plays. They all look to you, and you open your hand.', 'त्यहाँ ठूलो र फराकिलो समुद्र छ, र त्यहाँ लिव्यातन् खेल्छ। ती सबैले तपाईंलाई हेर्छन्, र तपाईंले आफ्नो हात खोल्नुहुन्छ।'),
    PS(104, 'You send out your breath, and they are made, and you make the face of the ground new. I will sing to the LORD as long as I live.', 'तपाईंले आफ्नो सास पठाउनुहुन्छ, र तिनीहरू सृष्टि हुन्छन्, र तपाईंले भूमिको मुहार नयाँ बनाउनुहुन्छ। म बाँचुन्जेल परमप्रभुको गीत गाउनेछु।'), .6]);
});

part('Lost, and found, and sung about', 'हराएका, भेट्टाइएका र गाइएका', () => {
  scene('105:1-45,106:1-48', 'shore', { light: 'day>dusk', props: 'goldcalf@220,s=.8,in=2.95', cast: 'asaph@-60' }, [
    PS(105, 'He remembers his promise for a thousand generations. He called Abraham, he sent Joseph ahead, he brought his people out with singing.', 'उहाँले हजार पुस्तासम्म आफ्नो प्रतिज्ञा सम्झनुहुन्छ। उहाँले अब्राहामलाई बोलाउनुभयो, योसेफलाई अगि पठाउनुभयो, र आफ्ना मानिसलाई गाउँदै बाहिर ल्याउनुभयो।', 'asaph'),
    PS(105, 'When they were few, and strangers, and went from nation to nation, he let no one hurt them.', 'तिनीहरू थोरै, र परदेशी हुँदा, र एउटा जातिबाट अर्को जातिमा जाँदा, उहाँले कसैलाई तिनीहरूलाई दुःख दिन दिनुभएन।', 'asaph'),
    PS(105, 'The famine came, and Joseph was sold as a slave. His feet were hurt with chains. Then the plagues, the cloud and the fire, the quail and the bread, and water running in the desert like a river.', 'अनिकाल आयो, र योसेफ दास भएर बेचिए। उनका पाउ साङ्लाले दुखाए। त्यसपछि विपत्तिहरू, बादल र आगो, बट्टाई र रोटी, र मरुभूमिमा नदीझैँ बगेको पानी।', 'asaph'),
    PS(106, 'We have sinned, as our fathers did. They made a calf, and forgot the God who saved them. And still he heard their cry.', 'हामीले हाम्रा पुर्खाहरूले झैँ पाप गरेका छौँ। तिनीहरूले बाछो बनाए, र आफूलाई बचाउनुहुने परमेश्वरलाई बिर्से। तैपनि उहाँले तिनीहरूको पुकार सुन्नुभयो।', 'asaph'),
    PS(106, 'In their tents they complained, and in the desert they tested him. Moses stood in the gap before him, and turned away his anger.', 'आफ्ना पालमा तिनीहरूले गनगन गरे, र मरुभूमिमा उहाँलाई जाँचे। मोशा उहाँको सामु खाली ठाउँमा उभिए, र उहाँको रिस हटाए।', 'asaph'),
    PS(106, 'They even gave their sons and daughters to idols. Many times he saved them. Gather us from among the nations, LORD our God! Amen.', 'तिनीहरूले आफ्ना छोराछोरीसमेत मूर्तिहरूलाई चढाए। धेरै पल्ट उहाँले तिनीहरूलाई बचाउनुभयो। हे परमप्रभु हाम्रा परमेश्वर, जातिहरूबाट हामीलाई भेला पार्नुहोस्! आमेन।', 'asaph')]);

  scene('107:1-43', 'sea', { light: 'day>dawn', props: 'boat@160,y=716,s=.9', cast: 'asaph@-120,y=690', rain: k => seg(k, 2, 2.5) - seg(k, 3, 3.6) }, [
    PS(107, 'Some were lost in the desert, some sat in chains, some were sick, and some went down to the sea in ships. They cried to the LORD in their trouble.', 'कोही उजाड-स्थानमा हराए, कोही साङ्लोमा बसे, कोही बिरामी थिए, र कोही जहाजमा समुद्रमा गए। तिनीहरूले सङ्कटमा परमप्रभुलाई पुकारे।', 'asaph'),
    PS(107, 'The lost found a straight road to a city. The gates of bronze were broken for the prisoners. To the sick he sent his word, and healed them.', 'हराएकाहरूले सहरको सिधा बाटो पाए। कैदीहरूका निम्ति काँसाका ढोका फुटाइए। बिरामीहरूलाई उहाँले आफ्नो वचन पठाएर निको पार्नुभयो।', 'asaph'),
    PS(107, 'They went up to the sky, and down to the deep, and staggered like drunk men, and came to the end of all their skill.', 'तिनीहरू आकाशसम्म उचालिए, र गहिराइमा झरे, मातेका मानिसझैँ लरखराए, र तिनीहरूको सबै सीप सकियो।', 'asaph'),
    PS(107, 'He made the storm be still, and brought them to the harbour they longed for. Let them thank him for his love!', 'उहाँले आँधीलाई शान्त पार्नुभयो, र तिनीहरूले चाहेको बन्दरगाहमा पुर्याउनुभयो। तिनीहरूले उहाँको प्रेमको निम्ति धन्यवाद दिऊन्!', 'asaph'),
    PS(107, 'He turns the desert into pools of water. Whoever is wise will think about these things.', 'उहाँले मरुभूमिलाई पानीका तलाउ बनाउनुहुन्छ। बुद्धिमान् हुने जोकोहीले यी कुरामाथि विचार गर्नेछ।', 'asaph')]);

  scene('108:1-13,109:1-31', 'hills', { light: 'dawn>storm', props: 'harp@-130,s=.9', cast: 'singer@-20' }, [
    PS(108, 'My heart is ready, God. I will wake the dawn.', 'हे परमेश्वर, मेरो हृदय तयार छ। म बिहानीलाई जगाउनेछु।'),
    PS(108, 'Your love is higher than the heavens, and your truth reaches to the clouds.', 'तपाईंको प्रेम आकाशभन्दा अग्लो छ, र तपाईंको सत्यता बादलसम्म पुग्छ।'),
    PS(108, 'Who will bring me into the fortified city? Help us, God, for with you we will do brave things.', 'मलाई किल्लाबन्दी सहरमा कसले लैजानेछ? हे परमेश्वर, हामीलाई सहायता गर्नुहोस्, किनभने तपाईंसँग हामी वीर काम गर्नेछौँ।'),
    PS(109, 'They have spoken to me with lying tongues. I gave them love, and they gave me hatred.', 'तिनीहरूले झूटा जिब्रोले मसँग बोलेका छन्। मैले तिनीहरूलाई प्रेम दिएँ, र तिनीहरूले मलाई घृणा दिए।'),
    PS(109, 'They curse me, but you will bless. I am poor, and my heart is wounded.', 'तिनीहरूले मलाई सराप्छन्, तर तपाईंले आशिष् दिनुहुनेछ। म गरिब छु, र मेरो हृदय घाइते छ।'),
    ['This one holds some of the hardest words in all the psalms. A man who has been lied about asks for ruin to fall on his enemy, and even on his children. Then he leaves it with God.', 'यसमा भजनहरूमध्ये सबभन्दा कठोर केही कुरा छन्। झूटो आरोप लगाइएको मानिसले आफ्नो शत्रुमाथि, उसका सन्तानमाथि पनि, विनाश माग्छ। त्यसपछि ऊ यो परमेश्वरलाई छोडिदिन्छ।'],
    PS(109, 'He stands at the right hand of the poor, to save him.', 'गरिबलाई बचाउन उहाँ उसको दाहिनेपट्टि उभिनुहुन्छ।')]);

  scene('110:1-7,111:1-10', 'hall', { light: 'dusk>gold', props: 'throne@160 light@160,s=.8', cast: 'singer@-40' }, [
    PS(110, 'The LORD said to my lord, "Sit at my right hand. You are a priest for ever, like Melchizedek."', 'परमप्रभुले मेरा प्रभुलाई भन्नुभयो, "मेरो दाहिने हातपट्टि बस। तिमी मल्कीसेदेकझैँ सधैँको पुजारी हौ।"'),
    PS(110, 'The LORD will send out your rule from Zion. Your young men come to you like dew in the morning.', 'परमप्रभुले सियोनबाट तपाईंको शासन फैलाउनुहुनेछ। तपाईंका जवानहरू बिहानको शीतझैँ तपाईंकहाँ आउँछन्।'),
    PS(111, 'The fear of the LORD is the beginning of wisdom.', 'परमप्रभुको भय बुद्धिको सुरु हो।'),
    PS(111, 'Great are the works of the LORD. He gives food to those who fear him, and never forgets his promise.', 'परमप्रभुका काम महान् छन्। उहाँको डर मान्नेहरूलाई उहाँले आहार दिनुहुन्छ, र आफ्नो प्रतिज्ञा कहिल्यै बिर्सनुहुन्न।'),
    PS(111, 'He sent freedom to his people. Holy is his name.', 'उहाँले आफ्ना मानिसलाई छुटकारा पठाउनुभयो। उहाँको नाम पवित्र छ।')]);

  scene('112:1-10,113:1-9', 'street', { light: 'night>dawn', props: 'lamp@-150,y=560', cast: 'singer@-20 oldwoman@110,in=1.95,holds=baby:.9' }, [
    PS(112, 'The good man lends freely. Light rises for him in the dark.', 'असल मानिसले खुला मनले सापट दिन्छ। अँध्यारोमा उसको निम्ति ज्योति उदाउँछ।'),
    PS(112, 'He is not afraid of bad news. His heart is steady. He gives to the poor, and his goodness lasts for ever.', 'ऊ खराब खबरसँग डराउँदैन। उसको हृदय स्थिर हुन्छ। उसले गरिबहरूलाई दिन्छ, र उसको भलाइ सदा रहन्छ।'),
    PS(113, 'He lifts the poor from the dust, and gives the childless woman a home full of children.', 'उहाँले गरिबलाई धूलोबाट उठाउनुहुन्छ, र सन्तान नहुने स्त्रीलाई छोराछोरीले भरिएको घर दिनुहुन्छ।'),
    PS(113, 'From the rising of the sun to its setting, let the name of the LORD be praised. Who is like our God, who bends down to look?', 'सूर्य उदाएदेखि अस्ताउन्जेल परमप्रभुको नाउँको प्रशंसा होस्। हाम्रा परमेश्वरजस्तो को छ, जो हेर्न तल निहुरनुहुन्छ?')]);

  scene('114:1-8,115:1-18', 'mountain', { light: 'dawn>day', props: 'sheep@260,n=6,out=2.95 idol@220,s=.8,in=2.95', cast: 'levite@-20' }, [
    PS(114, 'When Israel came out of Egypt the sea looked, and fled. The mountains skipped like rams.', 'इस्राएल मिश्रबाट निस्कँदा समुद्रले देख्यो, र भाग्यो। पर्वतहरू भेडाझैँ उफ्रे।', 'levite'),
    PS(114, 'Why did you run, sea? Why did you turn back, Jordan?', 'ए समुद्र, तँ किन भागिस्? ए यर्दन, तँ किन फर्किस्?', 'levite'),
    PS(114, 'Tremble, earth, before the Lord, who turned the rock into a pool of water.', 'हे पृथ्वी, प्रभुको सामु काम्, जसले चट्टानलाई पानीको तलाउ बनाउनुभयो।', 'levite'),
    PS(115, 'Not to us, LORD, not to us, but to your name give glory. Their idols have mouths, but cannot speak.', 'हामीलाई होइन, हे परमप्रभु, हामीलाई होइन, तर तपाईंकै नाउँलाई महिमा होस्। तिनीहरूका मूर्तिका मुख छन्, तर बोल्न सक्दैनन्।', 'levite'),
    PS(115, 'They have eyes, but do not see. They have hands, but do not feel. Those who make them will be like them.', 'तिनका आँखा छन्, तर देख्दैनन्। तिनका हात छन्, तर छाम्दैनन्। तिनलाई बनाउनेहरू तिनीहरूजस्तै हुनेछन्।', 'levite'),
    PS(115, 'The heavens are the LORD\'s, but the earth he has given to people.', 'आकाश परमप्रभुको हो, तर पृथ्वी उहाँले मानिसहरूलाई दिनुभएको छ।', 'levite')]);

  scene('116:1-19,117:1-2,118:1-29', 'temple', { light: 'day>gold', props: 'altar@-230,s=.9,fire=1 stones@200,s=.9,in=6.95', cast: 'levite@-40,up folk@90,up folkw@150,up' }, [
    PS(116, 'I love the LORD, because he heard my voice.', 'म परमप्रभुलाई प्रेम गर्छु, किनभने उहाँले मेरो सोर सुन्नुभयो।', 'levite'),
    PS(116, 'Go back to your rest, my soul, for the LORD has been good to you. He took the tears from my eyes.', 'हे मेरो प्राण, आफ्नो विश्राममा फर्क, किनभने परमप्रभु तँप्रति असल हुनुभएको छ। उहाँले मेरा आँखाबाट आँसु हटाउनुभयो।', 'levite'),
    PS(116, 'The cords of death were round me, and I cried out. What can I give back to the LORD for all his kindness? Precious in his sight is the death of those who love him.', 'मृत्युका डोरीहरूले मलाई बेरेका थिए, र मैले पुकारेँ। परमप्रभुका सबै भलाइका निम्ति म उहाँलाई के फर्काउन सकूँ? उहाँलाई प्रेम गर्नेहरूको मृत्यु उहाँको नजरमा अनमोल छ।', 'levite'),
    PS(116, 'I will lift up the cup of salvation, and keep my promises to him in front of all his people.', 'म मुक्तिको कचौरा उठाउनेछु, र उहाँका सबै मानिसको सामु आफ्ना वाचा पूरा गर्नेछु।', 'levite'),
    PS(117, 'Praise the LORD, all you nations! For his love is great toward us.', 'हे सबै जाति हो, परमप्रभुको प्रशंसा गर! किनभने हामीप्रति उहाँको प्रेम महान् छ।', 'levite'),
    ['It is the shortest of them all, only two verses long.', 'यो सबैमा छोटो हो, दुई पदको मात्र।'],
    PS(118, 'In my trouble I called to the LORD, and he answered me, and set me free. It is better to trust in the LORD than in princes.', 'मेरो कष्टमा मैले परमप्रभुलाई पुकारेँ, र उहाँले जवाफ दिएर मलाई छुटाउनुभयो। राजकुमारहरूमाथि भन्दा परमप्रभुमाथि भरोसा गर्नु असल हो।', 'levite'),
    PS(118, 'The stone that the builders threw away has become the cornerstone. This is the day that the LORD has made. Let us be glad in it!', 'डकर्मीहरूले फालेको ढुङ्गा नै कुने-ढुङ्गा भएको छ। यो परमप्रभुले बनाउनुभएको दिन हो। हामी यसमा रमाऔँ!', 'levite'),
    PS(118, 'All nations stood around me like bees. They burned out like a fire of thorns.', 'सबै जातिले मौरीझैँ मलाई घेरे। तिनीहरू काँढाको आगोझैँ निभे।', 'levite'),
    PS(118, 'I was pushed hard, so that I was falling, and the LORD helped me. Blessed is he who comes in the name of the LORD.', 'मलाई जोडले धकेलियो, र म लड्नै लागेँ, र परमप्रभुले मलाई सहायता गर्नुभयो। परमप्रभुको नाउँमा आउने धन्यको हो।', 'levite'), .6]);
});

part('The long road up', 'माथि उक्लने लामो बाटो', () => {
  scene('119:1-176', 'room', { light: 'night>dawn', props: 'lamp@-130,y=560,s=1.2 scroll@30,y=620,s=1.1', cast: 'man3@-40' }, [
    ['The longest song of all has a hundred and seventy-six verses, eight for every letter of the Hebrew alphabet, and nearly all of them love the word of God.', 'सबैभन्दा लामो गीतमा एक सय छयहत्तर पद छन्, हिब्रू वर्णमालाको हरेक अक्षरमा आठ, र झन्डै ती सबैले परमेश्वरको वचनलाई प्रेम गर्छन्।'],
    PS(119, 'I run in the way of your commandments, for you have made my heart wide. Turn my eyes away from things that are worth nothing.', 'म तपाईंका आज्ञाको बाटोमा दौडन्छु, किनभने तपाईंले मेरो हृदय फराकिलो बनाउनुभयो। बेकामका कुराबाट मेरा आँखा हटाउनुहोस्।', 'man3'),
    PS(119, 'How can a young man keep his way clean? By living by your word. I have hidden it in my heart. Open my eyes, so that I may see wonderful things.', 'जवान मानिसले आफ्नो बाटो कसरी शुद्ध राख्ने? तपाईंको वचनअनुसार चलेर। मैले त्यो आफ्नो हृदयमा लुकाएको छु। अचम्मका कुरा देख्न मेरा आँखा खोलिदिनुहोस्।', 'man3'),
    PS(119, 'The proud have covered me with lies. I have become like a wineskin dried in the smoke. Still I do not forget your laws.', 'घमण्डीहरूले मलाई झूटले ढाकेका छन्। म धुवाँमा सुकेको मशकजस्तै भएको छु। तैपनि म तपाईंका नियम बिर्सन्नँ।', 'man3'),
    PS(119, 'I am a stranger on the earth. It was good for me that I suffered, for so I learned your ways. Your hands made me. Help me to understand.', 'म पृथ्वीमा परदेशी हुँ। मैले दुःख पाएको मेरा निम्ति असल भयो, किनभने यसरी मैले तपाईंका मार्ग सिकेँ। तपाईंका हातले मलाई बनाए। बुझ्न मलाई सहायता गर्नुहोस्।', 'man3'),
    PS(119, 'I know more than all my teachers, because I think about your words. The opening of your words gives light.', 'म आफ्ना सबै शिक्षकभन्दा बढी जान्दछु, किनभने म तपाईंका वचनमाथि विचार गर्छु। तपाईंका वचन खुल्दा उज्यालो हुन्छ।', 'man3'),
    PS(119, 'How sweet are your words, sweeter than honey! Your word is a lamp to my feet, and a light for my path.', 'तपाईंका वचन कति मिठा छन्, महभन्दा मिठा! तपाईंको वचन मेरा पाउको निम्ति बत्ती, र मेरो बाटोको निम्ति उज्यालो हो।', 'man3'),
    PS(119, 'Princes hunt me for no reason. But I am as glad at your word as one who finds great treasure.', 'राजकुमारहरूले विनाकारण मलाई लखेट्छन्। तर ठूलो धन भेट्टाउनेझैँ म तपाईंको वचनमा खुसी छु।', 'man3'),
    PS(119, 'For ever, LORD, your word stands firm in the heavens. At midnight I get up to thank you. Seven times a day I praise you. Great peace have those who love your law.', 'हे परमप्रभु, तपाईंको वचन सदा आकाशमा स्थिर छ। मध्यरातमा म तपाईंलाई धन्यवाद दिन उठ्छु। दिनमा सात पल्ट म तपाईंको प्रशंसा गर्छु। तपाईंको व्यवस्थालाई प्रेम गर्नेहरूलाई ठूलो शान्ति हुन्छ।', 'man3'),
    PS(119, 'I have gone astray like a lost sheep. Look for me.', 'म हराएको भेडाझैँ बहकेको छु। मलाई खोज्नुहोस्।', 'man3')]);

  scene('120:1-7,121:1-8,122:1-9', 'road', { light: 'dawn>day', props: 'donkey@-170,s=.9', cast: 'man1@-30 woman2@40 boy@95 girl@135 old@-100' }, [
    ['The next fifteen were sung on the road, by families climbing up to Jerusalem for the feasts.', 'अबका पन्ध्र गीत चाडको निम्ति यरूशलेम उक्लने परिवारहरूले बाटोमा गाउँथे।'],
    PS(120, 'I have lived too long among those who hate peace. I am for peace, but when I speak, they are for war.', 'म शान्तिलाई घृणा गर्नेहरूका माझमा धेरै बसेँ। म शान्ति चाहन्छु, तर म बोल्दा तिनीहरू युद्ध चाहन्छन्।', 'man1'),
    PS(120, 'Save me from lying lips, LORD.', 'हे परमप्रभु, झूट बोल्ने ओठबाट मलाई बचाउनुहोस्।', 'man1'),
    PS(121, 'I lift up my eyes to the hills. Where will my help come from? It comes from the LORD, who made heaven and earth.', 'म आफ्ना आँखा पर्वतहरूतिर उठाउँछु। मेरो सहायता कहाँबाट आउनेछ? त्यो आकाश र पृथ्वी बनाउनुहुने परमप्रभुबाट आउँछ।', 'man1'),
    PS(121, 'He who keeps you will not sleep. The sun will not strike you by day, or the moon by night. The LORD will keep your going out and your coming in.', 'तिमीलाई जोगाउनुहुने निदाउनुहुनेछैन। दिनमा घामले, वा रातमा जूनले तिमीलाई हिर्काउनेछैन। परमप्रभुले तिमी बाहिर जाँदा र भित्र आउँदा जोगाउनुहुनेछ।', 'man1'),
    PS(122, 'I was glad when they said to me, "Let us go to the house of the LORD."', '"परमप्रभुको भवनमा जाऔँ" भनी तिनीहरूले भन्दा म खुसी भएँ।', 'woman2'),
    PS(122, 'Our feet are standing in your gates, Jerusalem. Pray for the peace of Jerusalem.', 'हे यरूशलेम, हाम्रा पाउ तेरा ढोकामा उभिएका छन्। यरूशलेमको शान्तिका निम्ति प्रार्थना गर।', 'woman2'),
    PS(122, 'Peace be inside your walls. For the sake of my brothers and my friends I will say, "Peace be in you."', 'तेरा पर्खालभित्र शान्ति होस्। आफ्ना दाजुभाइ र साथीका खातिर म भन्नेछु, "तँमा शान्ति होस्।"', 'woman2')]);

  scene('123:1-4,124:1-8,125:1-5', 'hills', { light: 'day>gold', props: 'birds@160,y=300,n=3,in=1.95,out=4.95', cast: 'man1@-30 woman2@40 boy@95 girl@135 old@-100' }, [
    PS(123, 'I lift up my eyes to you, as a servant looks to the hand of the master.', 'दासले मालिकको हाततिर हेरेझैँ म आफ्ना आँखा तपाईंतिर उठाउँछु।', 'woman2'),
    PS(123, 'Have pity on us, LORD, for we have had more than enough of the scorn of the proud.', 'हे परमप्रभु, हामीमाथि दया गर्नुहोस्, किनभने घमण्डीहरूको हेलाले हामी अघाइसकेका छौँ।', 'woman2'),
    PS(124, 'If the LORD had not been on our side, the flood would have swept us away. We have escaped like a bird from the trap.', 'परमप्रभु हाम्रो पक्षमा नहुनुभएको भए, बाढीले हामीलाई बगाएर लैजानेथियो। हामी पासोबाट चराझैँ उम्केका छौँ।', 'man1'),
    PS(124, 'They would have swallowed us alive. Blessed be the LORD, who did not give us to their teeth!', 'तिनीहरूले हामीलाई जिउँदै निल्ने थिए। हामीलाई तिनीहरूका दाँतमा नदिनुहुने परमप्रभु धन्य होऊन्!', 'man1'),
    PS(124, 'The snare is broken, and we are free. Our help is in the name of the LORD, who made heaven and earth.', 'पासो चुँडियो, र हामी स्वतन्त्र छौँ। हाम्रो सहायता आकाश र पृथ्वी बनाउनुहुने परमप्रभुको नाउँमा छ।', 'man1'),
    PS(125, 'As the mountains are round Jerusalem, so the LORD is round his people.', 'यरूशलेमको वरिपरि पर्वतहरू भएझैँ परमप्रभु आफ्ना मानिसको वरिपरि हुनुहुन्छ।', 'man1'),
    PS(125, 'The rod of the wicked will not stay over the land of the good. Peace be on Israel.', 'दुष्टको लट्ठी असल मानिसहरूको भूमिमाथि रहिरहनेछैन। इस्राएलमाथि शान्ति होस्।', 'man1')]);

  scene('126:1-6,127:1-5,128:1-6', 'farm', { light: 'dawn>gold', props: 'sheaf@230,n=3 table@150,w=130,in=5.95 olive@-250,s=.9', cast: 'man1@-30 woman2@40 boy@95 girl@140 old@-100' }, [
    PS(126, 'When the LORD brought us home, we were like people in a dream. Those who sow in tears will reap with songs of joy.', 'परमप्रभुले हामीलाई घर ल्याउनुहुँदा हामी सपना देख्नेहरूजस्ता थियौँ। आँसु झार्दै बीउ छर्नेहरूले आनन्दको गीत गाउँदै कटनी गर्नेछन्।', 'woman2'),
    PS(126, 'Then our mouth was filled with laughter. "The LORD has done great things for them," said the nations.', 'त्यसबेला हाम्रो मुख हाँसोले भरियो। "परमप्रभुले तिनीहरूका निम्ति ठूला काम गर्नुभएको छ," जातिहरूले भने।', 'woman2'),
    PS(126, 'He who goes out crying, carrying his bag of seed, will come home singing, carrying his sheaves.', 'रुँदै आफ्नो बीउको झोला बोकेर जाने मानिस गाउँदै आफ्ना बिटा बोकेर घर आउनेछ।', 'woman2'),
    PS(127, 'Unless the LORD builds the house, the builders work for nothing.', 'परमप्रभुले घर नबनाउनुभएसम्म बनाउनेहरूको परिश्रम व्यर्थ हुन्छ।', 'old'),
    PS(127, 'Unless the LORD guards the city, the guard stays awake for nothing.', 'परमप्रभुले सहरको पहरा दिनुभएन भने, पहरेदार व्यर्थै जागा रहन्छ।', 'old'),
    PS(127, 'He gives sleep to those he loves. Children are a gift from the LORD, like arrows in the hand of a strong man.', 'आफूले प्रेम गर्नेहरूलाई उहाँले निद्रा दिनुहुन्छ। छोराछोरी परमप्रभुका वरदान हुन्, बलियो मानिसका हातका काँडजस्ता।', 'old'),
    PS(128, 'You will eat the work of your own hands. Your wife will be like a fruitful vine, and your children like olive shoots round your table.', 'तिमीले आफ्नै हातको कमाइ खानेछौ। तिम्री पत्नी फल्ने दाखको बोटझैँ, र तिम्रा छोराछोरी टेबलको वरिपरि जैतूनका टुसाझैँ हुनेछन्।', 'old'),
    PS(128, 'May you see your children\'s children.', 'तिमीले आफ्ना छोराछोरीका छोराछोरी देख्न पाऊ।', 'old')]);

  scene('129:1-8,130:1-8,131:1-3', 'road', { light: 'dusk>night', props: 'lamp@-200,y=560,in=1.95', cast: 'man1@-30 woman2@40,holds=baby:1 boy@95 old@-100', back: (k, t) => starry(t, 90, seg(k, 2, 2 + 1)) }, [
    PS(129, 'They ploughed long furrows on my back. But the LORD is just, and he has cut the cords of the wicked.', 'तिनीहरूले मेरो ढाडमा लामा सियो जोते। तर परमप्रभु न्यायी हुनुहुन्छ, र उहाँले दुष्टका डोरी काट्नुभएको छ।', 'old'),
    PS(129, 'Those who hate Zion will be like grass on the rooftops, that dries up before it grows.', 'सियोनलाई घृणा गर्नेहरू छानामाथिको घाँसजस्ता हुनेछन्, जो बढ्नुअगि नै सुक्छ।', 'old'),
    PS(130, 'Out of the depths I cry to you. My soul waits for the Lord, more than watchmen wait for the morning.', 'गहिराइबाट म तपाईंलाई पुकार्छु। पहरेदारले बिहान पर्खेभन्दा बढी मेरो प्राणले प्रभुलाई पर्खन्छ।', 'man1'),
    PS(130, 'If you kept count of sins, LORD, who could stand? But with you there is forgiveness.', 'हे परमप्रभु, तपाईंले पापको हिसाब राख्नुभयो भने, को खडा हुन सक्छ? तर तपाईंसँग क्षमा छ।', 'man1'),
    PS(130, 'Israel, hope in the LORD. With him there is love, and he will set you free.', 'ए इस्राएल, परमप्रभुमा आशा राख। उहाँसँग प्रेम छ, र उहाँले तिमीलाई छुटाउनुहुनेछ।', 'man1'),
    PS(131, 'I have quieted my soul, like a small child in its mother\'s arms.', 'मैले आफ्नो प्राणलाई आमाको काखको सानो बालकझैँ शान्त पारेको छु।', 'woman2'),
    PS(131, 'My heart is not proud, LORD. I do not busy myself with things too great for me.', 'हे परमप्रभु, मेरो हृदय घमण्डी छैन। म मभन्दा अति ठूला कुरामा लाग्दिनँ।', 'woman2')]);

  scene('132:1-18,133:1-3,134:1-3', 'jerusalem', { light: 'dusk>night', props: 'lamp@-200,y=560 lamp@200,y=560 covenant@150,s=.7,out=2.95', cast: 'man1@-30 woman2@40 boy@95 old@-100 levite@190,in=4.95', back: (k, t) => starry(t, 80, seg(k, 3, 5)) }, [
    PS(132, 'David swore he would not sleep until he had found a place for the LORD.', 'परमप्रभुको निम्ति ठाउँ नभेट्टाउन्जेल निदाउनेछैनँ भनी दाऊदले शपथ खाए।', 'old'),
    PS(132, '"We heard of it in Ephrathah," they said. "We found it in the fields of Jaar. Let us go in, and bow down at his footstool."', '"हामीले एफ्राताहमा यसबारे सुन्यौँ," तिनीहरूले भने। "हामीले याआरका मैदानमा यसलाई भेट्टायौँ। आओ, भित्र जाऔँ, र उहाँको पाउदानमा निहुरिऔँ।"', 'old'),
    ['lord', '"This is where I will rest," says the LORD of Zion. "I will give her poor people plenty of bread."', '"म विश्राम गर्ने ठाउँ यही हो," परमप्रभु सियोनको विषयमा भन्नुहुन्छ। "म त्यसका गरिबहरूलाई प्रशस्त रोटी दिनेछु।"', 'Psalm 132', 'भजन १३२'],
    PS(133, 'How good it is when brothers live together in peace! It is like the dew of Hermon.', 'दाजुभाइ मिलेर बस्नु कति असल छ! त्यो हेर्मोनको शीतजस्तै हो।', 'man1'),
    PS(133, 'There the LORD gives his blessing, life for ever.', 'त्यहाँ परमप्रभुले आफ्नो आशिष दिनुहुन्छ, सदाको जीवन।', 'man1'),
    PS(134, 'Bless the LORD, you who stand in his house by night.', 'राति परमप्रभुको भवनमा उभिने तिमीहरू, उहाँको प्रशंसा गर।', 'levite'),
    PS(134, 'May the LORD, who made heaven and earth, bless you from Zion. And the road songs end.', 'आकाश र पृथ्वी बनाउनुहुने परमप्रभुले सियोनबाट तिमीलाई आशिष दिऊन्। अनि बाटोका गीतहरू सकिन्छन्।', 'levite'), .6]);
});

part('Let everything that breathes', 'सास फेर्ने हरेकले', () => {
  scene('135:1-21,136:1-26', 'temple', { light: 'dawn>day', props: 'harp@-120,s=.9 crowd@340,kind=folk,n=14', cast: 'levite@-60,up levite@60,id=l2,up' }, [
    PS(135, 'Praise the LORD, for he is good. The idols of the nations are silver and gold, and there is no breath in their mouths.', 'परमप्रभुको प्रशंसा गर, किनभने उहाँ भलो हुनुहुन्छ। जातिहरूका मूर्ति चाँदी र सुन हुन्, र तिनका मुखमा सास छैन।', 'levite'),
    PS(135, 'Whatever the LORD pleases, he does, in heaven and on earth, in the seas and in the deep. He makes the lightning for the rain.', 'परमप्रभुलाई जे मन लाग्छ, उहाँले स्वर्ग र पृथ्वीमा, समुद्र र गहिराइमा गर्नुहुन्छ। वर्षाका निम्ति उहाँले बिजुली बनाउनुहुन्छ।', 'levite'),
    PS(135, 'He struck Egypt, and brought down great kings, Sihon and Og, and gave their land to Israel.', 'उहाँले मिश्रलाई हान्नुभयो, सीहोन र ओग जस्ता ठूला राजालाई ढाल्नुभयो, र तिनीहरूको देश इस्राएललाई दिनुभयो।', 'levite'),
    PS(136, 'Give thanks to the God of gods, for his love lasts for ever. Give thanks to the Lord of lords, for his love lasts for ever.', 'देवहरूका परमेश्वरलाई धन्यवाद देओ, किनभने उहाँको प्रेम सदा रहन्छ। प्रभुहरूका प्रभुलाई धन्यवाद देओ, किनभने उहाँको प्रेम सदा रहन्छ।', 'levite'),
    PS(136, 'He alone does great wonders, for his love lasts for ever. He led his people through the desert, for his love lasts for ever.', 'उहाँले मात्र ठूला अचम्म गर्नुहुन्छ, किनभने उहाँको प्रेम सधैँ रहन्छ। उहाँले आफ्ना मानिसलाई मरुभूमि हुँदै डोर्याउनुभयो, किनभने उहाँको प्रेम सधैँ रहन्छ।', 'levite'),
    PS(136, 'He made the sun to rule the day, and split the Red Sea in two. He remembered us when we were low. And after every line, twenty-six times, all the people answer: his love lasts for ever.', 'उहाँले दिनमाथि शासन गर्न घाम बनाउनुभयो, र लाल समुद्रलाई दुई भाग पार्नुभयो। हामी तल परेका बेला उहाँले हामीलाई सम्झनुभयो। अनि हरेक हरफपछि, छब्बीस पल्ट, सबै मानिसले जवाफ दिन्छन्: उहाँको प्रेम सदा रहन्छ।', 'levite')]);

  scene('137:1-9', 'babylon', { light: 'dusk>night', props: 'harp@120,s=.9 reeds@-260', cast: 'levite@-20,sad,sit woman3@60,sad,sit babylonian@220' }, [
    PS(137, 'By the rivers of Babylon we sat down and wept, when we remembered Zion. We hung our harps on the trees.', 'सियोनलाई सम्झँदा हामी बेबिलोनका नदीहरूको छेउमा बसेर रोयौँ। हामीले आफ्ना वीणा रूखहरूमा झुन्ड्यायौँ।', 'levite'),
    PS(137, 'The men who had taken us away asked for a song. "Sing us one of the songs of Zion!"', 'हामीलाई बन्दी बनाउनेहरूले गीत मागे। "हामीलाई सियोनको एउटा गीत गाओ!"', 'levite'),
    PS(137, 'How can we sing the LORD\'s song in a foreign land?', 'परदेशमा हामी परमप्रभुको गीत कसरी गाऔँ?', 'levite'),
    PS(137, 'If I forget you, Jerusalem, let my right hand forget its skill.', 'हे यरूशलेम, म तँलाई बिर्सेँ भने, मेरो दाहिने हातले आफ्नो सीप बिर्सोस्।', 'levite'),
    ['It ends in a cry for revenge so bitter that it is hard to read.', 'यो बदलाको यति तीतो पुकारमा सकिन्छ कि पढ्नै कठिन छ।']]);

  scene('138:1-8,139:1-24', 'deep', { light: 'night>dawn', props: 'dove@60,h=200,fly=1,in=2.95', cast: 'singer@0', back: (k, t) => starry(t, 180, 1 - seg(k, 2 + 2, 2 + 3)) }, [
    PS(138, 'The LORD will finish what he has begun in me.', 'ममा सुरु गर्नुभएको कुरा परमप्रभुले पूरा गर्नुहुनेछ।'),
    PS(138, 'On the day I called, you answered me. Though the LORD is high, he looks after the lowly.', 'मैले पुकारेको दिन तपाईंले मलाई जवाफ दिनुभयो। परमप्रभु उच्च हुनुहुन्छ, तैपनि उहाँले नम्रहरूलाई हेर्नुहुन्छ।'),
    PS(138, 'Though I walk in the middle of trouble, you will keep me alive.', 'म कष्टको बीचमा हिँडे पनि तपाईंले मलाई जीवित राख्नुहुनेछ।'),
    PS(139, 'LORD, you have searched me, and you know me. You know when I sit and when I rise. Before a word is on my tongue you know it.', 'हे परमप्रभु, तपाईंले मलाई जाँच्नुभएको छ, र चिन्नुहुन्छ। म कहिले बस्छु र उठ्छु तपाईंलाई थाहा छ। मेरो जिब्रोमा शब्द आउनुअगि नै तपाईं जान्नुहुन्छ।'),
    PS(139, 'You are behind me and before me, and you have laid your hand on me. Where could I go from your Spirit?', 'तपाईं मेरो अगि र पछि हुनुहुन्छ, र आफ्नो हात ममाथि राख्नुभएको छ। तपाईंको आत्माबाट म कहाँ जान सक्छु र?'),
    PS(139, 'If I take the wings of the morning and live at the far end of the sea, even there your hand will lead me. The night shines like the day to you.', 'म बिहानका पखेटा लिएर समुद्रको टाढाको छेउमा बसेँ भने, त्यहाँ पनि तपाईंको हातले मलाई डोर्याउनेछ। रात तपाईंको निम्ति दिनझैँ चम्कन्छ।'),
    PS(139, 'You knit me together in my mother\'s womb. I am wonderfully made.', 'तपाईंले मलाई आमाको गर्भमा बुन्नुभयो। म अचम्म किसिमले बनाइएको छु।'),
    PS(139, 'Your eyes saw me before I was formed. All my days were written in your book, when there was not one of them yet.', 'म बनिनुअघि नै तपाईंका आँखाले मलाई देखे। मेरा सबै दिन तपाईंको पुस्तकमा लेखिएका थिए, जब तीमध्ये एउटै आएको थिएन।'),
    PS(139, 'How precious are your thoughts to me, God! If I counted them, they are more than the sand. Search me, and know my heart, and lead me in the way that lasts for ever.', 'हे परमेश्वर, मेरा निम्ति तपाईंका विचार कति अनमोल छन्! मैले गन्न खोजेँ भने, ती बालुवाभन्दा धेरै छन्। मलाई जाँच्नुहोस्, र मेरो हृदय चिन्नुहोस्, र मलाई सदा रहने बाटोमा डोर्याउनुहोस्।')]);

  scene('140:1-13,141:1-10,142:1-7', 'cave', { light: 'dusk>dark', props: 'smoke@170,s=.5,in=2.95,out=4.95', cast: 'singer@0' }, [
    PS(140, 'Keep me from violent men, who stir up wars every day.', 'हरेक दिन युद्ध मच्चाउने हिंस्रक मानिसहरूबाट मलाई जोगाउनुहोस्।'),
    PS(140, 'They have hidden a net for me by the side of the road. I said to the LORD, "You are my God."', 'तिनीहरूले बाटोको छेउमा मेरा निम्ति जाल लुकाएका छन्। मैले परमप्रभुलाई भनेँ, "तपाईं मेरा परमेश्वर हुनुहुन्छ।"'),
    PS(140, 'I know that the LORD stands up for the poor.', 'परमप्रभु गरिबको पक्षमा उभिनुहुन्छ भनी म जान्दछु।'),
    PS(141, 'Set a guard, LORD, over my mouth. Let my prayer rise like incense.', 'हे परमप्रभु, मेरो मुखमा पहरा राख्नुहोस्। मेरो प्रार्थना धूपझैँ माथि उठोस्।'),
    PS(141, 'Let a good man strike me. It is a kindness. Keep me from the trap that they have set.', 'असल मानिसले मलाई हिर्काओस्। त्यो दया हो। तिनीहरूले थापेको पासोबाट मलाई जोगाउनुहोस्।'),
    ['A prayer, it says, from when David was in the cave.', 'दाऊद गुफामा हुँदाको प्रार्थना भनी यसमा लेखिएको छ।'],
    PS(142, 'No one cares for my soul. I cried to you, LORD: you are my shelter. Bring me out of prison, so that I may thank you.', 'मेरो प्राणको वास्ता कसैले गर्दैन। हे परमप्रभु, मैले तपाईंलाई पुकारेँ: तपाईं मेरो शरणस्थान हुनुहुन्छ। मलाई झ्यालखानाबाट निकाल्नुहोस्, र म तपाईंलाई धन्यवाद दिन सकूँ।'),
    PS(142, 'Look to my right, and see. No one knows me. I have no place to run to.', 'मेरो दाहिनेतिर हेर्नुहोस्। मलाई चिन्ने कोही छैन। मेरो भाग्ने ठाउँ छैन।')]);

  scene('143:1-12,144:1-15,145:1-21', 'rocks', { light: 'dark>gold', props: 'harp@-130,s=.9,in=3.95', cast: 'singer@0' }, [
    PS(143, 'My spirit grows faint. I stretch out my hands to you, like thirsty ground. Let me hear of your love in the morning.', 'मेरो आत्मा मूर्छित हुँदैछ। सुक्खा भूमिझैँ म आफ्ना हात तपाईंतिर पसार्छु। बिहान मलाई तपाईंको प्रेम सुन्न दिनुहोस्।'),
    PS(143, 'The enemy has beaten me to the ground. I remember the days of old, and think about the work of your hands.', 'शत्रुले मलाई भुइँमा पछारेको छ। म पुराना दिन सम्झन्छु, र तपाईंका हातको कामबारे सोच्छु।'),
    PS(143, 'Teach me to do your will, for you are my God. Let your good Spirit lead me on level ground.', 'मलाई तपाईंको इच्छा पूरा गर्न सिकाउनुहोस्, किनभने तपाईं मेरा परमेश्वर हुनुहुन्छ। तपाईंको असल आत्माले मलाई समतल भूमिमा डोर्याऊन्।'),
    PS(144, 'Blessed be the LORD, my rock, who trains my hands for war.', 'मेरो चट्टान परमप्रभु धन्य होऊन्, जसले मेरा हातलाई युद्ध सिकाउनुहुन्छ।'),
    PS(144, 'What is a man? He is like a breath, and his days like a passing shadow.', 'मानिस के हो? ऊ एउटा सासझैँ छ, र उसका दिन बितेर जाने छायाझैँ।'),
    PS(144, 'Bend down the heavens, LORD, and come. Reach out your hand, and pull me out of the great waters.', 'हे परमप्रभु, आकाश झुकाएर आउनुहोस्। आफ्नो हात पसारेर मलाई ठूलो पानीबाट निकाल्नुहोस्।'),
    PS(144, 'May our sons be like young plants, and our daughters like carved pillars, and may there be no crying in our streets.', 'हाम्रा छोराहरू हुर्कँदै गरेका बिरुवाजस्ता, र हाम्रा छोरीहरू कुँदिएका खम्बाजस्ता होऊन्, र हाम्रा गल्लीहरूमा रुवाइ नहोस्।'),
    PS(145, 'The LORD is gracious, slow to anger, and full of love. He is near to all who call on him.', 'परमप्रभु अनुग्रही, रिसाउनमा ढिलो, र प्रेमले पूर्ण हुनुहुन्छ। उहाँलाई पुकार्ने सबैको नजिक उहाँ हुनुहुन्छ।'),
    PS(145, 'I will praise you every day. Your greatness has no end.', 'म हरेक दिन तपाईंको प्रशंसा गर्नेछु। तपाईंको महानताको अन्त छैन।'),
    PS(145, 'One generation will tell your works to the next. The eyes of all look to you, and you give them their food at the right time.', 'एउटा पुस्ताले अर्कोलाई तपाईंका काम बताउनेछ। सबैका आँखा तपाईंतिर हेर्छन्, र ठीक समयमा तपाईंले तिनीहरूलाई आहार दिनुहुन्छ।'),
    PS(145, 'The LORD holds up all who fall.', 'परमप्रभुले लड्ने सबैलाई थाम्नुहुन्छ।')]);

  scene('146:1-10,147:1-20', 'field', { light: 'dawn>day', props: 'tree@250,s=1.2 birds@0,y=280 sheep@-320,n=5', cast: 'singer@-60,up old@60 boy@110' }, [
    PS(146, 'He gives sight to the blind, and lifts up those who are bowed down.', 'उहाँले अन्धालाई दृष्टि दिनुहुन्छ, र झुकेकाहरूलाई उठाउनुहुन्छ।'),
    PS(146, 'He gives food to the hungry, and sets the prisoners free. He looks after the stranger, the orphan and the widow.', 'उहाँले भोकालाई खाना दिनुहुन्छ, र कैदीलाई छुटाउनुहुन्छ। उहाँले परदेशी, अनाथ र विधवाको हेरचाह गर्नुहुन्छ।'),
    PS(146, 'Do not put your trust in princes. Their breath goes out, and their plans die the same day. Happy is the one whose help is the God of Jacob.', 'शासकहरूमा भरोसा नगर। तिनको सास जान्छ, र त्यही दिन तिनका योजना मर्छन्। याकूबका परमेश्वर जसको सहायक हुनुहुन्छ, त्यो धन्यको हो।'),
    PS(147, 'He heals the broken-hearted, and binds up their wounds. He counts the stars, and calls each one by its name.', 'उहाँले टुटेको हृदय भएकाहरूलाई निको पार्नुहुन्छ, र तिनीहरूका घाउमा पट्टी बाँध्नुहुन्छ। उहाँले ताराहरू गन्नुहुन्छ, र हरेकलाई नाउँले बोलाउनुहुन्छ।'),
    PS(147, 'He gives snow like wool, and throws down his ice like crumbs. Then he sends his word, and melts them. He feeds the young ravens when they cry.', 'उहाँले ऊनझैँ हिउँ दिनुहुन्छ, र आफ्नो असिना रोटीका टुक्राझैँ फाल्नुहुन्छ। त्यसपछि आफ्नो वचन पठाएर तिनलाई पगाल्नुहुन्छ। कागका बचेरा कराउँदा उहाँले तिनलाई खुवाउनुहुन्छ।'),
    PS(147, 'He is not pleased by the strength of a horse, or the legs of a runner. He is pleased by those who hope in his love.', 'उहाँ घोडाको बलले, वा दौडनेका खुट्टाले खुसी हुनुहुन्न। उहाँको प्रेममा आशा राख्नेहरूसँग उहाँ खुसी हुनुहुन्छ।')]);

  scene('148:1-14,149:1-9,150:1-6', 'field', { light: 'day>gold', props: 'harp@-150,s=1 trumpet@-210,y=560,s=1.2 deer@300 sheep@-320,n=5 birds@0,y=280 tree@250,s=1.2', cast: 'singer@-60,up she@20,up boy@75,up girl@115,up old@165,up' }, [
    PS(148, 'Praise him, sun and moon! Praise him, fire and hail, snow and mist, mountains and hills!', 'हे सूर्य र चन्द्रमा, उहाँको प्रशंसा गर! हे आगो र असिना, हिउँ र कुहिरो, पर्वत र पहाड, उहाँको प्रशंसा गर!'),
    PS(148, 'Praise him, you sea monsters and all deep places, fruit trees and cedars, wild animals and cattle, creeping things and flying birds!', 'ए समुद्रका ठूला जीव र सबै गहिरा ठाउँ, फलका रूख र देवदार, जङ्गली जनावर र गाईबस्तु, घस्रने जीव र उड्ने चरा, उहाँको प्रशंसा गर!'),
    PS(148, 'Praise him, you young men and young women, old people and children. His glory is above the earth and the heavens.', 'युवा र युवतीहरू, वृद्ध र बालबालिकाहरू हो, उहाँको प्रशंसा गर। उहाँको महिमा पृथ्वी र आकाशभन्दा माथि छ।'),
    PS(149, 'The LORD takes pleasure in his people. Let them praise his name with dancing. And let them have a sharp sword in their hand, it says too, to judge the nations.', 'परमप्रभु आफ्ना मानिसमा रमाउनुहुन्छ। तिनीहरूले नाच्दै उहाँको नाउँको प्रशंसा गरून्। अनि जातिहरूको न्याय गर्न तिनीहरूको हातमा धारिलो तरवार होस्, यसमा यो पनि भनिएको छ।'),
    PS(150, 'Praise him with trumpet and harp, with strings and flute, with clashing cymbals!', 'तुरही र वीणाले, तार र बाँसुरीले, बज्ने झ्यालीले उहाँको प्रशंसा गर!'),
    PS(150, 'Praise him for his mighty acts. Praise him for how great he is!', 'उहाँका शक्तिशाली कामका निम्ति उहाँको प्रशंसा गर। उहाँको महानताका निम्ति उहाँको प्रशंसा गर!'),
    PS(150, 'Let everything that breathes praise the LORD!', 'सास भएको हरेकले परमप्रभुको प्रशंसा गरोस्!'), 1]);
});
