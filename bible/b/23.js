/* Isaiah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ ahaz: { like: 'king', name: ['King Ahaz', 'राजा आहाज'], mantle: '#5A5A3A' }, isaiahw: { like: 'woman1', name: ['Isaiah\'s wife', 'यशैयाकी पत्नी'] }, shebna: { like: 'merchant', name: ['Shebna', 'शेब्ना'] }, sennacherib: { like: 'assyrian', name: ['The Assyrian commander', 'अश्शूरी सेनापति'] }, servantl: { like: 'man5', name: ['The servant', 'सेवक'], rough: 1, mantle: '#8A7A6A' }, seraph: { like: 'angel', name: ['The seraphim', 'सराफहरू'] } });

part('Here I am, send me', 'म यहाँ छु, मलाई पठाउनुहोस्', () => {
  scene('1:1-31', 'jerusalem', { light: 'dusk>dawn', props: 'ox@220 donkey@300,s=.9', cast: 'isaiah@0,up man4@-120 merchant@-180' }, [
    ['Isaiah, son of Amoz, saw these things about Judah in the days of four kings: Uzziah, Jotham, Ahaz and Hezekiah.', 'आमोजका छोरा यशैयाले चार राजा, उज्जियाह, योताम, आहाज र हिजकियाका दिनमा यहूदाको विषयमा यी कुरा देखे।'],
    ['isaiah', 'The ox knows its owner, and the donkey its master\'s crib, but my people do not know me, says the LORD.', 'गोरुले आफ्नो मालिक चिन्छ, र गधाले मालिकको डुँड, तर मेरा मानिसले मलाई चिन्दैनन्, परमप्रभु भन्नुहुन्छ।'],
    ['isaiah', 'Your country is burned, and your cities are eaten up by strangers. Zion is left like a hut in a field of cucumbers.', 'तिमीहरूको देश जलेको छ, र परदेशीहरूले तिमीहरूका सहर खाइरहेका छन्। सियोन काँक्रोबारीको छाप्रोझैँ छोडिएको छ।'],
    ['isaiah', 'If the LORD had not left us a few who lived, we would have become like Sodom.', 'यदि परमप्रभुले हाम्रा थोरै मानिस बाँकी नराख्नुभएको भए, हामी सदोमजस्तै हुने थियौँ।'],
    ['lord', 'Bring me no more empty gifts. When you lift up your hands to pray, I will turn my eyes away.', 'अब मलाई व्यर्थका भेटी नल्याओ। तिमीहरूले प्रार्थनामा हात उठाउँदा म आँखा फर्काउनेछु।'],
    ['lord', 'I am tired of your feasts. Your hands are full of blood. Wash yourselves! Learn to do good. Defend the orphan, plead for the widow.', 'तिमीहरूका चाडले म थाकेको छु। तिमीहरूका हात रगतले भरिएका छन्। आफूलाई धोओ! भलाइ गर्न सिक। अनाथको रक्षा गर, विधवाको पक्षमा बोल।'],
    ['lord', 'Come now, let us talk it over. Though your sins are scarlet, they shall be as white as snow.', 'अहिले आओ, हामी मिलेर कुरा गरौँ। तिमीहरूका पाप राता भए पनि ती हिउँजस्तै सेता हुनेछन्।'],
    ['isaiah', 'How the faithful city has become a bribe-taker! But I will make you pure again, says the LORD, and you will be called the city of what is right.', 'विश्वासी सहर कसरी घूसखोर भयो! तर म तँलाई फेरि शुद्ध पार्नेछु, परमप्रभु भन्नुहुन्छ, र तँ धार्मिकताको सहर भनिनेछस्।'],
    ['isaiah', 'But those who leave the LORD will be like an oak whose leaves are fading, like a garden without water.', 'तर परमप्रभुलाई छोड्नेहरू पात ओइलाएको फलाँटजस्तै, पानी नभएको बगैँचाजस्तै हुनेछन्।']]);

  scene('2:1-22', 'mountain', { light: 'dawn>dusk', props: 'sword@150,s=1,out=3.95 crowd@-340,kind=folk,n=14', cast: 'isaiah@0' }, [
    ['isaiah', 'In the last days the mountain of the LORD\'s house will stand above the hills, and all the nations will stream to it.', 'अन्तिम दिनहरूमा परमप्रभुको भवनको पर्वत पहाडहरूभन्दा माथि खडा हुनेछ, र सबै जाति त्यहाँ बग्दै आउनेछन्।'],
    ['isaiah', '"Come," they will say, "let us go up. He will teach us his ways, and we will walk in his paths."', '"आओ," तिनीहरूले भन्नेछन्, "माथि जाऔँ। उहाँले हामीलाई आफ्ना मार्ग सिकाउनुहुनेछ, र हामी उहाँका बाटामा हिँड्नेछौँ।"'],
    ['isaiah', 'They will beat their swords into ploughshares, and their spears into pruning hooks. Nation will not lift up sword against nation, and they will not learn war any more.', 'तिनीहरूले आफ्ना तरवार पिटेर फाली, र भाला पिटेर हँसिया बनाउनेछन्। जातिले जातिको विरुद्धमा तरवार उठाउनेछैन, र तिनीहरूले फेरि युद्ध सिक्नेछैनन्।'],
    ['isaiah', 'Their land is full of silver and gold, and there is no end to their horses. They bow down to what their own fingers have made.', 'तिनीहरूको देश चाँदी र सुनले भरिएको छ, र घोडाहरूको अन्त छैन। तिनीहरू आफ्नै औँलाले बनाएका कुराको सामु निहुरिन्छन्।'],
    ['isaiah', 'But first the proud will be brought low. People will throw their idols of silver and gold to the moles and the bats, and hide in the caves of the rocks.', 'तर पहिले घमण्डीहरू होच्याइनेछन्। मानिसहरूले आफ्ना चाँदी र सुनका मूर्ति छुचुन्द्रा र चमेरोलाई फालिदिनेछन्, र चट्टानका गुफामा लुक्नेछन्।'],
    ['isaiah', 'Stop trusting in man, who has only the breath in his nose.', 'मानिसमाथि भरोसा गर्न छोड, जसको नाकमा सास मात्र छ।']]);

  scene('3:1-26,4:1-6', 'street', { light: 'gold>dusk', props: 'cloudpillar@250,s=.6,in=5.95', cast: 'isaiah@-60 elder@70,out=2.95 queen@150,in=2.95 woman3@210,in=2.95' }, [
    ['isaiah', 'The bread and the water will run out, and boys will be their princes. One man will say to another, "You have a coat. You be our leader!"', 'रोटी र पानी सकिनेछ, र केटाहरू तिनीहरूका शासक हुनेछन्। एउटाले अर्कोलाई भन्नेछ, "तँसँग कोट छ। तँ हाम्रो नाइके हो!"'],
    ['isaiah', 'The young will be rude to the old, and the worst people to the best.', 'जवानले वृद्धको अपमान गर्नेछ, र नीचले आदरणीयको।'],
    ['isaiah', '"What you took from the poor is in your houses," says the LORD to the elders. "What do you mean by crushing my people?"', '"तिमीहरूले गरिबबाट लिएको कुरा तिमीहरूकै घरमा छ," परमप्रभु धर्मगुरुहरूलाई भन्नुहुन्छ। "मेरा मानिसलाई कुल्चनुको अर्थ के हो?"'],
    ['isaiah', 'And you rich women, who walk with your noses in the air and bells on your feet, your bracelets and your fine robes will be taken away.', 'अनि नाक ठाडो गरेर, पाउमा घण्टी बजाउँदै हिँड्ने धनी स्त्रीहरू हो, तिमीहरूका बाला र राम्रा पोशाक खोसिनेछन्।'],
    ['isaiah', 'Instead of perfume there will be a bad smell, and instead of a belt, a rope. Your men will fall in battle.', 'अत्तरको सट्टा दुर्गन्ध हुनेछ, र पटुकाको सट्टा डोरी। तिम्रा मानिसहरू युद्धमा ढल्नेछन्।'],
    ['isaiah', 'Seven women will take hold of one man. "We will eat our own bread," they will say. "Only let us carry your name."', 'सात जना स्त्रीले एक जना पुरुषलाई समात्नेछन्। "हामी आफ्नै रोटी खानेछौँ," तिनीहरू भन्नेछन्। "हामीलाई तपाईंको नाम मात्र दिनुहोस्।"'],
    ['isaiah', 'Then a beautiful branch will grow, and over Mount Zion there will be a cloud by day and a shining fire by night, and a shade from the heat.', 'त्यसपछि एउटा सुन्दर हाँगा पलाउनेछ, र सियोन पहाडमाथि दिनमा बादल र रातमा चम्कने आगो, र गर्मीबाट छाया हुनेछ।']]);

  scene('5:1-30', 'vineyard', { light: 'day>dusk', props: 'wall@-330,s=.8 thorns@180,s=1.1,in=0.95 crowd@360,kind=assyria,n=14,in=5.95', cast: 'isaiah@0' }, [
    ['isaiah', 'Let me sing you a song about my friend and his vineyard. He dug it, and cleared the stones, and planted the best vines.', 'म तिमीहरूलाई मेरा मित्र र उहाँको दाखबारीको गीत गाउँछु। उहाँले त्यो खन्नुभयो, ढुङ्गा हटाउनुभयो, र सबैभन्दा असल बोट लगाउनुभयो।'],
    ['isaiah', 'He looked for grapes, and it gave wild grapes.', 'उहाँले असल दाख खोज्नुभयो, र त्यसले जङ्गली दाख फलायो।'],
    ['isaiah', 'What more could he have done for it? Now he will take away its hedge, and it will be trampled, and no rain will fall on it.', 'उहाँले त्यसका निम्ति अरू के गर्न सक्नुहुन्थ्यो? अब उहाँले त्यसको बार हटाउनुहुनेछ, र त्यो कुल्चिनेछ, र त्यसमा पानी पर्नेछैन।'],
    ['isaiah', 'The vineyard is Israel. He looked for justice, and saw blood. He looked for goodness, and heard a cry. Woe to those who call evil good, and good evil!', 'दाखबारी इस्राएल हो। उहाँले न्याय खोज्नुभयो, र रगत देख्नुभयो। उहाँले भलाइ खोज्नुभयो, र चिच्च्याहट सुन्नुभयो। खराबीलाई असल र असललाई खराब भन्नेहरूलाई धिक्कार!'],
    ['isaiah', 'Woe to those who add house to house and field to field, until there is no room left! Woe to those who get up early to run after strong drink!', 'घरमाथि घर र खेतमाथि खेत थप्नेहरूलाई धिक्कार, जबसम्म अरूलाई ठाउँ बाँकी रहँदैन! मद्यको पछि दौडन बिहानै उठ्नेहरूलाई धिक्कार!'],
    ['isaiah', 'Woe to those who are wise in their own eyes, and let the guilty go free for a bribe!', 'आफ्नै आँखामा बुद्धिमान् हुने, र घूस लिएर दोषीलाई छोड्नेहरूलाई धिक्कार!'],
    ['isaiah', 'God will whistle for a nation from far away, and it will come, and none of its soldiers will be tired.', 'परमेश्वरले टाढाको जातिलाई सिट्ठी बजाएर बोलाउनुहुनेछ, र त्यो आउनेछ, र त्यसका कुनै सिपाही थाकेका हुनेछैनन्।'],
    ['isaiah', 'Their arrows are sharp. Their wheels are like a whirlwind, and their roar is like a lion\'s.', 'तिनीहरूका काँड तिखा छन्। तिनीहरूका पाङ्ग्रा भुमरीजस्ता छन्, र तिनीहरूको गर्जन सिंहको जस्तो।']]);

  scene('6:1-13', 'temple', { light: 'dusk>heaven', props: 'glory@0,h=420,s=1.3 smoke@0,s=1,in=0.95 altar@240,s=.8,fire=1', cast: 'isaiah@0,kneel seraph@-210,y=560,z=-20 seraph@180,id=s2,y=560,z=-20' }, [
    ['isaiah', 'In the year that King Uzziah died I saw the Lord, high and lifted up, and the hem of his robe filled the temple.', 'राजा उज्जियाह मरेको वर्ष मैले प्रभुलाई देखेँ, उच्च र महान्, र उहाँको वस्त्रको छेउले मन्दिर भरिएको थियो।'],
    ['isaiah', 'Each of the burning ones had six wings. With two they covered their faces, with two their feet, and with two they flew.', 'ती जलिरहेका प्राणीहरूका छ-छ पखेटा थिए। दुईले तिनीहरू आफ्नो मुहार ढाक्थे, दुईले पाउ, र दुईले उड्थे।'],
    ['seraph', 'Holy, holy, holy is the LORD of hosts! The whole earth is full of his glory!', 'सर्वशक्तिमान् परमप्रभु पवित्र, पवित्र, पवित्र हुनुहुन्छ! सारा पृथ्वी उहाँको महिमाले भरिएको छ!'],
    ['The doorposts shook at the sound of the voice, and the house was filled with smoke.', 'त्यो आवाजले ढोकाका चौकोस हल्लिए, र भवन धुवाँले भरियो।'],
    ['isaiah', 'Woe is me! I am a man of unclean lips, and my eyes have seen the King!', 'हाय मलाई! म अशुद्ध ओठ भएको मानिस हुँ, र मेरा आँखाले राजालाई देखेका छन्!'],
    ['One of them flew to him with a burning coal from the altar, and touched his mouth. "Your guilt is taken away."', 'तिनीहरूमध्ये एक वेदीबाट बलेको कोइला लिएर उनीकहाँ उडे, र उनको मुख छोए। "तिम्रो दोष हटाइयो।"'],
    ['lord', 'Whom shall I send? Who will go for us?', 'म कसलाई पठाऊँ? हाम्रो निम्ति को जान्छ?'],
    ['isaiah', 'Here I am. Send me.', 'म यहाँ छु। मलाई पठाउनुहोस्।'],
    ['lord', 'Go, and tell them. They will hear, and not understand. They will look, and not see.', 'जा, र तिनीहरूलाई भन्। तिनीहरूले सुन्नेछन्, र बुझ्नेछैनन्। तिनीहरूले हेर्नेछन्, र देख्नेछैनन्।'],
    ['"How long, Lord?" "Until the cities lie empty. But as a stump is left when an oak is cut down, a holy seed will be left."', '"कहिलेसम्म, प्रभु?" "सहरहरू रित्तो नहुन्जेल। तर फलाँट काट्दा ठुटो बाँकी रहेझैँ, पवित्र बीउ बाँकी रहनेछ।"'], .6]);
});

part('A child is born', 'एउटा बालक जन्मेको छ', () => {
  scene('7:1-25', 'road', { light: 'day>dusk', props: 'well@200,s=.9', cast: 'isaiah@-20 boy@-75 ahaz@110,sad man4@160' }, [
    ['Two kings marched on Jerusalem, and the heart of King Ahaz shook like trees in the wind. Isaiah went out to meet him with his little son.', 'दुई राजा यरूशलेममाथि चढे, र राजा आहाजको हृदय बतासमा रूख काँपेझैँ काँप्यो। यशैया आफ्नो सानो छोरासँग उनलाई भेट्न गए।'],
    ['The boy\'s name was a message: Shear-Jashub, "a few will come back."', 'त्यो केटाको नाम नै एउटा सन्देश थियो: शआर-याशूब, "थोरै फर्कनेछन्।"'],
    ['isaiah', 'Be calm. Those two are only smoking stumps of firewood. Ask God for a sign.', 'शान्त हुनुहोस्। ती दुई त धुवाँउँदै गरेका दाउराका ठुटा मात्र हुन्। परमेश्वरसँग चिन्ह माग्नुहोस्।'],
    ['isaiah', 'If you do not stand firm in your faith, you will not stand at all.', 'तपाईंहरू विश्वासमा दृढ रहनुभएन भने, खडै रहनुहुनेछैन।'],
    ['Ahaz would not ask. "Then the Lord himself will give you one. A young woman will bear a son, and call him Immanuel, God with us."', 'आहाजले मागेनन्। "त्यसो भए प्रभु आफैले दिनुहुनेछ। एउटी कन्याले छोरो जन्माउनेछिन्, र उनको नाउँ इम्मानुएल, हामीसँग परमेश्वर, राख्नेछिन्।"'],
    ['isaiah', 'Before the boy is old enough to choose good from evil, the land of those two kings will be empty. But then the king of Assyria will come.', 'त्यो बालकले असल र खराब छुट्याउन सक्ने हुनुअगि नै, ती दुई राजाको देश उजाड हुनेछ। तर त्यसपछि अश्शूरका राजा आउनेछन्।'],
    ['isaiah', 'The LORD will whistle for the fly from Egypt, and for the bee from Assyria, and they will settle in every valley.', 'परमप्रभुले मिश्रको झिँगा र अश्शूरको मौरीलाई सुसेलेर बोलाउनुहुनेछ, र ती हरेक उपत्यकामा बस्नेछन्।'],
    ['isaiah', 'Where a thousand vines stood, there will be only thorns.', 'हजार दाखका बोट भएको ठाउँमा काँढा मात्र हुनेछन्।']]);

  scene('8:1-22', 'street', { light: 'dusk>dark', props: 'scroll@130,y=620,out=2.95', cast: 'isaiah@-20 isaiahw@60,holds=baby:1 boy@-75' }, [
    ['Isaiah\'s own children were signs too. One of them had the longest name in the Bible: Maher-Shalal-Hash-Baz, "quick to the plunder".', 'यशैयाका आफ्नै छोराछोरी पनि चिन्ह थिए। तिनीहरूमध्ये एकको बाइबलकै सबैभन्दा लामो नाउँ थियो: महेर-शालल-हाज-बज, "छिटो लुट"।'],
    ['lord', 'Before the boy can say "father" or "mother", the riches of Damascus will be carried off to Assyria.', 'यो बालकले "बुबा" वा "आमा" भन्न सक्नुअघि नै दमस्कसको धन अश्शूरमा लगिनेछ।'],
    ['isaiah', 'This people would not have the quiet water of Shiloah. So the great River will flood over them, up to the neck.', 'यी मानिसले शिलोहको शान्त पानी मन पराएनन्। यसैले ठूलो नदी तिनीहरूमाथि घाँटीसम्म उर्लनेछ।'],
    ['lord', 'Do not call everything a plot that they call a plot. Do not fear what they fear.', 'तिनीहरूले षड्यन्त्र भनेको सबै कुरालाई षड्यन्त्र नभन्। तिनीहरू जेसँग डराउँछन्, त्यससँग नडरा।'],
    ['isaiah', 'To some the LORD will be a safe place. To others he will be a stone they trip over.', 'कसैका निम्ति परमप्रभु सुरक्षित ठाउँ हुनुहुनेछ। कसैका निम्ति उहाँ ठेस लाग्ने ढुङ्गा हुनुहुनेछ।'],
    ['isaiah', 'I will wait for the LORD, who is hiding his face. And here am I, with the children he gave me.', 'आफ्नो मुख लुकाउनुहुने परमप्रभुको म प्रतीक्षा गर्नेछु। अनि म यहाँ छु, उहाँले दिनुभएका छोराछोरीसँग।'],
    ['"Should a people not ask its God?" he said. "Why ask the dead about the living?"', '"मानिसहरूले आफ्ना परमेश्वरलाई सोध्नुपर्दैन र?" उनले भने। "जीवितहरूको विषयमा मरेकालाई किन सोध्ने?"'],
    ['They will look up, and look at the earth, he said, and see only trouble, and darkness, and gloom.', 'तिनीहरूले माथि हेर्नेछन्, र पृथ्वीतिर हेर्नेछन्, उनले भने, र कष्ट, अन्धकार र उदासी मात्र देख्नेछन्।']]);

  scene('9:1-7', 'hills', { light: 'dark>dawn', props: 'light@0,s=1.5,in=0.5', cast: 'isaiah@-60 woman2@70,holds=baby:1,in=2.95 folk@150,in=1.95' }, [
    ['isaiah', 'The people who walked in darkness have seen a great light.', 'अन्धकारमा हिँड्ने मानिसहरूले एउटा ठूलो ज्योति देखेका छन्।'],
    ['isaiah', 'You have made them glad, as people are glad at harvest. You have broken the stick of the one who beat them.', 'तपाईंले तिनीहरूलाई कटनीको बेला मानिसहरू खुसी भएझैँ खुसी बनाउनुभयो। तिनीहरूलाई पिट्नेको लट्ठी तपाईंले भाँच्नुभयो।'],
    ['isaiah', 'Every boot of the marching soldier, and every robe rolled in blood, will be burned in the fire.', 'लस्कर हिँड्ने सिपाहीको हरेक जुत्ता, र रगतमा लडबडिएको हरेक वस्त्र, आगोमा जलाइनेछ।'],
    ['isaiah', 'For to us a child is born, to us a son is given. He will be called Wonderful Counsellor, Mighty God, Everlasting Father, Prince of Peace.', 'किनकि हाम्रो निम्ति एउटा बालक जन्मेको छ, हाम्रो निम्ति एउटा छोरो दिइएको छ। उहाँको नाउँ अचम्मको सल्लाहकार, शक्तिशाली परमेश्वर, अनन्त पिता, शान्तिका राजकुमार हुनेछ।'],
    ['isaiah', 'There will be no end to his peace, on the throne of David, from now and for ever.', 'दाऊदको सिंहासनमा उनको शान्तिको अन्त्य हुनेछैन, अहिलेदेखि सदासम्म।'],
    ['isaiah', 'The LORD\'s own burning love will do this.', 'परमप्रभुको आफ्नै जोशिलो प्रेमले यो गर्नेछ।']]);

  scene('9:8-21,10:1-34', 'town', { light: 'day>storm', props: 'crowd@340,kind=assyria,n=16,in=2.95,out=5.95 sheaf@-240,n=1', cast: 'isaiah@0 oldwoman@-120,sad boy@-170,sad' }, [
    ['isaiah', '"The bricks have fallen," they said, "so we will build with cut stone." For all this his anger is not turned away, and his hand is stretched out still.', '"इँटा खसे," तिनीहरूले भने, "यसैले हामी काटेका ढुङ्गाले बनाउनेछौँ।" यी सबै भए पनि उहाँको रिस हटेको छैन, र उहाँको हात अझै उठेकै छ।'],
    ['isaiah', 'No one spares his own brother. They grab on the right and are still hungry. They eat on the left and are not filled.', 'कसैले आफ्नै दाजुभाइलाई छोड्दैन। दाहिनेतिर खोस्छन् र अझै भोकै हुन्छन्। देब्रेतिर खान्छन् र अघाउँदैनन्।'],
    ['isaiah', 'Woe to those who write cruel laws, to rob the poor of their rights, and make widows their prey!', 'गरिबको हक खोस्न र विधवाहरूलाई सिकार बनाउन क्रूर कानुन लेख्नेहरूलाई धिक्कार!'],
    ['lord', 'Assyria is the rod of my anger. But he does not think so.', 'अश्शूर मेरो रिसको लट्ठी हो। तर ऊ त्यसो सोच्दैन।'],
    ['isaiah', '"By my own strength I did it," he says. Shall the axe boast against the man who swings it?', '"मैले आफ्नै बलले यो गरेँ," ऊ भन्छ। के बन्चरोले आफूलाई चलाउने मानिसको सामु घमण्ड गर्ला?'],
    ['isaiah', '"I gathered up the nations," he says, "like eggs from a nest, and not a wing moved, and no beak opened."', '"मैले जातिहरूलाई गुँडबाट अन्डा बटुलेझैँ बटुलेँ," त्यो भन्छ, "र एउटा पखेटा चलेन, न त चुच्चो खुल्यो।"'],
    ['isaiah', 'The tall trees will be cut down. And a few will come back, only a few, to the mighty God.', 'अग्ला रूखहरू काटिनेछन्। अनि थोरै, थोरै मात्र, शक्तिशाली परमेश्वरकहाँ फर्कनेछन्।'],
    ['isaiah', 'Town by town he comes nearer. This very day he will stand and shake his fist at Jerusalem.', 'सहर-सहर गर्दै त्यो नजिक आउँछ। आजै त्यो उभिएर यरूशलेमलाई मुड्की देखाउनेछ।']]);

  scene('11:1-16', 'pasture', { light: 'dawn>gold', props: 'wolf@-170,in=0.95 lamb@-110,in=0.95,y=712 lion@180,in=0.95 ox@270,in=0.95,s=.8', cast: 'isaiah@0,out=0.95 boy@0,in=0.95 girl@60,in=0.95' }, [
    ['isaiah', 'The Spirit of the LORD will rest on a king from the stump of Jesse. He will not judge by what his eyes see. He will judge the poor fairly.', 'यिशैको ठुटोबाट आउने राजामाथि परमप्रभुको आत्मा रहनेछ। उनले आँखाले देखेको आधारमा न्याय गर्नेछैनन्। उनले गरिबहरूको ठीक न्याय गर्नेछन्।'],
    ['A shoot will grow from the stump of Jesse. The wolf will live with the lamb, and the leopard lie down with the young goat, and a little child will lead them.', 'यिशैको ठुटोबाट एउटा टुसा पलाउनेछ। ब्वाँसो थुमासँग बस्नेछ, चितुवा पाठोसँग सुत्नेछ, र एउटा सानो बालकले तिनीहरूलाई डोर्याउनेछ।'],
    ['The calf and the young lion will feed together. A baby will play by the hole of a snake.', 'बाछो र जवान सिंह सँगै चर्नेछन्। दूधे बालक सर्पको दुलोनेर खेल्नेछ।'],
    ['No one will hurt or destroy on all my holy mountain, for the earth will be full of the knowledge of the LORD, as the waters cover the sea.', 'मेरो सारा पवित्र पर्वतमा कसैले हानि वा नाश गर्नेछैन, किनकि समुद्र पानीले भरिएझैँ पृथ्वी परमप्रभुको ज्ञानले भरिनेछ।'],
    ['On that day the root of Jesse will stand like a flag for the nations, and the LORD will gather his scattered people from the four corners of the earth.', 'त्यस दिन यिशैको जरा जातिहरूका निम्ति झण्डाझैँ उभिनेछ, र परमप्रभुले आफ्ना छरिएका मानिसहरूलाई पृथ्वीका चारै कुनाबाट बटुल्नुहुनेछ।'],
    ['Ephraim will stop envying Judah, and Judah will stop troubling Ephraim.', 'एफ्राइमले यहूदाको डाह गर्न छोड्नेछ, र यहूदाले एफ्राइमलाई सताउन छोड्नेछ।']]);

  scene('12:1-6', 'river', { light: 'gold>day', props: 'well@150,s=1 jar@80,y=712', cast: 'folkw@20,up girl@-40,up isaiah@-120 boy@210,up' }, [
    ['folkw', 'I will thank you, LORD. You were angry with me, and your anger turned away, and you comfort me.', 'हे परमप्रभु, म तपाईंलाई धन्यवाद दिनेछु। तपाईं मसँग रिसाउनुभयो, र तपाईंको रिस हट्यो, र तपाईंले मलाई सान्त्वना दिनुहुन्छ।', 'The song of that day', 'त्यस दिनको गीत'],
    ['folkw', 'See, God is my salvation. I will trust, and not be afraid.', 'हेर, परमेश्वर मेरो उद्धार हुनुहुन्छ। म भरोसा गर्नेछु, र डराउनेछैनँ।'],
    ['folkw', 'With joy you will draw water from the wells of salvation. Sing to the LORD, for he has done great things.', 'आनन्दले तिमीहरूले उद्धारका इनारबाट पानी तान्नेछौ। परमप्रभुको गीत गाओ, किनभने उहाँले महान् काम गर्नुभएको छ।', 'The song of that day', 'त्यस दिनको गीत'], .6]);
});

part('Watchman, how long is the night?', 'ए पहरेदार, रात कति बाँकी छ?', () => {
  scene('13:1-22,14:1-32', 'babylon', { light: 'dusk>night', props: 'star@160,y=300,in=4.95,out=6.95', cast: 'isaiah@-60', back: (k, t) => { starry(t, 90, seg(k, 5, 6)); } }, [
    ['Then he looked at the nations, one after another.', 'त्यसपछि उनले एकपछि अर्को जातिलाई हेरे।'],
    ['isaiah', 'Babylon first. The sun will be dark when it rises. The Medes will come, who do not care for silver or gold.', 'पहिले बेबिलोन। उदाउँदा घाम अँध्यारो हुनेछ। चाँदी वा सुनको वास्ता नगर्ने मादीहरू आउनेछन्।'],
    ['isaiah', 'Every hand will fall, and every heart will melt. They will look at one another with burning faces.', 'हरेक हात लुलो हुनेछ, र हरेक हृदय पग्लनेछ। तिनीहरूले रातो अनुहार लिएर एक अर्कालाई हेर्नेछन्।'],
    ['isaiah', 'Babylon, the jewel of kingdoms, will be like Sodom. Owls will fill its houses, and wild goats will dance there.', 'राज्यहरूको गहना बेबिलोन सदोमझैँ हुनेछ। लाटोकोसेरोले त्यसका घर भर्नेछन्, र वनका बोकाहरू त्यहाँ नाच्नेछन्।'],
    ['isaiah', 'The whole earth is at rest, and breaks out singing. Even the cedars are glad: "Since you fell, no one comes to cut us down."', 'सारा पृथ्वी चैनमा छ, र गाउन थाल्छ। देवदारहरू पनि खुसी छन्: "तँ ढलेदेखि कोही हामीलाई काट्न आउँदैन।"'],
    ['isaiah', 'Babylon, how you have fallen from heaven, morning star, son of the dawn! You said, "I will climb above the clouds." Now you lie in the pit.', 'बेबिलोन, हे बिहानको तारा, बिहानीको छोरा, तँ कसरी स्वर्गबाट झरिस्! तैँले भनिस्, "म बादलहरूमाथि उक्लनेछु।" अहिले तँ खाल्डोमा छस्।'],
    ['isaiah', 'In the world of the dead the old kings get up to meet him. "You have become as weak as we are! Is this the man who shook the earth?"', 'मरेकाहरूको संसारमा पुराना राजाहरू उसलाई भेट्न उठ्छन्। "तँ पनि हामीझैँ कमजोर भइस्! के पृथ्वी हल्लाउने मानिस यही हो?"'],
    ['isaiah', 'Assyria too will be broken on my mountains. And Philistia, do not be glad that the rod which struck you is broken.', 'अश्शूर पनि मेरा पहाडहरूमा भाँचिनेछ। अनि ए पलिश्त, तँलाई हिर्काउने लट्ठी भाँचियो भनी खुसी नहो।']]);

  scene('15:1-9,16:1-14', 'hills', { light: 'dusk>dark', props: 'harp@-120,s=.9,in=0.95 vine@220,s=.9', cast: 'isaiah@0,sad folk@150,sad,mv=0.5>4:330 folkw@200,sad,mv=0.5>4:380' }, [
    ['isaiah', 'In one night Moab is destroyed. They weep on the rooftops, and carry what they have saved over the brook of the willows.', 'एकै रातमा मोआब नाश भयो। तिनीहरू छानामाथि रुन्छन्, र बचाएका कुरा बैँसको खोलापारि लैजान्छन्।'],
    ['isaiah', 'Philistia, Moab, Damascus, Cush: for Moab I weep. My heart moans like a harp.', 'पलिश्त, मोआब, दमस्कस, कूश: मोआबको निम्ति म रुन्छु। मेरो हृदय वीणाझैँ कराउँछ।'],
    ['isaiah', 'In love a throne will be set up, and one will sit on it who is true, and quick to do what is right.', 'प्रेममा एउटा सिंहासन खडा हुनेछ, र त्यसमा एक जना साँचो, र ठीक काम गर्न छिटो व्यक्ति बस्नेछ।'],
    ['isaiah', '"Hide the refugees," says Moab. "Do not betray the one who runs away." There is no more singing in its vineyards.', '"शरणार्थीहरूलाई लुकाऊ," मोआब भन्छ। "भाग्नेलाई धोका नदेऊ।" त्यसका दाखबारीमा अब गीत छैन।'],
    ['isaiah', 'Moab climbs to its high place, and tires itself out with praying, and it does not help. In three years its glory will be small.', 'मोआब आफ्नो अग्लो थानमा उक्लन्छ, र प्रार्थना गरेर थाक्छ, तर त्यसले केही हुँदैन। तीन वर्षमा त्यसको महिमा सानो हुनेछ।']]);

  scene('17:1-14,18:1-7', 'river', { light: 'day>dusk', props: 'boat@180,y=716,s=.8,in=3.95', cast: 'isaiah@-60 messenger@90,in=3.95' }, [
    ['isaiah', 'Damascus will be a heap of ruins. The nations roar like the sea, but God will shout at them, and they will run like chaff in the wind.', 'दमस्कस भग्नावशेषको थुप्रो हुनेछ। जातिहरू समुद्रझैँ गर्जन्छन्, तर परमेश्वरले तिनीहरूलाई हप्काउनुहुनेछ, र तिनीहरू बतासको भुसझैँ भाग्नेछन्।'],
    ['isaiah', 'Only a few will be left, like two or three olives at the very top of the tree.', 'रूखको टुप्पोमा दुई-तीन वटा जैतून बाँकी रहेझैँ थोरै मात्र बाँकी रहनेछन्।'],
    ['isaiah', 'On that day people will look to the one who made them, and not to altars made by their own hands.', 'त्यस दिन मानिसहरूले आफूलाई बनाउनुहुनेलाई हेर्नेछन्, आफ्नै हातले बनाएका वेदीलाई होइन।'],
    ['isaiah', 'In the evening there is terror, and before morning they are gone.', 'साँझमा त्रास हुन्छ, र बिहान हुनुअगि तिनीहरू रहँदैनन्।'],
    ['isaiah', 'Cush, the land of whirring wings, sends its messengers over the water in boats of reed. One day that tall, smooth people will bring a gift to the LORD.', 'पखेटा भन्किने देश कूशले निगालाका डुङ्गामा पानीमाथि आफ्ना दूत पठाउँछ। एक दिन ती अग्ला र चिल्ला मानिसहरूले परमप्रभुलाई उपहार ल्याउनेछन्।']]);

  scene('19:1-25,20:1-6', 'nile', { light: 'day>gold', props: 'altar@200,s=.8,fire=1,in=1.95,out=3.95', cast: 'isaiah@-40 egyptian@120,out=3.95' }, [
    ['isaiah', 'The Nile will run dry. The fishermen will mourn. The wise men of Egypt will give foolish advice.', 'नील नदी सुक्नेछ। माझीहरूले शोक गर्नेछन्। मिश्रका बुद्धिमान्‌हरूले मूर्ख सल्लाह दिनेछन्।'],
    ['isaiah', 'Egyptian will fight Egyptian, brother against brother. The whole land staggers like a drunken man.', 'मिश्री मिश्रीसँग लड्नेछ, दाजुभाइ दाजुभाइसँग। सारा देश रक्सी लागेको मानिसझैँ लर्बराउँछ।'],
    ['isaiah', 'But in that day there will be an altar to the LORD in the middle of Egypt. He will strike them, and he will heal them.', 'तर त्यस दिन मिश्रको बीचमा परमप्रभुको एउटा वेदी हुनेछ। उहाँले तिनीहरूलाई प्रहार गर्नुहुनेछ, र निको पार्नुहुनेछ।'],
    ['lord', 'Blessed be Egypt my people, and Assyria the work of my hands, and Israel my own.', 'मेरा मानिस मिश्र, मेरा हातको काम अश्शूर, र मेरो आफ्नै इस्राएल धन्यका होऊन्।'],
    ['For three years he walked barefoot and without his cloak, as a sign that Egypt would be led away captive. Yet one day, he said, there would be a road from Egypt to Assyria, and God would call them both his own.', 'मिश्र कैद भई लगिनेछ भन्ने चिन्हको रूपमा उनी तीन वर्ष खाली खुट्टा र खास्टोविना हिँडे। तैपनि एक दिन, उनले भने, मिश्रदेखि अश्शूरसम्म एउटा बाटो हुनेछ, र परमेश्वरले ती दुवैलाई आफ्नै भन्नुहुनेछ।']]);

  scene('21:1-17,22:1-25,23:1-18', 'jerusalem', { light: 'night>dawn', props: 'lamp@-170,y=500 tomb@230,s=.8,in=6.95,out=8.95', cast: 'isaiah@-20 soldier@140,y=640,out=5.95 shebna@140,in=6.95,out=8.95 merchant@150,in=8.95,sad' }, [
    ['A watchman stood on the wall, and saw riders in pairs. "Babylon has fallen, has fallen!" he cried.', 'एउटा पहरेदार पर्खालमाथि उभियो, र जोडी-जोडी घोडचढीहरू देख्यो। "बेबिलोन ढल्यो, ढल्यो!" ऊ करायो।'],
    ['isaiah', 'My heart pounds. The evening I had waited for has turned to trembling.', 'मेरो मुटु ढुकढुक गर्छ। मैले पर्खेको साँझ काम्ने बेलामा बदलिएको छ।'],
    ['A voice called out of Edom. "Watchman, how long is the night? Watchman, how long?"', 'एदोमबाट एउटा आवाज आयो। "पहरेदार, रात कति बाँकी छ? पहरेदार, रात कति बाँकी छ?"'],
    ['soldier', 'The morning comes, and also the night.', 'बिहान आउँछ, र रात पनि।', 'The watchman', 'पहरेदार'],
    ['isaiah', 'You people of Arabia, bring water to the thirsty, and bread to those who run from the sword.', 'ए अरबका मानिसहरू हो, तिर्खाएकालाई पानी देओ, र तरवारबाट भाग्नेहरूलाई रोटी।'],
    ['In the city they looked to their weapons, and counted the houses, and pulled some down to mend the wall. But they did not look to the one who made it all.', 'सहरमा तिनीहरूले आफ्ना हतियार हेरे, घरहरू गने, र पर्खाल टाल्न केही भत्काए। तर यो सबै बनाउनुहुनेलाई तिनीहरूले हेरेनन्।'],
    ['"Let us eat and drink," they said, "for tomorrow we die."', '"खाऔँ र पिऔँ," तिनीहरूले भने, "किनभने भोलि हामी मर्छौँ।"'],
    ['Shebna, who ran the palace, was carving himself a grand tomb. "You will lose your place," said Isaiah. And even Tyre, the merchant of the sea, would fall silent.', 'महलको रेखदेख गर्ने शेब्ना आफ्नो निम्ति भव्य चिहान खनाउँदै थिए। "तिमीले आफ्नो पद गुमाउनेछौ," यशैयाले भने। अनि समुद्रको व्यापारी टुरोस पनि चुप हुनेछ।'],
    ['isaiah', 'Another man, Eliakim, will have your robe. I will lay on his shoulder the key of the house of David. What he opens, no one will shut.', 'अर्को मानिस एल्याकीमले तपाईंको पोसाक पाउनेछन्। म दाऊदको घरानाको साँचो उनको काँधमा राख्नेछु। उनले खोलेको कसैले बन्द गर्नेछैन।'],
    ['isaiah', 'Howl, you ships of Tarshish! Tyre, whose merchants were princes, is laid waste.', 'ए तर्शीशका जहाजहरू हो, विलाप गर! टुरोस, जसका व्यापारीहरू राजकुमारजस्तै थिए, उजाड भएको छ।'],
    ['isaiah', 'For seventy years Tyre will be forgotten, like an old singer. "Take your harp, and walk about the city. Sing well, so that they remember you."', 'सत्तरी वर्ष टुरोसलाई एउटी बूढी गायिकालाई झैँ बिर्सिइनेछ। "वीणा लेऊ, सहर घुम, मीठो गाऊ, अनि तिनीहरूले तिमीलाई सम्झनेछन्।"'], .6]);
});

part('In quietness is your strength', 'शान्त रहनुमा तिमीहरूको बल छ', () => {
  scene('24:1-23,25:1-12', 'mountain', { light: 'dark>gold', props: 'table@150,s=1.1,in=5.95', cast: 'isaiah@0 folkw@100,in=5.95 old@160,in=5.95 girl@210,in=5.95 man5@255,in=5.95' }, [
    ['isaiah', 'It will be the same for the priest and the people, the slave and the master, the buyer and the seller. The earth wears out, and the wine fails.', 'पुजारी र मानिसहरू, दास र मालिक, किन्ने र बेच्ने, सबैलाई एउटै हुनेछ। पृथ्वी ओइलाउँछ, र दाखमद्य सकिन्छ।'],
    ['isaiah', 'The city is broken, and every house is shut. The music of the harp has stopped.', 'सहर भत्किएको छ, र हरेक घर बन्द छ। वीणाको धुन रोकिएको छ।'],
    ['isaiah', 'Whoever runs from the sound of terror will fall into the pit, and whoever climbs out of the pit will be caught in the trap.', 'डरको आवाजबाट भाग्ने खाल्टोमा पर्नेछ, र खाल्टोबाट निस्कने पासोमा पर्नेछ।'],
    ['isaiah', 'The earth is broken, the earth staggers like a drunkard.', 'पृथ्वी टुटेको छ, पृथ्वी मातेको मानिसझैँ धर्मराउँछ।'],
    ['isaiah', 'Yet from the ends of the earth we hear songs.', 'तैपनि पृथ्वीका छेउहरूबाट हामी गीत सुन्छौँ।'],
    ['isaiah', 'You have been a shelter for the poor in their trouble, a shade from the heat.', 'तपाईं गरिबका निम्ति तिनको सङ्कटमा आश्रय, गर्मीमा छाया हुनुभएको छ।'],
    ['isaiah', 'But on this mountain the LORD will make a feast for all peoples. He will swallow up death for ever, and wipe away the tears from every face.', 'तर यस पर्वतमा परमप्रभुले सबै जातिको निम्ति भोज तयार पार्नुहुनेछ। उहाँले मृत्युलाई सदाको निम्ति निल्नुहुनेछ, र सबैको मुहारबाट आँसु पुछ्नुहुनेछ।'],
    ['And they will say, "This is our God. We waited for him, and he saved us."', 'अनि तिनीहरूले भन्नेछन्, "यी हाम्रा परमेश्वर हुनुहुन्छ। हामीले उहाँको प्रतीक्षा गर्यौँ, र उहाँले हामीलाई बचाउनुभयो।"']]);

  scene('26:1-21,27:1-13', 'vineyard', { light: 'gold>dawn', props: 'trumpet@-170,y=560,s=1.1,in=5.95', cast: 'isaiah@0 folk@110,in=5.95 folkw@160,in=5.95' }, [
    ['On that day, he said, they will sing in Judah. "We have a strong city! Open the gates, and let the good nation in."', 'त्यस दिन, उनले भने, यहूदामा यस्तो गाइनेछ। "हाम्रो बलियो सहर छ! ढोका खोल, र असल जातिलाई भित्र आउन देओ।"'],
    ['isaiah', 'You keep in perfect peace the one whose mind is fixed on you. Your dead will live. Wake up, you who sleep in the dust, and sing for joy!', 'तपाईंमा मन स्थिर गर्नेलाई तपाईंले पूरा शान्तिमा राख्नुहुन्छ। तपाईंका मरेकाहरू बाँच्नेछन्। धूलोमा सुत्नेहरू, जाग, र आनन्दले गाओ!'],
    ['isaiah', 'We were like a woman giving birth, and we gave birth only to wind. We could not save the earth.', 'हामी बच्चा जन्माउने स्त्रीजस्तै थियौँ, र हामीले हावा मात्र जन्मायौँ। हामीले पृथ्वीलाई बचाउन सकेनौँ।'],
    ['isaiah', 'Go into your rooms, my people, and shut the doors, until his anger has passed by.', 'मेरा मानिसहरू, उहाँको रिस नबितुन्जेल, आफ्ना कोठामा पसेर ढोका बन्द गर।'],
    ['isaiah', 'On that day, with his great sword, he will punish Leviathan, the twisting serpent, the monster of the sea.', 'त्यस दिन आफ्नो ठूलो तरवारले उहाँले बटारिने सर्प, समुद्रको दानव लिव्यातनलाई दण्ड दिनुहुनेछ।'],
    ['lord', 'A lovely vineyard, sing of it! I watch over it night and day. Every moment I water it.', 'एउटा रमाइलो दाखबारी, त्यसको गीत गाओ! म रातदिन त्यसको रखवाली गर्छु। हरेक पल म त्यसमा पानी हाल्छु।'],
    ['isaiah', 'One by one he will gather you. A great trumpet will blow, and the lost will come home from Assyria and from Egypt.', 'उहाँले तिमीहरूलाई एक-एक गरी बटुल्नुहुनेछ। ठूलो तुरही बज्नेछ, र हराएकाहरू अश्शूर र मिश्रबाट घर आउनेछन्।']]);

  scene('28:1-29', 'jerusalem', { light: 'day>gold', props: 'stones@150,s=.5,in=3.95 wheat@250,n=3,in=5.95 cup@-130,y=640,s=1.2,out=3.95', cast: 'isaiah@0 elder@-110 priest@-170,mad' }, [
    ['isaiah', 'Woe to the proud crown of the drunkards of Ephraim! It is a fading flower.', 'एफ्राइमका मतवालाहरूको घमण्डी मुकुटलाई धिक्कार! त्यो ओइलाउँदै गरेको फूल हो।'],
    ['isaiah', 'Priest and prophet stagger with wine. The tables are covered with filth.', 'पुजारी र अगमवक्ता दाखमद्यले लरखराउँछन्। टेबलहरू फोहोरले ढाकिएका छन्।'],
    ['The leaders laughed at him. "He teaches us like babies: rule on rule, line on line."', 'नाइकेहरूले उनको हाँसो उडाए। "उसले हामीलाई शिशुलाई झैँ सिकाउँछ: नियममाथि नियम, हरफमाथि हरफ।"'],
    ['isaiah', 'You say, "We have made a deal with death. The flood will not touch us." You have made lies your hiding place.', 'तिमीहरू भन्छौ, "हामीले मृत्युसँग सम्झौता गरेका छौँ। बाढीले हामीलाई छुनेछैन।" तिमीहरूले झूटलाई लुक्ने ठाउँ बनाएका छौ।'],
    ['lord', 'I lay in Zion a stone, a tested stone, a precious cornerstone. Whoever trusts in it will not be in a hurry.', 'म सियोनमा एउटा ढुङ्गा राख्छु, जाँचिएको ढुङ्गा, अनमोल कुनाको ढुङ्गा। त्यसमा भरोसा गर्ने आत्तिनेछैन।'],
    ['isaiah', 'The hail will sweep away that hiding place. The bed will be too short to stretch out on, and the blanket too narrow.', 'असिनाले त्यो लुक्ने ठाउँ बढार्नेछ। ओछ्यान तन्किनलाई छोटो, र ओढ्ने साँघुरो हुनेछ।'],
    ['isaiah', 'Does a farmer plough all day, for ever? He knows when to sow, and how to thresh each grain. His God teaches him.', 'के किसानले सधैँभरि जोतिरहन्छ? कहिले छर्ने, र हरेक अन्न कसरी चुट्ने, उसलाई थाहा छ। उसका परमेश्वरले उसलाई सिकाउनुहुन्छ।']]);

  scene('29:1-24', 'gate', { light: 'night>dawn', props: 'scroll@90,y=630,in=1.95,out=4.95 potwheel@200,in=4.95', cast: 'isaiah@-40 elder@130' }, [
    ['isaiah', 'Ariel, Ariel, city where David lived! Your enemies will be like a hungry man who dreams that he is eating, and wakes, and is empty.', 'ए अरीएल, अरीएल, दाऊद बसेको सहर! तेरा शत्रुहरू खाँदै गरेको सपना देख्ने भोको मानिसझैँ हुनेछन्, जो ब्यूँझन्छ, र रित्तै हुन्छ।'],
    ['lord', 'I will camp all around you. Your voice will come out of the ground, like a whisper from the dust.', 'म तेरो चारैतिर छाउनी हाल्नेछु। तेरो स्वर जमिनबाट, धूलोबाट आएको सासझैँ निस्कनेछ।'],
    ['isaiah', 'This vision is to you like a sealed book. "I cannot read it," says one, "for it is sealed." And another says, "I cannot read."', 'यो दर्शन तिमीहरूलाई छाप लगाएको पुस्तकझैँ छ। "म पढ्न सक्दिनँ," एउटा भन्छ, "किनभने यसमा छाप लागेको छ।" अनि अर्को भन्छ, "मलाई पढ्नै आउँदैन।"'],
    ['lord', 'These people honour me with their lips, but their hearts are far from me.', 'यी मानिसहरूले ओठले मेरो आदर गर्छन्, तर तिनीहरूका हृदय मबाट टाढा छन्।'],
    ['isaiah', 'Woe to those who hide their plans deep, and work in the dark, and say, "Who sees us?"', 'आफ्ना योजना गहिरोमा लुकाउने, अँध्यारोमा काम गर्ने, र "हामीलाई कसले देख्छ?" भन्नेहरूलाई धिक्कार!'],
    ['isaiah', 'Shall the pot say of the potter, "He did not make me"? In that day the deaf will hear the words of a book, and the eyes of the blind will see.', 'के माटोको भाँडाले कुमालेको विषयमा "उसले मलाई बनाएन" भन्ला? त्यस दिन बहिराहरूले पुस्तकका वचन सुन्नेछन्, र अन्धाका आँखाले देख्नेछन्।'], .6]);
});

part('This is the way, walk in it', 'बाटो यही हो, यसैमा हिँड', () => {
  scene('30:1-33,31:1-9', 'road', { light: 'dusk>day', props: 'horse@240,out=6.95 donkey@300,out=2.95 lion@-250,s=.9,in=6.95', cast: 'isaiah@0 elder@-110 elder@-170,id=e2' }, [
    ['isaiah', 'They load their donkeys, and carry their gold through the land of lions to a people who cannot help them.', 'तिनीहरूले आफ्ना गधा लाद्छन्, र सहायता गर्न नसक्ने मानिसहरूकहाँ सिंहहरूको देश भएर आफ्नो सुन लैजान्छन्।'],
    ['"Tell us pleasant things," they say to the prophets. "Dream us dreams."', '"हामीलाई मीठा कुरा भन," तिनीहरू अगमवक्ताहरूलाई भन्छन्। "हाम्रा निम्ति सपना देख।"'],
    ['isaiah', 'So this sin will be like a crack in a high wall. It bulges, and then in a moment the wall comes down.', 'यसैले यो पाप अग्लो पर्खालको चिराजस्तै हुनेछ। त्यो फुल्छ, अनि एकै क्षणमा पर्खाल ढल्छ।'],
    ['isaiah', 'They hurry to Egypt for horses. But in turning back and resting you will be saved. In quietness and trust is your strength.', 'तिनीहरू घोडाको निम्ति मिश्रतिर हतारिन्छन्। तर फर्कनु र विश्राम गर्नुमा तिमीहरू बचाइनेछौ। शान्ति र भरोसामा तिमीहरूको बल छ।'],
    ['isaiah', 'The Lord may give you the bread of trouble and the water of pain. But your teacher will not hide from you any more.', 'प्रभुले तिमीहरूलाई कष्टको रोटी र पीडाको पानी दिन सक्नुहुन्छ। तर तिमीहरूका शिक्षक अब तिमीहरूबाट लुक्नुहुनेछैन।'],
    ['isaiah', 'You will hear a voice behind you, saying, "This is the way. Walk in it."', 'तिमीहरूले आफ्नो पछाडि एउटा आवाज सुन्नेछौ, "बाटो यही हो। यसैमा हिँड।"'],
    ['isaiah', 'The moon will shine like the sun, on the day the LORD binds up the wounds of his people.', 'परमप्रभुले आफ्ना मानिसका घाउमा पट्टी बाँध्नुहुने दिन चन्द्रमा सूर्यझैँ चम्कनेछ।'],
    ['isaiah', 'The Egyptians are men, and not God. Their horses are flesh, and not spirit. Like a lion over its prey, like birds over their nests, the LORD will guard Jerusalem.', 'मिश्रीहरू मानिस हुन्, परमेश्वर होइनन्। तिनका घोडा मासु हुन्, आत्मा होइनन्। सिकारमाथि सिंहझैँ, गुँडमाथि चराझैँ, परमप्रभुले यरूशलेमको रक्षा गर्नुहुनेछ।'],
    ['isaiah', 'Assyria will fall by a sword, and it will not be the sword of a man.', 'अश्शूर एउटा तरवारले ढल्नेछ, र त्यो मानिसको तरवार हुनेछैन।']]);

  scene('32:1-20,33:1-24', 'field', { light: 'noon>gold', props: 'sheep@260,n=6,in=1.95 ox@-260,in=1.95', cast: 'isaiah@0 queen@110,out=1.95 woman1@160,out=1.95 old@130,in=5.95,up boy@180,in=5.95,up' }, [
    ['isaiah', 'One day a king will rule rightly, and each of his princes will be like shelter from the wind, like streams in a dry place. You women who feel so safe, tremble! In a little more than a year the harvest will fail.', 'एक दिन राजाले ठीकसँग शासन गर्नेछन्, र तिनका हरेक शासक बतासबाट आश्रय, सुक्खा ठाउँमा खोलाझैँ हुनेछन्। ढुक्क बस्ने स्त्रीहरू हो, काम! एक वर्षभन्दा अलि बढीमा कटनी असफल हुनेछ।'],
    ['isaiah', 'A fool will no longer be called noble. He leaves the hungry man empty, and keeps back water from the thirsty.', 'मूर्खलाई अब कुलीन भनिनेछैन। त्यसले भोकोलाई रित्तै छोड्छ, र तिर्खाएकोलाई पानी दिँदैन।'],
    ['isaiah', 'Then the Spirit will be poured on us from on high, and the desert will become a garden. What is right will bring peace, and quiet, for ever.', 'त्यसपछि माथिबाट हामीमाथि आत्मा खन्याइनेछ, र मरुभूमि बगैँचा हुनेछ। धार्मिकताले शान्ति र चैन सधैँका निम्ति ल्याउनेछ।'],
    ['isaiah', 'Woe to you, destroyer, whom no one has destroyed! When you have finished destroying, your turn will come.', 'ए नाश गर्ने, जसलाई कसैले नाश गरेको छैन, तँलाई धिक्कार! तैँले नाश गरिसकेपछि तेरो पालो आउनेछ।'],
    ['isaiah', 'LORD, have pity on us. Be our strength every morning. Who can live with such a fire? The one who will not touch a bribe.', 'हे परमप्रभु, हामीमाथि दया गर्नुहोस्। हरेक बिहान हाम्रो बल हुनुहोस्। यस्तो आगोसँग को बस्न सक्छ? घूस नछुने मानिस।'],
    ['isaiah', 'Your eyes will see the king in his beauty, and a land that stretches far away.', 'तिम्रा आँखाले राजालाई उहाँको सुन्दरतामा देख्नेछन्, र टाढासम्म फैलिएको देश।'],
    ['No one who lives there will say, "I am sick." And their sins will be forgiven.', 'त्यहाँ बस्ने कसैले "म बिरामी छु" भन्नेछैन। अनि तिनीहरूका पाप क्षमा हुनेछन्।']]);

  scene('34:1-17,35:1-10', 'wild', { light: 'noon>dawn', props: 'raven@180,h=60,out=3.95 flowers@-150,in=3.95 flowers@160,in=3.95 reeds@260,in=3.95 deer@220,in=4.95', cast: 'isaiah@-60 old@60,in=4.95,up boy@110,in=4.95,up folk@-180,in=6.95,up folkw@-230,in=6.95,up' }, [
    ['isaiah', 'Come near, you nations, and listen! Let the earth hear, and everything in it.', 'ए जातिहरू हो, नजिक आएर सुन! पृथ्वी र त्यसमा भएका सबैले सुनून्।'],
    ['isaiah', 'The sky will be rolled up like a scroll. Edom\'s streams will turn to pitch.', 'आकाश मुट्ठोझैँ बेरिनेछ। एदोमका खोलाहरू अलकत्रा बन्नेछन्।'],
    ['isaiah', 'Edom will be a home for owls and ravens.', 'एदोम लाटोकोसेरो र कागको घर हुनेछ।'],
    ['isaiah', 'Thorns will grow in its palaces. Every hawk will have her mate there, and not one of them will be missing.', 'त्यसका दरबारहरूमा काँढा उम्रनेछन्। त्यहाँ हरेक चीलको जोडी हुनेछ, र एउटै पनि कम हुनेछैन।'],
    ['isaiah', 'But the desert will be glad, and bloom like a rose. Strengthen the weak hands, and say to the frightened heart, "Be strong, do not fear!"', 'तर मरुभूमि खुसी हुनेछ, र गुलाफझैँ फुल्नेछ। कमजोर हातहरूलाई बलियो पार, र डराएको हृदयलाई भन, "बलियो होऊ, नडराऊ!"'],
    ['isaiah', 'Then the eyes of the blind will be opened, and the lame will leap like a deer. And sorrow and sighing will run away.', 'तब अन्धाका आँखा खुल्नेछन्, र लङ्गडा हरिणझैँ उफ्रनेछन्। अनि शोक र सुस्केरा भागेर जानेछन्।'],
    ['isaiah', 'Water will break out in the wilderness. The burning sand will become a pool, and the thirsty ground a spring.', 'उजाडस्थानमा पानी फुट्नेछ। तातो बालुवा तलाउ बन्नेछ, र सुक्खा जमिन पानीको मुहान।'],
    ['isaiah', 'There will be a road there, called the Holy Way. Even the simple will not lose themselves on it. And they will come home to Zion singing.', 'त्यहाँ एउटा बाटो हुनेछ, पवित्र मार्ग भनिने। सोझाहरू पनि त्यसमा हराउनेछैनन्। अनि तिनीहरू गाउँदै सियोनमा घर फर्कनेछन्।']]);

  scene('36:1-22,37:1-38', 'jerusalem', { light: 'dusk>dawn', props: 'crowd@350,kind=assyria,n=16,out=6.95 scroll@-40,y=630,in=4.95,out=5.95', cast: 'hezekiah@-90 sennacherib@190,mad,out=6.95 isaiah@20,in=4.95 man4@-150,out=4.95' }, [
    ['The story stops here, and tells again what the book of Kings tells. The king of Assyria took every walled town of Judah, and sent his commander to the wall.', 'यहाँ कथा रोकिन्छ, र राजाहरूको पुस्तकले भनेकै कुरा फेरि भन्छ। अश्शूरका राजाले यहूदाका पर्खाल भएका सबै सहर जिते, र आफ्ना सेनापतिलाई पर्खालनेर पठाए।'],
    ['"Please speak Aramaic," begged the king\'s men. But he shouted in the language of the people, so that everyone on the wall could hear.', '"कृपया अरामी भाषामा बोल्नुहोस्," राजाका मानिसहरूले बिन्ती गरे। तर पर्खालमा भएका सबैले सुनून् भनी उसले मानिसहरूकै भाषामा करायो।'],
    ['sennacherib', 'On whom do you trust? No god has ever saved his land from my king!', 'तिमीहरू कसमाथि भरोसा गर्छौ? कुनै देवताले आफ्नो देशलाई मेरा राजाबाट बचाएको छैन!'],
    ['The people on the wall kept silent, and did not answer a word.', 'पर्खालमा भएका मानिसहरू चुप लागे, र एक शब्द पनि जवाफ दिएनन्।'],
    ['The king tore his clothes, and put on sackcloth, and sent to Isaiah. "Pray for the few who are left."', 'राजाले आफ्ना लुगा च्याते, भाङ्ग्रा लगाए, र यशैयाकहाँ मानिस पठाए। "बाँकी रहेका थोरैका निम्ति प्रार्थना गर्नुहोस्।"'],
    ['Hezekiah spread the letter out before the LORD. "He will not shoot an arrow here," said Isaiah.', 'हिजकियाले पत्र परमप्रभुको सामु फिँजाए। "उसले यहाँ एउटा काँड पनि हान्नेछैन," यशैयाले भने।'],
    ['lord', 'I will put my hook in his nose, and turn him back by the way he came.', 'म उसको नाकमा मेरो बल्छी हाल्नेछु, र ऊ आएकै बाटो उसलाई फर्काउनेछु।'],
    ['In one night the army was struck down.', 'एकै रातमा सेना नाश भयो।'],
    ['Sennacherib went home to Nineveh. And there, as he bowed before his god, his own sons killed him.', 'सनहेरीब निनवेमा फर्के। र त्यहाँ आफ्नो देवताको सामु निहुरिँदा उनकै छोराहरूले उनलाई मारे।']]);

  scene('38:1-22,39:1-8', 'hall', { light: 'dark>dusk', props: 'bed@-60,y=716,s=1,out=4.95 fig@-220,s=.8,in=0.95,out=4.95 gold@80,y=716,s=.9,in=4.95', cast: 'hezekiah@-60,lie,y=676,out=2.95 hezekiah@-60,id=hz,in=2.95 isaiah@60 babylonian@150,in=4.95' }, [
    ['The king fell ill. "Set your house in order," said Isaiah, "for you will die." Hezekiah turned his face to the wall, and wept.', 'राजा बिरामी परे। "आफ्नो घरको बन्दोबस्त मिलाउनुहोस्," यशैयाले भने, "किनभने तपाईं मर्नुहुनेछ।" हिजकियाले आफ्नो मुख भित्तातिर फर्काए, र रोए।'],
    ['And fifteen years were given to him. The shadow on the steps went back ten steps, as a sign, and Isaiah put figs on the sore.', 'अनि उनलाई पन्ध्र वर्ष दिइयो। चिन्हका निम्ति खुट्किलाको छाया दस खुट्किला पछि हट्यो, र यशैयाले घाउमा अञ्जीर लगाइदिए।'],
    ['hezekiah', 'I said, "In the middle of my days I must go to the gates of the grave. I will not see the LORD in the land of the living."', 'मैले भनेँ, "मेरो जीवनको बीचैमा मैले चिहानका ढोकामा जानुपर्छ। म जीवितहरूको देशमा परमप्रभुलाई देख्नेछैनँ।"'],
    ['hezekiah', 'My life was rolled up like a shepherd\'s tent. I moaned like a dove. But you have thrown all my sins behind your back. The living, the living, they will thank you.', 'मेरो जीवन गोठालोको पालझैँ बेरियो। म ढुकुरझैँ सुस्केरा हालेँ। तर तपाईंले मेरा सबै पाप आफ्नो पछाडि फाल्नुभएको छ। जीवितहरूले, जीवितहरूले नै तपाईंलाई धन्यवाद दिनेछन्।'],
    ['"What did they see in your house?" asked Isaiah. "Everything," said the king. "There is nothing I did not show them."', '"तिनीहरूले तपाईंको घरमा के देखे?" यशैयाले सोधे। "सबै कुरा," राजाले भने। "मैले नदेखाएको केही छैन।"'],
    ['Then he showed his treasures to the men of Babylon. "One day it will all be taken there," said Isaiah, "and your sons with it."', 'त्यसपछि उनले बेबिलोनका मानिसहरूलाई आफ्ना भण्डार देखाए। "एक दिन यो सबै त्यहाँ लगिनेछ," यशैयाले भने, "र तपाईंका छोराहरू पनि।"'], .6]);
});

part('Comfort my people', 'मेरा मानिसलाई सान्त्वना देओ', () => {
  scene('40:1-31', 'wild', { light: 'night>dawn', props: 'eagle@130,h=290,in=7.95 lamb@70,y=712,in=4.95', cast: 'isaiah@0', back: (k, t) => starry(t, 130, 1 - seg(k, 6, 8)) }, [
    ['The voice changes here. Jerusalem has fallen, and its people are in Babylon, many years after Isaiah\'s time.', 'यहाँ सोर फेरिन्छ। यरूशलेम ढलिसकेको छ, र त्यसका मानिसहरू बेबिलोनमा छन्, यशैयाको समयभन्दा धेरै वर्षपछि।'],
    ['lord', 'Comfort, comfort my people. Speak tenderly to Jerusalem, and tell her that her war is over.', 'सान्त्वना देओ, मेरा मानिसलाई सान्त्वना देओ। यरूशलेमसँग कोमलतासाथ बोल, र त्यसको युद्ध सकियो भनी बताओ।'],
    ['isaiah', 'Every valley will be lifted up, and every mountain made low, and the rough ground will become a plain.', 'हरेक उपत्यका उठाइनेछ, र हरेक पर्वत होचो पारिनेछ, र खाल्डाखुल्डी जमिन सम्म हुनेछ।'],
    ['isaiah', 'A voice cries, "In the desert prepare the way of the LORD!" All flesh is grass. The grass withers and the flower fades, but the word of our God stands for ever.', 'एउटा आवाज कराउँछ, "उजाड-स्थानमा परमप्रभुको बाटो तयार पार!" सबै प्राणी घाँस हुन्। घाँस सुक्छ र फूल ओइलाउँछ, तर हाम्रा परमेश्वरको वचन सधैँ रहन्छ।'],
    ['isaiah', 'You who bring good news to Zion, go up on a high mountain! Lift up your voice, and say to the towns of Judah, "Here is your God!"', 'सियोनलाई सुसमाचार ल्याउने तिमी, अग्लो पर्वतमा उक्ल! स्वर उठाऊ, र यहूदाका सहरहरूलाई भन, "तिमीहरूका परमेश्वर यहाँ हुनुहुन्छ!"'],
    ['isaiah', 'Like a shepherd he gathers the lambs in his arms. Lift up your eyes: who made these stars? He calls them all by name.', 'गोठालोले झैँ उहाँले थुमाहरूलाई आफ्नो काखमा बटुल्नुहुन्छ। आँखा उठाएर हेर: यी ताराहरू कसले बनाए? उहाँले ती सबैलाई नाउँले बोलाउनुहुन्छ।'],
    ['isaiah', 'Who has measured the waters in the hollow of his hand? The nations are like a drop in a bucket. To whom will you compare God?', 'पानीलाई आफ्नो हत्केलामा कसले नापेको छ? जातिहरू बाल्टीको एक थोपाझैँ हुन्। परमेश्वरलाई तिमीहरू कोसँग तुलना गर्छौ?'],
    ['isaiah', 'Why do you say, Jacob, "The LORD does not see my way"? He does not faint or grow tired. He gives strength to the weary.', 'ए याकूब, तिमी किन भन्छौ, "परमप्रभुले मेरो बाटो देख्नुहुन्न"? उहाँ मूर्छा पर्नुहुन्न, न थाक्नुहुन्छ। उहाँले थाकेकालाई बल दिनुहुन्छ।'],
    ['isaiah', 'Those who hope in the LORD will find new strength. They will rise on wings like eagles. They will run and not be weary, they will walk and not faint.', 'परमप्रभुमा आशा गर्नेहरूले नयाँ बल पाउनेछन्। तिनीहरू गरुडझैँ पखेटाले माथि उड्नेछन्। तिनीहरू दौडनेछन् र थाक्नेछैनन्, हिँड्नेछन् र शिथिल हुनेछैनन्।']]);

  scene('41:1-29,42:1-25', 'wild', { light: 'dawn>day', props: 'tree@-220,in=2.95,s=1.1 reeds@240,in=2.95 idol@220,s=.7,in=3.95,out=4.95', cast: 'isaiah@0 servantl@90,in=4.95' }, [
    ['lord', 'Who woke the one from the east, and gave nations over to him? I, the LORD, the first, and with the last. I am he.', 'पूर्वबाट त्यसलाई कसले उठायो, र जातिहरू उसको हातमा दियो? म, परमप्रभु, पहिलो, र अन्तिमहरूसँग पनि। म उही हुँ।'],
    ['lord', 'Israel, my servant, Jacob whom I have chosen, do not be afraid, for I am with you. I hold your right hand.', 'मेरो दास इस्राएल, मैले छानेको याकूब, नडरा, किनभने म तँसँग छु। म तेरो दाहिने हात समात्छु।'],
    ['lord', 'Do not be afraid, little Jacob, you worm. I will make you a sharp new threshing board, and you will grind the mountains small.', 'ए सानो याकूब, ए किरा, नडराऊ। म तिमीलाई धारिलो नयाँ दाइँ गर्ने फलेक बनाउनेछु, र तिमीले पर्वतहरू धूलो पार्नेछौ।'],
    ['lord', 'The poor look for water, and there is none. I will open rivers on the bare hills, and plant cedars in the desert.', 'गरिबहरू पानी खोज्छन्, र पाउँदैनन्। म नाङ्गा पहाडमा नदीहरू खोल्नेछु, र मरुभूमिमा देवदारु रोप्नेछु।'],
    ['lord', 'Let the idols tell us what is to come! They are nothing. They are wind.', 'मूर्तिहरूले हामीलाई आउने कुरा बताऊन्! तिनीहरू केही होइनन्। तिनीहरू बतास हुन्।'],
    ['lord', 'Here is my servant. He will not break a bruised reed, or put out a dim wick, and he will bring justice.', 'मेरो सेवक यही हो। उसले फुटेको निगालो भाँच्नेछैन, मधुरो बत्ती निभाउनेछैन, र उसले न्याय ल्याउनेछ।'],
    ['lord', 'I will give you as a light for the nations, to open blind eyes, and bring prisoners out of the dark.', 'म तिमीलाई जातिहरूका निम्ति उज्यालोको रूपमा दिनेछु, अन्धा आँखा खोल्न, र कैदीहरूलाई अँध्यारोबाट निकाल्न।'],
    ['isaiah', 'Sing to the LORD a new song! Let the desert and its villages lift up their voice.', 'परमप्रभुको निम्ति नयाँ गीत गाओ! मरुभूमि र त्यसका गाउँहरूले आफ्नो स्वर उठाऊन्।'],
    ['lord', 'I have been silent a long time. Now I will cry out like a woman giving birth. I will lead the blind by a way they do not know. Who is as blind as my servant?', 'म धेरै बेरसम्म चुप रहेँ। अब म बच्चा जन्माउने स्त्रीझैँ कराउनेछु। म अन्धाहरूलाई तिनीहरूले नजानेको बाटोमा डोर्याउनेछु। मेरो दासजस्तो अन्धो को छ?']]);

  scene('43:1-28,44:1-23', 'babylon', { light: 'dusk>dawn', props: 'idol@200,s=1,in=5.95,out=7.95 fire@130,s=.5,in=5.95,out=7.95', cast: 'levite@-130,sad woman2@-70,sad boy@-20 man5@270,in=5.95,out=7.95' }, [
    ['lord', 'Do not be afraid. I have called you by your name, and you are mine. When you pass through the waters I will be with you. When you walk through the fire you will not be burned.', 'नडरा। मैले तँलाई तेरो नाउँले बोलाएको छु, र तँ मेरै होस्। पानीबाट भएर जाँदा म तँसँग हुनेछु। आगोबाट भएर हिँड्दा तँ जल्नेछैनस्।'],
    ['lord', 'You are precious in my eyes, and I love you. I will bring your children from the east, and gather you from the west.', 'तँ मेरो नजरमा अनमोल छस्, र म तँलाई प्रेम गर्छु। म तेरा सन्तानलाई पूर्वबाट ल्याउनेछु, र पश्चिमबाट तँलाई बटुल्नेछु।'],
    ['lord', 'You are my witnesses. Before me no god was made, and there will be none after me.', 'तिमीहरू मेरा साक्षी हौ। मभन्दा अघि कुनै ईश्वर बनिएको थिएन, र मपछि हुनेछैन।'],
    ['lord', 'Forget the former things. I am doing a new thing. Now it springs up. Do you not see it? I make a way in the wilderness.', 'पहिलेका कुरा बिर्स। म नयाँ काम गर्दैछु। अहिले त्यो उम्रँदैछ। के तिमीहरू देख्दैनौ? म उजाडमा बाटो बनाउँछु।'],
    ['lord', 'But you did not call on me, Jacob. You have made me tired with your wrongs. I, even I, wipe them away, for my own sake.', 'तर ए याकूब, तिमीले मलाई पुकारेनौ। तिमीले आफ्ना अपराधले मलाई थकायौ। म, म आफैँ, आफ्नै खातिर ती मेटाइदिन्छु।'],
    ['lord', 'I will pour water on the thirsty land, and my Spirit on your children. They will spring up like willows by the streams.', 'म सुक्खा भूमिमा पानी, र तिम्रा सन्तानमाथि मेरो आत्मा खन्याउनेछु। तिनीहरू खोला छेउका बैँसझैँ उम्रनेछन्।'],
    ['A man cuts down a tree. With half of it he bakes his bread, and of the other half he makes a god, and says to it, "Save me!"', 'एक जना मानिसले रूख काट्छ। आधाले ऊ रोटी पकाउँछ, र बाँकी आधाबाट देवता बनाउँछ, र त्यसलाई भन्छ, "मलाई बचाउनुहोस्!"'],
    ['He never stops to say, "Half of this I burned. Shall I bow down to a block of wood?"', 'ऊ कहिल्यै रोकिएर भन्दैन, "यसको आधा त मैले जलाएँ। के म काठको मुढालाई दण्डवत् गरौँ?"'],
    ['lord', 'I have swept your sins away like a mist. Come back to me, for I have bought you free.', 'मैले तेरा पाप कुहिरोझैँ बढारेको छु। मकहाँ फर्की, किनभने मैले तँलाई किनेर छुटाएको छु।'],
    ['Sing, you heavens! Shout, you deep places of the earth! Break out singing, you mountains, and every tree in the forest!', 'ए आकाश हो, गाओ! ए पृथ्वीका गहिरा ठाउँहरू हो, कराओ! ए पर्वतहरू, र वनका सबै रूख हो, गीत गाओ!']]);

  scene('44:24-28,45:1-25', 'persia', { light: 'dawn>day', cast: 'cyrus@80 soldier@-120' }, [
    ['lord', 'I say of Jerusalem, "People will live in her," and of the temple, "Your foundation will be laid."', 'म यरूशलेमको बारेमा भन्छु, "त्यहाँ मानिसहरू बस्नेछन्," र मन्दिरको बारेमा, "तेरो जग बसालिनेछ।"'],
    ['lord', 'To Cyrus, my anointed, I say: I will open doors before you, though you do not know me. He will let my people go home.', 'मेरो अभिषिक्त कोरेसलाई म भन्छु: तैँले मलाई नचिने पनि म तेरो सामु ढोकाहरू खोल्नेछु। उसले मेरा मानिसलाई घर जान दिनेछ।'],
    ['lord', 'I will go before you, and make the rough places smooth, and break the doors of bronze. I will give you treasures hidden in the dark.', 'म तेरो अगिअगि जानेछु, खाल्डाखुल्डी सम्म पार्नेछु, र काँसाका ढोका फुटाउनेछु। म तँलाई अँध्यारोमा लुकाइएका धन दिनेछु।'],
    ['lord', 'I am the LORD, and there is no other. I make the light, and I create the dark. Does the clay say to the potter, "What are you making?"', 'म परमप्रभु हुँ, र अरू कोही छैन। म ज्योति बनाउँछु, र अन्धकार सृष्टि गर्छु। के माटोले कुमालेलाई "तँ के बनाउँदैछस्?" भन्छ?'],
    ['Truly you are a God who hides himself, people will say, God of Israel.', 'इस्राएलका परमेश्वर, साँच्चै तपाईं आफूलाई लुकाउनुहुने परमेश्वर हुनुहुन्छ, मानिसहरूले भन्नेछन्।'],
    ['lord', 'I did not speak in secret, in some dark corner. I did not say, "Look for me," and then hide. I speak what is true.', 'मैले कुनै अँध्यारो कुनामा गुप्तमा बोलिनँ। "मलाई खोज," भनेर म लुकिनँ। म जे साँचो छ त्यही बोल्छु।'],
    ['lord', 'Turn to me and be saved, all the ends of the earth! To me every knee will bow.', 'पृथ्वीका सबै कुनाहरू हो, मतिर फर्क र बच! हरेक घुँडा मेरै सामु टेकिनेछ।']]);

  scene('46:1-13,47:1-15,48:1-22', 'babylon', { light: 'day>dawn', props: 'idol@180,s=.9,out=4.95 donkey@250,out=4.95', cast: 'queen@120,in=4.95,out=7.95 levite@-130 woman2@-70 boy@-20' }, [
    ['Bel bows down. Nebo bends low. The gods of Babylon are going away into captivity themselves.', 'बेल निहुरिन्छ। नेबो झुक्छ। बेबिलोनका देवताहरू आफैँ बन्दी भएर जाँदै छन्।'],
    ['lord', 'The gods of Babylon have to be carried on tired donkeys. But I have carried you since you were born, and even when your hair is grey I will carry you.', 'बेबिलोनका देवताहरूलाई थाकेका गधामा बोक्नुपर्छ। तर म तिमीहरूलाई जन्मदेखि नै बोक्दै आएको छु, र कपाल फुल्दा पनि म नै बोक्नेछु।'],
    ['lord', 'I tell the end from the beginning. My purpose will stand.', 'म सुरुमै अन्त्य बताउँछु। मेरो उद्देश्य स्थिर रहनेछ।'],
    ['lord', 'Come down, daughter of Babylon, and sit in the dust. Take the millstones, and grind the flour.', 'ए बेबिलोनकी छोरी, तल आएर धूलोमा बस। जाँतो लेऊ, र पिठो पिँध।'],
    ['lord', 'I gave my people into your hand, and you showed them no mercy. Even on the old you laid a heavy load.', 'मैले आफ्ना मानिस तेरो हातमा दिएँ, र तैँले तिनीहरूलाई दया देखाइनस्। वृद्धमाथि पनि तैँले गह्रौँ भारी राखिस्।'],
    ['Babylon sits like a queen, and says, "I will never be a widow." In one day it will come upon her. Go out from Babylon with a shout of joy!', 'बेबिलोन रानीझैँ बसेर भन्छे, "म कहिल्यै विधवा हुनेछैनँ।" एकै दिनमा त्यो त्यसमाथि आइपर्नेछ। आनन्दले कराउँदै बेबिलोनबाट निस्क!'],
    ['lord', 'Let your star-gazers stand up and save you, the ones who tell your future every new moon! See, they are like straw in the fire.', 'तेरा तारा हेर्ने, हरेक औँसीमा भविष्य बताउनेहरू उठेर तँलाई बचाऊन्! हेर, तिनीहरू आगोमा परालजस्ता छन्।'],
    ['lord', 'I have tried you in the furnace of trouble. If only you had listened to me! Your peace would have been like a river.', 'मैले तँलाई दुःखको भट्टीमा जाँचेको छु। तैँले मेरो कुरा सुनेको भए हुन्थ्यो! तेरो शान्ति नदीझैँ हुनेथियो।'],
    ['"There is no peace for the wicked," says the LORD.', '"दुष्टहरूका निम्ति शान्ति छैन," परमप्रभु भन्नुहुन्छ।'], .6]);
});

part('The one who carried our pain', 'हाम्रो पीडा बोक्ने', () => {
  scene('49:1-26', 'ruins', { light: 'dawn>day', props: 'stones@-200,s=.8', cast: 'servantl@100,out=3.95 woman3@-30,holds=baby:1,sad' }, [
    ['servantl', 'The LORD called me before I was born. I said, "I have worked for nothing."', 'परमप्रभुले मलाई जन्मनुअगि नै बोलाउनुभयो। मैले भनेँ, "मैले व्यर्थै परिश्रम गरेँ।"'],
    ['servantl', 'He made my mouth like a sharp sword, and hid me in the shadow of his hand.', 'उहाँले मेरो मुख धारिलो तरवारजस्तो बनाउनुभयो, र मलाई आफ्नो हातको छायामा लुकाउनुभयो।'],
    ['lord', 'It is too small a thing for you only to bring back Israel. I will make you a light to the nations, to the ends of the earth.', 'इस्राएललाई मात्र फर्काउनु तेरा निम्ति सानो कुरा हो। म तँलाई जातिहरूका निम्ति, पृथ्वीको कुनासम्म, ज्योति बनाउनेछु।'],
    ['lord', 'I will say to the prisoners, "Come out!" They will not be hungry or thirsty. The one who has pity on them will lead them by springs of water.', 'म कैदीहरूलाई भन्नेछु, "बाहिर आओ!" तिनीहरू भोकाउनेछैनन्, न तिर्खाउनेछन्। तिनीहरूमाथि दया गर्नुहुनेले तिनीहरूलाई पानीका मुहानमा लैजानुहुनेछ।'],
    ['"The LORD has forgotten me," said Zion.', '"परमप्रभुले मलाई बिर्सनुभएको छ," सियोनले भनी।'],
    ['lord', 'Can a woman forget the baby at her breast? Even if she could, I will not forget you. I have written your name on the palms of my hands.', 'के आमाले आफ्नो दूधे बालकलाई बिर्सन सक्छे? उसले बिर्से पनि म तँलाई बिर्सनेछैनँ। मैले तेरो नाउँ आफ्ना हत्केलामा लेखेको छु।'],
    ['lord', 'One day your children will say, "This place is too small for us. Make room!" And you will ask, "Where did they all come from?"', 'एक दिन तिम्रा सन्तानले भन्नेछन्, "यो ठाउँ हाम्रो निम्ति सानो भयो। ठाउँ बनाऊ!" अनि तिमी सोध्नेछ्यौ, "यी सबै कहाँबाट आए?"']]);

  scene('50:1-11,51:1-23', 'rocks', { light: 'dusk>dawn', props: 'cup@130,y=640,s=1.3,in=6.95', cast: 'servantl@0,out=3.95 isaiah@-60,in=3.95 folk@80,in=3.95 folkw@180,in=3.95' }, [
    ['lord', 'Where is the letter of divorce, with which I sent your mother away? Is my hand too short to save you?', 'मैले तिमीहरूकी आमालाई पठाएको सम्बन्धविच्छेदको पत्र कहाँ छ? के तिमीहरूलाई बचाउन मेरो हात छोटो छ?'],
    ['servantl', 'The Lord wakes my ear, morning by morning, to listen like one who is taught, so that I know how to help the weary with a word.', 'थाकेकालाई वचनले सहायता गर्न जानूँ भनी, प्रभुले हरेक बिहान सिक्नेको झैँ मेरो कान जगाउनुहुन्छ।'],
    ['servantl', 'I gave my back to those who beat me. I did not hide my face from shame and spitting.', 'मलाई पिट्नेहरूलाई मैले आफ्नो ढाड दिएँ। लाज र थुकबाट मैले आफ्नो मुख लुकाइनँ।'],
    ['servantl', 'The one who says I am right is near. Who will accuse me? Let us stand up together.', 'मलाई ठीक ठहराउनुहुने नजिकै हुनुहुन्छ। मलाई कसले दोष लगाउनेछ? आओ, सँगै उभिऔँ।'],
    ['isaiah', 'Look to the rock you were cut from. Look to Abraham your father, and to Sarah who bore you. He was only one when God called him.', 'तिमीहरू काटिएको चट्टानलाई हेर। आफ्ना पिता अब्राहामलाई हेर, र तिमीहरूलाई जन्माउने सारालाई। परमेश्वरले बोलाउनुहुँदा उनी एक जना मात्र थिए।'],
    ['lord', 'Do not fear the insults of people. The moth will eat them like wool, but my goodness will last for ever.', 'मानिसहरूका अपमानदेखि नडराओ। कीराले तिनीहरूलाई ऊनझैँ खानेछ, तर मेरो भलाइ सधैँ रहनेछ।'],
    ['lord', 'I, even I, am the one who comforts you. Who are you, to be afraid of a man who will die?', 'म, म आफैँ तिमीहरूलाई सान्त्वना दिने हुँ। मर्ने मानिससँग डराउने तिमी को हौ?'],
    ['isaiah', 'Wake up, wake up, arm of the LORD! Was it not you who dried up the sea? See, he takes the bitter cup out of your hand.', 'ए परमप्रभुको पाखुरा, जाग, जाग! समुद्र सुकाउने तिमी नै होइनौ र? हेर, उहाँले तिमीहरूको हातबाट तीतो कचौरा लिनुहुन्छ।']]);

  scene('52:1-12', 'ruins', { light: 'dawn>gold', props: 'stones@-200,s=.8', cast: 'messenger@120,in=1.95,up isaiah@-60 folk@-130,in=2.95,up folkw@-180,in=2.95,up' }, [
    ['isaiah', 'Wake up, Zion! Put on your beautiful clothes. Shake off the dust, and take the chains from your neck.', 'ए सियोन, जाग! आफ्ना सुन्दर वस्त्र लगा। धूलो टकटका, र घाँटीबाट साङ्ला फुकाल्।'],
    ['lord', 'You were sold for nothing, and you will be bought back without money.', 'तिमीहरू सित्तैमा बेचिएका थियौ, र पैसाविना नै छुटाइनेछौ।'],
    ['isaiah', 'How beautiful on the mountains are the feet of the one who brings good news, who says to Zion, "Your God is king!"', 'सुसमाचार ल्याउने, "तेरा परमेश्वर राजा हुनुहुन्छ!" भनी सियोनलाई भन्नेका पाउ पर्वतहरूमाथि कति सुन्दर छन्!', 'Isaiah', 'यशैया'],
    ['isaiah', 'Break out singing, you ruins of Jerusalem! You will not go out in a hurry this time, for the LORD goes before you, and the God of Israel behind you.', 'ए यरूशलेमका भग्नावशेष, गीत गाउन थाल! यस पल्ट तिमीहरू हतारमा निस्कनेछैनौ, किनभने परमप्रभु तिमीहरूका अगि, र इस्राएलका परमेश्वर तिमीहरूका पछि जानुहुन्छ।']]);

  scene('52:13-15,53:1-12', 'hills', { light: 'dusk>dark', props: 'lamb@-110,y=712,in=4.95 sheep@280,n=5,in=3.95', cast: 'servantl@0,sad' }, [
    ['Then comes the song of the suffering servant.', 'त्यसपछि दुःख भोग्ने सेवकको गीत आउँछ।'],
    ['lord', 'See, my servant will be lifted up. Kings will shut their mouths because of him, for they will see what no one had told them.', 'हेर, मेरो दास उच्च पारिनेछ। उसका कारण राजाहरूले मुख बन्द गर्नेछन्, किनभने तिनीहरूले कसैले नबताएको कुरा देख्नेछन्।'],
    ['He grew up like a root out of dry ground. There was no beauty in him, to make us look at him.', 'उनी सुक्खा भूमिको जराझैँ हुर्के। हामीले हेर्ने कुनै सुन्दरता उनमा थिएन।'],
    ['He was despised, a man of sorrows, one from whom people hide their faces. Yet it was our pain that he carried.', 'उनी तिरस्कृत थिए, दुःखका मानिस, जसबाट मानिसहरूले मुख लुकाउँछन्। तैपनि उनले बोकेको त हाम्रो पीडा थियो।'],
    ['He was wounded for our wrongs, and by his bruises we are healed. We have all gone astray like sheep, and the LORD has laid on him the guilt of us all.', 'उनी हाम्रा अपराधको निम्ति घाइते भए, र उनका चोटले हामी निको भयौँ। हामी सबै भेडाझैँ बरालिएका छौँ, र हामी सबैको दोष परमप्रभुले उनीमाथि हाल्नुभयो।'],
    ['Like a lamb led to be killed he did not open his mouth. And after his pain he will see the light.', 'मार्न लगिएको थुमाझैँ उनले आफ्नो मुख खोलेनन्। अनि पीडापछि उनले ज्योति देख्नेछन्।'],
    ['He was taken away without justice, and who of his own people gave it a thought?', 'न्यायविना उनलाई लगियो, र उनका आफ्नै मानिसमध्ये कसले त्यसको विचार गर्यो?'],
    ['They gave him a grave with the wicked, though he had done no violence, and there was no lie in his mouth.', 'उनले कुनै हिंसा गरेका थिएनन्, र उनको मुखमा झूट थिएन, तैपनि तिनीहरूले उनलाई दुष्टहरूसँग चिहान दिए।'],
    ['lord', 'My servant will make many people right with me, and he will carry their wrongs.', 'मेरो दासले धेरै मानिसलाई मसँग ठीक पार्नेछ, र उसले तिनीहरूका अपराध बोक्नेछ।'],
    ['Christians read here about Jesus. Jewish readers have seen in him Israel itself, or one of the prophets.', 'ख्रीष्टियानहरू यहाँ येशूको विषयमा पढ्छन्। यहूदी पाठकहरूले उनमा इस्राएल स्वयम्, वा कुनै अगमवक्तालाई देखेका छन्।']]);

  scene('54:1-17,55:1-13', 'river', { light: 'dawn>gold', props: 'tree@-230,s=1.1 table@130,s=.9,in=4.95', cast: 'isaiah@-30,up woman3@90,up,out=4.95 man5@180,in=4.95 woman4@230,in=4.95 boy@90,in=4.95' }, [
    ['isaiah', 'Sing, you who never had a child! Make your tent wider, for you will have more children than you can count.', 'कहिल्यै सन्तान नजन्माउने, गीत गा! आफ्नो पाल फराकिलो बना, किनभने तेरा सन्तान गन्न नसकिने हुनेछन्।'],
    ['isaiah', 'Do not be afraid, you will not be put to shame. Your maker is your husband.', 'नडराऊ, तिमी लज्जित हुनेछैनौ। तिमीलाई बनाउनुहुने नै तिम्रा पति हुनुहुन्छ।'],
    ['lord', 'For a small moment I left you, but with great love I will gather you. It is like the waters of Noah to me.', 'एक छिनका निम्ति मैले तँलाई छोडेँ, तर ठूलो प्रेमले तँलाई बटुल्नेछु। यो मेरा निम्ति नोआको पानीझैँ हो।'],
    ['lord', 'The mountains may move, and the hills be shaken, but my love will not leave you.', 'पर्वतहरू सर्न सक्छन्, र पहाडहरू हल्लिन सक्छन्, तर मेरो प्रेमले तँलाई छोड्नेछैन।'],
    ['lord', 'Poor city, tossed by the storm, I will build you with sapphires, and make your gates of shining stones. All your children will be taught by me.', 'ए आँधीले हल्लाएको दुःखी सहर, म तँलाई नीलमणिले बनाउनेछु, र तेरा ढोका चम्किला ढुङ्गाका बनाउनेछु। तेरा सबै सन्तान मबाट सिक्नेछन्।'],
    ['isaiah', 'Come, everyone who is thirsty, come to the waters! You who have no money, come, buy and eat!', 'हे तिर्खाएका सबै, आओ, पानीमा आओ! पैसा नहुनेहरू, आओ, किन र खाओ!'],
    ['isaiah', 'Why spend your money on what is not bread, and your work on what does not fill you?', 'जुन रोटी होइन त्यसमा किन पैसा खर्च गर्छौ, र जसले अघाउँदैन त्यसमा किन मेहनत?'],
    ['isaiah', 'Look for the LORD while he may be found. Let the wicked leave his way, for our God forgives freely.', 'परमप्रभु भेटिन सकुन्जेल उहाँलाई खोज। दुष्टले आफ्नो बाटो छोडोस्, किनभने हाम्रा परमेश्वरले खुला मनले क्षमा गर्नुहुन्छ।'],
    ['lord', 'My thoughts are not your thoughts. As the rain comes down and makes the earth grow, so my word will not come back to me empty.', 'मेरा विचार तिमीहरूका विचार होइनन्। झरी परेर पृथ्वीलाई उब्जाएझैँ, मेरो वचन मकहाँ रित्तै फर्कनेछैन।'],
    ['isaiah', 'You will go out with joy, and be led out in peace. The hills will sing before you, and all the trees of the field will clap their hands.', 'तिमीहरू आनन्दसँग निस्कनेछौ, र शान्तिमा डोर्याइनेछौ। डाँडाहरू तिमीहरूको सामु गाउनेछन्, र मैदानका सबै रूखले ताली बजाउनेछन्।']]);

  scene('56:1-12,57:1-21', 'temple', { light: 'gold>dusk', props: 'dog@250,n=2,s=.8,in=1.95,out=3.95', cast: 'isaiah@-60 egyptian@80 folk@150 man5@210,sad,in=3.95' }, [
    ['lord', 'Let the stranger not say, "The LORD will keep me apart." My house will be called a house of prayer for all peoples.', 'परदेशीले "परमप्रभुले मलाई अलग राख्नुहुनेछ" नभनोस्। मेरो घर सबै जातिका निम्ति प्रार्थनाको घर भनिनेछ।'],
    ['lord', 'Let the eunuch not say, "I am only a dry tree." In my house I will give him a name that is better than sons and daughters.', 'नपुंसकले "म त सुकेको रूख मात्र हुँ," नभनोस्। मेरो घरमा म उसलाई छोराछोरीभन्दा असल नाम दिनेछु।'],
    ['isaiah', 'The watchmen are blind. They are dogs that cannot bark, who love to sleep. The good man dies, and no one notices.', 'पहरेदारहरू अन्धा छन्। तिनीहरू भुक्न नसक्ने, सुत्न मन पराउने कुकुर हुन्। असल मानिस मर्छ, र कसैले ध्यान दिँदैन।'],
    ['isaiah', 'But you, whom are you laughing at? You burn for idols under every green tree. You took a long road, and never said, "It is hopeless."', 'तर तिमीहरू, कसलाई हाँस्दै छौ? तिमीहरू हरेक हरियो रूखमुनि मूर्तिको निम्ति जल्छौ। तिमीहरू लामो बाटो हिँड्यौ, तर "यो व्यर्थ छ," कहिल्यै भनेनौ।'],
    ['lord', 'I live in the high and holy place, and also with the one whose spirit is crushed. I have seen his ways, and I will heal him.', 'म उच्च र पवित्र ठाउँमा बस्छु, र आत्मा थिचिएको मानिससँग पनि। मैले उसका चाल देखेको छु, र म उसलाई निको पार्नेछु।'],
    ['lord', 'Peace, peace, to the one who is far away, and to the one who is near.', 'शान्ति, शान्ति, टाढा हुनेलाई, र नजिक हुनेलाई।'],
    ['isaiah', 'But the wicked are like the sea that tosses, and cannot be still.', 'तर दुष्टहरू उर्लने समुद्रझैँ हुन्, जो शान्त हुन सक्दैन।'], .6]);
});

part('Arise, shine', 'उठ, चम्क', () => {
  scene('58:1-14,59:1-21', 'street', { light: 'dusk>dawn', props: 'bread@30,y=714,in=1.95', cast: 'isaiah@-60 folk@-170,bow servant@60,sad boy@110,sad woman1@180,in=1.95' }, [
    ['"We have fasted," they said. "Why do you not notice?"', '"हामी उपवास बस्यौँ," तिनीहरूले भने। "तपाईं किन ध्यान दिनुहुन्न?"'],
    ['lord', 'On the day of your fast you quarrel, and work your servants hard.', 'उपवासको दिनमा तिमीहरू झगडा गर्छौ, र आफ्ना नोकरहरूलाई कडा काम गराउँछौ।'],
    ['lord', 'This is the fast I choose: to loose the chains of injustice, to share your bread with the hungry, to bring the homeless into your house. Then your light will break out like the dawn.', 'मैले चुनेको उपवास यही हो: अन्यायका साङ्ला फुकाउनु, भोकासँग आफ्नो रोटी बाँड्नु, घरविहीनलाई आफ्नो घरमा ल्याउनु। तब तिम्रो ज्योति बिहानीझैँ फुट्नेछ।'],
    ['isaiah', 'You will call, and the LORD will answer, "Here I am." You will be like a watered garden, like a spring that never fails.', 'तिमीले पुकार्नेछौ, र परमप्रभुले जवाफ दिनुहुनेछ, "म यहाँ छु।" तिमी पानी हालिएको बगैँचाजस्तै, कहिल्यै नसुक्ने मुहानजस्तै हुनेछौ।'],
    ['isaiah', 'They will call you the one who mends the broken walls. And if the sabbath is a joy to you, you will ride on the heights of the earth.', 'तिमीलाई भत्केका पर्खाल टाल्ने भनिनेछ। र शबाथ तिम्रो निम्ति आनन्द भयो भने, तिमी पृथ्वीका उच्च ठाउँहरूमा सवार हुनेछौ।'],
    ['isaiah', 'The arm of the LORD is not too short to save. It is your wrongs that have come between you and him.', 'परमप्रभुको हात बचाउन छोटो छैन। तिमीहरू र उहाँको बीचमा तिमीहरूकै अपराध आएका छन्।'],
    ['isaiah', 'Your hands are stained with blood. You hatch snakes\' eggs, and weave a spider\'s web. No one can wear such a web for clothes.', 'तिमीहरूका हात रगतले रङ्गिएका छन्। तिमीहरू सर्पका अन्डा कोरल्छौ, र माकुराको जालो बुन्छौ। त्यस्तो जालो कसैले लुगाझैँ लगाउन सक्दैन।'],
    ['isaiah', 'We look for light, and walk in darkness. Truth has fallen in the street.', 'हामी ज्योति खोज्छौँ, र अन्धकारमा हिँड्छौँ। सत्यता सडकमा लडेको छ।'],
    ['isaiah', 'We growl like bears, and moan like doves. We wait for justice, and it does not come.', 'हामी भालुझैँ गुर्र गर्छौँ, र ढुकुरझैँ कराउँछौँ। हामी न्याय पर्खन्छौँ, र त्यो आउँदैन।'],
    ['The LORD saw that there was no one to help. So he put on goodness like armour, and came himself.', 'सहायता गर्ने कोही छैन भनी परमप्रभुले देख्नुभयो। यसैले उहाँले धार्मिकतालाई कवचझैँ लगाउनुभयो, र आफै आउनुभयो।'],
    ['lord', 'My Spirit and my words will not leave you, or your children, or your children\'s children, from now and for ever.', 'मेरो आत्मा र मेरा वचनले तिमीलाई, वा तिम्रा सन्तानलाई, वा तिम्रा नातिनातिनालाई अहिलेदेखि सधैँभरि छोड्नेछैनन्।']]);

  scene('60:1-22', 'jerusalem', { light: 'dark>gold', props: 'light@0,s=1.6 camel@300,in=2.95 gold@200,y=716,s=.8,in=2.95 dove@150,h=220,n=3,fly=1,in=4.95', cast: 'isaiah@-40 queen@130,in=2.95' }, [
    ['isaiah', 'Arise, shine, for your light has come, and the glory of the LORD has risen upon you!', 'उठ्, चम्क्, किनकि तेरो ज्योति आएको छ, र परमप्रभुको महिमा तँमाथि उदाएको छ!'],
    ['isaiah', 'Darkness covers the earth, and thick darkness the peoples. But the LORD will shine on you.', 'अन्धकारले पृथ्वीलाई, र घोर अन्धकारले जातिहरूलाई ढाक्छ। तर परमप्रभु तिमीमाथि चम्कनुहुनेछ।'],
    ['isaiah', 'Lift up your eyes. Your sons come from far away, and your daughters are carried in the arms.', 'आफ्ना आँखा उठाएर हेर। तेरा छोराहरू टाढाबाट आउँछन्, र तेरा छोरीहरू काखमा बोकिएर आउँछन्।'],
    ['isaiah', 'Nations will come to your light, with gold and incense.', 'जातिहरू सुन र धूप लिएर तेरो ज्योतिमा आउनेछन्।'],
    ['isaiah', 'Who are these that fly like a cloud, like doves to their windows? The ships of Tarshish are bringing your children home.', 'बादलझैँ, झ्यालमा फर्कने ढुकुरझैँ उड्दै आउने यिनीहरू को हुन्? तर्शीशका जहाजहरूले तिम्रा सन्तानलाई घर ल्याउँदै छन्।'],
    ['lord', 'Your gates will be open day and night. The sun will no longer be your light by day, for I will be your light for ever.', 'तेरा ढोका दिनरात खुला रहनेछन्। दिनमा घाम तेरो ज्योति हुनेछैन, किनभने म नै सदा तेरो ज्योति हुनेछु।'],
    ['lord', 'I will make peace your guard. No one will hear of violence in your land any more.', 'म शान्तिलाई तिम्रो पहरेदार बनाउनेछु। तिम्रो देशमा अब हिंसाको कुरा सुनिनेछैन।']]);

  scene('61:1-11,62:1-12', 'jerusalem', { light: 'gold>day', props: 'oak@240,s=.9', cast: 'isaiah@-40 oldwoman@80 man5@140 woman2@-130,in=3.95,up' }, [
    ['isaiah', 'The Spirit of the LORD is on me. He has sent me to bring good news to the poor, to bind up the broken-hearted, to call out liberty to the captives.', 'परमप्रभुको आत्मा ममाथि हुनुहुन्छ। उहाँले मलाई गरिबलाई सुसमाचार सुनाउन, टुटेका हृदयमा पट्टी बाँध्न, र कैदीहरूलाई स्वतन्त्रता घोषणा गर्न पठाउनुभएको छ।'],
    ['isaiah', 'To give them a garland instead of ashes, and oil of joy instead of mourning. They will be called oaks of what is right, and they will build up the old ruins.', 'खरानीको सट्टा माला, र शोकको सट्टा आनन्दको तेल तिनीहरूलाई दिन। तिनीहरू धार्मिकताका फलाँट भनिनेछन्, र पुराना भग्नावशेष फेरि बनाउनेछन्।'],
    ['isaiah', 'I, the LORD, love justice. Instead of your shame you will have a double share.', 'म, परमप्रभु, न्यायलाई प्रेम गर्छु। तिमीहरूको लाजको सट्टा तिमीहरूले दोब्बर भाग पाउनेछौ।'],
    ['isaiah', 'He has dressed me in the clothes of salvation, like a bridegroom with his garland, like a bride with her jewels.', 'उहाँले मलाई मुक्तिका लुगा लगाइदिनुभएको छ, माला लगाएको दुलहाझैँ, गहना लगाएकी दुलहीझैँ।'],
    ['isaiah', 'You will no longer be called Forsaken. As a bridegroom is glad over his bride, so your God will be glad over you.', 'तँलाई फेरि त्यागिएकी भनिनेछैन। दुलहा दुलहीमा रमाएझैँ तेरा परमेश्वर तँमा रमाउनुहुनेछ।'],
    ['isaiah', 'On your walls, Jerusalem, I have set watchmen. Give the LORD no rest until he makes her the praise of the earth.', 'हे यरूशलेम, तेरा पर्खालमा मैले पहरेदारहरू राखेको छु। उहाँले त्यसलाई पृथ्वीको प्रशंसा नबनाउन्जेल परमप्रभुलाई चैन नदेओ।'],
    ['isaiah', 'Build up the road! Clear away the stones! Say to the daughter of Zion, "See, your salvation is coming."', 'बाटो बनाओ! ढुङ्गा हटाओ! सियोनकी छोरीलाई भन, "हेर, तिम्रो मुक्ति आउँदै छ।"']]);

  scene('63:1-19,64:1-12', 'rocks', { light: 'dusk>dark', props: 'jar@90,y=712,s=1,in=5.95', cast: 'isaiah@0,pray' }, [
    ['Someone comes from Edom with his robes stained red, like one who treads grapes. It is the day of his anger.', 'दाख कुल्चनेको जस्तै रातो वस्त्र लगाएर कोही एदोमबाट आउँछ। यो उहाँको क्रोधको दिन हो।'],
    ['isaiah', 'I will tell of the LORD\'s love, and of all the good he has done for us. He said, "Surely they are my people."', 'म परमप्रभुको प्रेमको बारेमा, र उहाँले हाम्रो निम्ति गर्नुभएका सबै भलाइको बारेमा बताउनेछु। उहाँले भन्नुभयो, "निश्चय यिनीहरू मेरा मानिस हुन्।"'],
    ['isaiah', 'In all their trouble he was troubled too, and he carried them all the days of old. But they made his Holy Spirit sad.', 'तिनीहरूको सबै दुःखमा उहाँ पनि दुःखी हुनुभयो, र पुराना सबै दिनमा उहाँले तिनीहरूलाई बोक्नुभयो। तर तिनीहरूले उहाँको पवित्र आत्मालाई दुःखी बनाए।'],
    ['isaiah', 'Where is he who brought them up out of the sea, and led them through the deep like a horse in open country?', 'तिनीहरूलाई समुद्रबाट निकाल्ने, खुला मैदानमा घोडा हिँडाएझैँ गहिरोबाट लैजाने कहाँ हुनुहुन्छ?'],
    ['isaiah', 'If only you would tear open the heavens, and come down!', 'तपाईंले आकाश चिरेर तल आउनुभए हुन्थ्यो!'],
    ['isaiah', 'No eye has seen a God like you, who works for those who wait for him. We all fade like a leaf.', 'तपाईंजस्तो परमेश्वर कुनै आँखाले देखेको छैन, जसले आफ्नो प्रतीक्षा गर्नेहरूका निम्ति काम गर्नुहुन्छ। हामी सबै पातझैँ ओइलाउँछौँ।'],
    ['isaiah', 'Yet, LORD, you are our father. We are the clay, and you are the potter.', 'तैपनि हे परमप्रभु, तपाईं हाम्रा पिता हुनुहुन्छ। हामी माटो हौँ, र तपाईं कुमाले हुनुहुन्छ।'],
    ['isaiah', 'Our holy and beautiful house, where our fathers praised you, is burned. Will you keep silent, LORD?', 'हाम्रा पुर्खाहरूले तपाईंको प्रशंसा गरेको हाम्रो पवित्र र सुन्दर भवन जलेको छ। हे परमप्रभु, के तपाईं चुप बस्नुहुनेछ?']]);

  scene('65:1-25', 'field', { light: 'dawn>gold', props: 'house@-260,s=.9 vine@260,s=.9 wolf@170,in=4.95 lamb@110,y=712,in=4.95', cast: 'isaiah@-60 old@40 boy@85' }, [
    ['lord', 'I held out my hands all day to a people who would not come. I said, "Here I am! Here I am!"', 'नआउने मानिसहरूतिर मैले दिनभर हात पसारेँ। मैले भनेँ, "म यहाँ छु! म यहाँ छु!"'],
    ['lord', 'When new wine is in the grapes, people say, "Do not destroy them, there is good in them." So I will not destroy them all, for my servants\' sake.', 'दाखमा नयाँ रस हुँदा मानिसहरू भन्छन्, "यसलाई नाश नगर, यसमा असल कुरा छ।" त्यसैले मेरा सेवकका खातिर म सबैलाई नाश गर्नेछैनँ।'],
    ['lord', 'I am creating new heavens and a new earth. The sound of weeping will not be heard any more.', 'म नयाँ आकाश र नयाँ पृथ्वी सृष्टि गर्दै छु। रुवाइको आवाज फेरि सुनिनेछैन।'],
    ['lord', 'No baby will live only a few days. One who dies at a hundred will be called young.', 'कुनै बालक केही दिन मात्र बाँच्नेछैन। सय वर्षमा मर्नेलाई पनि जवान भनिनेछ।'],
    ['lord', 'They will build houses and live in them, and plant vineyards and eat their fruit. Before they call I will answer.', 'तिनीहरूले घर बनाएर त्यसमा बस्नेछन्, र दाखबारी लगाएर त्यसको फल खानेछन्। तिनीहरूले पुकार्नुअगि नै म जवाफ दिनेछु।'],
    ['The wolf and the lamb will feed together, and no one will do harm on all my holy mountain.', 'ब्वाँसो र पाठो सँगै चर्नेछन्, र मेरो सारा पवित्र पहाडमा कसैले हानि गर्नेछैन।']]);

  scene('66:1-24', 'jerusalem', { light: 'gold>heaven', props: 'crowd@340,kind=folk,n=16,in=3.95', cast: 'isaiah@-60 woman2@80,holds=baby:1' }, [
    ['lord', 'Heaven is my throne, and the earth is my footstool. What house would you build for me? I look to the one who is poor, and trembles at my word.', 'स्वर्ग मेरो सिंहासन हो, र पृथ्वी मेरो पाउदान। तिमीहरू मेरा निम्ति कस्तो घर बनाउँछौ? म त गरिब र मेरो वचनमा काम्ने मानिसलाई हेर्छु।'],
    ['lord', 'Can a land be born in one day? Yet Zion has hardly felt the pain, and her children are here.', 'के कुनै देश एकै दिनमा जन्मिन सक्छ? तैपनि सियोनलाई व्यथा लाग्नेबित्तिकै उनका सन्तान आइसके।'],
    ['lord', 'As a mother comforts her child, so I will comfort you.', 'आमाले आफ्नो बालकलाई सान्त्वना दिएझैँ म तिमीहरूलाई सान्त्वना दिनेछु।'],
    ['lord', 'Be glad with Jerusalem, all who love her, all who mourned for her. I will send her peace like a river.', 'यरूशलेमलाई प्रेम गर्ने, उनको निम्ति शोक गर्ने सबै हो, उनीसँग रमाओ। म उनलाई नदीझैँ शान्ति पठाउनेछु।'],
    ['lord', 'I will gather all nations, and they will see my glory. They will bring your brothers home on horses, and camels, and mules.', 'म सबै जातिलाई भेला गर्नेछु, र तिनीहरूले मेरो महिमा देख्नेछन्। तिनीहरूले तिमीहरूका दाजुभाइलाई घोडा, ऊँट र खच्चरमा घर ल्याउनेछन्।'],
    ['Its very last line is a warning, about those who rebelled. But Jewish readers go back after it and read the verse before again, so that the book ends with hope.', 'यसको अन्तिम पद विद्रोह गर्नेहरूको विषयमा चेतावनी हो। तर यहूदी पाठकहरूले त्यसपछि अघिल्लो पद फेरि पढ्छन्, ताकि पुस्तक आशामा सकियोस्।'], 1]);
});
