/* Ezra. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ zerubbabel: { like: 'man1', name: ['Zerubbabel', 'यरुबाबेल'], mantle: '#3E5E9A' }, jeshua: { like: 'highpriest', name: ['Jeshua', 'येशूअ'] }, haggai: { like: 'prophet', name: ['Haggai', 'हाग्गै'] }, zechariah: { like: 'prophet', name: ['Zechariah', 'जकरिया'], mantle: '#5A6A3A' }, darius: { like: 'king', name: ['King Darius', 'राजा दारा'], mantle: '#3A3A7A' }, artaxerxes: { like: 'king', name: ['King Artaxerxes', 'राजा अर्तासास्त'], mantle: '#6A2E5A' }, ezra: { like: 'scribe', name: ['Ezra', 'एज्रा'] }, shecaniah: { like: 'man4', name: ['Shecaniah', 'शकन्याह'] } });

part('The road home', 'घर फर्कने बाटो', () => {
  scene('1:1-11', 'persia', { light: 'dawn>day', props: 'scroll@-10,y=620,in=2.95,out=4.95 gold@80,y=716,s=.9,in=3.95', cast: 'cyrus@-60 zerubbabel@90,in=3.95 folk@160,in=3.95' }, [
    ['In his first year as king of Babylon, Cyrus sent this word through his whole kingdom. Jeremiah had said it would come.', 'बेबिलोनका राजा भएको पहिलो वर्षमा कोरेसले यो वचन आफ्नो सारा राज्यमा पठाए। यर्मियाले यो आउनेछ भनेका थिए।'],
    ['cyrus', 'The LORD has given me all the kingdoms of the earth. Whoever belongs to his people, let him go up to Jerusalem, and build his house.', 'परमप्रभुले मलाई पृथ्वीका सबै राज्य दिनुभएको छ। जो उहाँका मानिस हुन्, तिनीहरू यरूशलेममा उक्लून्, र उहाँको भवन बनाऊन्।'],
    ['cyrus', 'And let those who stay help them with silver and gold, with goods and with cattle.', 'अनि यहीँ बस्नेहरूले तिनीहरूलाई चाँदी र सुन, सामान र गाईवस्तुले सघाऊन्।'],
    ['He gave back the gold and silver bowls that Nebuchadnezzar had taken: five thousand four hundred of them.', 'नबूकदनेसरले लगेका सुन र चाँदीका भाँडा उनले फिर्ता दिए: पाँच हजार चार सय।'],
    ['Everyone whose spirit God had stirred rose up to go.', 'परमेश्वरले जसको आत्मालाई जगाउनुभएको थियो, ती सबै जान उठे।']]);
  scene('2:1-70', 'wild', { light: 'dawn>gold', props: 'donkey@-260,n=3 camel@330 horse@260,s=.9 crowd@-360,kind=folk,n=12', cast: 'zerubbabel@-60 jeshua@0 folk@90 folkw@140 girl@185 asaph@-130,in=1.95,up priest@230,in=2.95,sad' }, [
    ['Zerubbabel, of the line of David, led them, and Jeshua the priest. Bethlehem, a hundred and twenty-three. Anathoth, a hundred and twenty-eight. Every family is written down.', 'दाऊदको वंशका यरुबाबेलले तिनीहरूको अगुवाइ गरे, र पुजारी येशूअले। बेथलेहेम, एक सय तेईस। अनातोत, एक सय अठाईस। हरेक परिवार लेखिएको छ।'],
    ['Forty-two thousand, three hundred and sixty people. Seven hundred and thirty-six horses, four hundred and thirty-five camels, six thousand, seven hundred and twenty donkeys.', 'बयालीस हजार तीन सय साठी मानिस। सात सय छत्तीस घोडा, चार सय पैँतीस ऊँट, छ हजार सात सय बीस गधा।'],
    ['And two hundred men and women who sang.', 'अनि गाउने दुई सय पुरुष र स्त्री।'],
    ['Some could not find their names in the lists, and had to wait.', 'कसैले सूचीमा आफ्ना नाउँ भेट्टाएनन्, र पर्खनुपर्यो।'],
    ['When they came to the place where the temple had been, the heads of families gave what they could.', 'मन्दिर रहेको ठाउँमा आइपुग्दा, परिवारका मुखियाहरूले सक्ने जति दिए।']]);
  scene('3:1-13', 'ruins', { light: 'dawn>gold', props: 'altar@-180,s=1,fire=1 stones@80,s=.9,in=2.9 trumpet@180,y=560,s=1.1,in=2.9', cast: 'jeshua@-90 zerubbabel@-20 priest@200,in=2.9,up old@110,in=4.9,sad old@160,id=o2,in=4.9,sad boy@20,in=4.9,up' }, [
    ['They were afraid of the people around them, and they built the altar first, there in the ruins.', 'तिनीहरू वरिपरिका मानिसहरूसँग डराउँथे, र तिनीहरूले पहिले भत्केका ढुङ्गाहरूका बीचमा वेदी बनाए।'],
    ['They kept the Feast of Shelters, and sent to Tyre for cedar trees.', 'तिनीहरूले छाप्रो-वासको चाड मनाए, र देवदारुका काठको निम्ति टुरोसमा खबर पठाए।'],
    ['The work was given to the Levites, and everyone from twenty years old stood side by side to see it done.', 'काम लेवीहरूलाई दिइयो, र बीस वर्षभन्दा माथिका सबै त्यो पूरा गर्न सँगसँगै खडा भए।'],
    ['When the foundation of the temple was laid the trumpets sounded, and the people gave a great shout.', 'मन्दिरको जग बसाल्दा तुरही बजे, र मानिसहरू चर्को स्वरले कराए।'],
    ['priest', 'He is good, for his love to Israel lasts for ever!', 'उहाँ भलो हुनुहुन्छ, किनभने इस्राएलप्रति उहाँको प्रेम सदासर्वदा रहन्छ!', 'The singers', 'गायकहरू'],
    ['But the old people, who had seen the first temple, wept aloud. And no one could tell the sound of joy from the sound of weeping.', 'तर पहिलो मन्दिर देखेका वृद्धहरू डाँको छोडेर रोए। अनि आनन्दको आवाज कुन हो, रुवाइको आवाज कुन हो, कसैले छुट्ट्याउन सकेन।']]);
  scene('4:1-24', 'persia', { light: 'dusk>dark', props: 'scroll@20,y=620', cast: 'artaxerxes@90,mad scribe@-50 messenger@-120' }, [
    ['Their neighbours offered to help build, and were refused. So they turned against them, and paid men to trouble them.', 'छिमेकीहरूले बनाउन सघाउने प्रस्ताव गरे, र त्यो अस्वीकार गरियो। त्यसैले तिनीहरू विरोधी भए, र उनीहरूलाई दुःख दिन मानिसहरूलाई पैसा दिए।'],
    ['"Let us build with you," they had said, "for we seek your God too." "You have no part in this," said Zerubbabel.', '"हामी पनि तिमीहरूसँगै बनाऔँ," तिनीहरूले भनेका थिए, "किनभने हामी पनि तिमीहरूका परमेश्वरको खोजी गर्छौँ।" "यसमा तिमीहरूको भाग छैन," यरुबाबेलले भने।'],
    ['The letters went back and forth, year after year, from one king of Persia to the next.', 'फारसका एक राजादेखि अर्कोसम्म, वर्षौँवर्ष चिठीहरू आउने-जाने गरिरहे।'],
    ['They wrote to the king of Persia, "This has always been a rebel city. If its walls are built it will pay you no more tax."', 'तिनीहरूले फारसका राजालाई लेखे, "यो सधैँ बागी सहर हो। यसका पर्खाल बने भने यसले तपाईंलाई फेरि कर तिर्नेछैन।"'],
    ['The king ordered the work to stop, and it stopped for years.', 'राजाले काम रोक्न आज्ञा दिए, र त्यो वर्षौँ रोकियो।'],
    ['artaxerxes', 'I had the records searched. It is true: there have been mighty kings in Jerusalem, and rebellion. Let it not be built until I give the word.', 'मैले अभिलेख खोज्न लगाएँ। यो साँचो हो: यरूशलेममा शक्तिशाली राजाहरू र विद्रोह भएका थिए। मैले आज्ञा नदिउन्जेल त्यो नबनाइयोस्।']]);
});

part('The house is finished', 'भवन तयार भयो', () => {
  scene('5:1-17', 'temple', { light: 'dawn>gold', props: 'stones@-230,s=1', cast: 'haggai@-120,up zechariah@-60,up zerubbabel@30 jeshua@90 man5@190,in=0.95' }, [
    ['Then the prophets Haggai and Zechariah stood up, and told them to begin again.', 'त्यसपछि अगमवक्ता हाग्गै र जकरिया उठे, र फेरि सुरु गर भने।'],
    ['"Who gave you leave to build?" asked the governor. "We are the servants of the God of heaven and earth," they said, "and King Cyrus gave it."', '"तिमीहरूलाई बनाउन कसले अनुमति दियो?" शासकले सोधे। "हामी स्वर्ग र पृथ्वीका परमेश्वरका दास हौँ," तिनीहरूले भने, "र राजा कोरेसले दिनुभएको हो।"'],
    ['"What are the names of the men who are building?" he asked, and wrote them down.', '"भवन बनाउनेहरूका नाम के-के हुन्?" उनले सोधे, र लेखे।'],
    ['The eye of their God was on the elders, and the work was not stopped while the letter went to the king.', 'तिनीहरूका परमेश्वरको आँखा धर्मगुरुहरूमाथि थियो, र चिठी राजाकहाँ जाँदा काम रोकिएन।'],
    ['"Our fathers made God angry," they told him, "and he gave us to Babylon. But Cyrus sent us home with the golden bowls in our hands."', '"हाम्रा पुर्खाले परमेश्वरलाई रिस उठाए," तिनीहरूले उनलाई भने, "र उहाँले हामीलाई बेबिलोनको हातमा दिनुभयो। तर कोरेसले सुनका कचौरा हातमा दिएर हामीलाई घर पठाए।"']]);
  scene('6:1-22', 'temple', { light: 'day>gold', props: 'scroll@80,y=620,in=0.95,out=3.95 altar@-240,s=.9,fire=1,in=3.95 lamb@180,n=3,in=4.95,y=712', cast: 'darius@120,out=3.95 scribe@20,in=0.95,out=3.95 zerubbabel@-30,in=3.95 jeshua@30,in=3.95 folk@110,in=3.95,up folkw@160,in=3.95,up' }, [
    ['King Darius had the old records searched, far away in the palace at Ecbatana.', 'राजा दाराले टाढा अहमताको दरबारमा पुराना अभिलेख खोज्न लगाए।'],
    ['And there was the scroll, with the word of Cyrus, and even the height of the walls.', 'अनि त्यहाँ मुट्ठो थियो, कोरेसको वचनसहित, र पर्खालको उचाइ समेत।'],
    ['darius', 'Let them alone. Pay for it from the royal money, and give them bulls, wheat, salt, wine and oil, day by day, and let them pray for the king\'s life.', 'तिनीहरूलाई छोडिदेओ। राजकीय पैसाबाट यसको खर्च तिर, र तिनीहरूलाई दिनदिनै साँढे, गहुँ, नुन, दाखमद्य र तेल देओ, र तिनीहरूले राजाको जीवनका निम्ति प्रार्थना गरून्।'],
    ['darius', 'If anyone changes this order, let a beam be pulled out of his own house, and let him be hung on it.', 'कसैले यो आज्ञा बदल्यो भने, उसकै घरबाट एउटा दलिन निकालियोस्, र उसलाई त्यसैमा झुन्ड्याइयोस्।'],
    ['The house was finished, twenty-one years after they came home, and they dedicated it with joy.', 'घर फर्केको एक्काइस वर्षपछि भवन तयार भयो, र तिनीहरूले आनन्दसाथ त्यो समर्पण गरे।'],
    ['And they kept the Passover, with everyone who had turned to the LORD.', 'अनि तिनीहरूले, परमप्रभुतिर फर्केका सबैसँग, निस्तार-चाड मनाए।'], .6]);
});

part('Ezra and the long road', 'एज्रा र लामो बाटो', () => {
  scene('7:1-28', 'river', { light: 'dusk>dawn', props: 'scroll@20,y=620,in=1.95', cast: 'artaxerxes@80 ezra@-60' }, [
    ['Nearly sixty years went by. Then Ezra came, a scribe of Aaron\'s line, who had set his heart to study the law, and to do it, and to teach it.', 'झन्डै साठी वर्ष बिते। त्यसपछि हारूनको वंशका शास्त्री एज्रा आए, जसले व्यवस्था पढ्न, पालन गर्न र सिकाउन मन लगाएका थिए।'],
    ['He left Babylon on the first day of the first month, and came to Jerusalem on the first day of the fifth.', 'उनी पहिलो महिनाको पहिलो दिन बेबिलोनबाट हिँडे, र पाँचौँ महिनाको पहिलो दिन यरूशलेम आइपुगे।'],
    ['artaxerxes', 'Whoever wishes may go with you. Take this silver and gold for your God. And choose judges, and teach those who do not know.', 'जान चाहने तिमीसँग जाऊन्। यो चाँदी र सुन आफ्ना परमेश्वरका निम्ति लैजाऊ। अनि न्यायाधीशहरू छान, र नजान्नेहरूलाई सिकाऊ।'],
    ['artaxerxes', 'And no one is to take any tax from the priests, the singers or the servants of this house of God.', 'र परमेश्वरको यस भवनका पुजारी, गायक वा सेवकहरूबाट कसैले कुनै कर नलियोस्।'],
    ['ezra', 'Blessed be the LORD, who put this in the king\'s heart! I took courage, for his hand was on me.', 'यो कुरा राजाको हृदयमा हाल्नुहुने परमप्रभु धन्य होऊन्! उहाँको हात ममाथि भएकाले मैले साहस गरेँ।']]);
  scene('8:1-36', 'river', { light: 'dusk>dawn', props: 'tent@300,s=.9 gold@120,y=716,s=.9,in=2.95', cast: 'ezra@-20 levite@-110,in=0.95 levite@90,in=2.95 levite@150,id=l3,in=2.95 folk@-180,pray' }, [
    ['They camped three days by the river Ahava, and Ezra looked them over, and found no Levites.', 'तिनीहरूले अहवा नदीको छेउमा तीन दिन छाउनी लगाए, र एज्राले तिनीहरूलाई हेरे, र लेवीहरू भेट्टाएनन्।'],
    ['He sent for some, and thirty-eight came, and two hundred and twenty helpers.', 'उनले तिनलाई बोलाउन पठाए, र अठतीस जना आए, र दुई सय बीस सहयोगी।'],
    ['ezra', 'I was ashamed to ask the king for soldiers, for we had told him that the hand of our God is on all who seek him. So we fasted, and asked God.', 'राजासँग सिपाही माग्न मलाई लाज लाग्यो, किनभने हाम्रा परमेश्वरको हात उहाँलाई खोज्ने सबैमाथि छ भनी हामीले उनलाई भनेका थियौँ। यसैले हामीले उपवास बस्यौँ, र परमेश्वरसँग माग्यौँ।'],
    ['He weighed the silver and gold into the hands of twelve priests. They carried it for four months on a dangerous road.', 'उनले चाँदी र सुन तौलेर बाह्र पुजारीको हातमा दिए। तिनीहरूले खतरनाक बाटोमा चार महिना त्यो बोके।'],
    ['ezra', 'You are holy to the LORD, and so are these bowls. Watch over them, until you weigh them out in Jerusalem.', 'तिमीहरू परमप्रभुका निम्ति पवित्र छौ, र यी बटुकाहरू पनि। यरूशलेममा नजोखेसम्म यिनको रक्षा गर।'],
    ['In Jerusalem it was weighed again, and nothing was missing.', 'यरूशलेममा त्यो फेरि तौलियो, र केही हराएको थिएन।']]);
  scene('9:1-15', 'temple', { light: 'dusk>storm', rain: 1, props: 'altar@-240,s=.9,fire=1,in=0.95', cast: 'ezra@-20,kneel,pray folk@120,sad' }, [
    ['Then they told him that many had married women of the peoples around them, and followed their customs. Ezra tore his cloak, pulled his hair, and sat stunned until evening.', 'त्यसपछि तिनीहरूले उनलाई धेरैले वरिपरिका जातिका स्त्रीलाई विवाह गरेका र तिनीहरूको चलनमा लागेका छन् भनी बताए। एज्राले आफ्नो खास्टो च्याते, कपाल लुछे, र साँझसम्म स्तब्ध भई बसे।'],
    ['ezra', 'My God, I am ashamed to lift my face to you. Our guilt has grown up to the heavens.', 'हे मेरा परमेश्वर, तपाईंतिर मुख उठाउन मलाई लाज लाग्छ। हाम्रो दोष आकाशसम्मै बढेको छ।'],
    ['ezra', 'For a little moment you have been kind. You left us a few, and gave us a nail to hang on in your holy place. And now, what can we say?', 'एक छिनका निम्ति तपाईं दयालु हुनुभयो। तपाईंले हामीमध्ये केहीलाई बचाउनुभयो, र आफ्नो पवित्र ठाउँमा हामीलाई एउटा किला दिनुभयो। अब हामी के भन्न सक्छौँ?'],
    ['ezra', 'You have punished us less than we deserved, and left us this little remnant. Here we are before you in our guilt. No one can stand before you.', 'तपाईंले हामीलाई हाम्रो पापभन्दा कम दण्ड दिनुभयो, र यो सानो अवशेष छोडिदिनुभयो। हेर्नुहोस्, हामी आफ्नो दोषमा तपाईंको सामु छौँ। तपाईंको सामु कोही खडा हुन सक्दैन।']]);
  scene('10:1-44', 'temple', { light: 'storm>dark', rain: 1, props: 'crowd@340,kind=folk,n=16,in=1.95', cast: 'ezra@-20 shecaniah@80 woman3@180,in=5.95,sad,mv=7>8.5:330 boy@220,in=5.95,sad,mv=7>8.5:370' }, [
    ['shecaniah', 'We have broken faith. But even now there is hope for Israel. Get up, for this is your task, and we will stand with you.', 'हामी अविश्वासी भयौँ। तर अझै पनि इस्राएलका निम्ति आशा छ। उठ्नुहोस्, किनभने यो तपाईंको काम हो, र हामी तपाईंसँग उभिनेछौँ।'],
    ['Ezra ate no bread and drank no water that night, for he was mourning.', 'त्यस रात एज्राले न रोटी खाए न पानी पिए, किनभने उनी शोकमा थिए।'],
    ['Everyone was called to Jerusalem within three days. They sat in the square, trembling, because of the matter and because of the heavy rain.', 'सबैलाई तीन दिनभित्र यरूशलेममा बोलाइयो। तिनीहरू त्यस कुराले र भारी वर्षाले काम्दै चोकमा बसे।'],
    ['ezra', 'You have broken faith. Now tell the truth before the LORD, and do what he wants.', 'तिमीहरूले विश्वासघात गरेका छौ। अब परमप्रभुको सामु सत्य स्वीकार गर, र उहाँको इच्छा पूरा गर।'],
    ['"It is too much for one day," they said, "and we cannot stand out here in the rain." Judges were set, and it took three months.', '"यो एक दिनको काम होइन," तिनीहरूले भने, "र हामी यहाँ पानीमा उभिन सक्दैनौँ।" न्यायाधीशहरू तोकिए, र तीन महिना लाग्यो।'],
    ['And they agreed to send away those wives, and the children too.', 'अनि तिनीहरू ती पत्नीहरू र सन्तानलाई पनि पठाउन सहमत भए।'],
    ['It is a painful ending. The Bible leaves it there, with a list of names, and does not tell us what became of the women.', 'यो पीडादायी अन्त्य हो। बाइबलले यो नाउँको सूचीसँग त्यहीँ छोड्छ, र ती स्त्रीहरूको के भयो भनी हामीलाई भन्दैन।'], 1]);
});
