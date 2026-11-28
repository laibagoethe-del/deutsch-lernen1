window.LEVELS = window.LEVELS || {};
window.LEVELS.B2 = {
  title: "Upper-Intermediate (Fortgeschritten)",
  desc: "Argue a point, read news and academic texts, report what others said and write structured essays.",
  chapters: [
    {
      id: "b2-1", title: "Konjunktiv I (Indirect Speech)", sub: "er sei, sie habe, er komme",
      intro: `<p><b>Konjunktiv I</b> reports what someone else said, typical for <b>news and reports</b>. Formed from the infinitive stem + <b>-e, -est, -e, -en, -et, -en</b>.</p>
<table class="tbl"><tr><th></th><th>sein</th><th>haben</th><th>kommen</th></tr>
<tr><td>er/sie/es</td><td>sei</td><td>habe</td><td>komme</td></tr>
<tr><td>sie (pl.)</td><td>seien</td><td>haben*</td><td>kommen*</td></tr></table>
<p>* If Konjunktiv I looks identical to the normal present, use <b>Konjunktiv II</b> instead: <i>Sie sagen, die Preise stiegen.</i></p>
<p><b>Past:</b> er <i>habe</i> / <i>sei</i> + Partizip II: Er sagt, er <b>sei</b> nach Berlin <b>gefahren</b>.</p>`,
      ex: ["Der Minister sagte, er sei krank.|The minister said he was ill.", "Sie meinte, sie habe keine Zeit.|She said she had no time.", "Der Sprecher erklärte, die Preise stiegen.|The spokesman explained prices were rising.", "Er behauptet, er habe das nicht gewusst.|He claims he didn't know that.", "Die Zeitung berichtet, der Präsident komme morgen.|The paper reports the president is coming tomorrow."],
      vocab: ["behaupten|to claim", "berichten|to report", "erklären|to explain", "meinen|to think / to say", "der Sprecher|spokesperson", "der Minister|minister", "die Zeitung|newspaper", "die Nachricht|news item", "angeblich|allegedly", "mitteilen|to inform"],
      hw: [["Er sagt, er ___ krank. (sein, Konjunktiv I)", "sei", "He says he is ill."], ["Sie sagt, sie ___ keine Zeit. (haben, Konjunktiv I)", "habe", "She says she has no time."], ["Er meint, er ___ morgen. (kommen, Konjunktiv I)", "komme", "He says he is coming tomorrow."], ["Sie behauptet, sie ___ das nicht gewusst. (haben, Konjunktiv I)", "habe", "She claims she did not know that."], ["Er sagt, er ___ nach Berlin gefahren. (sein, Konjunktiv I)", "sei", "He says he went to Berlin."], ["Sie berichten, die Preise ___. (steigen; Konj. I looks like the indicative, so use Konj. II)", "stiegen", "They report that prices are rising."]],
      mcq: [["Konjunktiv I of 'er hat'", "hat|habe|hätte|hatte", 1, "er habe"], ["Konjunktiv I is typical in ...", "everyday talk|news reports|poems only|questions", 1, "indirect speech in the media"], ["'er sei' means ...", "he is (as reported)|he was (indicative)|he will be|he has been", 0, "reported speech"]]
    },
    {
      id: "b2-2", title: "Genitive & Genitive Prepositions", sub: "des / der, wegen, trotz, während, statt",
      intro: `<table class="tbl"><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Genitive</td><td>des + -(e)s</td><td>der</td><td>des + -(e)s</td><td>der</td></tr></table>
<p>The genitive shows possession: <i>das Auto <b>des Lehrers</b></i>. Names: <i>Annas Buch</i>.</p>
<p><b>Genitive prepositions:</b> <b>wegen</b> (because of), <b>trotz</b> (despite), <b>während</b> (during), <b>statt / anstatt</b> (instead of), <b>innerhalb</b> (within), <b>außerhalb</b> (outside of).</p>
<p>In casual speech <i>wegen</i> and <i>trotz</i> are often used with dative, but in exams and formal writing use the genitive.</p>`,
      ex: ["Das ist das Auto meines Vaters.|That is my father's car.", "Wegen des Regens bleiben wir zu Hause.|Because of the rain we stay at home.", "Trotz der Kälte gehen wir spazieren.|Despite the cold we go for a walk.", "Während des Studiums arbeitet er.|During his studies he works.", "Statt eines Autos kauft er ein Fahrrad.|Instead of a car he buys a bike."],
      vocab: ["wegen|because of", "trotz|despite", "während|during", "statt|instead of", "innerhalb|within", "außerhalb|outside of", "die Kälte|cold", "der Regen|rain", "das Studium|studies", "der Besitzer|owner"],
      hw: [["Das ist das Haus ___ Lehrers. (der Lehrer)", "des", "That is the teacher's house."], ["Wegen ___ Krankheit blieb er zu Hause. (die Krankheit)", "der", "Because of the illness he stayed at home."], ["Trotz ___ Wetters gehen wir. (das Wetter)", "des", "Despite the weather we go."], ["Das ist die Tasche ___ Frau. (die Frau)", "der", "That is the woman's bag."], ["Während ___ Ferien reisen wir. (die Ferien, pl.)", "der", "During the holidays we travel."], ["Statt ___ Kaffees trinkt er Tee. (der Kaffee)", "des", "Instead of coffee he drinks tea."]],
      mcq: [["Genitive of 'das Kind'", "des Kindes|dem Kind|den Kind|das Kindes", 0, "des Kindes = of the child"], ["'wegen' (formal) takes ...", "accusative|genitive|nominative|only dative", 1, "wegen + genitive"], ["'trotz' means ...", "because of|despite|during|instead of", 1, "trotz = despite"]]
    },
    {
      id: "b2-3", title: "Connectors for Argumentation", sub: "einerseits ... andererseits, je ... desto, zwar ... aber",
      intro: `<p>Strong connectors make essays and opinions sound structured.</p>
<ul><li><b>einerseits ... andererseits</b> – on the one hand ... on the other</li>
<li><b>zwar ... aber</b> – it's true ... but</li>
<li><b>sowohl ... als auch</b> – both ... and</li>
<li><b>weder ... noch</b> – neither ... nor</li>
<li><b>entweder ... oder</b> – either ... or</li>
<li><b>je ... desto</b> – the more ... the more (comparatives!)</li>
<li><b>außerdem</b> (besides), <b>allerdings</b> (however), <b>dennoch</b> (nevertheless), <b>folglich</b> (consequently)</li></ul>
<p>After adverbs like <i>außerdem, dennoch, folglich</i> the verb is in position 2: <i>Außerdem <b>ist</b> es billig.</i></p>`,
      ex: ["Einerseits ist das Studium teuer, andererseits bietet es gute Chancen.|On the one hand studying is expensive, on the other hand it offers good chances.", "Er ist sowohl intelligent als auch fleißig.|He is both intelligent and hardworking.", "Je mehr ich lerne, desto besser verstehe ich.|The more I study, the better I understand.", "Sie ist weder müde noch hungrig.|She is neither tired nor hungry.", "Das ist zwar schwierig, aber machbar.|That is difficult, yes, but doable."],
      vocab: ["außerdem|besides", "allerdings|however", "dennoch|nevertheless", "folglich|consequently", "die Chance|chance", "der Vorteil|advantage", "der Nachteil|disadvantage", "fleißig|hardworking", "machbar|feasible", "die Meinung|opinion"],
      hw: [["Einerseits ist es teuer, ___ gibt es viele Jobs.", "andererseits", "On the one hand it is expensive, on the other hand there are many jobs."], ["Er ist ___ klug als auch nett. (sowohl)", "sowohl", "He is both clever and nice."], ["Sie mag ___ Fisch noch Fleisch. (weder)", "weder", "She likes neither fish nor meat."], ["Je mehr du übst, ___ besser wirst du.", "desto", "The more you practise, the better you get."], ["Das Hotel ist billig. ___ ist es sehr sauber. (besides)", "Außerdem", "The hotel is cheap. Besides, it is very clean."], ["Du kannst entweder Tee ___ Kaffee haben.", "oder", "You can have either tea or coffee."]],
      mcq: [["'je ... desto' expresses ...", "contrast|a proportional increase|reason|time", 1, "the more ... the more"], ["'dennoch' means ...", "therefore|nevertheless|besides|before", 1, "dennoch = nevertheless"], ["'weder ... noch' means ...", "either ... or|neither ... nor|both ... and|not only", 1, "neither ... nor"]]
    },
    {
      id: "b2-4", title: "Verbs with Prepositions", sub: "warten auf, denken an, sich bewerben um, darauf / worauf",
      intro: `<p>Many verbs need a <b>fixed preposition</b> and a fixed case. Learn them as a unit!</p>
<table class="tbl"><tr><th>Verb + preposition</th><th>Case</th></tr>
<tr><td>warten <b>auf</b></td><td>+ Akk.</td></tr>
<tr><td>denken <b>an</b></td><td>+ Akk.</td></tr>
<tr><td>sprechen <b>über</b></td><td>+ Akk.</td></tr>
<tr><td>sich bewerben <b>um</b></td><td>+ Akk.</td></tr>
<tr><td>teilnehmen <b>an</b></td><td>+ Dat.</td></tr>
<tr><td>träumen <b>von</b></td><td>+ Dat.</td></tr>
<tr><td>abhängen <b>von</b></td><td>+ Dat.</td></tr>
<tr><td>sich beschäftigen <b>mit</b></td><td>+ Dat.</td></tr></table>
<p><b>Questions:</b> things → <i>wo(r)</i> + prep.: <i>Worauf wartest du?</i> People → prep. + wen/wem: <i>Auf wen wartest du?</i></p>
<p><b>Answers:</b> things → <i>da(r)</i> + prep.: <i>Ich warte darauf.</i> People → prep. + pronoun: <i>Ich warte auf ihn.</i></p>`,
      ex: ["Ich warte auf den Bus.|I am waiting for the bus.", "Worauf wartest du? – Auf den Bus.|What are you waiting for? – For the bus.", "Wir sprechen über das Thema.|We are talking about the topic.", "Er bewirbt sich um eine Stelle.|He is applying for a job.", "Ich freue mich darauf.|I look forward to it."],
      vocab: ["warten auf|to wait for", "denken an|to think of", "sprechen über|to talk about", "teilnehmen an|to take part in", "sich bewerben um|to apply for", "abhängen von|to depend on", "träumen von|to dream of", "sich beschäftigen mit|to deal with", "das Thema|topic", "die Bewerbung|application"],
      hw: [["Ich warte ___ meinen Freund. (auf)", "auf", "I am waiting for my friend."], ["Er denkt oft ___ seine Familie. (an)", "an", "He often thinks of his family."], ["Sie nimmt ___ dem Kurs teil. (an)", "an", "She takes part in the course."], ["___ sprecht ihr? – Über Politik. (wo + preposition)", "Worüber", "What are you talking about? – About politics."], ["Ich träume ___ einem Haus. (von)", "von", "I dream of a house."], ["Es hängt ___ dem Wetter ab. (von)", "von", "It depends on the weather."]],
      mcq: [["'sich bewerben' takes ...", "für|um|an|auf", 1, "sich bewerben um"], ["Question for things: ___ wartest du?", "Auf was|Worauf|Auf wen|Woran", 1, "Worauf wartest du?"], ["Pronominal adverb for 'an das Problem'", "daran|dafür|darum|dabei", 0, "daran = on it / of it"]]
    },
    {
      id: "b2-5", title: "Participles as Adjectives & Nominalisation", sub: "der lachende Mann, die Entscheidung",
      intro: `<p><b>Partizip I</b> = infinitive + <b>d</b> (active, ongoing): <i>der lachende Mann</i> = the man who is laughing.</p>
<p><b>Partizip II</b> = completed / passive: <i>das gelöste Problem</i> = the solved problem.</p>
<p><b>Extended participial attribute</b> (formal writing): <i>die von der Regierung beschlossenen Maßnahmen</i> = the measures decided by the government.</p>
<p><b>Nominalisation</b> (noun style): entscheiden → <i>die Entscheidung</i>, entwickeln → <i>die Entwicklung</i>, schwierig → <i>die Schwierigkeit</i>. Endings -ung, -heit, -keit, -schaft are always <b>feminine</b>.</p>`,
      ex: ["Der schlafende Hund liegt vor der Tür.|The sleeping dog lies in front of the door.", "Das gelöste Problem war einfach.|The solved problem was simple.", "Die steigenden Preise machen vielen Sorgen.|The rising prices worry many people.", "Die Entscheidung des Gerichts war überraschend.|The court's decision was surprising.", "Die Entwicklung der Technik ist schnell.|The development of technology is fast."],
      vocab: ["die Entscheidung|decision", "die Entwicklung|development", "die Regierung|government", "die Maßnahme|measure", "überraschend|surprising", "steigen|to rise", "lösen|to solve", "die Sorge|worry", "das Gericht|court", "die Wirtschaft|economy"],
      hw: [["der ___ Mann (lachen → Partizip I)", "lachende", "the laughing man"], ["die ___ Preise (steigen → Partizip I)", "steigenden", "the rising prices"], ["das ___ Buch (lesen → Partizip II)", "gelesene", "the book that was read"], ["entscheiden → die ___", "Entscheidung", "decision"], ["entwickeln → die ___", "Entwicklung", "development"], ["schwierig → die ___", "Schwierigkeit", "difficulty"]],
      mcq: [["Partizip I of 'singen'", "gesungen|singend|singt|gesinget", 1, "singend = singing"], ["Nominalisation of 'bewerben'", "die Bewerbung|das Bewerben|der Bewerb|die Bewerbheit", 0, "die Bewerbung = application"], ["Nouns ending in -keit / -heit / -ung are ...", "masculine|feminine|neuter|plural only", 1, "always feminine (die)"]]
    },
    {
      id: "b2-6", title: "Konjunktiv II of the Past", sub: "hätte / wäre + Partizip II",
      intro: `<p>For <b>unreal past situations</b> and <b>regrets</b>: <b>hätte</b> or <b>wäre</b> + Partizip II.</p>
<ul><li><i>Wenn ich mehr gelernt <b>hätte</b>, <b>hätte</b> ich die Prüfung bestanden.</i> (I didn't study; I didn't pass.)</li>
<li><i>Wenn wir früher losgefahren <b>wären</b>, <b>wären</b> wir pünktlich angekommen.</i></li>
<li><b>Regret with a modal:</b> Du <b>hättest</b> mich anrufen <b>sollen</b>. (You should have called me.)</li>
<li><b>Without wenn:</b> <i>Hätte ich das gewusst, wäre ich nicht gekommen.</i></li></ul>
<p>Use <b>wäre</b> with sein-verbs (gehen, fahren, kommen, bleiben), <b>hätte</b> with all others.</p>`,
      ex: ["Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.|If I had studied more, I would have passed the exam.", "Wenn wir früher losgefahren wären, wären wir pünktlich angekommen.|If we had left earlier, we would have arrived on time.", "Ich hätte dir gern geholfen.|I would gladly have helped you.", "Du hättest mich anrufen sollen.|You should have called me.", "Hätte ich das gewusst, wäre ich nicht gekommen.|Had I known that, I wouldn't have come."],
      vocab: ["bestehen|to pass (an exam)", "verpassen|to miss", "bereuen|to regret", "die Prüfung|exam", "rechtzeitig|in time", "losfahren|to set off", "der Fehler|mistake", "vermeiden|to avoid", "leider|unfortunately", "das Ergebnis|result"],
      hw: [["Wenn ich gelernt ___, hätte ich bestanden. (haben)", "hätte", "If I had studied, I would have passed."], ["Wenn wir früher gegangen ___, wären wir pünktlich gewesen. (sein)", "wären", "If we had left earlier, we would have been on time."], ["Ich ___ dir gern geholfen. (haben, Konj. II)", "hätte", "I would gladly have helped you."], ["Du ___ mich anrufen sollen. (haben, Konj. II)", "hättest", "You should have called me."], ["Wir ___ nicht gekommen, wenn wir das gewusst hätten. (sein)", "wären", "We wouldn't have come if we had known."], ["Hätte ich Zeit gehabt, ___ ich gekommen. (sein)", "wäre", "If I had had time, I would have come."]],
      mcq: [["Which is Konjunktiv II of the past?", "Ich hätte gesagt|Ich sagte|Ich habe gesagt|Ich sage", 0, "I would have said"], ["'hätte ... gehabt' means ...", "had had (unreal)|has had|will have|had (real)", 0, "would have had"], ["'Du hättest kommen sollen' =", "You should have come|You must come|You can come|You came", 0, "You should have come."]]
    }
  ]
};
