/* Numbers. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ korah: { like: 'levite', name: ['Korah', 'कोरह'], mantle: '#6A3A4A' }, balak: { like: 'king', name: ['King Balak', 'राजा बालाक'], mantle: '#6E5A2E' }, balaam: { like: 'old', name: ['Balaam', 'बालाम'], mantle: '#4A3A7A', hat: 'turban', hc: '#E8D8A8' }, donkeyv: { like: 'servant', name: ['The donkey', 'गधा'] }, spy: { like: 'israelite', name: ['The spies', 'जासुसहरू'], spear: 0 }, hobab: { like: 'man4', name: ['Hobab', 'होबाब'] }, daughters: { like: 'woman2', name: ['The daughters of Zelophehad', 'सलोफादका छोरीहरू'] } });

part('Counting the people', 'मानिसहरूको गन्ती', () => {
  scene('1:1-54', 'israelcamp', { light: 'dawn>day', props: 'crowd@-330,kind=israel,n=16 crowd@340,kind=israel,n=16 scroll@60,y=620', cast: 'moses@-50 aaron@20 levite@120,in=4' }, [
    ['In the second year after Egypt the LORD told Moses to count the men who could go to war, tribe by tribe.', 'मिश्र छोडेको दोस्रो वर्षमा परमप्रभुले मोशालाई युद्धमा जान सक्ने पुरुषहरूको कुल-कुलअनुसार गन्ती गर्न भन्नुभयो।'],
    ['One man from every tribe stood with Moses to do the counting: Elizur for Reuben, Nahshon for Judah, and ten more, each called by his name.', 'गन्ती गर्न हरेक कुलबाट एक जना मोशासँग उभिए: रूबेनबाट एलीसूर, यहूदाबाट नहशोन, र अरू दश जना, हरेक आ-आफ्नो नाउँले बोलाइएका।'],
    ['Every man twenty years old and over was written down by his family.', 'बीस वर्ष र त्यसभन्दा माथिका हरेक पुरुषको नाउँ उसको परिवारअनुसार लेखियो।'],
    ['Reuben, Simeon, Gad, Judah, Issachar, Zebulun, Ephraim, Manasseh, Benjamin, Dan, Asher and Naphtali: six hundred and three thousand, five hundred and fifty in all.', 'रूबेन, शिमियोन, गाद, यहूदा, इस्साखार, जबूलून, एफ्राइम, मनश्शे, बेन्यामीन, दान, आशेर र नप्ताली: जम्मा छ लाख तीन हजार पाँच सय पचास।'],
    ['The Levites were not counted for war. They were to carry the holy tent and camp around it.', 'लेवीहरूलाई युद्धको निम्ति गनिएन। तिनीहरूले पवित्र पाल बोक्नु र त्यसको वरिपरि पाल टाँग्नु थियो।']]);
  scene('2:1-34', 'tabernacle', { light: 'day>gold', props: 'cart@-250 covenant@200,in=1.9,s=.8', cast: 'levite@-60 levite@0 levite@60,in=1 eleazar@130,in=1 aaronp@300' }, [
    ['They camped in order, three tribes on each side, each under its own banner, with the tent of God in the middle.', 'तिनीहरूले क्रमअनुसार छाउनी लगाए, हरेक पट्टि तीन कुल, हरेक आफ्नै झण्डामुनि, र बीचमा परमेश्वरको पाल।'],
    ['To the east, where the sun rises, Judah. To the south Reuben, to the west Ephraim, and to the north Dan.', 'पूर्वमा, जहाँ घाम उदाउँछ, यहूदा। दक्षिणमा रूबेन, पश्चिममा एफ्राइम, र उत्तरमा दान।'],
    ['As they camped, so they marched: Judah first, and Dan last of all, with the tent in the heart of the line.', 'जसरी छाउनी लगाए, त्यसरी नै तिनीहरू हिँडे: पहिले यहूदा, अन्त्यमा दान, र लामको बीचमा पाल।']]);
  scene('3:1-51', 'tabernacle', { light: 'day>gold', props: 'gold@160,y=716,s=.5,col=#C9CED6,in=3.95', cast: 'moses@-60 eleazar@20 aaronp@-130 levite@90 levite@140 levite@190 baby@250,in=1.95' }, [
    ['Aaron had had four sons. Nadab and Abihu were dead, and Eleazar and Ithamar served as priests beside their father.', 'हारूनका चार छोरा थिए। नादाब र अबीहू मरिसकेका थिए, र एलाजार र ईतामारले आफ्ना बुबासँगै पुजारीको सेवा गर्थे।'],
    ['lord', 'On the night I struck Egypt, every firstborn of Israel became mine. Now I take the Levites in their place.', 'मैले मिश्रलाई प्रहार गरेको रात इस्राएलका हरेक जेठा मेरा भए। अब म तिनीहरूको सट्टामा लेवीहरूलाई लिन्छु।'],
    ['So the Levites were counted from babies a month old: twenty-two thousand.', 'यसैले एक महिनाका शिशुदेखि लेवीहरूको गन्ती भयो: बाइस हजार।'],
    ['The firstborn of all Israel came to two hundred and seventy-three more than that.', 'सारा इस्राएलका जेठा त्यसभन्दा दुई सय त्रिहत्तर जना बढी भए।'],
    ['For each of those, five silver coins were paid, and given to Aaron and his sons.', 'ती हरेकका निम्ति चाँदीका पाँच सिक्का तिरियो, र हारून र तिनका छोराहरूलाई दिइयो।']]);
  scene('4:1-49', 'tabernacle', { light: 'dawn>day', props: 'covenant@20,s=.8,in=.95 cart@-280,in=2.95', cast: 'aaronp@-120 levite@-40,in=1.95,y=690 levite@90,in=1.95,y=690 levite@170,in=2.95 levite@220,in=2.95' }, [
    ['When the camp was to move, Aaron and his sons went in first, took down the veil, and covered the ark with it.', 'छाउनी सर्नुपर्दा, हारून र तिनका छोराहरू पहिले भित्र गए, पर्दा निकाले, र त्यसले सन्दुक ढाके।'],
    ['The table, the lampstand and the golden altar were wrapped in blue and in scarlet, with leather on top.', 'टेबल, सामदान र सुनको वेदी नीलो र रातो कपडामा बेरिए, र माथि छालाले ढाकिए।'],
    ['Only then did the family of Kohath come to carry them, on their shoulders. They were never to touch the holy things, or look in at them uncovered, or they would die.', 'त्यसपछि मात्र कहातको परिवार तिनलाई काँधमा बोक्न आयो। तिनीहरूले पवित्र कुरा कहिल्यै छुनु हुँदैनथ्यो, वा नढाकिएका हेर्नु हुँदैनथ्यो, नत्र तिनीहरू मर्नेथिए।'],
    ['Gershon carried the curtains. Merari carried the boards, the pillars and the pegs.', 'गेर्शोनले पर्दाहरू बोके। मरारीले फल्याक, खम्बा र किला बोके।'],
    ['Those fit for the work, from thirty years old to fifty, were eight thousand, five hundred and eighty.', 'तीसदेखि पचास वर्षसम्मका, काम गर्न सक्नेहरू आठ हजार पाँच सय असी जना थिए।']]);
});

part('The blessing', 'आशिषको वचन', () => {
  scene('5:1-10', 'israelcamp', { light: 'day>dusk', props: 'gold@90,y=716,s=.4,col=#C9CED6,in=1.95', cast: 'moses@-60 leper@220,mv=0>2:320,out=1.95 man2@60,in=1.95 man5@130,in=1.95' }, [
    ['lord', 'Anyone with a skin disease, or who has touched the dead, must stay outside the camp for a time, for I live in the middle of it.', 'छालाको रोग भएको, वा मरेकालाई छोएको मानिस केही समय छाउनीबाहिर बस्नुपर्छ, किनभने म यसको बीचमा बस्छु।'],
    ['Whoever had wronged another had to say so, pay it back in full, and add a fifth.', 'अरूलाई हानि गर्नेले त्यो स्वीकार गर्नुपर्थ्यो, पूरै तिर्नुपर्थ्यो, र पाँच भागको एक भाग थप्नुपर्थ्यो।'],
    ['If the man he had wronged was dead and had no family, it was given to the LORD.', 'हानि भोगेको मानिस मरिसकेको र उसको परिवार नभए, त्यो परमप्रभुलाई दिइन्थ्यो।']]);
  scene('5:11-31', 'israelcamp', { light: 'dusk>dusk', props: 'cup@20,y=640', cast: 'priest@60 woman2@-30,sad man5@-120,mad' }, [
    ['There was a law for a husband who suspected his wife and had no proof. He brought her to the priest, and she drank water mixed with dust from the floor of the tent, and swore.', 'पत्नीमाथि शङ्का गर्ने तर प्रमाण नभएको पतिको निम्ति एउटा नियम थियो। उसले पत्नीलाई पुजारीकहाँ ल्याउँथ्यो, र उनले पालको भुइँको धूलो मिसाएको पानी पिएर शपथ खान्थिन्।'],
    ['If she was innocent, no harm came to her. It is a hard law to read today.', 'उनी निर्दोष भए उनलाई केही हानि हुँदैनथ्यो। आजको दिनमा यो पढ्न कठिन नियम हो।'],
    ['And if she was not, her body would swell, and everyone would know.', 'दोषी भए चाहिँ उसको शरीर सुन्निन्थ्यो, र सबैले थाहा पाउँथे।']]);
  scene('6:1-27', 'tabernacle', { light: 'gold>heaven', props: 'light@0,in=3,s=1.4', cast: 'aaronp@0,up man1@130,nod,hc=#3A2620 woman4@190,nod boy@-130,nod old@-190,nod' }, [
    ['A man or a woman could make a special vow, as a Nazirite: no wine, no razor on the head, no touching the dead.', 'पुरुष वा स्त्रीले नाजिरीको विशेष भाकल गर्न सक्थ्यो: दाखमद्य नपिउने, कपाल नकाट्ने, लाश नछुने।'],
    ['When the days of the vow were over, the long hair was cut off and burned on the altar. Then there could be wine again.', 'भाकलका दिन सकिएपछि, लामो कपाल काटेर वेदीमा जलाइन्थ्यो। त्यसपछि फेरि दाखमद्य पिउन सकिन्थ्यो।'],
    ['And the LORD gave Aaron the words to bless the people with.', 'अनि मानिसहरूलाई आशिष दिने वचन परमप्रभुले हारूनलाई दिनुभयो।'],
    ['aaronp', 'The LORD bless you, and keep you. The LORD make his face shine on you, and be gracious to you. The LORD lift up his face toward you, and give you peace.', 'परमप्रभुले तिमीहरूलाई आशिष् दिऊन् र रक्षा गरून्। परमप्रभुले आफ्नो मुहार तिमीहरूमाथि चम्काऊन्, र तिमीहरूमाथि कृपालु होऊन्। परमप्रभुले तिमीहरूमाथि कृपादृष्टि गरून्, र तिमीहरूलाई शान्ति दिऊन्।'],
    ['lord', 'So they will put my name on them, and I will bless them.', 'यसरी तिनीहरूले उनीहरूमाथि मेरो नाउँ राख्नेछन्, र म उनीहरूलाई आशिष दिनेछु।']]);
  scene('7:1-89', 'tabernacle', { light: 'day>gold', props: 'cart@-330,n=1 ox@-180,n=2,s=.9 gold@120,s=.8', cast: 'man1@40 man2@190,out=3.9 moses@-60 levite@150,in=2.95' }, [
    ['On the day the tent was finished, the twelve leaders came with six covered carts and twelve oxen, to help carry it.', 'पाल तयार भएको दिन, बाह्र जना अगुवा पाल बोक्न सघाउन छ वटा ढाकिएका गाडा र बाह्र वटा गोरु लिएर आए।'],
    ['But Kohath had none of them, because the holy things were to be carried on the shoulder.', 'तर कहातले एउटा पनि पाएन, किनभने पवित्र कुरा काँधमा बोक्नुपर्थ्यो।'],
    ['For twelve days the leaders brought gifts, one tribe each day: silver plates, golden bowls full of incense, and animals for the altar. Each gift was the same, and each one is written down.', 'बाह्र दिनसम्म नाइकेहरूले भेटी ल्याए, हरेक दिन एउटा कुल: चाँदीका थाल, धूपले भरिएका सुनका कचौरा, र वेदीको निम्ति पशु। हरेक भेटी उस्तै थियो, र हरेक लेखिएको छ।'],
    ['When Moses went into the tent he heard the Voice, speaking to him from above the ark, from between the two cherubim.', 'मोशा पालभित्र पस्दा उनले सन्दुकमाथि, दुई करूबका बीचबाट, आफूसँग बोलिरहेको आवाज सुने।']]);
  scene('8:1-26', 'tabernacle', { light: 'night>dawn', props: 'menorah@200,s=1 jar@-180,s=.6,y=716,in=.95', cast: 'aaronp@120,out=1.95 aaronp@-60,id=a2,up,in=1.95 levite@20,in=.95 levite@70,in=.95 levite@120,in=1.95 folk@-250,in=1.95' }, [
    ['Aaron lit the seven lamps, so that they threw their light forward.', 'हारूनले सात बत्ती बाले, ताकि तिनको उज्यालो अगाडि परोस्।'],
    ['The Levites were sprinkled with water, shaved, and washed their clothes.', 'लेवीहरूमाथि पानी छर्कियो, तिनीहरूको कपाल खौरियो, र तिनीहरूले आफ्ना लुगा धोए।'],
    ['Then the people laid their hands on them, and Aaron presented them to the LORD, as a gift from all Israel.', 'त्यसपछि मानिसहरूले तिनीहरूमाथि हात राखे, र हारूनले तिनीहरूलाई सारा इस्राएलको भेटीको रूपमा परमप्रभुलाई चढाए।'],
    ['They worked from the age of twenty-five, and at fifty the heavy work was taken from them.', 'तिनीहरू पच्चीस वर्षदेखि काम गर्थे, र पचासमा गह्रौँ काम तिनीहरूबाट हटाइन्थ्यो।']]);
  scene('9:1-23', 'israelcamp', { light: 'night>day', props: 'cloudpillar@300,in=2.95,s=.9 tent@-300,s=.9 tent@420,s=.9', cast: 'moses@-60 man1@60 man3@120,sad woman2@-150 boy@-190' }, [
    ['They kept the Passover in the desert. Those who could not keep it then were given a second day, a month later.', 'तिनीहरूले उजाड-स्थानमा निस्तार-चाड मनाए। त्यस बेला मनाउन नसक्नेहरूलाई एक महिनापछि दोस्रो दिन दिइयो।'],
    ['Some men had touched a dead body and were sad to miss it. Moses said, "Wait. I will hear what the LORD says."', 'केही मानिसले लाश छोएका थिए, र चाड गुमाउनुपर्दा दुःखी थिए। मोशाले भने, "पर्ख। परमप्रभुले के भन्नुहुन्छ, म सुन्छु।"'],
    ['By day the cloud covered the tent, and by night it shone like fire.', 'दिनमा बादलले पाल ढाक्थ्यो, र रातमा त्यो आगोझैँ चम्कन्थ्यो।'],
    ['Whether the cloud stayed two days, or a month, or a year, they stayed. When it lifted, they moved on.', 'बादल दुई दिन, एक महिना वा एक वर्ष रहे पनि तिनीहरू रहन्थे। त्यो उठ्दा तिनीहरू हिँड्थे।']]);
  scene('10:1-36', 'israelcamp', { light: 'dawn>day', props: 'trumpet@-120,y=560,s=1.2,out=3.95 cloudpillar@320,s=.9,in=3.95 covenant@30,in=3.95,s=.8,mv=5>6.5:260', cast: 'moses@-60 priest@-160,out=3.95 hobab@90,in=1.95,out=3.95 levite@-40,in=3.95,y=690,mv=5>6.5:190 levite@100,in=3.95,y=690,mv=5>6.5:330' }, [
    ['Two trumpets of beaten silver were made, one sound to gather the people, another to set them moving.', 'पिटेर बनाइएका चाँदीका दुई तुरही बने, एउटा आवाज मानिसहरूलाई भेला गर्न, अर्को हिँड्न।'],
    ['After almost a year at Sinai the cloud lifted, and tribe after tribe they set out, with Judah in front.', 'सीनैमा झन्डै एक वर्षपछि बादल उठ्यो, र यहूदालाई अगि राखेर एकपछि अर्को कुल हिँड्यो।'],
    ['moses', 'Come with us, Hobab. You know where to camp in the desert. Be our eyes.', 'हामीसँग आऊ, होबाब। मरुभूमिमा कहाँ छाउनी लगाउने, तिमीलाई थाहा छ। हाम्रा आँखा बन।'],
    ['hobab', 'I will not go. I will go back to my own land and my own people.', 'म जाँदिनँ। म आफ्नै देश र आफ्नै मानिसहरूकहाँ फर्कन्छु।'],
    ['Moses asked him once more. And the ark went ahead of them, three days\' journey, to find them a place to rest.', 'मोशाले उनलाई फेरि एक पल्ट अनुरोध गरे। अनि तिनीहरूका निम्ति विश्राम गर्ने ठाउँ खोज्न सन्दुक तीन दिनको बाटो तिनीहरूभन्दा अगि गयो।'],
    ['moses', 'Rise up, LORD, and let your enemies be scattered!', 'उठ्नुहोस्, हे परमप्रभु, र तपाईंका शत्रुहरू तितरबितर होऊन्!'],
    ['And when it came to rest he would say, "Come back, LORD, to the countless thousands of Israel."', 'अनि त्यो रोकिँदा उनी भन्थे, "फर्कनुहोस्, हे परमप्रभु, इस्राएलका अनगिन्ती हजारौँकहाँ।"'], .6]);
});

part('Meat from the wind', 'हावाले ल्याएको मासु', () => {
  scene('11:1-35', 'israelcamp', { light: 'day>dusk', props: 'fire@-380,s=.9,out=1 quail@0,n=26,in=8.9,y=704', cast: 'moses@-40,sad folk@90,mad,out=6 folkw@150,sad old@-120,in=5.9,up old@-170,in=5.9,up joshua@230,in=5.9' }, [
    ['The people complained, and fire burned at the edge of the camp until Moses prayed. Then they wept for food.', 'मानिसहरूले गनगन गरे, र मोशाले प्रार्थना नगरुन्जेल छाउनीको छेउमा आगो बल्यो। त्यसपछि तिनीहरू खानाको निम्ति रोए।'],
    ['folk', 'We remember the fish we ate in Egypt, the cucumbers, the melons, the onions and the garlic. Now there is nothing but this manna!', 'मिश्रमा खाएका माछा, काँक्रा, खरबुजा, प्याज र लसुन हामी सम्झन्छौँ। अब यो मन्नबाहेक केही छैन!'],
    ['moses', 'Lord, did I give birth to these people? I cannot carry them all alone.', 'हे प्रभु, के मैले यी मानिसहरूलाई जन्माएको हुँ र? म एक्लै तिनीहरू सबैलाई बोक्न सक्दिनँ।'],
    ['lord', 'Gather seventy of the elders. They will carry the people with you. And I will give you meat, not for a day but for a month, until you are sick of it.', 'धर्मगुरुहरूमध्ये सत्तरी जनालाई भेला गर्। तिनीहरूले तँसँगै मानिसहरूको भार बोक्नेछन्। अनि म तिमीहरूलाई मासु दिनेछु, एक दिन होइन तर एक महिनासम्म, तिमीहरू वाक्क नहुन्जेल।'],
    ['moses', 'Six hundred thousand men on foot, and you promise meat for a month?', 'छ लाख पैदल पुरुष छन्, र तपाईं एक महिनालाई मासु दिने प्रतिज्ञा गर्नुहुन्छ?'],
    ['lord', 'Is my arm too short? Now you will see.', 'के मेरो हात छोटो छ र? अब तैँले देख्नेछस्।'],
    ['So God put some of the Spirit that was on Moses on the seventy, and they prophesied.', 'यसैले परमेश्वरले मोशामा भएको आत्माबाट केही लिएर ती सत्तरी जनामा राख्नुभयो, र तिनीहरूले अगमवाणी बोले।'],
    ['Two of them, Eldad and Medad, had stayed in the camp, and prophesied there. "Stop them!" said young Joshua.', 'तिनीहरूमध्ये दुई जना, एल्दाद र मेदाद, छाउनीमै बसेका थिए, र त्यहीँ अगमवाणी बोले। जवान यहोशूले भने, "तिनीहरूलाई रोक्नुहोस्!"'],
    ['moses', 'Are you jealous for me? I wish that all the LORD\'s people were prophets!', 'के तँ मेरो निम्ति डाह गर्छस्? परमप्रभुका सबै मानिस अगमवक्ता भए कति असल हुन्थ्यो!'],
    ['A wind brought quails from the sea, heaps of them. The people ate greedily, and a plague broke out, and many died.', 'बतासले समुद्रबाट बट्टाईका थुप्रा ल्यायो। मानिसहरूले लोभिएर खाए, र एउटा विपत्ति आयो, र धेरै मरे।'],
    ['They called the place the Graves of Craving.', 'तिनीहरूले त्यस ठाउँको नाउँ लालसाको चिहान राखे।']]);
  scene('12:1-16', 'tabernacle', { light: 'dusk>dusk', props: 'cloudpillar@40,s=.9,in=0.9,out=4.8', cast: 'miriam@90 aaron@150 moses@-60,sad' }, [
    ['miriam', 'Has the LORD spoken only through Moses? Has he not spoken through us too?', 'के परमप्रभु मोशाद्वारा मात्र बोल्नुभएको छ र? के उहाँ हामीद्वारा पनि बोल्नुभएको छैन र?'],
    ['They were speaking against him because of the Cushite woman he had married. And Moses was the humblest man on the earth.', 'मोशाले विवाह गरेकी कूशी स्त्रीको कारण तिनीहरू उनको विरुद्धमा बोल्दै थिए। अनि मोशा पृथ्वीमा सबैभन्दा नम्र मानिस थिए।'],
    ['The LORD heard it, and called all three of them out to the tent. The cloud came down and stood at the door.', 'परमप्रभुले यो सुन्नुभयो, र ती तीनै जनालाई पालमा बोलाउनुभयो। बादल ओर्ल्यो, र ढोकामा उभियो।'],
    ['lord', 'To a prophet I speak in visions and dreams.', 'अगमवक्तासँग म दर्शन र सपनामा बोल्छु।'],
    ['lord', 'With Moses I speak face to face. Why were you not afraid to speak against him?', 'म मोशासँग आमने-सामने बोल्छु। उसको विरुद्धमा बोल्न तिमीहरू किन डराएनौ?'],
    ['aaron', 'My lord, do not hold this foolish sin against us. Do not leave her like this.', 'मेरा प्रभु, हाम्रो यो मूर्ख पापको दोष हामीमाथि नलगाउनुहोस्। उनलाई यस्तै नछोड्नुहोस्।'],
    ['Miriam\'s skin turned white with disease. Moses cried out, "God, please heal her!" She was shut out of the camp for seven days, and the people waited for her.', 'मिरियमको छाला रोगले सेतो भयो। मोशाले पुकारे, "हे परमेश्वर, कृपया उनलाई निको पार्नुहोस्!" उनी सात दिन छाउनीबाहिर राखिइन्, र मानिसहरूले उनलाई पर्खे।']]);
});

part('The spies', 'जासुसहरू', () => {
  scene('13:1-25', 'vineyard', { light: 'dawn>gold', cast: 'joshua@-60,mv=0>4:40 caleb@-130,mv=0>4:-30 spy@-200,mv=0>4:130 spy@-260,id=s2,mv=0>4:200', front: (k, t) => { if(k > 1){ c.globalAlpha = seg(k, 3, 3.3); ln('#8A5A3A', 7, [110, 592], [226, 592]); for(let i=0;i<22;i++) ov(168 + (i % 5 - 2)*10 + (i % 2)*4, 604 + Math.floor(i/5)*14, 8, 9, i % 3 ? '#7A3A9A' : '#9A5ABA'); c.globalAlpha = 1; } } }, [
    ['Moses sent twelve men to spy out the land of Canaan, one from each tribe. "See if the land is good, and if the people are strong."', 'मोशाले कनान देशको जासुसी गर्न बाह्र जना पठाए, हरेक कुलबाट एक जना। "देश असल छ कि छैन, र मानिसहरू बलिया छन् कि छैनन्, हेर।"'],
    ['To Hoshea, the son of Nun, Moses gave a new name: Joshua.', 'नूनका छोरा होशियालाई मोशाले नयाँ नाउँ दिए: यहोशू।'],
    ['moses', 'See if the land is good or bad, if the towns are open or walled. Be brave, and bring us some of the fruit.', 'त्यो देश असल छ कि खराब, सहरहरू खुला छन् कि पर्खाल लगाइएका, हेर। साहसी होओ, र हामीलाई त्यहाँको केही फल ल्याऊ।'],
    ['They walked through it for forty days. In the valley of Eshcol they cut one bunch of grapes so big that two men carried it on a pole.', 'तिनीहरू चालीस दिन त्यहाँ हिँडे। एश्कोलको बेँसीमा तिनीहरूले यति ठूलो एक झुप्पा दाख काटे कि दुई जनाले घोचामा बोके।'],
    ['They took pomegranates and figs too, and came back to Kadesh.', 'तिनीहरूले अनार र अञ्जीर पनि लिए, र कादेशमा फर्के।']]);
  scene('13:26-33,14:1-10', 'israelcamp', { light: 'gold>dusk', props: 'basket@40,y=712 stones@-300,in=4.6,s=.5 glory@0,h=360,in=5.3', cast: 'moses@-120 spy@60 spy@120,id=s2 caleb@-40 joshua@-200,in=3.9 folk@220,mad,in=2 folkw@280,sad,in=2' }, [
    ['spy', 'It does flow with milk and honey. But the cities have high walls, and we saw giants there. We were like grasshoppers beside them.', 'त्यहाँ साँच्चै दूध र मह बग्छ। तर सहरहरूका अग्ला पर्खाल छन्, र हामीले त्यहाँ दैत्यहरू देख्यौँ। तिनीहरूको सामु हामी फट्याङ्ग्राजस्ता थियौँ।'],
    ['caleb', 'Let us go up at once and take it. We can do it!', 'तुरुन्तै उक्लेर त्यो लिऔँ। हामी सक्छौँ!'],
    ['folk', 'If only we had died in Egypt! Let us choose a captain, and go back.', 'हामी मिश्रमै मरेका भए हुन्थ्यो! एक जना नाइके छानेर फर्कौँ।'],
    ['All that night the people wept aloud.', 'त्यो रातभरि मानिसहरू ठूलो सोरमा रोए।'],
    ['joshua', 'The land is very, very good. The LORD is with us. Do not be afraid of them!', 'त्यो देश ज्यादै असल छ। परमप्रभु हामीसँग हुनुहुन्छ। तिनीहरूसँग नडराओ!'],
    ['The people were ready to stone them. Then the glory of the LORD appeared over the tent.', 'मानिसहरू तिनीहरूलाई ढुङ्गाले हान्न तयार भए। तब परमप्रभुको महिमा पालमाथि देखा पर्यो।'],
    ['Joshua and Caleb tore their clothes. Moses and Aaron fell on their faces before everyone.', 'यहोशू र कालेबले आफ्ना लुगा च्याते। मोशा र हारून सबैको सामु घोप्टो परे।']]);
  scene('14:11-45', 'israelcamp', { light: 'dusk>dark', props: 'light@160,s=1.2,out=5.9 crowd@-330,kind=folk,n=14', cast: 'moses@-20,pray caleb@160,in=3.9,out=5.9 joshua@220,in=3.9,out=5.9 folk@120,sad,in=5.9' }, [
    ['lord', 'How long will these people not trust me? I will strike them down, and make you into a nation greater than they are.', 'यी मानिसहरूले कहिलेसम्म मलाई भरोसा गर्दैनन्? म तिनीहरूलाई प्रहार गर्नेछु, र तँलाई तिनीहरूभन्दा ठूलो जाति बनाउनेछु।'],
    ['moses', 'If you kill them all, the nations will say you were not able to bring them in. Forgive them, as great as your love is.', 'तपाईंले ती सबैलाई मार्नुभयो भने जातिहरूले तपाईंले तिनीहरूलाई लैजान सक्नुभएन भन्नेछन्। तपाईंको महान् प्रेमअनुसार तिनीहरूलाई क्षमा गर्नुहोस्।'],
    ['moses', 'You yourself said it: the LORD is slow to anger, and full of love, and forgives.', 'तपाईं आफैले भन्नुभएको थियो: परमप्रभु रिसाउनमा ढिलो, र प्रेमले भरिपूर्ण हुनुहुन्छ, र क्षमा गर्नुहुन्छ।'],
    ['lord', 'I have forgiven them, as you asked. But not one of these will see the land.', 'तैँले मागेझैँ मैले तिनीहरूलाई क्षमा गरेँ। तर यीमध्ये एक जनाले पनि त्यो देश देख्नेछैन।'],
    ['lord', 'You will wander forty years in the desert, one year for each day. Only Caleb and Joshua will go in, and your children, whom you said would be taken.', 'तिमीहरू चालीस वर्ष उजाड-स्थानमा भौँतारिनेछौ, हरेक दिनको सट्टा एक वर्ष। कालेब र यहोशू, र लुटिनेछन् भनी तिमीहरूले भनेका तिमीहरूका सन्तान मात्र पस्नेछन्।'],
    ['The ten who had spread the bad report died of a plague.', 'नराम्रो खबर फैलाउने ती दश जना रूढीले मरे।'],
    ['They mourned, and in the morning they tried to go up after all, without the ark and without Moses. They were beaten back.', 'तिनीहरूले शोक गरे, र बिहान सन्दुक र मोशाविना नै उक्लन खोजे। तिनीहरू हराएर फर्काइए।'], .6]);
});

part('The staff that bloomed', 'फुलेको लट्ठी', () => {
  scene('15:1-41', 'israelcamp', { light: 'day>dusk', props: 'sheaf@-230,n=2,out=2', cast: 'moses@-40 man1@70 man2@140,in=2,sad folk@200' }, [
    ['lord', 'When you come into the land, bring me the first of your dough. There is one law for you and for the stranger.', 'तिमीहरू त्यो देशमा पुगेपछि आफ्नो पिठोको पहिलो भाग मलाई ल्याउनू। तिमीहरू र परदेशीको निम्ति एउटै नियम छ।'],
    ['For what was done by mistake there was an offering, for the whole people or for one. But to defy God with open eyes was another thing.', 'भूलले गरिएको कामका निम्ति बलि थियो, सबै मानिसका निम्ति वा एक जनाका निम्ति। तर जानी-जानी परमेश्वरको विरोध गर्नु अर्कै कुरा थियो।'],
    ['A man was found gathering wood on the Sabbath, in open defiance of the law, and he was put to death with stones.', 'एक जना मानिस शबाथमा दाउरा बटुल्दै गरेको भेटियो, खुलमखुला नियमको विरुद्धमा, र उसलाई ढुङ्गाले हानेर मारियो।'],
    ['They were told to wear tassels on their clothes, with a blue cord, to remember the commands of God.', 'परमेश्वरका आज्ञा सम्झन तिनीहरूलाई लुगामा नीलो डोरीसहित फुर्का लगाउनू भनियो।'],
    ['lord', 'I am the LORD your God, who brought you out of Egypt, to be your God.', 'तिमीहरूका परमेश्वर हुन तिमीहरूलाई मिश्रबाट निकालेर ल्याउने परमप्रभु तिमीहरूका परमेश्वर म नै हुँ।']]);
  scene('16:1-35', 'israelcamp', { light: 'dusk>dark', props: 'tent@240,s=1,out=6.5 pit@200,y=700,s=2,in=6.1 fire@-330,s=.8,in=6.7', cast: 'korah@90,mad,out=6.5 man5@160,mad,out=6.5 man2@220,mad,out=6.5 moses@-80 aaron@-150' }, [
    ['korah', 'You take too much on yourselves! All the people are holy. Why do you set yourselves above them?', 'तपाईंहरूले ज्यादै गर्नुभयो! सबै मानिस पवित्र छन्। तपाईंहरू किन आफूलाई तिनीहरूभन्दा माथि ठान्नुहुन्छ?'],
    ['Korah, Dathan and Abiram stood against Moses, and two hundred and fifty leaders with them.', 'कोरह, दातान र अबीराम मोशाको विरुद्धमा उभिए, र तिनीहरूसँग दुई सय पचास नाइके।'],
    ['moses', 'Is it a small thing to you that God has brought you near to serve at his tent? Must you be priests as well?', 'परमेश्वरले आफ्नो पालमा सेवा गर्न तिमीहरूलाई नजिक ल्याउनुभएको के तिमीहरूलाई सानो कुरा लाग्छ? के तिमीहरू पुजारी पनि हुनैपर्छ?'],
    ['Dathan and Abiram would not even come. "You brought us out of a land of milk and honey to die here," they said.', 'दातान र अबीराम त आउनै मानेनन्। "तिमीले हामीलाई दूध र मह बग्ने देशबाट यहाँ मर्न ल्यायौ," तिनीहरूले भने।'],
    ['Each man brought a pan of incense to the tent, to see whom the LORD would choose.', 'परमप्रभुले कसलाई छान्नुहुन्छ भनी हेर्न, हरेक मानिसले पालमा धूपको भाँडो ल्यायो।'],
    ['moses', 'If these men die as all men die, the LORD has not sent me.', 'यी मानिसहरू सबै मानिस मरेझैँ मरे भने, परमप्रभुले मलाई पठाउनुभएको होइन।'],
    ['Moses told the people to move away from their tents. And the ground split open under them, and swallowed them and all they had, and closed again.', 'मोशाले मानिसहरूलाई तिनीहरूका पालबाट अलग हुन भने। अनि तिनीहरूमुनिको भूमि चर्कियो, र तिनीहरू र तिनीहरूको सबै थोक निल्यो, र फेरि बन्द भयो।'],
    ['Fire came out from the LORD, and the two hundred and fifty who were offering incense died.', 'परमप्रभुबाट आगो निस्क्यो, र धूप चढाइरहेका ती दुई सय पचास जना मरे।']]);
  scene('16:36-50,17:1-13', 'tabernacle', { light: 'dark>dawn', props: 'smoke@0,s=.5,out=3', cast: 'aaronp@0,mv=1>3:60 folk@180,sad,out=3 folkw@240,sad,out=3 moses@-120,in=3.1', front: (k, t) => { if(k < 1.2) return; c.globalAlpha = seg(k, 3.2, 3.5); for(let i=0;i<7;i++){ const x = 110 + i*24; ln('#8A5A34', 6, [x, 706], [x + 4, 560]); if(i === 3){ for(let j=0;j<12;j++){ const q = j/12; ov(x + 4*q + (j % 2 ? 11 : -11), 700 - q*136, 8, 6, j % 3 ? '#7AB04A' : '#FFF2F6'); } glow(x, 620, 70, 'rgba(255,240,190,1)', .8); } } c.globalAlpha = 1; } }, [
    ['The bronze pans of the dead were beaten flat, and laid over the altar, as a warning.', 'मरेकाहरूका काँसाका भाँडा पिटेर पाता बनाइए, र चेतावनीको रूपमा वेदीमा राखिए।'],
    ['The next day the people blamed Moses, and a plague began. Aaron ran out among them with burning incense. He stood between the dead and the living, and the plague stopped.', 'भोलिपल्ट मानिसहरूले मोशालाई दोष दिए, र एउटा विपत्ति सुरु भयो। हारून बलिरहेको धूप लिएर तिनीहरूका बीचमा दौडे। उनी मरेका र जीवितका बीचमा उभिए, र विपत्ति रोकियो।'],
    ['Fourteen thousand and seven hundred had died.', 'चौध हजार सात सय जना मरिसकेका थिए।'],
    ['Then twelve staffs were laid before the ark, one for each tribe. In the morning Aaron\'s staff had budded, and bloomed, and borne ripe almonds.', 'त्यसपछि सन्दुकको सामु बाह्र लट्ठी राखिए, हरेक कुलको एउटा। बिहान हारूनको लट्ठीमा कोपिला लागेको, फूल फुलेको, र पाकेका हाडे-बदाम फलेको थियो।'],
    ['It was kept as a sign, to end their grumbling.', 'तिनीहरूको गनगन अन्त्य गर्न त्यो चिन्हको रूपमा राखियो।'],
    ['folk', 'We are lost! Whoever comes near the tent will die!', 'हामी नाश भयौँ! पालको नजिक आउने हरेक मर्नेछ!']]);
  scene('18:1-32', 'tabernacle', { light: 'day>gold', props: 'altar@-220,s=1,fire=1', cast: 'aaronp@-40 levite@60 levite@120 eleazar@170' }, [
    ['lord', 'You and your sons will answer for the holy place. The Levites will help you. I give you the priesthood as a gift.', 'पवित्र ठाउँको जिम्मेवारी तेरो र तेरा छोराहरूको हुनेछ। लेवीहरूले तँलाई सघाउनेछन्। पुजारीको काम म तिमीहरूलाई वरदानको रूपमा दिन्छु।'],
    ['The best of the oil, the wine and the grain, and the first of every fruit, was theirs to eat.', 'तेल, दाखमद्य र अन्नको सबैभन्दा असल भाग, र हरेक फलको पहिलो भाग तिनीहरूले खान पाउँथे।'],
    ['The priests and the Levites were given no land. "I am your share," said the LORD. They lived from the tenth that the people gave, and gave a tenth of it in turn.', 'पुजारी र लेवीहरूलाई जमिन दिइएन। "तिमीहरूको भाग म हुँ," परमप्रभुले भन्नुभयो। तिनीहरू मानिसहरूले दिएको दशांशबाट बाँच्थे, र त्यसको पनि दशांश दिन्थे।']]);
  scene('19:1-22', 'israelcamp', { light: 'day>dusk', props: 'cow@170,col=#B8483E,out=1.95 fire@170,s=.9,in=1.95,out=2.95 jar@120,y=714,s=.8,in=2.95', cast: 'eleazar@20 man1@240,in=2.95 levite@-60' }, [
    ['A red cow was chosen, without a mark on it, that had never carried a yoke.', 'कुनै दाग नभएको, कहिल्यै जुवा नबोकेको एउटी रातो गाई छानियो।'],
    ['It was led outside the camp, and killed in front of Eleazar the priest.', 'त्यसलाई छाउनीबाहिर लगियो, र पुजारी एलाजारको सामु मारियो।'],
    ['All of it was burned, with cedar wood, hyssop and scarlet thread, and the ashes were kept.', 'देवदारुको काठ, हिसप र रातो धागोसँगै त्यो पूरै जलाइयो, र खरानी राखियो।'],
    ['The ashes were mixed with fresh water. On the third day and the seventh it was sprinkled on anyone who had touched the dead, and he was clean again.', 'खरानी ताजा पानीमा मिसाइन्थ्यो। तेस्रो र सातौँ दिनमा मरेकालाई छोएको मानिसमाथि त्यो छर्किन्थ्यो, र ऊ फेरि शुद्ध हुन्थ्यो।']]);
});

part('Water from the rock', 'चट्टानबाट पानी', () => {
  scene('20:1-13', 'rocks', { light: 'noon>noon', props: 'rock@110,s=1.4,out=4 rock@110,s=1.4,water=1,in=4', cast: 'moses@-30,mad aaron@-100 folk@-190,mad folkw@-250,sad' }, [
    ['At Kadesh Miriam died and was buried. Again there was no water, and the people quarrelled with Moses.', 'कादेशमा मिरियम मरिन् र गाडिइन्। फेरि पानी थिएन, र मानिसहरूले मोशासँग झगडा गरे।'],
    ['folkw', 'Why did you bring us to this evil place? No grain, no figs, no vines, and not even water to drink!', 'तपाईंले हामीलाई यो खराब ठाउँमा किन ल्याउनुभयो? न अन्न, न अञ्जीर, न दाख, न पिउने पानी नै छ!'],
    ['lord', 'Speak to the rock, and it will give its water.', 'चट्टानलाई भन्, र त्यसले आफ्नो पानी दिनेछ।'],
    ['moses', 'Listen, you rebels! Must we bring water out of this rock for you?', 'हे बागीहरू हो, सुन! के हामीले तिमीहरूको निम्ति यस चट्टानबाट पानी निकाल्नुपर्छ?'],
    ['He struck the rock twice with his staff. Water poured out. But God had told him only to speak.', 'उनले लट्ठीले चट्टानमा दुई पटक हिर्काए। पानी बग्यो। तर परमेश्वरले उनलाई बोल्न मात्र भन्नुभएको थियो।'],
    ['lord', 'Because you did not trust me, you two will not bring these people into the land.', 'तिमीहरूले ममाथि विश्वास नगरेकोले तिमीहरू दुई जनाले यी मानिसहरूलाई त्यो देशमा लैजानेछैनौ।'],
    ['What exactly Moses did wrong has been asked ever since. Some say it was the blow, and some say it was the word "we".', 'मोशाले ठीक के गल्ती गरे, त्यसबेलादेखि सोधिँदै आएको छ। कोही भन्छन्, प्रहार गर्नु; कोही भन्छन्, "हामी" भन्ने शब्द।']]);
  scene('20:14-29', 'mountain', { light: 'dusk>dusk', cast: 'moses@-40 aaronp@40,out=1.4 eleazar@110 messenger@-130,out=0.95' }, [
    ['Moses sent word to the king of Edom, the children of Esau.', 'मोशाले एसावका सन्तान एदोमका राजालाई खबर पठाए।'],
    ['moses', 'We are your brothers. Let us go through. We will keep to the king\'s road, and take nothing from your fields or wells.', 'हामी तपाईंका दाजुभाइ हौँ। हामीलाई जान दिनुहोस्। हामी राजाको बाटोमै हिँड्नेछौँ, र तपाईंका खेत वा इनारबाट केही लिनेछैनौँ।'],
    ['But Edom came out with swords, and they turned away.', 'तर एदोम तरवार लिएर निस्क्यो, र तिनीहरू अर्कैतिर फर्के।'],
    ['On Mount Hor, before the eyes of all, Moses took Aaron\'s robes from him and put them on his son Eleazar.', 'होर पर्वतमा, सबैका आँखाको सामु, मोशाले हारूनका पोशाक फुकालेर तिनका छोरा एलाजारलाई लगाइदिए।'],
    ['There Aaron died, on top of the mountain. Moses and Eleazar came down without him, and all Israel wept for thirty days.', 'त्यहीँ पर्वतको टाकुरामा हारूनको मृत्यु भयो। मोशा र एलाजार उनीविना ओर्ले, र सारा इस्राएल तीस दिनसम्म रोयो।']]);
  scene('21:1-9', 'rocks', { light: 'noon>gold', props: 'snake@-180,y=712,in=1.95,s=.9 snake@200,y=720,in=2.05,s=.8 brazen@60,in=3.95,s=1', cast: 'moses@-40 folk@150,sad folkw@-120,sad' }, [
    ['The king of Arad attacked them, and took some captive. They fought him at Hormah, and won.', 'आरादका राजाले तिनीहरूलाई आक्रमण गरे, र केहीलाई कैद गरे। तिनीहरूले होर्मामा उनीसँग युद्ध गरे, र जिते।'],
    ['folk', 'There is no bread and no water, and we hate this worthless food!', 'रोटी छैन, पानी छैन, र यो बेकामको खानेकुरा हामीलाई घिन लाग्छ!'],
    ['Then venomous snakes came among them, and many were bitten and died.', 'त्यसपछि विषालु सर्पहरू तिनीहरूका बीचमा आए, र धेरैलाई टोके, र तिनीहरू मरे।'],
    ['folkw', 'We have sinned. Pray to the LORD to take the snakes away.', 'हामीले पाप गर्यौँ। सर्पहरू हटाइदिनुहोस् भनी परमप्रभुलाई प्रार्थना गर्नुहोस्।'],
    ['Moses made a snake of bronze and set it on a pole. Everyone who was bitten, and looked up at it, lived.', 'मोशाले काँसाको सर्प बनाएर खम्बामा राखे। टोकिएको जसले माथि त्यसलाई हेर्यो, ऊ बाँच्यो।'], .6]);
});

part('The donkey who spoke', 'बोल्ने गधा', () => {
  scene('21:10-35', 'wild', { light: 'dawn>dusk', props: 'well@160,s=.9,out=1.95 smoke@300,s=.8,in=2.95 crowd@-330,kind=israel,n=12', cast: 'moses@-60 woman1@70,up,out=1.95 girl@120,up,out=1.95 elder@220,out=1.95 captain@80,in=1.95 joshua@20,in=1.95' }, [
    ['At Beer God gave them water, and they sang to it.', 'बेएरमा परमेश्वरले तिनीहरूलाई पानी दिनुभयो, र तिनीहरूले त्यसको निम्ति गीत गाए।'],
    ['folk', 'Spring up, O well! Sing to it! The well that princes dug.', 'हे इनार, उम्लेर निस्की! यसको निम्ति गीत गाओ! राजकुमारहरूले खनेको इनार।', 'The people', 'मानिसहरू'],
    ['Sihon, king of the Amorites, would not let them cross his land. He came out to fight, and lost it from the Arnon to the Jabbok.', 'एमोरीहरूका राजा सीहोनले तिनीहरूलाई आफ्नो देश पार गर्न दिएनन्। उनी युद्ध गर्न निस्के, र अर्नोनदेखि यब्बोकसम्म गुमाए।'],
    ['Og, king of Bashan, came out too. "Do not be afraid of him," said the LORD. And they took his land as well.', 'बाशानका राजा ओग पनि निस्के। "त्यससँग नडरा," परमप्रभुले भन्नुभयो। अनि तिनीहरूले उनको देश पनि लिए।']]);
  scene('22:1-6', 'hall', { light: 'day>dusk', props: 'throne@220', cast: 'balak@160,sad messenger@-20 messenger@-80,id=m2' }, [
    ['Israel camped by the Jordan, across from Jericho. Moab was sick with fear.', 'इस्राएलले यरीहोको सामुन्ने, यर्दनको छेउमा छाउनी लगायो। मोआब डरले बिरामीझैँ भयो।'],
    ['balak', 'This crowd will lick up everything around us, as an ox licks up the grass. Go to Balaam, by the great river. Whoever he curses is cursed. Let him curse them for me.', 'गोरुले घाँस चाटेझैँ यो भिडले हाम्रो वरिपरिको सबै चाट्नेछ। महानदीको छेउमा बालामकहाँ जाओ। उसले जसलाई सराप्छ, त्यो श्रापित हुन्छ। उसले मेरो निम्ति तिनीहरूलाई सरापोस्।']]);
  scene('22:7-21', 'room', { light: 'night>dawn', props: 'gold@30,y=716,s=.6 lamp@-220,y=560', cast: 'balaam@-60 messenger@90 messenger@150,id=m2' }, [
    ['The messengers came with money in their hands. But God spoke to Balaam in the night.', 'दूतहरू हातमा रकम लिएर आए। तर परमेश्वर राति बालामसँग बोल्नुभयो।'],
    ['god', 'Do not go with them. Do not curse these people, for they are blessed.', 'तिनीहरूसँग नजा। यी मानिसहरूलाई नसराप्, किनकि तिनीहरू आशिषित छन्।'],
    ['He sent them away in the morning. "The LORD will not let me go."', 'बिहान उनले तिनीहरूलाई फर्काए। "परमप्रभुले मलाई जान दिनुहुन्न।"'],
    ['balaam', 'If Balak gave me his house full of silver and gold, I could not go beyond the word of the LORD.', 'बालाकले चाँदी र सुनले भरिएको आफ्नो घर दिए पनि, म परमप्रभुको वचनभन्दा बाहिर जान सक्दिनँ।'],
    ['Balak sent greater men and promised more. This time God let him go, but only to say what he was told to say.', 'बालाकले झन् ठूला मानिसहरू पठाए, र झन् धेरै प्रतिज्ञा गरे। यस पटक परमेश्वरले उनलाई जान दिनुभयो, तर भनिएको कुरा मात्र बोल्न।']]);
  scene('22:22-35', 'vineyard', { light: 'day>gold', props: 'donkey@-40,s=1.2', cast: 'balaam@-130,mad,stick=1 angel@150,holds=sword:.8 donkeyv@-20,hide' }, [
    ['On the road his donkey saw what he could not: the angel of the LORD, standing in the way with a drawn sword. She turned aside into the field, and Balaam beat her.', 'बाटोमा उनको गधाले उनले नदेखेको कुरा देख्यो: हातमा नाङ्गो तरवार लिएर बाटोमा उभिरहेका परमप्रभुका दूत। त्यो खेततिर लाग्यो, र बालामले त्यसलाई पिटे।'],
    ['She pressed against a wall and crushed his foot, and he beat her again. Then she lay down under him, and he beat her a third time.', 'त्यो पर्खालमा टाँसियो र उनको खुट्टा च्याप्यो, र उनले फेरि पिटे। त्यसपछि त्यो उनीमुनि पल्ट्यो, र उनले तेस्रो पटक पिटे।'],
    ['donkeyv', 'What have I done to you, that you have beaten me these three times? Am I not your own donkey? Have I ever done this before?', 'मैले तपाईंलाई के गरेको छु र तपाईंले मलाई तीन पटक पिट्नुभयो? के म तपाईंकै गधा होइनँ र? के मैले पहिले कहिल्यै यस्तो गरेको छु?'],
    ['balaam', 'You have made a fool of me! If I had a sword, I would kill you!', 'तैँले मलाई मूर्ख बनाइस्! मसँग तरवार भए, म तँलाई मार्थेँ!'],
    ['Then the LORD opened Balaam\'s eyes, and he saw the angel, and fell on his face.', 'तब परमप्रभुले बालामका आँखा खोलिदिनुभयो, र उनले दूतलाई देखे, र घोप्टो परे।'],
    ['"No," said Balaam.', '"अहँ," बालामले भने।'],
    ['angel', 'She saved your life. Go with the men, but speak only the words I give you.', 'यसले तिम्रो प्राण बचायो। ती मानिसहरूसँग जाऊ, तर मैले तिमीलाई दिने वचन मात्र बोल्नू।']]);
  scene('22:36-41,23:1-12', 'mountain', { light: 'dawn>day', props: 'altar@200,s=.8,fire=1 altar@300,s=.8,fire=1', cast: 'balaam@-20,up balak@90,mad', back: (k, t) => { const R = rng(4); for(let i=0;i<70;i++){ const x = -520 + R()*420, y = 650 + R()*26; pg(i % 2 ? '#8A6A52' : '#A87A54', [x - 9, y], [x + 9, y], [x, y - 13]); } } }, [
    ['Balak took him up to a high place, built seven altars, and showed him the tents of Israel below.', 'बालाकले उनलाई एउटा अग्लो ठाउँमा लगे, सात वेदी बनाए, र तल इस्राएलका पालहरू देखाए।'],
    ['balaam', 'How can I curse those whom God has not cursed?', 'परमेश्वरले नसराप्नुभएकाहरूलाई म कसरी सरापूँ?'],
    ['balaam', 'Who can count the dust of Jacob? Let me die the death of the righteous, and let my end be like theirs.', 'याकूबको धूलो कसले गन्न सक्छ? धर्मीहरूको झैँ मेरो मृत्यु होस्, र मेरो अन्त्य तिनीहरूको झैँ होस्।'],
    ['balak', 'What have you done to me? I brought you to curse my enemies, and you have blessed them!', 'तपाईंले मलाई यो के गर्नुभयो? मैले तपाईंलाई मेरा शत्रुलाई सराप्न ल्याएँ, र तपाईंले तिनीहरूलाई आशिष् दिनुभयो!']]);
  scene('23:13-30', 'top', { light: 'day>gold', props: 'altar@200,s=.8,fire=1 altar@300,s=.8,fire=1', cast: 'balaam@-20,up balak@90,mad' }, [
    ['Balak took him to another hill, where he could see only the edge of the camp. Seven more altars, seven more bulls.', 'बालाकले उनलाई अर्को डाँडामा लगे, जहाँबाट छाउनीको किनार मात्र देखिन्थ्यो। अरू सात वेदी, अरू सात साँढे।'],
    ['balaam', 'God is not a man, that he should lie, or change his mind. He has blessed, and I cannot turn it back.', 'परमेश्वर झूट बोल्ने वा मन बदल्ने मानिस हुनुहुन्न। उहाँले आशिष दिनुभएको छ, र म त्यो फर्काउन सक्दिनँ।'],
    ['balaam', 'There is no spell against Jacob. These people rise up like a lion.', 'याकूबको विरुद्ध कुनै मन्त्र लाग्दैन। यी मानिसहरू सिंहझैँ उठ्छन्।'],
    ['balak', 'Then neither curse them nor bless them! Come, one more place.', 'त्यसो भए न सराप देऊ न आशिष! आऊ, अर्को एउटा ठाउँमा।']]);
  scene('24:1-25', 'mountain', { light: 'day>night', back: (k, t) => { starry(t, 90, seg(k, 3.5, 4.3)); if(k > 1.6) PROPS.star(120, 330, .9*seg(k, 3.6, 4.2), t, {}); }, cast: 'balaam@-20,up balak@110,mad,out=5' }, [
    ['This time Balaam looked for no signs. He lifted his eyes, saw Israel camped tribe by tribe, and the Spirit of God came on him.', 'यस पल्ट बालामले कुनै शकुन हेरेनन्। उनले आँखा उठाए, कुलअनुसार छाउनी लगाएको इस्राएललाई देखे, र परमेश्वरको आत्मा उनमाथि आउनुभयो।'],
    ['balaam', 'How beautiful are your tents, Jacob, your homes, Israel! Like gardens by a river, like cedars beside the water.', 'हे याकूब, तेरा पाल, हे इस्राएल, तेरा वासस्थान कति सुन्दर छन्! नदी किनारका बगैँचाझैँ, पानीनजिकका देवदारुझैँ।'],
    ['balaam', 'Blessed is everyone who blesses you, and cursed is everyone who curses you.', 'तिमीलाई आशिष दिने हरेक आशिषित होस्, र तिमीलाई सराप्ने हरेक श्रापित होस्।'],
    ['balak', 'Three times you have blessed them! Go home! I would have paid you well.', 'तपाईंले तीन पटक तिनीहरूलाई आशिष् दिनुभयो! घर जानुहोस्! म तपाईंलाई राम्रो ज्याला दिनेथिएँ।'],
    ['balaam', 'I see him, but not now. I look at him, but he is not near. A star will come out of Jacob, and a sceptre will rise out of Israel.', 'म उहाँलाई देख्छु, तर अहिले होइन। म उहाँलाई हेर्छु, तर नजिक होइन। याकूबबाट एउटा तारा निस्कनेछ, र इस्राएलबाट एउटा राजदण्ड उठ्नेछ।'],
    ['Then Balaam got up and went home, and Balak went his own way.', 'त्यसपछि बालाम उठेर घर फर्के, र बालाक आफ्नो बाटो लागे।'], .7]);
});

part('The daughters of Zelophehad', 'सलोफादका छोरीहरू', () => {
  scene('25:1-18', 'tents', { light: 'dusk>dark', props: 'idol@-280,s=1', cast: 'folk@-60,sad woman3@10 phinehas@140,mad,in=2 moses@-170,sad' }, [
    ['At Shittim the men of Israel went after the women of Moab, and bowed to their god, Baal of Peor. A plague came on the people.', 'शित्तीममा इस्राएलका पुरुषहरू मोआबका स्त्रीहरूको पछि लागे, र तिनीहरूका देवता पोरको बाललाई ढोगे। मानिसहरूमाथि विपत्ति आयो।'],
    ['The LORD was angry, and Moses told the judges to put to death those who had joined themselves to Baal.', 'परमप्रभु रिसाउनुभयो, र मोशाले न्यायाधीशहरूलाई बालसँग मिल्नेहरूलाई मार्न भने।'],
    ['A man brought a Midianite woman into the camp before everyone. Phinehas the priest took a spear, and killed them both. Then the plague stopped. Twenty-four thousand had died.', 'एक जना मानिसले सबैको सामु एउटी मिद्यानी स्त्रीलाई छाउनीमा ल्यायो। पुजारी पीनहासले भाला लिए, र ती दुवैलाई मारे। त्यसपछि विपत्ति रोकियो। चौबीस हजार मरेका थिए।'],
    ['His name was Zimri, a chief of Simeon, and hers was Cozbi, a chief\'s daughter. To Phinehas God gave a promise of peace, for him and his children.', 'त्यस पुरुषको नाउँ जिम्री थियो, शिमियोनको एक अगुवा, र स्त्रीको नाउँ कोजबी, एक अगुवाकी छोरी। पीनहासलाई परमेश्वरले तिनी र तिनका सन्तानका निम्ति शान्तिको प्रतिज्ञा दिनुभयो।']]);
  scene('26:1-65', 'israelcamp', { light: 'dawn>day', props: 'crowd@-330,kind=israel,n=16 crowd@340,kind=israel,n=16 scroll@40,y=620', cast: 'moses@-40 eleazar@110 caleb@-120,in=3 joshua@180,in=3' }, [
    ['A new count was made by the Jordan: six hundred and one thousand, seven hundred and thirty.', 'यर्दनको छेउमा नयाँ गन्ती गरियो: छ लाख एक हजार सात सय तीस।'],
    ['Family by family they were written down again, the children of those who had come out of Egypt.', 'मिश्रबाट निस्केकाहरूका सन्तान, परिवार-परिवार गरी फेरि लेखिए।'],
    ['lord', 'To a large tribe give a large share, and to a small one a small share. And let it be done by lot.', 'ठूलो कुललाई ठूलो भाग दे, र सानोलाई सानो भाग। अनि त्यो चिट्ठा हालेर होस्।'],
    ['Of all those counted at Sinai, not one was left, except Caleb and Joshua.', 'सीनैमा गनिएकामध्ये कालेब र यहोशूबाहेक एक जना पनि बाँकी थिएन।']]);
  scene('27:1-23', 'tabernacle', { light: 'day>gold', cast: 'daughters@60,out=4 woman1@110,out=4 woman3@160,out=4 woman4@210,out=4 girl@250,out=4 moses@-50 eleazar@-120,in=4 joshua@40,in=4.1,kneel' }, [
    ['daughters', 'Our father died in the desert, and he had no son. Why should his name be lost? Give us land among his brothers.', 'हाम्रा बुबा उजाड-स्थानमा मर्नुभयो, र उहाँको कुनै छोरो थिएन। उहाँको नाउँ किन मेटियोस्? उहाँका दाजुभाइका बीचमा हामीलाई पनि जमिन दिनुहोस्।'],
    ['Their names were Mahlah, Noah, Hoglah, Milcah and Tirzah. Moses brought their question to the LORD.', 'तिनीहरूका नाउँ महला, नोआह, होग्ला, मिल्का र तिर्सा थिए। मोशाले तिनीहरूको प्रश्न परमप्रभुकहाँ लगे।'],
    ['lord', 'The daughters are right. If a man has no son, his daughters shall inherit.', 'ती छोरीहरूको कुरा ठिक हो। कसैको छोरो छैन भने उसका छोरीहरूले अंश पाऊन्।'],
    ['moses', 'LORD, give them someone to lead them out and bring them in, so that your people are not like sheep without a shepherd.', 'हे परमप्रभु, तिनीहरूलाई बाहिर लैजाने र भित्र ल्याउने कसैलाई दिनुहोस्, ताकि तपाईंका मानिस गोठालो नभएका भेडाझैँ नहोऊन्।'],
    ['The LORD told Moses that he would see the land, but not enter it. So Moses laid his hands on Joshua, and made him the next leader.', 'परमप्रभुले मोशालाई उनले त्यो देश देख्नेछन्, तर पस्नेछैनन् भन्नुभयो। त्यसैले मोशाले यहोशूमाथि हात राखे, र उनलाई अर्को अगुवा बनाए।']]);
  scene('28:1-31', 'tabernacle', { light: 'gold>gold', props: 'altar@-220,s=1,fire=1 lamb@200,n=2,y=712', cast: 'eleazar@-60 priest@20 man1@120 woman2@180' }, [
    ['Every day a lamb in the morning, and a lamb at dusk, with flour and oil and wine.', 'हरेक दिन बिहान एउटा थुमा, र साँझमा एउटा थुमा, पिठो, तेल र दाखमद्यसँगै।'],
    ['On the Sabbath, two more. On the first of the month, with the new moon, bulls and a ram and seven lambs.', 'शबाथमा अरू दुई। महिनाको पहिलो दिन, नयाँ चन्द्रमासँगै, साँढेहरू, एउटा भेडा र सात थुमा।'],
    ['And at Passover, and at the feast of the first fruits, more again.', 'अनि निस्तार-चाडमा, र पहिलो फलको चाडमा, अझ धेरै।']]);
  scene('29:1-40', 'tabernacle', { light: 'day>night', props: 'altar@-220,s=1,fire=1 trumpet@100,y=560,s=1.2,out=1.95 ox@200,n=4,s=.8,in=2.95 hut@330,s=.8,in=2.95', cast: 'eleazar@-60 priest@60 man1@-300' }, [
    ['The seventh month was the fullest. It opened with the day of trumpets.', 'सातौँ महिना सबैभन्दा भरिएको थियो। त्यो तुरहीको दिनबाट सुरु हुन्थ्यो।'],
    ['On the tenth came the day of fasting, when no one worked.', 'दशौँ दिनमा उपवासको दिन आउँथ्यो, जब कसैले काम गर्दैनथ्यो।'],
    ['Then the feast of huts: thirteen bulls on the first day, twelve on the second, one fewer each day.', 'त्यसपछि छाप्रो-वासको चाड: पहिलो दिन तेह्र साँढे, दोस्रो दिन बाह्र, हरेक दिन एउटा कम।'],
    ['On the seventh day, seven. And on the eighth, one.', 'सातौँ दिनमा सात। अनि आठौँमा एउटा।']]);
  scene('30:1-16', 'tentin', { light: 'dusk>night', cast: 'woman2@-40 man4@50 moses@-180' }, [
    ['When a man made a vow to the LORD he had to keep it, and do all that he had said.', 'परमप्रभुसँग भाकल गर्ने पुरुषले त्यो पूरा गर्नुपर्थ्यो, र आफूले भनेको सबै गर्नुपर्थ्यो।'],
    ['A young woman\'s vow could be undone by her father, and a wife\'s by her husband, but only on the day he heard it.', 'जवान स्त्रीको भाकल उसको बुबाले, र पत्नीको उसको पतिले रद्द गर्न सक्थ्यो, तर सुनेको दिन मात्र।'],
    ['If he said nothing that day, it stood. A widow\'s vow was her own.', 'त्यस दिन उसले केही भनेन भने, त्यो कायम रहन्थ्यो। विधवाको भाकल उसकै थियो।']]);
});

part('The edge of the land', 'देशको सिमानामा', () => {
  scene('31:1-54', 'battle', { light: 'dusk>dusk', enemy: 'folk', us: 'israel', props: 'smoke@420,s=1.2 fire@440,s=1', cast: 'phinehas@-80 moses@60,in=1,mad captain@130,in=1' }, [
    ['Then came the war against Midian. Twelve thousand men went, a thousand from each tribe. They killed the men, the five kings, and Balaam too.', 'त्यसपछि मिद्यानको विरुद्धमा युद्ध भयो। हरेक कुलबाट एक हजार गरी बाह्र हजार पुरुष गए। तिनीहरूले पुरुषहरू, पाँच राजा, र बालामलाई पनि मारे।'],
    ['They brought back the women and children, and Moses ordered the boys and the grown women killed, and the girls kept. It is one of the hardest pages in the Bible, and it is told here as it is written.', 'तिनीहरूले स्त्री र केटाकेटीलाई ल्याए, र मोशाले केटाहरू र वयस्क स्त्रीहरूलाई मार्न, र केटीहरूलाई राख्न आज्ञा दिए। यो बाइबलका सबैभन्दा कठिन पृष्ठमध्ये एक हो, र यहाँ लेखिएझैँ भनिएको छ।'],
    ['Whoever had killed stayed outside the camp for seven days. What they had taken was shared with all the people, and a part given to the LORD.', 'मार्नेहरू सात दिन छाउनीबाहिर बसे। तिनीहरूले लिएका कुरा सबै मानिससँग बाँडियो, र एक भाग परमप्रभुलाई दिइयो।'],
    ['The captains counted their men, and not one was missing. They brought the gold they had found as an offering.', 'कप्तानहरूले आफ्ना मानिस गने, र एक जना पनि हराएको थिएन। तिनीहरूले भेट्टाएको सुन भेटीको रूपमा ल्याए।']]);
  scene('32:1-42', 'jordan', { light: 'day>gold', props: 'sheep@-330,n=6 cow@320,n=2', cast: 'moses@-40 man5@60 man6@120 joshua@-110' }, [
    ['The tribes of Reuben and Gad had great herds, and saw that the land on this side of the Jordan was good for them. "Let us stay here," they said.', 'रूबेन र गादका कुलका ठूला बथान थिए, र यर्दनको यस पट्टिको देश तिनका निम्ति असल देखे। "हामीलाई यहीँ बस्न दिनुहोस्," तिनीहरूले भने।'],
    ['moses', 'Will your brothers go to war while you sit here? You would break the hearts of the people, as your fathers did at Kadesh.', 'के तिमीहरू यहाँ बसिरहँदा तिमीहरूका दाजुभाइ युद्धमा जाने? तिमीहरूका पिता-पुर्खाले कादेशमा गरेझैँ, तिमीहरूले मानिसहरूको मन भाँच्नेछौ।'],
    ['man5', 'We will build pens for our flocks and towns for our children. Then we will go in front of our brothers, and not come home until each has his land.', 'हामी आफ्ना बगालका निम्ति खोर र बालबालिकाका निम्ति नगर बनाउनेछौँ। त्यसपछि हामी दाजुभाइको अगि-अगि जानेछौँ, र हरेकले आफ्नो भूमि नपाएसम्म घर फर्कनेछैनौँ।', 'Gad and Reuben', 'गाद र रूबेन'],
    ['So Moses gave them the land, and to half the tribe of Manasseh with them.', 'यसैले मोशाले त्यो देश तिनीहरूलाई, र तिनीहरूसँगै मनश्शेको आधा कुललाई दिए।']]);
  scene('33:1-56', 'wild', { light: 'dawn>dusk', props: 'scroll@20,y=600 palm@220,s=1,in=.95,out=1.95 tent@260,s=.8,in=1.95', cast: 'moses@-20,sit old@110 boy@150' }, [
    ['Moses wrote down every stop of the long road, forty-two camps in forty years.', 'मोशाले लामो बाटोको हरेक बिसौनी लेखे, चालीस वर्षमा बयालीस छाउनी।'],
    ['From Rameses, the morning after the Passover. Through the sea to Marah. To Elim, with its twelve springs and seventy palms.', 'निस्तारको भोलिपल्ट बिहान रामसेसबाट। समुद्र पार गरी मारामा। बाह्र मूल र सत्तरी खजुर भएको एलीममा।'],
    ['Sinai. Hazeroth. Kadesh. Mount Hor, where Aaron died at a hundred and twenty-three. And the plains of Moab.', 'सीनै। हसेरोत। कादेश। होर पर्वत, जहाँ एक सय तेईस वर्षमा हारूनको मृत्यु भयो। अनि मोआबका मैदान।'],
    ['lord', 'When you cross the Jordan, drive out those who live there, and destroy their idols. If you do not, they will be thorns in your sides.', 'यर्दन पार गरेपछि त्यहाँ बस्नेहरूलाई निकाल, र तिनीहरूका मूर्ति नष्ट गर। त्यसो गरेनौ भने तिनीहरू तिमीहरूका करङमा काँडा हुनेछन्।']]);
  scene('34:1-29', 'mountain', { light: 'gold>dusk', cast: 'moses@0 eleazar@70 joshua@130 caleb@-90', props: 'scroll@-20,y=600' }, [
    ['The borders of the land were drawn: the desert of Zin to the south, the Great Sea to the west, Mount Hor to the north, and the Jordan to the east.', 'देशको सिमाना कोरियो: दक्षिणमा सीनको मरुभूमि, पश्चिममा महासमुद्र, उत्तरमा होर पर्वत, र पूर्वमा यर्दन।'],
    ['Eleazar and Joshua would divide it, with one leader from each tribe. Only Caleb\'s name was there from the first list.', 'एलाजार र यहोशूले हरेक कुलका एक अगुवासँगै त्यो बाँड्नेथिए। पहिलो सूचीबाट कालेबको नाउँ मात्र त्यहाँ थियो।']]);
  scene('35:1-34', 'gate', { light: 'dusk>day', cast: 'man4@-260,run,mv=1>2.6:200 elder@90 levite@140 man5@-420,mad,in=1.95,mv=2>3:120' }, [
    ['The Levites had no land of their own, so each tribe gave them towns, forty-eight in all, with fields around them.', 'लेवीहरूको आफ्नै भूमि थिएन, यसैले हरेक कुलले तिनीहरूलाई नगर दिए, वरिपरिका मैदानसहित जम्मा अठचालीस।'],
    ['Six were cities of refuge. Anyone who had killed by accident could run there, and be safe until he was judged.', 'छ वटा शरण-नगर थिए। भूलले मानिस मार्ने जोसुकै त्यहाँ भाग्न सक्थ्यो, र न्याय नहुन्जेल सुरक्षित रहन्थ्यो।'],
    ['If it was an accident he lived there until the high priest died, and then he could go home.', 'त्यो दुर्घटना थियो भने ऊ प्रधान पुजारीको मृत्यु नहुन्जेल त्यहीँ बस्थ्यो, र त्यसपछि घर फर्कन सक्थ्यो।'],
    ['A murderer had no refuge, and no money could buy him free. But no one was put to death on the word of one witness alone.', 'हत्याराको कुनै शरण थिएन, र पैसाले उसलाई छुटाउन सक्दैनथ्यो। तर एक जना मात्र साक्षीको वचनमा कसैलाई मारिँदैनथ्यो।']]);
  scene('36:1-13', 'jordan', { light: 'gold>dusk', cast: 'moses@-40 elder@-120 daughters@70 woman1@120 woman3@170 woman4@220 girl@260' }, [
    ['The elders of their tribe came. "If these sisters marry outside, our land will go with them."', 'तिनीहरूका कुलका धर्मगुरुहरू आए। "यी दिदीबहिनीले बाहिर विवाह गरे, हाम्रो भूमि तिनीहरूसँगै जानेछ।"'],
    ['lord', 'Let them marry whom they think best, but within their father\'s tribe.', 'तिनीहरूले आफूलाई असल लागेकोसँग विवाह गरून्, तर आफ्ना बुबाकै कुलभित्र।'],
    ['And so the daughters of Zelophehad married their cousins, and their father\'s name kept its land.', 'यसैले सलोफादका छोरीहरूले आफ्ना काकाका छोराहरूसँग विवाह गरे, र तिनीहरूका बुबाको नाउँले आफ्नो भूमि पायो।'],
    ['So ended the years in the desert, across the Jordan from Jericho.', 'यसरी यरीहोको सामुन्ने, यर्दनपारि, मरुभूमिका वर्षहरू सकिए।'], 1]);
});
