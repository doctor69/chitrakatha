/* Lamentations. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
part('The city that weeps', 'रुने सहर', () => {
  scene('1:1-22', 'ruins', { light: 'dusk>night', props: 'smoke@-240,y=690,s=1 smoke@240,y=690,s=1', cast: 'woman3@0,sad,sit' }, [
    ['Five poems of grief for Jerusalem. In Hebrew four of them go through the alphabet, letter by letter, as if to cry from A to Z.', 'यरूशलेमको निम्ति शोकका पाँच कविता। हिब्रूमा तिनमध्ये चारवटा वर्णमालाका अक्षरैपिच्छे चल्छन्, मानौँ कदेखि ज्ञसम्म रुनु हो।'],
    ['How lonely sits the city that was full of people! She has become like a widow, she who was a queen among the lands.', 'मानिसले भरिएको सहर कति एक्लो बसेको छ! देशहरूका बीचमा रानीझैँ भएकी त्यो विधवाजस्तै भएकी छे।'],
    ['She weeps bitterly in the night, and her tears are on her cheeks. Of all her lovers there is no one to comfort her.', 'त्यो राति धुरुधुरु रुन्छे, र त्यसका गालामा आँसु छन्। त्यसका सबै प्रेमीमध्ये सान्त्वना दिने कोही छैन।'],
    ['The roads to Zion mourn, for no one comes to the feasts. Her children have gone away as captives. Jerusalem remembers all the lovely things she once had.', 'सियोनका बाटाहरूले शोक गर्छन्, किनभने चाडमा कोही आउँदैन। उसका छोराछोरी कैदी भएर गए। यरूशलेमले आफूसँग भएका सबै राम्रा कुरा सम्झन्छ।'],
    ['woman3', 'Is it nothing to you, all you who pass by? Look and see if there is any sorrow like my sorrow.', 'हे बाटो हिँड्नेहरू, के यो तिमीहरूलाई केही होइन? मेरो शोकजस्तो कुनै शोक छ कि, हेर।', 'Zion', 'सियोन'],
    ['woman3', 'The LORD is right, for I rebelled. But hear me, all you peoples, and see my pain.', 'परमप्रभु ठीक हुनुहुन्छ, किनभने मैले विद्रोह गरेँ। तर ए सबै जातिहरू, मेरो कुरा सुन, र मेरो पीडा हेर।', 'The city of Jerusalem', 'यरूशलेम सहर']]);

  scene('2:1-22', 'jerusalem', { light: 'dark>night', props: 'fire@-230,s=.8 smoke@220,y=690,s=1', cast: 'elder@-120,sad,sit old@-60,sad,sit girl@60,sad,bow jeremiah@190,sad' }, [
    ['The Lord himself has become like an enemy, says the poet. He has thrown down his own altar, and left his own house.', 'प्रभु आफै शत्रुझैँ हुनुभएको छ, कवि भन्छन्। उहाँले आफ्नै वेदी फाल्नुभएको छ, र आफ्नै भवन त्याग्नुभएको छ।'],
    ['The elders sit on the ground in silence, with dust on their heads.', 'धर्मगुरुहरू टाउकोमा धूलो हालेर चुपचाप भुइँमा बस्छन्।'],
    ['My eyes are worn out with weeping, he says. What can I compare you with, daughter of Jerusalem? Your wound is as deep as the sea.', 'रोएर मेरा आँखा थाकेका छन्, उनी भन्छन्। ए यरूशलेमकी छोरी, म तँलाई केसँग तुलना गरूँ? तेरो घाउ समुद्रझैँ गहिरो छ।'],
    ['Little children ask their mothers, "Where is the bread?"', 'साना बालबालिका आफ्ना आमासँग सोध्छन्, "रोटी कहाँ छ?"'],
    ['Your prophets saw empty visions, and did not show you your wrong. People who go by clap their hands. "Is this the city they called the joy of the whole earth?"', 'तेरा अगमवक्ताहरूले खोक्रा दर्शन देखे, र तेरो गल्ती तँलाई देखाएनन्। बाटो हिँड्नेहरू ताली बजाउँछन्। "सारा पृथ्वीको आनन्द भनिने सहर यही हो?"'],
    ['Get up, cry out in the night! Pour out your heart like water before the Lord, and lift your hands for the lives of your children.', 'उठ्, राति चिच्च्या! प्रभुको सामु आफ्नो हृदय पानीझैँ खन्या, र आफ्ना बालबच्चाको जीवनको निम्ति हात उठा।'], .6]);
});

part('New every morning', 'हरेक बिहान नयाँ', () => {
  scene('3:1-66', 'cave', { light: 'dark>dawn', props: 'light@0,s=1,in=2.95', cast: 'old@0,sad' }, [
    ['old', 'I am the man who has seen trouble. He has led me into darkness, and not into light. He has walled me in.', 'दुर्दशा देख्ने मानिस म नै हुँ। उहाँले मलाई ज्योतिमा होइन, अन्धकारमा डोर्याउनुभयो। उहाँले मलाई पर्खालले घेर्नुभयो।', 'The poet', 'कवि'],
    ['old', 'When I cry for help, he shuts out my prayer. He has filled me with bitter herbs, and broken my teeth with gravel. I have forgotten what happiness is.', 'म सहायताका निम्ति पुकार्दा उहाँले मेरो प्रार्थना रोक्नुहुन्छ। उहाँले मलाई तीतो झारले भर्नुभएको छ, र गिट्टीले मेरा दाँत भाँच्नुभएको छ। आनन्द के हो, मैले बिर्सेको छु।'],
    ['old', 'But this I call to mind, and so I have hope:', 'तर म यो कुरा सम्झन्छु, र त्यसैले मलाई आशा छ:', 'The poet', 'कवि'],
    ['old', 'The love of the LORD never ends. His mercies are new every morning. Great is your faithfulness.', 'परमप्रभुको प्रेम कहिल्यै सकिँदैन। उहाँको दया हरेक बिहान नयाँ हुन्छ। तपाईंको विश्वसनीयता महान् छ।', 'The poet', 'कवि'],
    ['old', 'It is good to wait quietly. For he does not willingly bring grief to anyone. Let us search our ways, and come back to him.', 'चुपचाप पर्खनु असल हो। किनकि उहाँले राजीखुसीले कसैलाई दुःख दिनुहुन्न। हामी आफ्ना चाल जाँचौँ, र उहाँकहाँ फर्कौँ।', 'The poet', 'कवि'],
    ['old', 'Why should anyone complain while he is still alive? We have sinned, and my eyes flow like rivers, until the LORD looks down from heaven and sees.', 'मानिसले जीवित छँदै किन गुनासो गर्ने? हामीले पाप गर्यौँ, र परमप्रभुले स्वर्गबाट तल हेरेर नदेखुन्जेल मेरा आँखा नदीझैँ बग्छन्।'],
    ['old', 'I called your name from the depths of the pit. You came near, and said, "Do not be afraid."', 'खाल्डोको गहिराइबाट मैले तपाईंको नाउँ पुकारेँ। तपाईं नजिक आउनुभयो, र भन्नुभयो, "नडरा।"', 'The poet', 'कवि']]);

  scene('4:1-22', 'ruins', { light: 'dusk>dark', props: 'gold@-190,y=716,s=.6 jar@160,y=714,s=.9', cast: 'folk@-120,sad folkw@-60,sad boy@10,sad woman2@150,sad' }, [
    ['How dim the gold has become! The children of Zion, worth their weight in gold, are treated like clay pots.', 'सुन कति धमिलो भएको छ! आफ्नो तौलजत्तिकै सुनका मूल्यका सियोनका छोराछोरीलाई माटाका भाँडाझैँ ठानिन्छ।'],
    ['Even jackals feed their young. But the baby\'s tongue sticks to the roof of its mouth for thirst, and children beg for bread, and no one gives it.', 'स्यालले पनि आफ्ना बच्चालाई दूध चुसाउँछन्। तर दूधे बालकको जिब्रो तिर्खाले तालुमा टाँसिन्छ, र केटाकेटी रोटी माग्छन्, र कसैले दिँदैन।'],
    ['The siege was terrible. Hunger drove people to things that no one should ever have to do, and the book does not hide it.', 'घेराबन्दी डरलाग्दो थियो। भोकले मानिसहरूलाई कसैले कहिल्यै गर्न नपर्ने कुरासम्म पुर्यायो, र पुस्तकले त्यो लुकाउँदैन।'],
    ['No king on earth would have believed that an enemy could come in at the gates of Jerusalem. It was for the sins of her prophets and her priests.', 'यरूशलेमका ढोकाबाट शत्रु पस्न सक्छ भनी पृथ्वीको कुनै राजाले पत्याउनेथिएन। यो उसका अगमवक्ता र पुजारीहरूका पापका कारण भयो।'],
    ['Our end came near. The king, the breath of our life, was caught in their pits. But your punishment is over, daughter of Zion.', 'हाम्रो अन्त्य नजिक आयो। हाम्रो जीवनको सास, राजा, तिनीहरूका खाडलमा पर्यो। तर ए सियोनकी छोरी, तेरो दण्ड सकिएको छ।']]);

  scene('5:1-22', 'ruins', { light: 'dark>dawn', props: 'jar@-160,y=714,s=.9', cast: 'old@0,pray folk@-120,sad boy@90,sad oldwoman@150,sad' }, [
    ['We have become orphans. We must pay for our own water. The joy has gone out of our hearts, and our dancing has turned to mourning.', 'हामी अनाथ भएका छौँ। हामीले आफ्नै पानीको पैसा तिर्नुपर्छ। हाम्रा हृदयबाट आनन्द गएको छ, र हाम्रो नाच शोकमा बदलिएको छ।'],
    ['Slaves rule over us. Boys stagger under loads of wood. The old men have left the gate, and the young men their music.', 'दासहरूले हामीमाथि शासन गर्छन्। केटाहरू दाउराको भारीले लरखराउँछन्। वृद्धहरूले ढोका छोडे, र जवानहरूले आफ्नो सङ्गीत।'],
    ['The crown has fallen from our head. Foxes walk on Mount Zion.', 'हाम्रो शिरबाट मुकुट खसेको छ। सियोन पहाडमा फ्याउराहरू हिँड्छन्।'],
    ['old', 'But you, LORD, remain for ever. Why do you forget us for so long? Bring us back to you, and we will come back. Make our days new, as they were before.', 'तर हे परमप्रभु, तपाईं सधैँ रहनुहुन्छ। तपाईं हामीलाई यति लामो समय किन बिर्सनुहुन्छ? हामीलाई आफूकहाँ फर्काउनुहोस्, र हामी फर्कनेछौँ। हाम्रा दिनहरू पहिलेझैँ नयाँ पार्नुहोस्।', 'The people', 'मानिसहरू'],
    ['There the book stops, without an answer. It only keeps on asking.', 'पुस्तक त्यहीँ रोकिन्छ, जवाफविना। यसले सोधिरहन्छ मात्र।'], 1]);
});
