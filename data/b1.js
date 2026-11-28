window.LEVELS = window.LEVELS || {};
window.LEVELS.B1 = {
  title: "Intermediate (Mittelstufe)",
  desc: "Express opinions and plans, tell stories, write formal letters and prepare for the Goethe B1 exam.",
  chapters: [
    {
      id: "b1-1", title: "Präteritum", sub: "regular & irregular verbs in narration",
      intro: `<p>The <b>Präteritum</b> is used mainly in <b>writing</b> (stories, news, reports).</p>
<ul><li><b>Regular:</b> stem + -te → machen → <i>machte</i>, wohnen → <i>wohnte</i></li>
<li><b>Irregular:</b> vowel change → gehen → <i>ging</i>, sehen → <i>sah</i>, kommen → <i>kam</i>, schreiben → <i>schrieb</i></li></ul>
<table class="tbl"><tr><th>Person</th><th>machen</th><th>gehen</th></tr>
<tr><td>ich</td><td>machte</td><td>ging</td></tr>
<tr><td>du</td><td>machtest</td><td>gingst</td></tr>
<tr><td>er/sie/es</td><td>machte</td><td>ging</td></tr>
<tr><td>wir</td><td>machten</td><td>gingen</td></tr>
<tr><td>ihr</td><td>machtet</td><td>gingt</td></tr>
<tr><td>sie/Sie</td><td>machten</td><td>gingen</td></tr></table>
<p>Learn the irregular forms from the verb table in <b>Extras</b>.</p>`,
      ex: ["Er ging jeden Tag zur Schule.|He went to school every day.", "Sie machte ihre Hausaufgaben.|She did her homework.", "Wir sahen einen interessanten Film.|We saw an interesting film.", "Der Zug kam pünktlich an.|The train arrived on time.", "Ich schrieb ihm einen Brief.|I wrote him a letter."],
      vocab: ["der Film|film", "der Brief|letter", "pünktlich|on time", "die Geschichte|story / history", "erzählen|to tell", "passieren|to happen", "früher|earlier / in the past", "damals|back then", "plötzlich|suddenly", "schließlich|finally"],
      hw: [["Er ___ in Hamburg. (wohnen, Präteritum)", "wohnte", "He lived in Hamburg."], ["Wir ___ nach Wien. (fahren, Präteritum)", "fuhren", "We went to Vienna."], ["Sie ___ den Film. (sehen, Präteritum; sie = she)", "sah", "She saw the film."], ["Ich ___ ihm die Wahrheit. (sagen)", "sagte", "I told him the truth."], ["Der Lehrer ___ ein Buch. (nehmen)", "nahm", "The teacher took a book."], ["Du ___ gestern sehr früh hier. (sein)", "warst", "You were here very early yesterday."]],
      mcq: [["Präteritum of 'gehen' (er)", "gehte|ging|gegangen|geht", 1, "er ging = he went"], ["Präteritum of 'kommen' (wir)", "kamen|kommten|kamt|gekommen", 0, "wir kamen = we came"], ["The Präteritum is mostly used in ...", "everyday speech|written narration|questions only|never", 1, "stories, news, reports"]]
    },
    {
      id: "b1-2", title: "Relative Clauses", sub: "der Mann, der ... / die Frau, die ...",
      intro: `<p>A relative clause gives more information about a noun. The pronoun takes the <b>gender and number</b> of the noun, and the <b>case</b> from its role in the relative clause. The verb goes to the <b>end</b>. Commas on both sides.</p>
<table class="tbl"><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominative</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Accusative</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dative</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr></table>
<p>With prepositions: <i>der Freund, <b>mit dem</b> ich lerne</i>.</p>`,
      ex: ["Das ist der Mann, der neben mir wohnt.|That is the man who lives next to me.", "Die Frau, die ich gestern getroffen habe, ist Ärztin.|The woman whom I met yesterday is a doctor.", "Das Buch, das ich lese, ist spannend.|The book that I am reading is exciting.", "Der Kollege, dem ich geholfen habe, hat sich bedankt.|The colleague whom I helped thanked me.", "Das sind die Studenten, mit denen ich lerne.|Those are the students with whom I study."],
      vocab: ["der Kollege|colleague", "die Ärztin|female doctor", "spannend|exciting", "sich bedanken|to say thanks", "der Nachbar|neighbour", "die Wohnung|flat / apartment", "vermieten|to rent out", "die Firma|company", "der Vertrag|contract", "empfehlen|to recommend"],
      hw: [["Der Mann, ___ dort steht, ist mein Chef. (nominative m)", "der", "The man who is standing there is my boss."], ["Das Mädchen, ___ ich helfe, heißt Lisa. (dative n)", "dem", "The girl whom I help is called Lisa."], ["Die Wohnung, ___ ich mieten möchte, ist teuer. (accusative f)", "die", "The flat that I want to rent is expensive."], ["Die Kinder, mit ___ ich spiele, sind nett. (dative pl)", "denen", "The children with whom I play are nice."], ["Das Auto, ___ er gekauft hat, ist neu. (accusative n)", "das", "The car that he bought is new."], ["Der Film, ___ wir gesehen haben, war gut. (accusative m)", "den", "The film that we saw was good."]],
      mcq: [["Der Lehrer, ___ ich vertraue, ist nett. (vertrauen + dative)", "der|den|dem|dessen", 2, "The teacher whom I trust is nice."], ["In a relative clause the verb goes ...", "to position 2|to the end|first|before the pronoun", 1, "Verb at the end."], ["Die Frau, ___ ich liebe (accusative f)", "die|der|den|das", 0, "The woman whom I love."]]
    },
    {
      id: "b1-3", title: "Passive Voice", sub: "werden + Partizip II",
      intro: `<p><b>Passive</b> = <b>werden</b> + <b>Partizip II</b>. The focus is on the action, not the doer.</p>
<table class="tbl"><tr><th>Tense</th><th>Form</th></tr>
<tr><td>Präsens</td><td>Das Haus <b>wird gebaut</b>.</td></tr>
<tr><td>Präteritum</td><td>Das Haus <b>wurde gebaut</b>.</td></tr>
<tr><td>Perfekt</td><td>Das Haus <b>ist gebaut worden</b>.</td></tr>
<tr><td>with modal</td><td>Das Haus <b>muss gebaut werden</b>.</td></tr></table>
<p>The doer (if named) is introduced by <b>von</b> + dative. <b>Zustandspassiv</b> (state): sein + Partizip II → <i>Die Tür ist geschlossen.</i></p>`,
      ex: ["Das Auto wird repariert.|The car is being repaired.", "Der Brief wurde gestern geschrieben.|The letter was written yesterday.", "Das Essen wird von meiner Mutter gekocht.|The food is cooked by my mother.", "Hier wird Deutsch gesprochen.|German is spoken here.", "Die Hausaufgaben müssen gemacht werden.|The homework must be done."],
      vocab: ["reparieren|to repair", "bauen|to build", "kochen|to cook", "öffnen|to open", "schließen|to close", "liefern|to deliver", "die Rechnung|bill / invoice", "bezahlen|to pay", "erfinden|to invent", "die Maschine|machine"],
      hw: [["Das Haus ___ gebaut. (werden, Präsens)", "wird", "The house is being built."], ["Die Rechnung ___ bezahlt. (werden, Präteritum)", "wurde", "The bill was paid."], ["Die Fenster werden vom Hausmeister ___. (öffnen)", "geöffnet", "The windows are opened by the caretaker."], ["Hier ___ nicht geraucht. (werden)", "wird", "Smoking is not allowed here (lit.: is not smoked)."], ["Die Pakete ___ morgen geliefert. (werden; plural)", "werden", "The parcels are being delivered tomorrow."], ["Das Problem muss gelöst ___. (werden)", "werden", "The problem must be solved."]],
      mcq: [["'Das Buch wurde geschrieben' is ...", "Präsens passive|Präteritum passive|Perfekt active|Futur", 1, "The book was written."], ["The doer in a passive sentence is introduced by ...", "durch|von|mit|bei", 1, "von + dative"], ["The auxiliary verb of the passive is ...", "haben|sein|werden|können", 2, "werden + Partizip II"]]
    },
    {
      id: "b1-4", title: "Konjunktiv II", sub: "wishes, polite requests, advice, unreal conditions",
      intro: `<p>Most verbs use <b>würde + infinitive</b>. A few common verbs have their own forms:</p>
<table class="tbl"><tr><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>sollen</th></tr>
<tr><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>sollte</td></tr></table>
<ul><li><b>Wishes:</b> Ich wäre gern reich.</li>
<li><b>Polite requests:</b> Könnten Sie mir helfen?</li>
<li><b>Advice:</b> Du solltest mehr schlafen. / An deiner Stelle würde ich ...</li>
<li><b>Unreal condition:</b> Wenn ich Zeit hätte, würde ich reisen.</li></ul>`,
      ex: ["Wenn ich Zeit hätte, würde ich reisen.|If I had time, I would travel.", "Könnten Sie mir bitte helfen?|Could you please help me?", "Du solltest mehr schlafen.|You should sleep more.", "Ich wäre gern reich.|I would like to be rich.", "An deiner Stelle würde ich das nicht tun.|In your place I wouldn't do that."],
      vocab: ["der Rat|advice", "der Wunsch|wish", "reich|rich", "die Stelle|place / position", "reisen|to travel", "gewinnen|to win", "die Möglichkeit|possibility", "vielleicht|maybe", "eigentlich|actually", "höflich|polite"],
      hw: [["Wenn ich reich ___, würde ich ein Haus kaufen. (sein)", "wäre", "If I were rich, I would buy a house."], ["Wenn er Zeit ___, käme er. (haben)", "hätte", "If he had time, he would come."], ["___ Sie mir bitte helfen? (können)", "Könnten", "Could you please help me?"], ["Du ___ zum Arzt gehen. (sollen)", "solltest", "You should go to the doctor."], ["Ich ___ gern Pilot. (sein)", "wäre", "I would like to be a pilot."], ["An deiner Stelle ___ ich das lernen. (würde)", "würde", "In your place I would learn that."]],
      mcq: [["Konjunktiv II of 'haben' (ich)", "habe|hätte|hatte|würde haben", 1, "ich hätte = I would have"], ["Which is a polite request?", "Gib mir Wasser!|Könnten Sie mir Wasser geben?|Ich gebe Wasser.|Du gibst Wasser.", 1, "Could you give me water?"], ["'Wenn ich du wäre, ...' expresses ...", "a fact|an unreal situation|the past|a command", 1, "If I were you ..."]]
    },
    {
      id: "b1-5", title: "Adjective Endings", sub: "after der / ein / no article",
      intro: `<table class="tbl"><tr><th colspan="5">After the definite article (der / die / das)</th></tr>
<tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nom.</td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr>
<tr><td>Akk.</td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr>
<tr><td>Dat.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<table class="tbl"><tr><th colspan="4">After the indefinite article (ein / eine)</th></tr>
<tr><th></th><th>m</th><th>f</th><th>n</th></tr>
<tr><td>Nom.</td><td>-er</td><td>-e</td><td>-es</td></tr>
<tr><td>Akk.</td><td>-en</td><td>-e</td><td>-es</td></tr>
<tr><td>Dat.</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<p><b>No article:</b> the adjective takes the article ending: <i>guter Kaffee, frische Milch, kaltes Wasser</i>.</p>`,
      ex: ["Der neue Lehrer ist nett.|The new teacher is nice.", "Ich kaufe einen roten Pullover.|I buy a red pullover.", "Sie wohnt in einer kleinen Wohnung.|She lives in a small flat.", "Das ist ein interessantes Buch.|That is an interesting book.", "Wir haben schönes Wetter.|We have nice weather."],
      vocab: ["neu|new", "klein|small", "groß|big", "rot|red", "schön|beautiful / nice", "interessant|interesting", "dunkel|dark", "modern|modern", "freundlich|friendly", "das Wetter|weather"],
      hw: [["Der ___ Mann ist nett. (alt)", "alte", "The old man is nice."], ["Ich sehe den ___ Hund. (klein)", "kleinen", "I see the small dog."], ["Sie trägt ein ___ Kleid. (rot)", "rotes", "She wears a red dress."], ["Er hat eine ___ Idee. (gut)", "gute", "He has a good idea."], ["Wir wohnen in einem ___ Haus. (groß)", "großen", "We live in a big house."], ["Das ist ein ___ Auto. (neu)", "neues", "That is a new car."]],
      mcq: [["Ich kaufe einen ___ Tisch.", "große|großen|großer|großes", 1, "I buy a big table. (acc. m)"], ["After a dative article the ending is mostly ...", "-e|-en|-er|-es", 1, "-en"], ["Das ist eine ___ Stadt.", "schöne|schönen|schöner|schönes", 0, "That is a beautiful city."]]
    },
    {
      id: "b1-6", title: "Connectors", sub: "obwohl, damit, um ... zu, nachdem, trotzdem, deshalb",
      intro: `<p><b>Subordinating</b> (verb at the end): <b>obwohl</b> (although), <b>damit</b> (so that), <b>falls</b> (in case), <b>während</b> (while), <b>bevor</b> (before), <b>nachdem</b> (after, with Perfekt / Plusquamperfekt), <b>seit(dem)</b> (since).</p>
<p><b>um ... zu + infinitive</b> (in order to) when the subject is the same: <i>Ich lerne, <b>um</b> zu studieren.</i> If the subject differs, use <b>damit</b>.</p>
<p><b>Adverbs</b> (verb stays in position 2 right after them): <b>deshalb / deswegen</b> (therefore), <b>trotzdem</b> (nevertheless): <i>Es regnet, trotzdem gehe ich spazieren.</i></p>`,
      ex: ["Obwohl es regnet, gehe ich spazieren.|Although it is raining, I go for a walk.", "Ich lerne Deutsch, um in Deutschland zu studieren.|I learn German in order to study in Germany.", "Er spart Geld, damit seine Kinder studieren können.|He saves money so that his children can study.", "Nachdem ich gegessen hatte, ging ich schlafen.|After I had eaten, I went to sleep.", "Es regnet, trotzdem gehe ich spazieren.|It is raining, nevertheless I go for a walk."],
      vocab: ["obwohl|although", "damit|so that", "um ... zu|in order to", "falls|in case", "während|while / during", "bevor|before", "nachdem|after", "trotzdem|nevertheless", "deshalb|therefore", "sparen|to save"],
      hw: [["___ ich müde war, habe ich gelernt.", "Obwohl", "Although I was tired, I studied."], ["Ich spare Geld, ___ ich ein Auto kaufen kann.", "damit", "I save money so that I can buy a car."], ["Er geht ins Büro, ___ zu arbeiten. (um / damit)", "um", "He goes to the office to work."], ["Es ist spät. ___ bleibe ich noch. (trotzdem / obwohl)", "Trotzdem", "It is late. Nevertheless I'm staying."], ["___ du gehst, ruf mich an. (before)", "Bevor", "Before you go, call me."], ["Er ist krank, ___ bleibt er zu Hause. (deshalb)", "deshalb", "He is ill, therefore he stays at home."]],
      mcq: [["Which word sends the verb to the end?", "deshalb|trotzdem|obwohl|außerdem", 2, "obwohl = subordinating"], ["'um ... zu' is used when ...", "the subjects differ|the subject is the same|always|never", 1, "same subject"], ["'bevor' means ...", "after|before|while|because", 1, "bevor = before"]]
    }
  ]
};
