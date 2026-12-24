// Grammar and feeling for the language, from A1 to C2. Written for this app.
// @id|level|title|about|colour|drawing   > text   ! the feeling behind it   # table row, cells split by ;
// = sentence in blocks split by /, *verb* and _marked_ | English | note
// ? question | right answer | wrong answers … | why   ~ sentence in blocks to put in order, the first stays | English | why
(() => {
const TEXT = `
@gender|A1|der, die, das|Guess the gender from the ending.|blue|sign,book
> Every noun has a gender, and it belongs to the word, not to the thing. A spoon is der Löffel, a fork is die Gabel, a knife is das Messer. Often the end of the word tells you which one it is.
# die; -ung, -heit, -keit, -schaft, -tion, -tät; die Zeitung, die Freiheit
# das; -chen, -lein, -ment, -um; das Mädchen, das Museum
# der; -er for people, -ling, -ismus, days, months; der Lehrer, der Montag
= _die_ Zeit-ung | the newspaper | -ung is always feminine when it makes a noun from a verb
= _das_ Mäd-chen | the girl | -chen makes everything small and neuter, even a girl
! Don’t learn “Tisch”, learn “der Tisch” as one sound. After a few hundred words, “die Tisch” will simply sound wrong. That is the feeling you are building.
? ____ Wohnung | die | der | das | -ung is always die.
? ____ Brötchen | das | der | die | -chen is always das.
? ____ Gesundheit | die | der | das | -heit is always die.
? ____ Dienstag | der | die | das | Days are der.
? ____ Museum | das | der | die | Words ending in -um are nearly always das.
? ____ Universität | die | das | der | -tät is always die.

@v2|A1|The verb is in second place|The one rule that shapes every German sentence.|yellow|book,arrow right
> In a normal sentence the verb stands in second place. Not the second word, the second block. Anything can come first: a person, a time, a place. The verb does not move, so the subject jumps behind it.
= Ich / *gehe* / heute / ins Kino | I’m going to the cinema today. | starts with the person
= Heute / *gehe* / ich / ins Kino | Today I’m going to the cinema. | starts with the time
= Ins Kino / *gehe* / ich / heute | To the cinema is where I’m going today. | starts with the place
! Think of the verb as a nail in the wall. You can hang something else in front of it, but only one thing, and the nail stays where it is.
? Morgen ____ nach Berlin. | fahre ich | ich fahre | ich fahren | “Morgen” takes the first place, so the verb comes next and “ich” goes behind it.
? Which sentence is right? | Am Montag habe ich frei. | Am Montag ich habe frei. | Ich am Montag habe frei. | “Am Montag” is two words but one block. The verb follows.
? Im Sommer ____ viel Eis. | essen wir | wir essen | wir isst | The place in front is taken, so the verb comes before “wir”.
~ Heute / kaufe / ich / Brot | Today I’m buying bread. | Verb second, subject right behind it.
~ Am Abend / kocht / mein Bruder / Nudeln | In the evening my brother cooks pasta. | “Am Abend” is one block. Then comes the verb.
? Which one is a normal statement? | Jetzt lerne ich Deutsch. | Jetzt ich lerne Deutsch. | Lerne ich jetzt Deutsch. | With the verb in first place it would be a question.

@present|A1|Verb endings|ich -e, du -st, er -t.|yellow|person,speech bubble,person
> The ending of the verb tells you who is doing it. Take off -en and add the ending. With du and er, some verbs also change their vowel.
# ich; -e; ich lerne
# du; -st; du lernst
# er, sie, es; -t; sie lernt
# wir, sie, Sie; -en; wir lernen
# ihr; -t; ihr lernt
= Ich / *fahre* / und / du / *fährst* / auch | I’m driving and you’re driving too. | a becomes ä, only with du and er
! du loves the letter s: du lernst, du bist, du hast, du kannst. When you hear -st, someone is talking to you.
? Du ____ sehr gut Deutsch. | sprichst | sprecht | spricht | du needs -st, and sprechen changes e to i.
? Meine Schwester ____ in Wien. | wohnt | wohnst | wohne | Meine Schwester = sie, so -t.
? Ihr ____ zu schnell. | fahrt | fährt | fahren | ihr takes -t and never changes the vowel.
? ____ du morgen Zeit? | Hast | Habst | Hat | haben is irregular: ich habe, du hast, er hat.
? Wir ____ um acht. | essen | esst | isst | wir looks just like the dictionary form.
? Er ____ gern Zeitung. | liest | lest | lese | lesen changes e to ie with du and er: er liest.

@akk|A1|The accusative|Who does it, and what is it done to?|green|person,arrow right,apple
> The accusative marks the thing the action is aimed at. Only the masculine changes: der becomes den, ein becomes einen. die, das and the plural stay as they are.
# masculine; der, ein; den, einen
# feminine; die, eine; die, eine
# neuter; das, ein; das, ein
= Der Mann / *sieht* / _den Hund_ | The man sees the dog. | den: the dog is being seen
= _Den Mann_ / *sieht* / der Hund | The dog sees the man. | same order of nouns, opposite meaning
! In English the order tells you who bites whom. In German the little word does. That is why German can move things around freely.
? Ich kaufe ____ Apfel. | einen | ein | einem | der Apfel is what gets bought, so ein becomes einen.
? Siehst du ____ Frau dort? | die | der | den | Feminine does not change.
? Den Hund beißt der Mann. Who bites? | the man | the dog | nobody can tell | “der Mann” does it, “den Hund” gets it, whatever comes first.
? Wir haben ____ Auto. | kein | keinen | keine | das Auto: neuter does not change.
? Das Geschenk ist für ____ Vater. | meinen | mein | meinem | für always takes the accusative.
? Kennst du ____? | ihn | er | ihm | er becomes ihn, with the same -n as den.

@nicht|A1|nicht or kein|Two ways to say no.|red|cross,apple
> kein says no to a noun that has ein or nothing in front of it. nicht says no to everything else. nicht stands in front of what it denies. If it denies the whole action, it goes near the end.
= Ich / *habe* / _keinen_ Hunger | I’m not hungry. | Hunger has no article, so kein
= Das / *ist* / _nicht_ / mein Kaffee | That is not my coffee. | mein is there, so nicht
= Ich / *kenne* / ihn / _nicht_ | I don’t know him. | the whole action is denied
! kein = nicht + ein. If you could say “ein” or nothing at all, use kein.
? Ich habe ____ Zeit. | keine | nicht | nicht eine | Zeit stands without an article, so kein. It is feminine: keine.
? Das Essen ist ____ teuer. | nicht | kein | keine | teuer is an adjective, so nicht.
? Wir haben ____ Hund. | keinen | nicht | keine | “einen Hund” becomes “keinen Hund”.
? Ich trinke heute ____ mit dir. | nicht | keinen | kein | “mit dir” is denied, not a noun with ein.
? Which one is right? | Ich verstehe das nicht. | Ich nicht verstehe das. | Ich verstehe nicht das. | When the whole action is denied, nicht goes to the end.
? Er ist ____ Arzt, er ist Pfleger. | kein | nichts | keinen | After sein there is no accusative: kein Arzt.

@trenn|A1|Verbs that split|anrufen, aufstehen, mitkommen.|orange|phone,person
> Some verbs have a small word in front that you hear stressed: ANrufen, AUFstehen. In a normal sentence it breaks off and goes to the very end.
= Ich / *rufe* / dich / morgen / *an* | I’ll call you tomorrow. | anrufen
= Ich / will / dich / morgen / *anrufen* | I want to call you tomorrow. | at the end, the two parts meet again
! The sentence is a bracket: the verb opens it, the small word closes it. Listen to the end before you decide what the verb means.
? Der Zug ____ um neun ____. | fährt … ab | abfährt … – | fahrt … ab | abfahren splits: fährt … ab.
? Wann ____ du morgens ____? (get up) | stehst … auf | aufstehst … – | stehst … an | aufstehen means to get up.
~ Wir / kaufen / heute / im Supermarkt / ein | We’re shopping at the supermarket today. | einkaufen: ein goes to the end. Time comes before place.
? Which verb splits? | mitkommen | verstehen | bekommen | mit- is stressed and splits. ver- and be- are never stressed and never split.
? Kannst du bitte das Fenster ____? | zumachen | machen zu | zugemacht | After kannst the verb is at the end and stays in one piece.
? Ich ____ mein Handy ____. (switch it off) | mache … aus | ausmache … – | mache … zu | ausmachen means to switch off.

@kompos|A2|Long words are short sentences|Read them from the back.|purple|house,key
> German glues nouns together. The last part says what it is and gives the gender. Everything before it only tells you which kind.
= Haus / _der_ / Schlüssel | der Hausschlüssel, the house key | it is a key, so der
= Hand / _der_ / Schuh | der Handschuh, the glove | a shoe for the hand
= Geburt-s-tag-s / _das_ / Geschenk | das Geburtstagsgeschenk, the birthday present | the small s is just glue
! Don’t panic at Krankenversicherungskarte. Start at the end: a card. Which one? For the insurance. Which insurance? For the sick.
? die Tür + das Haus = | die Haustür | das Haustür | die Türhaus | The last part decides: it is a door, so die.
? What is a Zahnarzt? | a doctor for teeth | a tooth of a doctor | a toothbrush | The last part says what it is: a doctor.
? ____ Kühlschrank | der | die | das | der Schrank, so der Kühlschrank. kühl only says which cupboard.
? What is Schuhgröße, and what is Handschuh? | a size, a shoe | a shoe, a hand | a shoe, a shoe | Look at the last part: Größe and Schuh.
? die Arbeit + der Platz = | der Arbeitsplatz | die Arbeitsplatz | der Arbeitplatz | The gender comes from Platz, and Arbeit takes the glue s.
? Bierflasche or Flaschenbier: which one is a drink? | Flaschenbier | Bierflasche | both | Flaschenbier is beer. Bierflasche is a bottle.

@dativ|A2|The dative|The person who receives.|green|person,present,person
> The dative usually marks the person who gets something or is helped by it. Everything changes: der and das become dem, die becomes der, and the plural becomes den, with an extra n on the noun.
# der, das; dem; dem Kind
# die; der; der Frau
# plural; den + n; den Kindern
= Ich / *gebe* / _der Frau_ / den Schlüssel | I give the woman the key. | she receives, the key is moved
= Kannst / du / _mir_ / *helfen*? | Can you help me? | helfen takes the dative: you give help to me
> Some verbs always take the dative: helfen, danken, gefallen, gehören, passen. So do these prepositions: aus, bei, mit, nach, seit, von, zu.
! “Mir ist kalt” literally says “to me it is cold”. You are not the cold thing, you only receive the cold. “Ich bin kalt” would be about your body or your character.
? Ich helfe ____ Bruder. | meinem | meinen | mein | helfen always takes the dative.
? Wir fahren mit ____ Zug. | dem | den | der | mit always takes the dative.
? Das Buch gehört ____. | mir | mich | ich | gehören: it belongs to me.
? Sie spielt mit ____. | den Kindern | die Kinder | den Kinder | Dative plural: den, and an n on the noun.
? You are freezing. What do you say? | Mir ist kalt. | Ich bin kalt. | Mich ist kalt. | You receive the cold, so mir.
? Ich schenke ____ eine Blume. | meiner Mutter | meine Mutter | meinen Mutter | She receives, so the dative: meiner.

@wo|A2|Where, or where to?|in, an, auf and friends take two cases.|orange|person,arrow right,house
> Nine prepositions can take either case: in, an, auf, über, unter, vor, hinter, neben, zwischen. Ask yourself: does something cross into a new place? Then accusative. Is it already there? Then dative.
= Ich / *gehe* / in _den_ Park | I’m going into the park. | wohin? a movement towards it: accusative
= Ich / *laufe* / in _dem_ (im) Park | I’m running in the park. | wo? already inside: dative
! It is not about moving or standing still. You can run for an hour in the park and it stays dative, because you never cross its border. The accusative is an arrow, the dative is a dot.
? Das Buch liegt auf ____ Tisch. | dem | den | der | It is already there: a dot, so dative.
? Leg das Buch auf ____ Tisch! | den | dem | das | It travels to the table: an arrow, so accusative.
? Wir gehen heute ____ Kino. | ins | im | in dem | Wohin? ins = in das.
? Die Kinder spielen ____ Garten. | im | in den | ins | They move, but inside the garden: dative.
? Ich hänge das Bild an ____ Wand. | die | der | dem | The picture gets there: accusative.
? Das Bild hängt an ____ Wand. | der | die | den | Now it is there: dative. die Wand becomes der Wand.

@perfekt|A2|Talking about the past|haben or sein, and the verb at the end.|yellow|calendar,person
> When Germans talk about the past they mostly use the Perfekt: a form of haben or sein in second place, and the participle at the end.
= Ich / *habe* / gestern / Pizza / *gegessen* | I ate pizza yesterday. | haben: the normal case
= Ich / *bin* / gestern / nach Köln / *gefahren* | I went to Cologne yesterday. | sein: I ended up somewhere else
> Take sein for a change of place (gehen, fahren, fliegen) or of state (aufwachen, sterben, werden). Also bleiben and sein itself. All others take haben.
! sein for verbs that change where or how you are. After “Ich bin eingeschlafen” you are in a different state than before.
? Wir ____ nach Spanien geflogen. | sind | haben | werden | A change of place: sein.
? Ich ____ gut geschlafen. | habe | bin | werde | Sleeping goes on and changes nothing: haben.
? Er ____ um sechs aufgewacht. | ist | hat | wird | From asleep to awake is a change of state: sein.
? Was hast du gestern ____? | gemacht | machen | gemachen | Regular verbs: ge- … -t.
? Ich habe das nicht ____. | verstanden | geverstanden | verstehen | Verbs with ver-, be-, ent-, er- get no ge-.
~ Ich / habe / den ganzen Tag / gearbeitet | I worked all day. | The participle closes the bracket.

@weil|A2|weil, dass, wenn|These words send the verb to the end.|blue|thought cloud,person
> Words like weil, dass, wenn, ob and obwohl open a side sentence. In it the verb goes to the very end. und, aber, oder, denn and sondern change nothing.
= Ich / bleibe / zu Hause, / _weil_ / ich / krank / *bin* | I’m staying at home because I’m ill. | bin waits until the end
= _Weil_ ich krank *bin*, / *bleibe* / ich / zu Hause | Because I’m ill, I’m staying at home. | the whole side sentence takes first place, so the verb follows at once
! When a side sentence comes first, two verbs meet at the comma: “bin, bleibe”. If you hear that click, you got it right.
? Ich glaube, dass er morgen ____. | kommt | kommen | kommst | dass sends the verb to the end: … dass er morgen kommt.
? Which one is right? | …, weil ich keine Zeit habe. | …, weil ich habe keine Zeit. | …, weil habe ich keine Zeit. | In writing the verb goes to the end after weil. You may hear the other one in speech.
? Wenn es regnet, ____ zu Hause. | bleibe ich | ich bleibe | ich bleiben | The side sentence fills the first place. Verb next.
? Ich komme nicht, ____ ich bin müde. | denn | weil | dass | The verb is in second place, so it must be denn.
? Ich weiß nicht, ____ er zu Hause ist. | ob | wenn | dass | ob means whether.
~ Er lernt Deutsch, / weil / er / in Berlin / arbeitet | He’s learning German because he works in Berlin. | weil sends arbeitet to the end.

@modal|A2|können, müssen, dürfen|The small verbs and what they really say.|yellow|key,lock
> Six verbs change the colour of another verb: können, müssen, dürfen, sollen, wollen, mögen (möchten). They take second place and the main verb waits at the end. ich and er have no ending: ich kann, er muss.
= Du / *musst* / heute / nicht / *arbeiten* | You don’t have to work today. | nobody forces you
= Du / *darfst* / hier / nicht / *rauchen* | You must not smoke here. | it is forbidden
! Careful: “muss nicht” is freedom, “darf nicht” is a wall. And sollen always has a second person behind it, someone who wants it: “Ich soll mehr Wasser trinken” means my doctor says so.
? A sign says: smoking forbidden. | Hier darf man nicht rauchen. | Hier muss man nicht rauchen. | Hier will man nicht rauchen. | muss nicht would mean you don’t have to.
? It is Sunday and you can sleep in. | Ich muss nicht aufstehen. | Ich darf nicht aufstehen. | Ich soll nicht aufstehen. | No duty: muss nicht.
? Er ____ sehr gut kochen. | kann | kannt | könnt | No ending with er: er kann.
? Meine Chefin sagt, ich ____ sie anrufen. | soll | will | darf nicht | Someone else wants it: sollen.
~ Ich / möchte / heute Abend / ins Kino / gehen | I’d like to go to the cinema tonight. | The main verb waits at the end.
? You order politely. | Ich möchte einen Kaffee, bitte. | Ich will einen Kaffee. | Ich muss einen Kaffee. | will sounds like a demand.

@als|A2|Bigger, better, best|Comparing things.|orange|cat,dog
> Add -er to compare and use als. Add am …-sten for the top. Short words with a, o, u often get dots: groß, größer. For “as … as” use so … wie.
# klein; kleiner; am kleinsten
# alt; älter; am ältesten
# gut; besser; am besten
# viel; mehr; am meisten
# gern; lieber; am liebsten
= Mein Hund / *ist* / _größer als_ / deine Katze | My dog is bigger than your cat. | different: als
= Sie / *ist* / _so groß wie_ / ich | She is as tall as me. | the same: wie
! gern, lieber, am liebsten is how German says like, prefer, like best. You don’t need a separate verb: “Ich trinke lieber Tee.”
? Berlin ist größer ____ Hamburg. | als | wie | dann | Different sizes: als.
? Er ist so alt ____ ich. | wie | als | dass | Same age: so … wie.
? Kaffee ist gut, aber Tee ist ____. | besser | guter | mehr gut | gut, besser, am besten.
? Ich trinke ____ Wasser als Saft. | lieber | gerner | besser | gern becomes lieber.
? Im Winter ist es ____. | am kältesten | am kaltsten | am kälter | kalt gets dots, and an e before -sten.
? “more interesting” = | interessanter | mehr interessant | interessant mehr | No extra word for “more”: just -er, however long the word is.

@adj|B1|Adjective endings|One signal is enough.|purple|sign,apple
> Somebody has to show the gender and case. If the article shows it, the adjective relaxes and takes -e or -en. If the article does not show it, or there is none, the adjective does the job with the ending of der, die or das.
= de_r_ / klein_e_ / Hund | the small dog | der shows it, the adjective rests
= ein / klein_er_ / Hund | a small dog | ein shows nothing, so the adjective takes the r of der
= mit / ein_em_ / klein_en_ / Hund | with a small dog | dative: einem shows it, the adjective takes -en
! Think of a torch that one of them has to carry. If the article carries it, the adjective walks along. In the dative, the genitive and the plural after an article, it is always -en.
? ein ____ Auto | neues | neue | neuer | das Auto, and ein does not show it: the adjective takes the s.
? das ____ Auto | neue | neues | neuen | das already shows it, so just -e.
? mit meiner ____ Schwester | kleinen | kleiner | kleine | Dative with an article word: always -en.
? Ich trinke gern ____ Tee. | schwarzen | schwarze | schwarzer | No article, so the adjective takes the n of den.
? die ____ Kinder | kleinen | kleine | kleiner | Plural after an article: -en.
? Ich suche einen ____ Mantel. | warmen | warmer | warme | Masculine accusative: -en everywhere.

@relativ|B1|Relative clauses|The man who, the book that.|blue|person,sign,book
> der, die, das can also mean who or which. The gender comes from the noun in front. The case comes from the job inside the clause. The verb goes to the end, and there is always a comma.
= Der Mann, / _der_ / dort / *steht*, / ist mein Chef | The man who is standing there is my boss. | he stands: nominative
= Der Mann, / _den_ / du / *kennst*, / ist mein Chef | The man you know is my boss. | you know him: accusative
= Der Mann, / _dem_ / ich / *helfe*, / ist mein Chef | The man I’m helping is my boss. | I help him: dative
! Turn the clause into its own sentence: “Ich helfe ihm.” ihm ends in m, so it is dem. ihn ends in n, so it is den.
? Das ist die Frau, ____ neben mir wohnt. | die | der | das | She lives there: nominative feminine.
? Der Film, ____ wir gesehen haben, war gut. | den | der | dem | We saw him: ihn, so den.
? Das Kind, ____ ich helfe, ist sechs. | dem | das | den | Ich helfe ihm: dem.
? Die Stadt, in ____ ich wohne, ist klein. | der | die | den | Ich wohne in ihr: dative feminine.
? Die Leute, mit ____ ich arbeite, sind nett. | denen | den | die | Dative plural of the relative word is denen.
? Alles, ____ du sagst, stimmt. | was | das | dass | After alles, nichts, etwas comes was.

@zu|B1|zu and um … zu|Joining two actions.|green|person,arrow right,trophy
> When two actions share the same person, the second one can lose its subject and take zu. um … zu says what for. If the persons are different, use dass or damit.
= Ich / *versuche*, / dich / später / *anzurufen* | I’ll try to call you later. | zu slips inside verbs that split
= Ich / *lerne*, / _um_ / die Prüfung / _zu_ *bestehen* | I’m studying in order to pass the exam. | the goal
! um and zu wrap around the goal like two hands. No zu after können, müssen, wollen and the other modal verbs.
? Ich habe keine Lust ____. | zu kochen | kochen | um zu kochen | Lust haben is followed by zu.
? Sie spart Geld, ____ ein Auto zu kaufen. | um | für | damit | The goal, same person: um … zu.
? Vergiss nicht, das Licht ____. | auszumachen | zu ausmachen | auszu machen | zu goes between aus and machen.
? Ich muss heute länger ____. | arbeiten | zu arbeiten | um zu arbeiten | No zu after a modal verb.
? Ich erkläre es dir, ____ du es verstehst. | damit | um | zu | Two different persons: damit.
? Er ging, ohne etwas ____. | zu sagen | sagen | gesagt | ohne … zu means without doing.

@kon2|B1|würde, hätte, wäre, könnte|Being polite and dreaming.|purple|thought cloud,star
> The Konjunktiv II takes you one step away from reality. That makes it right for dreams, and for polite requests, because it leaves the other person room to say no.
= _Könnten_ / Sie / mir / bitte / *helfen*? | Could you help me, please? | softer than Können Sie
= Wenn / ich / Zeit / _hätte_, / _würde_ / ich / mehr / *lesen* | If I had time, I would read more. | but I have no time
! Distance is politeness. “Ich will” stands on your toes, “ich möchte” stands in front of you, “ich hätte gern” stays at the door and asks.
? At the bakery, politely: | Ich hätte gern zwei Brötchen. | Ich will zwei Brötchen. | Ich habe gern zwei Brötchen. | habe gern would mean you like having them.
? Wenn ich reich ____, würde ich reisen. | wäre | würde | bin | sein becomes wäre.
? ____ du mir kurz helfen? | Könntest | Kannt | Konntest | Two dots make it polite. konntest is the past: were you able to.
? An deiner Stelle ____ ich zum Arzt gehen. | würde | werde | wurde | Advice: if I were you, I would.
? Es wäre schön, wenn du ____. | kommen könntest | kannst kommen | kommst könntest | wenn sends the verb to the end.
? Hätte ich doch mehr Zeit! What does the speaker have? | too little time | a lot of time | time later | It is a wish, so in reality there isn’t enough.

@alswenn|B1|als, wenn or wann|Three words for when.|orange|clock,calendar
> als: one single time in the past. wenn: every time, or in the future, or if. wann: a question about the time, also inside a sentence.
= _Als_ / ich / ein Kind / *war*, / … | When I was a child … | one stretch of the past
= _Wenn_ / ich / nach Hause / *komme*, / … | When I get home … | each time, or next time
= Ich weiß nicht, / _wann_ / er / *kommt* | I don’t know when he’s coming. | an indirect question
! als is a photo, wenn is a loop, wann is a clock.
? ____ ich zehn war, zogen wir um. | Als | Wenn | Wann | Once in the past: als.
? Immer ____ es regnet, bin ich müde. | wenn | als | wann | Every time: wenn.
? Weißt du, ____ der Zug kommt? | wann | wenn | als | It asks for a time: wann.
? ____ du fertig bist, ruf mich an. | Wenn | Als | Wann | In the future: wenn.
? ____ ich ihn zum ersten Mal sah, lachte er. | Als | Wenn | Wann | The first time happens only once.
? Früher sind wir jedes Mal schwimmen gegangen, ____ es heiß war. | wenn | als | wann | In the past, but repeatedly: wenn.

@praet|B1|Stories and werden|war, hatte, ging, and one verb with three jobs.|yellow|book,moon
> In conversation you say “ich habe gesehen”, in books you read “ich sah”. A few verbs use the short past even in speech: war, hatte, wollte, konnte, musste, gab.
= Es / *war* / einmal / ein König | Once upon a time there was a king. | Präteritum: the voice of a story
> werden has three jobs. Alone it means become. With an infinitive it looks ahead or guesses. With a participle it makes the passive.
= Es / *wird* / dunkel | It is getting dark. | become
= Er / *wird* / wohl / im Stau / *stehen* | He’s probably stuck in traffic. | a guess about now
! For the future, Germans mostly use the present plus a time word: “Morgen fahre ich nach Wien.” werden adds weight: a promise, a plan or a guess.
? Which sounds natural when you talk to a friend? | Ich war gestern im Kino. | Ich wurde gestern im Kino. | Ich sein gestern im Kino. | war is normal in speech.
? Sie ____ Ärztin werden. | will | wird sein | hat | To want to become: werden is the full verb here.
? Es ____ kalt. (it is getting) | wird | ist | hat | werden = become.
? Wo ist Tom? – Er wird schon schlafen. This is | a guess | a plan for next year | an order | werden + schon or wohl: a guess about now.
? gehen, in a story: Er ____ nach Hause. | ging | gehte | gang | gehen, ging, gegangen.
? The simplest way to say it: tomorrow I’m working. | Morgen arbeite ich. | Morgen werde ich arbeiten werden. | Morgen arbeitete ich. | A time word plus the present is enough.

@koerper|B1|Idioms: the body knows|Nose, heart, head, hand.|red|heart,eye
> Many Redewendungen use the body as a map. Once you know the map, you can often guess an idiom you have never heard.
# Kopf; thinking; sich den Kopf zerbrechen
# Herz; feeling, honesty; etwas auf dem Herzen haben
# Nase; patience, instinct; die Nase voll haben
# Hand; control, action; etwas in die Hand nehmen
# Auge; attention; ein Auge auf etwas haben
# Ohr; listening, learning; ganz Ohr sein
= Ich / *habe* / die _Nase_ voll | I’m fed up. | literally: my nose is full
! Don’t translate the words, look for the picture first. A full nose: nothing more goes in. So: enough!
? “Ich bin ganz Ohr” means | Go on, I’m listening. | My ears hurt. | I’m deaf. | Ohr stands for listening.
? “Sie nimmt die Sache in die Hand” means | she takes charge of it | she carries it home | she gives up | Hand stands for action.
? “Ich habe etwas auf dem Herzen” means | something is on my mind that I want to say | I have a heart problem | I am in love | It weighs on the heart, and you would like to share it.
? “Drück mir die Daumen!” What do you want? | luck | a massage | help carrying | Germans press their thumbs where others cross their fingers.
? “Da zerbreche ich mir den Kopf” is about | thinking hard | falling down | being angry | Kopf stands for thinking.
? “Ein Auge zudrücken” means | to let something pass | to fall asleep | to wink at someone | You close one eye so as not to see the small mistake.

@passiv|B2|The passive|When it doesn’t matter who.|blue|house,gear
> The passive puts what happens in front and leaves out who does it. werden + participle describes the action. sein + participle describes the result.
= Das Haus / *wird* / *gebaut* | The house is being built. | the action, going on
= Das Haus / *ist* / *gebaut* | The house is built. | the result, finished
= Das Haus / *ist* / 1990 / *gebaut* *worden* | The house was built in 1990. | past: worden without ge-
! German even has a passive without a subject: “Hier wird getanzt.” Nobody is named, only the activity. And in everyday talk, man does the same job: “Das macht man nicht.”
? Someone is opening it right now: Die Tür ____ geöffnet. | wird | ist | hat | The action is going on: wird. “ist geöffnet” would mean it already stands open.
? The shop is closed (all day today). | Der Laden ist geschlossen. | Der Laden wird geschlossen. | Der Laden hat geschlossen worden. | A state, so sein.
? Das Auto ist gestern repariert ____. | worden | geworden | werden | In the passive it is worden.
? Das muss heute noch ____. | gemacht werden | werden gemacht | gemacht sein werden | After a modal verb: participle + werden.
? Er wurde ____ einem Hund gebissen. | von | durch | bei | The doer is introduced with von.
? Which says the same as “Das kann man leicht lösen”? | Das lässt sich leicht lösen. | Das wird sich leicht lösen. | Das ist leicht gelöst worden. | sich lassen + infinitive is an elegant way to say it can be done.

@genitiv|B2|The genitive|wegen des Wetters.|green|book,person
> The genitive joins two nouns: whose? der and das become des, and the noun gets -s or -es. die and the plural become der. It is at home in writing. In speech people often say von.
= das Auto / _meines_ Vater_s_ | my father’s car | written style
= das Auto / _von_ meinem Vater | my father’s car | everyday speech
> These prepositions like it: wegen, trotz, während, innerhalb, aufgrund, statt.
! The genitive wears a tie. “Wegen dem Regen” is what you hear in the kitchen, “wegen des Regens” is what you write in an email to your landlord.
? trotz ____ Regens | des | dem | der | trotz takes the genitive, and the noun gets an s.
? während ____ Pause | der | die | des | die becomes der.
? die Meinung ____ Kunden (plural) | der | den | des | Genitive plural: der.
? Annas Buch: how is it written? | Annas Buch | Anna’s Buch | Annas’ Buch | With names German just adds s, without an apostrophe.
? innerhalb ____ Woche | einer | eine | eines | eine becomes einer.
? In a formal letter: ____ kann ich nicht teilnehmen. | Aufgrund einer Erkrankung | Wegen ich krank bin | Durch krank | aufgrund + genitive is formal and clear.

@da|B2|Verbs and their prepositions|warten auf, denken an, darauf.|orange|thought cloud,arrow right
> Many verbs come with a fixed preposition: warten auf, denken an, sich freuen über. Learn them as one unit. For things use da(r)- and wo(r)-. For people keep the preposition and add a pronoun.
= Ich / *warte* / _auf_ / den Bus. / Ich warte _darauf_ | I’m waiting for the bus. I’m waiting for it. | a thing: darauf
= Ich / *warte* / _auf_ / Tim. / Ich warte _auf ihn_ | I’m waiting for Tim. I’m waiting for him. | a person: auf ihn
# sich freuen auf; something that is still to come; auf den Urlaub
# sich freuen über; something that is already here; über das Geschenk
! da- points at a thing without naming it. It can also point forward: “Ich freue mich darauf, dich zu sehen.” The da- says: wait, it’s coming.
? Ich freue mich ____ das Wochenende. (it is Thursday) | auf | über | an | Still to come: auf.
? ____ denkst du? – An die Prüfung. | Woran | Wovon | An was für | denken an, a thing: woran.
? Denkst du oft an deine Oma? – Ja, ich denke oft ____. | an sie | daran | an ihr | A person: an + sie.
? Es hängt ____ ab, ob er kommt. | davon | darauf | dafür | abhängen von.
? Ich interessiere mich ____ Musik. | für | an | in | sich interessieren für.
? Er hat sich ____ gewöhnt, früh aufzustehen. | daran | darauf | darüber | sich gewöhnen an. daran points ahead to the rest.

@partikel|B2|doch, mal, ja, eben, halt|Small words, big feeling.|red|speech bubble,heart,speech bubble
> These words don’t change the facts. They tell the other person how you mean it. They are hardly ever stressed and stand in the middle of the sentence. Without them, correct German can sound cold.
# mal; makes a request light; Komm mal her.
# doch; you know this, or: against what you think; Das habe ich dir doch gesagt.
# ja; we both know it, or surprise; Du bist ja schon da!
# eben, halt; that’s how it is, nothing to be done; Dann gehen wir halt zu Fuß.
# denn; friendly interest in a question; Wie heißt du denn?
# wohl; I suppose; Er ist wohl krank.
= Setz / dich | Sit down. | an order
= Setz / dich / _doch_ / _mal_ | Why don’t you sit down for a bit. | an invitation
! Imagine the face that goes with it. mal is a small wave of the hand, halt is a shrug, doch is a raised eyebrow, ja is a nod.
? You see a friend a day early and are surprised. | Du bist ja schon da! | Du bist halt schon da! | Du bist denn schon da! | Surprise: ja.
? The bus is gone. You shrug. | Dann laufen wir halt. | Dann laufen wir denn. | Dann laufen wir ja mal doch. | Acceptance: halt or eben.
? Make it friendlier: “Gib mir das Salz.” | Gib mir mal das Salz. | Gib mir eben halt das Salz. | Gib mir wohl das Salz. | mal makes a request light.
? Du kommst nicht mit? – ____, ich komme mit! | Doch | Ja | Mal | doch is also the answer that turns a no into a yes.
? “Er ist wohl zu Hause.” How sure is the speaker? | fairly, it’s a guess | completely | not at all | wohl marks an assumption.
? Where does denn sound natural? | Was machst du denn da? | Mach denn das Fenster zu! | Ich heiße denn Anna. | denn lives in questions.

@paare|B2|Pairs that belong together|je … desto, zwar … aber.|blue|scale,book
> Some connectors come in twos. When you hear the first, you wait for the second. That makes long sentences easy to follow.
# entweder … oder; one of two
# weder … noch; neither of them
# sowohl … als auch; both
# zwar … aber; a yes with a but
# nicht nur … sondern auch; more than expected
# je … desto; the one grows with the other
= _Je_ länger / ich / *warte*, / _desto_ müder / *werde* / ich | The longer I wait, the more tired I get. | je: verb at the end. desto + comparative: verb next
! zwar is a warning light. As soon as you hear “Das ist zwar schön”, the aber is already on its way.
? Je mehr ich lese, ____. | desto mehr verstehe ich | desto ich verstehe mehr | desto mehr ich verstehe | desto + comparative takes first place, then the verb.
? Er spricht ____ Deutsch noch Englisch. | weder | entweder | nicht | weder … noch.
? Die Wohnung ist zwar klein, ____ gemütlich. | aber | sondern | oder | zwar … aber.
? Sie ist nicht nur klug, ____ auch nett. | sondern | aber | und | nicht nur … sondern auch.
? Wir fahren ____ mit dem Zug oder mit dem Auto. | entweder | weder | sowohl | entweder … oder.
? Das ist kein Tee, ____ Kaffee. | sondern | aber | oder | After a no that gets corrected: sondern.

@vorsilben|B2|What ver-, be-, ent- and zer- do|Feel the verb before you look it up.|orange|egg,rock
> Prefixes that are not stressed give a verb a direction. None of this is a rule without exceptions, but it often gives you a good first guess.
# ver-; away, wrong, or into a new state; verlaufen, verkaufen, vergrößern
# zer-; into pieces; zerbrechen, zerreißen
# ent-; away from, undoing; entdecken, entfernen, entspannen
# be-; aimed fully at something, takes an object; bewohnen, beantworten
# er-; reaching a result; erreichen, erfinden, erraten
= Ich / *habe* / mich / _ver_laufen | I got lost. | laufen, but it went wrong
= Ich / *beantworte* / die Frage | I answer the question. | the same as: Ich antworte auf die Frage
! suchen is looking, versuchen is trying, besuchen is visiting, untersuchen is examining. The root is the same movement, the prefix turns the camera.
? The vase is in a hundred pieces. She has it … | zerbrochen | erbrochen | verbrochen | zer- means into pieces.
? Ich habe mich ____: Das Wort schreibt man mit h. | verschrieben | beschrieben | zerschrieben | sich ver- + verb: made a mistake doing it.
? spannen is to tighten. What is entspannen? | to relax | to tighten more | to tear | ent- undoes it.
? Which is right? | Ich beantworte die E-Mail. | Ich beantworte auf die E-Mail. | Ich antworte die E-Mail. | be- verbs take a direct object, without a preposition.
? raten is to guess. What is erraten? | to guess right | to guess wrong | to stop guessing | er- reaches the result.
? größer → to make bigger | vergrößern | entgrößern | zergrößern | ver- brings into a new state.

@konj1|C1|Reported speech|He says he is ill, and I’m only passing it on.|blue|speech bubble,person,paper
> With the Konjunktiv I you report what somebody said without saying that it is true. You find it in every newspaper. Most used are er sei, er habe, er könne, er werde. If the form looks like the normal present, take the Konjunktiv II.
= Der Minister / sagt, / er / *wisse* / nichts / davon | The minister says he knows nothing about it. | the paper does not take sides
= Der Minister / sagt, / er / *weiß* / nichts / davon | The minister says he knows nothing about it. | everyday speech
! It is a pair of tongs: you hold the statement in front of you without touching it yourself.
? Sie sagt, sie ____ krank. (newspaper style) | sei | ist gewesen | wäre gewesen | sein: er/sie sei.
? Newspaper style: Er behauptet, er ____ das Geld nie gesehen. | habe | hatte | hast | haben: er habe.
? Die Zeugen sagen, sie ____ nichts gehört. | hätten | habe | hatten | Konjunktiv I would be “haben”, the same as normal. So take hätten.
? “Er sagt, er sei unschuldig.” What does the writer say about it? | nothing | he is innocent | he is lying | Konjunktiv I stays neutral.
? “Komm sofort!” → Er sagte, ich ____ sofort kommen. | solle | würde | werde | A reported order takes sollen.
? “Wo wohnst du?” → Sie fragte, wo ich ____. | wohne | wohne ich | wohnst | An indirect question: verb at the end.

@nominal|C1|Noun style and verb style|How official German works.|yellow|paper,desk
> Authorities, science and contracts pack actions into nouns. To understand them, turn the noun back into a verb. To write well, go the other way only when it needs to be short and formal.
= Bei _Verlust_ des Schlüssels / … | In case of loss of the key … | noun style, on a sign
= Wenn / Sie / den Schlüssel / *verlieren*, / … | If you lose the key … | verb style, what a person says
# weil; wegen, aufgrund; aufgrund der Verspätung
# wenn; bei; bei schlechtem Wetter
# nachdem; nach; nach dem Essen
# um … zu; zu, zwecks; zur Verbesserung
# obwohl; trotz; trotz der Kälte
! Noun style is freeze-dried language: light to carry, but you need to add water before you can enjoy it.
? “Nach Erhalt der Rechnung” = | nachdem Sie die Rechnung bekommen haben | bevor Sie die Rechnung bekommen | weil Sie die Rechnung bekommen | nach becomes nachdem, Erhalt becomes erhalten or bekommen.
? “obwohl es regnete” as a noun phrase | trotz des Regens | wegen des Regens | bei Regen | obwohl matches trotz.
? “Bei Fragen wenden Sie sich an …” means | Wenn Sie Fragen haben, … | Weil Sie fragen, … | Während Sie fragen, … | bei often stands for wenn.
? Which sounds like a friend? | Ruf an, wenn du ankommst. | Bei Ankunft erbitte ich Anruf. | Nach erfolgter Ankunft ist anzurufen. | Verbs sound human.
? die Preise steigen → | der Anstieg der Preise | die Steigung der Preise | das Steigern den Preisen | Anstieg is the usual noun. Steigung is the slope of a road.
? “zur Vermeidung von Unfällen” = | um Unfälle zu vermeiden | weil Unfälle passieren | trotz Unfällen | zu with a noun gives the aim.

@partizip|C1|A sentence in front of the noun|der gestern gekaufte Stuhl.|purple|chair,sign
> Written German can push a whole clause between the article and its noun. When the article is not followed by a noun you expect, keep going until you find it, then read backwards.
= _der_ / gestern im Internet *gekaufte* / _Stuhl_ | the chair bought on the internet yesterday | der … Stuhl is the frame
= der Stuhl, / der gestern im Internet gekauft *wurde* | the chair that was bought on the internet yesterday | the same, unpacked
> Partizip I (-end) is active and still going on: das schlafende Kind. Partizip II is finished or passive: das reparierte Auto.
! The article opens a drawer and the noun closes it. Everything in between lies in the drawer.
? das weinende Kind = | das Kind, das weint | das Kind, das geweint wurde | das Kind, das weinen wird | -end: it is doing it right now.
? die ____ Rechnung (it has been paid) | bezahlte | bezahlende | bezahlen | Finished and passive: Partizip II with an adjective ending.
? “die von allen erwartete Antwort”: what is the noun of “die”? | Antwort | allen | erwartete | Look for the noun at the end of the frame.
? die Zahl, die ständig steigt = | die ständig steigende Zahl | die ständig gestiegene Zahl | die steigend ständige Zahl | Still going on: -end.
? “das zu lösende Problem” is a problem that | has to be solved | has been solved | solves itself | zu + Partizip I: something that must or can be done.
? “ein in Berlin lebender Künstler” = | ein Künstler, der in Berlin lebt | ein Berliner, der Künstler wird | ein Künstler, der in Berlin gelebt wurde | lebend: he lives there now.

@betonung|C1|What comes first and what comes last|Word order as a spotlight.|yellow|lightbulb,person
> The first place links to what we were talking about. New and important things come late, just before the closing verb. Between them, known things and pronouns come early.
= _Den Film_ / *habe* / ich / schon / *gesehen* | That film I’ve already seen. | first place: the topic
= Ich / *habe* / ihn / gestern / _im Flugzeug_ / *gesehen* | I saw it on the plane yesterday. | last: the news
> Dative and accusative: with two nouns, the person usually comes first. With a pronoun, the pronoun comes first. With two pronouns, the accusative comes first: “Ich gebe es ihm.”
! A German sentence starts with a handshake and ends with the present.
? Ich habe ____ gegeben. | es ihm | ihm es | ihm das es | Two pronouns: accusative before dative.
? Someone asks: Wo hast du ihn kennengelernt? The best answer: | Ich habe ihn auf einer Hochzeit kennengelernt. | Auf einer Hochzeit ihn habe ich kennengelernt. | Ich habe auf einer Hochzeit ihn kennengelernt. | Pronoun early, the news late.
? “Das weiß ich nicht.” What is in first place? | the thing we are talking about | the person who doesn’t know | the verb | das picks up the topic.
? Ich zeige ____ morgen. | dir die Wohnung | die Wohnung dir | dich die Wohnung | The pronoun comes before the noun.
? Which one stresses that it was Tom, not Anna? | Tom hat angerufen, nicht Anna. | Es hat Tom Anna nicht angerufen. | Angerufen Tom hat nicht Anna. | The stressed name goes in first place.
? Nicht jeder mag Käse. And the opposite focus: | Käse mag nicht jeder. | Käse nicht jeder mag. | Käse jeder mag nicht. | The topic Käse first, then the verb.

@vermutung|C1|soll, will, dürfte, müsste|How sure are you?|purple|scale,thought cloud
> Modal verbs have a second life. They show how sure you are, or where you heard it.
# muss; almost certain, I conclude it; Er muss krank sein.
# dürfte; probably; Das dürfte stimmen.
# könnte; possible; Das könnte er sein.
# soll; people say so; Er soll reich sein.
# will; he says so about himself, I have my doubts; Er will nichts gesehen haben.
= Er / *will* / die ganze Nacht / *gearbeitet* *haben* | He claims to have worked all night. | but who believes it?
! soll is gossip, will is an alibi, muss is a detective, dürfte is a scientist.
? You heard that the restaurant is good. | Das Restaurant soll gut sein. | Das Restaurant will gut sein. | Das Restaurant muss gut werden. | Hearsay: soll.
? The light is on, so she must be home. | Sie muss zu Hause sein. | Sie will zu Hause sein. | Sie soll zu Hause sein. | A conclusion: muss.
? “Er will den Täter gesehen haben.” The speaker | is not quite convinced | is certain | wants to see him | will for the past: he claims it.
? Careful and scientific: “This is probably correct.” | Das dürfte richtig sein. | Das darf richtig sein. | Das will richtig sein. | dürfte = probably.
? It can’t possibly be true. | Das kann nicht stimmen. | Das muss nicht stimmen. | Das soll nicht stimmen. | kann nicht rules it out. muss nicht only leaves it open.
? Er muss krank gewesen sein. This is about | the past | the present | the future | infinitive with gewesen sein: a conclusion about earlier.

@tiere|C1|Idioms: animals, food and pictures|Guess them from what the thing does.|orange|cat,sausage,bird
> Animals and food fill German idioms. Ask what the animal or the thing is known for, then carry that over to people.
# Schwein; luck; Schwein gehabt!
# Katze; it hides, it sneaks; die Katze aus dem Sack lassen
# Wurst; it doesn’t matter; Das ist mir wurst.
# Senf; an extra nobody ordered; seinen Senf dazugeben
# Affe; great surprise; Ich glaub, mich laust der Affe.
= Da / *hast* / du / _Schwein_ / *gehabt* | You were lucky there. | the pig is a symbol of luck
! Idioms are fixed. You can’t swap the parts: a cat in a sack works, a dog in a sack does not. And they set the tone: many of them don’t belong in a formal letter.
? “Lass die Katze aus dem Sack!” means | Tell us the secret! | Free the animal! | Don’t buy it! | What was hidden comes out.
? “Er muss immer seinen Senf dazugeben.” He | comments on everything | cooks badly | is generous | Nobody ordered the mustard.
? “Da liegt der Hund begraben” means | that is the real cause | the dog has died | it is boring there | It is where the trouble really lies.
? “Sie macht aus einer Mücke einen Elefanten.” She | exaggerates | loves animals | is patient | A mosquito becomes an elephant.
? Finish it: Das ist nicht mein ____. (none of my business) | Bier | Wein | Senf | Idioms are fixed, and this one is about beer.
? Which fits in an email to your professor? | Ich habe leider nicht verstanden, wie … | Ich stehe voll auf dem Schlauch. | Ich verstehe nur Bahnhof. | The other two are fine with friends.

@fvg|C2|Fixed pairs of verb and noun|zur Verfügung stellen, in Kauf nehmen.|blue|paper,key
> In formal German a light verb and a noun often form one unit. It is more than decoration: “entscheiden” is short, “eine Entscheidung treffen” gives the decision weight, and “in Bewegung kommen” shows the start of something.
# in Frage stellen; to question; etwas anzweifeln
# in Kauf nehmen; to accept a downside; etwas Negatives akzeptieren
# zur Verfügung stehen; to be available; da sein und genutzt werden können
# in Anspruch nehmen; to make use of; etwas nutzen
# zum Ausdruck bringen; to express; etwas ausdrücken
# außer Acht lassen; to disregard; etwas nicht beachten
= Wir / *nehmen* / längere Wege / _in Kauf_ | We accept longer journeys. | a price you pay for something better
! Look at the verb: kommen begins, stehen lasts, bringen and setzen make it happen. zur Sprache kommen, zur Sprache bringen: it comes up, somebody raises it.
? Wir ____ Ihnen die Daten zur Verfügung. | stellen | stehen | nehmen | stellen: somebody makes it happen.
? Bei Fragen ____ ich Ihnen gern zur Verfügung. | stehe | stelle | setze | stehen: a state that lasts.
? Er nahm den Umweg in ____. | Kauf | Verkauf | Anspruch | in Kauf nehmen: to accept a disadvantage.
? “außer Acht lassen” means | nicht beachten | aufpassen | später erledigen | Acht is attention, and it is left out.
? Das Thema wurde in der Sitzung zur Sprache ____. | gebracht | gekommen | gesprochen | bringen, passive: somebody raised it.
? Eine Entscheidung wird | getroffen | gemacht | genommen | In German you hit a decision, you don’t take it.

@register|C2|The right word for the moment|bekommen, kriegen, erhalten.|green|person,speech bubble,crown
> The dictionary says they mean the same. A reader feels at once where you are: at the kitchen table, in the office, or in a poem.
# kriegen; bekommen; erhalten
# gucken; sehen, schauen; betrachten
# Klamotten; Kleidung; Bekleidung
# meckern; sich beschweren; beanstanden
= Hast / du / meine Mail / *gekriegt*? | Did you get my mail? | among friends
= Haben / Sie / mein Schreiben / *erhalten*? | Have you received my letter? | to an office
! Don’t mix floors. “Hiermit teile ich Ihnen mit, dass ich keinen Bock habe” is funny because the lift stops on two floors at once.
? Formal letter: Vielen Dank, ich habe Ihr Schreiben ____. | erhalten | gekriegt | gekapert | erhalten is the formal one.
? Which does not fit? “Sehr geehrte Frau Doktor Meier, …” | ich wollte mal gucken, ob … | ich möchte mich erkundigen, ob … | ich wende mich an Sie, weil … | gucken is for friends.
? Neutral word for meckern | sich beschweren | beanstanden | motzen | motzen is even more casual, beanstanden is official.
? Which is the most formal? | verscheiden | sterben | abkratzen | verscheiden stands in death notices, abkratzen is crude.
? “preiswert” and “billig”: what is the difference? | billig can also mean poor quality | preiswert is more expensive | none at all | preiswert praises, billig may look down.
? A friend texts you. What sounds natural back? | Alles klar, bis gleich! | Ich bestätige den Erhalt Ihrer Nachricht. | Mit vorzüglicher Hochachtung | Match the floor you are on.

@ironie|C2|What is said and what is meant|Nicht schlecht!|red|happy person,thought cloud
> German likes to say less than it means. A denied opposite is praise, a very polite sentence can be a complaint, and a flat “toll” can mean the reverse. Context and tone decide.
= Nicht / schlecht! | Not bad! | often real praise
= Na, / das hast du ja / _toll_ hingekriegt | Well, you did a great job there. | with a broken vase on the floor: irony
= Das / *ist* / _nicht ganz_ / *richtig* | That is not quite right. | often means: that is wrong
! Listen to ja, na and aber: together with praise that is too big for the moment, they are often the wink.
? “Da kann man nicht meckern.” The speaker is | quite happy | angry | bored | No complaint is high praise.
? “Das war nicht gerade billig” means | it was rather expensive | it was cheap | it was free | nicht gerade is a polite way to say the opposite.
? It rains on your holiday: “Na, das ist ja ein herrliches Wetter!” | irony | joy | a question | Too much praise for the moment.
? “Das ist gar nicht mal so schlecht” means | surprisingly good | very bad | not important | gar nicht mal: better than expected.
? “Wir müssen reden” is usually | the start of something serious | an invitation to chat | praise | Short and without particles: it sounds heavy.
? “Ich will ja nichts sagen, aber …” What comes next? | criticism | silence | a compliment | The sentence announces exactly what it denies.

@hätte|C2|What could have been|Das hätte man wissen können.|purple|clock,thought cloud
> The past Konjunktiv II looks back at a road not taken: hätte or wäre + participle. With a modal verb there are two infinitives at the end, and in a side sentence hätte moves in front of them.
= Ich / *hätte* / dich / *angerufen* | I would have called you. | but I didn’t
= Du / *hättest* / mich / *anrufen* *müssen* | You should have called me. | two infinitives, not gemusst
= …, dass / du / mich / *hättest* / *anrufen* *müssen* | … that you should have called me. | the exception: hättest does not go to the end
! beinahe and fast love this form: “Ich wäre fast gefallen.” It nearly happened, and you can still feel it.
? Das hättest du mir ____. | sagen sollen | gesagt sollen | sollen gesagt | Two infinitives at the end, the modal verb last.
? Wenn ich das ____, wäre ich nicht gekommen. | gewusst hätte | hätte gewusst haben | wüsste gehabt | Past and unreal: gewusst hätte.
? Ich ____ fast hingefallen. | wäre | hätte | würde | hinfallen takes sein.
? Er sagt, dass er früher ____. | hätte kommen können | kommen können hätte | gekommen gekonnt hätte | With two infinitives, hätte moves in front.
? “Das hätte schiefgehen können.” What happened? | it went well | it went wrong | nobody knows | It was possible, but did not happen.
? Without wenn: ____, hätte ich geholfen. | Hätte ich davon gewusst | Ich davon gewusst hätte | Davon hätte ich gewusst | Leave out wenn and the verb moves to first place.
`;
const L = []; let c;
for (const raw of TEXT.split('\n')) {
  const k = raw[0], p = raw.slice(k === '@' ? 1 : 2).split('|').map(x => x.trim()); if (!raw.trim()) continue;
  if (k === '@') L.push(c = {id: p[0].replace('ä', 'ae'), level: p[1], name: p[2], about: p[3], bg: p[4], art: p[5].split(','), body: [], tasks: []});
  else if (k === '>') c.body.push({t: 'p', text: p.join('|')});
  else if (k === '!') c.body.push({t: 'feel', text: p.join('|')});
  else if (k === '#') { const row = p[0].split(';').map(x => x.trim()), last = c.body[c.body.length - 1]; last && last.t === 'table' ? last.rows.push(row) : c.body.push({t: 'table', rows: [row]}); }
  else if (k === '=') { const ex = {parts: p[0].split(' / '), en: p[1] || '', note: p[2] || ''}, last = c.body[c.body.length - 1]; last && last.t === 'ex' ? last.list.push(ex) : c.body.push({t: 'ex', list: [ex]}); }
  else if (k === '?') c.tasks.push({q: p[0], right: p[1], opts: p.slice(1, -1), why: p[p.length - 1]});
  else if (k === '~') { const w = p[0].split(' / '); c.tasks.push({order: w, q: p[1], right: w.join(' '), why: p[2]}); }
}
window.LESSONS = L;
// Lays the German texts over a copy of each lesson, line by line
const D = window.LESSONS_DE; let de, n;
const bad = m => { throw new Error('lessons-de: ' + (de && de.id) + ' ' + m); }, take = (k, l) => l[n[k] = (n[k] === undefined ? 0 : n[k] + 1)] || bad(k);
const close = () => { if (de) for (const [k, l] of Object.entries(de.flat)) if ((n[k] === undefined ? 0 : n[k] + 1) !== l.length) bad(`${k} ${n[k] + 1} of ${l.length}`); };
if (D) { for (const raw of D.split('\n')) {
  if (!raw.trim()) continue; const k = raw[0], p = raw.slice(k === '@' ? 1 : 2).split('|').map(x => x.trim());
  if (k === '@') { close(); const l = L.find(x => x.id === p[0]); if (!l) throw new Error('lessons-de: ' + p[0]); de = l.de = {...l, de: null, name: p[1], about: p[2], german: true, body: l.body.map(b => ({...b, rows: b.rows && b.rows.map(r => [...r]), list: b.list && b.list.map(e => ({...e}))})), tasks: l.tasks.map(t => ({...t}))}; n = {};
    const of = t => de.body.filter(b => b.t === t); de.flat = {'>': of('p'), '!': of('feel'), '#': of('table').flatMap(b => b.rows), '=': of('ex').flatMap(b => b.list), '?': de.tasks.filter(t => t.opts), '~': de.tasks.filter(t => t.order)}; continue; }
  const x = take(k, de.flat[k]);
  if (k === '>' || k === '!') x.text = p[0]; else if (k === '#') { if (p[0] !== '-') x.splice(0, x.length, ...p[0].split(';').map(c => c.trim())); } else if (k === '=') x.note = p[0];
  else if (k === '~') { x.why = p[0]; x.en = x.q; x.q = 'Bilde einen Satz'; } else if (p.length === 1) x.why = p[0]; else if (p.length === 5) Object.assign(x, {q: p[0], right: p[1], opts: p.slice(1, 4), why: p[4]}); else bad('question ' + p[0]);
} close(); }
})();
