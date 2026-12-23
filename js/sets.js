// Starter words for beginners. Grammar, sound and photo come from Wiktionary when a set is added.
(() => {
const W = (name, text) => ({name, words: text.trim().split('\n').map(l => { const [de, en, t, tr] = l.split('|'); return {de, en, example: t, exen: tr}; })});
window.SETS = [
W('People', `der Vater|father|Mein Vater kocht gern.|My father likes to cook.
die Mutter|mother|Meine Mutter wohnt in Berlin.|My mother lives in Berlin.
das Kind|child|Das Kind spielt im Garten.|The child is playing in the garden.
der Freund|friend|Er ist ein guter Freund von mir.|He is a good friend of mine.
die Frau|woman, wife|Die Frau liest ein Buch.|The woman is reading a book.
der Mann|man, husband|Der Mann wartet auf den Bus.|The man is waiting for the bus.
der Bruder|brother|Mein Bruder ist älter als ich.|My brother is older than me.
die Schwester|sister|Ihre Schwester studiert in Wien.|Her sister studies in Vienna.
der Nachbar|neighbour|Unser Nachbar hat einen Hund.|Our neighbour has a dog.
der Name|name|Wie ist dein Name?|What is your name?`),
W('Food and drink', `das Brot|bread|Ich kaufe das Brot beim Bäcker.|I buy the bread at the bakery.
das Wasser|water|Kann ich ein Glas Wasser haben?|Can I have a glass of water?
der Kaffee|coffee|Der Kaffee ist noch heiß.|The coffee is still hot.
die Milch|milk|Die Milch steht im Kühlschrank.|The milk is in the fridge.
der Apfel|apple|Der Apfel schmeckt süß.|The apple tastes sweet.
das Ei|egg|Zum Frühstück esse ich ein Ei.|I eat an egg for breakfast.
der Käse|cheese|Dieser Käse kommt aus der Schweiz.|This cheese comes from Switzerland.
die Suppe|soup|Die Suppe ist zu salzig.|The soup is too salty.
der Tee|tea|Abends trinke ich lieber Tee.|In the evening I prefer to drink tea.
das Gemüse|vegetables|Wir essen jeden Tag Gemüse.|We eat vegetables every day.`),
W('At home', `die Wohnung|flat, apartment|Die Wohnung hat zwei Zimmer.|The flat has two rooms.
die Küche|kitchen|Wir frühstücken in der Küche.|We have breakfast in the kitchen.
das Bett|bed|Das Bett ist sehr bequem.|The bed is very comfortable.
der Tisch|table|Das Essen steht auf dem Tisch.|The food is on the table.
der Stuhl|chair|Der Stuhl ist kaputt.|The chair is broken.
die Tür|door|Mach bitte die Tür zu.|Please close the door.
das Fenster|window|Das Fenster ist offen.|The window is open.
der Schlüssel|key|Ich finde meinen Schlüssel nicht.|I can’t find my key.
die Lampe|lamp|Die Lampe steht neben dem Sofa.|The lamp is next to the sofa.
das Bad|bathroom, bath|Das Bad ist gerade besetzt.|The bathroom is occupied right now.`),
W('In town', `der Bahnhof|train station|Der Bahnhof ist nicht weit.|The train station is not far.
die Straße|street|Die Straße ist heute gesperrt.|The street is closed today.
der Zug|train|Der Zug kommt zehn Minuten später.|The train is coming ten minutes later.
die Fahrkarte|ticket|Ich brauche noch eine Fahrkarte.|I still need a ticket.
der Supermarkt|supermarket|Der Supermarkt schließt um acht.|The supermarket closes at eight.
das Auto|car|Das Auto steht vor dem Haus.|The car is in front of the house.
das Fahrrad|bicycle|Sie fährt mit dem Fahrrad zur Arbeit.|She rides her bicycle to work.
der Arzt|doctor|Der Arzt hat heute keine Zeit.|The doctor has no time today.
das Krankenhaus|hospital|Das Krankenhaus ist am Fluss.|The hospital is by the river.
die Rechnung|bill, invoice|Wir möchten bitte die Rechnung.|We would like the bill, please.`),
W('Time and weather', `der Tag|day|Der Tag war lang.|The day was long.
die Woche|week|Nächste Woche habe ich frei.|I am off next week.
das Jahr|year|Dieses Jahr lerne ich Deutsch.|This year I am learning German.
die Stunde|hour|Die Fahrt dauert eine Stunde.|The journey takes an hour.
der Morgen|morning|Am Morgen ist es noch kalt.|In the morning it is still cold.
der Abend|evening|Am Abend gehen wir ins Kino.|In the evening we go to the cinema.
die Sonne|sun|Heute scheint die Sonne.|The sun is shining today.
der Regen|rain|Der Regen hört bald auf.|The rain will stop soon.
der Schnee|snow|Im Januar liegt hier viel Schnee.|There is a lot of snow here in January.
das Wetter|weather|Das Wetter wird morgen besser.|The weather will get better tomorrow.`),
W('Everyday verbs', `gehen|to go|Ich gehe jetzt nach Hause.|I am going home now.
kommen|to come|Er kommt aus Spanien.|He comes from Spain.
machen|to do, to make|Was machst du am Wochenende?|What are you doing at the weekend?
essen|to eat|Wir essen heute Abend Fisch.|We are eating fish this evening.
schlafen|to sleep|Das Baby schläft schon.|The baby is already asleep.
sprechen|to speak|Sprechen Sie bitte langsamer.|Please speak more slowly.
lesen|to read|Sie liest jeden Abend.|She reads every evening.
schreiben|to write|Ich schreibe dir eine Nachricht.|I am writing you a message.
kaufen|to buy|Wo kann ich Briefmarken kaufen?|Where can I buy stamps?
helfen|to help|Können Sie mir bitte helfen?|Can you help me, please?`),
W('More verbs', `sehen|to see|Ich sehe dich morgen.|I will see you tomorrow.
hören|to hear, to listen|Hörst du die Musik?|Can you hear the music?
wissen|to know (a fact)|Das weiß ich leider nicht.|Unfortunately I don’t know that.
kennen|to know (a person, a place)|Kennst du dieses Lied?|Do you know this song?
finden|to find|Ich finde meine Brille nicht.|I can’t find my glasses.
geben|to give|Gibst du mir bitte das Salz?|Could you give me the salt, please?
nehmen|to take|Ich nehme den nächsten Bus.|I am taking the next bus.
arbeiten|to work|Sie arbeitet in einem Büro.|She works in an office.
wohnen|to live (somewhere)|Wir wohnen seit März hier.|We have lived here since March.
bezahlen|to pay|Kann ich mit Karte bezahlen?|Can I pay by card?`),
W('Describing things', `groß|big, tall|Mein Bruder ist sehr groß.|My brother is very tall.
klein|small|Das Zimmer ist klein, aber hell.|The room is small but bright.
gut|good|Das ist eine gute Idee.|That is a good idea.
schlecht|bad|Das Wetter ist heute schlecht.|The weather is bad today.
neu|new|Ist das Handy neu?|Is that phone new?
alt|old|Wie alt bist du?|How old are you?
schnell|fast|Der Zug fährt sehr schnell.|The train goes very fast.
teuer|expensive|Die Schuhe sind mir zu teuer.|The shoes are too expensive for me.
müde|tired|Nach der Arbeit bin ich müde.|I am tired after work.
wichtig|important|Der Termin ist sehr wichtig.|The appointment is very important.`)];
})();
