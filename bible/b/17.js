/* Esther. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ ahasuerus: { like: 'king', name: ['King Ahasuerus', 'राजा अहासूरस'], mantle: '#7A2E5A' }, vashti: { like: 'queen', name: ['Queen Vashti', 'रानी वश्ती'], mantle: '#3A6A6A' }, esther: { like: 'queen', name: ['Esther', 'एस्तर'], mantle: '#4A4E9A' }, esthery: { like: 'woman2', name: ['Esther', 'एस्तर'] }, mordecai: { like: 'man4', name: ['Mordecai', 'मोर्दकै'] }, haman: { like: 'merchant', name: ['Haman', 'हामान'], mantle: '#2E2A3A' }, zeresh: { like: 'woman3', name: ['Zeresh', 'जेरेश'] } });

part('The orphan who became queen', 'रानी बनेकी अनाथ', () => {
  scene('1:1-22', 'persia', { light: 'gold>dusk', props: 'table@40,s=1.1 throne@200 crowd@-340,kind=folk,n=14', cast: 'ahasuerus@140 elder@-60 vashti@-140,in=1.9,out=3,mad' }, [
    ['King Ahasuerus ruled a hundred and twenty-seven provinces, from India to Cush. He gave a feast that lasted half a year, and then one more, for seven days, with couches of gold and silver.', 'राजा अहासूरसले भारतदेखि कूशसम्म एक सय सत्ताईस प्रान्तमाथि राज्य गर्थे। उनले आधा वर्ष चल्ने भोज दिए, र त्यसपछि अर्को सात दिनको, सुन र चाँदीका पलङहरूसहित।'],
    ['On the last day, merry with wine, he sent for Queen Vashti, to show off her beauty to everyone.', 'अन्तिम दिन, दाखमद्यले मस्त भई, उनले सबैलाई उनको सुन्दरता देखाउन रानी वश्तीलाई बोलाउन पठाए।'],
    ['She would not come.', 'उनी आइनन्।'],
    ['The king burned with anger. "If this gets about, every wife will despise her husband," said his advisers. And Vashti was queen no more.', 'राजा रिसले जले। "यो फैलियो भने हरेक पत्नीले आफ्नो पतिलाई तुच्छ ठान्नेछन्," उनका सल्लाहकारहरूले भने। अनि वश्ती रानी रहिनन्।']]);
  scene('2:1-23', 'persia', { light: 'dawn>night', cast: 'mordecai@-90 esthery@0,out=2.9 maid@80,out=2.9 maid@130,id=m2,out=2.9 esther@20,in=2.9 ahasuerus@110,in=2.9' }, [
    ['They looked for a new queen through the whole empire. In Susa lived a Jew named Mordecai, who had brought up his cousin Esther, an orphan.', 'तिनीहरूले सारा साम्राज्यमा नयाँ रानी खोजे। शूशनमा मोर्दकै नाउँका एक जना यहूदी बस्थे, जसले आफ्नी अनाथ काकाकी छोरी एस्तरलाई हुर्काएका थिए।'],
    ['She was taken to the palace with the other girls. "Do not tell anyone who your people are," he told her.', 'अरू केटीहरूसँगै उनी दरबारमा लगिइन्। "तिमी कुन जातिकी हौ, कसैलाई नबताउनू," उनले भने।'],
    ['Every day he walked past the courtyard to ask how she was.', 'उनी कस्ती छिन् भनी सोध्न उनी हरेक दिन चोकको छेउबाट हिँड्थे।'],
    ['The king loved Esther more than all the others, and set the crown on her head.', 'राजाले अरू सबैभन्दा बढी एस्तरलाई प्रेम गरे, र उनको शिरमा मुकुट लगाइदिए।'],
    ['Mordecai, sitting at the gate, heard two guards plotting to kill the king. He told Esther, and the king was saved. It was written in the book of records, and forgotten.', 'ढोकामा बसेका मोर्दकैले दुई पहरेदारले राजालाई मार्ने षड्यन्त्र गरेको सुने। उनले एस्तरलाई भने, र राजा बचे। त्यो अभिलेखको पुस्तकमा लेखियो, र बिर्सियो।']]);
  scene('3:1-15', 'gate', { light: 'day>dusk', props: 'scroll@130,y=620,in=3.9', cast: 'haman@60,mad mordecai@-90 man2@-10,bow,out=2.9 man5@130,bow,out=2.9 ahasuerus@130,in=2.9' }, [
    ['Haman was made great above all the princes, and everyone at the gate bowed down to him. Only Mordecai did not bow.', 'हामानलाई सबै राजकुमारभन्दा माथि उठाइयो, र ढोकामा हुने सबैले उसलाई ढोगे। मोर्दकैले मात्र ढोगेनन्।'],
    ['When Haman heard that he was a Jew it was not enough for him to kill one man.', 'उनी यहूदी हुन् भनी सुनेपछि एक जनालाई मारेर मात्र हामानको चित्त बुझेन।'],
    ['They threw the lot, the pur, to choose a day.', 'दिन छान्न तिनीहरूले चिट्ठा, अर्थात् पूर, हाले।'],
    ['haman', 'There is a certain people scattered through your empire, and they do not keep the king\'s laws. Let them be destroyed, and I will pay ten thousand talents of silver.', 'तपाईंको साम्राज्यभरि छरिएको एउटा जाति छ, र तिनीहरूले राजाका नियम मान्दैनन्। तिनीहरूलाई नाश गरियोस्, र म दश हजार तोडा चाँदी दिनेछु।'],
    ['The king gave him his ring. Letters went out to every province, to kill all the Jews, young and old, in a single day. And the king and Haman sat down to drink.', 'राजाले उसलाई आफ्नो औँठी दिए। जवान र वृद्ध सबै यहूदीलाई एकै दिनमा मार्न हरेक प्रान्तमा पत्र पठाइए। अनि राजा र हामान पिउन बसे।']]);
  scene('4:1-17', 'gate', { light: 'dusk>night', cast: 'mordecai@-60,sad,rough=1 messenger@30,out=1.9 esther@60,in=1.9,sad' }, [
    ['Mordecai put on sackcloth and ashes, and cried out in the middle of the city.', 'मोर्दकैले भाङ्ग्रा र खरानी लगाए, र सहरको बीचमा चर्को स्वरले रोए।'],
    ['He sent Esther a copy of the order. "Go to the king, and plead for your people."', 'उनले एस्तरलाई आज्ञापत्रको प्रतिलिपि पठाए। "राजाकहाँ जाऊ, र आफ्नो जातिको निम्ति बिन्ती गर।"'],
    ['esther', 'Anyone who goes to the king without being called must die, unless he holds out his golden sceptre. He has not called me for thirty days.', 'नबोलाईकन राजाकहाँ जाने जोसुकै मर्नैपर्छ, उनले सुनको राजदण्ड नपसारेसम्म। उनले मलाई तीस दिनदेखि बोलाएका छैनन्।'],
    ['mordecai', 'Who knows whether you have become queen for just such a time as this?', 'कसलाई थाहा, यस्तै समयको निम्ति तिमी रानी भएकी हौ कि?'],
    ['esther', 'Gather all the Jews, and fast for me three days. Then I will go to the king, though it is against the law. And if I perish, I perish.', 'सबै यहूदीलाई भेला गर्नुहोस्, र मेरो निम्ति तीन दिन उपवास बस्नुहोस्। त्यसपछि नियमविरुद्ध भए पनि म राजाकहाँ जानेछु। अनि नष्ट भएँ भने नष्ट हुन्छु।'], .6]);
});

part('The night the king could not sleep', 'राजालाई निद्रा नलागेको रात', () => {
  scene('5:1-14', 'persia', { light: 'dawn>dusk', props: 'throne@170 table@20,s=.9,in=2.9,out=3.9', cast: 'esther@-50,out=3.9 ahasuerus@130,out=3.9 haman@60,in=2.9 zeresh@130,in=3.9' }, [
    ['On the third day Esther put on her royal robes, and stood in the inner court. The king saw her, and held out the golden sceptre.', 'तेस्रो दिन एस्तरले आफ्नो राजकीय वस्त्र लगाइन्, र भित्री चोकमा उभिइन्। राजाले उनलाई देखे, र सुनको राजदण्ड पसारे।'],
    ['ahasuerus', 'What is it, Queen Esther? You shall have it, even half of my kingdom.', 'के छ, रानी एस्तर? तिमीले पाउनेछ्यौ, मेरो आधा राज्यसमेत।'],
    ['esther', 'Let the king and Haman come today to the feast that I have prepared.', 'मैले तयार पारेको भोजमा आज राजा र हामान आउनुहोस्।'],
    ['At the feast she asked only that they come again tomorrow.', 'भोजमा उनले भोलि पनि आउनुहोस् भनी मात्र मागिन्।'],
    ['Haman went home glad, until he saw Mordecai at the gate. "Build a gallows seventy-five feet high," said his wife, "and ask for him to be hanged on it in the morning."', 'हामान खुसी हुँदै घर गयो, ढोकामा मोर्दकैलाई नदेखुन्जेल। "बाईस मिटर अग्लो फाँसीको खम्बा बनाउनुहोस्," उसकी पत्नीले भनिन्, "र बिहान उसलाई त्यसमा झुन्ड्याउन माग्नुहोस्।"']]);
  scene('6:1-14', 'street', { light: 'night>day', props: 'scroll@-10,y=620,out=1.95 lamp@-180,y=560,out=1.95 horse@-60,s=1.2,in=3', cast: 'ahasuerus@60,out=2.95 scribe@-70,out=1 haman@-40,in=1.95,out=2.95 mordecai@-60,in=3,y=620,mantle=#7A2E5A,hat=crown haman@60,id=h2,in=3,sad folk@180,in=3,bow' }, [
    ['That night the king could not sleep. He had the book of records read to him, and it opened at the place where Mordecai had saved his life. "What was done to reward him?" "Nothing."', 'त्यस रात राजालाई निद्रा लागेन। उनले अभिलेखको पुस्तक पढ्न लगाए, र मोर्दकैले उनको प्राण बचाएको ठाउँमै त्यो खुल्यो। "उसलाई के इनाम दिइयो?" "केही पनि दिइएन।"'],
    ['Just then Haman came in, to ask for Mordecai\'s death.', 'ठिक त्यही बेला हामान मोर्दकैको मृत्यु माग्न भित्र आयो।'],
    ['ahasuerus', 'What should be done for a man whom the king wants to honour?', 'राजाले मान दिन चाहेको मानिसलाई के गर्नुपर्छ?'],
    ['"He means me," thought Haman. "Dress him in the king\'s robes, put him on the king\'s horse, and lead him through the square!" "Good," said the king. "Do just that, for Mordecai the Jew."', '"मलाई नै भन्नुभएको होला," हामानले सोच्यो। "उसलाई राजाको वस्त्र लगाइयोस्, राजाको घोडामा चढाइयोस्, र चोकभरि घुमाइयोस्!" "असल," राजाले भने। "यहूदी मोर्दकैलाई त्यसै गर।"']]);
  scene('7:1-10', 'persia', { light: 'gold>dusk', props: 'table@30,s=1', cast: 'esther@-50 ahasuerus@110,mad haman@190,sad' }, [
    ['ahasuerus', 'Now tell me, Queen Esther. What is your wish?', 'अब भन, रानी एस्तर। तिम्रो इच्छा के हो?'],
    ['esther', 'Let my life be given to me, and the life of my people. For we have been sold, I and my people, to be destroyed.', 'मलाई मेरो प्राण, र मेरा मानिसको प्राण दिइयोस्। किनकि म र मेरो जाति नाश हुन बेचिएका छौँ।'],
    ['ahasuerus', 'Who is he? Where is the man who has dared to do this?', 'त्यो को हो? यस्तो गर्ने आँट गर्ने मानिस कहाँ छ?'],
    ['esther', 'The enemy is this wicked Haman!', 'शत्रु यही दुष्ट हामान हो!'],
    ['And Haman was put to death on the gallows that he had built for Mordecai.', 'अनि हामानलाई मोर्दकैको निम्ति उसले बनाएकै खम्बामा मारियो।']]);
  scene('8:1-17', 'persia', { light: 'dusk>dawn', props: 'scroll@10,y=620,in=1.9 horse@-240,n=2,in=1.9,s=.9', cast: 'esther@-60,sad mordecai@20,in=.95,mantle=#3A4A9A,hat=crown ahasuerus@120' }, [
    ['But the letters had gone out, and a law of the Persians could not be taken back. Esther fell at the king\'s feet, and wept.', 'तर पत्रहरू गइसकेका थिए, र फारसीहरूको नियम फिर्ता लिन सकिँदैनथ्यो। एस्तर राजाको पाउमा परेर रोइन्।'],
    ['The king gave his ring to Mordecai. "Write another law."', 'राजाले आफ्नो औँठी मोर्दकैलाई दिए। "अर्को नियम लेख।"'],
    ['Riders on fast horses carried it from India to Cush. On that day the Jews could gather and defend their lives.', 'छिटो घोडा चढ्नेहरूले त्यो भारतदेखि कूशसम्म पुर्याए। त्यस दिन यहूदीहरू भेला भई आफ्नो प्राणको रक्षा गर्न सक्थे।']]);
  scene('9:1-32,10:1-3', 'street', { light: 'day>gold', props: 'table@0,s=1.1,in=.95 basket@150,y=712,in=1.9 lamp@-200,y=560', cast: 'mordecai@-90,mantle=#3A4A9A,hat=crown esther@90,in=.95 boy@-30,in=.95,up girl@30,in=.95,up woman4@190,in=1.9 old@240,in=1.9' }, [
    ['When the day came the Jews were the stronger. They killed five hundred men in Susa, and Haman\'s ten sons, and seventy-five thousand in the provinces, but they took no plunder.', 'त्यो दिन आउँदा यहूदीहरू नै बलिया भए। तिनीहरूले शूशनमा पाँच सय पुरुष, हामानका दश छोरा, र प्रान्तहरूमा पचहत्तर हजारलाई मारे, तर तिनीहरूले लुटेनन्।'],
    ['The day after, they rested, and it became a day of feasting. Their sorrow had been turned into joy.', 'भोलिपल्ट तिनीहरूले विश्राम गरे, र त्यो भोजको दिन भयो। तिनीहरूको शोक आनन्दमा बदलिएको थियो।'],
    ['They send gifts of food to one another, and gifts to the poor, every year. It is called Purim, after the lot that Haman threw.', 'हरेक वर्ष तिनीहरू एकअर्कालाई खानेकुरा, र गरिबहरूलाई उपहार पठाउँछन्। हामानले हालेको चिट्ठाको नाउँबाट यसलाई पूरीम भनिन्छ।'],
    ['Mordecai was second only to the king, and spoke for the good of all his people. In this whole book the name of God is never said.', 'मोर्दकै राजापछिका दोस्रो भए, र आफ्ना सबै मानिसको भलाइको निम्ति बोले। यस सारा पुस्तकमा परमेश्वरको नाउँ कतै भनिएको छैन।'], 1]);
});
