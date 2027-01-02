/* 1 Samuel. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ davidy: { like: 'man3', name: ['David', 'दाऊद'], beard: null, hat: 'none', hair: '#9A4E2A', mantle: '#3E62A8' }, hannah: { like: 'woman2', name: ['Hannah', 'हन्ना'] }, peninnah: { like: 'woman3', name: ['Peninnah', 'पनिन्ना'] }, elkanah: { like: 'man1', name: ['Elkanah', 'एल्काना'] }, eli: { like: 'old', name: ['Eli', 'एली'], mantle: '#F4EEE0', hat: 'turban', hc: '#FFFFFF' }, hophni: { like: 'priest', name: ['Hophni', 'होप्नी'] }, jesse: { like: 'old', name: ['Jesse', 'यिशै'] }, eliab: { like: 'israelite', name: ['Eliab', 'एलीआब'] }, goliath: { like: 'philistine', name: ['Goliath', 'गोल्यत'], s: 1.62 }, michal: { like: 'woman1', name: ['Michal', 'मीकल'] }, ahimelech: { like: 'priest', name: ['Ahimelech', 'अहीमेलेक'] }, doeg: { like: 'man5', name: ['Doeg', 'दोएग'] }, nabal: { like: 'merchant', name: ['Nabal', 'नाबाल'] }, abigail: { like: 'woman4', name: ['Abigail', 'अबीगेल'] }, abishai: { like: 'israelite', name: ['Abishai', 'अबीशै'], mantle: '#4E6E4A' }, achish: { like: 'king', name: ['King Achish', 'राजा आकीश'], mantle: '#5A3E8A' }, medium: { like: 'oldwoman', name: ['The woman of Endor', 'एन-दोरकी स्त्री'], mantle: '#3E3450' }, ghost: { like: 'old', name: ['Samuel', 'शमूएल'], mantle: '#C8D4E8', cloth: '#E4ECF8' } });

part('The boy who heard his name', 'आफ्नो नाउँ सुन्ने बालक', () => {
  scene('1:1-20', 'tabernacle', { light: 'dusk>dawn', props: 'table@150,s=.8,out=2.9', cast: 'hannah@-20,sad,out=2.9 elkanah@70,out=2.9 peninnah@190,out=2.9 girl@240,out=2.9 boy@285,out=2.9 hannah@-20,id=h2,in=3,pray eli@110,in=3' }, [
    ['A man named Elkanah had two wives. Peninnah had children, and Hannah had none.', 'एल्काना नाउँ गरेका एक जना मानिसका दुई पत्नी थिए। पनिन्नाका सन्तान थिए, र हन्नाका थिएनन्।'],
    ['Every year they went up to Shiloh, and every year Peninnah mocked her until she wept and could not eat. "Hannah," said her husband, "am I not better to you than ten sons?"', 'हरेक वर्ष तिनीहरू शीलो जान्थे, र हरेक वर्ष पनिन्नाले उनलाई खिसी गर्थिन्, उनी रुन्थिन् र खान सक्दिनथिन्। "हन्ना," उनका पतिले भने, "के म तिम्रो निम्ति दश छोराभन्दा असल छैनँ र?"'],
    ['peninnah', 'Where are your children, Hannah?', 'तिम्रा छोराछोरी कहाँ छन्, हन्ना?'],
    ['hannah', 'LORD of hosts, if you will look at my sorrow and give me a son, I will give him to you for all his life.', 'हे सर्वशक्तिमान् परमप्रभु, मेरो दुःख हेरेर मलाई एउटा छोरो दिनुभयो भने म उसलाई जीवनभर तपाईंलाई नै दिनेछु।'],
    ['hannah', 'No razor shall touch his head.', 'उसको शिरमा छुरा कहिल्यै लाग्नेछैन।'],
    ['Her lips moved, but there was no sound, and old Eli the priest thought she was drunk.', 'उनका ओठ चल्थे, तर आवाज थिएन, र वृद्ध पुजारी एलीले उनलाई मातेकी ठाने।'],
    ['eli', 'How long will you be drunk? Put away your wine.', 'तिमी कहिलेसम्म मातिरहन्छ्यौ? आफ्नो दाखमद्य हटाऊ।'],
    ['hannah', 'No, my lord. I am a woman in deep sorrow. I have been pouring out my soul to the LORD.', 'होइन, मेरा मालिक। म ज्यादै दुःखी स्त्री हुँ। म परमप्रभुको सामु आफ्नो मन खन्याइरहेकी छु।'],
    ['eli', 'Go in peace, and may God give you what you have asked.', 'शान्तिसँग जाऊ, र तिमीले मागेको कुरा परमेश्वरले तिमीलाई दिऊन्।'],
    ['And she had a son, and called him Samuel. "I asked the LORD for him," she said.', 'अनि उनको एउटा छोरो भयो, र उनले उसको नाउँ शमूएल राखिन्। "मैले उसलाई परमप्रभुसँग मागेकी थिएँ," उनले भनिन्।']]);
  scene('1:21-28,2:1-11', 'tabernacle', { light: 'day>gold', props: 'altar@-240,s=1,fire=1', cast: 'hannah@-40 samuelb@20,s=.8 eli@110' }, [
    ['When he was weaned she brought him to Shiloh, and gave him to the LORD.', 'उसले दूध छोडेपछि उनले उसलाई शीलोमा ल्याइन्, र परमप्रभुलाई अर्पण गरिन्।'],
    ['hannah', 'My lord, I am the woman who stood here beside you, praying. This is the child I prayed for.', 'मेरा मालिक, यहाँ तपाईंको छेउमा उभिएर प्रार्थना गर्ने स्त्री म नै हुँ। मैले प्रार्थना गरेको बालक यही हो।'],
    ['hannah', 'My heart rejoices in the LORD! He lifts the poor out of the dust. He feeds the hungry, and the childless woman has seven.', 'मेरो हृदय परमप्रभुमा रमाउँछ! उहाँले गरिबलाई धूलोबाट उठाउनुहुन्छ। उहाँले भोकालाई अघाउनुहुन्छ, र सन्तान नहुनेका सात सन्तान हुन्छन्।'],
    ['hannah', 'He makes poor and makes rich. He breaks the bows of the strong, and guards the feet of his faithful ones.', 'उहाँले गरिब बनाउनुहुन्छ र धनी बनाउनुहुन्छ। उहाँले बलियाहरूका धनु भाँच्नुहुन्छ, र आफ्ना विश्वासीहरूका पाइला रक्षा गर्नुहुन्छ।'],
    ['Long after, Mary of Nazareth would sing a song much like hers.', 'धेरै पछि, नासरतकी मरियमले उनको जस्तै गीत गाउनेथिइन्।']]);
  scene('2:12-36', 'tabernacle', { light: 'gold>dusk', props: 'altar@-240,s=1,fire=1', cast: 'hophni@-170 hophni@-110,id=ph folk@-50,sad,out=4.95 eli@110 samuelb@30,s=.85,in=1.95 prophet@200,in=5.95' }, [
    ['Eli\'s own sons, Hophni and Phinehas, were priests and wicked men. They stuck a fork in the pot and took the meat they wanted, before God had his share.', 'एलीका आफ्नै छोरा, होप्नी र पीनहास, पुजारी थिए र दुष्ट मानिसहरू थिए। तिनीहरूले भाँडोमा काँटा रोपेर, परमेश्वरको भागअगि नै, आफूले चाहेको मासु लिन्थे।'],
    ['"Let the fat be burned first," people said. "No. Give it now, or I will take it by force."', '"पहिले बोसो जलाइयोस्," मानिसहरू भन्थे। "होइन। अहिल्यै दे, नत्र म जबरजस्ती लिनेछु।"'],
    ['Each year Hannah made Samuel a little robe, and brought it to him. God gave her three more sons and two daughters. And the boy grew up before the LORD.', 'हरेक वर्ष हन्नाहले शमूएलका निम्ति सानो पोशाक बनाइन्, र ल्याइदिइन्। परमेश्वरले उनलाई अरू तीन छोरा र दुई छोरी दिनुभयो। अनि बालक परमप्रभुको सामु हुर्के।'],
    ['eli', 'Why do you do these things, my sons? If a man sins against God, who will speak for him?', 'मेरा छोराहरू, तिमीहरू किन यस्ता काम गर्छौ? मानिसले परमेश्वरको विरुद्ध पाप गर्यो भने, उसका निम्ति कसले बोल्ने?'],
    ['eli', 'I hear of it from everyone. It is not a good report, my sons.', 'म यो सबैबाट सुन्छु। यो राम्रो कुरा होइन, मेरा छोरा हो।'],
    ['They would not listen to him. They even lay with the women who served at the door of the tent.', 'तिनीहरूले उनको कुरा सुनेनन्। तिनीहरू पालको ढोकामा सेवा गर्ने स्त्रीहरूसँग पनि सुत्थे।'],
    ['A man of God came to Eli. "You honour your sons more than God. Both will die on the same day. And God will raise up a faithful priest."', 'परमेश्वरका एक जना मानिस एलीकहाँ आए। "तिमीले परमेश्वरलाई भन्दा आफ्ना छोराहरूलाई बढी आदर गर्छौ। दुवै एकै दिन मर्नेछन्। अनि परमेश्वरले एक विश्वासी पुजारी खडा गर्नुहुनेछ।"']]);
  scene('3:1-21', 'tentin', { light: 'night>dawn', props: 'lamp@-180,y=620 covenant@-280,s=.8 blanket@40,y=712,s=.8,out=6.9 light@40,in=4.9,out=6,s=1.2', cast: 'samuelb@40,s=.95 eli@200' }, [
    ['In those days a word from the LORD was rare. Eli\'s eyes had grown dim, and he could not see.', 'ती दिनमा परमप्रभुको वचन दुर्लभ थियो। एलीका आँखा धमिला भएका थिए, र उनी देख्न सक्दैनथे।'],
    ['One night, before the lamp of God had gone out, the boy Samuel was lying near the ark. Someone called his name.', 'एक रात, परमेश्वरको बत्ती निभ्नुअगि, बालक शमूएल सन्दुकको नजिकै सुतिरहेका थिए। कसैले उनको नाउँ बोलायो।'],
    ['samuelb', 'Here I am! You called me.', 'म यहीँ छु! तपाईंले मलाई बोलाउनुभयो।'],
    ['samuelb', 'You called me. Here I am.', 'तपाईंले मलाई बोलाउनुभयो। म यहाँ छु।'],
    ['"I did not call," said Eli. "Go back to sleep." It happened again, and a third time. Then Eli understood. "If he calls you, say: Speak, LORD, for your servant is listening."', '"मैले बोलाएको होइन," एलीले भने। "फेरि सुत।" फेरि त्यस्तै भयो, र तेस्रो पटक पनि। तब एलीले बुझे। "उहाँले बोलाउनुभयो भने भन्नू: बोल्नुहोस् परमप्रभु, किनकि तपाईंको दासले सुनिरहेको छ।"'],
    ['lord', 'Samuel! Samuel!', 'शमूएल! शमूएल!'],
    ['samuelb', 'Speak, for your servant is listening.', 'बोल्नुहोस्, किनकि तपाईंको दासले सुनिरहेको छ।'],
    ['The news was hard: the house of Eli would fall. In the morning Samuel was afraid to tell him. "He is the LORD," said Eli. "Let him do what seems good to him." And all Israel knew that Samuel was a prophet.', 'खबर कठिन थियो: एलीको घराना ढल्नेछ। बिहान शमूएल उनलाई भन्न डराए। "उहाँ परमप्रभु हुनुहुन्छ," एलीले भने। "उहाँलाई जे असल लाग्छ, त्यही गर्नुहोस्।" अनि शमूएल अगमवक्ता हुन् भनी सारा इस्राएलले जान्यो।']]);
});

part('The ark is taken', 'सन्दुक कब्जामा', () => {
  scene('4:1-22', 'battle', { light: 'storm>dark', enemy: 'philistine', us: 'israel', props: 'covenant@-60,s=.9,in=0.95,out=3', cast: 'hophni@-130,in=0.95,out=3 hophni@20,id=ph,in=0.95,out=3 eli@40,in=4.9,sad messenger@-60,in=4.9,sad', }, [
    ['Israel lost a battle to the Philistines. "Let us bring the ark," they said, "and it will save us." And Hophni and Phinehas came with it.', 'इस्राएलले पलिश्तीहरूसँगको युद्ध हार्यो। "सन्दुक ल्याऔँ," तिनीहरूले भने, "र त्यसले हामीलाई बचाउनेछ।" अनि होप्नी र पीनहास त्यससँगै आए।'],
    ['When the ark came into the camp, all Israel shouted so loudly that the ground shook. "A god has come into their camp!" said the Philistines. "Be men, and fight!"', 'सन्दुक छाउनीमा आउँदा, सारा इस्राएल यति ठूलो सोरमा करायो कि जमिन थर्क्यो। "तिनीहरूको छाउनीमा देवता आएका छन्!" पलिश्तीहरूले भने। "मर्द बन, र लड!"'],
    ['Thirty thousand men fell. Eli\'s two sons were killed.', 'तीस हजार पुरुष मारिए। एलीका दुवै छोरा मारिए।'],
    ['And the ark of God was taken.', 'अनि परमेश्वरको सन्दुक खोसियो।'],
    ['A man ran all the way from the battle to Shiloh, with torn clothes and dust on his head. Old Eli sat by the road, listening.', 'एक जना मानिस लुगा च्यातेर, टाउकोमा धूलो हालेर युद्धबाट शीलोसम्म दौड्यो। बूढा एली बाटो छेउमा कान थापेर बसेका थिए।'],
    ['Eli was ninety-eight, and blind. When he heard that the ark was gone he fell backward from his seat, and died.', 'एली अन्ठानब्बे वर्षका र अन्धा थिए। सन्दुक गयो भन्ने सुनेर उनी आसनबाट पछाडि ढले, र मरे।'],
    ['His daughter-in-law died giving birth that day. She named the child Ichabod. "The glory has left Israel."', 'त्यसै दिन उनकी बुहारी बच्चा जन्माउँदा मरिन्। उनले बालकको नाउँ ईकाबोद राखिन्। "इस्राएलबाट महिमा गएको छ।"']]);
  scene('5:1-12', 'temple', { light: 'dark>day', props: 'idol@90,s=1.4,out=2 stones@90,s=.9,in=2 covenant@-120,s=1', cast: 'philistine@240 philistine@300,id=p2' }, [
    ['The Philistines put the ark in the temple of their god Dagon. In the morning Dagon lay on his face before it.', 'पलिश्तीहरूले सन्दुक आफ्नो देवता दागोनको मन्दिरमा राखे। बिहान दागोन त्यसको सामु घोप्टो परेको थियो।'],
    ['"We must not keep the ark of the God of Israel," they said. Ashdod sent it to Gath, and Gath to Ekron.', '"हामीले इस्राएलका परमेश्वरको सन्दुक राख्नु हुँदैन," तिनीहरूले भने। अश्दोदले त्यो गातमा, र गातले एक्रोनमा पठायो।'],
    ['They set him up again. The next morning his head and hands were broken off.', 'तिनीहरूले त्यसलाई फेरि उभ्याए। भोलिपल्ट बिहान त्यसको टाउको र हात भाँचिएका थिए।'],
    ['Then sickness came, and mice, and they sent the ark from city to city, for no one dared keep it.', 'त्यसपछि रोग आयो, र मुसाहरू आए, र तिनीहरूले सन्दुक सहर-सहर पठाए, किनकि कसैले त्यो राख्ने आँट गरेन।'],
    ['"They have brought it here to kill us!" cried the people of Ekron.', '"तिनीहरूले हामीलाई मार्न यो यहाँ ल्याएका हुन्!" एक्रोनका मानिसहरू कराए।']]);
  scene('6:1-21', 'farm', { light: 'day>gold', props: 'cart@-30,mv=2.95>4:80,s=1 covenant@-30,y=668,s=.6,mv=2.95>4:80 cow@120,mv=2.95>4:230,n=2', cast: 'philistine@200,out=2.95 man1@-240,up,in=3.95 woman1@-290,up,in=3.95' }, [
    ['"How shall we send it home?" the Philistines asked their priests. "With a gift," they said. "Five golden mice and five golden sores, one for each of your cities."', '"हामी यो कसरी फर्काऔँ?" पलिश्तीहरूले आफ्ना पुजारीहरूलाई सोधे। "भेटीसँग," तिनीहरूले भने। "सुनका पाँच मुसा र सुनका पाँच गिर्खा, तपाईंहरूका हरेक सहरका निम्ति एउटा।"'],
    ['"Do not make your hearts hard, as Pharaoh did," the priests added. "If the cows go straight to Israel, it was the LORD who hurt us."', '"फारोले झैँ मन कठोर नबनाउनुहोस्," पुजारीहरूले थपे। "गाईहरू सिधै इस्राएलतिर गए भने, हामीलाई दुःख दिनुहुने परमप्रभु नै हुनुहुन्थ्यो।"'],
    ['After seven months they put it on a new cart with two cows and let them go where they liked. The cows went straight down the road to Israel, lowing as they went.', 'सात महिनापछि तिनीहरूले त्यो नयाँ गाडामा राखे, दुई गाई नारे, र जता मन लाग्छ जान दिए। गाईहरू कराउँदै सिधै इस्राएलको बाटो लागे।'],
    ['The harvesters at Beth Shemesh looked up, and were glad. But some of them looked into the ark, and died, and so it was taken to Kiriath Jearim.', 'बेथ-शेमेशका कटनी गर्नेहरूले हेरे, र खुसी भए। तर कतिले सन्दुकभित्र हेरे, र मरे, त्यसैले त्यो किर्यत-यारीममा लगियो।']]);
  scene('7:1-17', 'hills', { light: 'dusk>gold', props: 'altar@-220,s=.9,fire=1 lightning@220,in=2.95,out=3.95 rock@90,s=.6,in=3.95', cast: 'samuel@-20,up folk@-130,pray folkw@-190,pray' }, [
    ['For twenty years the ark stayed at Kiriath Jearim, in the house of Abinadab, and the people longed for the LORD.', 'बीस वर्षसम्म सन्दुक किर्यत-यारीममा, अबीनादाबको घरमा रह्यो, र मानिसहरूले परमप्रभुको चाहना गरे।'],
    ['samuel', 'If you are coming back to God with all your hearts, put away the foreign gods, and serve him only.', 'सारा हृदयले परमेश्वरकहाँ फर्कँदै छौ भने, विदेशी देवताहरूलाई हटाओ, र उहाँको मात्र सेवा गर।'],
    ['They gathered at Mizpah, poured out water, and fasted. "We have sinned," they said.', 'तिनीहरू मिस्पामा भेला भए, पानी खन्याए, र उपवास बसे। "हामीले पाप गर्यौँ," तिनीहरूले भने।'],
    ['The Philistines heard, and came up against them. Samuel cried to the LORD, and the LORD thundered with a great voice, and they fled.', 'पलिश्तीहरूले सुने, र तिनीहरूको विरुद्धमा आए। शमूएलले परमप्रभुलाई पुकारे, र परमप्रभु ठूलो आवाजमा गर्जनुभयो, र तिनीहरू भागे।'],
    ['samuel', 'Ebenezer, the stone of help! The LORD has helped us this far.', 'एबेनेजेर, सहायताको ढुङ्गा! परमप्रभुले हामीलाई यहाँसम्म सहायता गर्नुभएको छ।'],
    ['All his life he went from town to town as judge, to Bethel, Gilgal and Mizpah, and always home to Ramah.', 'जीवनभर उनी न्यायकर्ता भई नगर-नगर गए, बेथेल, गिलगाल र मिस्पा, र सधैँ रामामा घर फर्के।'], .6]);
});

part('Give us a king', 'हामीलाई राजा दिनुहोस्', () => {
  scene('8:1-22', 'town', { light: 'day>dusk', cast: 'samuel@-40 elder@80 elder@140 man1@200' }, [
    ['Samuel grew old, and his sons took bribes. The elders came to him.', 'शमूएल वृद्ध भए, र उनका छोराहरूले घूस खाए। धर्मगुरुहरू उनीकहाँ आए।'],
    ['elder', 'Give us a king to lead us, like all the other nations.', 'अरू सबै जातिझैँ हाम्रो अगुवाइ गर्न हामीलाई एउटा राजा दिनुहोस्।'],
    ['lord', 'It is not you they have turned away. It is me. Warn them, and then give them what they ask.', 'तिनीहरूले तँलाई होइन, मलाई त्यागेका हुन्। तिनीहरूलाई चेतावनी दे, र त्यसपछि तिनीहरूले मागेको कुरा दे।'],
    ['samuel', 'A king will take your sons for his chariots and your daughters for his kitchen. He will take the best of your fields and a tenth of your flocks, and you will cry out because of him.', 'राजाले तिमीहरूका छोराहरूलाई आफ्ना रथमा, र छोरीहरूलाई आफ्नो भान्सामा लगाउनेछ। उसले तिमीहरूका असल खेत र बगालको दशांश लिनेछ, र तिमीहरू त्यसको कारण पुकार्नेछौ।'],
    ['samuel', 'He will make your sons plough his fields and forge his weapons. Your daughters will be his cooks and bakers. And you yourselves will be his slaves.', 'उसले तिमीहरूका छोराहरूलाई आफ्ना खेत जोत्न र हतियार बनाउन लगाउनेछ। छोरीहरू उसका भान्से र रोटी पकाउने हुनेछन्। र तिमीहरू आफैँ उसका दास हुनेछौ।'],
    ['"No!" they said. "We want a king!"', '"होइन!" तिनीहरूले भने। "हामीलाई राजा चाहिन्छ!"'],
    ['lord', 'Listen to them, and make them a king.', 'तिनीहरूको कुरा सुन्, र तिनीहरूलाई राजा बनाइदे।']]);
  scene('9:1-27,10:1-16', 'hills', { light: 'dawn>gold', props: 'donkey@-260,n=2,out=2 jar@60,y=640,s=.5,in=7,out=8.9 harp@220,s=.7,in=8.9', cast: 'sauly@-40 servant@-110,out=7 samuel@90,in=2,out=8.9 prophet@150,in=8.9,up prophet@290,id=p2,in=8.9,up' }, [
    ['There was a young man of Benjamin named Saul, a head taller than anyone in Israel. His father\'s donkeys were lost, and he walked for three days looking for them.', 'बेन्यामीन कुलमा शाऊल नाउँ गरेका एक जवान थिए, जो इस्राएलमा सबैभन्दा टाउकोभरि अग्ला थिए। उनका बुबाका गधाहरू हराए, र उनी तीन दिनसम्म खोज्दै हिँडे।'],
    ['sauly', 'Let us go home, or my father will stop worrying about the donkeys and begin to worry about us.', 'घर जाऔँ, नत्र मेरो बुबाले गधाको चिन्ता छोडेर हाम्रो चिन्ता गर्न थाल्नुहुनेछ।'],
    ['"There is a man of God in this town," said his servant. "Let us ask him." The day before, the LORD had told Samuel that this man was coming.', '"यस सहरमा परमेश्वरका एक जना जन छन्," उनको सेवकले भन्यो। "उनलाई सोधौँ।" अघिल्लो दिन नै परमप्रभुले शमूएललाई यी मानिस आउँदै छन् भनी बताउनुभएको थियो।'],
    ['Saul met him at the gate. "Please tell me where the seer\'s house is."', 'शाऊलले उनलाई ढोकामा भेटे। "दर्शीको घर कहाँ छ, कृपया भन्नुहोस्।"'],
    ['samuel', 'Do not worry about the donkeys. They are found. All that Israel longs for, is it not for you?', 'गधाहरूको चिन्ता नगर। ती भेटिए। इस्राएलले चाहेको सबै कुरा, के त्यो तिम्रो निम्ति होइन र?'],
    ['sauly', 'I am from the smallest tribe, and my family is the least in it. Why do you say this to me?', 'म सबैभन्दा सानो कुलको हुँ, र मेरो परिवार त्यसमा सबैभन्दा सानो छ। तपाईं मलाई किन यसो भन्नुहुन्छ?'],
    ['Samuel sat him at the head of the table, and gave him the piece he had kept for him.', 'शमूएलले उनलाई टेबलको मुख्य ठाउँमा बसाए, र उनका निम्ति राखिएको भाग दिए।'],
    ['Early next morning he poured oil on Saul\'s head, and kissed him. "The LORD has chosen you to lead his people."', 'भोलिपल्ट बिहानै उनले शाऊलको शिरमा तेल खन्याए, र उनलाई चुम्बन गरे। "परमप्रभुले तिमीलाई आफ्ना मानिसको अगुवा चुन्नुभएको छ।"'],
    ['samuel', 'You will meet two men by Rachel\'s tomb, and then three men with bread and wine. So you will know that God is with you.', 'तिमीले राहेलको चिहान छेउमा दुई जना, र त्यसपछि रोटी र दाखमद्य बोकेका तीन जनालाई भेट्नेछौ। त्यसबाट परमेश्वर तिमीसँग हुनुहुन्छ भनी थाहा पाउनेछौ।'],
    ['On his way home he met a band of prophets with harps and drums, and God gave him a new heart, and he prophesied with them. But to his uncle he spoke only of donkeys.', 'घर जाँदा बाटोमा उनले वीणा र खैँजडी बजाउने अगमवक्ताहरूलाई भेटे, र परमेश्वरले उनलाई नयाँ हृदय दिनुभयो, र उनले तिनीहरूसँगै अगमवाणी बोले। तर काकालाई उनले गधाको कुरा मात्र गरे।']]);
  scene('10:17-27', 'israelcamp', { light: 'gold>day', props: 'crowd@-340,kind=folk,n=14 crowd@340,kind=folk,n=14', cast: 'samuel@-50 sauly@50,in=0.95' }, [
    ['At Mizpah the lot fell on Saul, and he was nowhere to be found. He was hiding among the baggage.', 'मिस्पामा चिट्ठा शाऊलको नाउँमा पर्यो, र उनी कतै भेटिएनन्। उनी सामानहरूका बीचमा लुकेका थिए।'],
    ['They ran and fetched him. "Long live the king!" shouted the people. But some said, "How can this man save us?"', 'तिनीहरूले दौडेर उनलाई ल्याए। "राजा अमर रहून्!" मानिसहरू कराए। तर कतिले भने, "यो मानिसले हामीलाई कसरी बचाउन सक्छ?"'],
    ['Saul heard them, and said nothing.', 'शाऊलले तिनीहरूको कुरा सुने, र केही भनेनन्।']]);
  scene('11:1-15', 'farm', { light: 'day>gold', props: 'ox@-180,n=2,out=3.95 crowd@340,kind=israel,n=14,in=3.95', cast: 'messenger@80,sad,out=4.95 sauly@-40 samuel@140,in=5.95 folk@210,in=5.95,up' }, [
    ['Nahash of Ammon surrounded Jabesh Gilead. "I will make peace," he said, "if I may put out the right eye of every one of you."', 'अम्मोनका नाहाशले याबेश-गिलादलाई घेरे। "म शान्ति गर्नेछु," उनले भने, "यदि तिमीहरू हरेकको दाहिने आँखा निकाल्न पाएँ भने।"'],
    ['"Give us seven days," begged the elders, "and if no one saves us, we will come out to you."', '"हामीलाई सात दिन दिनुहोस्," अगुवाहरूले बिन्ती गरे, "र कसैले हामीलाई बचाएन भने, हामी तपाईंकहाँ निस्केर आउनेछौँ।"'],
    ['Saul was coming in from the field behind his oxen. "Why is everyone weeping?"', 'शाऊल आफ्ना गोरुको पछि-पछि खेतबाट आउँदै थिए। "सबै किन रोइरहेका छन्?"'],
    ['When he heard, the Spirit of God came on him. He cut up his oxen and sent the pieces through all Israel: "So it will be done to the oxen of anyone who does not follow."', 'सुनेपछि परमेश्वरको आत्मा उनमाथि आउनुभयो। उनले आफ्ना गोरु काटेर टुक्राहरू सारा इस्राएलमा पठाए: "पछि नलाग्नेका गोरुलाई यस्तै गरिनेछ।"'],
    ['Three hundred and thirty thousand came. They struck in the last watch of the night, and by noon Jabesh was free.', 'तीन लाख तीस हजार आए। तिनीहरूले रातको अन्तिम पहरमा आक्रमण गरे, र दिउँसोसम्म याबेश स्वतन्त्र भयो।'],
    ['"Where are those who said Saul should not be king? Let us kill them!" "No one shall be put to death today," said Saul, "for the LORD has saved us."', '"शाऊल राजा हुनु हुँदैन भन्नेहरू कहाँ छन्? हामी तिनीहरूलाई मारौँ!" "आज कसैलाई मारिनेछैन," शाऊलले भने, "किनभने परमप्रभुले हामीलाई बचाउनुभएको छ।"'],
    ['And at Gilgal they made him king with great joy.', 'अनि गिलगालमा तिनीहरूले ठूलो आनन्दसाथ उनलाई राजा बनाए।']]);
  scene('12:1-25', 'farm', { light: 'day>storm', rain: 1, props: 'lightning@180,in=3,out=4', cast: 'samuel@0 folk@120,bow folkw@180,bow sauly@-100' }, [
    ['samuel', 'I am old and grey. Whose ox have I taken? Whom have I cheated? Tell me, and I will give it back.', 'म वृद्ध भएँ, र मेरो कपाल फुल्यो। मैले कसको गोरु लिएको छु? कसलाई ठगेको छु? भन, र म फिर्ता गर्नेछु।'],
    ['"You have cheated no one," they said.', '"तपाईंले कसैलाई ठग्नुभएको छैन," तिनीहरूले भने।'],
    ['samuel', 'God sent Moses and Aaron. He sent Gideon, and Jephthah, and me. And still you said, "We want a king", though the LORD was your king.', 'परमेश्वरले मोशा र हारूनलाई पठाउनुभयो। उहाँले गिदोन, यिप्ता र मलाई पठाउनुभयो। तैपनि तिमीहरूले "हामीलाई राजा चाहियो" भन्यौ, जब कि परमप्रभु तिमीहरूका राजा हुनुहुन्थ्यो।'],
    ['He called on the LORD, and thunder and rain came down on the wheat harvest, and the people were afraid.', 'उनले परमप्रभुलाई पुकारे, र गहुँको कटनीमाथि गर्जन र झरी आयो, र मानिसहरू डराए।'],
    ['samuel', 'Do not be afraid. Serve the LORD with all your heart. Far be it from me to stop praying for you.', 'नडराओ। सारा हृदयले परमप्रभुको सेवा गर। मैले तिमीहरूको निम्ति प्रार्थना गर्न छोडूँ, त्यस्तो कहिल्यै नहोस्।']]);
});

part('A king who would not wait', 'नपर्खने राजा', () => {
  scene('13:1-23', 'camp', { light: 'gold>dusk', props: 'altar@-160,s=.9,fire=1 crowd@-360,kind=israel,n=8', cast: 'saul@-20 samuel@110,in=1.95,mad' }, [
    ['Jonathan, Saul\'s son, struck the Philistine post at Geba, and the trumpet was blown through all the land.', 'शाऊलका छोरा जोनाथनले गेबामा पलिश्तीहरूको चौकीलाई प्रहार गरे, र सारा देशमा तुरही फुकियो।'],
    ['The Philistines came with soldiers like the sand of the sea. Saul\'s men hid in caves and wells. He waited seven days for Samuel, and the army was slipping away. So he made the offering himself.', 'पलिश्तीहरू समुद्रको बालुवाझैँ सेना लिएर आए। शाऊलका मानिसहरू गुफा र इनारमा लुके। उनले सात दिन शमूएललाई पर्खे, र सेना छरपस्ट हुन थाल्यो। त्यसैले उनले आफैले बलि चढाए।'],
    ['samuel', 'What have you done?', 'तपाईंले के गर्नुभयो?'],
    ['saul', 'The people were leaving me, and you did not come. I had to make the offering.', 'मानिसहरू मलाई छोड्दै थिए, र तपाईं आउनुभएन। मलाई बलि चढाउन कर लाग्यो।'],
    ['samuel', 'You did not keep God\'s command. Now your kingdom will not last. The LORD has found a man after his own heart.', 'तपाईंले परमेश्वरको आज्ञा पालन गर्नुभएन। अब तपाईंको राज्य टिक्नेछैन। परमप्रभुले आफ्नो हृदयअनुसारको मानिस भेट्टाउनुभएको छ।'],
    ['Only six hundred men were left with Saul, and they followed him trembling.', 'शाऊलसँग छ सय मानिस मात्र बाँकी रहे, र तिनीहरू काम्दै उनको पछि लागे।'],
    ['There was no blacksmith in all Israel. On the day of battle only Saul and his son Jonathan had swords.', 'सारा इस्राएलमा एउटै कामी थिएन। युद्धको दिन शाऊल र उनका छोरा जोनाथनसँग मात्र तरवार थियो।']]);
  scene('14:1-52', 'rocks', { light: 'dawn>dusk', props: 'crowd@340,kind=philistine,n=8,out=4.9 tree@260,s=1,in=5', cast: 'jonathan@0 israelite@-70,out=8 saul@150,in=8,mad folk@-130,in=8' }, [
    ['jonathan', 'Come, let us go over to their post. Nothing can stop the LORD from saving, by many or by few.', 'आऊ, तिनीहरूको चौकीमा पारि जाऔँ। धेरैद्वारा होस् वा थोरैद्वारा, परमप्रभुलाई बचाउनदेखि कसैले रोक्न सक्दैन।'],
    ['israelite', 'Do all that is in your heart. I am with you.', 'तपाईंको मनमा जे छ, सबै गर्नुहोस्। म तपाईंसँगै छु।', 'His armour-bearer', 'उनको हतियार बोक्ने'],
    ['jonathan', 'If they say, "Wait," we will stop. If they say, "Come up to us," it is the sign that the LORD has given them to us.', 'तिनीहरूले "पर्ख" भने भने हामी रोकिनेछौँ। "हामीकहाँ माथि आओ" भने भने, परमप्रभुले तिनीहरूलाई हामीलाई दिनुभएको चिन्ह त्यही हो।'],
    ['"Look," laughed the guards, "the Hebrews are crawling out of their holes! Come up, and we will show you something."', '"हेर," पहरेदारहरू हाँसे, "हिब्रूहरू आफ्ना प्वालबाट घस्रिँदै निस्कँदै छन्! माथि आओ, हामी तिमीहरूलाई केही देखाउनेछौँ।"'],
    ['He and the boy who carried his armour climbed the cliff on hands and feet, and twenty men fell before them. The ground shook, and panic ran through the whole Philistine camp.', 'उनी र उनको हतियार बोक्ने केटो हात र खुट्टा टेकेर भीर चढे, र तिनीहरूको सामु बीस जना ढले। जमिन हल्लियो, र पलिश्तीको सारा छाउनीमा त्रास फैलियो।'],
    ['Saul had sworn a curse on anyone who ate before evening. Jonathan had not heard it. He dipped his staff in wild honey, and his eyes grew bright.', 'साँझअगि खाने जोसुकैलाई श्राप लागोस् भनी शाऊलले शपथ खाएका थिए। जोनाथनले त्यो सुनेका थिएनन्। उनले आफ्नो लट्ठी जङ्गली महमा चोपे, र उनका आँखा चम्किला भए।'],
    ['At evening Saul asked God for an answer, and there was none. They drew lots, and the lot fell on Jonathan.', 'साँझमा शाऊलले परमेश्वरसँग उत्तर मागे, तर केही आएन। तिनीहरूले चिट्ठा हाले, र त्यो जोनाथनमाथि पर्यो।'],
    ['jonathan', 'I only tasted a little honey. I am ready to die.', 'मैले अलिकति मह मात्र चाखेको हुँ। म मर्न तयार छु।'],
    ['"You must die, Jonathan," said Saul. "Never!" said the people. "He won this day with God\'s help." And they saved him.', '"तँ मर्नैपर्छ, जोनाथन," शाऊलले भने। "कहिल्यै होइन!" मानिसहरूले भने। "उनले परमेश्वरको सहायताले आजको दिन जितेका हुन्।" अनि तिनीहरूले उनलाई बचाए।']]);
  scene('15:1-35', 'hills', { light: 'dusk>dark', props: 'sheep@280,n=6 ox@-280,n=2', cast: 'saul@-30 samuel@90 king@190,out=7,sad' }, [
    ['Samuel told Saul to destroy the Amalekites completely, people and animals alike. Saul killed the people, but spared King Agag, and the best of the sheep and cattle.', 'शमूएलले शाऊललाई अमालेकीहरूलाई पूर्ण रूपमा नाश गर्न भने, मानिस र पशु दुवै। शाऊलले मानिसहरूलाई मारे, तर राजा अगाग र असल भेडा र गाईबस्तु जोगाए।'],
    ['It is one of the hardest commands in the Bible. Many readers, Jewish and Christian, have wept over it and argued with it.', 'यो बाइबलका सबैभन्दा कठिन आज्ञामध्ये एक हो। यहूदी र ख्रीष्टियान धेरै पढ्नेहरू यसमा रोएका छन्, र यससँग तर्क गरेका छन्।'],
    ['saul', 'I have done what the LORD told me!', 'मैले परमप्रभुले भन्नुभएझैँ गरेको छु!'],
    ['samuel', 'Then what is this bleating of sheep in my ears? To obey is better than sacrifice. You have turned from the word of the LORD, and he has turned from you as king.', 'त्यसो भए मेरो कानमा भेडाको यो आवाज के हो? आज्ञापालन बलिभन्दा उत्तम हो। तपाईंले परमप्रभुको वचन त्याग्नुभयो, र उहाँले तपाईंलाई राजा हुनबाट त्याग्नुभयो।'],
    ['saul', 'The people took them, to offer to the LORD your God. I was afraid of them, and did as they said.', 'मानिसहरूले परमप्रभु तपाईंका परमेश्वरलाई चढाउन ती ल्याए। म तिनीहरूसँग डराएँ, र तिनीहरूले भनेझैँ गरेँ।'],
    ['saul', 'I have sinned. But honour me now before the elders, and come back with me.', 'मैले पाप गरेको छु। तर अहिले अगुवाहरूको सामु मेरो मान राखिदिनुहोस्, र मसँग फर्कनुहोस्।'],
    ['Saul caught hold of his robe, and it tore. "So the LORD has torn the kingdom from you today," said Samuel. And he put Agag to death with his own hand.', 'शाऊलले उनको वस्त्र समाते, र त्यो च्यातियो। "परमप्रभुले आज राज्य तपाईंबाट यसरी नै च्यात्नुभएको छ," शमूएलले भने। अनि उनले आफ्नै हातले अगागलाई मारे।'],
    ['He never saw Saul again until the day he died, but he grieved for him.', 'आफ्नो मृत्युको दिनसम्म उनले शाऊललाई फेरि भेटेनन्, तर उनको निम्ति शोक गरे।'], .6]);
});

part('David and the giant', 'दाऊद र दैत्य', () => {
  scene('16:1-13', 'pasture', { light: 'dawn>gold', cast: 'samuel@-60 jesse@20 eliab@110,out=6 man3@160,out=6 man1@210,out=6 davidb@110,in=6' }, [
    ['lord', 'How long will you grieve for Saul? Fill your horn with oil. I am sending you to Jesse of Bethlehem. I have chosen a king among his sons.', 'तँ शाऊलको निम्ति कहिलेसम्म शोक गर्छस्? आफ्नो सिङमा तेल भर्। म तँलाई बेथलेहेमको यिशैकहाँ पठाउँदै छु। मैले उसका छोराहरूमध्ये एक जनालाई राजा चुनेको छु।'],
    ['samuel', 'How can I go? If Saul hears of it, he will kill me.', 'म कसरी जाऊँ? शाऊलले सुने भने मलाई मार्नेछन्।'],
    ['Eliab the eldest was tall and fine-looking. "Surely this is the one," thought Samuel.', 'जेठा एलीआब अग्ला र राम्रा थिए। "निश्चय पनि यही हो," शमूएलले सोचे।'],
    ['lord', 'Do not look at his height. People look at the outside, but the LORD looks at the heart.', 'उसको उचाइ नहेर्। मानिसले बाहिरी रूप हेर्छ, तर परमप्रभुले हृदय हेर्नुहुन्छ।'],
    ['Seven sons passed by, and none was chosen. "Are these all the boys you have?"', 'सात छोरा अगाडिबाट गए, र कोही चुनिएन। "तपाईंका छोराहरू यत्ति नै हुन्?"'],
    ['jesse', 'There is still the youngest. He is out with the sheep.', 'अझै कान्छो छ। ऊ भेडा चराउँदै छ।'],
    ['David was brought in, red-cheeked and bright-eyed. "This is he," said the LORD. Samuel poured the oil on him, and from that day the Spirit of the LORD was with David.', 'दाऊदलाई ल्याइयो, राता गाला र चम्किला आँखा भएका। "यही हो," परमप्रभुले भन्नुभयो। शमूएलले उनीमाथि तेल खन्याए, र त्यस दिनदेखि परमप्रभुको आत्मा दाऊदसँग रह्यो।']]);
  scene('16:14-23', 'hall', { light: 'dusk>night', props: 'throne@150 harp@-50,s=.8', cast: 'saul@150,sad,sit davids@-110' }, [
    ['But the Spirit had left Saul, and a dark spirit tormented him. His servants looked for someone who could play the harp.', 'तर आत्माले शाऊललाई छोड्नुभएको थियो, र एउटा अँध्यारो आत्माले उनलाई सताउँथ्यो। उनका सेवकहरूले वीणा बजाउन जान्ने मानिस खोजे।'],
    ['messenger', 'I have seen a son of Jesse who plays well. He is brave, and the LORD is with him.', 'मैले यिशैका एक छोरालाई देखेको छु, जो राम्रो बजाउँछन्। तिनी साहसी छन्, र परमप्रभु तिनीसँग हुनुहुन्छ।', 'A servant', 'एक सेवक'],
    ['Jesse sent him with a donkey loaded with bread, a skin of wine and a young goat.', 'यिशैले उनलाई रोटी, दाखमद्यको मशक र एउटा पाठो लादेको गधासँग पठाए।'],
    ['David came, and whenever he played, Saul grew calm, and was well again.', 'दाऊद आए, र उनले बजाउँदा शाऊल शान्त हुन्थे, र फेरि निको हुन्थे।']]);
  scene('17:1-30', 'hills', { light: 'day>noon', props: 'crowd@-340,kind=israel,n=14 crowd@360,kind=philistine,n=12 basket@-40,y=712,in=2', cast: 'goliath@190 davids@-80,in=2 eliab@-160,in=3,mad' }, [
    ['Two armies stood on two hills with a valley between them. Every morning a giant came out from the Philistines: Goliath of Gath, nearly ten feet tall, in bronze from head to foot.', 'दुई सेना दुई डाँडामा थिए, बीचमा एउटा बेँसी थियो। हरेक बिहान पलिश्तीहरूबाट एक जना दैत्य निस्कन्थ्यो: गातको गोल्यत, झन्डै तीन मिटर अग्लो, टाउकोदेखि खुट्टासम्म काँसाले ढाकिएको।'],
    ['goliath', 'Choose a man to fight me! If he kills me, we will be your slaves. If I kill him, you will be ours!', 'मसँग लड्न एक जना मानिस छान! उसले मलाई मार्यो भने हामी तिमीहरूका दास हुनेछौँ। मैले उसलाई मारेँ भने तिमीहरू हाम्रा दास हुनेछौ!'],
    ['He came out for forty days, and no one dared. Then Jesse sent David with bread and cheese for his brothers.', 'ऊ चालीस दिनसम्म निस्क्यो, र कसैले आँट गरेन। त्यसपछि यिशैले दाऊदलाई दाजुहरूको निम्ति रोटी र पनिर लिएर पठाए।'],
    ['davids', 'Who is this man, that he should insult the armies of the living God?', 'जीवित परमेश्वरको सेनाको अपमान गर्ने यो मानिस को हो?'],
    ['davids', 'What will be done for the man who takes away this shame from Israel?', 'इस्राएलबाट यो लाज हटाउने मानिसलाई के गरिनेछ?'],
    ['"Who is looking after your few sheep?" said Eliab angrily. But the king had heard, and sent for him.', '"तेरा ती थोरै भेडा कसले हेर्दै छ?" एलीआबले रिसाएर भने। तर राजाले सुनिसकेका थिए, र उनलाई बोलाउन पठाए।'],
    ['"The man who kills him," they told him, "will marry the king\'s daughter, and be rich."', '"उसलाई मार्नेले राजाकी छोरीसँग विवाह गर्नेछ, र धनी हुनेछ," तिनीहरूले उनलाई भने।']]);
  scene('17:31-40', 'tentin', { light: 'noon>noon', props: 'chest@-180', cast: 'davids@-50 saul@70' }, [
    ['saul', 'You cannot fight him. You are only a boy, and he has been a soldier all his life.', 'तिमी उसँग लड्न सक्दैनौ। तिमी त केटो मात्र हौ, र ऊ जीवनभर सिपाही भएको छ।'],
    ['davids', 'Let no one lose heart because of him. I will go and fight him.', 'त्यसका कारण कसैले हिम्मत नहारोस्। म गएर त्यससँग लड्नेछु।'],
    ['davids', 'I have killed a lion and a bear to save my father\'s sheep. The LORD who saved me from their paws will save me from this man.', 'मैले बुबाका भेडा बचाउन सिंह र भालु मारेको छु। तिनका पन्जाबाट मलाई बचाउने परमप्रभुले मलाई यस मानिसबाट पनि बचाउनुहुनेछ।'],
    ['saul', 'Go, and the LORD be with you.', 'जाऊ, र परमप्रभु तिमीसँग रहून्।'],
    ['Saul put his own armour on him. David could not walk in it, and took it off.', 'शाऊलले उनलाई आफ्नै कवच लगाइदिए। दाऊद त्यसमा हिँड्नै सकेनन्, र फुकाले।'],
    ['He picked five smooth stones out of the stream, and took his sling in his hand.', 'उनले खोलाबाट पाँच चिल्ला ढुङ्गा छाने, र हातमा आफ्नो घुयेँत्रो लिए।']]);
  scene('17:41-58', 'hills', { light: 'noon>gold', props: 'crowd@-360,kind=israel,n=14 crowd@380,kind=philistine,n=12,out=4.4', cast: 'davids@-80 goliath@150,out=3.9 goliath@190,id=g2,in=3.9,lie,y=712', front: (k, t) => { const a = seg(k, 3.1, 3.5); if(a > 0 && a < 1) ov(lerp(-60, 145, a), lerp(560, 440, a), 7, 7, '#5A5450'); } }, [
    ['goliath', 'Am I a dog, that you come at me with a stick? I will feed you to the birds!', 'के म कुकुर हुँ र तँ लट्ठी लिएर मकहाँ आउँछस्? म तँलाई चराहरूलाई खुवाउनेछु!'],
    ['When he saw that David was only a boy, red-cheeked and good-looking, he despised him.', 'दाऊद राता गाला भएको सुन्दर केटो मात्र हो भन्ने देखेर उसले उनलाई तुच्छ ठान्यो।'],
    ['davids', 'You come to me with sword and spear. I come to you in the name of the LORD of hosts. He does not save by sword or spear. The battle is his!', 'तँ तरवार र भाला लिएर मकहाँ आउँछस्। म सर्वशक्तिमान् परमप्रभुको नाउँमा तँकहाँ आउँछु। उहाँले तरवार वा भालाले बचाउनुहुन्न। युद्ध उहाँकै हो!'],
    ['David ran toward him, put a stone in his sling, and let it fly. It struck the giant on the forehead.', 'दाऊद उसतिर दौडे, घुयेँत्रोमा एउटा ढुङ्गा हाले, र हाने। त्यो दैत्यको निधारमा लाग्यो।'],
    ['Goliath fell on his face to the ground. David had no sword, so he took the giant\'s own, and finished him with it. And the Philistines ran.', 'गोल्यत भुइँमा घोप्टो पर्यो। दाऊदसँग तरवार थिएन, त्यसैले उनले दैत्यकै तरवार लिए, र त्यसैले उसलाई सिध्याए। अनि पलिश्तीहरू भागे।'],
    ['"Whose son are you, young man?" asked Saul.', '"जवान, तिमी कसका छोरा हौ?" शाऊलले सोधे।'],
    ['davids', 'I am the son of your servant Jesse, of Bethlehem.', 'म तपाईंका सेवक बेथलेहेमका यिशैको छोरा हुँ।'], .6]);
});

part('The king who was afraid', 'डराएका राजा', () => {
  scene('18:1-30', 'hall', { light: 'day>dusk', props: 'throne@220 harp@-30,s=.7,in=2,out=5', cast: 'jonathan@20,out=2 davidy@-70 saul@200,mad woman1@-180,up,in=1,out=2 woman4@-240,up,in=1,out=2 michal@10,in=5' }, [
    ['Jonathan, the king\'s son, loved David as his own soul. He gave him his robe, his sword and his bow, and they swore to be friends for ever.', 'राजाका छोरा जोनाथनले दाऊदलाई आफ्नै प्राणलाई झैँ प्रेम गरे। उनले आफ्नो वस्त्र, तरवार र धनु दाऊदलाई दिए, र तिनीहरूले सधैँ मित्र रहने शपथ खाए।'],
    ['When the army came home the women danced and sang, "Saul has killed his thousands, and David his ten thousands!" From that day Saul watched David with a jealous eye.', 'सेना घर फर्कँदा स्त्रीहरू नाच्दै गाउँथे, "शाऊलले हजारौँलाई मारे, र दाऊदले दशौँ हजारलाई!" त्यस दिनदेखि शाऊलले दाऊदलाई ईर्ष्याको आँखाले हेरे।'],
    ['While David was playing the harp, Saul threw a spear to pin him to the wall. Twice David slipped away.', 'दाऊदले वीणा बजाइरहँदा शाऊलले उनलाई भित्तामा टाँस्न भाला हाने। दुई पटक दाऊद उम्के।'],
    ['He set him over a thousand men, to have him out of his sight. David did well in everything, and Saul was afraid of him, because the LORD was with him.', 'आफ्नो आँखाअगाडिबाट हटाउन उनले तिनलाई हजार जनामाथि राखे। दाऊदले हरेक कुरामा सफलता पाए, र परमप्रभु तिनीसँग हुनुभएकाले शाऊल तिनीसँग डराए।'],
    ['davidy', 'Who am I, and what is my family, that I should marry the daughter of a king?', 'म को हुँ, र मेरो परिवार के हो, कि म राजाकी छोरीसँग विवाह गरूँ?'],
    ['Saul sent him to fight, hoping he would be killed, and promised him his daughter Michal. David came back alive, and married her. And everyone loved him.', 'मारिऊन् भन्ने आशाले शाऊलले उनलाई लड्न पठाए, र आफ्नी छोरी मीकल दिने प्रतिज्ञा गरे। दाऊद जीवितै फर्के, र उनलाई विवाह गरे। अनि सबैले उनलाई प्रेम गरे।']]);
  scene('19:1-24', 'room', { light: 'night>dawn', props: 'bed@110,s=1.1 idol@110,s=.35,y=650,in=4', cast: 'michal@20 davidy@-60,out=3.9 messenger@-170,in=5.9 messenger@-230,id=m2,in=5.9' }, [
    ['jonathan', 'He risked his life and killed the giant, and you were glad. Why would you shed innocent blood?', 'उनले आफ्नो ज्यान जोखिममा राखेर त्यो अग्लो मानिसलाई मारे, र तपाईं खुसी हुनुभयो। निर्दोष रगत किन बगाउने?', 'Jonathan, to his father', 'जोनाथन, आफ्ना बुबालाई'],
    ['Jonathan spoke up for David, and there was peace for a while. Then Saul\'s dark mood came back, and he sent men to kill David in the morning.', 'जोनाथनले दाऊदको पक्षमा बोले, र केही समय शान्ति भयो। त्यसपछि शाऊलको अँध्यारो मन फर्क्यो, र उनले बिहान दाऊदलाई मार्न मानिस पठाए।'],
    ['Saul listened to his son. "As the LORD lives, he will not be killed."', 'शाऊलले आफ्नो छोराको कुरा सुने। "परमप्रभु जीवित हुनुहुन्छ, उसलाई मारिनेछैन।"'],
    ['michal', 'If you do not run for your life tonight, tomorrow you will be dead.', 'आज राति आफ्नो प्राण बचाउन भाग्नुभएन भने भोलि तपाईं मारिनुहुनेछ।'],
    ['She let him down through the window, and put a statue in the bed with goat\'s hair at its head.', 'उनले दाऊदलाई झ्यालबाट तल झारिन्, र ओछ्यानमा एउटा मूर्ति राखेर त्यसको शिरमा बाख्राको रौँ राखिदिइन्।'],
    ['"Why have you deceived me?" the king asked his daughter. "He said he would kill me," said Michal.', '"तैँले मलाई किन छलिस्?" राजाले छोरीलाई सोधे। "उहाँले मलाई मार्छु भन्नुभयो," मीकलले भनिन्।'],
    ['David fled to Samuel. Three times Saul sent men after him, and then went himself, and each time the Spirit of God came on them, and they could only prophesy.', 'दाऊद शमूएलकहाँ भागे। तीन पटक शाऊलले मानिस पठाए, र त्यसपछि आफै गए, र हरेक पटक परमेश्वरको आत्मा तिनीहरूमाथि आयो, र तिनीहरूले अगमवाणी मात्र बोल्न सके।']]);
  scene('20:1-42', 'field', { light: 'dawn>gold', props: 'rock@120,s=.8', cast: 'jonathan@-30 davidy@60,sad boy@-180,in=6,mv=6>7:160,out=7.2' }, [
    ['davidy', 'What have I done? There is only a step between me and death.', 'मैले के गरेको छु? मृत्यु र मेरो बीचमा एक पाइलाको मात्र दूरी छ।'],
    ['jonathan', 'Far from it! My father does nothing without telling me. Whatever you ask, I will do for you.', 'त्यसो हुनै सक्दैन! मेरो बुबाले मलाई नभनी केही गर्नुहुन्न। तिमी जे भन्छौ, म तिम्रा निम्ति गर्नेछु।'],
    ['davidy', 'Tomorrow is the new moon, and I should sit at the king\'s table. Tell him I have gone to Bethlehem. If he is angry, you will know.', 'भोलि औँसीपछिको चाड हो, र म राजाको टेबलमा बस्नुपर्ने हो। म बेथलेहेम गएँ भनी उहाँलाई भन। उहाँ रिसाउनुभयो भने तिमीले थाहा पाउनेछौ।'],
    ['"As long as the son of Jesse lives, you will never be king!" he shouted.', '"यिशैको छोरो बाँचुन्जेल तँ कहिल्यै राजा हुनेछैनस्!" उनी कराए।'],
    ['jonathan', 'Why should he be put to death? What has he done?', 'उसलाई किन मारिनुपर्ने? उसले के गरेको छ?'],
    ['Jonathan promised to find out what his father meant to do. At the feast Saul threw his spear at his own son. Then Jonathan knew.', 'जोनाथनले बुबाको मनको कुरा थाहा पाउने वाचा गरे। भोजमा शाऊलले आफ्नै छोरालाई भाला हाने। तब जोनाथनले बुझे।'],
    ['In the morning he shot an arrow far over the boy\'s head. "It is beyond you! Hurry!" It was the sign: David must go.', 'बिहान उनले केटोको टाउकोमाथिबाट टाढा एउटा काँड हाने। "त्यो तँभन्दा पर छ! छिटो गर!" त्यो सङ्केत थियो: दाऊद जानैपर्छ।'],
    ['When the boy had gone David came out from behind the stone. They kissed each other, and wept, and David wept the most.', 'केटो गएपछि दाऊद ढुङ्गाको पछाडिबाट निस्के। तिनीहरूले एकअर्कालाई चुम्बन गरे, र रोए, र दाऊद सबैभन्दा धेरै रोए।'],
    ['jonathan', 'Go in peace. The LORD is witness between you and me, and between your children and mine, for ever.', 'शान्तिसँग जाऊ। तिम्रो र मेरो बीचमा, र तिम्रा र मेरा सन्तानका बीचमा, परमप्रभु सधैँ साक्षी हुनुहुन्छ।']]);
  scene('21:1-15', 'tabernacle', { light: 'gold>dusk', props: 'table@120,s=.7', cast: 'davidy@-30 ahimelech@60 doeg@240' }, [
    ['At Nob the priest Ahimelech gave him the holy bread, for he was hungry, and the sword of Goliath, which was kept there. But Doeg, Saul\'s chief shepherd, was watching.', 'नोबमा पुजारी अहीमेलेकले उनी भोकाएको देखेर उनलाई पवित्र रोटी दिए, र त्यहाँ राखिएको गोल्यतको तरवार पनि। तर शाऊलको मुख्य गोठालो दोएग हेर्दै थियो।'],
    ['ahimelech', 'Why are you alone? Why is no one with you?', 'तपाईं किन एक्लै हुनुहुन्छ? तपाईंसँग किन कोही छैन?'],
    ['davidy', 'There is none like it. Give it to me.', 'त्यस्तो अर्को छैन। त्यो मलाई दिनुहोस्।'],
    ['David ran to Gath, the city of his enemies. When they knew him he pretended to be mad, scratching at the gate, until the king said, "Have I not enough madmen?"', 'दाऊद शत्रुको सहर गातमा भागे। तिनीहरूले चिनेपछि उनले पागल भएको बहाना गरे, ढोका कोतर्दै, जबसम्म राजाले भनेनन्, "के मलाई पागलको कमी छ र?"']]);
  scene('22:1-23', 'cave', { light: 'dusk>dawn', props: 'crowd@-330,kind=israel,n=12 fire@150,s=.5', cast: 'davidy@0 priest@120,in=4.95,sad' }, [
    ['He hid in the cave of Adullam. His family came to him, and everyone who was in trouble, or in debt, or unhappy, about four hundred men.', 'उनी अदुल्लामको गुफामा लुके। उनको परिवार उनीकहाँ आयो, र दुःखमा परेका, ऋणमा डुबेका वा असन्तुष्ट सबै, झन्डै चार सय पुरुष।'],
    ['He took his old father and mother to safety in Moab, until he knew what God would do for him.', 'परमेश्वरले आफ्नो निम्ति के गर्नुहुनेछ भनी थाहा नपाउन्जेल, उनले आफ्ना वृद्ध बाबुआमालाई सुरक्षित राख्न मोआब लगे।'],
    ['saul', 'Will the son of Jesse give you all fields and vineyards? Not one of you told me that my own son made a promise to him!', 'के यिशैको छोरोले तिमीहरू सबैलाई खेत र दाखबारी दिनेछ? मेरै छोराले उससँग वाचा गरेको तिमीहरूमध्ये एक जनाले पनि मलाई बताएनौ!'],
    ['Doeg told the king what he had seen. "Kill the priests of the LORD," Saul told his guards, and not one of them would lift his hand. Then he turned to Doeg.', 'दोएगले आफूले देखेको कुरा राजालाई भन्यो। "परमप्रभुका पुजारीहरूलाई मार," शाऊलले आफ्ना रक्षकहरूलाई भने, र एक जनाले पनि हात उठाएन। त्यसपछि उनी दोएगतिर फर्के।'],
    ['Doeg killed Ahimelech and eighty-five priests, and the whole town of Nob. One son, Abiathar, escaped to David.', 'दोएगले अहीमेलेक र पचासी जना पुजारी, र नोबको सारा नगरलाई मार्यो। एक छोरा, अबीयाथार, उम्केर दाऊदकहाँ आए।'],
    ['davidy', 'I knew that day that Doeg would tell him. I have caused the death of all your family. Stay with me. Do not be afraid.', 'दोएगले उनलाई भन्नेछ भनी मलाई त्यही दिन थाहा थियो। तिम्रो सारा परिवारको मृत्युको कारण म भएँ। मसँगै बस। नडराऊ।']]);
  scene('23:1-29', 'rocks', { light: 'dawn>gold', props: 'crowd@-340,kind=israel,n=10', cast: 'davidy@0 priest@70,out=2.95 jonathan@90,in=2.95,out=4.95 saul@330,mad,in=4.95 messenger@240,in=4.95' }, [
    ['The Philistines were robbing the threshing floors of Keilah. David asked the LORD, and went with his men, and saved the town.', 'पलिश्तीहरूले कीलाहका खला लुट्दै थिए। दाऊदले परमप्रभुलाई सोधे, र आफ्ना मानिससँग गएर नगर बचाए।'],
    ['davidy', 'LORD, will they hand me over to Saul?', 'हे परमप्रभु, के तिनीहरूले मलाई शाऊलको हातमा सुम्पनेछन्?'],
    ['lord', 'They will.', 'सुम्पनेछन्।'],
    ['So he left, and moved from place to place in the desert of Ziph, and Saul hunted him every day. There Jonathan found him.', 'यसैले उनी निस्के, र जीपको मरुभूमिमा ठाउँ-ठाउँ सरे, र शाऊलले उनलाई दिनदिनै खोजे। त्यहाँ जोनाथनले उनलाई भेट्टाए।'],
    ['jonathan', 'Do not be afraid. You will be king, and I will stand next to you. Even my father knows it.', 'नडराऊ। तिमी राजा हुनेछौ, र म तिम्रो छेउमा उभिनेछु। मेरा बुबालाई पनि यो थाहा छ।'],
    ['They never saw each other again. Saul went along one side of the mountain, and David along the other, and he was almost caught. Then a messenger came running: the Philistines had attacked. Saul turned back.', 'तिनीहरूले एक-अर्कालाई फेरि कहिल्यै देखेनन्। शाऊल पहाडको एक पट्टि गए, र दाऊद अर्को पट्टि, र उनी झन्डै पक्राउ परे। त्यही बेला दूत दौडिँदै आयो: पलिश्तीहरूले आक्रमण गरेका थिए। शाऊल फर्के।'], .6]);
});

part('Twice in his hand', 'दुई पटक उनको हातमा', () => {
  scene('24:1-22', 'cave', { light: 'day>gold', cast: 'saul@80,sit,out=3.9 davidy@-80 israelite@-150 israelite@-210,id=i2 saul@180,id=s2,in=4,sad' }, [
    ['Saul took three thousand men to hunt David at the Rocks of the Wild Goats. He went into a cave alone. David and his men were sitting in the dark at the back of it.', 'शाऊल तीन हजार मानिस लिएर जङ्गली बाख्राका चट्टानमा दाऊदलाई खोज्न गए। उनी एक्लै एउटा गुफाभित्र पसे। दाऊद र उनका मानिसहरू त्यसको भित्री अँध्यारोमा बसिरहेका थिए।'],
    ['"This is the day!" whispered his men. David crept up, and cut off a corner of Saul\'s robe. And even for that his heart troubled him.', '"दिन यही हो!" उनका मानिसहरूले साउती गरे। दाऊद चुपचाप गए, र शाऊलको वस्त्रको एउटा कुना काटे। अनि त्यत्तिमै पनि उनको मनले उनलाई दोष दियो।'],
    ['davidy', 'The LORD forbid that I should lift my hand against my lord. He is the LORD\'s anointed.', 'म आफ्नो मालिकको विरुद्ध हात उठाऊँ, परमप्रभुले त्यस्तो नगरून्। उहाँ परमप्रभुका अभिषिक्त हुनुहुन्छ।'],
    ['Then he followed him out of the cave, and called after him, and bowed with his face to the ground.', 'त्यसपछि उनी शाऊलको पछिपछि गुफाबाट निस्के, उनलाई बोलाए, र भुइँसम्म निहुरे।'],
    ['davidy', 'My lord the king! See, here is a piece of your robe in my hand. I could have killed you, and I did not. May the LORD judge between us.', 'मेरा मालिक राजा! हेर्नुहोस्, तपाईंको वस्त्रको टुक्रा मेरो हातमा छ। म तपाईंलाई मार्न सक्थेँ, तर मारिनँ। परमप्रभुले नै हाम्रो न्याय गरून्।'],
    ['davidy', 'Whom are you chasing? A dead dog? A flea?', 'तपाईं कसलाई लखेट्दै हुनुहुन्छ? मरेको कुकुरलाई? एउटा उपियाँलाई?'],
    ['saul', 'Is that your voice, David, my son? You are a better man than I. I know now that you will be king.', 'मेरो छोरा दाऊद, के यो तिम्रो आवाज हो? तिमी मभन्दा असल मानिस हौ। अब मलाई थाहा भयो, तिमी राजा हुनेछौ।'],
    ['And Saul wept aloud, and went home.', 'अनि शाऊल डाँको छोडेर रोए, र घर गए।'],
    ['saul', 'Swear to me that you will not cut off my children after me.', 'मपछि मेरा सन्तानलाई नाश गर्नेछैनौ भनी मसँग शपथ खाऊ।']]);
  scene('25:1-44', 'pasture', { light: 'day>gold', props: 'sheep@-300,n=6 donkey@190,n=2,in=3,s=.9 basket@240,y=712,in=3', cast: 'nabal@-60,mad,out=3 messenger@20,out=2.9 davidy@-40,in=3,mad abigail@80,in=3,bow' }, [
    ['Samuel died, and all Israel wept for him. In those days there was a rich man, Nabal, rough and mean. David\'s men had guarded his shepherds, and now they asked him for food.', 'शमूएल मरे, र सारा इस्राएल उनको निम्ति रोयो। त्यस बेला नाबाल नाउँको एक जना धनी, रुखो र कन्जुस मानिस थियो। दाऊदका मानिसहरूले उसका गोठालाहरूको रक्षा गरेका थिए, र अहिले तिनीहरूले उसँग खाना मागे।'],
    ['nabal', 'Who is David? Many servants run away from their masters these days!', 'दाऊद को हो? आजकल धेरै नोकर आफ्ना मालिकबाट भाग्छन्!'],
    ['"They were a wall round us, night and day," a servant told Nabal\'s wife, Abigail. "Think what you can do."', '"तिनीहरू दिनरात हाम्रो वरिपरि पर्खाल थिए," एक सेवकले नाबालकी पत्नी अबीगेललाई भन्यो। "के गर्न सकिन्छ, सोच्नुहोस्।"'],
    ['David strapped on his sword, and four hundred men with him. But Nabal\'s wise wife, Abigail, had heard. She loaded donkeys with bread, wine, raisins and figs, and rode out to meet him.', 'दाऊदले तरवार भिरे, र उनीसँग चार सय मानिस। तर नाबालकी बुद्धिमती पत्नी अबीगेलले यो सुनिन्। उनले गधाहरूमा रोटी, दाखमद्य, किसमिस र अन्जीर लदाइन्, र उनलाई भेट्न गइन्।'],
    ['abigail', 'Let the blame be mine, my lord. When the LORD has made you king, do not let this blood be on your mind.', 'मेरा मालिक, दोष मेरै होस्। परमप्रभुले तपाईंलाई राजा बनाउनुहुँदा यो रगतको बोझ तपाईंको मनमा नरहोस्।'],
    ['abigail', 'The LORD will hold your life safe with him, like a treasure in a bundle, and sling away the lives of your enemies.', 'परमप्रभुले तपाईंको जीवनलाई पोकोमा राखेको धनझैँ आफूसँग सुरक्षित राख्नुहुनेछ, र तपाईंका शत्रुको जीवन घुयेँत्रोले झैँ फ्याँक्नुहुनेछ।'],
    ['That night Nabal was drunk at his feast, and she told him nothing. In the morning she told him, and his heart became like a stone.', 'त्यस रात नाबाल भोजमा मातेका थिए, र उनले केही बताइनन्। बिहान उनले बताइन्, र उनको मुटु ढुङ्गाजस्तो भयो।'],
    ['davidy', 'Praise the LORD, who sent you to me today! You have kept me from shedding blood.', 'आज तिमीलाई मकहाँ पठाउनुहुने परमप्रभुको प्रशंसा होस्! तिमीले मलाई रगत बगाउनबाट रोक्यौ।'],
    ['Nabal died ten days later, and David asked Abigail to be his wife.', 'दश दिनपछि नाबाल मर्यो, र दाऊदले अबीगेललाई आफ्नी पत्नी हुन मागे।'],
    ['She bowed, and rode after his messengers.', 'उनी निहुरिन्, र उनका दूतहरूको पछि-पछि गइन्।']]);
  scene('26:1-25', 'camp', { light: 'night>dawn', props: 'jar@70,y=712,s=.7,out=1.9 fire@-240,s=.6 blanket@20,y=712,s=1.1', cast: 'saul@60,lie,y=700 davidy@-60 abishai@-130 abner@170,sit' }, [
    ['Again Saul came after him. At night David and Abishai walked into his camp. The king lay asleep, with his spear stuck in the ground by his head.', 'फेरि शाऊल उनको पछि लागे। राति दाऊद र अबीशै उनको छाउनीभित्र पसे। राजा सुतिरहेका थिए, उनको सिरानमा भाला गाडिएको थियो।'],
    ['abishai', 'God has given him to you. Let me pin him to the ground with one blow.', 'परमेश्वरले उनलाई तपाईंकै हातमा दिनुभएको छ। एकै प्रहारले मलाई उनलाई जमिनमा गाड्न दिनुहोस्।'],
    ['davidy', 'No. Who can lift his hand against the LORD\'s anointed and be innocent? Take the spear and the water jar, and let us go.', 'हुँदैन। परमप्रभुका अभिषिक्तमाथि हात उठाएर को निर्दोष रहन सक्छ? भाला र पानीको भाँडो लेऊ, र जाऔँ।'],
    ['From a hilltop he called, "Abner! Is this how you guard your king? Look for his spear!" Saul knew his voice. "I have been a fool. I will not harm you again."', 'डाँडाको टुप्पोबाट उनी कराए, "अबनेर! तिमी आफ्ना राजाको रक्षा यसरी गर्छौ? उनको भाला खोज त!" शाऊलले उनको आवाज चिने। "म मूर्ख भएँ। म तिमीलाई फेरि हानि गर्नेछैनँ।"'],
    ['davidy', 'Here is your spear. Let one of your young men come and fetch it. May my life be as dear to God as yours was to me today.', 'तपाईंको भाला यहाँ छ। तपाईंको एक जना जवान आएर लैजाओस्। आज तपाईंको ज्यान मेरो निम्ति जति बहुमूल्य थियो, मेरो ज्यान परमेश्वरका निम्ति त्यति नै होस्।']]);
});

part('The last battle', 'अन्तिम युद्ध', () => {
  scene('27:1-12,28:1-2', 'hall', { light: 'gold>dusk', props: 'throne@190', cast: 'achish@190,sit davidy@-40 abigail@-110' }, [
    ['"One day Saul will kill me," David thought. So he went to live among the Philistines, under King Achish, with his six hundred men and their families.', '"एक दिन शाऊलले मलाई मार्नेछन्," दाऊदले सोचे। यसैले उनी आफ्ना छ सय मानिस र तिनका परिवारसँग, राजा आकीशको अधीनमा, पलिश्तीहरूका बीचमा बस्न गए।'],
    ['Achish gave him the town of Ziklag. He stayed a year and four months.', 'आकीशले उनलाई सिक्लग नगर दिए। उनी एक वर्ष चार महिना बसे।'],
    ['He raided the desert tribes, and left no one alive to tell, and let the king believe he had been fighting his own people.', 'उनले मरुभूमिका जातिहरूलाई लुटे, र भन्नका निम्ति कसैलाई जीवित छोडेनन्, र आफ्नै मानिसहरूसँग लडेको भनी राजालाई विश्वास गर्न दिए।'],
    ['achish', 'You will march with me against Israel, and be my guard for life.', 'तिमी मसँग इस्राएलको विरुद्ध जानेछौ, र जीवनभर मेरो रक्षक हुनेछौ।']]);
  scene('28:3-25', 'tentin', { light: 'dusk>dark', props: 'fire@-60,s=.5,in=-0.05 light@150,in=0.95,s=1.2', cast: 'saul@-140,sad medium@20,in=-0.05 ghost@150,in=0.95,y=690' }, [
    ['When Saul saw their camp his heart shook. He asked the LORD, and there was no answer, in dreams or by prophets.', 'तिनीहरूको छाउनी देखेर शाऊलको हृदय काँप्यो। उनले परमप्रभुलाई सोधे, र सपनामा वा अगमवक्ताद्वारा कुनै जवाफ आएन।'],
    ['So he went in disguise, by night, to a woman at Endor who spoke with the dead. He himself had forbidden it. "Bring up Samuel for me."', 'त्यसैले उनी भेष बदलेर राति एन-दोरकी मृतकसँग बोल्ने स्त्रीकहाँ गए। उनी आफैले यसमा रोक लगाएका थिए। "मेरो निम्ति शमूएललाई बोलाइदेऊ।"'],
    ['medium', 'You have deceived me! You are Saul!', 'तपाईंले मलाई छल्नुभयो! तपाईं शाऊल हुनुहुन्छ!', 'The woman', 'स्त्री'],
    ['ghost', 'Why do you disturb me? The LORD has given your kingdom to David. Tomorrow you and your sons will be with me.', 'मलाई किन दुःख दिनुहुन्छ? परमप्रभुले तपाईंको राज्य दाऊदलाई दिनुभएको छ। भोलि तपाईं र तपाईंका छोराहरू मसँग हुनेछन्।'],
    ['ghost', 'You did not listen to his voice, and now he has gone from you.', 'तिमीले उहाँको कुरा सुनेनौ, र अब उहाँ तिमीबाट जानुभएको छ।'],
    ['Saul fell full length on the ground. The woman was sorry for him, and made him eat, and he went out into the night.', 'शाऊल भुइँमा लम्पसार परे। ती स्त्रीलाई दया लाग्यो, र उनलाई खाना खुवाइन्, र उनी रातमै निस्के।']]);
  scene('29:1-11', 'camp', { light: 'dawn>day', props: 'crowd@340,kind=philistine,n=12', cast: 'achish@90 davidy@-20 philistine@170,mad philistine@220,id=p2,mad' }, [
    ['philistine', 'What are these Hebrews doing here? Is this not the David they danced and sang about?', 'यी हिब्रूहरूले यहाँ के गरिरहेका छन्? तिनीहरूले नाच्दै गीत गाएको त्यही दाऊद होइन?', 'The Philistine lords', 'पलिश्ती शासकहरू'],
    ['achish', 'I have found no fault in you. In my eyes you are as good as an angel of God. But go home in peace.', 'मैले तिमीमा कुनै दोष भेट्टाएको छैनँ। मेरो दृष्टिमा तिमी परमेश्वरको स्वर्गदूतझैँ असल छौ। तर शान्तिसँग घर जाऊ।'],
    ['So David was kept from fighting against his own people.', 'यसरी दाऊद आफ्नै मानिसहरूको विरुद्ध लड्नबाट जोगिए।']]);
  scene('30:1-31', 'ruins', { light: 'dawn>gold', props: 'smoke@200,s=1,out=3.95 sheep@260,n=5,in=5.95', cast: 'davidy@-20,sad israelite@-110,mad servant@70,in=3.95,out=5.95,sit woman1@100,in=5.95 boy@150,in=5.95 abigail@60,in=5.95' }, [
    ['They came to Ziklag on the third day, and it was burned, and all the women and children had been carried off by Amalekites.', 'तिनीहरू तेस्रो दिनमा सिक्लग आइपुगे, र त्यो जलाइएको थियो, र सबै स्त्री र बालबालिकालाई अमालेकीहरूले लगेका थिए।'],
    ['They wept until they had no strength left to weep, and his men spoke of stoning him. But David found strength in the LORD his God.', 'रुने बल नरहुन्जेल तिनीहरू रोए, र उनका मानिसहरूले उनलाई ढुङ्गाले हान्ने कुरा गरे। तर दाऊदले परमप्रभु आफ्ना परमेश्वरमा बल पाए।'],
    ['davidy', 'LORD, shall I go after them? Will I catch them?', 'हे परमप्रभु, के म तिनीहरूको पछि लागूँ? के म तिनीहरूलाई भेट्टाउनेछु?'],
    ['lord', 'Go. You will surely bring them all back.', 'जा। तैँले अवश्य सबैलाई फर्काएर ल्याउनेछस्।'],
    ['A sick Egyptian slave, left behind to die, showed them the way. They fed him first.', 'मर्न छोडिएको एक जना बिरामी मिश्री दासले तिनीहरूलाई बाटो देखायो। तिनीहरूले पहिले उसलाई खाना खुवाए।'],
    ['They found them spread out over the land, eating and drinking and dancing. David fought them from dusk until the next evening.', 'तिनीहरूले उनीहरूलाई देशभरि फैलिएर खाँदै, पिउँदै र नाच्दै गरेको भेट्टाए। दाऊदले साँझदेखि अर्को साँझसम्म उनीहरूसँग लडे।'],
    ['David brought back everyone, and lost no one. Two hundred men had been too tired to follow, and he gave them an equal share. "Those who stay with the baggage share like those who fight."', 'दाऊदले सबैलाई फर्काए, र कोही हराएन। दुई सय मानिस थाकेर पछि लाग्न सकेनन्, र उनले तिनीहरूलाई पनि बराबर भाग दिए। "सामानको रेखदेख गर्नेले लड्नेसरह भाग पाउनेछ।"']]);
  scene('31:1-13', 'mountain', { light: 'dusk>night', props: 'crowd@340,kind=philistine,n=10,out=1.9 fire@200,s=.7,in=2.9', cast: 'saul@-20,sad,out=1.9 jonathan@-100,out=.95 man1@60,in=2.9,sad man4@120,in=2.9,sad' }, [
    ['On Mount Gilboa the Philistines broke Israel\'s army. Jonathan was killed, and two of his brothers.', 'गिल्बो डाँडामा पलिश्तीहरूले इस्राएलको सेना तोडे। जोनाथन मारिए, र उनका दुई भाइ पनि।'],
    ['Saul was badly wounded by the archers, and he died there on the mountain, by his own hand, so that his enemies would not take him.', 'शाऊल धनुर्धारीहरूबाट सख्त घाइते भए, र शत्रुहरूले नसमाऊन् भनी त्यही डाँडामा आफ्नै हातबाट मरे।'],
    ['The Philistines hung his body on the wall of Beth Shan.', 'पलिश्तीहरूले उनको लाश बेथ-शानको पर्खालमा झुन्ड्याए।'],
    ['But the men of Jabesh remembered how he had once saved them. They walked all night, took the bodies down, buried them under a tree, and fasted seven days.', 'तर याबेशका मानिसहरूले उनले आफूहरूलाई एक पटक बचाएको सम्झे। तिनीहरू रातभरि हिँडे, लाशहरू झारे, एउटा रूखमुनि गाडे, र सात दिन उपवास बसे।'], 1]);
});
