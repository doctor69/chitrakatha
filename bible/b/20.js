/* Proverbs. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ father: { like: 'solomon', name: ['The king', 'राजा'], sit: 0 }, son: { like: 'man3', name: ['The son', 'छोरो'], beard: null }, wisdom: { like: 'queen', name: ['Wisdom', 'बुद्धि'], mantle: '#E8C860', cloth: '#FFF8E4' }, folly: { like: 'woman3', name: ['Folly', 'मूर्खता'], mantle: '#8A2E4E' }, agur: { like: 'old', name: ['Agur', 'आगूर'] }, lemuel: { like: 'queen', name: ['The queen mother', 'राजमाता'] }, wifeg: { like: 'woman4', name: ['The good wife', 'गुणवती पत्नी'] } });

part('Listen, my son', 'सुन, मेरो छोरा', () => {
  scene('1:1-33', 'street', { light: 'dawn>day', cast: 'father@-60,out=3.95 son@20 man5@120,in=2.95,out=3.95 man5@175,id=m2,in=2.95,out=3.95 wisdom@-80,in=3.95,up merchant@150,in=3.95 folk@210,in=3.95' }, [
    ['The proverbs of Solomon, son of David, king of Israel, to give good sense to the simple, and knowledge to the young.', 'इस्राएलका राजा, दाऊदका छोरा सोलोमनका हितोपदेश, साधारण मानिसलाई समझ र जवानलाई ज्ञान दिनका निम्ति।'],
    ['father', 'The fear of the LORD is the beginning of knowledge. Listen, my son, to your father, and do not turn from what your mother teaches.', 'परमप्रभुको भय ज्ञानको सुरु हो। मेरो छोरा, आफ्ना बुबाको कुरा सुन, र आमाको शिक्षाबाट नतर्क।'],
    ['father', 'Their teaching will be a garland on your head, and a chain round your neck.', 'उनीहरूको शिक्षा तिम्रो शिरमा माला, र घाँटीमा हार हुनेछ।'],
    ['father', 'If bad men say, "Come with us, we will fill our houses with stolen things," do not go with them. They are setting a trap for themselves.', 'खराब मानिसहरूले "हामीसँग आऊ, हामी चोरीका मालले आफ्ना घर भर्नेछौँ" भने भने, तिनीहरूसँग नजाऊ। तिनीहरू आफ्नै निम्ति पासो थाप्दैछन्।'],
    ['Wisdom stands in the street, and calls out at the corner where the crowd is loudest.', 'बुद्धि सडकमा उभिन्छिन्, र सबभन्दा धेरै हल्ला हुने कुनामा कराउँछिन्।'],
    ['wisdom', 'How long will you love being foolish? I called, and you would not listen. I held out my hand, and no one looked.', 'तिमीहरू कहिलेसम्म मूर्खतालाई प्रेम गर्छौ? मैले बोलाएँ, र तिमीहरूले सुनेनौ। मैले हात पसारेँ, र कसैले हेरेन।'],
    ['wisdom', 'But whoever listens to me will live safely, and not be afraid of harm.', 'तर मेरो कुरा सुन्ने सुरक्षित बस्नेछ, र हानिसँग डराउनेछैन।']]);

  scene('2:1-22', 'cave', { light: 'dark>gold', props: 'gold@160,y=716,s=.8 lamp@-160,y=560', cast: 'father@-50 son@40' }, [
    ['father', 'My son, call out for understanding. Look for it as you would look for silver, and dig for it as for buried treasure.', 'मेरो छोरा, समझलाई पुकार। चाँदी खोजेझैँ त्यसलाई खोज, र गाडिएको धनझैँ त्यसलाई खन।'],
    ['father', 'For the LORD gives wisdom. It will come into your heart, and be sweet to you.', 'किनभने बुद्धि परमप्रभुले दिनुहुन्छ। त्यो तिम्रो हृदयमा आउनेछ, र तिमीलाई मीठो लाग्नेछ।'],
    ['father', 'It will save you from the man whose words are crooked, and from the woman who left the husband of her youth.', 'त्यसले तिमीलाई बाङ्गो कुरा गर्ने मानिसबाट, र आफ्नो जवानीको पतिलाई छोड्ने स्त्रीबाट बचाउनेछ।']]);

  scene('3:1-35', 'road', { light: 'day>gold', props: 'tree@240,s=1.1,in=2.95', cast: 'father@-50 son@40' }, [
    ['father', 'Tie love and truth round your neck. Write them on your heart.', 'प्रेम र सत्यतालाई आफ्नो घाँटीमा बाँध। तिनलाई आफ्नो हृदयमा लेख।'],
    ['father', 'Trust in the LORD with all your heart, and do not lean on your own understanding. In all your ways know him, and he will make your paths straight.', 'आफ्नो सारा हृदयले परमप्रभुमा भरोसा गर, र आफ्नै समझमा भर नपर। आफ्ना सबै चालमा उहाँलाई चिन, र उहाँले तिम्रा बाटा सोझो बनाउनुहुनेछ।'],
    ['father', 'Honour the LORD with what you have, and your barns will be full. Whom the LORD loves he corrects, as a father corrects his son.', 'आफूसँग भएको कुराले परमप्रभुको आदर गर, र तिम्रा भकारी भरिनेछन्। बुबाले छोरालाई सुधारेझैँ, परमप्रभुले प्रेम गरेकालाई सुधार्नुहुन्छ।'],
    ['father', 'Wisdom is a tree of life to those who take hold of her. Her ways are pleasant, and all her paths are peace.', 'बुद्धि उनलाई समात्नेहरूका निम्ति जीवनको रूख हुन्। उनका मार्ग रमाइला छन्, र उनका सबै बाटा शान्ति हुन्।'],
    ['father', 'When you lie down, you will not be afraid, and your sleep will be sweet.', 'तिमी सुत्दा डराउनेछैनौ, र तिम्रो निद्रा मीठो हुनेछ।'],
    ['father', 'Do not say to your neighbour, "Come back tomorrow," when you have it with you now.', 'अहिल्यै तिमीसँग छ भने, छिमेकीलाई "भोलि आऊ" नभन।']]);

  scene('4:1-27', 'road', { light: 'dusk>day', cast: 'father@-50 son@40 old@-130' }, [
    ['father', 'I was a boy too, tender, and my mother\'s only one. My father taught me: Get wisdom. It costs all you have, but get understanding.', 'म पनि बालक थिएँ, कोमल, र आमाको एउटै मात्र। मेरा बुबाले मलाई सिकाउनुभयो: बुद्धि प्राप्त गर। सबै कुरा खर्च भए पनि, समझ प्राप्त गर।'],
    ['father', 'The path of the just is like the light of dawn, that grows brighter until full day. The way of the wicked is dark, and they do not know what makes them fall.', 'असल मानिसको बाटो बिहानको उज्यालोझैँ हो, जो पूरा दिन नभएसम्म झन्-झन् उज्यालो हुन्छ। दुष्टको बाटो अँध्यारो हुन्छ, र के कारणले ठेस लाग्छ तिनीहरूलाई थाहा हुँदैन।'],
    ['father', 'Above all else, guard your heart, for from it flow the springs of life.', 'सबभन्दा बढी आफ्नो हृदयको रक्षा गर, किनभने जीवनका मूल त्यहीँबाट बग्छन्।'],
    ['father', 'Let your eyes look straight ahead. Do not turn to the right or to the left.', 'तिम्रा आँखाले सिधा अगाडि हेरून्। दाहिने वा देब्रे नफर्क।']]);

  scene('5:1-23', 'garden', { light: 'dusk>gold', props: 'well@200,s=1,in=.95', cast: 'father@-60 son@20' }, [
    ['father', 'The lips of another man\'s wife drip honey, but in the end she is as bitter as poison.', 'अर्काकी पत्नीको ओठबाट मह चुहिन्छ, तर अन्त्यमा त्यो विषझैँ तीतो हुन्छ।'],
    ['father', 'Drink water from your own well. Be glad in the wife of your youth, and always be lost in her love.', 'आफ्नै इनारको पानी पिऊ। आफ्नो जवानीकी पत्नीमा रमाऊ, र सधैँ उनको प्रेममा मग्न होऊ।'],
    ['father', 'A man\'s ways are in front of the LORD\'s eyes. His own sins are the cords that hold him.', 'मानिसका चाल परमप्रभुका आँखाअगि हुन्छन्। उसका आफ्नै पापले उसलाई डोरीझैँ बाँध्छन्।']]);

  scene('6:1-35', 'field', { light: 'dawn>dusk', props: 'sheaf@180,n=2 fire@240,s=.6,in=3.95', cast: 'father@-120 son@-40 man5@90,lie,y=712,out=2.95' }, [
    ['father', 'Have you promised to pay another man\'s debt? You are caught by your own words. Go, hurry, and do not sleep until you are free.', 'के तिमीले अर्काको ऋण तिर्ने वाचा गरेका छौ? तिमी आफ्नै कुराले फसेका छौ। जाऊ, हतार गर, र नउम्कुन्जेल नसुत।'],
    ['father', 'Go to the ant, you lazy one! She has no chief and no ruler, yet she gathers her food in summer.', 'ए अल्छी, कमिलाकहाँ जा! उसको न नाइके छ न शासक, तैपनि ऊ गर्मीमै आफ्नो आहार बटुल्छे।'],
    ['father', 'How long will you lie there? A little sleep, a little folding of the hands, and poverty will come on you like a robber.', 'कहिलेसम्म सुतिरहन्छौ? अलि निद्रा, अलि हात बाँध्ने काम, र गरिबी लुटेराझैँ तिमीमाथि आउनेछ।'],
    ['Seven things the LORD hates: proud eyes, a lying tongue, hands that kill the innocent, a heart that plans evil, feet that run to it, a false witness, and one who sets brothers against each other.', 'सात कुरा परमप्रभुलाई घृणा लाग्छ: घमण्डी आँखा, झूट बोल्ने जिब्रो, निर्दोषलाई मार्ने हात, खराब योजना बनाउने हृदय, त्यतातिर दगुर्ने पाउ, झूटो साक्षी, र दाजुभाइमा फुट ल्याउने मानिस।'],
    ['father', 'Can a man carry fire in his lap, and his clothes not burn? So is he who goes to his neighbour\'s wife.', 'के मानिसले काखमा आगो बोकेर आफ्ना लुगा नजलाई रहन सक्छ? छिमेकीकी पत्नीकहाँ जाने पनि त्यस्तै हो।']]);

  scene('7:1-27', 'street', { light: 'dusk>night', props: 'lamp@220,y=560', cast: 'father@-200 son@-40 folly@80,in=0.95' }, [
    ['father', 'I looked out of my window, and I saw a young man with no sense, walking past her corner, in the evening, as it grew dark.', 'मैले आफ्नो झ्यालबाट हेरेँ, र एक समझहीन जवानलाई देखेँ, साँझ अँध्यारो हुँदै गर्दा उनको कुनानेर हिँड्दै गरेको।'],
    ['father', 'She came to meet him, loud and bold. "My husband has gone on a long journey," she said. "Come."', 'उनी उसलाई भेट्न आइन्, चर्को र निर्लज्ज। "मेरो पति लामो यात्रामा जानुभएको छ," उनले भनिन्। "आऊ।"'],
    ['father', 'And he went after her at once, like an ox to the butcher, like a bird into the net. He did not know it would cost him his life.', 'अनि ऊ तुरुन्तै उनको पछि लाग्यो, बधशालामा जाने गोरुझैँ, जालमा पस्ने चराझैँ। यसले उसको ज्यानै लिनेछ भनी उसलाई थाहा थिएन।']]);

  scene('8:1-36', 'hills', { light: 'dawn>gold', cast: 'wisdom@0,up folk@150 boy@200', back: (k, t) => starry(t, 120, bell(k, .9, 3.4)) }, [
    ['wisdom', 'I call to all of you! Take my teaching rather than silver. I am better than rubies. By me kings rule.', 'म तिमीहरू सबैलाई बोलाउँछु! चाँदीको सट्टा मेरो शिक्षा लेओ। म मानिकभन्दा असल छु। मद्वारा राजाहरूले शासन गर्छन्।'],
    ['wisdom', 'The LORD had me at the beginning, before the mountains, before there were springs of water.', 'पहाडहरूभन्दा अगि, पानीका मूल हुनुभन्दा अगि, सुरुमै म परमप्रभुसँग थिएँ।'],
    ['wisdom', 'When he drew a circle on the face of the deep I was beside him, like a master worker, playing in his world, and delighting in human beings.', 'उहाँले गहिराइको सतहमा घेरा कोर्नुहुँदा म उहाँको छेउमा थिएँ, कुशल कालिगढझैँ, उहाँको संसारमा खेल्दै, र मानिसहरूमा रमाउँदै।'],
    ['wisdom', 'Happy is the one who waits every day at my door. Whoever finds me finds life.', 'हरेक दिन मेरो ढोकामा पर्खने धन्यको हो। मलाई भेट्टाउनेले जीवन भेट्टाउँछ।']]);

  scene('9:1-18', 'town', { light: 'gold>dusk', props: 'table@120,w=170,out=1.95 pillar@230,s=.9 pillar@290,s=.9', cast: 'wisdom@0,up,out=1.95 son@-120 folly@120,in=1.95,sit,y=690' }, [
    ['Wisdom has built her house, with seven pillars, and set her table, and sent out her girls to call from the highest places.', 'बुद्धिले सात खम्बा भएको आफ्नो घर बनाएकी छिन्, आफ्नो टेबल लगाएकी छिन्, र सबभन्दा अग्ला ठाउँबाट बोलाउन आफ्ना केटीहरू पठाएकी छिन्।'],
    ['wisdom', 'Come, eat of my bread, and drink my wine! Leave your foolish ways, and live.', 'आओ, मेरो रोटी खाओ, र मेरो दाखमद्य पिओ! आफ्ना मूर्ख चाल छोड, र बाँच।'],
    ['Folly sits at her door too, and calls. "Stolen water is sweet!"', 'मूर्खता पनि आफ्नो ढोकामा बस्छिन्, र बोलाउँछिन्। "चोरीको पानी मीठो हुन्छ!"'],
    ['But her guests do not know that the dead are there.', 'तर त्यहाँ मरेकाहरू छन् भनी उनका पाहुनाहरूलाई थाहा हुँदैन।'], .6]);
});

part('Apples of gold', 'सुनका स्याउ', () => {
  scene('10:1-32', 'farm', { light: 'dawn>day', props: 'sheaf@-200,n=3', cast: 'father@-60 son@10 man5@200,sit,y=690 woman1@90' }, [
    ['Now come hundreds of short sayings, one after another, most of them only a single breath long.', 'अब एकपछि अर्को गर्दै सयौँ छोटा भनाइ आउँछन्, धेरैजसो एक सास लामा मात्र।'],
    ['A wise son makes his father glad. He who gathers in summer is wise, and he who sleeps through the harvest brings shame.', 'बुद्धिमान् छोराले बुबालाई खुसी पार्छ। गर्मीमा बटुल्ने बुद्धिमान् हो, र कटनीभरि सुत्नेले लाज ल्याउँछ।'],
    ['Hatred stirs up quarrels, but love covers every wrong.', 'घृणाले झगडा उठाउँछ, तर प्रेमले हरेक गल्ती ढाक्छ।'],
    ['The LORD does not let a good man go hungry. A lazy worker is like vinegar on the teeth, and smoke in the eyes.', 'परमप्रभुले असल मानिसलाई भोकै रहन दिनुहुन्न। अल्छी कामदार दाँतमा अमिलो, र आँखामा धुवाँजस्तै हो।'],
    ['When there are many words, sin is not far away. The mouth of a good man is a spring of life.', 'कुरा धेरै हुँदा पाप टाढा हुँदैन। असल मानिसको मुख जीवनको मूल हो।']]);

  scene('11:1-31', 'town', { light: 'day>gold', props: 'scales@150,s=1 jar@60,y=712,in=3.95', cast: 'merchant@220 woman1@90 boy@40 man1@-60' }, [
    ['A false balance is hateful to the LORD, and an honest weight is his delight. When pride comes, then comes shame.', 'झूटो तराजु परमप्रभुलाई घृणा लाग्छ, र ठीक ढकमा उहाँ प्रसन्न हुनुहुन्छ। घमण्ड आउँदा लाज पनि आउँछ।'],
    ['Riches are no help on the day of wrath. He who trusts in them will fall, but the good will grow like a green leaf.', 'क्रोधको दिनमा धनले सहायता गर्दैन। त्यसमा भरोसा गर्ने ढल्नेछ, तर असल मानिसहरू हरियो पातझैँ बढ्नेछन्।'],
    ['Where no one gives advice a people falls. With many advisers it is safe.', 'सल्लाह दिने नभएको ठाउँमा मानिसहरू ढल्छन्। धेरै सल्लाहकार हुँदा सुरक्षा हुन्छ।'],
    ['A beautiful woman with no sense is like a gold ring in a pig\'s nose.', 'समझ नभएकी सुन्दर स्त्री सुँगुरको नाकमा सुनको नत्थीजस्तै हो।'],
    ['One man gives freely, and still grows richer. The one who waters others will himself be watered.', 'एक जनाले खुला मनले दिन्छ, र झन् धनी हुन्छ। अरूलाई पानी दिनेले आफै पनि पानी पाउनेछ।'],
    ['The fruit of a good life is a tree of life, and he who wins souls is wise.', 'असल जीवनको फल जीवनको रूख हो, र प्राणहरू जित्ने बुद्धिमान् हो।']]);

  scene('12:1-28', 'farm', { light: 'dawn>day', props: 'ox@200 donkey@-220', cast: 'man1@60 woman2@-60 boy@0' }, [
    ['A good man looks after the life of his animals.', 'असल मानिसले आफ्ना जनावरको ज्यानको हेरचाह गर्छ।'],
    ['A fool is sure that he is right. A wise man listens to advice.', 'मूर्खलाई आफू ठीक छु भन्ने पक्का हुन्छ। बुद्धिमान्‌ले सल्लाह सुन्छ।'],
    ['Careless words cut like a sword, but the tongue of the wise heals.', 'लापरवाह कुराले तरवारझैँ काट्छ, तर बुद्धिमान्को जिब्रोले निको पार्छ।'],
    ['Honest lips last for ever, a lying tongue only for a moment. Worry weighs a heart down, and one kind word makes it glad.', 'साँचो बोल्ने ओठ सदा टिक्छ, झूटो जिब्रो एकै छिन। चिन्ताले हृदयलाई थिच्छ, र एउटै दयालु शब्दले त्यसलाई खुसी पार्छ।']]);

  scene('13:1-25', 'road', { light: 'day>dusk', cast: 'father@-60 son@10 man4@90 man5@200' }, [
    ['Some pretend to be rich, and have nothing. Some pretend to be poor, and have great wealth.', 'कोही धनी भएको बहाना गर्छन्, र केही हुँदैन। कोही गरिब भएको बहाना गर्छन्, र धेरै सम्पत्ति हुन्छ।'],
    ['Money that comes too easily soon runs away. Money gathered little by little grows.', 'सजिलै आएको पैसा चाँडै जान्छ। अलि-अलि गरी जम्मा गरेको पैसा बढ्छ।'],
    ['Hope put off makes the heart sick. A longing that comes true is a tree of life.', 'पूरा नभएको आशाले हृदयलाई बिरामी पार्छ। पूरा भएको चाहना जीवनको रूख हो।'],
    ['Walk with the wise, and you will be wise. A friend of fools will come to harm.', 'बुद्धिमान्‌हरूसँग हिँड, र तिमी बुद्धिमान् हुनेछौ। मूर्खहरूको साथीले हानि भोग्छ।']]);

  scene('14:1-35', 'room', { light: 'day>dusk', cast: 'woman2@60 man4@-60 oldwoman@150 merchant@230,in=3.95' }, [
    ['A wise woman builds her house, and a foolish one pulls it down with her own hands.', 'बुद्धिमान् स्त्रीले आफ्नो घर बनाउँछे, र मूर्ख स्त्रीले आफ्नै हातले त्यो भत्काउँछे।'],
    ['The heart knows its own bitterness, and no stranger shares its joy. Even in laughter the heart may ache.', 'हृदयले आफ्नो तीतोपन आफै जान्दछ, र उसको आनन्दमा अर्को सहभागी हुँदैन। हाँसोमा पनि हृदय दुख्न सक्छ।'],
    ['There is a way that seems right to a man, and its end is death.', 'मानिसलाई ठीक लाग्ने एउटा बाटो हुन्छ, र त्यसको अन्त्य मृत्यु हो।'],
    ['The simple man believes every word. A quick temper does foolish things.', 'सोझो मानिसले हरेक कुरा पत्याउँछ। छिटो रिसाउनेले मूर्ख काम गर्छ।'],
    ['Whoever crushes the poor insults the one who made him. A heart at peace gives life to the body.', 'गरिबलाई थिच्नेले उसलाई बनाउनुहुनेकै अपमान गर्छ। शान्त हृदयले शरीरलाई जीवन दिन्छ।']]);

  scene('15:1-33', 'room', { light: 'dusk>night', props: 'table@20,s=.9 lamp@-220,y=560', cast: 'man4@-60 woman2@90 old@160 girl@-120' }, [
    ['A gentle answer turns away anger, but a harsh word stirs it up.', 'नम्र जवाफले रिसलाई फर्काउँछ, तर कठोर शब्दले त्यसलाई उठाउँछ।'],
    ['The eyes of the LORD are in every place, watching the bad and the good.', 'परमप्रभुका आँखा हरेक ठाउँमा छन्, खराब र असल दुवैलाई हेर्दै।'],
    ['Better a dish of vegetables where there is love than a fat ox where there is hatred.', 'घृणा भएको ठाउँको मोटो गोरुभन्दा प्रेम भएको ठाउँको सागपात असल हो।'],
    ['Better a little with the fear of the LORD than great treasure and trouble with it.', 'ठूलो धन र त्यससँगै कष्टभन्दा, परमप्रभुको डरसँग थोरै नै असल हो।'],
    ['Plans fail when no one is asked. And how good is a word at the right time!', 'कसैसँग नसोध्दा योजना असफल हुन्छन्। अनि ठीक समयमा बोलेको एउटा वचन कति असल हुन्छ!']]);

  scene('16:1-33', 'hall', { light: 'day>gold', props: 'throne@170 scales@-200,y=700,s=.9', cast: 'solomon@170,sit,y=676 old@-60 man1@20' }, [
    ['A person plans his way, but the LORD directs his steps.', 'मानिसले आफ्नो बाटोको योजना बनाउँछ, तर उसका पाइला परमप्रभुले डोर्याउनुहुन्छ।'],
    ['Give your work to the LORD, and your plans will stand.', 'आफ्नो काम परमप्रभुलाई सुम्प, र तिम्रा योजना स्थिर रहनेछन्।'],
    ['Pride goes before a fall. Better to be humble with the poor than to share stolen things with the proud.', 'पतनभन्दा अगि घमण्ड आउँछ। घमण्डीहरूसँग लुटको माल बाँड्नुभन्दा गरिबहरूसँग नम्र हुनु असल हो।'],
    ['Pleasant words are like honey, sweet to the soul and healing to the bones. Grey hair is a crown of glory.', 'मीठा वचन महझैँ हुन्, प्राणलाई गुलियो र हाडलाई निको पार्ने। फुलेको कपाल महिमाको मुकुट हो।'],
    ['A man who stirs up trouble pulls friends apart. A worker\'s hunger works for him.', 'झगडा लगाउनेले साथीहरूलाई छुट्याउँछ। कामदारको भोकले उसकै निम्ति काम गर्छ।'],
    ['He who rules his own spirit is better than one who takes a city.', 'आफ्नो आत्मालाई वशमा राख्ने मानिस सहर जित्नेभन्दा असल हो।']]);

  scene('17:1-28', 'room', { light: 'day>dusk', props: 'table@20,s=.9 bread@20,y=640,s=.7', cast: 'old@-60 boy@-110 girl@90 man1@150 man4@200' }, [
    ['Better a dry crust in peace than a house full of feasting and quarrels.', 'भोज र झगडाले भरिएको घरभन्दा शान्तिमा खाएको सुक्खा रोटी असल हो।'],
    ['Children\'s children are the crown of the old.', 'नातिनातिना वृद्धहरूका मुकुट हुन्।'],
    ['To start a quarrel is to let water out of a dam. Stop before it breaks.', 'झगडा सुरु गर्नु बाँधबाट पानी छोड्नुजस्तै हो। फुट्नुअगि नै रोक।'],
    ['Better to meet a bear robbed of her cubs than a fool in the middle of his foolishness.', 'मूर्खता गर्दै गरेको मूर्खलाई भन्दा, बच्चा खोसिएको भालुलाई भेट्नु असल हो।'],
    ['A friend loves at all times, and a brother is born for trouble. A glad heart is good medicine. Even a fool who keeps silent is thought to be wise.', 'साथीले सधैँ प्रेम गर्छ, र भाइ सङ्कटका निम्ति जन्मेको हुन्छ। खुसी हृदय असल औषधि हो। चुप लाग्ने मूर्खलाई पनि बुद्धिमान् ठानिन्छ।'], .6]);
});

part('What the gate has seen', 'सहरको ढोकाले देखेका कुरा', () => {
  scene('18:1-24', 'gate', { light: 'day>gold', cast: 'elder@-60 man5@40 man1@110' }, [
    ['Whoever answers before he has listened is a fool.', 'नसुनी जवाफ दिने मूर्ख हो।'],
    ['The first to tell his side seems right, until another comes and asks him questions.', 'पहिले आफ्नो कुरा राख्ने ठीक देखिन्छ, अर्को आएर उसलाई प्रश्न नगरुन्जेल।'],
    ['The name of the LORD is a strong tower. The good run into it, and are safe.', 'परमप्रभुको नाउँ बलियो धरहरा हो। असल मानिसहरू दगुरेर त्यसमा पस्छन्, र सुरक्षित हुन्छन्।'],
    ['Gossip is like tasty food. It goes right down inside. A brother who has been hurt is harder to win than a strong city.', 'कुरा काट्नु मीठो खानाजस्तै हो। त्यो भित्रसम्म जान्छ। चोट लागेको दाजुभाइलाई जित्नु बलियो सहर जित्नुभन्दा गाह्रो हुन्छ।'],
    ['Life and death are in the power of the tongue. And there is a friend who stays closer than a brother.', 'जीवन र मृत्यु जिब्रोको शक्तिमा छन्। अनि दाजुभाइभन्दा पनि नजिक रहने साथी हुन्छ।']]);

  scene('19:1-29', 'gate', { light: 'gold>dusk', props: 'bread@20,y=712,in=0.95', cast: 'woman1@-60 oldwoman@60 boy@110 man5@200,sit,y=690' }, [
    ['Everyone is a friend to the man who gives gifts. When he is poor, even his brothers keep away.', 'उपहार दिने मानिसको सबै साथी हुन्छन्। गरिब हुँदा उसका दाजुभाइ पनि टाढा हुन्छन्।'],
    ['Whoever is kind to the poor lends to the LORD, and he will pay him back.', 'गरिबमाथि दया गर्नेले परमप्रभुलाई ऋण दिन्छ, र उहाँले उसलाई फिर्ता दिनुहुनेछ।'],
    ['A lazy man puts his hand in the dish, and will not even lift it to his mouth.', 'अल्छी मानिसले भाँडोमा हात हाल्छ, र मुखसम्म पनि उठाउँदैन।'],
    ['A quarrelling wife is like a roof that never stops dripping.', 'झगडालु पत्नी कहिल्यै चुहिन नछोड्ने छानाजस्तै हुन्छिन्।'],
    ['There are many plans in a man\'s heart, but it is the LORD\'s purpose that stands.', 'मानिसको हृदयमा धेरै योजना हुन्छन्, तर परमप्रभुकै उद्देश्य स्थिर रहन्छ।']]);

  scene('20:1-30', 'gate', { light: 'day>gold', props: 'scales@220,y=700,s=.9,in=2.95', cast: 'old@110,hair=#F4F0E8,beard=#F4F0E8 man2@40 elder@-60 oldwoman@-130' }, [
    ['What is in a man\'s heart is like deep water, but one who understands will draw it out.', 'मानिसको हृदयमा भएको कुरा गहिरो पानीझैँ हो, तर समझदारले त्यो निकाल्नेछ।'],
    ['Wine laughs at you, and strong drink picks a fight. Do not say, "I will pay him back." Wait for the LORD.', 'दाखमद्यले तिमीलाई हाँस्छ, र कडा रक्सीले झगडा खोज्छ। "म बदला लिनेछु," नभन। परमप्रभुलाई पर्ख।'],
    ['"It is no good, no good," says the buyer. Then he goes away and boasts.', '"यो राम्रो छैन, राम्रो छैन," किन्नेले भन्छ। त्यसपछि ऊ गएर घमण्ड गर्छ।'],
    ['Two kinds of weights, and two measures: the LORD hates them both.', 'दुई थरीका ढक, र दुई थरीका नाप: परमप्रभु दुवैलाई घृणा गर्नुहुन्छ।'],
    ['The spirit of a man is the lamp of the LORD, and lights up his deepest rooms.', 'मानिसको आत्मा परमप्रभुको बत्ती हो, र त्यसले उसका भित्री कोठाहरूलाई उज्यालो पार्छ।'],
    ['The glory of the young is their strength, and the beauty of the old is their grey hair.', 'जवानको महिमा तिनको बल हो, र वृद्धको सुन्दरता तिनको फुलेको कपाल हो।']]);

  scene('21:1-31', 'river', { light: 'day>gold', props: 'horse@250,s=1,in=3.95', cast: 'king@-60 oldwoman@90,sad boy@140,sad' }, [
    ['The king\'s heart is like a stream in the LORD\'s hand. He turns it wherever he will.', 'राजाको हृदय परमप्रभुको हातमा खोलाझैँ छ। उहाँ जता चाहनुहुन्छ, त्यतै मोड्नुहुन्छ।'],
    ['To do what is right and fair pleases the LORD more than sacrifice.', 'ठीक र न्यायपूर्ण काम गर्नु परमप्रभुलाई बलिदानभन्दा बढी मन पर्छ।'],
    ['Better to live in a corner of the roof than in a fine house with someone who is always angry.', 'सधैँ रिसाउने मानिससँग राम्रो घरमा बस्नुभन्दा छानाको कुनामा बस्नु असल हो।'],
    ['If you shut your ears to the cry of the poor, you too will cry and not be heard.', 'तिमीले गरिबको पुकारमा कान थुन्यौ भने, तिमी पनि पुकार्नेछौ र सुनिनेछैनौ।'],
    ['The horse is made ready for the day of battle, but victory belongs to the LORD.', 'युद्धको दिनका निम्ति घोडा तयार गरिन्छ, तर विजय परमप्रभुकै हो।']]);

  scene('22:1-29', 'vineyard', { light: 'dawn>day', cast: 'father@-60 son@20 merchant@120 woman4@190' }, [
    ['A good name is worth more than great riches. The rich and the poor have this in common: the LORD made them both.', 'असल नाउँ ठूलो धनभन्दा मोलदार हुन्छ। धनी र गरिबमा यो कुरा साझा छ: दुवैलाई परमप्रभुले बनाउनुभयो।'],
    ['Teach a child the way he should go, and when he is old he will not leave it.', 'बालकलाई ऊ जानुपर्ने बाटो सिकाऊ, र बूढो हुँदा पनि उसले त्यो छोड्नेछैन।'],
    ['The borrower is the servant of the lender. Have you seen a man who is good at his work? He will stand before kings.', 'ऋण लिने ऋण दिनेको दास हुन्छ। आफ्नो काममा निपुण मानिस देखेका छौ? ऊ राजाहरूको सामु उभिनेछ।'],
    ['The lazy man says, "There is a lion outside! I will be killed in the street!"', 'अल्छी मानिस भन्छ, "बाहिर सिंह छ! म सडकमै मारिनेछु!"'],
    ['Do not rob the poor because he is poor. The LORD will take up his case. Do not move the old boundary stone that your fathers set.', 'गरिब भएकैले गरिबलाई नलुट। परमप्रभुले उसको मुद्दा लिनुहुनेछ। तिम्रा पुर्खाले राखेको पुरानो सिमानाको ढुङ्गा नसार।']]);

  scene('23:1-35', 'hall', { light: 'gold>dusk', props: 'table@80,w=170 cup@90,y=632,s=1.1,in=1.95 eagle@-180,h=250,in=.95,out=1.95', cast: 'father@-120 son@-50 man5@160,in=1.95,sad' }, [
    ['father', 'When you sit to eat with a ruler, hold back, even if you are hungry. His fine food may deceive you.', 'शासकसँग खान बस्दा, भोक लागे पनि आफूलाई रोक। उसको मीठो खानाले तिमीलाई छल्न सक्छ।'],
    ['father', 'Do not wear yourself out to be rich. Riches grow wings, and fly away like an eagle.', 'धनी हुन आफूलाई नथकाऊ। धनका पखेटा उम्रन्छन्, र त्यो गरुडझैँ उडेर जान्छ।'],
    ['father', 'Who has sorrow, and wounds for no reason, and red eyes? Those who linger over wine. In the end it bites like a snake.', 'शोक कसलाई छ, कारणविनाका घाउ र राता आँखा कसका छन्? दाखमद्यमा ढिलोसम्म बस्नेहरूका। अन्त्यमा त्यसले सर्पझैँ डस्छ।'],
    ['father', 'You will be like a man asleep on top of a mast. My son, give me your heart. Do not despise your mother when she is old.', 'तिमी जहाजको मस्तुलको टुप्पोमा सुत्ने मानिसझैँ हुनेछौ। मेरो छोरा, तिम्रो हृदय मलाई देऊ। आफ्नी आमा वृद्ध हुँदा तिनलाई हेला नगर।']]);

  scene('24:1-34', 'vineyard', { light: 'day>dusk', props: 'thorns@250,s=1,in=1.95', cast: 'father@-60 son@20 man5@200,lie,y=712,in=1.95' }, [
    ['father', 'By wisdom a house is built. If you lose heart on the day of trouble, your strength is small.', 'बुद्धिले घर बनिन्छ। सङ्कटको दिनमा तिमी हरेस खायौ भने, तिम्रो बल सानो छ।'],
    ['father', 'Save those who are being led away to death. If you say, "We did not know," does not he who weighs hearts see it?', 'मृत्युतिर लगिँदै गरेकाहरूलाई बचाऊ। "हामीलाई थाहा थिएन" भन्यौ भने, हृदय तौलनुहुनेले के त्यो देख्नुहुन्न र?'],
    ['father', 'I passed the field of a lazy man, and it was covered with thorns.', 'म अल्छी मानिसको खेतको छेउबाट गएँ, र त्यो काँढाले ढाकिएको थियो।'],
    ['father', 'A little sleep, a little folding of the hands, and poverty comes like a robber.', 'अलिकति निद्रा, अलिकति हात बाँधेर बस्नु, र गरिबी लुटेराझैँ आइपुग्छ।'], .6]);
});

part('The men of King Hezekiah', 'राजा हिजकियाका मानिसहरू', () => {
  scene('25:1-28', 'room', { light: 'dawn>gold', props: 'scroll@-130,y=620,out=0.95 basket@60,y=712,in=.95 jar@100,y=712,in=2.95', cast: 'scribe@-180,out=0.95 scribe@-80,id=s2,out=0.95 man1@-40,in=0.95 woman4@130,in=0.95' }, [
    ['These too are Solomon\'s, copied out long after by the men of King Hezekiah.', 'यी पनि सोलोमनकै हुन्, धेरैपछि राजा हिजकियाका मानिसहरूले सारेका।'],
    ['A word spoken at the right time is like apples of gold in a silver bowl. Cold water to a thirsty soul: that is good news from a far country.', 'ठीक समयमा बोलिएको वचन चाँदीको कचौरामा सुनका स्याउजस्तै हो। तिर्खाएको प्राणलाई चिसो पानी: टाढा देशबाट आएको शुभ खबर त्यस्तै हो।'],
    ['Have you found honey? Eat only what you need. And do not set foot too often in your neighbour\'s house.', 'तिमीले मह भेट्टायौ? चाहिने जति मात्र खाऊ। अनि छिमेकीको घरमा धेरै पल्ट नजाऊ।'],
    ['If your enemy is hungry, give him bread. If he is thirsty, give him water. And the LORD will reward you.', 'तिम्रो शत्रु भोकाएको छ भने, उसलाई रोटी देऊ। तिर्खाएको छ भने, पानी देऊ। अनि परमप्रभुले तिमीलाई इनाम दिनुहुनेछ।']]);

  scene('26:1-28', 'street', { light: 'day>dusk', props: 'dog@220,s=.9,out=0.95 fire@180,s=.6,in=1.95 pit@120,y=716,s=.8,in=2.95', cast: 'man5@80 man1@-60 man2@-130' }, [
    ['Like a dog that goes back to its vomit, a fool does his foolishness again.', 'आफ्नो वान्तामा फर्कने कुकुरझैँ, मूर्खले आफ्नो मूर्खता दोहोर्याउँछ।'],
    ['As a door turns on its hinges, so the lazy man turns on his bed.', 'ढोका कब्जामा घुमेझैँ, अल्छी मानिस ओछ्यानमा घुम्छ।'],
    ['Without wood the fire goes out, and without gossip the quarrel dies.', 'दाउरा नभए आगो निभ्छ, र कुरौटे नभए झगडा मर्छ।'],
    ['Whoever digs a pit will fall into it. Whoever says, "I was only joking," after he has hurt his neighbour, is like a madman throwing fire.', 'खाडल खन्ने आफै त्यसमा खस्नेछ। छिमेकीलाई चोट दिएपछि "म त ठट्टा मात्र गर्दै थिएँ" भन्ने, आगो फाल्ने पागलजस्तै हो।']]);

  scene('27:1-27', 'pasture', { light: 'dawn>gold', props: 'sheep@260,n=8', cast: 'man1@-60 man4@20 shepherd@150' }, [
    ['Do not boast about tomorrow, for you do not know what a day may bring.', 'भोलिको विषयमा घमण्ड नगर, किनभने एक दिनले के ल्याउला तिमीलाई थाहा छैन।'],
    ['Let another praise you, and not your own mouth. The wounds of a friend can be trusted.', 'तिम्रो प्रशंसा अर्कैले गरोस्, तिम्रो आफ्नै मुखले होइन। साथीले दिएको चोट भरोसायोग्य हुन्छ।'],
    ['Iron sharpens iron, and one person sharpens another. As water shows a face, so the heart shows the man.', 'फलामले फलामलाई धारिलो पार्छ, र एक जनाले अर्कोलाई। पानीले मुहार देखाएझैँ, हृदयले मानिसलाई देखाउँछ।'],
    ['Know your flocks well, and take care of your herds, for riches do not last for ever.', 'आफ्ना बगाललाई राम्ररी चिन, र आफ्ना गाईवस्तुको हेरचाह गर, किनभने धन सदा टिक्दैन।']]);

  scene('28:1-28', 'rocks', { light: 'dusk>gold', props: 'lion@220,s=.9', cast: 'man5@-160,run,out=1.95 man1@0,in=.95 folk@-90,in=1.95' }, [
    ['The wicked run when no one is chasing them, but the good are as bold as a lion.', 'कसैले नखेदे पनि दुष्टहरू भाग्छन्, तर असल मानिसहरू सिंहझैँ साहसी हुन्छन्।'],
    ['Better a poor man who is honest than a rich man whose ways are crooked.', 'बाङ्गो चाल भएको धनीभन्दा इमानदार गरिब असल हो।'],
    ['Whoever hides his sins will not do well, but whoever confesses them, and leaves them, will find mercy.', 'आफ्ना पाप लुकाउनेको भलो हुँदैन, तर तिनलाई स्वीकार गरेर छोड्नेले दया पाउनेछ।']]);

  scene('29:1-27', 'gate', { light: 'gold>dusk', cast: 'king@-60 oldwoman@60 folk@120 boy@170' }, [
    ['Where there is no vision the people run wild.', 'दर्शन नभएको ठाउँमा मानिसहरू बेलगाम हुन्छन्।'],
    ['When good people rule, everyone is glad. When the wicked rule, they groan.', 'असल मानिसहरूले शासन गर्दा सबै खुसी हुन्छन्। दुष्टहरूले शासन गर्दा तिनीहरू सुस्केरा हाल्छन्।'],
    ['A king who judges the poor fairly will keep his throne. The fear of man is a trap, but whoever trusts in the LORD is safe.', 'गरिबहरूको ठीक न्याय गर्ने राजाको सिंहासन स्थिर रहनेछ। मानिसको डर पासो हो, तर परमप्रभुमा भरोसा गर्ने सुरक्षित हुन्छ।']]);

  scene('30:1-33', 'rocks', { light: 'dusk>dawn', props: 'eagle@80,h=280,in=2.95,out=3.95 snake@160,in=2.95,y=712,out=3.95 lion@-240,in=4.95,s=.8', cast: 'agur@0', back: (k, t) => starry(t, 90, 1 - seg(k, 3, 4)) }, [
    ['These are the words of Agur, the son of Jakeh.', 'यी याकेका छोरा आगूरका वचन हुन्।'],
    ['agur', 'I am the most ignorant of men. Who has gone up to heaven, and come down? Who has gathered the wind in his fists? What is his name, and what is his son\'s name?', 'म मानिसहरूमा सबभन्दा अज्ञानी हुँ। को स्वर्गमा उक्लेको छ, र तल ओर्लेको छ? कसले बतासलाई आफ्नो मुट्ठीमा बटुलेको छ? उहाँको नाउँ के हो, र उहाँका पुत्रको नाउँ के हो?'],
    ['agur', 'Give me neither poverty nor riches, only the bread I need. Or I may be full, and say, "Who is the LORD?" Or I may be poor, and steal.', 'मलाई न गरिबी न धन दिनुहोस्, चाहिने रोटी मात्र। नत्र म अघाएर "परमप्रभु को हो?" भनुँला। वा गरिब भएर चोरुँला।'],
    ['agur', 'Three things are too wonderful for me, four I do not understand: the way of an eagle in the sky, of a snake on a rock, of a ship on the sea, and of a man with a maid.', 'तीन कुरा मेरा निम्ति अति अचम्मका छन्, चार कुरा म बुझ्दिनँ: आकाशमा गरुडको चाल, चट्टानमा सर्पको, समुद्रमा जहाजको, र युवतीसँग पुरुषको।'],
    ['agur', 'Four small things are very wise: the ants, the rock badgers, the locusts that march with no king, and the lizard, that you can hold in your hand, and it lives in the palaces of kings.', 'चार साना कुरा साह्रै बुद्धिमान् छन्: कमिला, चट्टानमा बस्ने शापान, राजाविना लस्कर लाग्ने सलह, र माउसुली, जसलाई तिमी हातमा लिन सक्छौ, र त्यो राजाहरूका दरबारमा बस्छ।'],
    ['agur', 'And three walk proudly: the lion, who turns back for no one, the rooster, and a king with his army.', 'अनि तीनले शानले हिँड्छन्: कसैका अगि नफर्कने सिंह, भाले, र आफ्नो सेनासँगको राजा।']]);

  scene('31:1-9', 'hall', { light: 'dawn>day', props: 'throne@120 cup@60,y=650,out=1.95', cast: 'king@120,sit,y=676 lemuel@-40 oldwoman@-170,in=1.95 boy@-215,in=1.95' }, [
    ['These are the words that King Lemuel learned from his mother.', 'यी राजा लमूएलले आफ्नी आमाबाट सिकेका वचन हुन्।'],
    ['lemuel', 'It is not for kings to drink wine, my son. They may forget the law, and take away the rights of the poor.', 'मेरो छोरा, दाखमद्य पिउनु राजाहरूका निम्ति होइन। तिनीहरूले व्यवस्था बिर्सलान्, र गरिबहरूको हक खोस्लान्।'],
    ['lemuel', 'Speak up for those who cannot speak for themselves. Defend the poor.', 'आफ्ना निम्ति बोल्न नसक्नेहरूका निम्ति बोल। गरिबहरूको पक्ष लेऊ।']]);

  scene('31:10-31', 'room', { light: 'dark>gold', props: 'loom@160,s=1.1 lamp@-200,y=560 bread@80,y=714,in=1.95', cast: 'wifeg@70 girl@10,in=1.95 oldwoman@250,in=2.95 boy@-40,in=4.95,up man1@-100,in=4.95' }, [
    ['The book ends with a poem, one line for each letter of the Hebrew alphabet.', 'पुस्तक एउटा कवितासँग सकिन्छ, हिब्रू वर्णमालाको हरेक अक्षरका निम्ति एक हरफ।'],
    ['Who can find a good wife? She is worth far more than rubies. Her husband trusts her with all his heart.', 'असल पत्नी कसले भेट्टाउन सक्छ? उनी मानिकभन्दा धेरै मोलदार हुन्छिन्। उनका पतिले उनीमाथि सारा हृदयले भरोसा गर्छन्।'],
    ['She gets up while it is still dark, and gives food to her house. She looks at a field, and buys it, and plants a vineyard with what she has earned.', 'अँध्यारै छँदा उनी उठ्छिन्, र आफ्नो घरलाई आहार दिन्छिन्। उनी एउटा खेत हेर्छिन्, किन्छिन्, र आफ्नो कमाइले दाखबारी लगाउँछिन्।'],
    ['Her hands hold the spindle, and she opens them to the poor. Her lamp does not go out at night.', 'उनका हातले धागो कात्छन्, र उनी ती गरिबका निम्ति खोल्छिन्। राति उनको बत्ती निभ्दैन।'],
    ['Strength and honour are her clothes, and she laughs at the days to come. When she speaks, it is with wisdom.', 'बल र आदर उनका वस्त्र हुन्, र उनी आउने दिनहरूलाई हाँस्छिन्। उनी बोल्दा बुद्धिसँग बोल्छिन्।'],
    ['Her children rise up and call her blessed. Charm deceives, and beauty fades, but a woman who fears the LORD shall be praised.', 'उनका छोराछोरी उठेर उनलाई धन्यकी भन्छन्। मोहकताले छल्छ, र सुन्दरता ओइलाउँछ, तर परमप्रभुको भय मान्ने स्त्रीको प्रशंसा हुनेछ।'], 1]);
});
