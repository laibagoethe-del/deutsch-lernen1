window.LEVELS = window.LEVELS || {};
window.LEVELS.A1 = {
  title: "Beginner (Anfänger)",
  desc: "Introduce yourself, talk about daily life, ask simple questions and build basic sentences.",
  chapters: [
    {
      id: "a1-1", title: "Greetings & Introductions", sub: "sein, heißen, kommen aus",
      intro: `<p>Use <b>sein</b> (to be), <b>heißen</b> (to be called), <b>kommen</b> (to come) and <b>wohnen</b> (to live) to introduce yourself.</p>
<table class="tbl"><tr><th>Person</th><th>sein</th><th>heißen</th><th>kommen</th></tr>
<tr><td>ich</td><td>bin</td><td>heiße</td><td>komme</td></tr>
<tr><td>du</td><td>bist</td><td>heißt</td><td>kommst</td></tr>
<tr><td>er / sie / es</td><td>ist</td><td>heißt</td><td>kommt</td></tr>
<tr><td>wir</td><td>sind</td><td>heißen</td><td>kommen</td></tr>
<tr><td>ihr</td><td>seid</td><td>heißt</td><td>kommt</td></tr>
<tr><td>sie / Sie</td><td>sind</td><td>heißen</td><td>kommen</td></tr></table>
<p><b>du</b> = informal (friends, family). <b>Sie</b> = formal (strangers, officials, teachers).</p>`,
      ex: ["Hallo, ich heiße Ali.|Hello, my name is Ali.", "Wie heißen Sie?|What is your name? (formal)", "Ich komme aus Pakistan.|I come from Pakistan.", "Woher kommst du?|Where do you come from?", "Das ist meine Freundin Sara.|This is my friend Sara.", "Ich bin 20 Jahre alt.|I am 20 years old."],
      vocab: ["hallo|hello", "guten Morgen|good morning", "guten Tag|good day / hello", "guten Abend|good evening", "tschüss|bye", "auf Wiedersehen|goodbye (formal)", "der Name|name", "das Land|country", "die Sprache|language", "wohnen|to live", "kommen|to come", "danke|thank you", "bitte|please / you're welcome", "Entschuldigung|excuse me / sorry"],
      hw: [["Ich ___ Ali. (heißen)", "heiße", "I am called Ali."], ["Du ___ aus Pakistan. (sein)", "bist", "You are from Pakistan."], ["Wir ___ Studenten. (sein)", "sind", "We are students."], ["Woher ___ Sie? (kommen)", "kommen", "Where do you (formal) come from?"], ["Sie ___ in Berlin. (wohnen; sie = she)", "wohnt", "She lives in Berlin."], ["Ihr ___ nett. (sein)", "seid", "You (plural) are nice."]],
      mcq: [["Er ___ Lehrer.", "bin|bist|ist|sind", 2, "He is a teacher."], ["How do you ask 'What is your name?' formally?", "Wie heißt du?|Wie heißen Sie?|Wo wohnen Sie?|Wer sind wir?", 1, "Wie heißen Sie? = What is your name? (formal)"], ["'Tschüss' means ...", "hello|thanks|bye|please", 2, "tschüss = bye"]]
    },
    {
      id: "a1-2", title: "Present Tense & W-Questions", sub: "regular verbs, stem changes, question words",
      intro: `<p>Regular verbs: take the stem and add the endings <b>-e, -st, -t, -en, -t, -en</b>.</p>
<table class="tbl"><tr><th>Person</th><th>lernen</th><th>sprechen (e→i)</th><th>fahren (a→ä)</th></tr>
<tr><td>ich</td><td>lerne</td><td>spreche</td><td>fahre</td></tr>
<tr><td>du</td><td>lernst</td><td>sprichst</td><td>fährst</td></tr>
<tr><td>er/sie/es</td><td>lernt</td><td>spricht</td><td>fährt</td></tr>
<tr><td>wir</td><td>lernen</td><td>sprechen</td><td>fahren</td></tr>
<tr><td>ihr</td><td>lernt</td><td>sprecht</td><td>fahrt</td></tr>
<tr><td>sie/Sie</td><td>lernen</td><td>sprechen</td><td>fahren</td></tr></table>
<p><b>Verb position:</b> in a statement the conjugated verb is always in <b>position 2</b>. In a W-question it is also in position 2 (after the question word).</p>
<p><b>W-words:</b> wer (who), was (what), wo (where), woher (from where), wohin (to where), wann (when), wie (how), warum (why).</p>`,
      ex: ["Ich lerne Deutsch.|I learn German.", "Du sprichst sehr gut.|You speak very well.", "Er fährt mit dem Bus.|He goes by bus.", "Wann beginnt der Kurs?|When does the course begin?", "Was machst du am Wochenende?|What are you doing at the weekend?"],
      vocab: ["lernen|to learn", "sprechen|to speak", "machen|to make / to do", "arbeiten|to work", "trinken|to drink", "essen|to eat", "fahren|to drive / to go (by vehicle)", "sehen|to see", "lesen|to read", "schlafen|to sleep", "wer|who", "warum|why"],
      hw: [["Ich ___ Tee. (trinken)", "trinke", "I drink tea."], ["Du ___ viel. (arbeiten)", "arbeitest", "You work a lot."], ["Er ___ Pizza. (essen)", "isst", "He eats pizza."], ["Sie ___ gut Deutsch. (sprechen; sie = she)", "spricht", "She speaks German well."], ["___ wohnst du? – In Lahore.", "Wo", "Where do you live? – In Lahore."], ["Wir ___ nach Berlin. (fahren)", "fahren", "We are going to Berlin."]],
      mcq: [["Du ___ ein Buch. (lesen)", "lesen|liest|lest|liesst", 1, "You read a book."], ["The conjugated verb in a statement is in position ...", "1|2|3|last", 1, "Verb = position 2."], ["'Warum' means ...", "when|where|why|who", 2, "warum = why"]]
    },
    {
      id: "a1-3", title: "Nouns, Articles & Plural", sub: "der / die / das, ein / eine, plural forms",
      intro: `<p>Every German noun has a gender: <b>der</b> (masculine), <b>die</b> (feminine), <b>das</b> (neuter). The plural article is always <b>die</b>. All nouns are <b>capitalised</b>. Learn each noun together with its article!</p>
<table class="tbl"><tr><th></th><th>m</th><th>f</th><th>n</th><th>plural</th></tr>
<tr><td>definite</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>indefinite</td><td>ein</td><td>eine</td><td>ein</td><td>–</td></tr></table>
<p><b>Plural patterns:</b> -e (der Tisch → die Tische), -n/-en (die Frau → die Frauen), -er + umlaut (das Kind → die Kinder), umlaut (der Bruder → die Brüder), -s (das Auto → die Autos), no change (das Fenster → die Fenster).</p>`,
      ex: ["Der Tisch ist groß.|The table is big.", "Die Lampe ist neu.|The lamp is new.", "Das Buch liegt hier.|The book is lying here.", "Ich habe zwei Brüder.|I have two brothers.", "Das sind die Kinder.|Those are the children."],
      vocab: ["der Tisch|table", "der Stuhl|chair", "die Lampe|lamp", "die Tür|door", "das Fenster|window", "das Buch|book", "das Kind|child (pl. die Kinder)", "der Bruder|brother (pl. die Brüder)", "die Schwester|sister (pl. die Schwestern)", "das Auto|car (pl. die Autos)"],
      hw: [["der Tisch → die ___ (plural)", "Tische", "tables"], ["das Kind → die ___ (plural)", "Kinder", "children"], ["die Frau → die ___ (plural)", "Frauen", "women"], ["das Auto → die ___ (plural)", "Autos", "cars"], ["Das ist ___ Lampe. (a)", "eine", "This is a lamp."], ["Das ist ___ Buch. (a)", "ein", "This is a book."]],
      mcq: [["Which noun is feminine?", "der Tisch|das Fenster|die Tür|das Buch", 2, "die Tür = the door"], ["Plural of 'der Bruder'", "die Bruder|die Brüder|die Bruders|die Brudern", 1, "die Brüder = the brothers"], ["German nouns are always ...", "lowercase|capitalised|italic|plural", 1, "Nouns are capitalised."]]
    },
    {
      id: "a1-4", title: "Numbers, Time & Dates", sub: "0–100, clock times, days, months",
      intro: `<p><b>Numbers:</b> 0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf · 13 dreizehn · 20 zwanzig · 30 dreißig · 40 vierzig · 100 hundert.</p>
<p>Numbers above 20 are said <b>units first</b>: 21 = <i>einundzwanzig</i> (one-and-twenty), 45 = <i>fünfundvierzig</i>.</p>
<p><b>Clock:</b> Es ist 8 Uhr. · Es ist <b>halb neun</b> (= 8:30, "half to nine") · <b>Viertel nach</b> acht (8:15) · <b>Viertel vor</b> neun (8:45).</p>
<p><b>Prepositions:</b> <b>um</b> 8 Uhr (at), <b>am</b> Montag (on), <b>im</b> Januar (in).</p>
<p><b>Days:</b> Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. <b>Months:</b> Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.</p>`,
      ex: ["Es ist halb neun.|It is half past eight (8:30).", "Der Kurs beginnt um 9 Uhr.|The course starts at 9 o'clock.", "Ich habe am Montag Unterricht.|I have class on Monday.", "Mein Geburtstag ist im Mai.|My birthday is in May.", "Ich bin einundzwanzig Jahre alt.|I am twenty-one years old."],
      vocab: ["die Uhr|clock / o'clock", "die Stunde|hour", "die Minute|minute", "der Tag|day", "die Woche|week", "der Monat|month", "das Jahr|year", "heute|today", "morgen|tomorrow", "gestern|yesterday", "das Wochenende|weekend"],
      hw: [["Es ist 8:30. → Es ist halb ___.", "neun", "It is half past eight."], ["Ich stehe ___ 7 Uhr auf. (at)", "um", "I get up at 7 o'clock."], ["Der Kurs ist ___ Montag. (on)", "am", "The course is on Monday."], ["Mein Geburtstag ist ___ Juli. (in)", "im", "My birthday is in July."], ["Write 25 in letters: ___", "fünfundzwanzig", "25"], ["Heute ist Freitag, ___ ist Samstag. (tomorrow)", "morgen", "Today is Friday, tomorrow is Saturday."]],
      mcq: [["'Viertel nach drei' is ...", "3:15|2:45|3:45|4:15", 0, "quarter past three"], ["'dreißig' is ...", "13|30|33|3", 1, "dreißig = 30"], ["___ Mai (in May)", "am|um|im|an", 2, "im Mai = in May"]]
    },
    {
      id: "a1-5", title: "Accusative Case & Negation", sub: "den / einen, kein vs. nicht",
      intro: `<p>The <b>accusative</b> is the case of the direct object (what you buy, have, need, see). Only the <b>masculine</b> changes!</p>
<table class="tbl"><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominative</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>Accusative</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die</td></tr></table>
<p><b>Negation:</b> use <b>kein-</b> before nouns (kein, keine, kein, keine; masc. acc. = <i>keinen</i>) and <b>nicht</b> for verbs, adjectives and places.</p>`,
      ex: ["Ich kaufe einen Apfel.|I buy an apple.", "Er hat einen Hund.|He has a dog.", "Ich habe keine Zeit.|I have no time.", "Sie trinkt keinen Kaffee.|She doesn't drink coffee.", "Ich komme nicht aus Indien.|I don't come from India."],
      vocab: ["der Apfel|apple", "der Kaffee|coffee", "der Hund|dog", "die Katze|cat", "das Brot|bread", "die Zeit|time", "das Geld|money", "brauchen|to need", "kaufen|to buy", "haben|to have", "der Supermarkt|supermarket"],
      hw: [["Ich kaufe ___ Apfel. (a; der Apfel)", "einen", "I buy an apple."], ["Er braucht ___ Stuhl. (the; der Stuhl)", "den", "He needs the chair."], ["Ich habe ___ Auto. (no; das Auto)", "kein", "I have no car."], ["Wir haben ___ Zeit. (no; die Zeit)", "keine", "We have no time."], ["Ich trinke ___ Kaffee. (no; der Kaffee)", "keinen", "I don't drink coffee."], ["Ich bin ___ müde. (not)", "nicht", "I am not tired."]],
      mcq: [["Ich sehe ___ Mann. (der Mann)", "der|den|dem|ein", 1, "I see the man. (accusative)"], ["How do you say 'I have no money'?", "Ich habe nicht Geld.|Ich habe kein Geld.|Ich habe keine Geld.|Ich nicht habe Geld.", 1, "kein + das Geld"], ["Which word negates verbs and adjectives?", "kein|nicht|nie|nein", 1, "nicht = not"]]
    },
    {
      id: "a1-6", title: "Modal & Separable Verbs", sub: "können, müssen, wollen, möchten · aufstehen, anrufen",
      intro: `<p><b>Modal verbs</b> sit in position 2, the <b>infinitive goes to the end</b>.</p>
<table class="tbl"><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>möchten</th><th>dürfen</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>wir/sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr></table>
<p><b>Separable verbs:</b> the prefix jumps to the end. <i>aufstehen</i> → Ich stehe um 7 Uhr <b>auf</b>. Common prefixes: an-, auf-, aus-, ein-, mit-, zu-.</p>`,
      ex: ["Ich kann gut schwimmen.|I can swim well.", "Du musst Deutsch lernen.|You have to learn German.", "Ich möchte einen Tee trinken.|I would like to drink a tea.", "Der Zug kommt um 10 Uhr an.|The train arrives at 10 o'clock.", "Wir stehen früh auf.|We get up early."],
      vocab: ["können|can / to be able to", "müssen|must / to have to", "wollen|to want", "möchten|would like", "dürfen|may / to be allowed to", "aufstehen|to get up", "einkaufen|to shop", "anrufen|to call (phone)", "ankommen|to arrive", "schwimmen|to swim"],
      hw: [["Ich ___ Deutsch sprechen. (können)", "kann", "I can speak German."], ["Du ___ heute arbeiten. (müssen)", "musst", "You must work today."], ["Wir ___ ins Kino gehen. (wollen)", "wollen", "We want to go to the cinema."], ["Ich stehe um 6 Uhr ___. (aufstehen)", "auf", "I get up at 6 o'clock."], ["Er ruft mich ___. (anrufen)", "an", "He calls me."], ["Hier ___ man nicht rauchen. (dürfen)", "darf", "One may not smoke here."]],
      mcq: [["Ich ___ ein Eis essen. (möchten)", "möchte|möchtest|möchten|möchtet", 0, "I would like to eat an ice cream."], ["Where does the infinitive go in a modal sentence?", "position 2|the end|the start|after the noun", 1, "The infinitive goes to the end."], ["Ich ___ dich ___. (anrufen)", "rufe ... an|anrufe ... dich|rufen ... an|ruf ... an", 0, "I call you."]]
    }
  ]
};
