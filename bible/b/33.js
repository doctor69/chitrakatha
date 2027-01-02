/* Micah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ micah: { like: 'prophet', name: ['Micah', 'मीका'], mantle: '#6A7A3A' } });

part('What does the LORD ask of you?', 'परमप्रभुले तिमीसँग के चाहनुहुन्छ?', () => {
  scene('1:1-16', 'hills', { light: 'dawn>dusk', props: 'house@220,s=1 house@-260,id=h2,s=.9', cast: 'micah@0' }, [
    ['Micah came from Moresheth, a small town in the hills. He saw the LORD coming down, and the mountains melting under him like wax.', 'मीका पहाडको सानो सहर मोरेशेतबाट आएका थिए। उनले परमप्रभु तल आउँदै गर्नुभएको, र उहाँमुनि पर्वतहरू मैनझैँ पग्लिँदै गरेको देखे।'],
    ['micah', 'Samaria will be a heap of stones in a field. For this I will weep, and go barefoot, and howl like a jackal.', 'सामरिया खेतको ढुङ्गाको थुप्रो हुनेछ। यसका निम्ति म रुनेछु, खाली खुट्टा हिँड्नेछु, र स्यालझैँ कराउनेछु।'],
    ['micah', 'All her idols will be smashed. She bought them with the pay of her unfaithfulness. Her wound cannot be healed, and it has reached the gate of Jerusalem.', 'त्यसका सबै मूर्ति फुटाइनेछन्। त्यसले ती आफ्नो विश्वासघातको ज्यालाले किनेकी थिई। त्यसको घाउ निको हुन सक्दैन, र त्यो यरूशलेमको ढोकासम्म पुगेको छ।'],
    ['He called to the little towns of his own hills, one by one, and made a grim joke on each name. To House of Dust he said, "Roll in the dust."', 'उनले आफ्नै पहाडका साना सहरहरूलाई एक-एक गरी बोलाए, र हरेक नाउँमा तीतो ठट्टा गरे। धूलोको घरलाई उनले भने, "धूलोमा लडीबुडी गर्।"']]);

  scene('2:1-13', 'farm', { light: 'day>dusk', props: 'sheep@-240,n=5,in=3.95', cast: 'micah@0 merchant@130 woman2@190,sad boy@235,sad' }, [
    ['micah', 'You lie awake planning evil, and in the morning you do it, because you can. You want fields, and you seize them. You drive women out of their homes.', 'तिमीहरू ओछ्यानमा जागा रहेर खराबीको योजना बनाउँछौ, र बिहान त्यो गर्छौ, किनकि तिमीहरू गर्न सक्छौ। तिमीहरू खेत चाहन्छौ, र खोस्छौ। तिमीहरू स्त्रीहरूलाई तिनीहरूका घरबाट निकाल्छौ।'],
    ['micah', 'So the LORD is planning something too, and you will not be able to pull your necks out of it.', 'त्यसैले परमप्रभुले पनि केही योजना बनाउँदै हुनुहुन्छ, र तिमीहरूले त्यसबाट आफ्नो घाँटी निकाल्न सक्नेछैनौ।'],
    ['"Do not preach such things," they say. If a liar came and said, "I will preach to you for wine and beer," he would be just the prophet for them!', '"यस्ता कुरा प्रचार नगर," तिनीहरू भन्छन्। कुनै झूटो मानिस आएर "म दाखमद्य र मद्यका निम्ति तिमीहरूलाई प्रचार गर्छु" भन्यो भने, ऊ तिनीहरूकै लायकको अगमवक्ता हुनेथियो!'],
    ['micah', 'The coats they take are from women and children who trusted them.', 'तिनीहरूले खोस्ने लुगा तिनीहरूलाई भरोसा गर्ने स्त्री र बालबालिकाका हुन्।'],
    ['lord', 'I will gather all of you who are left, like sheep in a fold. The one who breaks open the way will go up before you.', 'बाँकी रहेका तिमीहरू सबैलाई म खोरका भेडाझैँ भेला गर्नेछु। बाटो खोल्ने तिमीहरूको अगि-अगि जानेछ।']]);

  scene('3:1-12', 'jerusalem', { light: 'dusk>dark', cast: 'micah@0 elder@120 priest@175 man2@230' }, [
    ['micah', 'You rulers should know what is right. But you skin my people, and chop them up like meat for the pot.', 'शासकहरू हो, तिमीहरूले ठीक के हो जान्नुपर्ने हो। तर तिमीहरू मेरा मानिसको छाला काढ्छौ, र तिनीहरूलाई भाँडाको मासुझैँ टुक्र्याउँछौ।'],
    ['micah', 'The prophets cry "Peace" to those who feed them, and make war on those who do not.', 'खुवाउनेलाई अगमवक्ताहरू "शान्ति" भन्छन्, र नखुवाउनेसँग युद्ध गर्छन्।'],
    ['micah', 'It will be night for them, with no vision. The sun will go down on the prophets. But I am full of power, by the Spirit of the LORD, to tell Israel its sin.', 'तिनीहरूका निम्ति रात हुनेछ, दर्शनविनाको। अगमवक्ताहरूमाथि सूर्य अस्ताउनेछ। तर म इस्राएललाई त्यसको पाप बताउन परमप्रभुको आत्माद्वारा शक्तिले भरिएको छु।'],
    ['micah', 'Your judges take bribes, your priests teach for a price, your prophets tell fortunes for money. Because of you Zion will be ploughed like a field!', 'तिमीहरूका न्यायकर्ता घुस खान्छन्, पुजारी ज्यालामा सिकाउँछन्, अगमवक्ता पैसामा भविष्य बताउँछन्। तिमीहरूकै कारण सियोन खेतझैँ जोतिनेछ!']]);

  scene('4:1-13', 'vineyard', { light: 'dark>gold', props: 'fig@200,s=1,in=1.95', cast: 'micah@-40 old@140,in=1.95 girl@190,in=1.95 folkw@-160,in=1.95' }, [
    ['micah', 'In the last days many nations will come up to the house of the LORD. They will beat their swords into ploughshares.', 'अन्तिम दिनहरूमा धेरै जाति परमप्रभुको भवनमा उक्लनेछन्। तिनीहरूले आफ्ना तरवार पिटेर फाली बनाउनेछन्।'],
    ['"Come," they will say, "he will teach us his ways." Nation will not lift up sword against nation.', '"आओ," तिनीहरू भन्नेछन्, "उहाँले हामीलाई आफ्ना बाटा सिकाउनुहुनेछ।" जाति जातिको विरुद्ध तरवार उठाउनेछैन।'],
    ['micah', 'Everyone will sit under his own vine and his own fig tree, and no one will make them afraid.', 'हरेक आफ्नै दाखको बोट र आफ्नै अञ्जीरको रूखमुनि बस्नेछ, र कसैले तिनीहरूलाई डर देखाउनेछैन।'],
    ['lord', 'I will gather the lame, and those I hurt, and make them a strong nation.', 'लङ्गडाहरूलाई र मैले चोट दिएकाहरूलाई म भेला गर्नेछु, र तिनीहरूलाई बलियो जाति बनाउनेछु।'],
    ['micah', 'Now you cry out like a woman giving birth. You must go out to Babylon. But there you will be rescued.', 'अहिले तिमीहरू बच्चा जन्माउने स्त्रीझैँ कराउँछौ। तिमीहरू बेबिलोन जानैपर्छ। तर त्यहीँ तिमीहरू छुटाइनेछौ।'],
    ['micah', 'Many nations say, "Let us look on while Zion is shamed." But they do not know what the LORD is thinking.', 'धेरै जातिहरू भन्छन्, "सियोन लज्जित भएको हेरौँ।" तर परमप्रभुले के सोच्दै हुनुहुन्छ तिनीहरूलाई थाहा छैन।']]);

  scene('5:1-15', 'town', { light: 'night>dawn', props: 'star@0 sheep@-240,n=6 lion@230,s=.9,in=1.95,out=2.95', cast: 'micah@-40 shepherd@120' }, [
    ['lord', 'But you, Bethlehem, small among the clans of Judah, out of you will come one who will rule Israel, whose beginnings are from of old.', 'तर तँ बेथलेहेम, यहूदाका वंशहरूमा सानो, तँबाटै इस्राएलमा शासन गर्ने एक जना आउनेछ, जसको सुरु प्राचीन समयदेखि छ।'],
    ['He will feed his flock like a shepherd, and he will be their peace.', 'उहाँले गोठालोझैँ आफ्नो बगाल चराउनुहुनेछ, र उहाँ नै तिनीहरूको शान्ति हुनुहुनेछ।'],
    ['micah', 'Those who are left of Jacob will be among the nations like dew from the LORD, and like a lion among the flocks.', 'याकूबका बाँकी रहेकाहरू जातिहरूका माझमा परमप्रभुको शीतझैँ, र बगालहरूका माझमा सिंहझैँ हुनेछन्।'],
    ['lord', 'I will take away your horses, and your fortresses, and your magic, and the idols you bow down to.', 'म तिमीहरूका घोडा, तिमीहरूका किल्ला, तिमीहरूका जादु, र तिमीहरूले दण्डवत् गर्ने मूर्तिहरू हटाउनेछु।']]);

  scene('6:1-16', 'mountain', { light: 'day>dusk', props: 'altar@220,s=.8 ram@140,s=.8 scales@-230,y=700,s=.9,in=4.95', cast: 'micah@0 folk@-140' }, [
    ['micah', 'Get up, and plead your case before the mountains. Let the hills hear what the LORD has to say.', 'उठ, र पर्वतहरूको सामु आफ्नो मुद्दा राख। परमप्रभुले के भन्नुहुन्छ डाँडाहरूले सुनून्।'],
    ['lord', 'My people, what have I done to you? How have I wearied you? I brought you out of Egypt.', 'मेरा मानिस, मैले तिमीहरूलाई के गरेको छु? मैले तिमीहरूलाई कसरी थकाएको छु? मैले तिमीहरूलाई मिश्रबाट ल्याएँ।'],
    ['lord', 'I sent you Moses, and Aaron, and Miriam. Remember what Balak planned, and what Balaam answered.', 'मैले तिमीहरूकहाँ मोशा, हारून र मिरियमलाई पठाएँ। बालाकले के योजना बनाए, र बालामले के जवाफ दिए सम्झ।'],
    ['"What shall I bring him? Thousands of rams? Rivers of oil? My own firstborn child?"', '"म उहाँकहाँ के लैजाऊँ? हजारौँ भेडा? तेलका नदीहरू? मेरो आफ्नै जेठो सन्तान?"'],
    ['micah', 'He has told you what is good. Act justly, love mercy, and walk humbly with your God.', 'असल के हो, उहाँले तँलाई बताउनुभएको छ। न्याय गर, दयालाई प्रेम गर, र आफ्ना परमेश्वरसँग नम्र भएर हिँड।'],
    ['lord', 'Can I forget the short measure, and the bag of false weights? You will sow, and not reap.', 'के म छोटो नाप, र झूटा ढकको थैली बिर्सन सक्छु? तिमीहरू छर्नेछौ, र कटनी गर्नेछैनौ।'],
    ['lord', 'You will eat, and not be full. You will press olives, and not rub yourselves with the oil.', 'तिमीहरू खानेछौ, तर अघाउनेछैनौ। जैतून पेल्नेछौ, तर तेल लगाउनेछैनौ।']]);

  scene('7:1-20', 'mountain', { light: 'dusk>dawn', props: 'light@0,s=1.3,in=3.95', cast: 'micah@0' }, [
    ['micah', 'I am like someone who comes to the vine after the harvest, and finds nothing. There is not one good man left.', 'म कटनीपछि दाखमा आउने मानिसझैँ छु, जसले केही भेट्टाउँदैन। एक जना असल मानिस पनि बाँकी छैन।'],
    ['micah', 'The best of them is like a thorn bush. Do not trust a neighbour. The son despises his father, and the daughter stands against her mother.', 'तिनीहरूमध्ये सबभन्दा असल पनि काँढाको झाडीजस्तै छ। छिमेकीमाथि भरोसा नगर। छोराले बुबालाई तुच्छ ठान्छ, र छोरी आमाको विरुद्ध उठ्छे।'],
    ['Even in his own house a man has enemies, he says. But when I fall, I will rise, and when I sit in darkness, the LORD will be my light.', 'मानिसको आफ्नै घरमा पनि शत्रु हुन्छन्, उनी भन्छन्। तर म लडे पनि उठ्नेछु, र म अन्धकारमा बसे पनि परमप्रभु मेरो ज्योति हुनुहुनेछ।'],
    ['micah', 'I will carry the LORD\'s anger, for I have sinned, until he takes up my case. He will bring me out into the light.', 'परमप्रभुले मेरो मुद्दा नलिउन्जेल म उहाँको रिस बोक्नेछु, किनभने मैले पाप गरेको छु। उहाँले मलाई उज्यालोमा ल्याउनुहुनेछ।'],
    ['micah', 'Shepherd your people with your staff, as in the days of old.', 'पुराना दिनमा झैँ आफ्नो लट्ठीले आफ्ना मानिसलाई चराउनुहोस्।'],
    ['micah', 'Who is a God like you, who forgives? You will throw all our sins into the depths of the sea.', 'तपाईंझैँ क्षमा गर्नुहुने परमेश्वर को छ? तपाईंले हाम्रा सबै पाप समुद्रको गहिराइमा फाल्नुहुनेछ।'],
    ['micah', 'You will be true to Jacob, and kind to Abraham, as you promised our fathers long ago.', 'तपाईंले उहिले हाम्रा पुर्खासँग प्रतिज्ञा गर्नुभएझैँ, याकूबप्रति विश्वासयोग्य, र अब्राहामप्रति दयालु हुनुहुनेछ।'], 1]);
});
