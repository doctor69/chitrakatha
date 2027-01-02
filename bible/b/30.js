/* Amos. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ amos: { like: 'shepherd', name: ['Amos', 'आमोस'] }, amaziahp: { like: 'priest', name: ['Amaziah the priest', 'पुजारी अमस्याह'] } });

part('The shepherd who heard a lion', 'सिंहको गर्जन सुन्ने गोठालो', () => {
  scene('1:1-15', 'pasture', { light: 'dawn>day', props: 'fig@240,s=.9 lion@-260,s=.9,in=0.95 sheep@180,n=5,out=1.95', cast: 'amos@0' }, [
    ['Amos was a shepherd of Tekoa, who also tended fig trees. He was no prophet by trade.', 'आमोस तकोका गोठाला थिए, जसले नेभाराका रूखहरूको हेरचाह पनि गर्थे। उनको पेसा अगमवक्ता थिएन।'],
    ['Then the LORD roared from Zion like a lion. It was two years before the earthquake.', 'त्यसपछि परमप्रभु सियोनबाट सिंहझैँ गर्जनुभयो। यो भुइँचालोभन्दा दुई वर्षअगि थियो।'],
    ['He went north, and began with the neighbours: Damascus, Gaza, Tyre, Edom, Ammon, Moab. "For three crimes, and for four, I will not hold back."', 'उनी उत्तर गए, र छिमेकीहरूबाट सुरु गरे: दमस्कस, गाजा, टुरोस, एदोम, अम्मोन, मोआब। "तीन अपराधको कारण, र चारको कारण, म पछि हट्नेछैनँ।"'],
    ['amos', 'Damascus ran over Gilead with iron sledges. Gaza sold whole villages as slaves. Tyre forgot its promise to its brother. Ammon killed even women with child, to make its borders wider.', 'दमस्कसले गिलादलाई फलामका दाँते पाटाले कुल्च्यो। गाजाले सारा गाउँहरू दास बनाएर बेच्यो। टुरोसले आफ्नो भाइसँगको वाचा बिर्स्यो। अम्मोनले आफ्नो सिमाना बढाउन गर्भवती स्त्रीहरूलाई पनि मार्यो।'],
    ['amos', 'Edom chased his brother with the sword, and had no pity. Each of them will see fire in his own palace.', 'एदोमले आफ्नै दाजुभाइलाई तरवार लिएर लखेट्यो, र दया गरेन। तिनीहरू हरेकले आफ्नै दरबारमा आगो देख्नेछन्।']]);

  scene('2:1-16', 'gate', { light: 'day>dusk', cast: 'amos@-60 merchant@160 servant@220,sad,in=3.95 folk@100' }, [
    ['They must have nodded along. Then he named Judah. And then he named them.', 'तिनीहरूले टाउको हल्लाउँदै सुने होलान्। त्यसपछि उनले यहूदाको नाउँ लिए। अनि त्यसपछि तिनीहरूकै।'],
    ['amos', 'You sell an honest man for silver, and a poor man for a pair of sandals!', 'तिमीहरू इमानदार मानिसलाई चाँदीमा, र गरिबलाई एक जोर जुत्तामा बेच्छौ!'],
    ['amos', 'You trample the heads of the poor into the dust, and push the humble off the road.', 'तिमीहरू गरिबका टाउको धूलोमा कुल्चन्छौ, र नम्रलाई बाटोबाट धकेल्छौ।'],
    ['amos', 'They lie down by the altar on coats that they took from the poor as a pledge.', 'तिनीहरू गरिबबाट बन्धकीमा लिएका लुगामाथि वेदीनेर पल्टन्छन्।'],
    ['lord', 'I brought you out of Egypt. I raised up prophets from your sons, and you told them, "Do not prophesy!"', 'मैले तिमीहरूलाई मिश्रबाट निकालेर ल्याएँ। मैले तिमीहरूका छोराहरूबाट अगमवक्ताहरू खडा गरेँ, र तिमीहरूले तिनीहरूलाई "अगमवाणी नगर!" भन्यौ।'],
    ['lord', 'You made those who had promised to drink no wine break their word. Now I will press you down, like a cart full of sheaves.', 'दाखमद्य नपिउने वाचा गरेकालाई तिमीहरूले वाचा तोड्न लगायौ। अब म तिमीहरूलाई बिटाले भरिएको गाडाझैँ थिच्नेछु।'],
    ['amos', 'The swift will not get away. Even the brave will run naked on that day.', 'छिटो दगुर्ने उम्कनेछैन। त्यस दिन साहसीहरू पनि नाङ्गै भाग्नेछन्।']]);

  scene('3:1-15,4:1-13', 'hall', { light: 'day>dusk', props: 'bed@170,s=.9 harp@260,s=.6 cup@110,y=712', cast: 'amos@-60 merchant@200 queen@260' }, [
    ['lord', 'You only have I known of all the families of the earth. That is why I call you to account.', 'पृथ्वीका सबै घरानामध्ये मैले तिमीहरूलाई मात्र चिनेको छु। त्यसैले म तिमीहरूसँग लेखा माग्छु।'],
    ['amos', 'Do two walk together unless they have agreed? Does a lion roar when he has no prey? The LORD has spoken. Who can help but prophesy?', 'सहमत नभई के दुई जना सँगै हिँड्छन्? सिकार नपाई के सिंह गर्जन्छ? परमप्रभु बोल्नुभएको छ। कसले अगमवाणी नगरी बस्न सक्छ?'],
    ['amos', 'Does a bird fall into a trap when none is set? If the trumpet sounds in the city, are the people not afraid?', 'पासो नथापी के चरा पासोमा पर्छ? सहरमा तुरही बज्दा के मानिसहरू डराउँदैनन्?'],
    ['amos', 'The winter house and the summer house will fall, and the houses of ivory.', 'हिउँदे घर र गर्मी घर ढल्नेछन्, र हस्तिहाडका घरहरू पनि।'],
    ['amos', 'A shepherd saves from the lion\'s mouth two legs, or a piece of an ear. So much will be left of Samaria.', 'गोठालोले सिंहको मुखबाट दुई खुट्टा वा कानको एक टुक्रा बचाउँछ। सामरियाको त्यति मात्र बाँकी रहनेछ।'],
    ['amos', 'You fat cows of Bashan, who say to your husbands, "Bring us something to drink!"', 'आफ्ना पतिहरूलाई "हामीलाई पिउने कुरा ल्याऊ!" भन्ने बाशानका मोटा गाईहरू हो!'],
    ['amos', 'Come to Bethel, and sin! Bring your gifts every morning. Tell everyone how much you gave. That is what you love to do.', 'बेथेलमा आओ, र पाप गर! हरेक बिहान आफ्ना भेटी ल्याओ। कति दियौ सबैलाई बताओ। तिमीहरूलाई त्यही मन पर्छ।'],
    ['lord', 'I gave you hunger. I held back the rain. I sent blight and locusts. Yet you did not come back to me. So get ready to meet your God.', 'मैले तिमीहरूलाई भोक दिएँ। मैले वर्षा रोकेँ। मैले रोग र सलह पठाएँ। तैपनि तिमीहरू मकहाँ फर्केनौ। यसैले आफ्ना परमेश्वरलाई भेट्न तयार होओ।'],
    ['amos', 'He makes the mountains, and creates the wind. He tells people what they are thinking. He turns the dawn to darkness. The LORD is his name.', 'उहाँले पर्वत बनाउनुहुन्छ, र हावा सृष्टि गर्नुहुन्छ। उहाँले मानिसलाई उसैको विचार बताउनुहुन्छ। उहाँले बिहानीलाई अँध्यारो बनाउनुहुन्छ। उहाँको नाम परमप्रभु हो।'], .6]);
});

part('Let justice roll down', 'न्याय बग्न देओ', () => {
  scene('5:1-27,6:1-14', 'temple', { light: 'dusk>dark', props: 'altar@-230,s=.9,fire=1 harp@230,s=.8 bed@160,y=716,s=.9,in=7.95', cast: 'amos@0 priest@-150 merchant@160,in=7.95' }, [
    ['amos', 'Fallen is the young woman Israel, and there is no one to lift her up.', 'इस्राएलकी कुमारी ढलेकी छ, र उसलाई उठाउने कोही छैन।'],
    ['amos', 'Seek the LORD, and live.', 'परमप्रभुलाई खोज, र बाँच।'],
    ['amos', 'Seek the one who made the stars, the Pleiades and Orion, who turns deep darkness into morning.', 'कृत्तिका र मृगशिरा तारा बनाउनुहुने, घोर अन्धकारलाई बिहानी बनाउनुहुनेलाई खोज।'],
    ['amos', 'You who hate anyone that speaks the truth in court! You have built stone houses, and you will not live in them.', 'अदालतमा साँचो बोल्नेलाई घृणा गर्ने तिमीहरू! तिमीहरूले ढुङ्गाका घर बनाएका छौ, र तिनमा बस्न पाउनेछैनौ।'],
    ['amos', 'Hate evil, and love good. Let there be justice in your courts. Perhaps the LORD will be kind to those who are left.', 'खराबीलाई घृणा गर, र भलाइलाई प्रेम गर। आफ्ना अदालतमा न्याय होस्। सायद बाँकी रहेकाहरूमाथि परमप्रभुले दया गर्नुहुनेछ।'],
    ['amos', 'You long for the day of the LORD? It is darkness, and not light. It is as if a man ran from a lion, and met a bear.', 'तिमीहरू परमप्रभुको दिनको तृष्णा गर्छौ? त्यो अन्धकार हो, ज्योति होइन। त्यो मानिस सिंहबाट भाग्दा भालु भेटेझैँ हो।'],
    ['lord', 'I hate your feasts. Take away the noise of your songs! But let justice roll down like water, and goodness like a stream that never dries.', 'म तिमीहरूका चाड घृणा गर्छु। तिमीहरूका गीतको हल्ला हटाओ! बरु इन्साफ पानीझैँ बगोस्, र धार्मिकता कहिल्यै नसुक्ने खोलाझैँ।'],
    ['amos', 'Woe to you who are at ease in Zion, and who feel safe on the hill of Samaria!', 'सियोनमा आरामसँग बस्ने, र सामरियाको डाँडामा सुरक्षित ठान्नेहरूलाई धिक्कार!'],
    ['amos', 'You lie on beds of ivory, and crush the needy, and call for more wine, and you do not grieve that your people are being ruined!', 'तिमीहरू हस्तीहाडका ओछ्यानमा सुत्छौ, दरिद्रलाई थिच्छौ, अझ दाखमद्य मगाउँछौ, र आफ्ना मानिस नाश हुँदैछन् भनी शोक गर्दैनौ!'],
    ['amos', 'Do horses run on rocks? Does anyone plough the sea? But you have turned justice into poison.', 'के घोडाहरू चट्टानमा दगुर्छन्? के कसैले समुद्र जोत्छ? तर तिमीहरूले न्यायलाई विष बनाएका छौ।']]);

  scene('7:1-17', 'temple', { light: 'dusk>day', props: 'locusts@0,out=1.95 fire@200,s=.9,in=0.95,out=1.95 wall@-230,s=.8', cast: 'amos@0 amaziahp@150,mad,in=3.95' }, [
    ['God showed him locusts, eating everything that grew. "Please stop!" begged Amos. "Jacob is so small!" And God held back.', 'परमेश्वरले उनलाई उम्रेको सबै कुरा खाइरहेका सलह देखाउनुभयो। "कृपया रोक्नुहोस्!" आमोसले बिन्ती गरे। "याकूब कति सानो छ!" अनि परमेश्वरले रोक्नुभयो।'],
    ['Then he saw a fire that drank up the great deep. He begged again, and again God held back.', 'त्यसपछि उनले गहिरो सागरलाई नै पिउने आगो देखे। उनले फेरि बिन्ती गरे, र परमेश्वरले फेरि रोक्नुभयो।'],
    ['Then he saw a plumb line held against a wall. The wall was crooked, and it would have to come down.', 'त्यसपछि उनले पर्खालमा राखिएको साहुल देखे। पर्खाल बाङ्गो थियो, र त्यो ढल्नैपर्नेथियो।'],
    ['The priest of Bethel sent word to the king. "Amos is plotting against you. The land cannot bear his words."', 'बेथेलका पुजारीले राजालाई खबर पठाए। "आमोसले तपाईंको विरुद्ध षड्यन्त्र गर्दै छ। देशले उसका कुरा सहन सक्दैन।"'],
    ['amaziahp', 'Go home, seer! Earn your bread in Judah. This is the king\'s own temple!', 'घर जा, दर्शी! यहूदामै आफ्नो रोटी कमा। यो राजाकै मन्दिर हो!'],
    ['amos', 'I was no prophet, nor a prophet\'s son. I kept sheep. The LORD took me from behind the flock, and said, "Go."', 'म अगमवक्ता थिइनँ, न त अगमवक्ताको छोरा। म भेडा पाल्थेँ। परमप्रभुले मलाई बगालको पछाडिबाट लिनुभयो, र भन्नुभयो, "जा।"'],
    ['amos', 'You say, "Do not prophesy." So hear this: your land will be shared out by others, and Israel will go away into exile.', 'तपाईं भन्नुहुन्छ, "अगमवाणी नगर।" त्यसैले यो सुन्नुहोस्: तपाईंको भूमि अरूले बाँड्नेछन्, र इस्राएल निर्वासनमा जानेछ।']]);

  scene('8:1-14', 'street', { light: 'day>dark', props: 'basket@150,s=.9 scales@220,y=700,s=.9,in=2.95', cast: 'amos@0 merchant@250,in=2.95' }, [
    ['He saw a basket of ripe summer fruit: the end had come for those who cheated with false scales, and could not wait for the Sabbath to be over, to sell again.', 'उनले पाकेको फलको डालो देखे: झूटा तराजुले ठग्ने, र फेरि बेच्न शबाथ सकिने पर्खन नसक्नेहरूको अन्त आएको थियो।'],
    ['amos', 'The LORD has sworn: I will never forget what they have done. Will not the land shake for this?', 'परमप्रभुले शपथ खानुभएको छ: तिनीहरूले गरेको म कहिल्यै बिर्सनेछैनँ। के यसका निम्ति पृथ्वी हल्लिनेछैन?'],
    ['amos', 'I will turn your feasts into mourning, he says, and make the sun go down at noon.', 'म तिमीहरूका चाडलाई शोकमा बदल्नेछु, उहाँ भन्नुहुन्छ, र मध्याह्नमै घाम अस्ताउन लगाउनेछु।'],
    ['"We can make the measure small, and the price big," they say, "and sell the sweepings with the wheat."', '"हामी नाप सानो, र मोल ठूलो बनाउन सक्छौँ," तिनीहरू भन्छन्, "र गहुँसँग भुस पनि बेच्न सक्छौँ।"'],
    ['lord', 'I will send a famine on the land, not a hunger for bread, but for hearing my words. They will stagger from sea to sea, looking, and not find it.', 'म देशमा अनिकाल पठाउनेछु, रोटीको भोक होइन, तर मेरा वचन सुन्ने भोक। तिनीहरू खोज्दै एउटा समुद्रदेखि अर्कोसम्म लरखराउनेछन्, र भेट्टाउनेछैनन्।']]);

  scene('9:1-15', 'vineyard', { light: 'dark>gold', props: 'tent@220,s=.9,in=3.95 wheat@-240,in=3.95', cast: 'amos@0 folk@130,in=3.95 folkw@-120,in=3.95' }, [
    ['He saw the Lord standing beside the altar. "Strike the tops of the pillars, so that the doorways shake!"', 'उनले प्रभुलाई वेदीको छेउमा उभिएको देखे। "खाँबाका टुप्पामा हान, ताकि ढोकाहरू हल्लिऊन्!"'],
    ['lord', 'Though they dig down to the grave, or climb up to heaven, or hide at the bottom of the sea, my hand will find them.', 'तिनीहरूले चिहानसम्म खने पनि, स्वर्गसम्म उक्ले पनि, वा समुद्रको पिँधमा लुके पनि, मेरो हातले तिनीहरूलाई भेट्टाउनेछ।'],
    ['lord', 'Are you not like the people of Cush to me? Did I not bring the Philistines too from their far land?', 'के तिमीहरू मेरा निम्ति कूशका मानिसहरूजस्तै होइनौ? के पलिश्तीहरूलाई पनि तिनीहरूको टाढाको देशबाट मैले नै ल्याएको होइन र?'],
    ['They would be shaken like grain in a sieve, yet not one good grain would be lost.', 'तिनीहरू चाल्नीमा अन्नझैँ चालिनेछन्, तैपनि एउटै असल दाना हराउनेछैन।'],
    ['lord', 'On that day I will raise up the fallen tent of David. The ploughman will overtake the reaper, and I will plant my people on their own land.', 'त्यस दिन म दाऊदको ढलेको पाल खडा गर्नेछु। जोत्नेले कटनी गर्नेलाई भेट्टाउनेछ, र म मेरा मानिसलाई तिनीहरूकै भूमिमा रोप्नेछु।'],
    ['lord', 'They will build the empty towns again, and plant vineyards, and drink the wine. And they will never again be pulled out of the land I gave them.', 'तिनीहरूले उजाड सहरहरू फेरि बनाउनेछन्, दाखबारी लगाउनेछन्, र दाखमद्य पिउनेछन्। र मैले दिएको भूमिबाट तिनीहरू फेरि कहिल्यै उखेलिनेछैनन्।'], 1]);
});
