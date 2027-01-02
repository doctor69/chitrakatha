/* Hosea. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ hosea: { like: 'prophet', name: ['Hosea', 'होशे'], mantle: '#7A5A8A' }, gomer: { like: 'woman3', name: ['Gomer', 'गोमेर'] } });

part('The marriage of Hosea', 'होशेको विवाह', () => {
  scene('1:1-11', 'town', { light: 'day>dusk', cast: 'hosea@-40 gomer@50 boy@-110,in=0.95 girl@110,in=1.95 boy@160,id=b2,in=2.95,s=.85' }, [
    ['God told Hosea to marry Gomer, though she would not be faithful to him. So has this land been to the LORD, he said.', 'परमेश्वरले होशेलाई गोमेरसँग विवाह गर्न भन्नुभयो, यद्यपि तिनी उनीप्रति विश्वासी रहनेथिइनन्। यो देश परमप्रभुसँग त्यस्तै भएको छ, उहाँले भन्नुभयो।'],
    ['Their first son was named Jezreel, after a place where kings had shed blood.', 'तिनीहरूको पहिलो छोराको नाउँ यिजरेल राखियो, राजाहरूले रगत बगाएको ठाउँको नाउँमा।'],
    ['Then a daughter was born. "Call her Lo-Ruhamah, not pitied."', 'त्यसपछि छोरी जन्मिइन्। "त्यसको नाउँ लो-रुहामा राख्, दया नपाएकी।"'],
    ['And another son. "Call him Lo-Ammi, not my people."', 'अनि अर्को छोरा। "त्यसको नाउँ लो-अम्मी राख्, मेरो मानिस होइन।"'],
    ['Yet one day, where they were called "not my people", they will be called "children of the living God".', 'तैपनि एक दिन, "मेरो मानिस होइन" भनिएकै ठाउँमा, तिनीहरू "जीवित परमेश्वरका सन्तान" भनिनेछन्।'],
    ['lord', 'The people of Israel will be like the sand of the sea, that no one can count.', 'इस्राएलका मानिसहरू समुद्रको बालुवाझैँ हुनेछन्, जसलाई कसैले गन्न सक्दैन।']]);

  scene('2:1-23', 'wild', { light: 'dusk>dawn', props: 'wheat@240,out=2.95 thorns@-220,s=.9,out=3.95 flowers@160,in=3.95 vine@240,s=.8,in=3.95', cast: 'hosea@-60 gomer@90,sad girl@140,in=5.95 boy@190,in=5.95' }, [
    ['Gomer went after others, as Israel ran after Baal and thought he gave the grain and the oil.', 'गोमेर अरूहरूका पछि लागिन्, जसरी इस्राएल बालको पछि दौडियो र अन्न र तेल उसैले दिएको ठान्यो।'],
    ['lord', 'She said, "I will go after my lovers, who give me my bread and my water, my wool and my oil."', 'त्यसले भनी, "म मेरा प्रेमीहरूको पछि जानेछु, जसले मलाई रोटी र पानी, ऊन र तेल दिन्छन्।"'],
    ['lord', 'She did not know that it was I who gave her the grain. I will block her road with thorns.', 'अन्न दिने म नै हुँ भनी उसलाई थाहा थिएन। म उसको बाटो काँढाले छेक्नेछु।'],
    ['lord', 'I will take back my grain and my wine, and her feasts will stop.', 'म मेरो अन्न र मेरो दाखमद्य फिर्ता लिनेछु, र उसका चाडहरू रोकिनेछन्।'],
    ['lord', 'I will lead her into the desert, and speak tenderly to her. I will call Not Pitied "pitied", and Not My People "my people". And they will say, "You are my God."', 'म त्यसलाई उजाड-स्थानमा लैजानेछु, र त्यससँग कोमल भएर बोल्नेछु। दया नगरिएकीलाई म दया गर्नेछु, र मेरा मानिस होइनलाई "मेरा मानिस" भन्नेछु। अनि तिनीहरूले भन्नेछन्, "तपाईं मेरा परमेश्वर हुनुहुन्छ।"'],
    ['lord', 'I will make peace for them with the wild animals and the birds. I will break the bow and the sword, and let them lie down in safety.', 'म तिनीहरूका निम्ति जङ्गली जनावर र चराहरूसँग शान्ति गराउनेछु। म धनु र तरवार भाँच्नेछु, र तिनीहरूलाई ढुक्कसँग सुत्न दिनेछु।'],
    ['lord', 'I will marry you to me for ever, with what is right, and with love.', 'म तँलाई धार्मिकता र प्रेममा सदाका निम्ति आफूसँग विवाह गर्नेछु।']]);

  scene('3:1-5', 'street', { light: 'dusk>dawn', props: 'gold@90,y=716,s=.4 basket@140,y=714,s=.7', cast: 'hosea@-20 gomer@80,sad,mv=1>1.8:-50 merchant@200,out=1.95' }, [
    ['"Go again," said God. "Love her, as I love Israel." Hosea bought her back for fifteen pieces of silver and some barley.', '"फेरि जा," परमेश्वरले भन्नुभयो। "म इस्राएललाई प्रेम गरेझैँ त्यसलाई प्रेम गर्।" होशेले तिनलाई पन्ध्र चाँदीका सिक्का र केही जौमा फेरि किने।'],
    ['hosea', 'Stay with me many days. You will belong to me, and I to you.', 'धेरै दिन मसँगै बस। तिमी मेरी हुनेछौ, र म तिम्रो।'],
    ['For many days Israel too would live with no king and no altar. Then they would come back, trembling, to God and his goodness.', 'इस्राएल पनि धेरै दिनसम्म राजा र वेदीविना बस्नेथियो। त्यसपछि तिनीहरू काम्दै परमेश्वर र उहाँको भलाइतिर फर्कनेथिए।']]);

  scene('4:1-19,5:1-15', 'threshing', { light: 'dawn>dusk', props: 'idol@220,s=.8,in=3.95 lion@-250,s=.9,in=5.95', cast: 'hosea@0 priest@-180,out=5.95 merchant@-240,out=5.95' }, [
    ['hosea', 'There is no truth in the land, and no kindness, only cursing, lying and killing. My people are destroyed for lack of knowledge, and you priests are to blame!', 'देशमा सत्य छैन, दया छैन, सराप, झूट र हत्या मात्र छ। ज्ञानको कमीले मेरा मानिस नष्ट हुन्छन्, र दोष तिमी पुजारीहरूकै हो!'],
    ['lord', 'You have thrown away knowledge, so I will throw you away from being my priest.', 'तैँले ज्ञानलाई फालेको छस्, त्यसैले म तँलाई मेरो पुजारी हुनबाट फाल्नेछु।'],
    ['lord', 'You priests feed on the sins of my people, and are glad when they do wrong. Like people, like priest.', 'पुजारीहरू हो, तिमीहरू मेरा मानिसका पापमा पालिन्छौ, र तिनीहरूले गलत गर्दा खुसी हुन्छौ। जस्ता मानिस, त्यस्तै पुजारी।'],
    ['hosea', 'The land itself mourns, and the birds and the fish are dying.', 'भूमि आफै शोक गर्छ, र चरा र माछाहरू मर्दैछन्।'],
    ['hosea', 'They ask advice from a piece of wood, and burn incense under the oaks, because the shade is pleasant.', 'तिनीहरू काठको टुक्रासँग सल्लाह माग्छन्, र छाया रमाइलो भएकाले फलाँटमुनि धूप बाल्छन्।'],
    ['hosea', 'They play with idols, like a stubborn cow. Ephraim is tied to them. Leave him alone.', 'तिनीहरू अटेरी गाईझैँ मूर्तिसँग लाग्छन्। एफ्राइम तिनमै बाँधिएको छ। त्यसलाई छोडिदेओ।'],
    ['lord', 'I will be like a lion to Ephraim. I will go back to my place, until they look for my face.', 'म एफ्राइमका निम्ति सिंहझैँ हुनेछु। तिनीहरूले मेरो मुहार नखोजुन्जेल म आफ्नो ठाउँमा फर्कनेछु।'],
    ['Ephraim saw that he was sick, and sent to the king of Assyria. But that king cannot heal him.', 'एफ्राइमले आफू बिरामी भएको देख्यो, र अश्शूरका राजाकहाँ मानिस पठायो। तर ती राजाले उसलाई निको पार्न सक्दैनन्।']]);
});

part('Like the morning mist', 'बिहानको कुहिरोझैँ', () => {
  scene('6:1-11,7:1-16', 'room', { light: 'dawn>day', props: 'fire@170,s=.7,in=3.95 bread@90,y=714,in=3.95 dove@130,h=120,fly=1,in=4.95', cast: 'hosea@-40 folk@-150,out=3.95' }, [
    ['"Come, let us go back to the LORD," they said. "He has torn us, and he will heal us. On the third day he will raise us up."', '"आओ, परमप्रभुतिर फर्कौँ," तिनीहरूले भने। "उहाँले हामीलाई च्यात्नुभएको छ, र निको पार्नुहुनेछ। तेस्रो दिनमा उहाँले हामीलाई उठाउनुहुनेछ।"'],
    ['hosea', 'Let us know the LORD. He will come to us like the rain, as surely as the dawn.', 'परमप्रभुलाई चिनौँ। उहाँ बिहानी जत्तिकै निश्चय, वर्षाझैँ हामीकहाँ आउनुहुनेछ।'],
    ['lord', 'What shall I do with you, Ephraim? Your love is like the morning mist. I want mercy, and not sacrifice.', 'ए एफ्राइम, म तँलाई के गरूँ? तेरो प्रेम बिहानीको कुहिरोजस्तै छ। म बलिदान होइन, दया चाहन्छु।'],
    ['hosea', 'Like Adam, they broke the covenant. Gangs of priests lie in wait on the road, like robbers.', 'आदमझैँ तिनीहरूले करार तोडे। पुजारीहरूका हुल बाटोमा लुटेराझैँ ढुकेर बस्छन्।'],
    ['hosea', 'They are all hot as an oven that the baker need not stir. They eat up their kings, and none of them calls to me, he says.', 'तिनीहरू सबै रोटी पकाउनेले चलाउनु नपर्ने चुल्होझैँ तातिएका छन्। तिनीहरू आफ्ना राजाहरूलाई खाइदिन्छन्, र कसैले मलाई पुकार्दैन, उहाँ भन्नुहुन्छ।'],
    ['hosea', 'Ephraim is a flat loaf that no one turned over, burnt on one side and raw on the other. He is like a silly dove, calling to Egypt, then flying to Assyria.', 'एफ्राइम नपल्टाइएको रोटी हो, एकापट्टि डढेको र अर्कोपट्टि काँचो। ऊ मूर्ख ढुकुरझैँ मिश्रलाई बोलाउँछ, र त्यसपछि अश्शूरतिर उड्छ।'],
    ['hosea', 'Strangers eat up his strength, and he does not know it. Grey hairs have come on his head, and he does not notice.', 'परदेशीहरूले उसको बल खाइरहेका छन्, र उसलाई थाहा छैन। उसको टाउकोमा सेता रौँ आएका छन्, र उसले देख्दैन।'],
    ['hosea', 'They do not cry to me from their hearts, he says. They are like a bow that will not shoot straight.', 'तिनीहरू हृदयबाट मलाई पुकार्दैनन्, उहाँ भन्नुहुन्छ। तिनीहरू सिधा नहान्ने धनुझैँ छन्।']]);

  scene('8:1-14', 'field', { light: 'day>storm', props: 'goldcalf@180,s=1,out=3.95 dust@200,in=1.95,out=3.95', cast: 'hosea@0' }, [
    ['hosea', 'Put the trumpet to your mouth! Something like an eagle is over the house of the LORD.', 'तुरही मुखमा लगाऊ! परमप्रभुको भवनमाथि गरुडजस्तो केही छ।'],
    ['lord', 'They set up kings without asking me. With their silver they made themselves idols.', 'तिनीहरूले मलाई नसोधी राजाहरू बनाए। आफ्नो चाँदीले तिनीहरूले मूर्ति बनाए।'],
    ['hosea', 'They sow the wind, and they will reap the storm. The calf of Samaria will be broken in pieces.', 'तिनीहरूले बतास छर्छन्, र आँधीको कटनी गर्नेछन्। सामरियाको बाछो टुक्रा-टुक्रा हुनेछ।'],
    ['hosea', 'The stalk has no grain. If it did, strangers would swallow it up. Israel is swallowed up already.', 'डाँठमा अन्न छैन। भए पनि परदेशीहरूले निल्ने थिए। इस्राएल त निलिसकिएको छ।'],
    ['hosea', 'I could write ten thousand laws for them, he says, and they would think them strange. They have forgotten their maker, and built palaces.', 'म तिनीहरूका निम्ति दस हजार व्यवस्था लेखूँ, उहाँ भन्नुहुन्छ, र तिनीहरूले त्यो बिरानो ठान्नेछन्। तिनीहरूले आफ्ना सृष्टिकर्तालाई बिर्सेर महलहरू बनाएका छन्।']]);

  scene('9:1-17,10:1-15', 'vineyard', { light: 'dusk>spring', props: 'thorns@-220,s=.9,out=5.95', cast: 'hosea@0 man4@130,out=5.95 man1@180,out=5.95', rain: k => seg(k, 6, 6.4) }, [
    ['hosea', 'Do not dance for joy, Israel. The threshing floor will not feed you, and you will eat your bread in Assyria.', 'इस्राएल, आनन्दले ननाच। खलाले तिमीहरूलाई खुवाउनेछैन, र तिमीहरूले आफ्नो रोटी अश्शूरमा खानेछौ।'],
    ['"The prophet is a fool," they say. "The man of the spirit is mad."', '"अगमवक्ता मूर्ख हो," तिनीहरू भन्छन्। "आत्माको मानिस पागल हो।"'],
    ['lord', 'Finding Israel was like finding grapes in the desert. But they came to Baal, and became as hateful as the thing they loved.', 'इस्राएललाई भेट्टाउनु मरुभूमिमा अङ्गुर भेट्टाएझैँ थियो। तर तिनीहरू बालकहाँ गए, र आफूले प्रेम गरेको कुराजस्तै घृणित भए।'],
    ['hosea', 'Ephraim\'s glory will fly away like a bird. Even if they bring up children, they will lose them.', 'एफ्राइमको महिमा चराझैँ उडेर जानेछ। तिनीहरूले छोराछोरी हुर्काए पनि गुमाउनेछन्।'],
    ['hosea', 'Israel is a vine full of fruit. The more fruit, the more altars. They will say to the mountains, "Cover us!"', 'इस्राएल फलले भरिएको दाख हो। जति धेरै फल, त्यति धेरै वेदी। तिनीहरूले पहाडहरूलाई भन्नेछन्, "हामीलाई ढाक!"'],
    ['hosea', 'You have ploughed wickedness, and harvested wrong, and eaten the fruit of lies.', 'तिमीहरूले दुष्टता जोत्यौ, अन्याय कटनी गर्यौ, र झूटको फल खायौ।'],
    ['hosea', 'Break up your hard ground! It is time to seek the LORD, until he comes and rains goodness on you.', 'आफ्नो कडा जमिन जोत! परमप्रभुलाई खोज्ने समय यही हो, जबसम्म उहाँ आएर तिमीहरूमाथि भलाइ बर्साउनुहुन्न।']]);
});

part('How can I give you up?', 'म तँलाई कसरी त्यागूँ?', () => {
  scene('11:1-12,12:1-14', 'garden', { light: 'dusk>dawn', cast: 'hosea@-60 man5@60,out=4.95 boy@100,out=4.95 jacob@90,in=4.95 angel@160,in=4.95' }, [
    ['lord', 'When Israel was a child I loved him, and out of Egypt I called my son. It was I who taught him to walk, holding him by the arms. But he did not know it.', 'इस्राएल बालक हुँदा मैले त्यसलाई प्रेम गरेँ, र मिश्रबाट मैले आफ्नो छोरोलाई बोलाएँ। हात समातेर त्यसलाई हिँड्न सिकाउने म नै थिएँ। तर त्यसले जानेन।'],
    ['lord', 'I lifted the yoke from their necks, and bent down to feed them. And the more I called, the further they went.', 'मैले तिनीहरूको घाँटीबाट जुवा उठाएँ, र तिनीहरूलाई खुवाउन निहुरिएँ। अनि मैले जति बोलाएँ, तिनीहरू त्यति नै टाढा गए।'],
    ['hosea', 'They will not go back to Egypt, he says, but Assyria will be their king, because they would not come back to me.', 'तिनीहरू मिश्र फर्कनेछैनन्, उहाँ भन्नुहुन्छ, तर अश्शूर तिनीहरूको राजा हुनेछ, किनभने तिनीहरूले मकहाँ फर्कन मानेनन्।'],
    ['lord', 'How can I give you up, Ephraim? How can I hand you over, Israel? My heart turns within me. I am God, and not a man.', 'ए एफ्राइम, म तँलाई कसरी त्यागूँ? ए इस्राएल, म तँलाई कसरी अरूकहाँ सुम्पूँ? मेरो हृदय मभित्रै बदलिन्छ। म परमेश्वर हुँ, मानिस होइन।'],
    ['lord', 'They will come home trembling like birds from Egypt, like doves from Assyria.', 'तिनीहरू मिश्रबाट चराझैँ, अश्शूरबाट ढुकुरझैँ काम्दै घर आउनेछन्।'],
    ['hosea', 'Jacob held his brother\'s heel before he was born, and wrestled with the angel, and wept. You too, hold on to love and justice, and wait for your God.', 'याकूबले जन्मनुअगि नै आफ्नो दाजुको कुर्कुच्चो समाते, र स्वर्गदूतसँग कुस्ती खेले, र रोए। तिमीहरू पनि प्रेम र न्यायलाई समातिराख, र आफ्ना परमेश्वरको प्रतीक्षा गर।'],
    ['hosea', 'Ephraim feeds on the wind. "How rich I have become!" he says. "No one will find any wrong in me."', 'एफ्राइमले बतास खान्छ। "म कति धनी भएको छु!" ऊ भन्छ। "कसैले ममा कुनै गल्ती भेट्टाउनेछैन।"'],
    ['lord', 'I am the LORD your God, ever since Egypt. I will make you live in tents again, as in the old days.', 'मिश्रदेखि नै म परमप्रभु तिमीहरूको परमेश्वर हुँ। म तिमीहरूलाई पुराना दिनमा झैँ फेरि पालमा बसाउनेछु।']]);

  scene('13:1-16,14:1-9', 'garden', { light: 'dusk>dawn', props: 'lion@240,s=.9,out=4.95 flowers@150,s=1.1,in=6.95 cedar@-250,s=1,in=6.95', cast: 'hosea@-60 folk@130,in=4.95,bow' }, [
    ['They kiss calves of silver. They will be like smoke from a window, like dew that is gone by morning.', 'तिनीहरू चाँदीका बाछालाई चुम्बन गर्छन्। तिनीहरू झ्यालबाट निस्कने धुवाँझैँ, बिहानै हराउने शीतझैँ हुनेछन्।'],
    ['lord', 'I knew you in the desert, in the dry land. When I fed them they were full, and then they forgot me.', 'मैले तँलाई मरुभूमिमा, सुक्खा देशमा चिनेँ। मैले खुवाउँदा तिनीहरू अघाए, र त्यसपछि मलाई बिर्से।'],
    ['Still there are terrible words: he will come on them like a lion, and the city will fall by the sword.', 'तैपनि डरलाग्दा वचनहरू छन्: उहाँ तिनीहरूमाथि सिंहझैँ आउनुहुनेछ, र सहर तरवारले ढल्नेछ।'],
    ['lord', 'You asked me, "Give me a king." I gave you a king in my anger, and took him away in my wrath.', 'तिमीहरूले मलाई माग्यौ, "हामीलाई राजा दिनुहोस्।" मैले आफ्नो रिसमा तिमीहरूलाई राजा दिएँ, र क्रोधमा उसलाई हटाएँ।'],
    ['lord', 'Shall I save them from the grave? Death, where are your plagues?', 'के म तिनीहरूलाई चिहानबाट बचाऊँ? ए मृत्यु, तेरा विपत्तिहरू कहाँ छन्?'],
    ['hosea', 'Come back to the LORD, Israel. Take words with you, and say, "Forgive us."', 'इस्राएल, परमप्रभुकहाँ फर्क। आफूसँग वचन लैजाओ, र भन, "हामीलाई क्षमा गर्नुहोस्।"'],
    ['hosea', 'Assyria will not save us. We will not ride on horses. And we will never again say "our gods" to what our own hands made. In you the orphan finds pity.', 'अश्शूरले हामीलाई बचाउनेछैन। हामी घोडामा चढ्नेछैनौँ। र आफ्नै हातले बनाएको कुरालाई फेरि कहिल्यै "हाम्रा देवता" भन्नेछैनौँ। तपाईंमा अनाथले दया पाउँछ।'],
    ['lord', 'I will heal them, and love them freely. I will be like the dew to Israel, and he will blossom like a lily.', 'म तिनीहरूलाई निको पार्नेछु, र सित्तैमा प्रेम गर्नेछु। म इस्राएलको निम्ति शीतझैँ हुनेछु, र त्यो लिली फूलझैँ फुल्नेछ।'],
    ['lord', 'People will live in his shade again. I am like a green tree. Your fruit comes from me.', 'मानिसहरू फेरि उसको छायामा बस्नेछन्। म हरियो रूखजस्तो हुँ। तिम्रो फल मबाट आउँछ।'],
    ['Whoever is wise, let him understand these things. The ways of the LORD are right.', 'बुद्धिमान् हुनेले यी कुरा बुझोस्। परमप्रभुका मार्ग ठीक छन्।'], 1]);
});
