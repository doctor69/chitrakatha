/* Jonah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ jonah: { like: 'prophet', name: ['Jonah', 'योना'], mantle: '#3E7A6A' }, captain2: { like: 'man4', name: ['The captain', 'कप्तान'], rough: 1 }, nineveh: { like: 'assyrian', name: ['The king of Nineveh', 'निनवेका राजा'], hat: 'crown' } });

part('The man who ran away', 'भागेका मानिस', () => {
  scene('1:1-3', 'shore', { light: 'day>dusk', props: 'boat@230,s=.9', cast: 'jonah@-60,mv=2>3:180 merchant@170' }, [
    ['lord', 'Get up, go to the great city of Nineveh, and speak against it. I have seen its wickedness.', 'उठ्, त्यो ठूलो सहर निनवेमा जा, र त्यसको विरुद्धमा बोल्। मैले त्यसको दुष्टता देखेको छु।'],
    ['Nineveh was the capital of Assyria, Israel\'s cruellest enemy.', 'निनवे इस्राएलको सबैभन्दा क्रूर शत्रु अश्शूरको राजधानी थियो।'],
    ['Jonah got up, and ran the other way. At Joppa he found a ship bound for Tarshish, at the far end of the sea, and paid the fare.', 'योना उठे, र उल्टोतिर भागे। योप्पामा उनले समुद्रको पल्लो छेउको तर्शीश जाने जहाज भेट्टाए, र भाडा तिरे।']]);
  scene('1:4-16', 'storm', { light: 'storm>dawn', rain: k => 1 - seg(k, 5.9, 6.4), props: 'boat@0,y=712,s=1.5,rough=2 lightning@240,out=5.95', cast: 'jonah@110,y=672,z=-10,out=5.95 captain2@-30,y=672,z=-10 man1@-100,y=672,z=-10,up man2@-160,y=672,z=-10,up' }, [
    ['The LORD threw a great wind on the sea. The ship was about to break up, and every sailor cried to his own god. Jonah was below, fast asleep.', 'परमप्रभुले समुद्रमा ठूलो बतास पठाउनुभयो। जहाज फुट्नै लागेको थियो, र हरेक नाविकले आ-आफ्नो देवतालाई पुकारे। योना तल मस्त निद्रामा थिए।'],
    ['They threw the cargo into the sea, to make the ship lighter.', 'जहाज हलुका पार्न तिनीहरूले सामान समुद्रमा फाले।'],
    ['captain2', 'How can you sleep? Get up and call on your god! Perhaps he will think of us.', 'तिमी कसरी सुत्न सक्छौ? उठ, र आफ्नो देवतालाई पुकार! सायद उनले हामीलाई सम्झनेछन्।'],
    ['They cast lots to find the cause, and the lot fell on Jonah.', 'कारण पत्ता लगाउन तिनीहरूले चिट्ठा हाले, र चिट्ठा योनालाई पर्यो।'],
    ['"Who are you? Where do you come from? What have you done?" they asked him all at once.', '"तिमी को हौ? कहाँबाट आएका हौ? तिमीले के गरेका छौ?" तिनीहरूले एकैचोटि उनलाई सोधे।'],
    ['jonah', 'I am running from the God who made the sea and the land. Pick me up and throw me in, and it will grow calm.', 'म समुद्र र भूमि बनाउनुहुने परमेश्वरबाट भाग्दै छु। मलाई उठाएर समुद्रमा फालिदेओ, र यो शान्त हुनेछ।'],
    ['They were good men, and first they rowed as hard as they could. Then they prayed for forgiveness, and threw him overboard. And the sea lay still.', 'तिनीहरू असल मानिस थिए, र पहिले सकेसम्म जोडले डुङ्गा खियाए। त्यसपछि क्षमाको निम्ति प्रार्थना गरे, र उनलाई समुद्रमा फाले। अनि समुद्र शान्त भयो।']]);
  scene('1:17,2:1-9', 'deep', { light: 'night>dark', props: 'bigfish@0,y=610,s=1.5', cast: 'jonah@-30,y=690,s=.75,kneel,pray,in=0.95,z=60', front: (k, t) => glow(-30, 620, 190, 'rgba(255,236,170,1)', .55*seg(k, 0.9, 1.3)) }, [
    ['The LORD had made ready a great fish to swallow Jonah. He was inside it three days and three nights.', 'परमप्रभुले योनालाई निल्न एउटा ठूलो माछा तयार पार्नुभएको थियो। उनी तीन दिन र तीन रात त्यसको पेटमा रहे।'],
    ['jonah', 'I called to you from the heart of the sea, and you heard me. Weeds were wrapped around my head. I sank to the roots of the mountains.', 'समुद्रको गहिराइबाट मैले तपाईंलाई पुकारेँ, र तपाईंले सुन्नुभयो। मेरो टाउकोमा झ्याउ बेरिएको थियो। म पर्वतहरूका फेदसम्म डुबेँ।'],
    ['jonah', 'The waters closed over me. I said, "I am driven out of your sight." Yet I will look again toward your holy temple.', 'पानीले मलाई ढाक्यो। मैले भनेँ, "म तपाईंको नजरबाट फालिएँ।" तैपनि म फेरि तपाईंको पवित्र मन्दिरतिर हेर्नेछु।'],
    ['jonah', 'But you brought my life up from the pit. Salvation comes from the LORD!', 'तर तपाईंले मेरो जीवनलाई खाल्डोबाट माथि ल्याउनुभयो। उद्धार परमप्रभुबाटै आउँछ!']]);
  scene('2:10,3:1-10', 'gate', { light: 'dawn>dusk', props: 'dust@220,in=3.9 sheep@-250,n=3,in=3.9', cast: 'jonah@0,up nineveh@150,in=2.9,sit,sad folk@-130,in=2.9,sad folkw@-185,in=2.9,sad boy@225,in=2.9,sad' }, [
    ['The fish put him out on dry land. And the word came a second time: "Get up, go to Nineveh."', 'माछाले उनलाई सुक्खा जमिनमा ओकल्यो। अनि वचन दोस्रो पटक आयो: "उठ्, निनवेमा जा।"'],
    ['This time he went. The city was so large that it took three days to walk through it.', 'यस पल्ट उनी गए। सहर यति ठूलो थियो कि त्यसलाई पार गर्न तीन दिन हिँड्नुपर्थ्यो।'],
    ['jonah', 'Forty days more, and Nineveh will be overthrown!', 'अबको चालीस दिनमा निनवे नाश हुनेछ!'],
    ['And they believed it. From the greatest to the smallest they put on sackcloth. The king came down from his throne and sat in ashes.', 'अनि तिनीहरूले पत्याए। ठूलादेखि सानासम्म सबैले भाङ्ग्रा लगाए। राजा सिंहासनबाट ओर्लेर खरानीमा बसे।'],
    ['Even the animals were made to fast. "Who knows?" said the king. "God may yet turn back." And when God saw what they did, he did not destroy them.', 'पशुहरूलाई समेत उपवास बसाइयो। "कसलाई थाहा?" राजाले भने। "परमेश्वर अझै फर्कनुहोला।" अनि तिनीहरूले गरेको देखेर परमेश्वरले तिनीहरूलाई नाश गर्नुभएन।']]);
  scene('4:1-11', 'hills', { light: 'dusk>noon', props: 'hut@110,s=.9 vine@20,s=1,in=2.95,out=3.95', cast: 'jonah@0,sit,mad' }, [
    ['Jonah was furious.', 'योना असाध्यै रिसाए।'],
    ['jonah', 'I knew it! That is why I ran away. I knew that you are kind and slow to anger, and that you would forgive them. Let me die!', 'मलाई थाहा थियो! त्यसैले त म भागेँ। तपाईं कृपालु र रिसाउनमा ढिला हुनुहुन्छ, र तिनीहरूलाई क्षमा गर्नुहुनेछ भनी मलाई थाहा थियो। मलाई मर्न दिनुहोस्!'],
    ['lord', 'Are you right to be angry?', 'के तेरो रिस ठीक हो?'],
    ['He sat outside the city to see what would happen. God made a plant grow up over his head, and he was very glad of its shade.', 'के हुन्छ भनी हेर्न उनी सहरबाहिर बसे। परमेश्वरले उनको शिरमाथि एउटा बिरुवा उमार्नुभयो, र त्यसको छायामा उनी साह्रै खुसी भए।'],
    ['At dawn God sent a worm, and the plant withered. Then came a hot wind and a burning sun, and Jonah was angry about the plant.', 'बिहान परमेश्वरले एउटा कीरा पठाउनुभयो, र बिरुवा ओइलायो। त्यसपछि तातो बतास र पोल्ने घाम आयो, र योना बिरुवाको कारण रिसाए।'],
    ['lord', 'You are sorry for a plant that you did not grow, that came up in a night and died in a night.', 'तैँले नउमारेको, एक रातमा उम्रेर एक रातमै मरेको बिरुवाको निम्ति तँलाई दुःख लाग्छ।'],
    ['lord', 'Should I not be sorry for that great city, with more than a hundred and twenty thousand people who do not know their right hand from their left, and many animals too?', 'दाहिने र देब्रे हात छुट्ट्याउन नजान्ने एक लाख बीस हजारभन्दा धेरै मानिस, र धेरै पशुहरू भएको त्यो ठूलो सहरको निम्ति के मलाई दया नलाग्नू?'],
    ['There the story ends, with a question. We are never told what Jonah answered.', 'कथा त्यहीँ, एउटा प्रश्नमा सकिन्छ। योनाले के जवाफ दिए, हामीलाई कहिल्यै बताइएन।'], 1]);
});
