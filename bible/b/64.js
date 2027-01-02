/* 3 John. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ gaius: { like: 'man3', name: ['Gaius', 'गायस'] }, diotrephes: { like: 'merchant', name: ['Diotrephes', 'डियोत्रिफस'] }, demetrius: { like: 'messenger', name: ['Demetrius', 'डेमेत्रियस'] } });

part('An open door and a shut one', 'खुला ढोका र बन्द ढोका', () => {
  scene('1:1-8', 'gate', { light: 'dusk>dusk', props: 'bread@30,y=640,s=.6,in=2.95 lamp@160,s=.8', cast: 'gaius@80 silas@-320,stick=1,mv=.4>2.2:-30,in=.1 timothy@-380,stick=1,mv=.4>2.2:-90,in=.1' }, [
    ['To my dear friend Gaius. I pray that you are well in body, just as it is well with your soul.', 'मेरा प्रिय मित्र गायसलाई। तिम्रो प्राण कुशल भएझैँ तिम्रो शरीर पनि स्वस्थ होस् भनी म प्रार्थना गर्छु।'],
    ['Nothing makes me happier than to hear that my children are walking in the truth.', 'मेरा छोराछोरी सत्यमा हिँड्दै छन् भन्ने सुन्नुभन्दा ठूलो खुसी मलाई केहीले दिँदैन।'],
    ['Strangers came to your door on their way, travelling for the sake of the Name, and you took them in. They have told the whole church about your love.', 'नाउँको खातिर यात्रा गर्ने अपरिचितहरू बाटोमा तिम्रो ढोकामा आए, र तिमीले तिनीहरूलाई भित्र लियौ। तिनीहरूले सारा मण्डलीलाई तिम्रो प्रेमको कुरा सुनाएका छन्।'],
    ['Send them on with all they need. When we help such people, we work together with them for the truth.', 'चाहिने सबै कुरा दिएर तिनीहरूलाई पठाऊ। यस्ता मानिसलाई सहायता गर्दा हामी सत्यका निम्ति तिनीहरूसँगै काम गर्छौँ।']]);
  scene('1:9-15', 'gate', { light: 'dusk>dawn', cast: 'diotrephes@80,mad,out=1.95 silas@-60,sad,out=1.95 gaius@80,in=1.95 demetrius@-40,in=2.95 oldjohn@-130,stick=1,in=3.95' }, [
    ['I wrote to the church. But Diotrephes, who loves to be first, will not listen to us. He spreads spiteful talk. He will not welcome the travellers, and he puts out those who do.', 'मैले मण्डलीलाई लेखेँ। तर पहिलो हुन मन पराउने डियोत्रिफसले हाम्रो कुरा सुन्दैन। ऊ द्वेषपूर्ण कुरा फैलाउँछ। ऊ यात्रुहरूलाई स्वागत गर्दैन, र स्वागत गर्नेलाई बाहिर निकाल्छ।'],
    ['If I come, I will speak of what he is doing.', 'म आएँ भने, उसले गरिरहेको कुराको विषयमा बोल्नेछु।'],
    ['oldjohn', 'Dear friend, do not copy what is bad, but what is good.', 'प्रिय मित्र, खराब कुराको होइन, असल कुराको अनुकरण गर।', 'John', 'यूहन्ना'],
    ['Everyone speaks well of Demetrius, and so do we. He may have carried this letter.', 'डेमेत्रियसको विषयमा सबैले राम्रो बोल्छन्, र हामी पनि बोल्छौँ। यो पत्र उनैले बोकेका हुन सक्छन्।'],
    ['I hope to see you soon, and we will talk face to face. Peace to you. Greet the friends by name.', 'म तिमीलाई चाँडै भेट्ने आशा गर्छु, र हामी आमनेसामने कुरा गर्नेछौँ। तिमीलाई शान्ति। मित्रहरूलाई नाउँ लिएर अभिवादन गर।'], 1]);
});
