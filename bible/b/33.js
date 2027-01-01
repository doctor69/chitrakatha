/* Micah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ micah: { like: 'prophet', name: ['Micah', 'मीका'], mantle: '#6A7A3A' } });

part('What does the LORD ask of you?', 'परमप्रभु तँबाट के चाहनुहुन्छ?', () => {
  scene('1:1-16,2:1-13,3:1-12', 'hills', { light: 'dawn>dark', props: 'house@220,s=1,in=.95 house@-260,id=h2,s=.9', cast: 'micah@0 merchant@130,in=.95 woman2@190,sad,in=1.5 boy@235,sad,in=1.5' }, [
    ['Micah came from Moresheth, a small town in the hills. He saw the LORD coming down, and the mountains melting under him like wax.', 'मीका पहाडको सानो सहर मोरेशेतबाट आएका थिए। उनले परमप्रभु तल आउँदै गर्नुभएको, र उहाँमुनि पर्वतहरू मैनझैँ पग्लिँदै गरेको देखे।'],
    ['micah', 'You lie awake planning evil, and in the morning you do it, because you can. You want fields, and you seize them. You drive women out of their homes.', 'तिमीहरू ओछ्यानमा जागा रहेर खराबीको योजना बनाउँछौ, र बिहान त्यो गर्छौ, किनकि तिमीहरू गर्न सक्छौ। तिमीहरू खेत चाहन्छौ, र खोस्छौ। तिमीहरू स्त्रीहरूलाई तिनीहरूका घरबाट निकाल्छौ।'],
    ['micah', 'Your judges take bribes, your priests teach for a price, your prophets tell fortunes for money. Because of you Zion will be ploughed like a field!', 'तिमीहरूका न्यायकर्ता घुस खान्छन्, पुजारी ज्यालामा सिकाउँछन्, अगमवक्ता पैसामा भविष्य बताउँछन्। तिमीहरूकै कारण सियोन खेतझैँ जोतिनेछ!']]);
  scene('4:1-13,5:1-15', 'vineyard', { light: 'dark>gold', props: 'fig@200,s=1,in=.95 star@0,in=1.9', cast: 'micah@-40 old@140,in=.95 girl@190,in=.95 folkw@-160,in=.95' }, [
    ['micah', 'In the last days many nations will come up to the house of the LORD. They will beat their swords into ploughshares.', 'अन्तिम दिनहरूमा धेरै जाति परमप्रभुको भवनमा उक्लनेछन्। तिनीहरूले आफ्ना तरवार पिटेर फाली बनाउनेछन्।'],
    ['micah', 'Everyone will sit under his own vine and his own fig tree, and no one will make them afraid.', 'हरेक आफ्नै दाखको बोट र आफ्नै अञ्जीरको रूखमुनि बस्नेछ, र कसैले तिनीहरूलाई डर देखाउनेछैन।'],
    ['lord', 'But you, Bethlehem, small among the clans of Judah, out of you will come one who will rule Israel, whose beginnings are from of old.', 'तर तँ बेथलेहेम, यहूदाका वंशहरूमा सानो, तँबाटै इस्राएलमा शासन गर्ने एक जना आउनेछ, जसको सुरु प्राचीन समयदेखि छ।'],
    ['He will feed his flock like a shepherd, and he will be their peace.', 'उहाँले गोठालोझैँ आफ्नो बगाल चराउनुहुनेछ, र उहाँ नै तिनीहरूको शान्ति हुनुहुनेछ।']]);
  scene('6:1-16,7:1-20', 'mountain', { light: 'day>dawn', props: 'altar@220,s=.8,out=1.95 ram@140,s=.8,out=1.95 light@0,s=1.3,in=1.95', cast: 'micah@0 folk@-140' }, [
    ['lord', 'My people, what have I done to you? How have I wearied you? I brought you out of Egypt.', 'मेरा मानिस, मैले तिमीहरूलाई के गरेको छु? मैले तिमीहरूलाई कसरी थकाएको छु? मैले तिमीहरूलाई मिश्रबाट ल्याएँ।'],
    ['"What shall I bring him? Thousands of rams? Rivers of oil? My own firstborn child?"', '"म उहाँकहाँ के लैजाऊँ? हजारौँ भेडा? तेलका नदीहरू? मेरो आफ्नै जेठो सन्तान?"'],
    ['micah', 'He has told you what is good. Act justly, love mercy, and walk humbly with your God.', 'असल के हो, उहाँले तँलाई बताउनुभएको छ। न्याय गर, दयालाई प्रेम गर, र आफ्ना परमेश्वरसँग नम्र भएर हिँड।'],
    ['Even in his own house a man has enemies, he says. But when I fall, I will rise, and when I sit in darkness, the LORD will be my light.', 'मानिसको आफ्नै घरमा पनि शत्रु हुन्छन्, उनी भन्छन्। तर म लडे पनि उठ्नेछु, र म अन्धकारमा बसे पनि परमप्रभु मेरो ज्योति हुनुहुनेछ।'],
    ['micah', 'Who is a God like you, who forgives? You will throw all our sins into the depths of the sea.', 'तपाईंझैँ क्षमा गर्नुहुने परमेश्वर को छ? तपाईंले हाम्रा सबै पाप समुद्रको गहिराइमा फाल्नुहुनेछ।'], 1]);
});
