/* Ezekiel. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ ezekiel: { like: 'prophet', name: ['Ezekiel', 'इजकिएल'], mantle: '#4E5E7A' }, ezekielw: { like: 'woman2', name: ['Ezekiel\'s wife', 'इजकिएलकी पत्नी'] }, bronzeman: { like: 'angel', name: ['The man with the measuring rod', 'नाप्ने लौरो लिएका मानिस'], mantle: '#C89050' }, tyreking: { like: 'king', name: ['The ruler of Tyre', 'टुरोसका शासक'], mantle: '#7A3A8A' } });

part('Wheels within wheels', 'पाङ्ग्राभित्र पाङ्ग्रा', () => {
  scene('1:1-28', 'river', { light: 'storm>heaven', props: 'cherubim@-230,y=560,s=1,in=0.95 cherubim@230,id=c2,y=560,s=1,in=0.95 wheel@-230,y=700,s=1.1,in=2.95 wheel@230,id=w2,y=700,s=1.1,in=2.95 rainbow@0,in=4.95 glory@0,h=360,s=1.2,in=4.95', cast: 'ezekiel@0,out=5.95 ezekiel@0,id=e2,in=5.95,kneel,bow' }, [
    ['Ezekiel was a priest without a temple, a captive by the river Kebar in Babylon. In the thirtieth year the heavens opened.', 'इजकिएल मन्दिरविनाका पुजारी, बेबिलोनमा कबार नहरको किनारका कैदी थिए। तीसौँ वर्षमा स्वर्ग खुल्यो।'],
    ['A storm came from the north, a great cloud full of fire. In it were four living creatures, each with four faces: a man, a lion, an ox and an eagle.', 'उत्तरबाट आँधी आयो, आगोले भरिएको ठूलो बादल। त्यसभित्र चार जीवित प्राणी थिए, हरेकका चार मुहार: मानिस, सिंह, गोरु र गरुड।'],
    ['Their wings touched, and they went straight ahead, like lightning, without turning. Between them something burned like coals.', 'तिनीहरूका पखेटा एकअर्कालाई छुन्थे, र तिनीहरू नफर्की, बिजुलीझैँ सिधा अगि जान्थे। तिनीहरूको बीचमा कोइलाझैँ केही बल्दै थियो।'],
    ['Beside each was a wheel, like a wheel inside a wheel, and the rims were full of eyes. Wherever the spirit went, they went.', 'हरेकको छेउमा एउटा पाङ्ग्रा थियो, पाङ्ग्राभित्र पाङ्ग्राजस्तो, र घेराहरू आँखैआँखाले भरिएका थिए। आत्मा जहाँ जान्थ्यो, ती त्यहीँ जान्थे।'],
    ['When they moved, their wings sounded like rushing waters, like the noise of an army. When they stood still, they let their wings down.', 'तिनीहरू हिँड्दा पखेटाको आवाज बगिरहेको पानीजस्तो, सेनाको कोलाहलजस्तो हुन्थ्यो। उभिँदा तिनीहरूले पखेटा झार्थे।'],
    ['Above them was something like a throne, and brightness all around, like the rainbow in a cloud on a day of rain.', 'तिनीहरूमाथि सिंहासनजस्तो केही थियो, र वरिपरि उज्यालो, पानी परेको दिन बादलमा देखिने इन्द्रेणीजस्तो।'],
    ['This was the glory of the LORD. He fell on his face.', 'यो परमप्रभुको महिमा थियो। उनी घोप्टो परे।']]);

  scene('2:1-10,3:1-15', 'river', { light: 'heaven>day', props: 'scroll@60,y=620,in=1.95,out=3.95', cast: 'ezekiel@0 folk@220,in=4.95 folkw@170,in=4.95 old@120,in=4.95' }, [
    ['lord', 'Son of man, stand on your feet. I am sending you to a rebellious people, whether they listen or not.', 'मानिसको छोरो, आफ्ना गोडामा खडा हो। म तँलाई विद्रोही जातिकहाँ पठाउँदै छु, तिनीहरूले सुनून् वा नसुनून्।'],
    ['lord', 'Do not be afraid of them, though thorns are round you, and you live among scorpions.', 'काँढाले तँलाई घेरे पनि, र तँ बिच्छीहरूको माझमा बसे पनि, तिनीहरूसँग नडरा।'],
    ['A hand held out a scroll, with words of sorrow on both sides. "Eat it," said the voice.', 'एउटा हातले दुवैपट्टि शोकका वचन लेखिएको मुट्ठो दियो। "यो खा," आवाजले भन्यो।'],
    ['ezekiel', 'I ate it, and in my mouth it was as sweet as honey.', 'मैले त्यो खाएँ, र मेरो मुखमा त्यो महजस्तै गुलियो थियो।'],
    ['lord', 'I have made your forehead as hard as diamond.', 'मैले तेरो निधार हीराझैँ कडा बनाएको छु।'],
    ['For seven days he sat among the captives, stunned.', 'सात दिनसम्म उनी कैदीहरूका बीचमा छक्क परेर बसे।'],
    ['He had gone to Tel Abib, bitter and burning in his spirit, with the hand of the LORD strong upon him.', 'उनी तीतो मन र जलिरहेको आत्मा लिएर तेल-अबीब गएका थिए, र परमप्रभुको हात उनीमाथि बलियो थियो।']]);

  scene('3:16-27', 'wild', { light: 'day>dusk', props: 'lamp@200,y=500', cast: 'ezekiel@0' }, [
    ['lord', 'I have made you a watchman. If you see danger and say nothing, I will hold you to account.', 'मैले तँलाई पहरेदार बनाएको छु। खतरा देखेर पनि चुप लागिस् भने म तँबाट लेखा लिनेछु।'],
    ['lord', 'But if you warn him, and he does not turn, you have saved your own life.', 'तर तैँले उसलाई चेतावनी दिइस् र ऊ फर्केन भने, तैँले आफ्नो ज्यान बचाएको छस्।'],
    ['lord', 'Go, shut yourself in your house. I will make your tongue stick to your mouth, and you will speak only when I open it.', 'जा, आफ्नो घरभित्र थुनिएर बस्। म तेरो जिब्रो तालुमा टाँस्नेछु, र मैले खोल्दा मात्र तँ बोल्नेछस्।'],
    ['Out on the plain he saw the glory again, as he had seen it by the river. And from then on he was silent, except when God gave him words.', 'मैदानमा उनले नदी छेउमा देखेजस्तै महिमा फेरि देखे। र त्यसबेलादेखि परमेश्वरले वचन दिनुभएको बेलाबाहेक उनी चुप रहे।']]);

  scene('4:1-17', 'street', { light: 'day>dusk', props: 'stones@130,s=.6 bread@70,y=714,in=3.95', cast: 'ezekiel@0,lie,y=700 folk@-170 folkw@-225 boy@-120' }, [
    ['Then his own life became the message. He drew Jerusalem on a brick, and played out its siege.', 'त्यसपछि उनको आफ्नै जीवन सन्देश बन्यो। उनले एउटा इँटमा यरूशलेम कोरे, र त्यसको घेराबन्दी देखाए।'],
    ['An iron pan stood between him and the brick, like a wall between God and the city.', 'उनी र इँटको बीचमा एउटा फलामको तावा थियो, परमेश्वर र सहरको बीचको पर्खालझैँ।'],
    ['He lay on his left side for 390 days for Israel, and on his right side for 40 days for Judah.', 'उनी इस्राएलको निम्ति ३९० दिन देब्रे कोल्टे, र यहूदाको निम्ति ४० दिन दाहिने कोल्टे परेर सुते।'],
    ['People stopped to look, day after day.', 'दिनदिनै मानिसहरू रोकिएर हेर्थे।'],
    ['He ate a little poor bread, and measured his water, as people would in the siege.', 'घेराबन्दीमा मानिसहरूले खानेझैँ उनले थोरै रुखो रोटी खाए, र पानी नापेर पिए।'],
    ['ezekiel', 'Ah, Lord God! I have never in my life eaten anything unclean.', 'हे प्रभु परमेश्वर! मैले जीवनभर कहिल्यै अशुद्ध केही खाएको छैनँ।'],
    ['He was let off baking it over human dung, and used cow dung for the fire.', 'मानिसको गुहुमा पोल्नुपर्ने कुराबाट उनलाई छुट दिइयो, र उनले आगोको निम्ति गुइँठा चलाए।']]);

  scene('5:1-17,6:1-14', 'street', { light: 'dusk>dark', props: 'sword@70,s=.8 fire@160,s=.5', cast: 'ezekiel@0 folk@-170 folkw@-225' }, [
    ['He shaved off his hair with a sword. A third he burned, a third he struck, a third he threw to the wind. "So it will be with you. The end has come."', 'उनले तरवारले आफ्नो कपाल खौरे। एक तिहाइ जलाए, एक तिहाइ काटे, एक तिहाइ बतासमा उडाए। "तिमीहरूलाई पनि त्यस्तै हुनेछ। अन्त आएको छ।"'],
    ['A few hairs he tucked into the edge of his robe. Those were the ones who would be kept.', 'केही रौँ उनले आफ्नो लुगाको छेउमा बेरे। ती जोगाइने मानिसहरू थिए।'],
    ['lord', 'I set Jerusalem in the middle of the nations, and she has been worse than all of them.', 'मैले यरूशलेमलाई जातिहरूको बीचमा राखेँ, र ऊ ती सबैभन्दा खराब भई।'],
    ['ezekiel', 'You mountains of Israel, listen! Your altars will be broken. But some will escape, and in far lands they will remember me, he says, and how their hearts hurt me.', 'ए इस्राएलका पहाडहरू, सुन! तिमीहरूका वेदी भत्काइनेछन्। तर कोही उम्कनेछन्, र टाढाका देशमा तिनीहरूले मलाई, र तिनीहरूका हृदयले मलाई कति चोट पुर्याए भनी सम्झनेछन्, उहाँ भन्नुहुन्छ।'],
    ['lord', 'Clap your hands, and stamp your foot, and say, "Alas!" Then they will know that I am the LORD.', 'ताली बजा, खुट्टा बजार, र भन्, "हाय!" अनि तिनीहरूले म परमप्रभु हुँ भनी जान्नेछन्।']]);

  scene('7:1-27', 'gate', { light: 'dusk>dark', props: 'gold@130,y=716,s=.8,in=2.95', cast: 'ezekiel@-40 merchant@190,sad,in=2.95' }, [
    ['ezekiel', 'An end! The end has come on the four corners of the land.', 'अन्त्य! देशका चारै कुनामाथि अन्त्य आएको छ।'],
    ['ezekiel', 'The rod has blossomed, and pride has put out its buds.', 'लट्ठी फुलेको छ, र घमण्डले कोपिला हालेको छ।'],
    ['ezekiel', 'Let the buyer not be glad, nor the seller sad. No one will keep what he bought.', 'किन्ने खुसी नहोस्, न बेच्ने दुःखी होस्। आफूले किनेको कुरा कसैले राख्न पाउनेछैन।'],
    ['ezekiel', 'They will throw their silver into the streets. It cannot feed them now. They look for peace, and there is none.', 'तिनीहरूले आफ्नो चाँदी सडकमा फाल्नेछन्। अब त्यसले तिनीहरूलाई खुवाउन सक्दैन। तिनीहरू शान्ति खोज्छन्, र त्यो छैन।'],
    ['ezekiel', 'The king will mourn. The prophet will have no vision, and the old men no advice. I will judge them as they judged others, he says.', 'राजाले शोक गर्नेछन्। अगमवक्तासँग दर्शन हुनेछैन, र बूढाहरूसँग सल्लाह। तिनीहरूले अरूको न्याय गरेझैँ म तिनीहरूको न्याय गर्नेछु, उहाँ भन्नुहुन्छ।'], .6]);
});

part('The glory leaves', 'महिमा जान्छ', () => {
  scene('8:1-18', 'temple', { light: 'dusk>dark', props: 'idol@-170,s=1 idol@180,id=i2,s=.8 smoke@-230,s=.5,in=3.95', cast: 'ezekiel@-30 elder@-240,in=3.95 elder@-200,id=e3,in=3.95 woman1@250,sad,in=4.95 man4@120,bow,in=4.95' }, [
    ['In the sixth year he was sitting in his house, with the elders of Judah in front of him, when it came on him again.', 'छैटौँ वर्षमा उनी आफ्नो घरमा बसेका थिए, र यहूदाका अगुवाहरू उनको सामु थिए, त्यतिबेला त्यो फेरि उनीमाथि आयो।'],
    ['A hand lifted him by the hair, and in a vision carried him to Jerusalem.', 'एउटा हातले उनलाई कपालमा समातेर उचाल्यो, र दर्शनमा यरूशलेम पुर्यायो।'],
    ['lord', 'Do you see what they are doing here, to drive me far away from my own house?', 'तिनीहरूले मलाई मेरै भवनबाट टाढा धपाउन यहाँ के गर्दै छन्, देख्छस्?'],
    ['He dug through a wall, and found a door, and on the walls inside were pictures of every crawling thing.', 'उनले पर्खाल खने, र एउटा ढोका भेट्टाए, र भित्रका भित्तामा हरेक घस्रने जीवका चित्र थिए।'],
    ['Seventy elders stood there in the dark with incense, saying, "The LORD does not see us."', 'सत्तरी धर्मगुरु धूप लिएर त्यहाँ अँध्यारोमा उभिएका थिए, र भन्थे, "परमप्रभुले हामीलाई देख्नुहुन्न।"'],
    ['And women were weeping for the god Tammuz, and men with their backs to the temple were bowing to the sun.', 'अनि स्त्रीहरू तम्मूज देवताका निम्ति रुँदै थिए, र मन्दिरलाई ढाड फर्काएका पुरुषहरू घामलाई दण्डवत् गर्दै थिए।']]);

  scene('9:1-11,10:1-22', 'temple', { light: 'dark>dusk', props: 'glory@0,h=420,s=1.2,in=3.95 cherubim@0,y=520,s=.8,in=3.95 wheel@-200,y=700,s=.9,in=3.95 fire@160,s=.7,in=3.95', cast: 'ezekiel@-30 scribe@90,mantle=#F4EFE2,out=3.95' }, [
    ['A man in linen went through the city, and put a mark on everyone who grieved over the wrong. Those with the mark were spared. The rest were not.', 'सुतीको लुगा लगाएका एक जना सहरभरि हिँडे, र खराबीमा शोक गर्ने हरेकलाई चिन्ह लगाए। चिन्ह भएकाहरू बचाइए। बाँकीहरू बचाइएनन्।'],
    ['Six men came behind him, each with a weapon in his hand. "Begin at my sanctuary," said the voice.', 'उनको पछि छ जना मानिस आए, हरेकको हातमा हतियार थियो। "मेरो पवित्रस्थानबाट सुरु गर," त्यो आवाजले भन्यो।'],
    ['ezekiel', 'I fell on my face and cried, "Ah, Lord! Will you destroy all who are left?"', 'म घोप्टो परेर कराएँ, "हे प्रभु! के तपाईं बाँकी रहेका सबैलाई नाश गर्नुहुन्छ?"'],
    ['lord', 'They say, "The LORD has left the land. He does not see." I do see.', 'तिनीहरू भन्छन्, "परमप्रभुले देश छोड्नुभएको छ। उहाँले देख्नुहुन्न।" म देख्छु।'],
    ['He saw the living creatures again, and the wheels, and hands were filled with burning coals to throw over the city.', 'उनले ती जीवित प्राणी र पाङ्ग्राहरू फेरि देखे, र सहरमाथि छर्न हातमा बलेका कोइला भरिए।'],
    ['ezekiel', 'I knew them now. These were the same living creatures that I saw by the river.', 'अब मैले तिनीहरूलाई चिनेँ। यिनीहरू मैले नदी छेउमा देखेका उही जीवित प्राणी थिए।']]);

  scene('11:1-25', 'temple', { light: 'dusk>night', props: 'glory@0,h=420,s=1.2,mv=3.9>5.4:330 cherubim@0,y=520,s=.8,mv=3.9>5.4:330', cast: 'ezekiel@-60' }, [
    ['"This city is the pot, and we are the meat," the leaders joked. But they would not be safe in it.', '"यो सहर भाँडो हो, र हामी मासु हौँ," अगुवाहरू ठट्टा गर्थे। तर त्यसमा तिनीहरू सुरक्षित हुनेथिएनन्।'],
    ['One of the leaders fell dead while Ezekiel was still speaking, and he cried out.', 'इजकिएल बोल्दाबोल्दै एक जना अगुवा मरेर ढले, र उनी चिच्याए।'],
    ['lord', 'I will be a sanctuary for them in the far lands. And I will give them one heart, and take away the heart of stone.', 'टाढाका देशहरूमा म तिनीहरूको निम्ति पवित्र-स्थान हुनेछु। अनि म तिनीहरूलाई एउटै हृदय दिनेछु, र ढुङ्गाको हृदय हटाउनेछु।'],
    ['lord', 'They will be my people, and I will be their God.', 'तिनीहरू मेरा मानिस हुनेछन्, र म तिनीहरूका परमेश्वर हुनेछु।'],
    ['Then the glory of the LORD rose from the threshold, and the wheels with it, and slowly left the temple, and the city, and stood on the mountain to the east.', 'त्यसपछि परमप्रभुको महिमा सँघारबाट उठ्यो, र त्यससँगै पाङ्ग्राहरू पनि, र बिस्तारै मन्दिर र सहर छोडेर पूर्वको पहाडमा उभियो।'],
    ['And Ezekiel was back among the captives, and told them everything.', 'अनि इजकिएल फेरि कैदीहरूकै माझमा थिए, र तिनीहरूलाई सबै कुरा बताए।']]);

  scene('12:1-28', 'street', { light: 'dusk>night', props: 'basket@60,s=.8,y=714', cast: 'ezekiel@0 folk@-150 folkw@-205' }, [
    ['He packed a bag in front of everyone, dug through the wall at night, and went out with his face covered.', 'उनले सबैको सामु झोला पोको पारे, राति भित्तामा प्वाल पारे, र मुख छोपेर निस्के।'],
    ['lord', 'Son of man, you live among people who have eyes and do not see, who have ears and do not hear.', 'ए मानिसको छोरा, तँ आँखा भएर पनि नदेख्ने, कान भएर पनि नसुन्ने मानिसहरूको बीचमा बस्छस्।'],
    ['ezekiel', 'I am a sign for you. So will your prince go out, in the dark.', 'म तिमीहरूको निम्ति चिन्ह हुँ। तिमीहरूका राजकुमार पनि यसरी नै अँध्यारोमा निस्कनेछन्।'],
    ['ezekiel', 'I will bring him to Babylon, he says, and he will not see it, though he will die there.', 'म उसलाई बेबिलोनमा ल्याउनेछु, उहाँ भन्नुहुन्छ, र ऊ त्यहीँ मर्ने भए पनि उसले त्यो देख्नेछैन।'],
    ['lord', 'Eat your bread with shaking, and drink your water with fear, as the people of this land will.', 'यस देशका मानिसहरूले गर्नेझैँ काम्दै रोटी खा, र डराउँदै पानी पिउ।'],
    ['"His visions are for days far away," people said. "No," said God. "None of my words will wait any longer."', '"यिनका दर्शन टाढाका दिनका निम्ति हुन्," मानिसहरूले भने। "होइन," परमेश्वरले भन्नुभयो। "मेरा कुनै वचन अब ढिला हुनेछैनन्।"']]);

  scene('13:1-23,14:1-23', 'gate', { light: 'day>storm', props: 'birds@170,y=320,n=4,in=1.95', cast: 'ezekiel@-30 man2@90,out=1.95 woman1@150,out=2.95 elder@90,in=2.95 elder@145,id=e2,in=2.95', rain: k => seg(k, 1, 1.4) - seg(k, 2, 2.4) }, [
    ['ezekiel', 'They cry "Peace!" when there is no peace. They are like foxes among the ruins.', 'शान्ति नहुँदा तिनीहरू "शान्ति!" भन्छन्। तिनीहरू भग्नावशेषका फ्याउराझैँ हुन्।'],
    ['False prophets are like men who whitewash a weak wall, he said. When the storm comes, it falls.', 'झूटा अगमवक्ताहरू कमजोर पर्खालमा चुना पोत्नेजस्ता हुन्, उनले भने। आँधी आउँदा त्यो ढल्छ।'],
    ['lord', 'And you women who sew magic bands for a handful of barley! You hunt for souls like birds. I will tear them from your arms, and let the birds go free.', 'अनि मुट्ठीभर जौका निम्ति जादुका पट्टी सिउने स्त्रीहरू हो! तिमीहरू प्राणलाई चराझैँ सिकार गर्छौ। म ती तिमीहरूका पाखुराबाट च्यात्नेछु, र चराहरूलाई स्वतन्त्र उड्न दिनेछु।'],
    ['lord', 'These men have set up idols in their hearts. Should I let them ask me anything?', 'यी मानिसहरूले आफ्ना हृदयमा मूर्ति राखेका छन्। के म तिनीहरूलाई मसँग केही सोध्न दिऊँ?'],
    ['ezekiel', 'If Noah, Daniel and Job were here, they could save only themselves.', 'नोआ, दानिएल र अय्यूब यहाँ भए, तिनीहरूले आफूलाई मात्र बचाउन सक्नेथिए।'],
    ['lord', 'Turn away from your idols! Then Israel will be my people again, and will not wander off any more.', 'आफ्ना मूर्तिहरूबाट फर्क! अनि इस्राएल फेरि मेरो मानिस हुनेछ, र अब उप्रान्त बरालिनेछैन।'], .6]);
});

part('The hardest day', 'सबभन्दा कठिन दिन', () => {
  scene('15:1-8,16:1-63', 'hall', { light: 'dawn>dusk', props: 'vine@-220,s=.8,out=1.95 fire@-130,s=.5,out=1.95 gold@120,y=716,s=.7,in=3.95', cast: 'ezekiel@-60,out=1.95 woman2@0,holds=baby:1,in=1.95,out=3.95 queen@0,in=3.95' }, [
    ['ezekiel', 'What is the wood of a vine good for? You cannot even make a peg of it. It is only for the fire, and so is this city.', 'दाखको काठ के कामको हुन्छ? त्यसबाट एउटा किलासम्म बनाउन सकिँदैन। त्यो आगोकै निम्ति हो, र यो सहर पनि त्यस्तै हो।'],
    ['lord', 'Your father was an Amorite, and your mother a Hittite. On the day you were born no one cut your cord, or washed you, or wrapped you in cloth.', 'तेरो बुबा एमोरी थिए, र तेरी आमा हित्ती। तँ जन्मेको दिन कसैले तेरो साल काटेन, न तँलाई धोयो, न कपडामा बेर्यो।'],
    ['lord', 'Jerusalem, you were a baby thrown out in a field, and no one pitied you. I passed by, and said to you, "Live!"', 'यरूशलेम, तँ मैदानमा फालिएको शिशु थिइस्, र कसैले तँमाथि दया गरेन। म त्यताबाट गएँ, र तँलाई भनेँ, "बाँच्!"'],
    ['lord', 'I washed you, and put oil on you. I spread my cloak over you, and you became mine.', 'मैले तँलाई धोएँ, र तेल लगाइदिएँ। मैले तँमाथि मेरो खास्टो ओढाएँ, र तँ मेरी भइस्।'],
    ['lord', 'You grew up. I gave you my word, dressed you in silk, and put a crown on your head. And then you ran after others.', 'तँ हुर्किस्। मैले तँलाई आफ्नो वचन दिएँ, रेशमी लुगा लगाइदिएँ, र तेरो शिरमा मुकुट राखेँ। अनि तँ अरूहरूका पछि दौडिस्।'],
    ['lord', 'You took the gold I gave you, and made idols. You took the children you bore me, and burned them. Your sister Sodom had plenty of bread, and did not help the poor. You have been worse.', 'मैले दिएको सुन लिएर तैँले मूर्ति बनाइस्। मेरा निम्ति जन्माएका छोराछोरीलाई तैँले जलाइस्। तेरी बहिनी सदोमसँग प्रशस्त रोटी थियो, र त्यसले गरिबलाई सहायता गरिन। तँ त्यसभन्दा खराब भइस्।'],
    ['lord', 'Other women are paid. But you paid your lovers to come to you, from Egypt, from Assyria, from Babylon. Now I will gather them all against you.', 'अरू स्त्रीलाई पैसा दिइन्छ। तर तैँले मिश्र, अश्शूर र बेबिलोनका प्रेमीलाई आउन पैसा दिइस्। अब म ती सबैलाई तेरो विरुद्ध जम्मा गर्नेछु।'],
    ['lord', 'And yet I will remember my covenant with you, and make one that lasts for ever.', 'तैपनि म तँसँगको मेरो करार सम्झनेछु, र सधैँ रहने एउटा करार बाँध्नेछु।'],
    ['lord', 'You will be ashamed when I have forgiven you all that you have done.', 'तैँले गरेका सबै कुरा मैले क्षमा गर्दा तँ लाज मान्नेछस्।']]);

  scene('17:1-24', 'hills', { light: 'day>gold', props: 'eagle@160,h=300,out=2.95 cedar@-200,s=1.1 vine@90,s=.8,in=0.95,out=2.95 tree@180,s=1.2,in=2.95 birds@180,y=330,n=6,in=2.95', cast: 'ezekiel@0' }, [
    ['He told a riddle. A great eagle broke off the top of a cedar, and carried it to a city of traders. That was the king of Babylon, who took away the king of Judah.', 'उनले एउटा उखान-कथा भने। एउटा ठूलो गरुडले देवदारुको टुप्पो भाँच्यो, र व्यापारीहरूको सहरमा लग्यो। त्यो यहूदाका राजालाई लैजाने बेबिलोनका राजा थिए।'],
    ['He planted a vine too, but the vine stretched its roots to another eagle, to Egypt. Will it live?', 'उसले एउटा दाख पनि रोप्यो, तर दाखले आफ्ना जरा अर्को गरुडतिर, मिश्रतिर फैलायो। के त्यो बाँच्ला?'],
    ['ezekiel', 'He gave his hand on it, and then broke his word. Will he escape? He will die in Babylon, in the land of the king he betrayed.', 'उसले हात मिलाएर वाचा गर्यो, अनि आफ्नो वचन तोड्यो। के ऊ उम्कनेछ? ऊ बेबिलोनमा, आफूले धोका दिएको राजाको देशमा मर्नेछ।'],
    ['lord', 'I myself will plant a tender twig on a high mountain. It will be a great cedar, and every kind of bird will nest in its shade.', 'म आफै उच्च पहाडमा एउटा कलिलो हाँगा रोप्नेछु। त्यो ठूलो देवदारु हुनेछ, र हरेक किसिमका चराले त्यसको छायामा गुँड बनाउनेछन्।'],
    ['lord', 'I bring down the high tree, and lift up the low one. I dry up the green tree, and make the dry one bloom.', 'म अग्लो रूखलाई होचो बनाउँछु, र होचोलाई अग्लो। म हरियो रूख सुकाउँछु, र सुकेकोलाई फुलाउँछु।']]);

  scene('18:1-32,19:1-14', 'gate', { light: 'day>dusk', props: 'lion@220,s=.9,in=6.95', cast: 'ezekiel@0 man4@100,out=6.95 boy@150,out=6.95 folk@-150' }, [
    ['They had a saying: "The fathers ate sour grapes, and the children\'s teeth hurt." Say it no more, said God. Each one answers for his own life.', 'तिनीहरूको एउटा उखान थियो: "बाबुहरूले अमिलो अङ्गुर खाए, र छोराछोरीका दाँत कुँडिए।" यो फेरि नभन, परमेश्वरले भन्नुभयो। हरेक आफ्नै जीवनको निम्ति जवाफदेही हुन्छ।'],
    ['ezekiel', 'If a man gives his bread to the hungry, and does not rob, and judges fairly, he will live. If his son is violent, the father\'s goodness will not save the son.', 'कसैले भोकालाई रोटी दिन्छ, लुट्दैन, र ठीक न्याय गर्छ भने ऊ बाँच्नेछ। उसको छोरो हिंस्रक छ भने, बुबाको असलपनले छोरालाई बचाउनेछैन।'],
    ['ezekiel', 'And if that man has a son, who sees what his father did, and does not do it, he will not die for his father\'s wrongs.', 'अनि त्यस मानिसको छोरो भयो, जसले बुबाले गरेको देख्छ र त्यसो गर्दैन भने, ऊ बुबाका अपराधका कारण मर्नेछैन।'],
    ['ezekiel', 'If a wicked man turns and does right, none of his wrongs will be remembered. And if a good man turns to evil, he will die for it.', 'दुष्ट मानिस फर्केर ठीक काम गर्यो भने, उसका कुनै गल्ती सम्झिइनेछैनन्। अनि असल मानिस खराबीतिर फर्कियो भने, ऊ त्यसका निम्ति मर्नेछ।'],
    ['"That is not fair," they say. "Is it not your ways that are unfair?" said God.', '"त्यो न्याय होइन," तिनीहरू भन्छन्। "अन्यायी त तिमीहरूकै चाल होइन र?" परमेश्वरले भन्नुभयो।'],
    ['lord', 'I take no pleasure in the death of anyone. Turn back, and live!', 'कसैको मृत्युमा म खुसी हुन्नँ। फर्क, र बाँच!'],
    ['lord', 'Throw away all your wrongs, and make yourselves a new heart and a new spirit.', 'आफ्ना सबै अपराध फालिदेओ, र आफ्नो निम्ति नयाँ हृदय र नयाँ आत्मा बनाओ।'],
    ['He sang a mourning song for the young lions, the princes of Judah. One was caught in a pit, and led with hooks to Egypt, and one was put in a cage and taken to Babylon.', 'उनले जवान सिंहहरू, यहूदाका राजकुमारहरूका निम्ति शोकगीत गाए। एउटा खाडलमा पर्यो, र अङ्कुसेले मिश्र लगियो, र एउटालाई पिँजडामा हालेर बेबिलोन लगियो।'],
    ['His song had a vine in it too, tall and green by the water, torn up in anger, and planted in the desert. "This is a mourning song," he said.', 'उनको गीतमा एउटा दाखको बोट पनि थियो, पानी छेउमा अग्लो र हरियो, रिसमा उखेलिएको, र मरुभूमिमा रोपिएको। "यो शोकको गीत हो," उनले भने।'], .6]);
});

part('Someone to stand in the gap', 'खाली ठाउँमा उभिने कोही', () => {
  scene('20:1-49', 'wild', { light: 'day>ember', props: 'fire@220,s=.9,in=4.95 tree@280,s=.9', cast: 'ezekiel@-40 elder@90 elder@145,id=e2' }, [
    ['The elders came to ask something of God, and he answered with their own history.', 'धर्मगुरुहरू परमेश्वरसँग केही सोध्न आए, र उहाँले तिनीहरूकै इतिहास सुनाएर जवाफ दिनुभयो।'],
    ['lord', 'In Egypt I told them, "Throw your idols away." They would not. In the desert I gave them my laws and my Sabbaths. They would not keep them.', 'मिश्रमा मैले तिनीहरूलाई "आफ्ना मूर्ति फाल" भनेँ। तिनीहरूले मानेनन्। मरुभूमिमा मैले तिनीहरूलाई आफ्ना व्यवस्था र शबाथ दिएँ। तिनीहरूले पालन गरेनन्।'],
    ['lord', 'I thought of destroying them in the desert. But I held back, for the sake of my name.', 'मरुभूमिमा तिनीहरूलाई नाश गर्ने विचार मैले गरेँ। तर आफ्नो नामका खातिर म रोकिएँ।'],
    ['lord', 'Again and again I held back my hand. And I will bring you home, and you will be ashamed of what you were.', 'बारम्बार मैले आफ्नो हात रोकेँ। अनि म तिमीहरूलाई घर ल्याउनेछु, र आफू जस्ता थियौ, त्यसमा तिमीहरूलाई लाज लाग्नेछ।'],
    ['lord', 'You say, "We will be like the other nations, and serve wood and stone." That will never be.', 'तिमीहरू भन्छौ, "हामी अरू जातिजस्तै हुनेछौँ, र काठ र ढुङ्गाको सेवा गर्नेछौँ।" त्यो कहिल्यै हुनेछैन।'],
    ['He spoke of a fire in the forest of the south. "He only tells riddles," the people said.', 'उनले दक्षिणको वनको आगोको कुरा गरे। "यिनी त उखान मात्र भन्छन्," मानिसहरूले भने।']]);

  scene('21:1-32,22:1-31', 'road', { light: 'dusk>dark', props: 'sword@150,s=1', cast: 'ezekiel@0 king@240,in=1.95,out=3.95 priest@-150,in=3.95 merchant@-205,in=3.95' }, [
    ['lord', 'A sword, a sword is sharpened, and polished to flash like lightning!', 'तरवार, तरवार धारिलो पारिएको छ, र बिजुलीझैँ चम्कन टल्काइएको छ!'],
    ['lord', 'Groan, son of man, with a broken heart. And when they ask why, say, "Because of the news that is coming."', 'ए मानिसको छोरा, टुटेको हृदयले सुस्केरा हाल्। र तिनीहरूले किन भनी सोधे भने भन्, "आउँदै गरेको खबरका कारण।"'],
    ['The king of Babylon stands where the road divides, and draws lots: this way to Ammon, or that way to Jerusalem?', 'बाटो छुट्टिने ठाउँमा बेबिलोनका राजा उभिन्छन्, र चिट्ठा हाल्छन्: यताबाट अम्मोन, कि उताबाट यरूशलेम?'],
    ['lord', 'Take off the crown! Nothing will stay as it was. A ruin, a ruin, I will make it, until he comes whose right it is.', 'मुकुट फुकाल! केही पहिलेजस्तो रहनेछैन। म यसलाई खण्डहर, खण्डहर बनाउनेछु, जसको हक हो उहाँ नआउन्जेल।'],
    ['ezekiel', 'In you they take bribes, and despise father and mother, and cheat the stranger. Your priests do not tell what is holy from what is not.', 'तँमा तिनीहरू घूस लिन्छन्, बुबाआमालाई हेला गर्छन्, र परदेशीलाई ठग्छन्। तेरा पुजारीहरू पवित्र के हो र के होइन छुट्याउँदैनन्।'],
    ['lord', 'They have all become dross to me: bronze and tin, iron and lead. I will melt you, as silver is melted in the furnace.', 'तिनीहरू सबै मेरो निम्ति कसर भएका छन्: काँसा र टिन, फलाम र सिसा। भट्टीमा चाँदी पगालेझैँ म तिमीहरूलाई पगाल्नेछु।'],
    ['lord', 'I looked for one person to stand in the gap in the wall before me, for the sake of the land. And I found no one.', 'देशका निम्ति मेरो सामु पर्खालको भत्केको ठाउँमा उभिने एक जना मानिस मैले खोजेँ। अनि मैले कसैलाई भेट्टाइनँ।']]);

  scene('23:1-49', 'hall', { light: 'dusk>dark', props: 'cup@120,y=640,s=1.3,in=1.95', cast: 'ezekiel@-40 queen@90,out=1.95 queen@150,id=q2,mantle=#8A4A6A,out=1.95' }, [
    ['This chapter, and the one about the sisters Oholah and Oholibah, are the harshest in the book. They speak of two cities as unfaithful wives, in very rough words. We tell only what they mean.', 'यो अध्याय, र दिदीबहिनी ओहोला र ओहोलिबाको अध्याय, पुस्तकका सबैभन्दा कठोर हुन्। ती दुई सहरलाई अविश्वासी पत्नीझैँ, धेरै रुखो शब्दमा भन्छन्। हामी तिनको अर्थ मात्र भन्छौँ।'],
    ['Samaria ran after Assyria, and Assyria destroyed her. Jerusalem saw it, and did the same with Babylon.', 'सामरिया अश्शूरको पछि लागी, र अश्शूरले उसलाई नाश गर्यो। यरूशलेमले त्यो देखी, र बेबिलोनसँग त्यस्तै गरी।'],
    ['lord', 'You have walked your sister\'s road, and you will drink your sister\'s cup.', 'तँ आफ्नी दिदीको बाटोमा हिँडिस्, र आफ्नी दिदीकै कचौराबाट पिउनेछस्।'],
    ['"You have forgotten me," said God, "and put me behind your back."', '"तैँले मलाई बिर्सेकी छस्," परमेश्वरले भन्नुभयो, "र मलाई पछाडि फ्याँकेकी छस्।"']]);

  scene('24:1-27', 'room', { light: 'dusk>dawn', props: 'fire@180,s=.8,y=712 jar@180,y=690,s=1,out=2.95', cast: 'ezekiel@-30 ezekielw@70,out=3.95 folk@-190,in=4.95 folkw@-245,in=4.95' }, [
    ['On the day that the king of Babylon laid siege to Jerusalem, he put a pot on the fire, as a picture of the city.', 'बेबिलोनका राजाले यरूशलेमलाई घेरा हालेको दिन, उनले सहरको चित्रको रूपमा आगोमा भाँडो बसाले।'],
    ['ezekiel', 'Put in the best pieces of meat, and heap up the wood. But the rust will not come out of the pot, even in the fire.', 'असल-असल मासुका टुक्रा हाल, र दाउरा थुपार। तर आगोमा पनि भाँडाको खिया निस्कनेछैन।'],
    ['lord', 'I am about to take from you the delight of your eyes. Do not weep aloud.', 'म तेरा आँखाको आनन्द तँबाट लिन लागेको छु। ठूलो सोरले नरो।'],
    ['lord', 'Sigh, but not aloud. Keep your turban on your head, and your sandals on your feet.', 'सुस्केरा हाल्, तर ठूलो सोरले होइन। आफ्नो फेटा टाउकोमै राख्, र जुत्ता पाउमै।'],
    ['ezekiel', 'I spoke to the people in the morning, and in the evening my wife died.', 'बिहान मैले मानिसहरूसँग कुरा गरेँ, र साँझ मेरी पत्नी मरिन्।'],
    ['He did not put on mourning, and the people asked him why. "So it will be with you," he said, "when you lose the temple that you love. You will be too stunned to weep."', 'उनले शोकका लुगा लगाएनन्, र मानिसहरूले किन भनी सोधे। "तिमीहरूलाई पनि त्यस्तै हुनेछ," उनले भने, "जब तिमीहरूले प्रेम गरेको मन्दिर गुमाउनेछौ। तिमीहरू रुन पनि सक्नेछैनौ।"'],
    ['lord', 'On the day someone escapes and brings you the news, your mouth will be opened, and you will not be silent any more.', 'कोही उम्केर तँकहाँ खबर ल्याएको दिन तेरो मुख खुल्नेछ, र तँ अब चुप रहनेछैनस्।'], .6]);
});

part('The ship that sank', 'डुबेको जहाज', () => {
  scene('25:1-17,26:1-21', 'sea', { light: 'day>dusk', props: 'boat@-60,s=1.2,y=560,in=1.95', cast: 'ezekiel@120' }, [
    ['He spoke to the nations round about: Ammon, Moab, Edom, Philistia, and then Tyre.', 'उनले वरिपरिका जातिहरूलाई भने: अम्मोन, मोआब, एदोम, पलिश्त, र त्यसपछि टुरोस।'],
    ['ezekiel', 'Ammon said "Aha!" when the temple fell. Moab said, "Judah is like all the others." Edom took revenge. And all of them will know that he is the LORD.', 'मन्दिर ढल्दा अम्मोनले "आहा!" भन्यो। मोआबले भन्यो, "यहूदा अरू सबैजस्तै हो।" एदोमले बदला लियो। अनि ती सबैले उहाँ परमप्रभु हुनुहुन्छ भनी जान्नेछन्।'],
    ['ezekiel', 'Tyre said, "Now that the gate is broken, I will grow rich." The waves of many nations will break on you. You will be a bare rock, where men spread their nets to dry.', 'टुरोसले भन्यो, "अब ढोका भाँचियो, म धनी हुनेछु।" धेरै जातिका छाल तँमाथि ठोक्किनेछन्। तँ मानिसहरूले जाल सुकाउने नाङ्गो चट्टान हुनेछस्।'],
    ['ezekiel', 'Your music will stop. They will pull down your fine houses, and throw your stones and your timber into the sea.', 'तेरो सङ्गीत रोकिनेछ। तिनीहरूले तेरा राम्रा घर भत्काउनेछन्, र तेरा ढुङ्गा र काठ समुद्रमा फ्याँक्नेछन्।'],
    ['ezekiel', 'All the princes of the sea will come down from their thrones, and take off their robes, and sit on the ground, and tremble.', 'समुद्रका सबै राजकुमार आफ्ना सिंहासनबाट ओर्लनेछन्, आफ्ना पोसाक फुकालेर भुइँमा बस्नेछन्, र काम्नेछन्।']]);

  scene('27:1-36', 'sea', { light: 'day>storm', props: 'boat@-60,s=1.4,y=560,out=3.95', cast: 'merchant@190,sad', rain: k => seg(k, 3, 3.6) }, [
    ['Tyre was like a beautiful ship, its sails of Egyptian linen, loaded with silver, ivory and spices from every shore. And it sank in the heart of the sea.', 'टुरोस एउटा सुन्दर जहाजजस्तै थियो, मिश्रको मलमलका पाल, हरेक किनारका चाँदी, हस्तीहाड र मसलाले भरिएको। अनि त्यो समुद्रको बीचमा डुब्यो।'],
    ['Men from Sidon and Arvad were at the oars. Persians and men of Put hung their shields on her walls.', 'सीदोन र अर्वादका मानिसहरू बहना चलाउँथे। फारसी र पूतका मानिसहरूले त्यसका भित्तामा आफ्ना ढाल झुन्ड्याउँथे।'],
    ['Her oars were oaks of Bashan, and her deck was ivory. Silver and tin, horses and ebony, wheat and honey, wool and wine: the whole world traded with her.', 'उसका बहना बाशानका फलाँट थिए, र उसको डेक हस्तिहाडको। चाँदी र टिन, घोडा र कालो काठ, गहुँ र मह, ऊन र दाखमद्य: सारा संसारले उसँग व्यापार गर्थ्यो।'],
    ['ezekiel', 'The east wind broke you in the heart of the seas.', 'पूर्वी बतासले तँलाई समुद्रको बीचमा भाँच्यो।'],
    ['The sailors stood on the shore, and threw dust on their heads. "Who was ever like Tyre, silent now under the sea?"', 'नाविकहरू किनारमा उभिए, र टाउकोमा धूलो छरे। "टुरोसजस्तो को थियो, जो अहिले समुद्रमुनि चुप छ?"']]);

  scene('28:1-26', 'garden', { light: 'gold>dusk', props: 'gold@130,y=716,s=.8 cherubim@-180,y=600,s=.7,in=1.95,out=3.95 fire@190,s=.7,in=3.95', cast: 'tyreking@60' }, [
    ['lord', 'You said, "I am a god." But you are a man. You were in Eden, and every jewel was your clothing, until wrong was found in you.', 'तैँले भनिस्, "म देवता हुँ।" तर तँ मानिस होस्। तँ अदनमा थिइस्, र हरेक रत्न तेरो पोशाक थियो, जबसम्म तँमा अधर्म भेटिएन।'],
    ['lord', 'You are wiser than Daniel! By your clever trading you have made yourself rich. But will you still say "I am a god" in front of those who kill you?', 'तँ दानिएलभन्दा बुद्धिमान् छस्! तेरो चतुर व्यापारले तँ धनी भएको छस्। तर तँलाई मार्नेहरूको सामु पनि "म ईश्वर हुँ" भन्नेछस्?'],
    ['lord', 'You walked up and down among the stones of fire. Your heart grew proud of your beauty. I made a fire come out of you, and it burned you to ashes.', 'तँ आगोका ढुङ्गाहरूका बीचमा यताउता हिँड्थिस्। आफ्नो सुन्दरताले तेरो हृदय घमण्डी भयो। मैले तँबाटै आगो निकालेँ, र त्यसले तँलाई खरानी बनायो।'],
    ['lord', 'And Israel will live in safety. They will build houses, and plant vineyards, and have no thorn to prick them from any neighbour.', 'र इस्राएल सुरक्षित बस्नेछ। तिनीहरूले घर बनाउनेछन्, दाखबारी लगाउनेछन्, र कुनै छिमेकीबाट घोच्ने काँढा हुनेछैन।'],
    ['Some have heard in these words an older story, about an angel who fell. The chapter itself speaks to the king of Tyre.', 'कसैले यी वचनमा पतन भएका एक स्वर्गदूतको पुरानो कथा सुनेका छन्। अध्याय आफैले चाहिँ टुरोसका राजालाई नै भन्छ।']]);

  scene('29:1-21,30:1-26', 'nile', { light: 'day>storm', props: 'reeds@-260', cast: 'pharaoh@80 ezekiel@-80' }, [
    ['And Pharaoh was a great monster lying in the Nile, saying, "The river is mine." He too would go down, and find the other proud empires waiting there.', 'अनि फारो नील नदीमा पल्टेर "नदी मेरै हो" भन्ने ठूलो जलजन्तु थियो। ऊ पनि तल झर्नेछ, र त्यहाँ अरू घमण्डी साम्राज्यहरूलाई पर्खिरहेका भेट्टाउनेछ।'],
    ['lord', 'I will put hooks in your jaws, and pull you out of your river. You were a staff of reed to Israel. They leaned on you, and you broke.', 'म तेरा बङ्गारामा अङ्कुसे हाल्नेछु, र तँलाई तेरो नदीबाट तान्नेछु। इस्राएलका निम्ति तँ निगालोको लट्ठी थिइस्। तिनीहरूले तँमा टेके, र तँ भाँचिइस्।'],
    ['ezekiel', 'Egypt will be empty for forty years. Then I will bring them home, he says, but they will be a small kingdom, and never rule the nations again.', 'मिश्र चालीस वर्ष उजाड रहनेछ। त्यसपछि म तिनीहरूलाई घर ल्याउनेछु, उहाँ भन्नुहुन्छ, तर तिनीहरू सानो राज्य हुनेछन्, र फेरि जातिहरूमाथि राज गर्नेछैनन्।'],
    ['ezekiel', 'The day is near, a day of clouds. The strong arm of Pharaoh is broken, and no one has bound it up.', 'दिन नजिक छ, बादलको दिन। फारोको बलियो पाखुरा भाँचिएको छ, र कसैले त्यसमा पट्टी बाँधेको छैन।'],
    ['lord', 'The king of Babylon worked hard against Tyre, and every head was rubbed bare, and he got no wages. I give him Egypt as his pay.', 'बेबिलोनका राजाले टुरोसको विरुद्ध कडा मेहनत गरे, र हरेक टाउको खुइलियो, तर उनले ज्याला पाएनन्। म उनलाई ज्यालाको रूपमा मिश्र दिन्छु।']]);

  scene('31:1-18,32:1-32', 'egypt', { light: 'dusk>dark', props: 'cedar@-180,s=1.5,out=3.95 birds@-180,y=300,n=6,out=0.95 tomb@230,s=1', cast: 'pharaoh@80,sad ezekiel@-20' }, [
    ['ezekiel', 'Assyria was a cedar, and all the birds nested in its boughs. No tree in the garden of God was like it.', 'अश्शूर एउटा देवदारु थियो, र सबै चरा त्यसका हाँगामा गुँड बनाउँथे। परमेश्वरको बगैँचाको कुनै रूख त्यसजस्तो थिएन।'],
    ['ezekiel', 'It was proud of its height, and it was cut down, and everyone left its shade. Pharaoh, which of them are you like?', 'त्यो आफ्नो उचाइमा घमण्डी भयो, र काटियो, र सबैले त्यसको छाया छोडे। ए फारो, तँ ती कुनजस्तो छस्?'],
    ['lord', 'You thought you were a young lion among the nations. You are like a monster in the sea, stirring up the mud with your feet. I will throw my net over you.', 'तैँले आफूलाई जातिहरूमाझ जवान सिंह ठानिस्। तँ त खुट्टाले हिलो चलाउने समुद्रको दानवजस्तो छस्। म तँमाथि मेरो जाल फ्याँक्नेछु।'],
    ['lord', 'When I put you out, I will cover the sky, and make its stars dark.', 'म तँलाई निभाउँदा म आकाश ढाक्नेछु, र त्यसका तारालाई अँध्यारो बनाउनेछु।'],
    ['In the world of the dead the great armies lie in their rows: Assyria, Elam, Edom, Sidon. They all spread terror once. Now Pharaoh comes down to them.', 'मरेकाहरूको संसारमा ठूला सेनाहरू लहरै पल्टेका छन्: अश्शूर, एलाम, एदोम, सीदोन। ती सबैले कुनै बेला त्रास फैलाए। अब फारो तिनीहरूकहाँ तल आउँछन्।'], .6]);
});

part('Can these bones live?', 'के यी हड्डी जीवित हुन सक्छन्?', () => {
  scene('33:1-33', 'gate', { light: 'dusk>night', props: 'trumpet@-170,y=540,s=1,out=1.95', cast: 'ezekiel@-30 messenger@130,sad,in=1.95 folk@200,in=3.95 folkw@250,in=3.95' }, [
    ['ezekiel', 'If the watchman sees the sword coming, and does not blow the trumpet, the blood is on his hands.', 'पहरेदारले तरवार आउँदै गरेको देख्छ, र तुरही फुक्दैन भने, रगत उसकै हातमा हुन्छ।'],
    ['lord', '"How can we live, with our sins so heavy on us?" they say. Tell them: Turn back, turn back! Why should you die?', '"हाम्रा पाप हामीमाथि यति गह्रौँ छन्, हामी कसरी बाँचौँ?" तिनीहरू भन्छन्। तिनीहरूलाई भन्: फर्क, फर्क! तिमीहरू किन मर्ने?'],
    ['A man who had escaped came to him. "The city has fallen," he said.', 'उम्केर आएको एक जना मानिस उनीकहाँ आयो। "सहर पतन भयो," उसले भन्यो।'],
    ['They had told themselves, "Abraham was only one man, and he was given the land. We are many." But the land would be empty.', 'तिनीहरूले आफैँलाई भनेका थिए, "अब्राहाम एक जना मात्र थिए, र उनलाई देश दिइयो। हामी त धेरै छौँ।" तर देश उजाड हुनेछ।'],
    ['People came to hear him, and sat in front of him, as if to a singer with a fine voice. They heard, and did nothing.', 'मानिसहरू उनको कुरा सुन्न आए, र राम्रो सोर भएको गायकलाई झैँ उनको सामु बसे। तिनीहरूले सुने, र केही गरेनन्।'],
    ['From that day his words changed. Now there was nothing left to warn of, he began to comfort.', 'त्यस दिनदेखि उनका वचन बदलिए। अब चेतावनी दिने केही बाँकी नरहेपछि, उनले सान्त्वना दिन थाले।']]);

  scene('34:1-31', 'pasture', { light: 'dusk>dawn', props: 'sheep@260,n=7 lamb@215,y=712,in=1.95', cast: 'ezekiel@-30 shepherd@160,in=1.95' }, [
    ['ezekiel', 'Woe to the shepherds who feed only themselves, and do not go after the lost!', 'आफूलाई मात्र खुवाउने, र हराएकाको खोजी नगर्ने गोठालाहरूलाई धिक्कार!'],
    ['ezekiel', 'You drink the milk, and wear the wool, and have not healed the sick, or brought back the ones that strayed. So they were scattered, and no one looked for them.', 'तिमीहरू दूध पिउँछौ, ऊन लगाउँछौ, तर बिरामीलाई निको पारेका छैनौ, न बरालिएकालाई फर्काएका छौ। त्यसैले तिनीहरू छरिए, र कसैले खोजेन।'],
    ['lord', 'I myself will search for my sheep. I will look for the lost, bind up the injured, and make the weak strong.', 'म आफै मेरा भेडाहरूको खोजी गर्नेछु। म हराएकालाई खोज्नेछु, घाइतेलाई पट्टी बाँध्नेछु, र कमजोरलाई बलियो पार्नेछु।'],
    ['lord', 'The fat ones push the weak with side and shoulder. I will judge between sheep and sheep, and set over them one shepherd, my servant David.', 'मोटाहरूले कमजोरलाई कोखा र काँधले धकेल्छन्। म भेडा र भेडाको बीचमा न्याय गर्नेछु, र तिनीहरूमाथि एक गोठालो, मेरो दास दाऊदलाई राख्नेछु।'],
    ['lord', 'Was it not enough to eat the good grass? Did you have to trample the rest? Must my sheep drink what you have made muddy with your feet?', 'असल घाँस खानु पुगेन? बाँकीलाई पनि कुल्चनुपर्थ्यो? के मेरा भेडाले तिमीहरूले खुट्टाले धमिलो पारेको पानी पिउनुपर्ने?'],
    ['ezekiel', 'There will be showers of blessing, and no one will make them afraid.', 'आशिषको वर्षा हुनेछ, र कसैले तिनीहरूलाई डराउन लगाउनेछैन।'],
    ['lord', 'You are my sheep, and I am your God.', 'तिमीहरू मेरा भेडा हौ, र म तिमीहरूको परमेश्वर हुँ।']]);

  scene('35:1-15,36:1-38', 'field', { light: 'dusk>dawn', props: 'vine@-240,s=.9,in=1.95 wheat@220,in=1.95', cast: 'ezekiel@0' }, [
    ['Edom had laughed when Jerusalem fell, and Edom would be empty. But to the hills of Israel he said, "You will put out your branches again."', 'यरूशलेम पतन हुँदा एदोम हाँसेको थियो, र एदोम उजाड हुनेथियो। तर इस्राएलका पहाडहरूलाई उनले भने, "तिमीहरूले फेरि हाँगा हाल्नेछौ।"'],
    ['lord', 'You hated without end. You said, "These two nations will be mine," though I was there.', 'तैँले अन्तहीन घृणा गरिस्। म त्यहाँ हुँदाहुँदै पनि तैँले भनिस्, "यी दुई जाति मेरा हुनेछन्।"'],
    ['lord', 'It is not for your sake that I do this, but for my holy name.', 'म तिमीहरूका कारण यो गर्दिनँ, तर मेरो पवित्र नाउँका निम्ति।'],
    ['lord', 'Wherever they went, people said, "These are the LORD\'s people, and yet they had to leave his land."', 'तिनीहरू जहाँ गए पनि मानिसहरूले भने, "यिनीहरू परमप्रभुका मानिस हुन्, तैपनि तिनीहरूले उहाँको देश छोड्नुपर्यो।"'],
    ['lord', 'I will sprinkle clean water on you. I will give you a new heart, and put a new spirit in you. I will take away your heart of stone, and give you a heart of flesh.', 'म तिमीहरूमाथि सफा पानी छर्कनेछु। म तिमीहरूलाई नयाँ हृदय दिनेछु, र तिमीहरूभित्र नयाँ आत्मा राख्नेछु। म तिमीहरूको ढुङ्गाको हृदय हटाएर मासुको हृदय दिनेछु।'],
    ['lord', 'You will live in the land I gave your fathers. I will call for the grain, and make it grow, and there will be no more hunger.', 'मैले तिमीहरूका पुर्खालाई दिएको देशमा तिमीहरू बस्नेछौ। म अन्नलाई बोलाउनेछु, र त्यसलाई बढाउनेछु, र फेरि भोकमरी हुनेछैन।'],
    ['And people will say, "This land that was empty has become like the garden of Eden."', 'अनि मानिसहरूले भन्नेछन्, "उजाड भएको यो देश अदनको बगैँचाझैँ भएको छ।"']]);

  scene('37:1-28', 'rocks', { light: 'dark>dawn', props: 'bones@-150,s=1.2,out=4.4 bones@150,id=b2,s=1.2,out=4.4 bones@260,id=b3,s=1,out=4.4', cast: 'ezekiel@0 folk@-190,in=4.6 folkw@-130,in=4.6 man1@130,in=4.6 woman1@185,in=4.6 man5@240,in=4.6 boy@-240,in=4.6' }, [
    ['The Spirit set him down in a valley full of bones, and they were very dry.', 'आत्माले उनलाई हाडैहाडले भरिएको बेँसीमा राख्नुभयो, र ती साह्रै सुकेका थिए।'],
    ['lord', 'Son of man, can these bones live?', 'मानिसको छोरो, के यी हाडहरू जीवित हुन सक्छन्?'],
    ['ezekiel', 'Lord God, you alone know.', 'परमप्रभु परमेश्वर, तपाईं मात्र जान्नुहुन्छ।'],
    ['He spoke to them as he was told. There was a rattling sound, and bone came to bone, and flesh covered them. But there was no breath in them.', 'उनलाई भनिएझैँ उनले तिनीहरूसँग बोले। खडखड आवाज आयो, हाडसँग हाड जोडिए, र मासुले ती ढाकिए। तर तिनमा सास थिएन।'],
    ['ezekiel', 'Come from the four winds, breath, and breathe on them, that they may live!', 'हे सास, चारै दिशाको बतासबाट आइज, र यिनीहरू जीवित होऊन् भनी यिनीहरूमाथि सास फेर्!'],
    ['They came to life, and stood up on their feet, a very great army. "These bones are the whole house of Israel. I will open your graves, and bring you home."', 'तिनीहरू जीवित भए, र आफ्ना खुट्टामा उभिए, एउटा साह्रै ठूलो सेना। "यी हाडहरू इस्राएलको सारा घराना हुन्। म तिमीहरूका चिहान खोलेर तिमीहरूलाई घर ल्याउनेछु।"'],
    ['They were saying, "Our bones are dried up, and our hope is gone. We are cut off."', 'तिनीहरू भन्दै थिए, "हाम्रा हाड सुकेका छन्, र हाम्रो आशा गएको छ। हामी काटिएका छौँ।"'],
    ['He held two sticks together, one for Judah and one for Joseph, and they became one in his hand.', 'उनले दुई लौरो, एउटा यहूदाको र एउटा योसेफको, सँगै समाते, र ती उनको हातमा एउटै भए।'],
    ['lord', 'My servant David will be their prince for ever. I will live with them, and my peace will be with them always.', 'मेरो दास दाऊद सदा तिनीहरूका शासक हुनेछन्। म तिनीहरूसँग बस्नेछु, र मेरो शान्ति सधैँ तिनीहरूसँग हुनेछ।']]);

  scene('38:1-23,39:1-29', 'mountain', { light: 'storm>dusk', props: 'crowd@310,kind=assyria,n=18,out=2.95 lightning@220,in=1.95,out=2.95 sword@180,s=.8,y=720,in=2.95', cast: 'ezekiel@-60' }, [
    ['Then a dark vision: one day Gog of the land of Magog will come like a cloud to cover the land, against a people living at peace without walls.', 'त्यसपछि एउटा अँध्यारो दर्शन: एक दिन मागोग देशको गोग, पर्खालविना शान्तिमा बसेका मानिसहरूको विरुद्धमा, देश ढाक्ने बादलझैँ आउनेछ।'],
    ['lord', 'You will say, "I will go to a land with no walls, and no gates, and carry off silver and cattle." On that day my anger will rise.', 'तैँले भन्नेछस्, "म पर्खाल नभएको, ढोका नभएको देशमा जानेछु, र चाँदी र गाईबस्तु लुट्नेछु।" त्यस दिन मेरो रिस उठ्नेछ।'],
    ['But God himself will fight, with earthquake, hail and fire.', 'तर परमेश्वर आफै भुइँचालो, असिना र आगोले लड्नुहुनेछ।'],
    ['For seven years they will burn the weapons as firewood. "And I will not hide my face from them any more."', 'सात वर्षसम्म तिनीहरूले हतियारलाई दाउराझैँ बाल्नेछन्। "अनि म तिनीहरूबाट मेरो मुहार फेरि लुकाउनेछैनँ।"'],
    ['It will take seven months to bury the dead, so many there are. The birds and the wild animals will be called, as if to a feast.', 'मरेकालाई गाड्न सात महिना लाग्नेछ, यति धेरै हुनेछन्। चराहरू र जङ्गली जनावरहरूलाई भोजमा झैँ बोलाइनेछ।'],
    ['lord', 'I will gather them from all lands, and not leave one of them behind. I will pour out my Spirit on them.', 'म तिनीहरूलाई सबै देशबाट भेला गर्नेछु, र एक जनालाई पनि छोड्नेछैनँ। म तिनीहरूमाथि मेरो आत्मा खन्याउनेछु।'], .6]);
});

part('The river from the temple', 'मन्दिरबाट बगेको नदी', () => {
  scene('40:1-49,41:1-26,42:1-20', 'temple', { light: 'dawn>day', props: 'palm@-250,s=.9 palm@250,id=p2,s=.9', cast: 'ezekiel@-40 bronzeman@90' }, [
    ['In the twenty-fifth year of the exile he was carried to a high mountain. A man who shone like bronze stood there with a measuring rod.', 'निर्वासनको पच्चीसौँ वर्षमा उनलाई एउटा अग्लो पर्वतमा लगियो। काँसाझैँ चम्कने एक जना मानिस नाप्ने लौरो लिएर त्यहाँ उभिएका थिए।'],
    ['bronzeman', 'Look with your eyes, and hear with your ears, and tell the house of Israel everything you see.', 'आफ्ना आँखाले हेर, र आफ्ना कानले सुन, र तिमीले देखेको सबै इस्राएलको घरानालाई बताऊ।'],
    ['He measured the wall, the east gate with its seven steps, the courts, the kitchens, and the rooms where the singers would sleep.', 'उनले पर्खाल, सात खुट्किला भएको पूर्वी ढोका, चोकहरू, भान्साहरू, र गायकहरू सुत्ने कोठाहरू नापे।'],
    ['Then the temple itself, its walls carved with palm trees and winged creatures, and the inner room. "This is the Most Holy Place," he said.', 'त्यसपछि खजूरका रूख र पखेटा भएका प्राणी कुँदिएका भित्तासहित मन्दिर नै, र भित्री कोठा। "यो महा-पवित्र स्थान हो," उनले भने।']]);

  scene('43:1-27,44:1-31', 'temple', { light: 'dawn>heaven', props: 'glory@0,h=420,s=1.5 altar@-230,s=.9,fire=1,in=3.95', cast: 'ezekiel@-40,bow bronzeman@90 priest@170,in=4.95' }, [
    ['And the glory of God came back from the east, by the way it had gone, with a voice like many waters, and the earth shone.', 'अनि परमेश्वरको महिमा जुन बाटो गएको थियो त्यही बाटो पूर्वबाट फर्कियो, धेरै पानीझैँ आवाजसँग, र पृथ्वी चम्कियो।'],
    ['ezekiel', 'It was like the vision I had seen by the river. I fell on my face, and the Spirit lifted me up and brought me inside.', 'यो मैले नदी छेउमा देखेको दर्शनजस्तै थियो। म घोप्टो परेँ, र आत्माले मलाई उठाएर भित्र ल्याउनुभयो।'],
    ['lord', 'This is the place of my throne, where I will live among the people of Israel for ever.', 'यो मेरो सिंहासनको ठाउँ हो, जहाँ म इस्राएलका मानिसहरूको माझमा सदा बस्नेछु।'],
    ['lord', 'Describe this house to the people of Israel, so that they may be ashamed of what they did, and write it all down before their eyes.', 'इस्राएलका मानिसलाई यो भवनको वर्णन गर्, ताकि तिनीहरूले आफूले गरेका कुरामा लाज मानून्, र यो सबै तिनीहरूको सामु लेख्।'],
    ['There was to be an altar, and for seven days it would be made clean.', 'एउटा वेदी हुनुपर्थ्यो, र सात दिनसम्म त्यो शुद्ध पारिनेथियो।'],
    ['The east gate stayed shut, because the LORD had come in by it. The priests were to wear linen, judge fairly, and own no land. "I am their share," he said.', 'पूर्वी ढोका बन्दै रह्यो, किनभने परमप्रभु त्यसैबाट भित्र आउनुभएको थियो। पुजारीहरूले सुतीको लुगा लगाउनु, ठीक न्याय गर्नु, र भूमि नराख्नु थियो। "म नै तिनीहरूको हिस्सा हुँ," उहाँले भन्नुभयो।']]);

  scene('45:1-25,46:1-24', 'temple', { light: 'day>gold', props: 'scales@180,y=700,s=.9 lamb@-200,n=2,y=712 bread@130,y=714,in=3.95', cast: 'ezekiel@-40 solomon@80 folk@240' }, [
    ['lord', 'Enough, you princes of Israel! Put away violence, and stop pushing my people off their land. Use fair scales.', 'इस्राएलका शासकहरू हो, पुग्यो! हिंसा छोड, र मेरा मानिसलाई तिनको भूमिबाट धपाउन बन्द गर। ठीक तराजु चलाओ।'],
    ['A piece of land was to be set apart for the holy place, and land for the city, and land for the prince, so that he would never need to take anyone else\'s.', 'पवित्र ठाउँको निम्ति, सहरको निम्ति, र राजकुमारको निम्ति जमिन छुट्याइनुपर्थ्यो, ताकि उनले कहिल्यै अरूको लिनु नपरोस्।'],
    ['At the Passover and the feast of shelters the prince was to bring the offerings. When the people went in he went in, and when they went out he went out, with them.', 'निस्तार-चाड र छाप्रो-वासको चाडमा शासकले भेटी ल्याउनु थियो। मानिसहरू भित्र जाँदा उनी भित्र जान्थे, र बाहिर जाँदा उनी बाहिर जान्थे, तिनीहरूसँगै।'],
    ['No one was to leave by the gate he came in by. Everyone went straight ahead, in at the north and out at the south.', 'कोही पनि आफू पसेको ढोकाबाट निस्कनु हुँदैनथ्यो। सबै सिधा अगि बढ्थे, उत्तरबाट भित्र र दक्षिणबाट बाहिर।'],
    ['And he was never to give his own sons what belonged to others.', 'अनि अरूको कुरा उनले आफ्ना छोराहरूलाई कहिल्यै दिनु थिएन।']]);

  scene('47:1-12', 'river', { light: 'dawn>gold', props: 'tree@-130,s=1,in=1.95 oak@190,s=1,in=1.95 palm@290,s=1,in=1.95 fish@130,y=690,in=1.95', cast: 'ezekiel@0 bronzeman@70' }, [
    ['Water came trickling out from under the temple. Soon it was up to his ankles, then to his knees, then a river too deep to cross.', 'मन्दिरमुनिबाट पानी रसाउँदै निस्क्यो। चाँडै त्यो उनका गोलीगाँठासम्म, त्यसपछि घुँडासम्म, त्यसपछि तर्न नसकिने गहिरो नदी भयो।'],
    ['bronzeman', 'Son of man, have you seen this?', 'ए मानिसको छोरो, के तिमीले यो देख्यौ?'],
    ['It ran down to the salt sea and made it fresh. Wherever the river goes, everything lives.', 'त्यो नुनको समुद्रमा बग्यो र त्यसलाई ताजा पार्यो। नदी जहाँ जान्छ, त्यहाँ सबै थोक बाँच्छ।'],
    ['Fishermen will stand on its banks. But the marshes will be left for salt.', 'माझीहरू त्यसका किनारमा उभिनेछन्। तर दलदलहरू नुनका निम्ति छोडिनेछन्।'],
    ['On its banks grew trees whose leaves do not wither, with fruit every month. Their fruit is for food, and their leaves for healing.', 'त्यसका किनारमा पात नओइलाउने, हरेक महिना फल दिने रूखहरू उम्रे। तिनका फल खानाको निम्ति, र पात निको पार्नका निम्ति।']]);

  scene('47:13-23,48:1-35', 'jerusalem', { light: 'gold>heaven', props: 'light@0,s=1.4,in=2.95', cast: 'ezekiel@-40 folk@90 folkw@140 egyptian@200,in=0' }, [
    ['The land was to be shared out again among the tribes.', 'भूमि फेरि कुलहरूबीच बाँडिने थियो।'],
    ['lord', 'And the strangers who live among you, and have children among you, will have their share as well. Treat them as if they were born in Israel.', 'र तिमीहरूमाझ बस्ने, तिमीहरूमाझ छोराछोरी भएका परदेशीले पनि आफ्नो भाग पाउनेछन्। तिनीहरूलाई इस्राएलमै जन्मेका झैँ व्यवहार गर।'],
    ['From Dan in the north to Gad in the south, each tribe had its strip of land, and in the middle the temple, and the priests, and the city.', 'उत्तरमा दानदेखि दक्षिणमा गादसम्म, हरेक कुलको आफ्नो भूभाग थियो, र बीचमा मन्दिर, पुजारीहरू र सहर।'],
    ['The city had twelve gates, one for each tribe. And its new name, said the man, would be this: "The LORD is there."', 'सहरका बाह्र ढोका थिए, हरेक कुलका निम्ति एउटा। अनि त्यसको नयाँ नाउँ यो हुनेछ, ती मानिसले भने: "परमप्रभु त्यहाँ हुनुहुन्छ।"'], 1]);
});
