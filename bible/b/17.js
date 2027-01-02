/* Esther. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ ahasuerus: { like: 'king', name: ['King Ahasuerus', 'राजा अहासूरस'], mantle: '#7A2E5A' }, vashti: { like: 'queen', name: ['Queen Vashti', 'रानी वश्ती'], mantle: '#3A6A6A' }, esther: { like: 'queen', name: ['Esther', 'एस्तर'], mantle: '#4A4E9A' }, esthery: { like: 'woman2', name: ['Esther', 'एस्तर'] }, mordecai: { like: 'man4', name: ['Mordecai', 'मोर्दकै'] }, haman: { like: 'merchant', name: ['Haman', 'हामान'], mantle: '#2E2A3A' }, zeresh: { like: 'woman3', name: ['Zeresh', 'जेरेश'] } });

part('The orphan who became queen', 'रानी बनेकी अनाथ', () => {
  scene('1:1-22', 'persia', { light: 'gold>dusk', props: 'table@40,s=1.1 throne@200 crowd@-340,kind=folk,n=14', cast: 'ahasuerus@140 elder@-60 vashti@-140,in=3.9,out=5,mad' }, [
    ['King Ahasuerus ruled a hundred and twenty-seven provinces, from India to Cush. He gave a feast that lasted half a year, and then one more, for seven days.', 'राजा अहासूरसले भारतदेखि कूशसम्म एक सय सत्ताईस प्रान्तमाथि राज्य गर्थे। उनले आधा वर्षसम्म चल्ने भोज दिए, र त्यसपछि सात दिनको अर्को।'],
    ['There were hangings of white and blue, couches of gold and silver, and wine in golden cups, no two of them alike.', 'सेतो र नीला पर्दा, सुन र चाँदीका पलङ, र सुनका कचौरामा दाखमद्य थियो, कुनै दुई एउटै नभएका।'],
    ['And Queen Vashti gave a feast for the women.', 'अनि रानी वश्तीले स्त्रीहरूका निम्ति भोज दिइन्।'],
    ['On the last day, merry with wine, he sent for Queen Vashti, to show off her beauty to everyone.', 'अन्तिम दिन, दाखमद्यले मस्त भई, उनले सबैलाई उनको सुन्दरता देखाउन रानी वश्तीलाई बोलाउन पठाए।'],
    ['She would not come.', 'उनी आइनन्।'],
    ['The king burned with anger. "If this gets about, every wife will despise her husband," said his advisers. And Vashti was queen no more.', 'राजा रिसले जले। "यो फैलियो भने हरेक पत्नीले आफ्नो पतिलाई तुच्छ ठान्नेछन्," उनका सल्लाहकारहरूले भने। अनि वश्ती रानी रहिनन्।'],
    ['Letters went to every province, in every language, that each man should be master in his own house.', 'हरेक पुरुष आफ्नै घरको मालिक होस् भनी हरेक प्रान्तमा, हरेक भाषामा, चिठीहरू गए।']]);
  scene('2:1-23', 'persia', { light: 'dawn>night', cast: 'mordecai@-90 esthery@0,out=4.9 maid@80,out=4.9 maid@130,id=m2,out=4.9 esther@20,in=4.9 ahasuerus@110,in=4.9' }, [
    ['They looked for a new queen through the whole empire. In Susa lived a Jew named Mordecai, who had brought up his cousin Esther, an orphan.', 'तिनीहरूले सारा साम्राज्यमा नयाँ रानी खोजे। शूशनमा मोर्दकै नाउँका एक जना यहूदी बस्थे, जसले आफ्नी अनाथ काकाकी छोरी एस्तरलाई हुर्काएका थिए।'],
    ['She was taken to the palace with the other girls. "Do not tell anyone who your people are," he told her.', 'अरू केटीहरूसँगै उनी दरबारमा लगिइन्। "तिमी कुन जातिकी हौ, कसैलाई नबताउनू," उनले भने।'],
    ['Every day he walked past the courtyard to ask how she was.', 'उनी कस्ती छिन् भनी सोध्न उनी हरेक दिन चोकको छेउबाट हिँड्थे।'],
    ['Twelve months they were prepared, six with oil of myrrh and six with perfumes, before each one went to the king for a night.', 'हरेक एक रातका निम्ति राजाकहाँ जानुअगि तिनीहरूलाई बाह्र महिना तयार पारियो, छ महिना मूर्रको तेलले र छ महिना अत्तरले।'],
    ['Esther asked for nothing but what the king\'s servant advised, and everyone who saw her liked her.', 'एस्तरले राजाका सेवकले सल्लाह दिएभन्दा बढी केही मागिनन्, र उनलाई देख्ने सबैले मन पराए।'],
    ['The king loved Esther more than all the others, and set the crown on her head.', 'राजाले अरू सबैभन्दा बढी एस्तरलाई प्रेम गरे, र उनको शिरमा मुकुट लगाइदिए।'],
    ['Mordecai, sitting at the gate, heard two guards plotting to kill the king. He told Esther, and the king was saved. It was written in the book of records, and forgotten.', 'ढोकामा बसेका मोर्दकैले दुई पहरेदारले राजालाई मार्ने षड्यन्त्र गरेको सुने। उनले एस्तरलाई भने, र राजा बचे। त्यो अभिलेखको पुस्तकमा लेखियो, र बिर्सियो।']]);
  scene('3:1-15', 'gate', { light: 'day>dusk', props: 'scroll@130,y=620,in=4.9', cast: 'haman@60,mad mordecai@-90 man2@-10,bow,out=3.9 man5@130,bow,out=3.9 ahasuerus@130,in=3.9' }, [
    ['Haman was made great above all the princes, and everyone at the gate bowed down to him. Only Mordecai did not bow.', 'हामानलाई सबै राजकुमारभन्दा माथि उठाइयो, र ढोकामा हुने सबैले उसलाई ढोगे। मोर्दकैले मात्र ढोगेनन्।'],
    ['"Why do you break the king\'s command?" the king\'s servants asked him day after day. "I am a Jew," he told them.', '"तिमी किन राजाको आज्ञा तोड्छौ?" राजाका सेवकहरूले उनलाई दिनदिनै सोधे। "म यहूदी हुँ," उनले भने।'],
    ['When Haman heard that he was a Jew it was not enough for him to kill one man.', 'उनी यहूदी हुन् भनी सुनेपछि एक जनालाई मारेर मात्र हामानको चित्त बुझेन।'],
    ['They threw the lot, the pur, to choose a day.', 'दिन छान्न तिनीहरूले चिट्ठा, अर्थात् पूर, हाले।'],
    ['haman', 'There is a certain people scattered through your empire, and they do not keep the king\'s laws. Let them be destroyed, and I will pay ten thousand talents of silver.', 'तपाईंको साम्राज्यभरि छरिएको एउटा जाति छ, र तिनीहरूले राजाका नियम मान्दैनन्। तिनीहरूलाई नाश गरियोस्, र म दश हजार तोडा चाँदी दिनेछु।'],
    ['The king gave him his ring. Letters went out to every province, to kill all the Jews, young and old, in a single day. And the king and Haman sat down to drink.', 'राजाले उसलाई आफ्नो औँठी दिए। जवान र वृद्ध सबै यहूदीलाई एकै दिनमा मार्न हरेक प्रान्तमा पत्र पठाइए। अनि राजा र हामान पिउन बसे।'],
    ['But the city of Susa was bewildered.', 'तर शूशन सहर अलमलमा पर्यो।']]);
  scene('4:1-17', 'gate', { light: 'dusk>night', cast: 'mordecai@-60,sad,rough=1 messenger@30,out=3.9 esther@60,in=3.9,sad' }, [
    ['Mordecai put on sackcloth and ashes, and cried out in the middle of the city.', 'मोर्दकैले भाङ्ग्रा र खरानी लगाए, र सहरको बीचमा चर्को स्वरले रोए।'],
    ['In every province where the order came, the Jews fasted and wept. Esther sent him clothes, and he would not take them.', 'आज्ञा पुगेको हरेक प्रान्तमा यहूदीहरूले उपवास बसे र रोए। एस्तरले उनलाई लुगा पठाइन्, र उनले लिएनन्।'],
    ['He sent Esther a copy of the order. "Go to the king, and plead for your people."', 'उनले एस्तरलाई आज्ञापत्रको प्रतिलिपि पठाए। "राजाकहाँ जाऊ, र आफ्नो जातिको निम्ति बिन्ती गर।"'],
    ['mordecai', 'Ten thousand talents, he has promised the king for our lives.', 'हाम्रो जीवनको निम्ति उसले राजालाई दस हजार तोडा चाँदी दिने वाचा गरेको छ।'],
    ['esther', 'Anyone who goes to the king without being called must die, unless he holds out his golden sceptre. He has not called me for thirty days.', 'नबोलाईकन राजाकहाँ जाने जोसुकै मर्नैपर्छ, उनले सुनको राजदण्ड नपसारेसम्म। उनले मलाई तीस दिनदेखि बोलाएका छैनन्।'],
    ['mordecai', 'Do not think that you will escape in the palace. Help will come from somewhere. But who knows whether you have become queen for just such a time as this?', 'दरबारमा हुँदैमा तिमी उम्कनेछ्यौ भनी नठान। सहायता कतैबाट आउनेछ। तर तिमी यस्तै समयका निम्ति रानी भएकी हौ कि, कसलाई थाहा छ?'],
    ['esther', 'Gather all the Jews, and fast for me three days. Then I will go to the king, though it is against the law. And if I perish, I perish.', 'सबै यहूदीलाई भेला गर्नुहोस्, र मेरो निम्ति तीन दिन उपवास बस्नुहोस्। त्यसपछि नियमविरुद्ध भए पनि म राजाकहाँ जानेछु। अनि नष्ट भएँ भने नष्ट हुन्छु।'], .6]);
});

part('The night the king could not sleep', 'राजालाई निद्रा नलागेको रात', () => {
  scene('5:1-14', 'persia', { light: 'dawn>dusk', props: 'throne@170 table@20,s=.9,in=3.9,out=5.9', cast: 'esther@-50,out=5.9 ahasuerus@130,out=5.9 haman@60,in=3.9 zeresh@130,in=5.9' }, [
    ['On the third day Esther put on her royal robes, and stood in the inner court. The king saw her, and held out the golden sceptre.', 'तेस्रो दिन एस्तरले आफ्नो राजकीय वस्त्र लगाइन्, र भित्री चोकमा उभिइन्। राजाले उनलाई देखे, र सुनको राजदण्ड पसारे।'],
    ['ahasuerus', 'What is it, Queen Esther? You shall have it, even half of my kingdom.', 'के छ, रानी एस्तर? तिमीले पाउनेछ्यौ, मेरो आधा राज्यसमेत।'],
    ['esther', 'Let the king and Haman come today to the feast that I have prepared.', 'मैले तयार पारेको भोजमा आज राजा र हामान आउनुहोस्।'],
    ['esther', 'If I have found favour with the king, come again tomorrow, both of you, and then I will tell you.', 'राजाको नजरमा मैले निगाह पाएकी छु भने, भोलि फेरि आउनुहोस्, तपाईंहरू दुवै, र त्यसपछि म बताउनेछु।'],
    ['At the feast she asked only that they come again tomorrow.', 'भोजमा उनले भोलि पनि आउनुहोस् भनी मात्र मागिन्।'],
    ['"Even the queen invites no one but me," said Haman. "But all of it is nothing to me while I see that Jew at the gate."', '"रानीले पनि मलाई बाहेक कसैलाई बोलाउनुभएन," हामानले भने। "तर ढोकामा त्यो यहूदीलाई देखुन्जेल यो सबै मेरा निम्ति केही होइन।"'],
    ['"Build a gallows seventy-five feet high," said his wife Zeresh and all his friends, "and ask for him to be hanged on it in the morning."', '"पचहत्तर फिट अग्लो झुण्ड्याउने खम्बा बनाउनुहोस्," उनकी पत्नी जेरेश र सबै साथीले भने, "र बिहान उसलाई त्यसमा झुण्ड्याउन माग्नुहोस्।"']]);
  scene('6:1-14', 'street', { light: 'night>day', props: 'scroll@-10,y=620,out=1.95 lamp@-180,y=560,out=1.95 horse@-60,s=1.2,in=3', cast: 'ahasuerus@60,out=2.95 scribe@-70,out=1 haman@-40,in=1.95,out=2.95 mordecai@-60,in=3,y=620,mantle=#7A2E5A,hat=crown haman@60,id=h2,in=3,sad folk@180,in=3,bow' }, [
    ['That night the king could not sleep. He had the book of records read to him, and it opened at the place where Mordecai had saved his life. "What was done to reward him?" "Nothing."', 'त्यस रात राजालाई निद्रा लागेन। उनले अभिलेखको पुस्तक पढ्न लगाए, र मोर्दकैले उनको प्राण बचाएको ठाउँमै त्यो खुल्यो। "उसलाई के इनाम दिइयो?" "केही पनि दिइएन।"'],
    ['Just then Haman came in, to ask for Mordecai\'s death.', 'ठिक त्यही बेला हामान मोर्दकैको मृत्यु माग्न भित्र आयो।'],
    ['ahasuerus', 'What should be done for a man whom the king wants to honour?', 'राजाले मान दिन चाहेको मानिसलाई के गर्नुपर्छ?'],
    ['"He means me," thought Haman. "Dress him in the king\'s robes, put him on the king\'s horse, and lead him through the square!" "Good," said the king. "Do just that, for Mordecai the Jew."', '"मलाई नै भन्नुभएको होला," हामानले सोच्यो। "उसलाई राजाको वस्त्र लगाइयोस्, राजाको घोडामा चढाइयोस्, र चोकभरि घुमाइयोस्!" "असल," राजाले भने। "यहूदी मोर्दकैलाई त्यसै गर।"'],
    ['Haman led him through the square. "This is what is done for the man whom the king wants to honour!" Then he hurried home, with his head covered.', 'हामानले उनलाई चोकमा घुमाए। "राजाले आदर गर्न चाहनुभएको मानिसलाई यसै गरिन्छ!" त्यसपछि उनी टाउको छोपेर हतारिँदै घर गए।'],
    ['"If he is a Jew, you will surely fall before him," said his wife. And while she was speaking they came to take him to the feast.', '"ऊ यहूदी हो भने, तपाईं उसको सामु निश्चय ढल्नुहुनेछ," उनकी पत्नीले भनिन्। अनि उनी बोल्दै गर्दा तिनीहरू उनलाई भोजमा लैजान आए।']]);
  scene('7:1-10', 'persia', { light: 'gold>dusk', props: 'table@30,s=1', cast: 'esther@-50 ahasuerus@110,mad haman@190,sad' }, [
    ['ahasuerus', 'Now tell me, Queen Esther. What is your wish?', 'अब भन, रानी एस्तर। तिम्रो इच्छा के हो?'],
    ['esther', 'Let my life be given to me, and the life of my people. For we have been sold, I and my people, to be destroyed.', 'मलाई मेरो प्राण, र मेरा मानिसको प्राण दिइयोस्। किनकि म र मेरो जाति नाश हुन बेचिएका छौँ।'],
    ['esther', 'If we had only been sold as slaves I would have kept silent, and not troubled the king.', 'हामी दासका रूपमा मात्र बेचिएका भए, म चुप लाग्ने थिएँ, र राजालाई दुःख दिने थिइनँ।'],
    ['ahasuerus', 'Who is he? Where is the man who has dared to do this?', 'त्यो को हो? यस्तो गर्ने आँट गर्ने मानिस कहाँ छ?'],
    ['esther', 'The enemy is this wicked Haman!', 'शत्रु यही दुष्ट हामान हो!'],
    ['The king went out into the garden in his anger. Haman fell on the queen\'s couch to beg for his life, just as the king came back.', 'राजा रिसाएर बगैँचामा निस्के। हामान आफ्नो ज्यानको बिन्ती गर्न रानीको पलङमा घोप्टो परे, ठीक त्यही बेला राजा फर्के।'],
    ['"The gallows is standing at Haman\'s own house," said one of the servants. "Use it," said the king.', '"फाँसीको खम्बा हामानकै घरमा खडा छ," एक जना सेवकले भने। "त्यही प्रयोग गर," राजाले भने।'],
    ['And Haman was put to death on the gallows that he had built for Mordecai.', 'अनि हामानलाई मोर्दकैको निम्ति उसले बनाएकै खम्बामा मारियो।']]);
});

part('The days of Purim', 'पूरीमका दिन', () => {
  scene('8:1-17', 'persia', { light: 'dusk>dawn', props: 'scroll@10,y=620,in=3.9 horse@-240,n=2,in=3.9,s=.9', cast: 'esther@-60,sad mordecai@20,in=2.95,mantle=#3A4A9A,hat=crown ahasuerus@120' }, [
    ['But the letters had gone out, and a law of the Persians could not be taken back. Esther fell at the king\'s feet, and wept.', 'तर पत्रहरू गइसकेका थिए, र फारसीहरूको नियम फिर्ता लिन सकिँदैनथ्यो। एस्तर राजाको पाउमा परेर रोइन्।'],
    ['esther', 'How can I bear to see the evil that will come to my people?', 'मेरा मानिसमाथि आउने विपत्ति म कसरी हेर्न सकूँ?'],
    ['ahasuerus', 'I have given you Haman\'s house. Now write to the Jews as you think best, in my name, and seal it with my ring.', 'मैले तिमीलाई हामानको घर दिएको छु। अब मेरो नाममा यहूदीहरूलाई आफूलाई जे असल लाग्छ त्यही लेख, र मेरो औँठीले छाप लगाऊ।'],
    ['The king gave his ring to Mordecai. "Write another law."', 'राजाले आफ्नो औँठी मोर्दकैलाई दिए। "अर्को नियम लेख।"'],
    ['Riders on fast horses carried it from India to Cush. On that day the Jews could gather and defend their lives.', 'छिटो घोडा चढ्नेहरूले त्यो भारतदेखि कूशसम्म पुर्याए। त्यस दिन यहूदीहरू भेला भई आफ्नो प्राणको रक्षा गर्न सक्थे।'],
    ['Mordecai went out in robes of blue and white, and the city of Susa shouted for joy. For the Jews there was light, and gladness, and honour.', 'मोर्दकै नीलो र सेतो पोशाकमा निस्के, र शूशन सहर आनन्दले करायो। यहूदीहरूका निम्ति उज्यालो, खुसी र आदर थियो।']]);
  scene('9:1-32', 'street', { light: 'day>gold', props: 'table@0,s=1.1,in=1.95 basket@150,y=712,in=2.9 lamp@-200,y=560', cast: 'mordecai@-90,mantle=#3A4A9A,hat=crown esther@90,in=1.95 boy@-30,in=1.95,up girl@30,in=1.95,up woman4@190,in=2.9 old@240,in=2.9' }, [
    ['When the day came the Jews were the stronger. They killed five hundred men in Susa, and Haman\'s ten sons, and seventy-five thousand in the provinces, but they took no plunder.', 'त्यो दिन आउँदा यहूदीहरू नै बलिया भए। तिनीहरूले शूशनमा पाँच सय पुरुष, हामानका दश छोरा, र प्रान्तहरूमा पचहत्तर हजारलाई मारे, तर तिनीहरूले लुटेनन्।'],
    ['Esther asked for one more day in Susa, and three hundred more died. It is a hard page. They had been marked for death, and it was those who attacked them who fell.', 'एस्तरले शूशनमा अर्को एक दिन मागिन्, र अरू तीन सय मरे। यो कठिन पाना हो। तिनीहरू मृत्युका निम्ति तोकिएका थिए, र ढल्ने तिनीहरूलाई आक्रमण गर्नेहरू नै थिए।'],
    ['The day after, they rested, and it became a day of feasting. Their sorrow had been turned into joy.', 'भोलिपल्ट तिनीहरूले विश्राम गरे, र त्यो भोजको दिन भयो। तिनीहरूको शोक आनन्दमा बदलिएको थियो।'],
    ['They send gifts of food to one another, and gifts to the poor, every year. It is called Purim, after the lot that Haman threw.', 'हरेक वर्ष तिनीहरू एकअर्कालाई खानेकुरा, र गरिबहरूलाई उपहार पठाउँछन्। हामानले हालेको चिट्ठाको नाउँबाट यसलाई पूरीम भनिन्छ।'],
    ['These days, it is written, should never be forgotten, in every family, in every city.', 'यी दिनहरू हरेक परिवारमा, हरेक सहरमा, कहिल्यै बिर्सिनु हुँदैन भनी लेखिएको छ।']]);
  scene('10:1-3', 'persia', { light: 'gold>night', props: 'throne@170', cast: 'ahasuerus@170,sit,y=676 mordecai@60,mantle=#3A4A9A,hat=crown esther@-40 girl@-90' }, [
    ['Mordecai the Jew was second only to the king. He looked for the good of his people, and spoke peace to all his children.', 'यहूदी मोर्दकै राजापछि दोस्रो थिए। उनले आफ्ना मानिसको भलाइ खोजे, र आफ्ना सबै सन्तानलाई शान्तिको कुरा गरे।'],
    ['In this whole book the name of God is never said. Readers have looked for him ever since, in everything that happened just in time.', 'यस सारा पुस्तकमा परमेश्वरको नाउँ कहिल्यै लिइएको छैन। ठीक समयमा भएका हरेक कुरामा पढ्नेहरूले त्यसबेलादेखि उहाँलाई खोजेका छन्।'], 1]);
});
