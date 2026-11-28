window.LEVELS = window.LEVELS || {};
window.LEVELS.A2 = {
  title: "Elementary (Grundstufe)",
  desc: "Talk about the past, give reasons, describe places and people, and handle everyday situations.",
  chapters: [
    {
      id: "a2-1", title: "Perfekt (Past Tense)", sub: "haben / sein + Partizip II",
      intro: `<p>The <b>Perfekt</b> is the everyday past tense: <b>haben</b> or <b>sein</b> (position 2) + <b>Partizip II</b> (end of the sentence).</p>
<ul><li><b>Regular:</b> ge- + stem + -t → machen → <i>gemacht</i>, lernen → <i>gelernt</i></li>
<li><b>Irregular:</b> ge- + stem + -en → gehen → <i>gegangen</i>, essen → <i>gegessen</i></li>
<li><b>Separable:</b> prefix + ge → einkaufen → <i>eingekauft</i>, aufstehen → <i>aufgestanden</i></li>
<li><b>-ieren verbs:</b> no ge- → studieren → <i>studiert</i></li></ul>
<p>Use <b>sein</b> for movement and change of state (gehen, fahren, kommen, bleiben, werden). All others use <b>haben</b>.</p>`,
      ex: ["Ich habe gestern Deutsch gelernt.|I learned German yesterday.", "Wir sind nach Berlin gefahren.|We travelled to Berlin.", "Sie hat eine E-Mail geschrieben.|She wrote an email.", "Er ist zu Hause geblieben.|He stayed at home.", "Ich habe im Supermarkt eingekauft.|I shopped at the supermarket."],
      vocab: ["gestern|yesterday", "letzte Woche|last week", "schreiben (geschrieben)|to write", "essen (gegessen)|to eat", "sehen (gesehen)|to see", "bleiben (geblieben)|to stay", "fahren (gefahren)|to travel / to drive", "besuchen|to visit", "die Reise|trip", "der Urlaub|holiday", "treffen (getroffen)|to meet"],
      hw: [["Ich habe Fußball ___. (spielen)", "gespielt", "I played football."], ["Er ist nach Hause ___. (gehen)", "gegangen", "He went home."], ["Wir haben Pizza ___. (essen)", "gegessen", "We ate pizza."], ["Sie hat Medizin ___. (studieren)", "studiert", "She studied medicine."], ["Ich bin spät ___. (aufstehen)", "aufgestanden", "I got up late."], ["Ihr habt viel ___. (lernen)", "gelernt", "You learned a lot."]],
      mcq: [["Ich ___ gestern im Kino gewesen.", "habe|bin|werde|hat", 1, "I was at the cinema yesterday."], ["Partizip II of 'machen'", "gemacht|gemachen|gemachte|macht", 0, "gemacht = made / done"], ["Partizip II of 'studieren'", "gestudiert|studiert|studieret|studierten", 1, "-ieren verbs have no ge-"]]
    },
    {
      id: "a2-2", title: "Dative Case", sub: "dem / der / dem / den, mir / dir / ihm",
      intro: `<table class="tbl"><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>Nominative</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dative</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> + -n</td></tr></table>
<p><b>Pronouns:</b> mir, dir, ihm, ihr, ihm, uns, euch, ihnen / Ihnen.</p>
<p><b>Always dative:</b> aus, bei, mit, nach, seit, von, zu, gegenüber.</p>
<p><b>Verbs with dative:</b> helfen, gehören, gefallen, schmecken, danken, schenken.</p>`,
      ex: ["Ich fahre mit dem Bus zur Uni.|I go to university by bus.", "Er wohnt bei seinen Eltern.|He lives with his parents.", "Das Buch gehört mir.|The book belongs to me.", "Kannst du mir helfen?|Can you help me?", "Nach dem Kurs gehe ich nach Hause.|After the course I go home."],
      vocab: ["helfen|to help", "gehören|to belong to", "gefallen|to please / to like", "schmecken|to taste", "danken|to thank", "schenken|to give (as a gift)", "der Bus|bus", "die Eltern|parents", "die Uni|university", "das Geschenk|gift"],
      hw: [["Ich fahre mit ___ Zug. (der Zug)", "dem", "I travel by train."], ["Sie kommt aus ___ Türkei. (die Türkei)", "der", "She comes from Turkey."], ["Er hilft ___. (ich)", "mir", "He helps me."], ["Das Auto gehört ___. (er)", "ihm", "The car belongs to him."], ["Wir gehen zu ___ Arzt. (der Arzt)", "dem", "We go to the doctor."], ["Die Jacke gefällt ___. (sie = she)", "ihr", "She likes the jacket."]],
      mcq: [["Which preposition always takes the dative?", "für|mit|durch|ohne", 1, "mit = with (always dative)"], ["Ich gebe ___ Kind ein Buch. (das Kind)", "das|dem|den|des", 1, "I give the child a book."], ["'mir' is the dative of ...", "du|ich|er|wir", 1, "mir = to me"]]
    },
    {
      id: "a2-3", title: "Two-Way Prepositions", sub: "an, auf, in, über, unter, vor, hinter, neben, zwischen",
      intro: `<p>These nine prepositions take <b>dative</b> or <b>accusative</b>:</p>
<ul><li><b>Wo?</b> (where, position) → <b>dative</b>: Das Buch liegt <i>auf dem Tisch</i>.</li>
<li><b>Wohin?</b> (where to, movement) → <b>accusative</b>: Ich lege das Buch <i>auf den Tisch</i>.</li></ul>
<p><b>Contractions:</b> in dem = <i>im</i>, an dem = <i>am</i>, in das = <i>ins</i>, an das = <i>ans</i>.</p>
<p><b>Position vs. movement verbs:</b> liegen / legen, stehen / stellen, hängen / hängen, sitzen / setzen.</p>`,
      ex: ["Das Buch liegt auf dem Tisch.|The book is lying on the table.", "Ich lege das Buch auf den Tisch.|I put the book on the table.", "Wir sind in der Stadt.|We are in the city.", "Wir fahren in die Stadt.|We are going into the city.", "Die Lampe hängt über dem Sofa.|The lamp hangs above the sofa."],
      vocab: ["liegen|to lie (be lying)", "legen|to lay / to put (flat)", "stehen|to stand", "stellen|to place (upright)", "hängen|to hang", "sitzen|to sit", "setzen|to set / to sit down", "das Sofa|sofa", "die Stadt|city", "die Wand|wall"],
      hw: [["Das Bild hängt an ___ Wand. (Wo? die Wand)", "der", "The picture hangs on the wall."], ["Ich hänge das Bild an ___ Wand. (Wohin? die Wand)", "die", "I hang the picture on the wall."], ["Er sitzt auf ___ Stuhl. (Wo? der Stuhl)", "dem", "He sits on the chair."], ["Sie stellt die Vase auf ___ Tisch. (Wohin? der Tisch)", "den", "She puts the vase on the table."], ["Wir gehen in ___ Park. (Wohin? der Park)", "den", "We go into the park."], ["Die Katze schläft unter ___ Bett. (Wo? das Bett)", "dem", "The cat sleeps under the bed."]],
      mcq: [["'Wohin?' takes ...", "nominative|accusative|dative|genitive", 1, "Movement = accusative."], ["Der Hund liegt ___ Sofa. (position)", "auf das|auf dem|auf den|auf der", 1, "Wo? → dative: auf dem Sofa"], ["'ins' = ...", "in dem|in das|in der|in die", 1, "ins = in das"]]
    },
    {
      id: "a2-4", title: "Comparison", sub: "Komparativ & Superlativ",
      intro: `<table class="tbl"><tr><th>Positive</th><th>Comparative</th><th>Superlative</th></tr>
<tr><td>schnell</td><td>schneller</td><td>am schnellsten</td></tr>
<tr><td>alt</td><td>älter</td><td>am ältesten</td></tr>
<tr><td>groß</td><td>größer</td><td>am größten</td></tr>
<tr><td>jung</td><td>jünger</td><td>am jüngsten</td></tr>
<tr><td>gut</td><td>besser</td><td>am besten</td></tr>
<tr><td>viel</td><td>mehr</td><td>am meisten</td></tr>
<tr><td>gern</td><td>lieber</td><td>am liebsten</td></tr></table>
<p><b>Than</b> = <i>als</i> (älter <b>als</b> ich). <b>As ... as</b> = <i>so ... wie</i> (so groß <b>wie</b> du).</p>`,
      ex: ["Mein Bruder ist älter als ich.|My brother is older than me.", "Berlin ist größer als Bonn.|Berlin is bigger than Bonn.", "Ich esse am liebsten Reis.|I like eating rice best.", "Sie ist so groß wie ihr Vater.|She is as tall as her father.", "Dieses Auto ist am teuersten.|This car is the most expensive."],
      vocab: ["schnell|fast", "langsam|slow", "teuer|expensive", "billig|cheap", "schwer|heavy / difficult", "leicht|light / easy", "jung|young", "alt|old", "gesund|healthy", "der Unterschied|difference"],
      hw: [["Ein Auto ist ___ als ein Fahrrad. (schnell)", "schneller", "A car is faster than a bike."], ["Mein Vater ist ___ als meine Mutter. (alt)", "älter", "My father is older than my mother."], ["Das Essen hier ist ___ als dort. (gut)", "besser", "The food here is better than there."], ["Ich trinke ___ Tee als Kaffee. (gern)", "lieber", "I prefer tea to coffee."], ["Sie ist so schön ___ ihre Schwester.", "wie", "She is as beautiful as her sister."], ["Das ist am ___. (teuer)", "teuersten", "That is the most expensive."]],
      mcq: [["Superlative of 'groß'", "am größten|am großten|am großsten|am größtesten", 0, "groß → größer → am größten"], ["'as ... as' is ...", "als ... als|so ... wie|wie ... so|mehr ... als", 1, "so groß wie = as tall as"], ["Comparative of 'gut'", "guter|besser|bester|mehr gut", 1, "gut → besser → am besten"]]
    },
    {
      id: "a2-5", title: "Subordinate Clauses", sub: "weil, dass, wenn, ob",
      intro: `<p>After <b>weil</b> (because), <b>dass</b> (that), <b>wenn</b> (if / when), <b>ob</b> (whether) the conjugated verb goes to the <b>end</b>.</p>
<p>Ich lerne Deutsch, <b>weil</b> ich in Deutschland <b>studieren möchte</b>.</p>
<p>Separable verbs stay joined at the end: <i>weil er früh aufsteht</i>.</p>
<p>If the subordinate clause comes first, the main clause starts with its verb: <i>Weil ich krank bin, bleibe ich zu Hause.</i></p>`,
      ex: ["Ich lerne Deutsch, weil ich in Deutschland studieren möchte.|I learn German because I want to study in Germany.", "Ich glaube, dass er krank ist.|I believe that he is ill.", "Wenn es regnet, bleibe ich zu Hause.|If it rains, I stay at home.", "Weißt du, ob der Kurs heute beginnt?|Do you know whether the course starts today?", "Er kommt nicht, weil er arbeiten muss.|He is not coming because he has to work."],
      vocab: ["weil|because", "dass|that", "wenn|if / when", "ob|whether", "glauben|to believe", "wissen|to know (a fact)", "hoffen|to hope", "krank|ill", "regnen|to rain", "der Grund|reason"],
      hw: [["Ich bleibe zu Hause, weil ich krank ___. (sein)", "bin", "I stay at home because I am ill."], ["Er sagt, dass er morgen ___. (kommen)", "kommt", "He says that he is coming tomorrow."], ["Wenn du Zeit ___, ruf mich an. (haben)", "hast", "If you have time, call me."], ["Ich weiß nicht, ob sie heute ___. (arbeiten)", "arbeitet", "I don't know if she works today."], ["Ich lerne viel, weil ich die Prüfung bestehen ___. (wollen)", "will", "I study a lot because I want to pass the exam."], ["Sie ist müde, weil sie früh ___. (aufstehen)", "aufsteht", "She is tired because she gets up early."]],
      mcq: [["Choose the correct sentence.", "Ich bleibe hier, weil ich habe Zeit.|Ich bleibe hier, weil ich Zeit habe.|Ich bleibe hier, weil habe ich Zeit.|Ich bleibe hier weil, ich Zeit habe.", 1, "I stay here because I have time."], ["In a subordinate clause the conjugated verb goes ...", "to position 2|to the end|to the start|after the subject only", 1, "Verb at the end."], ["'ob' means ...", "because|that|whether|when", 2, "ob = whether / if"]]
    },
    {
      id: "a2-6", title: "Reflexive Verbs & Präteritum of sein / haben / Modals", sub: "mich, dich, sich · war, hatte, konnte",
      intro: `<p><b>Reflexive pronouns:</b> ich <i>mich</i>, du <i>dich</i>, er/sie/es <i>sich</i>, wir <i>uns</i>, ihr <i>euch</i>, sie/Sie <i>sich</i>.</p>
<p>Common: sich freuen (auf / über), sich interessieren für, sich treffen, sich beeilen, sich erinnern an.</p>
<table class="tbl"><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th></tr>
<tr><td>ich / er</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td></tr>
<tr><td>wir / sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td></tr></table>
<p>For these verbs the Präteritum is preferred over the Perfekt, even in speech.</p>`,
      ex: ["Ich freue mich auf das Wochenende.|I'm looking forward to the weekend.", "Er interessiert sich für Politik.|He is interested in politics.", "Wir treffen uns um drei Uhr.|We meet at three o'clock.", "Gestern war ich krank.|Yesterday I was ill.", "Ich musste lange warten.|I had to wait a long time."],
      vocab: ["sich freuen|to be happy / to look forward", "sich waschen|to wash oneself", "sich treffen|to meet", "sich beeilen|to hurry", "sich ausruhen|to rest", "sich erinnern (an)|to remember", "sich interessieren (für)|to be interested (in)", "sich entschuldigen|to apologise", "sich fühlen|to feel", "sich setzen|to sit down"],
      hw: [["Ich freue ___ auf den Urlaub.", "mich", "I look forward to the holiday."], ["Du interessierst ___ für Musik.", "dich", "You are interested in music."], ["Er beeilt ___. (sich beeilen)", "sich", "He hurries."], ["Wir treffen ___ morgen.", "uns", "We meet tomorrow."], ["Gestern ___ ich zu Hause. (sein, Präteritum)", "war", "Yesterday I was at home."], ["Sie ___ keine Zeit. (haben, Präteritum; sie = she)", "hatte", "She had no time."]],
      mcq: [["Ihr freut ___.", "mich|dich|euch|sich", 2, "You (pl.) are happy."], ["Präteritum of 'müssen' (ich)", "muss|musste|müsste|gemusst", 1, "ich musste = I had to"], ["'wir waren' means ...", "we are|we were|we will be|we have been", 1, "we were"]]
    }
  ]
};
