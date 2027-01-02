import type { Story } from "../types";

/**
 * A1 stories. Keep each under ~150 words (about 3 minutes for a beginner).
 * Grammar pills are marked inline as {{phrase|pill-id}} (see data/pills.ts).
 */
export const stories: Story[] = [
  {
    id: "konijn-wortel",
    title: "Het konijn en de wortel",
    titleEn: "The rabbit and the carrot",
    emoji: "🐰",
    topic: "Animals",
    level: "A1",
    difficulty: 1,
    intro: {
      words: ["wortel", "tuin", "vogel", "honger", "blij"],
      pills: ["dim", "have"],
    },
    paragraphs: [
      {
        nl: "Het is ochtend. {{Het konijntje|dim}} heet Bram. {{Bram heeft honger.|have}} {{Hij wil een wortel.|modal}}",
        en: "It is morning. The little rabbit is called Bram. Bram is hungry. He wants a carrot.",
      },
      {
        nl: "Bram kijkt in {{de tuin|art}}. Hij ziet {{geen wortel|neg}}. Hij ziet een bloem, een boom en een vogel.",
        en: "Bram looks in the garden. He sees no carrot. He sees a flower, a tree and a bird.",
      },
      {
        nl: "\"{{Waar is de wortel?|q}}\" vraagt Bram. De vogel zegt: \"{{Kijk bij het huis!|imp}}\"",
        en: "\"Where is the carrot?\" asks Bram. The bird says: \"Look by the house!\"",
      },
      {
        nl: "Bram springt naar het huis. {{Daar staat een grote, oranje wortel!|v2}} \"Dank je wel, vogel!\" zegt Bram. Hij eet de wortel en is blij.",
        en: "Bram jumps to the house. There stands a big, orange carrot! \"Thank you, bird!\" says Bram. He eats the carrot and is happy.",
      },
    ],
    quiz: [
      { q: "What does Bram want?", options: ["A carrot", "A flower", "A bird"], answer: 0 },
      { q: "Who tells Bram where to look?", options: ["A tree", "A bird", "A rabbit"], answer: 1 },
    ],
  },
  {
    id: "hoofdsteden",
    title: "Hoofdsteden van Europa",
    titleEn: "Capital cities of Europe",
    emoji: "🌍",
    topic: "Geography",
    level: "A1",
    difficulty: 2,
    insight: {
      title: "Amsterdam is the capital, but the government sits in The Hague",
      text: "Amsterdam is the capital of the Netherlands, but the government and the parliament are in The Hague (Den Haag), about an hour away by train. The king's working palace is in The Hague too.",
    },
    intro: {
      words: ["hoofdstad", "land", "stad", "mens", "wonen"],
      pills: ["plural", "erzijn"],
    },
    paragraphs: [
      {
        nl: "Europa heeft veel {{landen|plural}}. Elk land heeft een hoofdstad. Dat is de grote stad van het land.",
        en: "Europe has many countries. Every country has a capital. That is the big city of the country.",
      },
      {
        nl: "Nederland ligt in Europa. De hoofdstad is Amsterdam. {{Er zijn veel fietsen en grachten.|erzijn}} Veel mensen wonen daar.",
        en: "The Netherlands is in Europe. The capital is Amsterdam. There are many bicycles and canals. Many people live there.",
      },
      {
        nl: "België is een buurland van Nederland. De hoofdstad is Brussel. {{In Brussel praten mensen Frans en Nederlands.|v2}}",
        en: "Belgium is a neighbouring country of the Netherlands. The capital is Brussels. In Brussels people speak French and Dutch.",
      },
      {
        nl: "Frankrijk is een groot land. De hoofdstad is Parijs. In Parijs staat de Eiffeltoren. Duitsland ligt naast Nederland. De hoofdstad is Berlijn. {{Welke hoofdstad wil jij zien?|q}}",
        en: "France is a big country. The capital is Paris. In Paris stands the Eiffel Tower. Germany lies next to the Netherlands. The capital is Berlin. Which capital do you want to see?",
      },
    ],
    quiz: [
      { q: "What is the capital of the Netherlands?", options: ["Amsterdam", "Brussels", "Berlin"], answer: 0 },
      { q: "Which country lies next to the Netherlands?", options: ["France", "Germany", "Italy"], answer: 1 },
    ],
  },
  {
    id: "in-het-cafe",
    title: "In het café",
    titleEn: "In the café",
    emoji: "☕",
    topic: "Daily life",
    level: "A1",
    difficulty: 2,
    intro: {
      words: ["koffie", "ober", "alstublieft", "kosten", "betalen"],
      pills: ["modal", "polite"],
    },
    paragraphs: [
      {
        nl: "Sara zit in een café. {{Ze heeft dorst.|have}} De ober komt naar haar tafel.",
        en: "Sara sits in a café. She is thirsty. The waiter comes to her table.",
      },
      {
        nl: "\"Goedemiddag! {{Wat wilt u drinken?|polite}}\" vraagt de ober. \"{{Ik wil graag een koffie en een appeltaart, alstublieft,|modal}}\" zegt Sara.",
        en: "\"Good afternoon! What would you like to drink?\" asks the waiter. \"I would like a coffee and an apple pie, please,\" says Sara.",
      },
      {
        nl: "De ober brengt de koffie en de appeltaart. \"Alstublieft!\" \"Dank u wel!\" zegt Sara. Daarna vraagt ze: \"{{Wat kost het?|q}}\" \"Het kost {{zeven euro vijftig.|numbers}}\" Sara betaalt en zegt: \"Tot ziens!\"",
        en: "The waiter brings the coffee and the apple pie. \"Here you are!\" \"Thank you very much!\" says Sara. Afterwards she asks: \"What does it cost?\" \"It costs seven euros fifty.\" Sara pays and says: \"See you!\"",
      },
    ],
    quiz: [
      { q: "What does Sara order?", options: ["Tea and bread", "Coffee and apple pie", "Water and soup"], answer: 1 },
      { q: "How much does it cost?", options: ["€5.50", "€7.50", "€17.50"], answer: 1 },
    ],
  },
  {
    id: "een-dag-van-emma",
    title: "Een dag van Emma",
    titleEn: "A day of Emma",
    emoji: "🚲",
    topic: "Daily life",
    level: "A1",
    difficulty: 2,
    intro: {
      words: ["werk", "middag", "avond", "koken", "fietsen"],
      pills: ["sep", "time"],
    },
    paragraphs: [
      {
        nl: "{{Emma staat om zeven uur op.|sep}} Ze drinkt thee en eet brood met kaas.",
        en: "Emma gets up at seven o'clock. She drinks tea and eats bread with cheese.",
      },
      {
        nl: "{{Om acht uur gaat ze naar haar werk.|v2}} Ze fietst. Het werk is {{niet ver.|neg}}",
        en: "At eight o'clock she goes to her work. She cycles. The work is not far.",
      },
      {
        nl: "Om twaalf uur eet ze een salade. In de middag werkt ze weer. {{Om zes uur|time}} gaat ze naar huis.",
        en: "At twelve o'clock she eats a salad. In the afternoon she works again. At six o'clock she goes home.",
      },
      {
        nl: "In de avond kookt ze soep. Daarna kijkt ze televisie. Om elf uur gaat ze naar bed. Welterusten, Emma!",
        en: "In the evening she cooks soup. Afterwards she watches television. At eleven o'clock she goes to bed. Good night, Emma!",
      },
    ],
    quiz: [
      { q: "How does Emma go to work?", options: ["By bike", "By train", "On foot"], answer: 0 },
      { q: "What does she cook in the evening?", options: ["Salad", "Soup", "Bread"], answer: 1 },
    ],
  },
  {
    id: "op-de-markt",
    title: "Op de markt",
    titleEn: "At the market",
    emoji: "🍎",
    topic: "Shopping",
    level: "A1",
    difficulty: 2,
    intro: {
      words: ["markt", "kopen", "duur", "lekker", "hoeveel"],
      pills: ["q", "plural"],
    },
    paragraphs: [
      {
        nl: "Tom is op de markt. {{Hij wil appels, kaas en brood kopen.|modal}}",
        en: "Tom is at the market. He wants to buy apples, cheese and bread.",
      },
      {
        nl: "\"Goedemorgen! Ik wil graag {{drie appels,|plural}}\" zegt Tom. \"Natuurlijk! Dat is twee euro.\" \"En ik wil ook een stuk kaas.\"",
        en: "\"Good morning! I would like three apples,\" says Tom. \"Of course! That is two euros.\" \"And I also want a piece of cheese.\"",
      },
      {
        nl: "\"{{Hoeveel kost de kaas?|q}}\" \"Vijf euro.\" \"Dat is duur!\" zegt Tom. \"Nee, het is lekker en vers,\" zegt de man. Tom koopt de kaas. {{Nu heeft hij appels, kaas en brood.|v2}} Hij is blij.",
        en: "\"How much does the cheese cost?\" \"Five euros.\" \"That is expensive!\" says Tom. \"No, it is tasty and fresh,\" says the man. Tom buys the cheese. Now he has apples, cheese and bread. He is happy.",
      },
    ],
    quiz: [
      { q: "What does Tom want to buy?", options: ["Fish and milk", "Apples, cheese and bread", "Flowers"], answer: 1 },
      { q: "Does Tom buy the cheese?", options: ["Yes", "No", "The story doesn't say"], answer: 0 },
    ],
  },
  {
    id: "mijn-familie",
    title: "Mijn familie",
    titleEn: "My family",
    emoji: "👨‍👩‍👧‍👦",
    topic: "People",
    level: "A1",
    difficulty: 1,
    intro: {
      words: ["familie", "vader", "moeder", "broer", "zus"],
      pills: ["be", "poss"],
    },
    paragraphs: [
      {
        nl: "Ik heet Lisa. {{Ik ben twintig jaar oud.|be}} {{Ik woon in Utrecht.|present}} Dit is mijn familie.",
        en: "My name is Lisa. I am twenty years old. I live in Utrecht. This is my family.",
      },
      {
        nl: "{{Mijn vader|poss}} heet Jan en mijn moeder heet Anna. {{Ik heb ook een broer en een zus.|have}} Mijn broer heet Daan en mijn zus heet Eva.",
        en: "My father is called Jan and my mother is called Anna. I also have a brother and a sister. My brother is called Daan and my sister is called Eva.",
      },
      {
        nl: "We hebben een hond. De hond heet Max. Max is groot en hij is lief.",
        en: "We have a dog. The dog is called Max. Max is big and he is sweet.",
      },
      {
        nl: "{{Op zondag eten we samen.|v2}} We zijn blij. Ik hou van mijn familie.",
        en: "On Sunday we eat together. We are happy. I love my family.",
      },
    ],
    quiz: [
      { q: "Where does Lisa live?", options: ["Amsterdam", "Utrecht", "Berlin"], answer: 1 },
      { q: "What is the dog called?", options: ["Max", "Daan", "Jan"], answer: 0 },
    ],
  },
  {
    id: "het-weer",
    title: "Het weer",
    titleEn: "The weather",
    emoji: "🌧️",
    topic: "Daily life",
    level: "A1",
    difficulty: 2,
    intro: {
      words: ["regen", "koud", "warm", "zon", "paraplu"],
      pills: ["weather", "neg"],
    },
    paragraphs: [
      {
        nl: "Het is maandag. {{Buiten regent het.|weather}} Het is koud en er is veel wind.",
        en: "It is Monday. Outside it is raining. It is cold and there is a lot of wind.",
      },
      {
        nl: "Noor staat bij het raam. Ze ziet de regen. \"{{Ik wil niet naar buiten,|neg}}\" zegt ze. {{Maar ze moet naar school.|modal}} Ze pakt haar paraplu en haar jas.",
        en: "Noor stands by the window. She sees the rain. \"I don't want to go outside,\" she says. But she has to go to school. She takes her umbrella and her coat.",
      },
      {
        nl: "Op school zegt de leraar: \"Morgen is het mooi weer. De zon schijnt en het is warm.\" Noor lacht. \"{{Dan fiets ik naar het park!|v2}}\" zegt ze.",
        en: "At school the teacher says: \"Tomorrow the weather is nice. The sun shines and it is warm.\" Noor laughs. \"Then I will cycle to the park!\" she says.",
      },
    ],
    quiz: [
      { q: "What is the weather like on Monday?", options: ["Sunny", "Rainy and cold", "Hot"], answer: 1 },
      { q: "What will Noor do tomorrow?", options: ["Stay at home", "Take the bus", "Cycle to the park"], answer: 2 },
    ],
  },
  {
    id: "de-weg-vragen",
    title: "De weg vragen",
    titleEn: "Asking for directions",
    emoji: "🚉",
    topic: "Daily life",
    level: "A1",
    difficulty: 2,
    intro: {
      words: ["station", "rechtdoor", "links", "naast", "ver"],
      pills: ["imp", "q"],
    },
    paragraphs: [
      {
        nl: "Ali is nieuw in de stad. Hij zoekt het station. Hij vraagt een vrouw: \"Pardon, {{waar is het station?|q}}\"",
        en: "Ali is new in the city. He is looking for the station. He asks a woman: \"Excuse me, where is the station?\"",
      },
      {
        nl: "\"{{Ga rechtdoor,|imp}}\" zegt de vrouw. \"Dan ga je links bij de kerk. Het station is naast de supermarkt.\" \"{{Is het ver?|q}}\" \"Nee, het is vijf minuten lopen.\"",
        en: "\"Go straight on,\" says the woman. \"Then you go left at the church. The station is next to the supermarket.\" \"Is it far?\" \"No, it is five minutes' walk.\"",
      },
      {
        nl: "\"{{Dank u wel!|polite}}\" zegt Ali. Hij loopt rechtdoor, gaat links bij de kerk en ziet het station. De trein vertrekt om tien uur. Ali is op tijd.",
        en: "\"Thank you very much!\" says Ali. He walks straight on, goes left at the church and sees the station. The train leaves at ten o'clock. Ali is on time.",
      },
    ],
    quiz: [
      { q: "Where is the station?", options: ["Next to the church", "Next to the supermarket", "Next to the park"], answer: 1 },
      { q: "How far is it?", options: ["5 minutes", "15 minutes", "50 minutes"], answer: 0 },
    ],
  },
  {
    id: "het-rijksmuseum",
    title: "Het Rijksmuseum",
    titleEn: "The Rijksmuseum",
    emoji: "🖼️",
    topic: "Museums",
    level: "A1",
    difficulty: 2.5,
    insight: {
      title: "The Night Watch hangs in the Rijksmuseum",
      text: "Rembrandt finished The Night Watch (De Nachtwacht) in 1642. Today it hangs in the Rijksmuseum in Amsterdam, in the Gallery of Honour. Since 2021 you can see the whole painting again, because missing parts have been added around the original.",
    },
    intro: {
      words: ["museum", "schilderij", "kaartje", "zaal", "rij"],
      pills: ["time", "modal"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Amsterdam. Ze gaan naar het Rijksmuseum. {{Het museum is open om negen uur.|time}} Er is al een rij.",
        en: "Tom and Lisa are in Amsterdam. They are going to the Rijksmuseum. The museum is open at nine o'clock. There is already a queue.",
      },
      {
        nl: "Tom koopt twee kaartjes. \"Alstublieft,\" zegt de vrouw. \"De zaal met De Nachtwacht is links.\" \"Dank u wel!\" zegt Tom.",
        en: "Tom buys two tickets. \"Here you are,\" says the woman. \"The room with The Night Watch is on the left.\" \"Thank you very much!\" says Tom.",
      },
      {
        nl: "In de zaal hangt een groot schilderij. Het is De Nachtwacht. {{Je kunt de mensen op het schilderij goed zien.|modal}} Het schilderij is heel oud.",
        en: "In the room hangs a big painting. It is The Night Watch. You can see the people in the painting well. The painting is very old.",
      },
      {
        nl: "Lisa maakt een foto. \"Wat mooi!\" zegt ze. Om twaalf uur eten ze een broodje in het café van het museum.",
        en: "Lisa takes a photo. \"How beautiful!\" she says. At twelve o'clock they eat a sandwich in the café of the museum.",
      },
    ],
    quiz: [
      { q: "When is the museum open?", options: ["At nine o'clock", "At twelve o'clock", "At ten o'clock"], answer: 0 },
      { q: "What is the big painting called?", options: ["The Night Watch", "The Girl", "The Sunflowers"], answer: 0 },
    ],
  },
  {
    id: "de-museumkaart",
    title: "De Museumkaart",
    titleEn: "The Museum card",
    emoji: "🎟️",
    topic: "Museums",
    level: "A1",
    difficulty: 3,
    insight: {
      title: "One card, more than 400 museums",
      text: "With a Dutch Museumkaart you get free entry to more than 400 museums in the Netherlands for one year. Some special exhibitions can still cost extra. Many Dutch people have one, so they visit museums often.",
    },
    intro: {
      words: ["museumkaart", "kunst", "vriend", "klein", "weekend"],
      pills: ["adj", "modal"],
    },
    paragraphs: [
      {
        nl: "Lisa woont in Utrecht. Ze houdt van kunst. {{Ze wil veel musea zien,|modal}} maar de kaartjes zijn duur.",
        en: "Lisa lives in Utrecht. She loves art. She wants to see many museums, but the tickets are expensive.",
      },
      {
        nl: "Een vriend zegt: \"Koop een Museumkaart! Met de kaart ga je een jaar lang naar meer dan vierhonderd musea.\" Lisa koopt de kaart. Ze is blij.",
        en: "A friend says: \"Buy a Museum card! With the card you go to more than four hundred museums for a year.\" Lisa buys the card. She is happy.",
      },
      {
        nl: "Dit weekend gaat ze naar een museum in Amsterdam. {{Het is een groot museum met mooie schilderijen.|adj}} In de kleine winkel koopt ze een kaart voor haar moeder.",
        en: "This weekend she goes to a museum in Amsterdam. It is a big museum with beautiful paintings. In the small shop she buys a card for her mother.",
      },
      {
        nl: "\"Ik wil elke week naar een museum gaan,\" zegt Lisa. Nu kan ze een jaar lang naar de musea.",
        en: "\"I want to go to a museum every week,\" says Lisa. Now she can go to the museums for a whole year.",
      },
    ],
    quiz: [
      { q: "Why does Lisa buy a Museumkaart?", options: ["Tickets are expensive", "Her mother asks her", "She works in a museum"], answer: 0 },
      { q: "Where does she go this weekend?", options: ["A shop", "A museum in Amsterdam", "A café"], answer: 1 },
    ],
  },
  {
    id: "naar-friesland",
    title: "Naar Friesland",
    titleEn: "To Friesland",
    emoji: "🚆",
    topic: "Provinces",
    level: "A1",
    difficulty: 3.5,
    insight: {
      title: "Friesland has its own official language",
      text: "Besides Dutch, Frisian (Fries) is an official language in the province of Friesland. Its capital Leeuwarden is called Ljouwert in Frisian, and signs in Friesland often show both names.",
    },
    intro: {
      words: ["taal", "naam", "bord", "eigen", "auto"],
      pills: ["conj", "modal"],
    },
    paragraphs: [
      {
        nl: "{{Tom wil Friesland zien.|modal}} Hij neemt de trein naar Leeuwarden, {{want Lisa woont daar.|conj}} Zij staat op het station.",
        en: "Tom wants to see Friesland. He takes the train to Leeuwarden, because Lisa lives there. She is at the station.",
      },
      {
        nl: "Ze gaan met de auto naar de stad. Bij de stad staat een groot bord met twee namen: Leeuwarden en Ljouwert. \"Wat is Ljouwert?\" vraagt Tom.",
        en: "They go to the city by car. At the city stands a big sign with two names: Leeuwarden and Ljouwert. \"What is Ljouwert?\" asks Tom.",
      },
      {
        nl: "\"Dat is Fries,\" zegt Lisa. \"Fries is een eigen taal, en veel mensen praten ook Nederlands.\"",
        en: "\"That is Frisian,\" says Lisa. \"Frisian is a language of its own, and many people also speak Dutch.\"",
      },
      {
        nl: "{{Tom wil een beetje Fries leren, maar het is moeilijk.|conj}} Lisa lacht. \"Eerst een kopje thee,\" zegt ze.",
        en: "Tom wants to learn a little Frisian, but it is difficult. Lisa laughs. \"First a cup of tea,\" she says.",
      },
    ],
    quiz: [
      { q: "Why does Tom take the train to Leeuwarden?", options: ["Lisa lives there", "He works there", "He wants to buy a car"], answer: 0 },
      { q: "What is Ljouwert?", options: ["A train station", "The Frisian name of Leeuwarden", "A cup of tea"], answer: 1 },
    ],
  },
  {
    id: "de-hunebedden",
    title: "De hunebedden",
    titleEn: "The hunebeds",
    emoji: "🪨",
    topic: "Provinces",
    level: "A1",
    difficulty: 4,
    insight: {
      title: "Drenthe, land of the hunebeds",
      text: "Of the 54 hunebeds (stone tombs) in the northern Netherlands, 52 are in the province of Drenthe. They are more than 5,000 years old and were built with big boulders that ice-age glaciers brought from Scandinavia. The capital of Drenthe is Assen.",
    },
    intro: {
      words: ["hunebed", "steen", "graf", "provincie", "zwaar"],
      pills: ["sep", "erzijn"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Drenthe. Dat is een provincie in het noorden. De hoofdstad is Assen. Vandaag {{staan ze vroeg op,|sep}} want ze willen de hunebedden zien.",
        en: "Tom and Lisa are in Drenthe. That is a province in the north. The capital is Assen. Today they get up early, because they want to see the hunebeds.",
      },
      {
        nl: "Ze nemen water en brood mee. Het is mooi weer en ze fietsen door het bos. {{Er zijn veel bomen,|erzijn}} maar er zijn weinig mensen.",
        en: "They take water and bread with them. The weather is nice and they cycle through the forest. There are many trees, but there are few people.",
      },
      {
        nl: "Dan zien ze grote stenen op de grond. Dat is een hunebed. Een hunebed is een graf, en het is meer dan vijfduizend jaar oud. De stenen zijn heel zwaar.",
        en: "Then they see big stones on the ground. That is a hunebed. A hunebed is a tomb, and it is more than five thousand years old. The stones are very heavy.",
      },
      {
        nl: "In Drenthe liggen meer dan vijftig hunebedden. Lisa maakt een foto van een hunebed. Tom is moe, maar hij is blij.",
        en: "In Drenthe lie more than fifty hunebeds. Lisa takes a photo of a hunebed. Tom is tired, but he is happy.",
      },
    ],
    quiz: [
      { q: "What is a hunebed?", options: ["A forest path", "A tomb made of big stones", "A kind of bike"], answer: 1 },
      { q: "What do Tom and Lisa take with them?", options: ["Water and bread", "Tea and cheese", "An umbrella"], answer: 0 },
    ],
  },
  {
    id: "het-nieuwe-land",
    title: "Het nieuwe land",
    titleEn: "The new land",
    emoji: "🌱",
    topic: "Provinces",
    level: "A1",
    difficulty: 4.5,
    insight: {
      title: "Flevoland: land from the sea",
      text: "Flevoland is the youngest province of the Netherlands: it became a province on 1 January 1986. Almost all of its land was reclaimed from the former Zuiderzee, which was closed off by a dike in 1932. The capital is Lelystad, and the biggest city is Almere.",
    },
    intro: {
      words: ["provincie", "water", "dijk", "pompen", "nieuw"],
      pills: ["sep", "q"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Flevoland. Het is de jongste provincie van Nederland. Het land is heel nieuw: het komt uit het water.",
        en: "Tom and Lisa are in Flevoland. It is the youngest province of the Netherlands. The land is very new: it comes out of the water.",
      },
      {
        nl: "\"{{Hoe komt het land uit het water?|q}}\" vraagt Tom. \"Mensen bouwen een dijk,\" zegt Lisa. \"{{Dan pompen ze het water weg.|sep}} Daarna is er droog land.\"",
        en: "\"How does the land come out of the water?\" asks Tom. \"People build a dike,\" says Lisa. \"Then they pump the water away. After that there is dry land.\"",
      },
      {
        nl: "{{Er zijn nu huizen, bossen en wegen.|erzijn}} De hoofdstad is Lelystad. Almere is een grote stad met veel jonge mensen.",
        en: "There are now houses, forests and roads. The capital is Lelystad. Almere is a big city with many young people.",
      },
      {
        nl: "Tom en Lisa fietsen over een lange dijk. Het is mooi weer en er is veel wind. Aan het eind van de dag eten ze een broodje in Lelystad.",
        en: "Tom and Lisa cycle over a long dike. The weather is nice and there is a lot of wind. At the end of the day they eat a sandwich in Lelystad.",
      },
    ],
    quiz: [
      { q: "How do people get dry land from the water?", options: ["They build a dike and pump the water away", "They wait for the sun", "They move the sea"], answer: 0 },
      { q: "What is the capital of Flevoland in the story?", options: ["Almere", "Lelystad", "Amsterdam"], answer: 1 },
    ],
  },
  {
    id: "student-in-groningen",
    title: "Student in Groningen",
    titleEn: "Student in Groningen",
    emoji: "🎓",
    topic: "Provinces",
    level: "A1",
    difficulty: 5,
    insight: {
      title: "Groningen: a city full of students",
      text: "Groningen is the biggest city in the north of the Netherlands. The University of Groningen was founded in 1614, and with its two higher-education institutions the city has around 60,000 students, nearly a quarter of its population.",
    },
    intro: {
      words: ["student", "universiteit", "kleiner", "bezoek", "kwart"],
      pills: ["comp", "sep"],
    },
    paragraphs: [
      {
        nl: "Lisa is student in Groningen. Dat is een stad in het noorden. {{De stad is kleiner dan Amsterdam,|comp}} maar er wonen veel jonge mensen.",
        en: "Lisa is a student in Groningen. That is a city in the north. The city is smaller than Amsterdam, but many young people live there.",
      },
      {
        nl: "Tom komt op bezoek. {{Hij komt om vier uur aan.|sep}} Lisa heeft twee fietsen. \"Jij kunt de oude fiets pakken,\" zegt ze.",
        en: "Tom comes to visit. He arrives at four o'clock. Lisa has two bicycles. \"You can take the old bike,\" she says.",
      },
      {
        nl: "Ze fietsen door de stad. Overal zie je studenten. \"Is de universiteit oud?\" vraagt Tom. \"Ja, ze is meer dan vierhonderd jaar oud,\" zegt Lisa. \"Bijna een kwart van de mensen in de stad is student.\"",
        en: "They cycle through the city. You see students everywhere. \"Is the university old?\" asks Tom. \"Yes, it is more than four hundred years old,\" says Lisa. \"Almost a quarter of the people in the city are students.\"",
      },
      {
        nl: "Die avond eten ze soep in de kleine kamer van Lisa. Tom is moe, maar blij. \"{{Groningen is kleiner dan Amsterdam, maar de stad is erg gezellig,|comp}}\" zegt hij.",
        en: "That evening they eat soup in Lisa's small room. Tom is tired, but happy. \"Groningen is smaller than Amsterdam, but the city is very cosy,\" he says.",
      },
    ],
    quiz: [
      { q: "How does Tom get to Lisa?", options: ["He cycles", "He arrives at four o'clock", "He stays at home"], answer: 1 },
      { q: "How old is the university according to Lisa?", options: ["More than 400 years", "About 40 years", "Exactly 100 years"], answer: 0 },
    ],
  },
  {
    id: "met-de-boot",
    title: "Met de boot",
    titleEn: "With the boat",
    emoji: "🛶",
    topic: "Provinces",
    level: "A1",
    difficulty: 5.5,
    insight: {
      title: "Giethoorn: a village of canals",
      text: "Giethoorn, in the province of Overijssel (capital: Zwolle), is famous for its canals, footbridges and quiet boats. In the old centre many people get around by boat, on foot or by bike. The canals come from peat that people dug up long ago.",
    },
    intro: {
      words: ["boot", "dorp", "brug", "varen", "ijsje"],
      pills: ["plan", "q"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Overijssel. De hoofdstad is Zwolle, maar vandaag gaan ze naar een klein dorp: Giethoorn.",
        en: "Tom and Lisa are in Overijssel. The capital is Zwolle, but today they are going to a small village: Giethoorn.",
      },
      {
        nl: "Het dorp heeft veel water en veel bruggen. {{Ze gaan met een boot varen.|plan}} De boot is klein en stil.",
        en: "The village has a lot of water and many bridges. They are going to sail in a boat. The boat is small and quiet.",
      },
      {
        nl: "Veel mensen gaan hier met de boot. Er zijn ook fietspaden, maar er zijn weinig auto's. Tom ziet huizen met mooie tuinen aan het water.",
        en: "Many people go by boat here. There are also bike paths, but there are few cars. Tom sees houses with beautiful gardens by the water.",
      },
      {
        nl: "\"{{Hoe laat moeten we terug zijn?|q}}\" vraagt Tom. \"Om vijf uur,\" zegt de man van de boot. \"{{Dan ga ik nog een ijsje eten,|plan}}\" zegt Lisa.",
        en: "\"What time do we have to be back?\" asks Tom. \"At five o'clock,\" says the man from the boat. \"Then I am going to eat an ice cream first,\" says Lisa.",
      },
    ],
    quiz: [
      { q: "How do Tom and Lisa travel in Giethoorn?", options: ["By boat", "By train", "By taxi"], answer: 0 },
      { q: "What time must they be back?", options: ["At three o'clock", "At five o'clock", "At nine o'clock"], answer: 1 },
    ],
  },
  {
    id: "de-fietsenstalling",
    title: "De fietsenstalling",
    titleEn: "The bicycle parking",
    emoji: "🚲",
    topic: "Cycling",
    level: "A1",
    difficulty: 6,
    insight: {
      title: "The biggest bike parking in the world",
      text: "At Utrecht Centraal station there is a bicycle parking with room for about 12,500 bikes. Reports call it the largest in the world; the last part opened in August 2019. Many Dutch people cycle to the station and take the train from there.",
    },
    intro: {
      words: ["fietsenstalling", "perron", "plaats", "wereld", "kwart"],
      pills: ["clock", "sep"],
    },
    paragraphs: [
      {
        nl: "Lisa woont in Utrecht. Ze gaat elke dag met de trein naar haar werk. Eerst fietst ze naar het station.",
        en: "Lisa lives in Utrecht. Every day she goes to her work by train. First she cycles to the station.",
      },
      {
        nl: "{{Het is kwart voor negen.|clock}} Bij het station is een grote fietsenstalling. Lisa {{zet haar fiets daar neer|sep}} en loopt naar binnen.",
        en: "It is a quarter to nine. At the station there is a big bicycle parking. Lisa puts her bike down there and walks inside.",
      },
      {
        nl: "De stalling is heel groot: er is plaats voor meer dan twaalfduizend fietsen. Het is de grootste fietsenstalling van de wereld. Lisa koopt een koffie en een broodje.",
        en: "The parking is very big: there is room for more than twelve thousand bikes. It is the biggest bicycle parking in the world. Lisa buys a coffee and a sandwich.",
      },
      {
        nl: "Ze loopt naar het perron. {{De trein vertrekt om kwart over negen.|clock}} Lisa stapt in en pakt haar boek. Ze is op tijd.",
        en: "She walks to the platform. The train leaves at a quarter past nine. Lisa gets on and takes her book. She is on time.",
      },
    ],
    quiz: [
      { q: "Where does Lisa leave her bike?", options: ["At home", "In the bicycle parking at the station", "On the train"], answer: 1 },
      { q: "When does the train leave?", options: ["At a quarter past nine", "At a quarter to nine", "At half past nine"], answer: 0 },
    ],
  },
  {
    id: "de-grote-dam",
    title: "De grote dam",
    titleEn: "The big dam",
    emoji: "🌊",
    topic: "Water",
    level: "A1",
    difficulty: 6.5,
    insight: {
      title: "The Delta Works protect Zeeland",
      text: "After the North Sea flood of 1953 the Netherlands built the Delta Works. The Eastern Scheldt barrier (Oosterscheldekering) in Zeeland is about 9 km long and opened in 1986. Its gates normally stay open and close only when high water threatens.",
    },
    intro: {
      words: ["dam", "deur", "storm", "dicht", "zee"],
      pills: ["why"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Zeeland. Ze staan op een heel lange dam in de zee. In de dam zijn grote deuren.",
        en: "Tom and Lisa are in Zeeland. They are standing on a very long dam in the sea. In the dam there are big doors.",
      },
      {
        nl: "\"{{Waarom zijn er deuren in de dam?|why}}\" vraagt Tom. \"Bij storm komt het water hoog,\" zegt Lisa. \"{{Daarom gaan de deuren dicht.|why}} Zo blijft het land droog.\"",
        en: "\"Why are there doors in the dam?\" asks Tom. \"In a storm the water comes up high,\" says Lisa. \"That is why the doors close. That way the land stays dry.\"",
      },
      {
        nl: "Meestal staan de deuren open. Dan kan het water van de zee naar binnen en weer naar buiten. Dat is goed voor de vissen.",
        en: "Most of the time the doors are open. Then the water can go from the sea to the inside and back outside. That is good for the fish.",
      },
      {
        nl: "Tom en Lisa lopen over de dam. De wind is sterk en het water is blauw. \"Dat is echt groot!\" zegt Tom.",
        en: "Tom and Lisa walk over the dam. The wind is strong and the water is blue. \"That is really big!\" says Tom.",
      },
    ],
    quiz: [
      { q: "What does “dicht” mean in “De deuren gaan dicht”?", options: ["closed", "open", "high"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Daarom gaan de deuren dicht.", "Daarom de deuren gaan dicht.", "Daarom dicht gaan de deuren."], answer: 0 },
      { q: "What does “storm” mean in “Bij storm komt het water hoog”?", options: ["a storm", "rain", "a wave"], answer: 0 },
    ],
  },
  {
    id: "gisteren-bij-de-molens",
    title: "Gisteren bij de molens",
    titleEn: "Yesterday at the mills",
    emoji: "🌬️",
    topic: "Water",
    level: "A1",
    difficulty: 7,
    insight: {
      title: "The windmills of Kinderdijk",
      text: "Kinderdijk, in the province of South Holland, has 19 windmills from around 1740. They helped to keep the polder dry by moving water away. Since 1997 they have been a UNESCO World Heritage Site.",
    },
    intro: {
      words: ["molen", "gisteren", "langs", "plek", "negentien"],
      pills: ["perf"],
    },
    paragraphs: [
      {
        nl: "{{Tom en Lisa zijn gisteren naar Kinderdijk gegaan.|perf}} Dat is een plek in Zuid-Holland met negentien molens.",
        en: "Tom and Lisa went to Kinderdijk yesterday. That is a place in South Holland with nineteen windmills.",
      },
      {
        nl: "{{Ze hebben veel molens gezien.|perf}} De molens zijn heel oud en heel mooi. Veel mensen komen hier kijken.",
        en: "They saw many windmills. The windmills are very old and very beautiful. Many people come here to look.",
      },
      {
        nl: "Ze hebben langs het water gefietst. Daarna hebben ze koffie gedronken en een stuk appeltaart gegeten.",
        en: "They cycled along the water. Afterwards they drank coffee and ate a piece of apple pie.",
      },
      {
        nl: "Tom heeft veel foto's gemaakt. Lisa heeft een kaart gekocht voor haar moeder. Het was een lange dag, maar ze zijn blij.",
        en: "Tom took many photos. Lisa bought a card for her mother. It was a long day, but they are happy.",
      },
    ],
    quiz: [
      { q: "What does “gisteren” mean in “Gisteren zijn Tom en Lisa naar Kinderdijk gegaan”?", options: ["yesterday", "tomorrow", "today"], answer: 0 },
      { q: "Which word fits? “Gisteren ___ Tom koffie gedronken.”", options: ["heeft", "is", "hebben"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ze hebben veel molens gezien.", "Ze hebben gezien veel molens.", "Ze gezien hebben veel molens."], answer: 0 },
    ],
  },
  {
    id: "de-stroopwafel",
    title: "De stroopwafel",
    titleEn: "The stroopwafel",
    emoji: "🧇",
    topic: "Food",
    level: "A1",
    difficulty: 7.5,
    insight: {
      title: "The stroopwafel comes from Gouda",
      text: "The stroopwafel, two thin waffles with syrup in between, comes from the city of Gouda. Folklore says bakers first made them from leftover scraps and syrup; sources disagree on the exact date, somewhere between the late 18th and early 19th century. Many people put one on a hot cup of tea or coffee to make the syrup soft.",
    },
    intro: {
      words: ["stroopwafel", "stroop", "kraam", "zacht", "cadeau"],
      pills: ["omdat"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn op de markt in Gouda. Dat is een stad in Zuid-Holland. Daar staat een kraam met stroopwafels.",
        en: "Tom and Lisa are at the market in Gouda. That is a city in South Holland. There is a stall with stroopwafels.",
      },
      {
        nl: "De verkoper bakt de wafels. Tom koopt een warme stroopwafel, {{omdat hij honger heeft.|omdat}} Lisa koopt een zak stroopwafels, {{omdat ze een cadeau voor haar moeder zoekt.|omdat}}",
        en: "The seller bakes the waffles. Tom buys a warm stroopwafel, because he is hungry. Lisa buys a bag of stroopwafels, because she is looking for a gift for her mother.",
      },
      {
        nl: "\"Een stroopwafel heeft twee dunne wafels met stroop,\" zegt de verkoper. \"Leg de wafel op een warme kop thee. Dan wordt de stroop zacht.\"",
        en: "\"A stroopwafel has two thin waffles with syrup,\" says the seller. \"Put the waffle on a warm cup of tea. Then the syrup becomes soft.\"",
      },
      {
        nl: "Tom zegt: \"Heerlijk!\" Lisa lacht, omdat Tom stroop op zijn neus heeft.",
        en: "Tom says: \"Delicious!\" Lisa laughs, because Tom has syrup on his nose.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Tom koopt een stroopwafel, omdat hij honger ___.”", options: ["heeft", "hebben", "heb"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa lacht, omdat Tom stroop op zijn neus heeft.", "Lisa lacht, omdat Tom heeft stroop op zijn neus.", "Lisa lacht, omdat heeft Tom stroop op zijn neus."], answer: 0 },
      { q: "What does “stroop” mean in “Dan wordt de stroop zacht”?", options: ["syrup", "sugar", "cheese"], answer: 0 },
    ],
  },
  {
    id: "hagelslag",
    title: "Hagelslag",
    titleEn: "Hagelslag",
    emoji: "🍫",
    topic: "Food",
    level: "A1",
    difficulty: 8,
    insight: {
      title: "Chocolate sprinkles on bread",
      text: "Hagelslag are chocolate sprinkles that Dutch people put on buttered bread, often at breakfast or lunch. Estimates say the Dutch eat around 14 million kilos of them a year. The chocolate version is usually credited to the 1930s.",
    },
    intro: {
      words: ["hagelslag", "boterham", "boter", "chocolade", "doos"],
      pills: ["dus", "perf"],
    },
    paragraphs: [
      {
        nl: "{{Vorige week heeft Lisa bij Tom gegeten.|perf}} Tom heeft brood, boter en hagelslag gekocht.",
        en: "Last week Lisa ate at Tom's place. Tom bought bread, butter and hagelslag.",
      },
      {
        nl: "\"Wat is dat?\" vraagt Lisa. \"Dat is hagelslag,\" zegt Tom. \"Het zijn kleine stukjes chocolade, en je doet ze op brood met boter.\"",
        en: "\"What is that?\" asks Lisa. \"That is hagelslag,\" says Tom. \"They are small pieces of chocolate, and you put them on bread with butter.\"",
      },
      {
        nl: "{{Lisa heeft honger, dus ze eet twee boterhammen met hagelslag.|dus}} Ze vindt het heel lekker.",
        en: "Lisa is hungry, so she eats two slices of bread with hagelslag. She thinks it is very tasty.",
      },
      {
        nl: "Tom heeft gisteren ook hagelslag gegeten, {{dus de doos is bijna leeg.|dus}} Volgende week gaan ze nieuwe hagelslag kopen.",
        en: "Tom also ate hagelslag yesterday, so the box is almost empty. Next week they are going to buy new hagelslag.",
      },
    ],
    quiz: [
      { q: "What does “dus” mean in “Lisa heeft honger, dus ze eet twee boterhammen”?", options: ["so", "because", "but"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom heeft gisteren hagelslag gegeten.", "Tom heeft gisteren gegeten hagelslag.", "Tom gisteren heeft hagelslag gegeten."], answer: 0 },
      { q: "What does “hagelslag” mean in “Dat is hagelslag”?", options: ["chocolate sprinkles", "a hailstorm", "a kind of cheese"], answer: 0 },
    ],
  },
  {
    id: "koningsdag",
    title: "Koningsdag",
    titleEn: "King's Day",
    emoji: "🧡",
    topic: "Calendar",
    level: "A1",
    difficulty: 8.5,
    insight: {
      title: "King's Day: orange and the free market",
      text: "Koningsdag is the king's birthday. It is on 27 April (on 26 April if the 27th is a Sunday). People wear orange, the colour of the royal house, and on the vrijmarkt (free market) people sell their old things in the street. The exact rules for the free market differ per municipality.",
    },
    intro: {
      words: ["koning", "vrijmarkt", "verkopen", "spullen", "oranje"],
      pills: ["noge", "omdat"],
    },
    paragraphs: [
      {
        nl: "Vandaag is het Koningsdag. Het is de verjaardag van de koning. Tom en Lisa dragen oranje kleren, {{omdat oranje de kleur van het koningshuis is.|omdat}}",
        en: "Today it is King's Day. It is the birthday of the king. Tom and Lisa wear orange clothes, because orange is the colour of the royal house.",
      },
      {
        nl: "Op straat is een vrijmarkt. Mensen verkopen oude spullen, zoals boeken, speelgoed en kleren. {{Lisa heeft al drie boeken verkocht.|noge}}",
        en: "In the street there is a free market. People sell old things, such as books, toys and clothes. Lisa has already sold three books.",
      },
      {
        nl: "Tom koopt een oude lamp. {{Hij heeft vijf euro betaald,|noge}} dus de lamp is nu van hem.",
        en: "Tom buys an old lamp. He has paid five euros, so the lamp is his now.",
      },
      {
        nl: "Aan het eind van de dag zijn ze moe, maar blij. \"Volgend jaar gaan we weer naar de vrijmarkt,\" zegt Lisa.",
        en: "At the end of the day they are tired, but happy. \"Next year we are going to the free market again,\" says Lisa.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Lisa heeft al drie boeken ___.”", options: ["verkocht", "geverkocht", "verkopen"], answer: 0 },
      { q: "What does “spullen” mean in “Mensen verkopen oude spullen”?", options: ["things", "clothes", "tickets"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom en Lisa dragen oranje kleren, omdat oranje de kleur van het koningshuis is.", "Tom en Lisa dragen oranje kleren, omdat oranje is de kleur van het koningshuis.", "Tom en Lisa dragen oranje kleren, omdat is oranje de kleur van het koningshuis."], answer: 0 },
    ],
  },
  {
    id: "de-verjaardag",
    title: "De verjaardag",
    titleEn: "The birthday",
    emoji: "🎂",
    topic: "Calendar",
    level: "A1",
    difficulty: 9,
    insight: {
      title: "The circle birthday",
      text: "At a Dutch birthday party the guests often sit in a circle (a kringverjaardag). You say “gefeliciteerd” not only to the birthday person but also to close family, such as the parents, partner or children. The mood is often described as gezellig: a cosy, friendly feeling of being together that is hard to translate.",
    },
    intro: {
      words: ["verjaardag", "kring", "taart", "gezellig", "gefeliciteerd"],
      pills: ["gezellig", "perf"],
    },
    paragraphs: [
      {
        nl: "Vandaag is het de verjaardag van de oma van Lisa. Tom en Lisa gaan naar haar huis. {{Tom heeft een bos bloemen gekocht.|perf}}",
        en: "Today it is the birthday of Lisa's grandmother. Tom and Lisa go to her house. Tom has bought a bunch of flowers.",
      },
      {
        nl: "In de kamer zitten veel mensen in een kring. Tom zegt \"gefeliciteerd\" tegen oma, maar ook tegen de andere mensen. Dat doet iedereen hier.",
        en: "In the room many people are sitting in a circle. Tom says \"congratulations\" to grandma, but also to the other people. Everybody does that here.",
      },
      {
        nl: "Er is koffie en er is taart. Iedereen praat en lacht. {{Het is erg gezellig.|gezellig}}",
        en: "There is coffee and there is cake. Everybody talks and laughs. It is very cosy and friendly.",
      },
      {
        nl: "Oma heeft zelf een taart gebakken. Straks gaan ze zingen en daarna gaan ze de taart eten. Tom kent het lied niet, dus hij luistert goed.",
        en: "Grandma has baked a cake herself. Soon they are going to sing and after that they are going to eat the cake. Tom does not know the song, so he listens carefully.",
      },
    ],
    quiz: [
      { q: "What does “gezellig” mean in “Het is erg gezellig”?", options: ["cosy and friendly", "expensive", "very quiet"], answer: 0 },
      { q: "Which word fits? “Oma heeft zelf een taart ___.”", options: ["gebakken", "gebakt", "bakken"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Straks gaan ze zingen.", "Straks ze gaan zingen.", "Straks gaan zingen ze."], answer: 0 },
    ],
  },
  {
    id: "met-de-trein",
    title: "Met de trein",
    titleEn: "By train",
    emoji: "🚆",
    topic: "Everyday life",
    level: "A1",
    difficulty: 9.5,
    insight: {
      title: "Check in, check out",
      text: "On Dutch trains you check in at a gate or a card reader before you travel and check out when you arrive. This works with a public transport card (OV-chipkaart) and, nowadays, also with a contactless bank card or phone (OVpay). Use the same card or device both times: if you forget to check out, you pay extra.",
    },
    intro: {
      words: ["poort", "pas", "reis", "checken", "vergeten"],
      pills: ["sep", "sepperf"],
    },
    paragraphs: [
      {
        nl: "Vandaag gaat Tom met de trein naar Rotterdam. Hij heeft geen papieren kaartje, maar een pas. Eerst loopt hij naar de poort.",
        en: "Today Tom is going to Rotterdam by train. He has no paper ticket, but a card. First he walks to the gate.",
      },
      {
        nl: "{{Tom checkt in bij de poort.|sep}} Dat moet je altijd doen: je checkt in voor de reis en je checkt uit na de reis.",
        en: "Tom checks in at the gate. You always have to do that: you check in before the journey and you check out after the journey.",
      },
      {
        nl: "{{Gisteren heeft Tom niet uitgecheckt,|sepperf}} dus hij heeft te veel betaald. Dat is niet goed. Vandaag gaat hij dat niet vergeten.",
        en: "Yesterday Tom did not check out, so he paid too much. That is not good. Today he is not going to forget it.",
      },
      {
        nl: "Daarna komt de trein in Rotterdam aan. Tom checkt uit en loopt naar buiten. Hij is blij, want nu heeft hij alles goed gedaan.",
        en: "Then the train arrives in Rotterdam. Tom checks out and walks outside. He is happy, because now he has done everything right.",
      },
    ],
    quiz: [
      { q: "What does “uitchecken” mean in “Tom checkt uit”?", options: ["to check out", "to check in", "to pay"], answer: 0 },
      { q: "Which word fits? “Gisteren heeft Tom niet ___.”", options: ["uitgecheckt", "gecheckt uit", "uitchecken"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Vandaag gaat hij dat niet vergeten.", "Vandaag hij gaat dat niet vergeten.", "Vandaag gaat hij niet dat vergeten."], answer: 0 },
    ],
  },
  {
    id: "doe-maar-gewoon",
    title: "Doe maar gewoon",
    titleEn: "Just act normal",
    emoji: "👔",
    topic: "Everyday life",
    level: "A1",
    difficulty: 10,
    insight: {
      title: "“Doe maar gewoon”: don't show off",
      text: "A famous Dutch saying is “Doe maar gewoon, dan doe je al gek genoeg”: just act normal, that is crazy enough. It reflects a value that many Dutch people share: be modest and do not try to stand out too much.",
    },
    intro: {
      words: ["baan", "collega", "pak", "gewoon", "gek"],
      pills: ["idiom", "perf"],
    },
    paragraphs: [
      {
        nl: "Tom heeft een nieuwe baan. Vandaag is zijn eerste dag. {{Hij heeft een pak en een stropdas gekocht.|perf}}",
        en: "Tom has a new job. Today is his first day. He has bought a suit and a tie.",
      },
      {
        nl: "Tom trekt zijn pak en zijn stropdas aan. Op kantoor ziet hij zijn collega's. Zij dragen een spijkerbroek en een trui.",
        en: "Tom puts on his suit and his tie. At the office he sees his colleagues. They wear jeans and a sweater.",
      },
      {
        nl: "Een collega zegt: \"Welkom! {{Doe maar gewoon, dan doe je al gek genoeg.|idiom}}\" Tom lacht, maar hij is een beetje rood.",
        en: "A colleague says: \"Welcome! Just act normal, that is crazy enough.\" Tom laughs, but he is a little red in the face.",
      },
      {
        nl: "Tom doet zijn stropdas af. Daarna drinken ze samen koffie. Morgen komt hij in een spijkerbroek.",
        en: "Tom takes off his tie. After that they drink coffee together. Tomorrow he will come in jeans.",
      },
    ],
    quiz: [
      { q: "What does “gewoon” mean in “Doe maar gewoon”?", options: ["normal", "special", "crazy"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom heeft een pak en een stropdas gekocht.", "Tom heeft gekocht een pak en een stropdas.", "Tom gekocht heeft een pak en een stropdas."], answer: 0 },
      { q: "What does “Doe maar gewoon, dan doe je al gek genoeg” tell Tom?", options: ["Act normal, do not show off", "Dress as fancy as you can", "Work harder"], answer: 0 },
    ],
  },
  {
    id: "tulpen-in-de-keukenhof",
    title: "Tulpen in de Keukenhof",
    titleEn: "Tulips in the Keukenhof",
    emoji: "🌷",
    topic: "Nature",
    level: "A2",
    difficulty: 1,
    insight: {
      title: "The Keukenhof: a spring garden",
      text: "The Keukenhof, near Lisse, is a garden that is open for only about eight weeks each spring (in 2026 from 19 March to 10 May). Millions of flower bulbs are planted for it, so April is a good time to see tulips.",
    },
    intro: {
      words: ["tulp", "miljoen", "geel", "tulpenbol", "lopen"],
      pills: ["partirr", "perf"],
    },
    paragraphs: [
      {
        nl: "Vorige week zijn Tom en Lisa naar de Keukenhof gegaan. Dat is een tuin met miljoenen tulpen.",
        en: "Last week Tom and Lisa went to the Keukenhof. That is a garden with millions of tulips.",
      },
      {
        nl: "{{Ze hebben rode, gele en roze tulpen gezien.|partirr}} Ze hebben twee uur gelopen.",
        en: "They saw red, yellow and pink tulips. They walked for two hours.",
      },
      {
        nl: "{{Lisa heeft veel foto's gemaakt.|perf}} Tom heeft een zak tulpenbollen gekocht.",
        en: "Lisa took many photos. Tom bought a bag of tulip bulbs.",
      },
      {
        nl: "Daarna hebben ze koffie gedronken. Om vijf uur zijn ze naar huis gegaan.",
        en: "After that they drank coffee. At five o'clock they went home.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Ze hebben twee uur ___.”", options: ["gelopen", "gelopt", "gelopend"], answer: 0 },
      { q: "What does “tulpenbollen” mean in “een zak tulpenbollen”?", options: ["tulip bulbs", "tulip petals", "tulip trees"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Om vijf uur zijn ze naar huis gegaan.", "Om vijf uur hebben ze naar huis gegaan.", "Om vijf uur zijn ze gegaan naar huis."], answer: 0 },
    ],
  },
  {
    id: "wadlopen",
    title: "Wadlopen",
    titleEn: "Mudflat walking",
    emoji: "🥾",
    topic: "Nature",
    level: "A2",
    difficulty: 1.5,
    insight: {
      title: "The Wadden Sea: walking on the seabed",
      text: "The Wadden Sea in the north is a UNESCO World Heritage Site (the Dutch and German parts since 2009). At low tide the sea floor falls dry and people go mudflat walking (wadlopen). Go with a guide: the tide comes back quickly.",
    },
    intro: {
      words: ["eb", "bodem", "gids", "gevaarlijk", "zeehond"],
      pills: ["hebzijn", "partirr"],
    },
    paragraphs: [
      {
        nl: "{{Gisteren zijn Tom en Lisa naar de Waddenzee gegaan.|hebzijn}} Bij eb is het water weg. Dan kun je op de bodem lopen.",
        en: "Yesterday Tom and Lisa went to the Wadden Sea. At low tide the water is gone. Then you can walk on the sea floor.",
      },
      {
        nl: "Ze hebben een gids gehad, want het is gevaarlijk zonder gids. Het water komt snel terug.",
        en: "They had a guide, because it is dangerous without a guide. The water comes back quickly.",
      },
      {
        nl: "{{Ze hebben oude schoenen gedragen,|partirr}} want de bodem is nat. Ze hebben ver gelopen.",
        en: "They wore old shoes, because the sea floor is wet. They walked far.",
      },
      {
        nl: "Tom heeft een zeehond gezien. Lisa heeft een foto gemaakt. Ze zijn moe, maar blij.",
        en: "Tom saw a seal. Lisa took a photo. They are tired, but happy.",
      },
    ],
    quiz: [
      { q: "What does “eb” mean in “Bij eb is het water weg”?", options: ["low tide", "high tide", "a storm"], answer: 0 },
      { q: "Which word fits? “Tom heeft een zeehond ___.”", options: ["gezien", "gezeen", "gezet"], answer: 0 },
      { q: "Which word fits? “Gisteren ___ ze naar de Waddenzee gegaan.”", options: ["zijn", "hebben", "heeft"], answer: 0 },
    ],
  },
  {
    id: "de-elfstedentocht",
    title: "De Elfstedentocht",
    titleEn: "The Eleven Cities Tour",
    emoji: "⛸️",
    topic: "Nature",
    level: "A2",
    difficulty: 2,
    insight: {
      title: "The Elfstedentocht: skating through Friesland",
      text: "The Elfstedentocht is a skating tour of about 200 km along eleven cities in Friesland. It is held only when the natural ice is thick enough, so it has taken place just 15 times since 1909. The most recent one was in 1997.",
    },
    intro: {
      words: ["schaatsen", "ijs", "tocht", "dik", "winter"],
      pills: ["vroeger", "hebzijn"],
    },
    paragraphs: [
      {
        nl: "Lisa vertelt Tom over de Elfstedentocht. Mensen schaatsen dan tweehonderd kilometer door Friesland.",
        en: "Lisa tells Tom about the Eleven Cities Tour. People then skate two hundred kilometres through Friesland.",
      },
      {
        nl: "{{Vroeger heeft de opa van Lisa veel geschaatst.|vroeger}} Hij heeft de tocht gedaan.",
        en: "In the past Lisa's grandfather skated a lot. He did the tour.",
      },
      {
        nl: "Het ijs moet dik zijn. {{Daarom is er niet elke winter een Elfstedentocht geweest.|hebzijn}}",
        en: "The ice must be thick. That is why there has not been an Eleven Cities Tour every winter.",
      },
      {
        nl: "Tom en Lisa hopen op een koude winter, want ze willen graag een tocht zien.",
        en: "Tom and Lisa hope for a cold winter, because they would love to see a tour.",
      },
    ],
    quiz: [
      { q: "What does “vroeger” mean in “Vroeger heeft hij veel geschaatst”?", options: ["in the past", "early", "soon"], answer: 0 },
      { q: "Which word fits? “De opa van Lisa heeft veel ___.”", options: ["geschaatst", "geschaat", "schaatsen"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Daarom is er niet elke winter een tocht geweest.", "Daarom heeft er niet elke winter een tocht geweest.", "Daarom is er niet elke winter geweest een tocht."], answer: 0 },
    ],
  },
  {
    id: "nederlands-oefenen",
    title: "Nederlands oefenen",
    titleEn: "Practising Dutch",
    emoji: "💬",
    topic: "Language",
    level: "A2",
    difficulty: 2.5,
    insight: {
      title: "Why the Dutch often answer in English",
      text: "The Netherlands came first of 123 countries in the EF English Proficiency Index 2025, a test taken by adults who chose to take it. English is taught from primary school, so many Dutch people switch to English when they hear an accent. For learners it is worth saying politely that you want to practise Dutch.",
    },
    intro: {
      words: ["oefenen", "antwoorden", "engels", "ober", "plan"],
      pills: ["talen", "perf"],
    },
    paragraphs: [
      {
        nl: "Tom wil Nederlands oefenen. Gisteren is hij naar een café gegaan.",
        en: "Tom wants to practise Dutch. Yesterday he went to a café.",
      },
      {
        nl: "{{Hij heeft in het Nederlands gevraagd,|perf}} maar de ober heeft in het Engels geantwoord.",
        en: "He asked in Dutch, but the waiter answered in English.",
      },
      {
        nl: "{{Veel Nederlanders spreken Engels en leren het op school.|talen}} Tom is niet boos, maar hij wil liever Nederlands praten.",
        en: "Many Dutch people speak English and learn it at school. Tom is not angry, but he would rather speak Dutch.",
      },
      {
        nl: "Nu heeft Tom een plan: hij blijft in het Nederlands praten.",
        en: "Now Tom has a plan: he keeps speaking Dutch.",
      },
    ],
    quiz: [
      { q: "What does “oefenen” mean in “Tom wil Nederlands oefenen”?", options: ["to practise", "to forget", "to translate"], answer: 0 },
      { q: "Which word fits? “De ober heeft in het Engels ___.”", options: ["geantwoord", "geantwoordt", "antwoorden"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom heeft in het Nederlands gevraagd.", "Tom heeft in het Nederlands vragen.", "Tom heeft in Nederlands het gevraagd."], answer: 0 },
    ],
  },
  {
    id: "het-meisje-met-de-parel",
    title: "Het meisje met de parel",
    titleEn: "The girl with the pearl",
    emoji: "🖼️",
    topic: "Museums",
    level: "A2",
    difficulty: 3,
    insight: {
      title: "Girl with a Pearl Earring in The Hague",
      text: "The famous painting “Girl with a Pearl Earring” was made by Johannes Vermeer around 1665. It hangs in the Mauritshuis in The Hague and is quite small: about 45 by 40 centimetres.",
    },
    intro: {
      words: ["druk", "toerist", "schilderij", "parel", "oor"],
      pills: ["waswas"],
    },
    paragraphs: [
      {
        nl: "Vorige maand was Lisa in Den Haag. Ze is naar het Mauritshuis gegaan. Daar hangt een beroemd schilderij.",
        en: "Last month Lisa was in The Hague. She went to the Mauritshuis. A famous painting hangs there.",
      },
      {
        nl: "{{Het museum was niet groot, maar het was druk.|waswas}} Er waren veel toeristen. Lisa had een kaartje voor twaalf uur.",
        en: "The museum was not big, but it was busy. There were many tourists. Lisa had a ticket for twelve o'clock.",
      },
      {
        nl: "Het schilderij was klein, maar mooi. {{Het meisje had een parel in haar oor.|waswas}}",
        en: "The painting was small, but beautiful. The girl had a pearl in her ear.",
      },
      {
        nl: "Lisa heeft lang gekeken. Daarna heeft ze een foto gemaakt.",
        en: "Lisa looked for a long time. Afterwards she took a photo.",
      },
    ],
    quiz: [
      { q: "Which word fits (past tense)? “Het museum ___ druk.”", options: ["was", "waren", "hadden"], answer: 0 },
      { q: "What does “druk” mean in “Het museum was druk”?", options: ["busy", "quiet", "big"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa had een kaartje voor twaalf uur.", "Lisa was een kaartje voor twaalf uur.", "Lisa hadden een kaartje voor twaalf uur."], answer: 0 },
    ],
  },
  {
    id: "de-kaasmarkt",
    title: "De kaasmarkt",
    titleEn: "The cheese market",
    emoji: "🧀",
    topic: "Food",
    level: "A2",
    difficulty: 3.5,
    insight: {
      title: "The Alkmaar cheese market",
      text: "The cheese market in Alkmaar takes place on Friday mornings, from about 10 to 1 o'clock, from spring until the end of September. The cheese carriers, in white clothes, carry the cheeses; their guild dates back to 1593.",
    },
    intro: {
      words: ["kaasmarkt", "plein", "proeven", "jong", "dragen"],
      pills: ["sup"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn op vrijdag in Alkmaar. Het is tien uur. Op het plein begint de kaasmarkt.",
        en: "Tom and Lisa are in Alkmaar on Friday. It is ten o'clock. On the square the cheese market begins.",
      },
      {
        nl: "Mannen in witte kleren dragen grote kazen. Er zijn jonge kazen en oude kazen.",
        en: "Men in white clothes carry big cheeses. There are young cheeses and old cheeses.",
      },
      {
        nl: "Lisa proeft de jonge kaas. Tom proeft de oude kaas. {{Tom vindt de oude kaas het lekkerst,|sup}} maar Lisa vindt de jonge kaas het lekkerst.",
        en: "Lisa tastes the young cheese. Tom tastes the old cheese. Tom thinks the old cheese is the tastiest, but Lisa thinks the young cheese is the tastiest.",
      },
      {
        nl: "Tom koopt een groot stuk. {{Dat is de duurste kaas van de markt!|sup}} Lisa lacht.",
        en: "Tom buys a big piece. That is the most expensive cheese of the market! Lisa laughs.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Lisa vindt de jonge kaas het ___.”", options: ["lekkerst", "lekker", "lekkere"], answer: 0 },
      { q: "What does “proeven” mean in “Lisa proeft de jonge kaas”?", options: ["to taste", "to buy", "to carry"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Dat is de duurste kaas van de markt.", "Dat is duurste de kaas van de markt.", "Dat is het duurste kaas van de markt."], answer: 0 },
    ],
  },
  {
    id: "de-nieuwjaarsduik",
    title: "De Nieuwjaarsduik",
    titleEn: "The New Year's dive",
    emoji: "🌊",
    topic: "Calendar",
    level: "A2",
    difficulty: 4,
    insight: {
      title: "A dive into the North Sea on 1 January",
      text: "On New Year's Day thousands of people run into the cold North Sea at Scheveningen, wearing orange hats; organisers count roughly 7,000 to 10,000 swimmers. The water is usually about 5 °C. The tradition began in the 1960s (sources say 1960 or 1965), and strong wind can cancel it.",
    },
    intro: {
      words: ["traditie", "graad", "muts", "januari", "duizend"],
      pills: ["zullen"],
    },
    paragraphs: [
      {
        nl: "Het is december. Tom en Lisa praten over het nieuwe jaar. Lisa heeft een plan. \"{{Op één januari zullen we in de zee springen!|zullen}}\"",
        en: "It is December. Tom and Lisa talk about the new year. Lisa has a plan. \"On the first of January we will jump into the sea!\"",
      },
      {
        nl: "Tom lacht. \"In januari? Het water is dan heel koud!\" \"Ja, ongeveer vijf graden,\" zegt Lisa. \"Maar het is een traditie in Scheveningen.\"",
        en: "Tom laughs. \"In January? The water is very cold then!\" \"Yes, about five degrees,\" says Lisa. \"But it is a tradition in Scheveningen.\"",
      },
      {
        nl: "Duizenden mensen doen mee. Ze dragen allemaal een oranje muts.",
        en: "Thousands of people take part. They all wear an orange hat.",
      },
      {
        nl: "\"Goed,\" zegt Tom. \"{{Ik zal meedoen,|zullen}} maar daarna wil ik warme chocolademelk.\" Lisa is blij. \"Zal ik twee mutsen kopen?\"",
        en: "\"OK,\" says Tom. \"I will take part, but afterwards I want hot chocolate.\" Lisa is happy. \"Shall I buy two hats?\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Op één januari ___ we in de zee springen.”", options: ["zullen", "zal", "zult"], answer: 0 },
      { q: "What does “Zal ik twee mutsen kopen?” mean?", options: ["Shall I buy two hats?", "Did I buy two hats?", "Must I buy two hats?"], answer: 0 },
      { q: "What does “muts” mean in “Ze dragen allemaal een oranje muts”?", options: ["a woolly hat", "a scarf", "a coat"], answer: 0 },
    ],
  },
  {
    id: "drie-zoenen",
    title: "Drie zoenen",
    titleEn: "Three kisses",
    emoji: "😘",
    topic: "Everyday life",
    level: "A2",
    difficulty: 4.5,
    insight: {
      title: "Three kisses or a handshake?",
      text: "Many Dutch people greet close friends and family with three kisses on the cheek, often right, left, right. People you meet for the first time usually get a handshake. The habit is changing: many younger people do it less than before.",
    },
    intro: {
      words: ["zoen", "ouders", "nerveus", "rechts", "afscheid"],
      pills: ["erprep"],
    },
    paragraphs: [
      {
        nl: "Tom gaat voor het eerst naar de ouders van Lisa. Hij is een beetje nerveus.",
        en: "Tom goes to Lisa's parents for the first time. He is a bit nervous.",
      },
      {
        nl: "De moeder van Lisa geeft Tom een hand. Maar Lisa geeft haar moeder drie zoenen: rechts, links, rechts. {{Tom kijkt er goed naar.|erprep}}",
        en: "Lisa's mother shakes Tom's hand. But Lisa gives her mother three kisses: right, left, right. Tom watches it closely.",
      },
      {
        nl: "\"Moet ik ook drie zoenen geven?\" vraagt Tom later. \"Nee,\" zegt Lisa. \"Dat doe je met familie en goede vrienden.\"",
        en: "\"Do I have to give three kisses too?\" Tom asks later. \"No,\" says Lisa. \"You do that with family and good friends.\"",
      },
      {
        nl: "Ze eten taart en drinken koffie. Het is gezellig. Bij het afscheid geeft de moeder van Lisa hem toch drie zoenen! {{Tom is er heel blij mee.|erprep}}",
        en: "They eat cake and drink coffee. It is cosy. When they say goodbye, Lisa's mother gives him three kisses after all! Tom is very happy with it.",
      },
    ],
    quiz: [
      { q: "What does “Tom is er heel blij mee” mean?", options: ["Tom is very happy with it", "Tom is very happy with her", "Tom is very happy there"], answer: 0 },
      { q: "What does “een hand geven” mean in “De moeder van Lisa geeft Tom een hand”?", options: ["to shake hands", "to help", "to wave"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom kijkt er goed naar.", "Tom kijkt naar er goed.", "Tom er kijkt goed naar."], answer: 0 },
    ],
  },
  {
    id: "bij-de-huisarts",
    title: "Bij de huisarts",
    titleEn: "At the family doctor",
    emoji: "🩺",
    topic: "Health",
    level: "A2",
    difficulty: 5,
    insight: {
      title: "First the huisarts",
      text: "In the Netherlands you usually go to your family doctor (huisarts) first. To see a specialist or go to hospital you generally need a referral (verwijzing) from the huisarts, except in an emergency; without one, your health insurer may not pay.",
    },
    intro: {
      words: ["huisarts", "afspraak", "hoofdpijn", "verwijzing", "ziekenhuis"],
      pills: ["zou"],
    },
    paragraphs: [
      {
        nl: "Lisa heeft al een week hoofdpijn. Ze belt de huisarts. \"{{Ik zou graag een afspraak willen maken,|zou}}\" zegt ze.",
        en: "Lisa has had a headache for a week. She calls the family doctor. \"I would like to make an appointment,\" she says.",
      },
      {
        nl: "De assistente vraagt naar haar klachten. Lisa vertelt over de hoofdpijn. Ze kan morgen om tien uur komen.",
        en: "The assistant asks about her complaints. Lisa tells her about the headache. She can come tomorrow at ten o'clock.",
      },
      {
        nl: "De dokter luistert goed. \"{{U zou meer water moeten drinken,|zou}}\" zegt de dokter. \"En u moet minder naar uw telefoon kijken.\"",
        en: "The doctor listens carefully. \"You should drink more water,\" says the doctor. \"And you must look at your phone less.\"",
      },
      {
        nl: "\"Moet ik naar het ziekenhuis?\" vraagt Lisa. \"Nee,\" zegt de dokter. \"Voor het ziekenhuis heeft u eerst een verwijzing van mij nodig.\"",
        en: "\"Do I have to go to the hospital?\" asks Lisa. \"No,\" says the doctor. \"For the hospital you first need a referral from me.\"",
      },
    ],
    quiz: [
      { q: "Which is the polite way to ask?", options: ["Ik zou graag een afspraak willen maken.", "Ik wil nu een afspraak!", "Ik zou een afspraak gemaakt."], answer: 0 },
      { q: "What does “U zou meer water moeten drinken” mean?", options: ["You should drink more water", "You drank more water", "You can drink more water"], answer: 0 },
      { q: "What does “verwijzing” mean in “Voor het ziekenhuis heeft u eerst een verwijzing nodig”?", options: ["a referral", "a prescription", "an appointment"], answer: 0 },
    ],
  },
  {
    id: "stamppot",
    title: "Stamppot",
    titleEn: "Stamppot",
    emoji: "🥔",
    topic: "Food",
    level: "A2",
    difficulty: 5.5,
    insight: {
      title: "Stamppot: a Dutch winter dish",
      text: "Stamppot is potatoes mashed together with vegetables, such as kale (boerenkool), sauerkraut (zuurkool) or carrots and onions (hutspot). It is mostly eaten in winter, often with a smoked sausage (rookworst). Many people make a little well (kuiltje) in it for the gravy.",
    },
    intro: {
      words: ["aardappel", "boerenkool", "rookworst", "kuiltje", "jus"],
      pills: ["modpast"],
    },
    paragraphs: [
      {
        nl: "{{Vroeger moest Tom in de winter vaak stamppot eten.|modpast}} {{Hij wilde liever patat.|modpast}}",
        en: "In the past Tom often had to eat stamppot in winter. He would rather have had chips.",
      },
      {
        nl: "Gisteren mocht Tom bij Lisa eten. Lisa heeft boerenkool met aardappels gekookt, en er was ook een rookworst.",
        en: "Yesterday Tom was allowed to eat at Lisa's place. Lisa cooked kale with potatoes, and there was also a smoked sausage.",
      },
      {
        nl: "Tom moest lachen. \"Stamppot! Dat moest ik vroeger altijd eten.\" Maar hij heeft het geproefd, en het was heerlijk.",
        en: "Tom had to laugh. \"Stamppot! I always had to eat that in the past.\" But he tasted it, and it was delicious.",
      },
      {
        nl: "Lisa heeft een kuiltje voor de jus in de stamppot gemaakt. Tom wilde nog een bord.",
        en: "Lisa made a little well for the gravy in the stamppot. Tom wanted another plate.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Vroeger ___ Tom vaak stamppot eten.”", options: ["moest", "moet", "moesten"], answer: 0 },
      { q: "What does “kuiltje” mean in “een kuiltje voor de jus”?", options: ["a little well (hole)", "a spoon", "a slice"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom wilde nog een bord.", "Tom wilt nog een bord.", "Tom wilden nog een bord."], answer: 0 },
    ],
  },
  {
    id: "fietsen-in-de-regen",
    title: "Fietsen in de regen",
    titleEn: "Cycling in the rain",
    emoji: "🌧️",
    topic: "Cycling",
    level: "A2",
    difficulty: 6,
    insight: {
      title: "More bikes than people",
      text: "The Netherlands has about 23 million bicycles for roughly 17 to 18 million people, according to the Netherlands Institute for Transport Policy Analysis (KiM). Many people simply cycle in the rain, with a rain suit or a raincoat.",
    },
    intro: {
      words: ["regenpak", "haasten", "omkleden", "vervelen", "niemand"],
      pills: ["refl"],
    },
    paragraphs: [
      {
        nl: "Het regent hard. Lisa moet om negen uur op haar werk zijn. {{Ze haast zich.|refl}}",
        en: "It is raining hard. Lisa has to be at work at nine o'clock. She hurries.",
      },
      {
        nl: "Ze trekt haar regenpak aan en stapt op de fiets. Op straat ziet ze veel mensen op de fiets. Niemand blijft thuis voor een beetje water.",
        en: "She puts on her rain suit and gets on her bike. In the street she sees many people on bikes. Nobody stays at home for a bit of water.",
      },
      {
        nl: "{{Op haar werk kleedt ze zich om.|refl}} Haar haar is nat, maar ze lacht.",
        en: "At work she changes her clothes. Her hair is wet, but she laughs.",
      },
      {
        nl: "Tom vraagt: \"Waarom neem je niet de bus?\" \"Met de fiets ben ik sneller,\" zegt Lisa. \"{{En ik verveel me nooit op de fiets.|refl}}\"",
        en: "Tom asks: \"Why don't you take the bus?\" \"By bike I am faster,\" says Lisa. \"And I am never bored on the bike.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Ik verveel ___ nooit op de fiets.”", options: ["me", "zich", "ons"], answer: 0 },
      { q: "What does “Ze haast zich” mean?", options: ["She hurries", "She rests", "She waits"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Op haar werk kleedt ze zich om.", "Op haar werk ze kleedt zich om.", "Op haar werk kleedt zich ze om."], answer: 0 },
    ],
  },
  {
    id: "de-witte-fietsen",
    title: "De witte fietsen",
    titleEn: "The white bicycles",
    emoji: "🦌",
    topic: "Nature",
    level: "A2",
    difficulty: 6.5,
    insight: {
      title: "Free white bikes in De Hoge Veluwe",
      text: "In De Hoge Veluwe National Park you pay for the park ticket, and then you can use the white bicycles for free. You cannot book or lock them. The Kröller-Müller Museum inside the park needs its own ticket.",
    },
    intro: {
      words: ["ingang", "hoeven", "proberen", "hert", "grappig"],
      pills: ["te"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in het Nationaal Park De Hoge Veluwe. Bij de ingang staan veel witte fietsen.",
        en: "Tom and Lisa are in De Hoge Veluwe National Park. At the entrance there are many white bikes.",
      },
      {
        nl: "{{Je hoeft niet te betalen voor de fietsen,|te}} maar je hebt wel een kaartje voor het park nodig.",
        en: "You do not have to pay for the bikes, but you do need a ticket for the park.",
      },
      {
        nl: "{{Het is heerlijk om door het bos te fietsen.|te}} Tom probeert een hert te zien, maar hij ziet alleen bomen.",
        en: "It is lovely to cycle through the forest. Tom tries to see a deer, but he only sees trees.",
      },
      {
        nl: "Je mag een witte fiets niet op slot zetten. Dat vindt Tom grappig. Voor het museum in het park moeten ze een extra kaartje kopen.",
        en: "You may not lock a white bike. Tom thinks that is funny. For the museum in the park they have to buy an extra ticket.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Het is heerlijk om door het bos te fietsen.", "Het is heerlijk om door het bos fietsen.", "Het is heerlijk te om door het bos fietsen."], answer: 0 },
      { q: "Which word fits? “Je hoeft niet ___ betalen.”", options: ["te", "om", "voor"], answer: 0 },
      { q: "What does “hert” mean in “Tom probeert een hert te zien”?", options: ["a deer", "a bird", "a horse"], answer: 0 },
    ],
  },
  {
    id: "de-rekening",
    title: "De rekening",
    titleEn: "The bill",
    emoji: "🧾",
    topic: "Everyday life",
    level: "A2",
    difficulty: 7,
    insight: {
      title: "Going Dutch",
      text: "When friends eat out in the Netherlands, each person often pays their own share. One person pays the whole bill and then sends the others a payment request on their phone; payment-request apps are a standard part of Dutch life.",
    },
    intro: {
      words: ["rekening", "deel", "betaalverzoek", "handig", "restaurant"],
      pills: ["als"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa eten met vrienden in een restaurant. Het eten is lekker en het is gezellig.",
        en: "Tom and Lisa eat with friends in a restaurant. The food is tasty and it is cosy.",
      },
      {
        nl: "Aan het eind komt de ober met de rekening. Tom wil voor iedereen betalen, maar Lisa zegt: \"{{Als we samen eten, betaalt iedereen zijn eigen deel.|als}}\"",
        en: "At the end the waiter comes with the bill. Tom wants to pay for everyone, but Lisa says: \"When we eat together, everyone pays their own share.\"",
      },
      {
        nl: "Lisa betaalt de hele rekening met haar telefoon. Daarna stuurt ze iedereen een betaalverzoek. {{Als je het verzoek krijgt, dan betaal je je deel met één klik.|als}}",
        en: "Lisa pays the whole bill with her phone. Then she sends everyone a payment request. If you get the request, then you pay your share with one click.",
      },
      {
        nl: "Tom vindt het een beetje vreemd, maar ook handig. \"Dan hoef je nooit te rekenen,\" zegt hij.",
        en: "Tom finds it a bit strange, but also handy. \"Then you never have to do the sums,\" he says.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Als het regent, blijf ik thuis.", "Als het regent, ik blijf thuis.", "Als regent het, blijf ik thuis."], answer: 0 },
      { q: "What does “betaalverzoek” mean in “Ze stuurt iedereen een betaalverzoek”?", options: ["a payment request", "a receipt", "a tip"], answer: 0 },
      { q: "Which word fits? “Als we samen eten, ___ iedereen zijn eigen deel.”", options: ["betaalt", "betalen", "betaal"], answer: 0 },
    ],
  },
  {
    id: "een-weekend-in-gent",
    title: "Een weekend in Gent",
    titleEn: "A weekend in Ghent",
    emoji: "🇧🇪",
    topic: "Language",
    level: "A2",
    difficulty: 7.5,
    insight: {
      title: "One language, two countries",
      text: "Dutch is also the standard language of Flanders in Belgium. The Netherlands and Belgium look after it together in the Dutch Language Union (Taalunie, since 1980; Suriname joined as an associate member in 2004). The grammar, core vocabulary and spelling are shared; differences lie in pronunciation, some everyday words and the informal “you”: many Flemish speakers say gij or ge instead of jij or je.",
    },
    intro: {
      words: ["dat", "begrijpen", "woord", "vriendin", "hetzelfde"],
      pills: ["dat"],
    },
    paragraphs: [
      {
        nl: "Tom is een weekend in Gent, in België. Daar spreken de mensen ook Nederlands.",
        en: "Tom is in Ghent, in Belgium, for a weekend. There the people also speak Dutch.",
      },
      {
        nl: "{{Tom dacht dat hij alles zou begrijpen,|dat}} maar sommige woorden zijn nieuw.",
        en: "Tom thought that he would understand everything, but some words are new.",
      },
      {
        nl: "Een vriendin uit Gent zegt: \"Ge zijt welkom!\" Tom vraagt wat dat betekent. {{Ze legt uit dat ge in Vlaanderen vaak jij betekent.|dat}}",
        en: "A friend from Ghent says: \"You are welcome!\" Tom asks what that means. She explains that in Flanders ge often means jij (you).",
      },
      {
        nl: "Tom is blij dat het grootste deel van de taal hetzelfde is. Hij belt Lisa en zegt: \"Ge zijt de beste!\" Lisa lacht.",
        en: "Tom is glad that the biggest part of the language is the same. He calls Lisa and says: \"You are the best!\" Lisa laughs.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Ze legt uit dat ge vaak jij betekent.", "Ze legt uit dat ge betekent vaak jij.", "Ze legt uit dat betekent ge vaak jij."], answer: 0 },
      { q: "What does “Ge zijt welkom” mean?", options: ["You are welcome", "You were welcome", "We are welcome"], answer: 0 },
      { q: "Which word fits? “Tom is blij ___ het grootste deel hetzelfde is.”", options: ["dat", "want", "als"], answer: 0 },
    ],
  },
  {
    id: "het-groene-schip",
    title: "Het groene schip",
    titleEn: "The green ship",
    emoji: "🔬",
    topic: "Museums",
    level: "A2",
    difficulty: 8,
    insight: {
      title: "NEMO: a science museum shaped like a ship",
      text: "NEMO in Amsterdam is the largest science centre in the Netherlands, with hands-on exhibitions on five floors. Its green, ship-like building by the architect Renzo Piano opened in 1997, and from the roof square you have a wide view over the city.",
    },
    intro: {
      words: ["gebouw", "schip", "dak", "uitzicht", "prachtig"],
      pills: ["toen"],
    },
    paragraphs: [
      {
        nl: "{{Toen Tom tien jaar was, wilde hij alles over techniek weten.|toen}} Hij mocht met zijn vader naar NEMO.",
        en: "When Tom was ten years old, he wanted to know everything about technology. He was allowed to go to NEMO with his father.",
      },
      {
        nl: "NEMO is een groot museum in Amsterdam. Het groene gebouw lijkt op een schip.",
        en: "NEMO is a big museum in Amsterdam. The green building looks like a ship.",
      },
      {
        nl: "Vorige week is Tom er weer heen gegaan, met Lisa. {{Toen ze binnen waren, wilde Lisa alles proberen.|toen}}",
        en: "Last week Tom went there again, with Lisa. When they were inside, Lisa wanted to try everything.",
      },
      {
        nl: "Daarna zijn ze naar het dak gegaan. Toen ze boven waren, was het uitzicht prachtig. Lisa wilde snel weer terugkomen.",
        en: "After that they went to the roof. When they were up there, the view was wonderful. Lisa wanted to come back again soon.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Toen ze binnen waren, wilde Lisa alles proberen.", "Toen ze waren binnen, wilde Lisa alles proberen.", "Toen ze binnen waren, Lisa wilde alles proberen."], answer: 0 },
      { q: "What does “Het gebouw lijkt op een schip” mean?", options: ["The building looks like a ship", "The building is on a ship", "The building is next to a ship"], answer: 0 },
      { q: "Which word fits? “___ Tom tien jaar was, wilde hij alles weten.”", options: ["Toen", "Dan", "Want"], answer: 0 },
    ],
  },
  {
    id: "patat-of-friet",
    title: "Patat of friet?",
    titleEn: "Patat or friet?",
    emoji: "🍟",
    topic: "Food",
    level: "A2",
    difficulty: 8.5,
    insight: {
      title: "Patat in the north, friet in the south",
      text: "Dutch has two words for French fries: most people in the north say patat, in the south (and in Flanders) friet. In Flanders “patat” simply means a potato. A “patatje oorlog” is fries with mayonnaise, peanut sauce and raw chopped onions; where the name comes from is not clear.",
    },
    intro: {
      words: ["snackbar", "toonbank", "bestellen", "pindasaus", "gebruiken"],
      pills: ["die"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa staan bij een snackbar. Tom bestelt patat. {{De man die achter de toonbank staat, lacht.|die}}",
        en: "Tom and Lisa are standing at a snack bar. Tom orders chips. The man who is standing behind the counter laughs.",
      },
      {
        nl: "\"In het zuiden zeggen veel mensen friet,\" zegt de man. \"{{Dat is het woord dat ik ook gebruik.|die}}\"",
        en: "\"In the south many people say friet,\" says the man. \"That is the word that I use too.\"",
      },
      {
        nl: "Lisa bestelt een patatje oorlog. Dat is patat met mayonaise, pindasaus en uitjes.",
        en: "Lisa orders a patatje oorlog. That is chips with mayonnaise, peanut sauce and chopped onions.",
      },
      {
        nl: "Tom proeft het. \"Dit is de lekkerste patat die ik ooit heb gegeten!\" zegt hij. Lisa lacht, want hij heeft saus op zijn neus.",
        en: "Tom tastes it. \"These are the tastiest chips I have ever eaten!\" he says. Lisa laughs, because he has sauce on his nose.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Dat is het woord ___ ik ook gebruik.”", options: ["dat", "die", "wat"], answer: 0 },
      { q: "Which word fits? “De man ___ achter de toonbank staat, lacht.”", options: ["die", "dat", "wie"], answer: 0 },
      { q: "What does “uitjes” mean in “patat met mayonaise, pindasaus en uitjes”?", options: ["chopped onions", "pickles", "cheese"], answer: 0 },
    ],
  },
  {
    id: "de-hoogste-berg",
    title: "De hoogste berg",
    titleEn: "The highest mountain",
    emoji: "⛰️",
    topic: "Provinces",
    level: "A2",
    difficulty: 9,
    insight: {
      title: "Limburg: hills and a three-country point",
      text: "The Vaalserberg in Limburg, at about 322 metres, is the highest point of the European Netherlands. Its top is the Drielandenpunt, where the Netherlands, Belgium and Germany meet. The capital of Limburg is Maastricht.",
    },
    intro: {
      words: ["heuvel", "berg", "bijzonder", "plek", "land"],
      pills: ["indirect"],
    },
    paragraphs: [
      {
        nl: "Vorige zomer zijn Tom en Lisa naar Limburg gegaan. Dat is een provincie in het zuiden. Er zijn daar heuvels, en dat is in Nederland bijzonder.",
        en: "Last summer Tom and Lisa went to Limburg. That is a province in the south. There are hills there, and that is special in the Netherlands.",
      },
      {
        nl: "Tom vroeg hoe hoog de hoogste berg van Nederland is. {{Lisa wist niet hoe hoog hij is.|indirect}}",
        en: "Tom asked how high the highest mountain of the Netherlands is. Lisa did not know how high it is.",
      },
      {
        nl: "Ze zijn met de fiets naar de Vaalserberg gegaan. Hij is meer dan driehonderd meter hoog. Op die plek komen drie landen samen: Nederland, België en Duitsland.",
        en: "They cycled to the Vaalserberg. It is more than three hundred metres high. At that spot three countries meet: the Netherlands, Belgium and Germany.",
      },
      {
        nl: "Nu zijn ze weer thuis. {{Tom vraagt of ze volgend jaar weer gaan.|indirect}} \"Ja,\" zegt Lisa, \"maar dan gaan we ook naar Maastricht, de hoofdstad van Limburg.\"",
        en: "Now they are home again. Tom asks whether they will go again next year. \"Yes,\" says Lisa, \"but then we will also go to Maastricht, the capital of Limburg.\"",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Tom vraagt of ze volgend jaar weer gaan.", "Tom vraagt of gaan ze volgend jaar weer.", "Tom vraagt gaan ze of volgend jaar weer."], answer: 0 },
      { q: "Which word fits? “Lisa weet niet ___ hoog de berg is.”", options: ["hoe", "of", "wat"], answer: 0 },
      { q: "What does “Op die plek komen drie landen samen” mean?", options: ["Three countries meet at that spot", "Three countries are far away from there", "Three countries have mountains there"], answer: 0 },
    ],
  },
  {
    id: "de-domtoren",
    title: "De Domtoren",
    titleEn: "The Dom Tower",
    emoji: "🗼",
    topic: "Provinces",
    level: "A2",
    difficulty: 9.5,
    insight: {
      title: "The Dom Tower of Utrecht",
      text: "The Dom Tower in Utrecht, about 112 metres high, is the tallest church tower in the Netherlands. It was built between 1321 and 1382. A storm in 1674 destroyed part of the church next to it, which was never rebuilt, so the tower now stands on its own. On a guided tour you climb 465 steps.",
    },
    intro: {
      words: ["kerktoren", "trap", "trede", "volgens", "gelijk"],
      pills: ["mening"],
    },
    paragraphs: [
      {
        nl: "Lisa woont in Utrecht. In het centrum staat de Domtoren. Dat is de hoogste kerktoren van Nederland.",
        en: "Lisa lives in Utrecht. In the centre stands the Dom Tower. That is the tallest church tower in the Netherlands.",
      },
      {
        nl: "Vandaag gaan Tom en Lisa naar boven. De trap heeft meer dan vierhonderd treden!",
        en: "Today Tom and Lisa are going up. The staircase has more than four hundred steps!",
      },
      {
        nl: "Halverwege zegt Tom: \"{{Ik vind dat deze trap te lang is.|mening}}\" Lisa lacht. \"{{Volgens mij ben je gewoon moe!|mening}}\"",
        en: "Halfway Tom says: \"I think that this staircase is too long.\" Lisa laughs. \"I think you are just tired!\"",
      },
      {
        nl: "Boven is het uitzicht prachtig. Tom ziet de hele stad. \"Je had gelijk,\" zegt hij. \"Het was echt de moeite waard.\"",
        en: "At the top the view is wonderful. Tom sees the whole city. \"You were right,\" he says. \"It was really worth it.\"",
      },
    ],
    quiz: [
      { q: "What does “Volgens mij ben je gewoon moe” mean?", options: ["I think you are just tired", "Follow me, you are tired", "You think I am tired"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ik vind dat deze trap te lang is.", "Ik vind dat deze trap is te lang.", "Ik vind deze trap dat te lang is."], answer: 0 },
      { q: "What does “Je had gelijk” mean?", options: ["You were right", "You were the same", "You were lucky"], answer: 0 },
    ],
  },
  {
    id: "een-week-in-zeeland",
    title: "Een week in Zeeland",
    titleEn: "A week in Zeeland",
    emoji: "🏖️",
    topic: "Provinces",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Sunny Zeeland",
      text: "Zeeland, in the south-west, is often called the sunniest province of the Netherlands. Coastal weather stations such as Vlissingen often count the most hours of sunshine, although the sunniest place differs from year to year and there is no official ranking of provinces.",
    },
    intro: {
      words: ["strand", "huisje", "zwemmen", "zonnig", "zeker"],
      pills: ["terwijl"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn een week in Zeeland. Ze hebben een klein huisje bij het strand gehuurd.",
        en: "Tom and Lisa are in Zeeland for a week. They have rented a small cottage near the beach.",
      },
      {
        nl: "Het is warm en de zon schijnt. {{Terwijl Lisa op het strand een boek leest, zwemt Tom in de zee.|terwijl}}",
        en: "It is warm and the sun is shining. While Lisa reads a book on the beach, Tom swims in the sea.",
      },
      {
        nl: "\"Volgens mij is het hier zonniger dan in Utrecht,\" zegt Lisa. Tom vraagt of dat echt waar is. Lisa weet het niet zeker, maar ze heeft gelezen dat Zeeland veel zon heeft.",
        en: "\"I think it is sunnier here than in Utrecht,\" says Lisa. Tom asks whether that is really true. Lisa does not know for sure, but she has read that Zeeland gets a lot of sun.",
      },
      {
        nl: "Die avond eten ze vis in een restaurant aan zee. \"Volgend jaar wil ik hier weer naartoe,\" zegt Tom. Lisa is het met hem eens.",
        en: "That evening they eat fish in a restaurant by the sea. \"Next year I want to come here again,\" says Tom. Lisa agrees with him.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Terwijl Lisa een boek leest, zwemt Tom in de zee.", "Terwijl Lisa leest een boek, zwemt Tom in de zee.", "Terwijl Lisa een boek leest, Tom zwemt in de zee."], answer: 0 },
      { q: "What does “terwijl” mean in “Terwijl Lisa een boek leest, zwemt Tom”?", options: ["while", "because", "after"], answer: 0 },
      { q: "What does “Lisa is het met hem eens” mean?", options: ["Lisa agrees with him", "Lisa is angry with him", "Lisa is alone with him"], answer: 0 },
    ],
  },
  {
    id: "de-bossche-bol",
    title: "De Bossche bol",
    titleEn: "The Bossche bol",
    emoji: "🍫",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Bossche bol from Den Bosch",
      text: "A Bossche bol is a large ball of choux pastry filled with whipped cream and covered in chocolate. It comes from Den Bosch (’s-Hertogenbosch), the capital of North Brabant. Who made the first one is disputed; in 2024 the city celebrated a hundred years of the pastry.",
    },
    intro: {
      words: ["slagroom", "deeg", "hap", "hopen", "wens"],
      pills: ["wens"],
    },
    paragraphs: [
      {
        nl: "Tom heeft een nieuwe collega uit Den Bosch. Dat is de hoofdstad van Noord-Brabant.",
        en: "Tom has a new colleague from Den Bosch. That is the capital of North Brabant.",
      },
      {
        nl: "De collega neemt een doos met Bossche bollen mee naar kantoor. Een Bossche bol is een grote bal van deeg met slagroom en chocolade.",
        en: "The colleague brings a box of Bossche bollen to the office. A Bossche bol is a big ball of pastry with whipped cream and chocolate.",
      },
      {
        nl: "Tom neemt een hap, en de slagroom komt op zijn trui. Iedereen lacht. \"{{Ik hoop dat er morgen nog een is,|wens}}\" zegt Tom.",
        en: "Tom takes a bite, and the whipped cream lands on his sweater. Everybody laughs. \"I hope there is another one tomorrow,\" says Tom.",
      },
      {
        nl: "\"{{Ik zou willen dat ik ook in Den Bosch woonde,|wens}}\" zegt hij. Zijn collega lacht. \"Kom in het weekend op bezoek. Dan komt je wens uit!\"",
        en: "\"I wish I lived in Den Bosch too,\" he says. His colleague laughs. \"Come and visit at the weekend. Then your wish comes true!\"",
      },
    ],
    quiz: [
      { q: "What does “Ik hoop dat er morgen nog een is” mean?", options: ["I hope there is another one tomorrow", "I know there is one tomorrow", "I hope I can bake one tomorrow"], answer: 0 },
      { q: "Which word fits? “Ik zou willen ___ ik in Den Bosch woonde.”", options: ["dat", "of", "als"], answer: 0 },
      { q: "What does “slagroom” mean in “een bal van deeg met slagroom en chocolade”?", options: ["whipped cream", "butter", "jam"], answer: 0 },
    ],
  },
  {
    id: "de-vierdaagse",
    title: "De Vierdaagse",
    titleEn: "The Four Days Marches",
    emoji: "🚶",
    topic: "Provinces",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Nijmegen and the Four Days Marches",
      text: "Nijmegen, in Gelderland, is often called the oldest city of the Netherlands: as the Roman town Noviomagus it received city rights in the year 98. Every July it hosts the Four Days Marches (Vierdaagse), the largest multi-day walking event in the world, with around 40,000 walkers who walk 30, 40 or 50 km a day.",
    },
    intro: {
      words: ["wandeltocht", "kilometer", "trots", "voet", "pijn"],
      pills: ["toen", "mening"],
    },
    paragraphs: [
      {
        nl: "Vorig jaar heeft Tom de Vierdaagse in Nijmegen gelopen. Dat is een wandeltocht van vier dagen in juli.",
        en: "Last year Tom walked the Four Days Marches in Nijmegen. That is a walking event of four days in July.",
      },
      {
        nl: "Elke dag heeft hij veertig kilometer gelopen. {{Toen hij op de laatste dag over de finish liep, was hij moe maar trots.|toen}}",
        en: "Every day he walked forty kilometres. When he crossed the finish line on the last day, he was tired but proud.",
      },
      {
        nl: "Lisa vraagt of hij het dit jaar weer gaat doen. \"Ik weet het nog niet,\" zegt Tom. \"Mijn voeten doen nog steeds pijn!\"",
        en: "Lisa asks whether he is going to do it again this year. \"I don't know yet,\" says Tom. \"My feet still hurt!\"",
      },
      {
        nl: "\"{{Volgens mij moet je het samen met mij doen,|mening}}\" zegt Lisa. \"Dan is het gezelliger.\" Tom lacht. \"Goed, als jij meeloopt, loop ik ook!\"",
        en: "\"I think you should do it together with me,\" says Lisa. \"Then it is more fun.\" Tom laughs. \"OK, if you walk along, I will walk too!\"",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Toen hij over de finish liep, was hij moe.", "Toen hij liep over de finish, was hij moe.", "Toen hij over de finish liep, hij was moe."], answer: 0 },
      { q: "What does “Mijn voeten doen nog steeds pijn” mean?", options: ["My feet still hurt", "My feet are still cold", "My feet are still walking"], answer: 0 },
      { q: "Which word fits? “Als jij meeloopt, ___ ik ook.”", options: ["loop", "lopen", "loopt"], answer: 0 },
    ],
  },
  {
    id: "een-bakkie-doen",
    title: "Een bakkie doen",
    titleEn: "Having a cuppa",
    emoji: "☕",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Coffee with a biscuit",
      text: "Coffee is a big part of Dutch daily life: “een bakkie doen” is an informal way to say “have a coffee”, and at home or at work it is often served with a biscuit (“Koekje erbij?”). Historians note that by around 1750 the Dutch were already drinking coffee more often than beer.",
    },
    intro: {
      words: ["bakkie", "koekje", "koffieautomaat", "gewoonte", "iemand"],
      pills: ["zullen", "indirect"],
    },
    paragraphs: [
      {
        nl: "Het is half elf op het kantoor van Tom. Een collega vraagt: \"{{Zullen we een bakkie doen?|zullen}}\" Tom weet niet wat dat betekent.",
        en: "It is half past ten at Tom's office. A colleague asks: \"Shall we have a cuppa?\" Tom does not know what that means.",
      },
      {
        nl: "De collega legt uit dat een bakkie een kopje koffie is. Ze lopen samen naar de koffieautomaat.",
        en: "The colleague explains that a bakkie is a cup of coffee. They walk to the coffee machine together.",
      },
      {
        nl: "\"Koekje erbij?\" vraagt de collega, en hij houdt de koektrommel voor Tom. Tom pakt een koekje en zegt: \"Lekker!\"",
        en: "\"Biscuit with it?\" asks the colleague, and he holds the biscuit tin out to Tom. Tom takes a biscuit and says: \"Tasty!\"",
      },
      {
        nl: "Later vertelt Tom het aan Lisa. Lisa lacht. \"Als je in Nederland werkt, moet je weten wat een bakkie is!\" Tom vindt het een leuke gewoonte. {{Morgen vraagt hij zelf of iemand een bakkie wil doen.|indirect}}",
        en: "Later Tom tells Lisa about it. Lisa laughs. \"If you work in the Netherlands, you have to know what a bakkie is!\" Tom thinks it is a nice habit. Tomorrow he will ask himself whether anyone wants to have a cuppa.",
      },
    ],
    quiz: [
      { q: "What does “Zullen we een bakkie doen?” mean?", options: ["Shall we have a coffee?", "Shall we do the dishes?", "Shall we bake a cake?"], answer: 0 },
      { q: "What does “Koekje erbij?” mean?", options: ["Would you like a biscuit with it?", "Is the biscuit ready?", "Did you bake a biscuit?"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Morgen vraagt hij of iemand een bakkie wil doen.", "Morgen vraagt hij of iemand wil een bakkie doen.", "Morgen hij vraagt of iemand een bakkie wil doen."], answer: 0 },
    ],
  },
  {
    id: "de-zaanse-schans",
    title: "De Zaanse Schans",
    titleEn: "The Zaanse Schans",
    emoji: "🏡",
    topic: "Provinces",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Windmills and green houses in Noord-Holland",
      text: "The Zaanse Schans, near Zaandam in Noord-Holland, is a neighbourhood with historic windmills and green wooden houses. Many buildings were moved there from the Zaan region between about 1961 and 1974; that region once had more than 1,000 windmills. Most houses are ordinary homes where people live.",
    },
    intro: {
      words: ["molen", "houten", "ergens", "woonhuis", "brengen"],
      pills: ["indirect", "zou"],
    },
    paragraphs: [
      {
        nl: "Op zaterdag gaan Tom en Lisa naar de Zaanse Schans. Dat ligt in Noord-Holland, niet ver van Amsterdam.",
        en: "On Saturday Tom and Lisa go to the Zaanse Schans. That is in Noord-Holland, not far from Amsterdam.",
      },
      {
        nl: "Er staan oude molens en groene houten huizen. Vroeger stonden die huizen ergens anders, maar mensen hebben ze naar deze plek gebracht.",
        en: "There are old windmills and green wooden houses. In the past those houses stood somewhere else, but people brought them to this place.",
      },
      {
        nl: "{{Lisa vraagt of er mensen in de huizen wonen.|indirect}} \"Ja,\" zegt een gids. \"De meeste huizen zijn gewoon woonhuizen.\"",
        en: "Lisa asks whether people live in the houses. \"Yes,\" says a guide. \"Most houses are just ordinary homes.\"",
      },
      {
        nl: "Tom vindt de molens het mooist. \"{{Ik zou graag in een groen huis willen wonen,|zou}}\" zegt hij. Lisa lacht. Ze denkt dat het daar te druk is met toeristen.",
        en: "Tom thinks the windmills are the most beautiful. \"I would like to live in a green house,\" he says. Lisa laughs. She thinks it is too busy with tourists there.",
      },
    ],
    quiz: [
      { q: "What does “Vroeger stonden die huizen ergens anders” mean?", options: ["In the past those houses stood somewhere else", "In the past those houses were bigger", "In the past those houses were green"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa vraagt of er mensen in de huizen wonen.", "Lisa vraagt of wonen er mensen in de huizen.", "Lisa vraagt wonen er of mensen in de huizen."], answer: 0 },
      { q: "Which word fits? “Ik zou graag in een groen huis willen ___.”", options: ["wonen", "woont", "gewoond"], answer: 0 },
    ],
  },
  {
    id: "eerlijk-gezegd",
    title: "Eerlijk gezegd",
    titleEn: "Honestly said",
    emoji: "🗣️",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Dutch directness",
      text: "Many Dutch people value direct, honest feedback with little softening: it is meant to be about the work, not about the person. Many newcomers find it blunt at first. It also differs per person and per region, so not every Dutch person is equally direct.",
    },
    intro: {
      words: ["baas", "gesprek", "duidelijk", "eerlijk", "bedoelen"],
      pills: ["mening", "als"],
    },
    paragraphs: [
      {
        nl: "Tom werkt nu twee maanden in Nederland. Gisteren had hij een gesprek met zijn baas.",
        en: "Tom has been working in the Netherlands for two months now. Yesterday he had a talk with his boss.",
      },
      {
        nl: "Zijn baas zei: \"Je presentatie was te lang en niet duidelijk.\" Tom schrok een beetje.",
        en: "His boss said: \"Your presentation was too long and not clear.\" Tom was a bit shocked.",
      },
      {
        nl: "Hij vertelt het aan Lisa. Lisa legt uit dat veel Nederlanders direct zijn. \"{{Volgens mij bedoelt je baas het niet slecht,|mening}}\" zegt ze. \"Hij wil dat je presentatie beter wordt.\"",
        en: "He tells Lisa about it. Lisa explains that many Dutch people are direct. \"I think your boss does not mean it badly,\" she says. \"He wants your presentation to get better.\"",
      },
      {
        nl: "\"{{Als ik eerlijk ben, vind ik dat hij gelijk heeft,|als}}\" zegt Tom. Volgende week geeft hij een kortere presentatie. Daarna zegt zijn baas: \"Dat was goed!\" Tom is blij.",
        en: "\"If I am honest, I think he is right,\" says Tom. Next week he gives a shorter presentation. Afterwards his boss says: \"That was good!\" Tom is happy.",
      },
    ],
    quiz: [
      { q: "What does “Volgens mij bedoelt je baas het niet slecht” mean?", options: ["I think your boss does not mean it badly", "I think your boss is not a bad person", "Your boss thinks I am bad"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Als ik eerlijk ben, vind ik dat hij gelijk heeft.", "Als ik eerlijk ben, ik vind dat hij gelijk heeft.", "Als ik ben eerlijk, vind ik dat hij gelijk heeft."], answer: 0 },
      { q: "What does “duidelijk” mean in “niet duidelijk”?", options: ["clear", "short", "funny"], answer: 0 },
    ],
  },
  {
    id: "nederlandse-woorden-in-het-engels",
    title: "Nederlandse woorden in het Engels",
    titleEn: "Dutch words in English",
    emoji: "📖",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "English borrowed from Dutch",
      text: "Several English words come from Dutch: cookie from koekje, boss from baas, skate from schaats and yacht from jacht. Baas was the usual Dutch word sailors used for the captain of a ship, and it entered English in the 17th century.",
    },
    intro: {
      words: ["koekje", "baas", "kapitein", "zeeman", "vanavond"],
      pills: ["vroeger", "plan"],
    },
    paragraphs: [
      {
        nl: "Tom heeft een Engelse collega. Ze zegt dat Nederlands een moeilijke taal is.",
        en: "Tom has an English colleague. She says that Dutch is a difficult language.",
      },
      {
        nl: "Tom lacht. \"Je kent al veel Nederlandse woorden,\" zegt hij. \"Het Engelse woord cookie komt van ons woord koekje.\"",
        en: "Tom laughs. \"You already know many Dutch words,\" he says. \"The English word cookie comes from our word koekje.\"",
      },
      {
        nl: "\"En boss komt van baas,\" legt Tom uit. \"{{Vroeger zeiden zeelui baas tegen hun kapitein.|vroeger}}\"",
        en: "\"And boss comes from baas,\" Tom explains. \"In the past sailors called their captain baas.\"",
      },
      {
        nl: "De collega vindt het grappig. \"{{Dan ga ik vanavond een koekje eten,|plan}} en daarna ga ik schaatsen,\" zegt ze. \"Dat zijn al twee Nederlandse woorden!\"",
        en: "The colleague thinks it is funny. \"Then this evening I am going to eat a cookie, and after that I am going skating,\" she says. \"Those are already two Dutch words!\"",
      },
    ],
    quiz: [
      { q: "Which English word comes from “koekje”?", options: ["cookie", "coffee", "cook"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Vroeger zeiden zeelui baas tegen hun kapitein.", "Vroeger zeelui zeiden baas tegen hun kapitein.", "Vroeger zeiden baas zeelui tegen hun kapitein."], answer: 0 },
      { q: "What does “vanavond” mean in “Ik ga vanavond een koekje eten”?", options: ["this evening", "yesterday", "tomorrow morning"], answer: 0 },
    ],
  },
  {
    id: "vier-en-vijf-mei",
    title: "Vier en vijf mei",
    titleEn: "Four and five May",
    emoji: "🕊️",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Remembrance and Liberation",
      text: "On 4 May at 8 p.m. the Netherlands keeps two minutes of silence for the war dead (Dodenherdenking); even public transport stops. On 5 May, Liberation Day (Bevrijdingsdag) celebrates the liberation of 1945, with festivals and events all over the country.",
    },
    intro: {
      words: ["stil", "vieren", "vrijheid", "festival", "zelfs"],
      pills: ["toen", "mening"],
    },
    paragraphs: [
      {
        nl: "Op vier mei is het om acht uur in de avond twee minuten stil in Nederland. Mensen denken dan aan de doden van de oorlog.",
        en: "On the fourth of May at eight o'clock in the evening it is quiet for two minutes in the Netherlands. People then think of the dead of the war.",
      },
      {
        nl: "Vorig jaar stond Lisa met Tom op een plein. {{Toen het acht uur was, was iedereen stil.|toen}} Zelfs de bussen stopten.",
        en: "Last year Lisa stood on a square with Tom. When it was eight o'clock, everyone was silent. Even the buses stopped.",
      },
      {
        nl: "De volgende dag, op vijf mei, is het Bevrijdingsdag. Dan vieren mensen de vrijheid. Er zijn overal festivals met muziek.",
        en: "The next day, on the fifth of May, it is Liberation Day. Then people celebrate freedom. There are festivals with music everywhere.",
      },
      {
        nl: "{{Lisa vindt het mooi dat die twee dagen naast elkaar liggen.|mening}} \"Eerst stil zijn, en daarna samen feest vieren,\" zegt ze. Tom is het met haar eens.",
        en: "Lisa thinks it is beautiful that those two days are next to each other. \"First being silent, and then celebrating together,\" she says. Tom agrees with her.",
      },
    ],
    quiz: [
      { q: "What does “Dan vieren mensen de vrijheid” mean?", options: ["Then people celebrate freedom", "Then people work for free", "Then people stay at home"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Toen het acht uur was, was iedereen stil.", "Toen het was acht uur, was iedereen stil.", "Toen het acht uur was, iedereen was stil."], answer: 0 },
      { q: "What does “stil” mean in “twee minuten stil”?", options: ["silent", "still (= yet)", "slow"], answer: 0 },
    ],
  },
  {
    id: "hollandse-nieuwe",
    title: "Hollandse Nieuwe",
    titleEn: "Dutch New herring",
    emoji: "🐟",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Hollandse Nieuwe: the new herring",
      text: "Hollandse Nieuwe is herring caught between mid-May and the end of June, with at least 16% fat. It may only be sold after an official day in early June, which Scheveningen celebrates with Vlaggetjesdag (Flag Day). It is usually eaten raw with chopped onions, sometimes with pickles or in a bread roll.",
    },
    intro: {
      words: ["haring", "staart", "mond", "bang", "smaken"],
      pills: ["als", "mening"],
    },
    paragraphs: [
      {
        nl: "Het is juni. Tom en Lisa lopen over de markt. Bij een viskraam hangt een bord: Hollandse Nieuwe!",
        en: "It is June. Tom and Lisa walk across the market. At a fish stall there is a sign: Hollandse Nieuwe!",
      },
      {
        nl: "\"Wat is dat?\" vraagt Tom. De verkoper legt uit dat het jonge haring is, die nu net gevangen is.",
        en: "\"What is that?\" asks Tom. The seller explains that it is young herring that has just been caught.",
      },
      {
        nl: "Lisa neemt een haring met uitjes. Ze pakt hem bij de staart en houdt hem boven haar mond. Tom kijkt er een beetje bang naar.",
        en: "Lisa takes a herring with chopped onions. She holds it by the tail and holds it above her mouth. Tom watches a little nervously.",
      },
      {
        nl: "\"{{Als je hem niet probeert, weet je niet of hij lekker is,|als}}\" zegt Lisa. Tom probeert een klein stukje. \"{{Ik vind dat hij lekkerder smaakt dan ik dacht!|mening}}\"",
        en: "\"If you don't try it, you don't know whether it is tasty,\" says Lisa. Tom tries a small piece. \"I think it tastes better than I thought!\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Als je hem niet probeert, ___ je niet of hij lekker is.”", options: ["weet", "weten", "geweten"], answer: 0 },
      { q: "What does “staart” mean in “Ze pakt hem bij de staart”?", options: ["the tail", "the head", "the skin"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Hij smaakt lekkerder dan ik dacht.", "Hij smaakt lekkerder als ik dacht.", "Hij smaakt meer lekker dan ik dacht."], answer: 0 },
    ],
  },
  {
    id: "de-verjaardagskalender",
    title: "De verjaardagskalender",
    titleEn: "The birthday calendar",
    emoji: "📅",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "A birthday calendar in the toilet",
      text: "Many Dutch homes have a birthday calendar hanging in the toilet; a survey cited by DutchNews found it in nearly half of households. The calendar has no years, so it can be used year after year, and you see it every day. Guests do not write their own name on it: the host asks for your birthday.",
    },
    intro: {
      words: ["kalender", "wc", "jarig", "schrijven", "verjaardag"],
      pills: ["indirect", "dus"],
    },
    paragraphs: [
      {
        nl: "Tom is voor het eerst bij Lisa thuis. Hij moet naar de wc.",
        en: "Tom is at Lisa's home for the first time. He has to go to the toilet.",
      },
      {
        nl: "In de wc hangt een kalender met namen en verjaardagen. Er staan geen jaren op, alleen dagen en maanden.",
        en: "In the toilet hangs a calendar with names and birthdays. There are no years on it, only days and months.",
      },
      {
        nl: "{{Tom vraagt waarom die kalender in de wc hangt.|indirect}} \"Daar kom je elke dag,\" zegt Lisa, \"{{dus je vergeet nooit een verjaardag.|dus}}\"",
        en: "Tom asks why that calendar hangs in the toilet. \"You go there every day,\" says Lisa, \"so you never forget a birthday.\"",
      },
      {
        nl: "Tom ziet dat zijn naam er nog niet op staat. Hij schrijft hem niet zelf op, want dat doe je niet. Later vraagt Lisa wanneer hij jarig is, en ze schrijft zijn naam op de kalender.",
        en: "Tom sees that his name is not on it yet. He does not write it down himself, because you do not do that. Later Lisa asks when his birthday is, and she writes his name on the calendar.",
      },
    ],
    quiz: [
      { q: "What does “Wanneer ben je jarig?” mean?", options: ["When is your birthday?", "How old are you?", "Where were you born?"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom vraagt waarom die kalender in de wc hangt.", "Tom vraagt waarom hangt die kalender in de wc.", "Tom vraagt hangt waarom die kalender in de wc."], answer: 0 },
      { q: "Which word fits? “Daar kom je elke dag, ___ je vergeet nooit een verjaardag.”", options: ["dus", "omdat", "als"], answer: 0 },
    ],
  },
  {
    id: "de-harde-en-de-zachte-g",
    title: "De harde en de zachte g",
    titleEn: "The hard and the soft g",
    emoji: "🗣️",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Hard g, soft g",
      text: "In most of the Netherlands people speak a “hard g”, made far back in the throat, a bit like the ch in Scottish “loch”. In Limburg, most of North Brabant and Flanders people use a “soft g”, made further forward in the mouth. Where exactly the border lies is still debated.",
    },
    intro: {
      words: ["klinken", "zacht", "verschil", "tussen", "allebei"],
      pills: ["comp", "indirect"],
    },
    paragraphs: [
      {
        nl: "Lisa heeft een collega uit Eindhoven. Als hij praat, klinkt zijn g heel zacht.",
        en: "Lisa has a colleague from Eindhoven. When he talks, his g sounds very soft.",
      },
      {
        nl: "In het noorden spreken veel mensen een harde g. {{In het zuiden is de g vaak zachter dan in het noorden.|comp}}",
        en: "In the north many people speak a hard g. In the south the g is often softer than in the north.",
      },
      {
        nl: "Tom probeert het. Hij zegt goedemorgen met een zachte g. Iedereen lacht, want het klinkt heel grappig.",
        en: "Tom tries it. He says good morning with a soft g. Everyone laughs, because it sounds very funny.",
      },
      {
        nl: "{{Tom vraagt welke g goed is.|indirect}} \"Allebei!\" zegt de collega. \"Het is gewoon een verschil tussen het noorden en het zuiden.\"",
        en: "Tom asks which g is right. \"Both!\" says the colleague. \"It is just a difference between the north and the south.\"",
      },
    ],
    quiz: [
      { q: "What does “Zijn g klinkt heel zacht” mean?", options: ["His g sounds very soft", "His g is very loud", "His g is very fast"], answer: 0 },
      { q: "Which word fits? “In het zuiden is de g vaak ___ dan in het noorden.”", options: ["zachter", "zacht", "zachtste"], answer: 0 },
      { q: "What does “allebei” mean in “Allebei!”?", options: ["both", "neither", "all of us"], answer: 0 },
    ],
  },
  {
    id: "een-weekend-op-vlieland",
    title: "Een weekend op Vlieland",
    titleEn: "A weekend on Vlieland",
    emoji: "⛴️",
    topic: "Nature",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Wadden Islands",
      text: "The Netherlands has five inhabited Wadden Islands: Texel (the largest), Vlieland, Terschelling, Ameland and Schiermonnikoog. On Vlieland and Schiermonnikoog visitors may not bring a car; only residents drive there, so most people get around by bike.",
    },
    intro: {
      words: ["eiland", "boot", "huren", "rustig", "rijden"],
      pills: ["zou", "als"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa gaan een weekend naar Vlieland. Dat is een van de Waddeneilanden. Ze nemen de boot vanaf Harlingen.",
        en: "Tom and Lisa go to Vlieland for a weekend. That is one of the Wadden Islands. They take the boat from Harlingen.",
      },
      {
        nl: "Hun auto laten ze achter, want toeristen mogen op Vlieland geen auto meenemen. Op het eiland huren ze fietsen.",
        en: "They leave their car behind, because tourists may not bring a car to Vlieland. On the island they rent bikes.",
      },
      {
        nl: "Ze fietsen naar het strand. Het is heel rustig, want er rijden bijna geen auto's.",
        en: "They cycle to the beach. It is very quiet, because there are almost no cars driving.",
      },
      {
        nl: "\"{{Ik zou hier wel willen wonen,|zou}}\" zegt Lisa. \"Ik niet,\" zegt Tom. \"{{Als ik hier woon, moet ik elke dag met de boot.|als}}\" Lisa lacht. \"Je bent een echte stadsmens!\"",
        en: "\"I would like to live here,\" says Lisa. \"Not me,\" says Tom. \"If I live here, I have to take the boat every day.\" Lisa laughs. \"You are a real city person!\"",
      },
    ],
    quiz: [
      { q: "What does “Hun auto laten ze achter” mean?", options: ["They leave their car behind", "They drive their car", "They sell their car"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Op het eiland huren ze fietsen.", "Op het eiland ze huren fietsen.", "Op het eiland huren fietsen ze."], answer: 0 },
      { q: "What does “rustig” mean in “Het is heel rustig”?", options: ["quiet, calm", "crowded", "rainy"], answer: 0 },
    ],
  },
  {
    id: "twee-kerstdagen",
    title: "Twee kerstdagen",
    titleEn: "Two Christmas days",
    emoji: "🎄",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "First and Second Christmas Day",
      text: "The Netherlands has two Christmas days, Eerste Kerstdag (25 December) and Tweede Kerstdag (26 December), and both are public holidays. Families often spend one day with close family and the other with in-laws or friends. A popular Christmas dinner is gourmetten: everyone cooks small portions of meat and vegetables in little pans at the table.",
    },
    intro: {
      words: ["kerstdag", "vrij", "pannetje", "duren", "bedoeling"],
      pills: ["terwijl", "mening"],
    },
    paragraphs: [
      {
        nl: "In Nederland zijn er twee kerstdagen: Eerste en Tweede Kerstdag. Op allebei is bijna iedereen vrij.",
        en: "In the Netherlands there are two Christmas days: First and Second Christmas Day. On both almost everyone is off work.",
      },
      {
        nl: "Op Eerste Kerstdag eet Tom bij Lisa en haar ouders. Ze gaan gourmetten.",
        en: "On First Christmas Day Tom eats at Lisa's parents' home. They are going to do gourmetten.",
      },
      {
        nl: "{{Terwijl iedereen praat, bakt ieder zijn eigen vlees en groente in een klein pannetje.|terwijl}}",
        en: "While everyone talks, each person fries their own meat and vegetables in a small pan.",
      },
      {
        nl: "Tom vindt het gezellig, maar het duurt heel lang. \"{{Volgens mij zitten we hier al drie uur!|mening}}\" zegt hij. Lisa lacht. \"Dat is precies de bedoeling.\"",
        en: "Tom finds it cosy, but it takes a very long time. \"I think we have been sitting here for three hours already!\" he says. Lisa laughs. \"That is exactly the idea.\"",
      },
    ],
    quiz: [
      { q: "What does “Op allebei is bijna iedereen vrij” mean?", options: ["Almost everyone is off work on both days", "Everyone works on both days", "Both days are free to visit"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Terwijl iedereen praat, bakt ieder zijn eigen vlees.", "Terwijl iedereen praat, ieder bakt zijn eigen vlees.", "Terwijl praat iedereen, bakt ieder zijn eigen vlees."], answer: 0 },
      { q: "What does “Dat is precies de bedoeling” mean?", options: ["That is exactly the idea", "That is a precise answer", "That is the wrong idea"], answer: 0 },
    ],
  },
  {
    id: "oliebollen",
    title: "Oliebollen",
    titleEn: "Oliebollen",
    emoji: "🎆",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Oliebollen for New Year's Eve",
      text: "Oliebollen are balls of dough fried in oil, often with raisins or currants inside and powdered sugar on top. They are the traditional treat for New Year's Eve, and special stalls sell them in many towns from around October. Where the tradition comes from is not clear.",
    },
    intro: {
      words: ["oliebol", "olie", "rozijn", "poedersuiker", "onmogelijk"],
      pills: ["als", "mening"],
    },
    paragraphs: [
      {
        nl: "Het is de laatste dag van het jaar. Tom en Lisa staan in de rij bij een oliebollenkraam. Iedereen wil oliebollen voor vanavond.",
        en: "It is the last day of the year. Tom and Lisa are standing in the queue at an oliebollen stall. Everyone wants oliebollen for tonight.",
      },
      {
        nl: "Een oliebol is een bal van deeg, gebakken in olie. Er zitten vaak rozijnen in, en er komt poedersuiker op.",
        en: "An oliebol is a ball of dough, fried in oil. There are often raisins in it, and powdered sugar goes on top.",
      },
      {
        nl: "Thuis eet Tom zijn eerste oliebol. Hij heeft poedersuiker op zijn trui, en Lisa lacht.",
        en: "At home Tom eats his first oliebol. He has powdered sugar on his sweater, and Lisa laughs.",
      },
      {
        nl: "\"{{Als je goed oplet, valt de suiker niet,|als}}\" zegt ze. \"{{Volgens mij is dat onmogelijk,|mening}}\" zegt Tom, en hij neemt nog een oliebol.",
        en: "\"If you pay attention, the sugar does not fall,\" she says. \"I think that is impossible,\" says Tom, and he takes another oliebol.",
      },
    ],
    quiz: [
      { q: "What does “poedersuiker” mean in “er komt poedersuiker op”?", options: ["powdered sugar", "salt", "flour"], answer: 0 },
      { q: "Which word fits? “Als je goed oplet, ___ de suiker niet.”", options: ["valt", "vallen", "gevallen"], answer: 0 },
      { q: "What does “Volgens mij is dat onmogelijk” mean?", options: ["I think that is impossible", "I think that is very easy", "I think that is delicious"], answer: 0 },
    ],
  },
  {
    id: "over-de-afsluitdijk",
    title: "Over de Afsluitdijk",
    titleEn: "Across the Afsluitdijk",
    emoji: "🌉",
    topic: "Water",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Afsluitdijk: from sea to lake",
      text: "The Afsluitdijk is a dike of about 32 km between North Holland and Friesland, built from 1927 to 1932. It closed off the Zuiderzee, which then became a lake, the IJsselmeer. A road runs over the top, with the Wadden Sea on one side and the IJsselmeer on the other.",
    },
    intro: {
      words: ["dijk", "zee", "klaar", "geleden", "raam"],
      pills: ["toen", "indirect"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa gaan met de bus van Noord-Holland naar Friesland. De weg loopt over een lange dijk: de Afsluitdijk.",
        en: "Tom and Lisa go by bus from North Holland to Friesland. The road runs over a long dike: the Afsluitdijk.",
      },
      {
        nl: "Links ziet Tom de Waddenzee, rechts ziet hij het IJsselmeer. Lisa legt uit dat het IJsselmeer vroeger ook een zee was: de Zuiderzee.",
        en: "On the left Tom sees the Wadden Sea, on the right he sees the IJsselmeer. Lisa explains that the IJsselmeer used to be a sea too: the Zuiderzee.",
      },
      {
        nl: "\"{{Toen de dijk klaar was, werd de Zuiderzee een groot meer,|toen}}\" zegt ze. \"Dat was bijna honderd jaar geleden.\"",
        en: "\"When the dike was finished, the Zuiderzee became a big lake,\" she says. \"That was almost a hundred years ago.\"",
      },
      {
        nl: "{{Tom vraagt hoe lang de dijk is.|indirect}} \"Ongeveer tweeëndertig kilometer,\" zegt Lisa. Tom kijkt uit het raam en ziet bijna alleen water.",
        en: "Tom asks how long the dike is. \"About thirty-two kilometres,\" says Lisa. Tom looks out of the window and sees almost only water.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Toen de dijk klaar was, werd de zee een meer.", "Toen de dijk was klaar, werd de zee een meer.", "Toen de dijk klaar was, de zee werd een meer."], answer: 0 },
      { q: "What does “geleden” mean in “bijna honderd jaar geleden”?", options: ["ago", "later", "long"], answer: 0 },
      { q: "Which word fits? “Tom vraagt ___ lang de dijk is.”", options: ["hoe", "of", "wat"], answer: 0 },
    ],
  },
  {
    id: "statiegeld",
    title: "Statiegeld",
    titleEn: "Deposit money",
    emoji: "♻️",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Statiegeld: money back for bottles and cans",
      text: "In the Netherlands you pay a small deposit (statiegeld) on plastic drink bottles (small ones too, since 2021) and on drink cans (since April 2023). You return them to a machine, usually in a supermarket, get a receipt and get the money back. The aim is less litter in the streets.",
    },
    intro: {
      words: ["statiegeld", "fles", "blikje", "automaat", "bonnetje"],
      pills: ["terwijl", "als"],
    },
    paragraphs: [
      {
        nl: "Na het feestje heeft Lisa een zak vol lege flessen en blikjes.",
        en: "After the party Lisa has a bag full of empty bottles and cans.",
      },
      {
        nl: "Ze gooit ze niet weg, want er zit statiegeld op. Dat krijg je terug in de supermarkt.",
        en: "She does not throw them away, because there is a deposit on them. You get that back in the supermarket.",
      },
      {
        nl: "In de supermarkt staat een automaat. Lisa stopt de flessen en blikjes er één voor één in. {{Terwijl de automaat telt, wacht Tom.|terwijl}}",
        en: "In the supermarket there is a machine. Lisa puts the bottles and cans in one by one. While the machine counts, Tom waits.",
      },
      {
        nl: "Daarna krijgt Lisa een bonnetje. \"{{Als je het bonnetje bij de kassa laat zien, krijg je je geld terug,|als}}\" zegt ze. Tom vindt het een goed idee: zo liggen er minder blikjes op straat.",
        en: "Then Lisa gets a receipt. \"If you show the receipt at the till, you get your money back,\" she says. Tom thinks it is a good idea: that way there are fewer cans in the street.",
      },
    ],
    quiz: [
      { q: "What does “statiegeld” mean in “er zit statiegeld op”?", options: ["a deposit", "a discount", "a fine"], answer: 0 },
      { q: "Which word fits? “Als je het bonnetje laat zien, ___ je je geld terug.”", options: ["krijg", "krijgt", "krijgen"], answer: 0 },
      { q: "What does “één voor één” mean in “Ze stopt ze één voor één in de automaat”?", options: ["one by one", "one for one euro", "all together"], answer: 0 },
    ],
  },
  {
    id: "schapen-op-de-dijk",
    title: "Schapen op de dijk",
    titleEn: "Sheep on the dike",
    emoji: "🐑",
    topic: "Animals",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Sheep that look after the dikes",
      text: "On many Dutch dikes you see sheep. Their grazing keeps the grass short and thick, and a good layer of grass holds the clay of the dike together; that is why dike managers such as Rijkswaterstaat and the water boards use them. But too many sheep, or a long dry summer, can damage the grass, so grazing on some dikes is sometimes stopped for a while.",
    },
    intro: {
      words: ["schaap", "gras", "kort", "maaien", "kapot"],
      pills: ["omdat", "die"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa fietsen langs een dijk. Op de dijk staan veel schapen. Ze eten de hele dag gras.",
        en: "Tom and Lisa cycle along a dike. On the dike there are a lot of sheep. They eat grass all day.",
      },
      {
        nl: "\"Die schapen zijn hier niet voor niets,\" zegt Lisa. \"{{De boer hoeft niet te maaien, omdat de schapen het gras kort houden.|omdat}}\"",
        en: "\"Those sheep are not here for nothing,\" says Lisa. \"The farmer does not need to mow, because the sheep keep the grass short.\"",
      },
      {
        nl: "Ze legt uit dat kort en dik gras de dijk sterk maakt. Het gras houdt de grond bij elkaar. \"{{Dus het zijn eigenlijk schapen die voor de dijk werken!|die}}\" lacht Tom.",
        en: "She explains that short and thick grass makes the dike strong. The grass holds the soil together. \"So they are actually sheep that work for the dike!\" Tom laughs.",
      },
      {
        nl: "Maar als het lang niet regent, wordt het gras droog. Dan mogen de schapen soms niet op de dijk, want dan maken ze het gras kapot.",
        en: "But if it does not rain for a long time, the grass gets dry. Then the sheep are sometimes not allowed on the dike, because then they damage the grass.",
      },
    ],
    quiz: [
      { q: "Which word fits? “De boer hoeft niet te maaien, ___ de schapen het gras kort houden.”", options: ["omdat", "want", "dus"], answer: 0 },
      { q: "What does “kapot” mean in “ze maken het gras kapot”?", options: ["broken, damaged", "short", "green"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Het zijn schapen die voor de dijk werken.", "Het zijn schapen dat voor de dijk werken.", "Het zijn schapen wie voor de dijk werken."], answer: 0 },
    ],
  },
  {
    id: "onder-de-zeespiegel",
    title: "Onder de zeespiegel",
    titleEn: "Below the sea level",
    emoji: "🌊",
    topic: "Geography",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "A quarter of the country below sea level",
      text: "About a quarter of the Netherlands lies below sea level. The lowest point, in a polder near Nieuwerkerk aan den IJssel close to Rotterdam, is about 6.7 metres below NAP, the Dutch reference level for heights. Dikes, pumping stations and the regional water boards (waterschappen) keep these polders dry.",
    },
    intro: {
      words: ["zeespiegel", "punt", "polder", "kwart", "gemaal"],
      pills: ["sup", "dat"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa rijden met de auto in de buurt van Rotterdam. {{Lisa vertelt dat ze nu bij het laagste punt van Nederland zijn.|dat}}",
        en: "Tom and Lisa drive by car near Rotterdam. Lisa tells him that they are now at the lowest point of the Netherlands.",
      },
      {
        nl: "\"{{Dit is het laagste punt van Nederland:|sup}} bijna zeven meter onder de zeespiegel,\" zegt ze. Tom kijkt om zich heen. Hij ziet gras, koeien en water in een sloot, maar geen zee.",
        en: "\"This is the lowest point of the Netherlands: almost seven metres below sea level,\" she says. Tom looks around. He sees grass, cows and water in a ditch, but no sea.",
      },
      {
        nl: "\"Ongeveer een kwart van Nederland ligt onder de zeespiegel,\" zegt Lisa. \"Daarom hebben we dijken. En grote gemalen pompen het water uit de polder.\"",
        en: "\"About a quarter of the Netherlands lies below sea level,\" says Lisa. \"That is why we have dikes. And big pumping stations pump the water out of the polder.\"",
      },
      {
        nl: "Tom vindt het een beetje eng. \"Wat gebeurt er als het heel veel regent?\" vraagt hij. \"Geen zorgen,\" zegt Lisa. \"Het waterschap let altijd op het water.\"",
        en: "Tom finds it a bit scary. \"What happens if it rains a lot?\" he asks. \"Don't worry,\" says Lisa. \"The water board always keeps an eye on the water.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Dit is het ___ punt van Nederland.”", options: ["laagste", "lager", "laag"], answer: 0 },
      { q: "What does “onder de zeespiegel” mean?", options: ["below sea level", "under the sea bridge", "near the beach"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa vertelt dat het hier heel laag is.", "Lisa vertelt dat het is hier heel laag.", "Lisa vertelt dat hier is het heel laag."], answer: 0 },
    ],
  },
  {
    id: "kan-ik-pinnen",
    title: "Kan ik pinnen?",
    titleEn: "Can I pay by card?",
    emoji: "💳",
    topic: "Shopping",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Pinnen: paying by debit card",
      text: "In the Netherlands most people pay by debit card or phone: about four out of five payments in shops, according to the Dutch central bank (DNB). The Dutch call it pinnen, after the PIN code. Cash is still accepted in most places, and some people prefer it.",
    },
    intro: {
      words: ["pinnen", "contant", "portemonnee", "pinpas", "munt"],
      pills: ["modal", "perf"],
    },
    paragraphs: [
      {
        nl: "Tom koopt een broodje bij de bakker. Hij pakt zijn portemonnee, maar hij heeft geen contant geld bij zich.",
        en: "Tom buys a bread roll at the baker's. He takes out his wallet, but he has no cash on him.",
      },
      {
        nl: "\"{{Kan ik pinnen?|modal}}\" vraagt hij. \"Natuurlijk,\" zegt de verkoper. \"Hier pint bijna iedereen.\"",
        en: "\"Can I pay by card?\" he asks. \"Of course,\" says the shop assistant. \"Almost everybody pays by card here.\"",
      },
      {
        nl: "Lisa lacht. \"{{Ik heb al maanden geen contant geld gebruikt,|perf}}\" zegt ze. \"Bijna alles betaal ik met mijn pinpas of met mijn telefoon.\"",
        en: "Lisa laughs. \"I haven't used cash for months,\" she says. \"I pay for almost everything with my debit card or my phone.\"",
      },
      {
        nl: "Toch is contant geld niet weg. Sommige mensen betalen liever met munten en briefjes, en dat kan in de meeste winkels nog steeds.",
        en: "Still, cash has not disappeared. Some people prefer to pay with coins and notes, and in most shops that is still possible.",
      },
    ],
    quiz: [
      { q: "What does “pinnen” mean in “Kan ik pinnen?”", options: ["to pay by card", "to pay in cash", "to ask the price"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ik heb al maanden geen contant geld gebruikt.", "Ik heb al maanden geen contant geld gebruiken.", "Ik heb gebruikt al maanden geen contant geld."], answer: 0 },
      { q: "Which word fits? “Sommige mensen betalen ___ met contant geld.”", options: ["liever", "lief", "lieve"], answer: 0 },
    ],
  },
  {
    id: "bij-de-drogist",
    title: "Bij de drogist",
    titleEn: "At the drugstore",
    emoji: "💊",
    topic: "Health",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Drogist or apotheek?",
      text: "For simple medicines, such as a small pack of paracetamol, the Dutch go to the drogist (drugstore) or even the supermarket. Medicines on prescription (recept) from the GP only come from the apotheek (pharmacy), where the pharmacist also explains how to take them.",
    },
    intro: {
      words: ["drogist", "apotheek", "recept", "medicijn", "hoek"],
      pills: ["te", "omdat"],
    },
    paragraphs: [
      {
        nl: "Lisa heeft hoofdpijn. Ze loopt naar de drogist om de hoek en koopt daar een doosje paracetamol.",
        en: "Lisa has a headache. She walks to the drugstore around the corner and buys a small box of paracetamol there.",
      },
      {
        nl: "{{Voor paracetamol hoef je niet naar de dokter te gaan.|te}} Je kunt het gewoon bij de drogist of in de supermarkt kopen.",
        en: "For paracetamol you don't need to go to the doctor. You can simply buy it at the drugstore or in the supermarket.",
      },
      {
        nl: "Tom gaat niet naar de drogist. {{Hij moet naar de apotheek, omdat hij een recept van de huisarts heeft.|omdat}}",
        en: "Tom doesn't go to the drugstore. He has to go to the pharmacy, because he has a prescription from the GP.",
      },
      {
        nl: "In de apotheek krijgt hij zijn medicijnen. De apotheker legt uit hoe vaak hij ze moet nemen: twee keer per dag, na het eten.",
        en: "In the pharmacy he gets his medicine. The pharmacist explains how often he has to take it: twice a day, after a meal.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Met een recept van de huisarts ga je naar de ___.”", options: ["apotheek", "drogist", "bakker"], answer: 0 },
      { q: "Which word fits? “Je hoeft niet naar de dokter ___ gaan.”", options: ["te", "om", "voor"], answer: 0 },
      { q: "What does “om de hoek” mean in “de drogist om de hoek”?", options: ["around the corner", "on the hill", "next week"], answer: 0 },
    ],
  },
  {
    id: "burendag",
    title: "Burendag",
    titleEn: "Neighbours' day",
    emoji: "🏘️",
    topic: "People",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Burendag: a day to meet the neighbours",
      text: "Since 2006 the Netherlands has a Burendag (Neighbours' Day) on the fourth Saturday of September, supported by the Oranje Fonds. Streets organise coffee, cake, a barbecue or a clean-up, so that neighbours get to know each other. Joining in is voluntary.",
    },
    intro: {
      words: ["buurman", "buur", "tafel", "taart", "verhaal"],
      pills: ["die", "dat"],
    },
    paragraphs: [
      {
        nl: "Op de vierde zaterdag van september is het Burendag. Tom en Lisa zetten een tafel op straat.",
        en: "On the fourth Saturday of September it is Neighbours' Day. Tom and Lisa put a table in the street.",
      },
      {
        nl: "{{Lisa heeft een taart gebakken, die ze samen met de buren wil eten.|die}} Tom zet koffie voor iedereen.",
        en: "Lisa has baked a cake that she wants to eat together with the neighbours. Tom makes coffee for everyone.",
      },
      {
        nl: "De buurman van nummer acht komt ook. {{Hij vertelt dat hij hier al dertig jaar woont.|dat}} Hij kent alle verhalen van de straat.",
        en: "The neighbour from number eight comes too. He says that he has lived here for thirty years. He knows all the stories of the street.",
      },
      {
        nl: "Aan het eind van de middag kent Tom bijna iedereen. \"Volgend jaar doen we het weer,\" zegt Lisa.",
        en: "At the end of the afternoon Tom knows almost everybody. \"Next year we'll do it again,\" says Lisa.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Lisa heeft een taart gebakken, ___ ze met de buren wil eten.”", options: ["die", "dat", "wie"], answer: 0 },
      { q: "What does “de buurman” mean?", options: ["the (male) neighbour", "the farmer", "the neighbourhood"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Hij vertelt dat hij hier al dertig jaar woont.", "Hij vertelt dat hij woont hier al dertig jaar.", "Hij vertelt dat woont hij hier al dertig jaar."], answer: 0 },
    ],
  },
  {
    id: "code-oranje",
    title: "Code oranje",
    titleEn: "Code orange",
    emoji: "🌬️",
    topic: "Weather",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Code geel, oranje, rood",
      text: "The Dutch weather institute KNMI warns with colours. Code yellow means: be extra careful, especially on the road. Code orange means a big chance of dangerous weather with damage or injuries. Code red is for extreme weather that can disrupt the whole country.",
    },
    intro: {
      words: ["storm", "gevaarlijk", "waaien", "boom", "thuis"],
      pills: ["als", "zou"],
    },
    paragraphs: [
      {
        nl: "Op het nieuws hoort Tom dat het KNMI code oranje geeft. Morgen komt er een zware storm.",
        en: "On the news Tom hears that the KNMI is giving code orange. Tomorrow a heavy storm is coming.",
      },
      {
        nl: "Lisa legt uit wat de kleuren betekenen. Bij code geel moet je extra opletten. Bij code oranje is het weer echt gevaarlijk, en code rood is nog erger.",
        en: "Lisa explains what the colours mean. With code yellow you have to pay extra attention. With code orange the weather is really dangerous, and code red is even worse.",
      },
      {
        nl: "\"{{Als het zo hard waait, fiets ik niet naar mijn werk,|als}}\" zegt Lisa. \"Er kunnen bomen omvallen.\"",
        en: "\"If the wind is that strong, I don't cycle to work,\" says Lisa. \"Trees can fall over.\"",
      },
      {
        nl: "Tom kijkt naar buiten. \"{{Dan zou ik morgen thuis werken,|zou}}\" zegt hij. Lisa vindt dat een goed idee.",
        en: "Tom looks outside. \"Then I would work from home tomorrow,\" he says. Lisa thinks that is a good idea.",
      },
    ],
    quiz: [
      { q: "What does “gevaarlijk” mean in “het weer is echt gevaarlijk”?", options: ["dangerous", "cold", "wet"], answer: 0 },
      { q: "Which word fits? “___ het hard waait, fiets ik niet naar mijn werk.”", options: ["Als", "Dan", "Want"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Dan zou ik morgen thuis werken.", "Dan ik zou morgen thuis werken.", "Dan zou ik morgen werken thuis."], answer: 0 },
    ],
  },
  {
    id: "licht-aan",
    title: "Licht aan!",
    titleEn: "Light on!",
    emoji: "🔦",
    topic: "Cycling",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Bike lights in the dark",
      text: "In the Netherlands a cyclist must have a front light and a rear light on in the dark and when it is hard to see. The front light is white or yellow, the rear light red, and lights fixed to the bike may not flash. Loose clip-on lights are allowed. Without lights you can get a fine.",
    },
    intro: {
      words: ["licht", "donker", "achterlicht", "boete", "lampje"],
      pills: ["imp", "omdat"],
    },
    paragraphs: [
      {
        nl: "In december is het om vijf uur al donker. Tom fietst naar huis, maar zijn achterlicht doet het niet.",
        en: "In December it is already dark at five o'clock. Tom cycles home, but his rear light doesn't work.",
      },
      {
        nl: "Lisa ziet het meteen. \"{{Zet je licht aan!|imp}}\" zegt ze. \"Voor wit of geel, achter rood.\"",
        en: "Lisa sees it at once. \"Turn your light on!\" she says. \"White or yellow at the front, red at the back.\"",
      },
      {
        nl: "{{Zonder licht is fietsen gevaarlijk, omdat auto's je niet goed zien.|omdat}} En de politie kan je een boete geven.",
        en: "Without lights cycling is dangerous, because cars can't see you well. And the police can give you a fine.",
      },
      {
        nl: "Gelukkig heeft Lisa een los lampje in haar tas. Tom klikt het op zijn fiets en ze rijden samen verder.",
        en: "Luckily Lisa has a loose light in her bag. Tom clips it onto his bike and they ride on together.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Zonder licht is fietsen gevaarlijk, ___ auto's je niet goed zien.”", options: ["omdat", "want", "dus"], answer: 0 },
      { q: "What does “een boete” mean in “de politie kan je een boete geven”?", options: ["a fine", "a lamp", "a bicycle"], answer: 0 },
      { q: "Which sentence tells one person to turn the light on?", options: ["Zet je licht aan!", "Zetten je licht aan!", "Je licht aanzet!"], answer: 0 },
    ],
  },
  {
    id: "de-reiger",
    title: "De reiger",
    titleEn: "The heron",
    emoji: "🪶",
    topic: "Animals",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Herons in the city",
      text: "The grey heron (blauwe reiger) is one of the most common big birds in Dutch cities. It hunts along canals and garden ponds, and in some cities herons wait at fish stalls on the market, hoping for a free fish.",
    },
    intro: {
      words: ["reiger", "grijs", "dichtbij", "wild", "dier"],
      pills: ["terwijl", "toen"],
    },
    paragraphs: [
      {
        nl: "Op de markt staat een grote grijze vogel naast de viskraam. Het is een reiger, en hij kijkt heel goed naar de vis.",
        en: "At the market a big grey bird is standing next to the fish stall. It is a heron, and it is watching the fish very closely.",
      },
      {
        nl: "{{Terwijl de verkoper vis schoonmaakt, wacht de reiger rustig.|terwijl}} Hij beweegt bijna niet.",
        en: "While the fishmonger is cleaning fish, the heron waits calmly. It hardly moves.",
      },
      {
        nl: "Tom wil een foto maken, maar Lisa zegt: \"Niet te dichtbij komen. Het is een wild dier.\" {{Toen de verkoper even niet keek, pakte de reiger snel een visje.|toen}}",
        en: "Tom wants to take a photo, but Lisa says: \"Don't come too close. It is a wild animal.\" When the fishmonger wasn't looking for a moment, the heron quickly grabbed a small fish.",
      },
      {
        nl: "Iedereen lacht, ook de verkoper. In Nederlandse steden zie je vaak reigers, vooral bij het water.",
        en: "Everybody laughs, the fishmonger too. In Dutch cities you often see herons, especially near the water.",
      },
    ],
    quiz: [
      { q: "Which word fits? “___ de verkoper even niet keek, pakte de reiger een visje.”", options: ["Toen", "Als", "Dan"], answer: 0 },
      { q: "What does “dichtbij” mean in “niet te dichtbij komen”?", options: ["close", "far away", "quickly"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Terwijl de verkoper vis schoonmaakt, wacht de reiger.", "Terwijl de verkoper schoonmaakt vis, wacht de reiger.", "Terwijl de verkoper vis schoonmaakt, de reiger wacht."], answer: 0 },
    ],
  },
  {
    id: "de-haven-van-rotterdam",
    title: "De haven van Rotterdam",
    titleEn: "The port of Rotterdam",
    emoji: "🚢",
    topic: "Geography",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Europe's biggest port",
      text: "Rotterdam has the largest port in Europe by cargo. In 2025 it handled about 428 million tonnes of goods, including some 14 million containers (counted in TEU, a 20-foot box). Ships from all over the world unload here, and the goods travel on by train, truck and river barge.",
    },
    intro: {
      words: ["haven", "schip", "kraan", "container", "wereld"],
      pills: ["sup", "indirect"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa maken een boottocht door de haven van Rotterdam. Overal zien ze grote schepen en kranen.",
        en: "Tom and Lisa take a boat trip through the port of Rotterdam. Everywhere they see big ships and cranes.",
      },
      {
        nl: "{{Het is de grootste haven van Europa.|sup}} Elke dag komen er schepen uit de hele wereld.",
        en: "It is the biggest port in Europe. Every day ships come from all over the world.",
      },
      {
        nl: "\"{{Weet je hoeveel containers hier per jaar aankomen?|indirect}}\" vraagt Lisa. Tom weet het niet. \"Miljoenen!\" zegt ze.",
        en: "\"Do you know how many containers arrive here every year?\" asks Lisa. Tom doesn't know. \"Millions!\" she says.",
      },
      {
        nl: "Tom kijkt naar een enorm schip vol containers. Misschien zit zijn nieuwe telefoon er ook in, denkt hij.",
        en: "Tom looks at an enormous ship full of containers. Maybe his new phone is in there too, he thinks.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Het is de ___ haven van Europa.”", options: ["grootste", "groter", "groot"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Weet je hoeveel containers hier aankomen?", "Weet je hoeveel containers aankomen hier?", "Weet je hoeveel komen containers hier aan?"], answer: 0 },
      { q: "What does “een kraan” mean in “grote schepen en kranen”?", options: ["a crane", "a bridge", "a lighthouse"], answer: 0 },
    ],
  },
  {
    id: "lekker",
    title: "Lekker!",
    titleEn: "Tasty!",
    emoji: "😋",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Lekker: not only for food",
      text: "Lekker means tasty, but the Dutch use it for almost anything pleasant: lekker weer (nice weather), lekker slapen (sleep well), lekker rustig (nice and quiet). \"Slaap lekker!\" is what you say to someone going to bed.",
    },
    intro: {
      words: ["lekker", "weertje", "slapen", "bed", "fijn"],
      pills: ["als", "imp"],
    },
    paragraphs: [
      {
        nl: "Tom leert steeds meer Nederlandse woorden. Elke dag hoort hij één woord heel vaak: lekker.",
        en: "Tom is learning more and more Dutch words. Every day he hears one word very often: lekker.",
      },
      {
        nl: "Bij het ontbijt zegt Lisa: \"Lekker, die koffie!\" Op straat zegt de buurman: \"Lekker weertje, hè?\"",
        en: "At breakfast Lisa says: \"Nice, this coffee!\" In the street the neighbour says: \"Nice weather, isn't it?\"",
      },
      {
        nl: "{{Als Tom naar bed gaat, zegt Lisa altijd hetzelfde.|als}} \"{{Slaap lekker!|imp}}\"",
        en: "When Tom goes to bed, Lisa always says the same thing. \"Sleep well!\"",
      },
      {
        nl: "\"Dus lekker is niet alleen voor eten?\" vraagt Tom. \"Nee,\" lacht Lisa. \"Alles wat fijn is, kan lekker zijn.\"",
        en: "\"So lekker isn't only for food?\" asks Tom. \"No,\" Lisa laughs. \"Everything that is nice can be lekker.\"",
      },
    ],
    quiz: [
      { q: "What does “Slaap lekker!” mean?", options: ["Sleep well!", "Sleep late!", "Eat well!"], answer: 0 },
      { q: "What does “Lekker weertje, hè?” mean?", options: ["Nice weather, isn't it?", "Tasty food, isn't it?", "Bad weather, isn't it?"], answer: 0 },
      { q: "Which word fits? “___ Tom naar bed gaat, zegt Lisa: Slaap lekker!”", options: ["Als", "Dan", "Of"], answer: 0 },
    ],
  },
  {
    id: "koopavond",
    title: "Koopavond",
    titleEn: "Shopping evening",
    emoji: "🛍️",
    topic: "Shopping",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Koopavond: late shopping once a week",
      text: "Most Dutch towns have a koopavond (shopping evening): one evening a week, usually Thursday or Friday, when the shops in the centre stay open until about 9 p.m. Each town decides this for itself, so the day differs from place to place.",
    },
    intro: {
      words: ["koopavond", "cadeau", "druk", "sjaal", "handig"],
      pills: ["dus", "die"],
    },
    paragraphs: [
      {
        nl: "Het is donderdag. Tom moet nog een cadeau kopen, maar hij werkt tot zes uur.",
        en: "It is Thursday. Tom still has to buy a present, but he works until six o'clock.",
      },
      {
        nl: "\"Geen probleem,\" zegt Lisa. \"{{Vanavond is het koopavond, dus de winkels zijn open tot negen uur.|dus}}\"",
        en: "\"No problem,\" says Lisa. \"Tonight is shopping evening, so the shops are open until nine o'clock.\"",
      },
      {
        nl: "In de stad is het druk. {{Tom vindt een mooie sjaal, die hij voor zijn moeder koopt.|die}}",
        en: "In town it is busy. Tom finds a nice scarf, which he buys for his mother.",
      },
      {
        nl: "Om half negen lopen ze naar huis. \"Een koopavond is echt handig,\" zegt Tom.",
        en: "At half past eight they walk home. \"A shopping evening is really handy,\" says Tom.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Vanavond is het koopavond, ___ de winkels zijn open tot negen uur.”", options: ["dus", "omdat", "als"], answer: 0 },
      { q: "What does “druk” mean in “In de stad is het druk”?", options: ["busy, crowded", "quiet", "cold"], answer: 0 },
      { q: "What time is “half negen”?", options: ["8:30", "9:30", "9:00"], answer: 0 },
    ],
  },
  {
    id: "pindakaas",
    title: "Pindakaas",
    titleEn: "Peanut butter",
    emoji: "🥜",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Why peanut butter is \"peanut cheese\"",
      text: "The Dutch word for peanut butter is pindakaas: \"peanut cheese\". A popular explanation is that a Dutch law reserved the word boter (butter) for real butter. The word itself is older: it goes back to a peanut paste from Suriname. On bread, it is a classic Dutch lunch and breakfast.",
    },
    intro: {
      words: ["pindakaas", "boterham", "pot", "boter", "smeren"],
      pills: ["neg", "modpast"],
    },
    paragraphs: [
      {
        nl: "Lisa smeert pindakaas op haar boterham. Tom kijkt naar de pot. \"Pindakaas? Maar er zit toch geen kaas in?\"",
        en: "Lisa spreads peanut butter on her slice of bread. Tom looks at the jar. \"Peanut cheese? But there is no cheese in it, is there?\"",
      },
      {
        nl: "Lisa lacht. \"{{Nee, er zit geen kaas in.|neg}} Het zijn gewoon pinda's, olie en een beetje zout.\"",
        en: "Lisa laughs. \"No, there is no cheese in it. It is just peanuts, oil and a little salt.\"",
      },
      {
        nl: "Ze vertelt wat ze ooit heeft gelezen. {{Vroeger mocht het geen pindaboter heten:|modpast}} dat woord was alleen voor echte boter.",
        en: "She tells him what she once read. In the past it was not allowed to be called peanut butter: that word was only for real butter.",
      },
      {
        nl: "Tom neemt ook een boterham. \"Pindakaas of pindaboter, het is in ieder geval lekker,\" zegt hij.",
        en: "Tom takes a slice of bread too. \"Peanut cheese or peanut butter, in any case it is tasty,\" he says.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Er zit ___ kaas in de pindakaas.”", options: ["geen", "niet", "nee"], answer: 0 },
      { q: "What does “mocht” mean in “het mocht geen pindaboter heten”?", options: ["was allowed to", "wanted to", "had to"], answer: 0 },
      { q: "What does “smeert” mean in “Lisa smeert pindakaas op haar boterham”?", options: ["spreads", "eats", "buys"], answer: 0 },
    ],
  },
  {
    id: "het-zwemdiploma",
    title: "Het zwemdiploma",
    titleEn: "The swimming diploma",
    emoji: "🏊",
    topic: "People",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Swimming diplomas A, B and C",
      text: "In a country full of water, almost every Dutch child takes swimming lessons, usually from about age 4 or 5. They earn diploma A, then B and C; part of the test is swimming in clothes. With all three, a child can swim safely in a pool and in calm open water.",
    },
    intro: {
      words: ["zwembad", "zwemles", "diploma", "trots", "kleren"],
      pills: ["dat", "modal"],
    },
    paragraphs: [
      {
        nl: "Op zaterdag gaan Tom en Lisa naar het zwembad. Het is daar heel druk, want vandaag is er diplomazwemmen.",
        en: "On Saturday Tom and Lisa go to the swimming pool. It is very busy there, because today is diploma swimming.",
      },
      {
        nl: "Het buurmeisje van zeven doet ook mee. Ze moet een stuk zwemmen met haar kleren aan.",
        en: "The seven-year-old girl next door takes part too. She has to swim a stretch with her clothes on.",
      },
      {
        nl: "{{Lisa legt uit dat bijna alle kinderen in Nederland zwemles krijgen.|dat}} \"Er is hier zoveel water. {{Je moet kunnen zwemmen.|modal}}\"",
        en: "Lisa explains that almost all children in the Netherlands get swimming lessons. \"There is so much water here. You must be able to swim.\"",
      },
      {
        nl: "Na een half uur krijgt het buurmeisje haar eerste diploma. Ze is heel trots. \"Nu nog twee,\" zegt haar vader.",
        en: "After half an hour the girl next door gets her first diploma. She is very proud. \"Two more to go,\" says her father.",
      },
    ],
    quiz: [
      { q: "What does “zwemles” mean?", options: ["swimming lessons", "swimming pool", "swimming costume"], answer: 0 },
      { q: "Which word fits? “Lisa legt uit ___ bijna alle kinderen zwemles krijgen.”", options: ["dat", "wat", "of"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Je moet kunnen zwemmen.", "Je kunnen moet zwemmen.", "Je moet zwemmen kunnen gaan."], answer: 0 },
    ],
  },
  {
    id: "museum-speelklok",
    title: "Museum Speelklok",
    titleEn: "Museum Speelklok",
    emoji: "🎶",
    topic: "Museums",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Museum Speelklok: music without musicians",
      text: "Museum Speelklok in Utrecht is full of self-playing instruments: music boxes, musical clocks and big Dutch street organs. Since 1984 it has been in the Buurkerk, a medieval church. Most instruments still work, and the guides let them play during the tours.",
    },
    intro: {
      words: ["kerk", "muziek", "instrument", "orgel", "zelf"],
      pills: ["vroeger", "sup"],
    },
    paragraphs: [
      {
        nl: "In Utrecht bezoeken Tom en Lisa een museum in een oude kerk. Binnen hoor je overal muziek.",
        en: "In Utrecht Tom and Lisa visit a museum in an old church. Inside you hear music everywhere.",
      },
      {
        nl: "Maar er speelt niemand! De instrumenten spelen zelf: muziekdoosjes, klokken en grote orgels.",
        en: "But nobody is playing! The instruments play by themselves: music boxes, clocks and big organs.",
      },
      {
        nl: "{{Vroeger speelden deze orgels op straat en op de kermis.|vroeger}} Nu staan ze in het museum, en ze doen het nog steeds.",
        en: "In the past these organs played in the street and at the fair. Now they are in the museum, and they still work.",
      },
      {
        nl: "Een gids zet een groot draaiorgel aan. {{Het is het mooiste orgel dat Tom ooit heeft gehoord.|sup}}",
        en: "A guide switches on a big street organ. It is the most beautiful organ Tom has ever heard.",
      },
    ],
    quiz: [
      { q: "What does “zelf” mean in “De instrumenten spelen zelf”?", options: ["by themselves", "loudly", "together"], answer: 0 },
      { q: "Which word fits? “Het is het ___ orgel dat Tom ooit heeft gehoord.”", options: ["mooiste", "mooier", "mooi"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Vroeger speelden deze orgels op straat.", "Vroeger deze orgels speelden op straat.", "Vroeger speelt deze orgels op straat."], answer: 0 },
    ],
  },
  {
    id: "ziek-melden",
    title: "Ziek melden",
    titleEn: "Calling in sick",
    emoji: "🤒",
    topic: "Health",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Calling in sick: what your boss may ask",
      text: "In the Netherlands you call in sick (je ziek melden) with your employer. Under Dutch privacy rules your boss may ask how long you expect to be away, but not what illness you have. That question is for the company doctor (bedrijfsarts).",
    },
    intro: {
      words: ["koorts", "keelpijn", "leidinggevende", "melden", "honing"],
      pills: ["refl", "indirect"],
    },
    paragraphs: [
      {
        nl: "Tom wordt wakker met koorts en keelpijn. Hij kan vandaag niet werken.",
        en: "Tom wakes up with a fever and a sore throat. He cannot work today.",
      },
      {
        nl: "Hij belt zijn leidinggevende. \"{{Ik meld me ziek,|refl}}\" zegt hij. \"Ik voel me echt niet goed.\"",
        en: "He calls his manager. \"I'm calling in sick,\" he says. \"I really don't feel well.\"",
      },
      {
        nl: "{{De leidinggevende vraagt hoe lang Tom denkt dat hij ziek is.|indirect}} Hij vraagt niet wat Tom precies heeft: dat mag een werkgever niet vragen.",
        en: "The manager asks how long Tom thinks he will be ill. He doesn't ask what exactly Tom has: an employer is not allowed to ask that.",
      },
      {
        nl: "Lisa brengt thee met honing. \"Blijf lekker in bed,\" zegt ze. \"Vandaag hoef je niets te doen.\"",
        en: "Lisa brings tea with honey. \"Stay in bed and rest,\" she says. \"Today you don't have to do anything.\"",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Ik meld me ziek.", "Ik meld ziek.", "Ik me meld ziek."], answer: 0 },
      { q: "What does “koorts” mean in “Tom heeft koorts”?", options: ["a fever", "a cough", "a headache"], answer: 0 },
      { q: "Which word fits? “De leidinggevende vraagt ___ lang Tom ziek is.”", options: ["hoe", "wat", "of"], answer: 0 },
    ],
  },
  {
    id: "natuurijs",
    title: "Natuurijs",
    titleEn: "Natural ice",
    emoji: "⛸️",
    topic: "Nature",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Skating on natural ice",
      text: "When it freezes for a few days, the Dutch rush to skate on ditches, lakes and canals. Local ice clubs check the ice and say when it is safe. Ice is often thinner near bridges and where water flows. As a rule of thumb, about 4–5 cm can carry one adult, but tours need much thicker ice.",
    },
    intro: {
      words: ["ijs", "vriezen", "brug", "dun", "ijsclub"],
      pills: ["omdat", "zou"],
    },
    paragraphs: [
      {
        nl: "Het vriest al een week. Op de sloot achter het huis ligt ijs.",
        en: "It has been freezing for a week. There is ice on the ditch behind the house.",
      },
      {
        nl: "Tom wil meteen gaan schaatsen, maar Lisa zegt: \"Wacht even. {{Bij een brug is het ijs vaak dunner, omdat het water daar stroomt.|omdat}}\"",
        en: "Tom wants to go skating at once, but Lisa says: \"Wait a moment. Near a bridge the ice is often thinner, because the water flows there.\"",
      },
      {
        nl: "\"{{Ik zou eerst wachten tot de ijsclub zegt dat het veilig is,|zou}}\" zegt ze.",
        en: "\"I would wait first until the ice club says that it is safe,\" she says.",
      },
      {
        nl: "Twee dagen later is het zover. Het halve dorp staat op het ijs. Tom valt drie keer, maar hij lacht de hele dag.",
        en: "Two days later the moment has come. Half the village is on the ice. Tom falls three times, but he laughs all day.",
      },
    ],
    quiz: [
      { q: "What does “Het vriest” mean?", options: ["It is freezing", "It is raining", "It is windy"], answer: 0 },
      { q: "Which word fits? “Ik ___ eerst wachten.” (I would wait first.)", options: ["zou", "zal", "wil"], answer: 0 },
      { q: "What does “dunner” mean in “het ijs is dunner”?", options: ["thinner", "thicker", "colder"], answer: 0 },
    ],
  },
  {
    id: "het-kerstpakket",
    title: "Het kerstpakket",
    titleEn: "The Christmas hamper",
    emoji: "🎁",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "A kerstpakket from the boss",
      text: "In December many Dutch employers give their staff a kerstpakket: a box or bag with treats, small gifts or a gift card. It is not compulsory, and not everyone gets one (surveys suggest about one in five employees doesn't), but for many it is a fixed part of the season.",
    },
    intro: {
      words: ["kerstpakket", "doos", "kaars", "spel", "allerlei"],
      pills: ["erzijn", "q"],
    },
    paragraphs: [
      {
        nl: "In december krijgt Tom een grote doos van zijn werk. Het is een kerstpakket.",
        en: "In December Tom gets a big box from work. It is a Christmas hamper.",
      },
      {
        nl: "{{Er zijn allerlei dingen in de doos:|erzijn}} chocola, koffie, een kaars en een spel.",
        en: "There are all kinds of things in the box: chocolate, coffee, a candle and a game.",
      },
      {
        nl: "\"{{Krijgt iedereen in Nederland een kerstpakket?|q}}\" vraagt Tom. \"Niet iedereen, maar veel mensen krijgen er een van hun werkgever,\" zegt Lisa.",
        en: "\"Does everybody in the Netherlands get a Christmas hamper?\" asks Tom. \"Not everybody, but many people get one from their employer,\" says Lisa.",
      },
      {
        nl: "Tom pakt alles uit. \"Dit spel spelen we met kerst,\" zegt hij. \"En de chocola eten we nu.\"",
        en: "Tom unpacks everything. \"We'll play this game at Christmas,\" he says. \"And we'll eat the chocolate now.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “___ zijn allerlei dingen in de doos.”", options: ["Er", "Het", "Dat"], answer: 0 },
      { q: "Which question is correct?", options: ["Krijgt iedereen een kerstpakket?", "Krijg iedereen een kerstpakket?", "Krijgen iedereen een kerstpakket?"], answer: 0 },
      { q: "What does “een kaars” mean?", options: ["a candle", "a card", "a cake"], answer: 0 },
    ],
  },
  {
    id: "de-hijsbalk",
    title: "De hijsbalk",
    titleEn: "The hoisting beam",
    emoji: "🏠",
    topic: "Cities",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Why canal houses have a hook on top",
      text: "Old Amsterdam canal houses are narrow and deep, with very steep stairs. At the top of the gable there is often a hoisting beam (hijsbalk) with a hook, once used to lift goods to the attic; today people still use it to move furniture in through the windows. Many of these houses lean forward a little, so that loads do not hit the front wall.",
    },
    intro: {
      words: ["hijsbalk", "trap", "steil", "touw", "gracht"],
      pills: ["sep", "comp"],
    },
    paragraphs: [
      {
        nl: "Lisa verhuist naar een smal huis aan een gracht in Amsterdam. De trap is heel steil en heel smal.",
        en: "Lisa is moving to a narrow house on a canal in Amsterdam. The stairs are very steep and very narrow.",
      },
      {
        nl: "\"Hoe krijgen we de bank naar boven?\" vraagt Tom. Lisa wijst naar de balk met een haak boven aan het huis: een hijsbalk.",
        en: "\"How do we get the sofa upstairs?\" asks Tom. Lisa points at the beam with a hook at the top of the house: a hoisting beam.",
      },
      {
        nl: "{{Met een touw trekken ze de bank omhoog,|sep}} en door het grote raam gaat hij naar binnen.",
        en: "With a rope they pull the sofa up, and it goes in through the big window.",
      },
      {
        nl: "Veel grachtenhuizen hangen een beetje naar voren. {{Zo is het hijsen makkelijker,|comp}} want de bank raakt de muur niet.",
        en: "Many canal houses lean forward a little. That way hoisting is easier, because the sofa doesn't hit the wall.",
      },
    ],
    quiz: [
      { q: "What does “steil” mean in “De trap is heel steil”?", options: ["steep", "wide", "old"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ze trekken de bank omhoog.", "Ze omhoogtrekken de bank.", "Ze trekken omhoog de bank."], answer: 0 },
      { q: "Which word fits? “Zo is het hijsen ___.” (= easier)", options: ["makkelijker", "makkelijk", "makkelijkst"], answer: 0 },
    ],
  },
  {
    id: "de-regenradar",
    title: "De regenradar",
    titleEn: "The rain radar",
    emoji: "🌧️",
    topic: "Weather",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Check the rain radar first",
      text: "In the Netherlands it rains on about half of all days (around 192–197 days a year, says the KNMI), usually in short showers. So before they get on the bike, many Dutch people first check a rain radar app to see when the next shower comes and goes.",
    },
    intro: {
      words: ["regenradar", "bui", "lucht", "droog", "precies"],
      pills: ["te", "als"],
    },
    paragraphs: [
      {
        nl: "Tom wil naar de markt fietsen, maar de lucht is grijs.",
        en: "Tom wants to cycle to the market, but the sky is grey.",
      },
      {
        nl: "Lisa pakt haar telefoon en kijkt naar de regenradar. {{Over tien minuten begint het te regenen.|te}}",
        en: "Lisa takes her phone and looks at the rain radar. In ten minutes it will start to rain.",
      },
      {
        nl: "\"De bui duurt maar een half uur,\" zegt Lisa. \"{{Als we daarna gaan, blijven we droog.|als}}\"",
        en: "\"The shower only lasts half an hour,\" says Lisa. \"If we go after that, we'll stay dry.\"",
      },
      {
        nl: "Ze drinken eerst koffie. Precies om half twaalf schijnt de zon weer, en ze fietsen samen naar de markt.",
        en: "First they drink coffee. At exactly half past eleven the sun shines again, and they cycle to the market together.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Over tien minuten begint het ___ regenen.”", options: ["te", "om", "voor"], answer: 0 },
      { q: "What does “de bui” mean in “De bui duurt maar een half uur”?", options: ["the shower (of rain)", "the wind", "the cloud"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Als we daarna gaan, blijven we droog.", "Als we daarna gaan, we blijven droog.", "Als we gaan daarna, blijven we droog."], answer: 0 },
    ],
  },
  {
    id: "de-woonboot",
    title: "De woonboot",
    titleEn: "The houseboat",
    emoji: "🛥️",
    topic: "Cities",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Living on the water",
      text: "Amsterdam has roughly 2,500 houseboats, along the canals and in other parts of the city. They are connected to water, electricity and (since 2005) the sewer. The city does not add new moorings, so a houseboat with a permit is rare and expensive.",
    },
    intro: {
      words: ["woonboot", "bezoek", "langs", "vergunning", "plek"],
      pills: ["terwijl", "erzijn"],
    },
    paragraphs: [
      {
        nl: "Een collega van Tom woont op een woonboot aan een gracht. Op zondag gaan Tom en Lisa bij hem op bezoek.",
        en: "A colleague of Tom's lives on a houseboat on a canal. On Sunday Tom and Lisa go to visit him.",
      },
      {
        nl: "{{Terwijl ze koffie drinken, vaart er een rondvaartboot langs.|terwijl}} Het hele huis beweegt een beetje.",
        en: "While they are drinking coffee, a canal tour boat sails past. The whole house moves a little.",
      },
      {
        nl: "\"{{Er zijn in Amsterdam meer dan tweeduizend woonboten,|erzijn}}\" vertelt de collega. \"Maar nieuwe plekken komen er bijna niet bij.\"",
        en: "\"There are more than two thousand houseboats in Amsterdam,\" the colleague says. \"But hardly any new spots are added.\"",
      },
      {
        nl: "\"Je hebt een vergunning nodig, en de stad geeft geen nieuwe meer. Daarom is een woonboot hier heel duur.\"",
        en: "\"You need a permit, and the city doesn't give out new ones any more. That is why a houseboat is very expensive here.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “___ zijn in Amsterdam meer dan tweeduizend woonboten.”", options: ["Er", "Het", "Die"], answer: 0 },
      { q: "What does “een vergunning” mean?", options: ["a permit", "a rope", "a neighbour"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Terwijl ze koffie drinken, vaart er een boot langs.", "Terwijl ze drinken koffie, vaart er een boot langs.", "Terwijl ze koffie drinken, er vaart een boot langs."], answer: 0 },
    ],
  },
  {
    id: "de-zeehondenpup",
    title: "De zeehondenpup",
    titleEn: "The seal pup",
    emoji: "🦭",
    topic: "Animals",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "A crying seal pup: keep your distance",
      text: "Seal pups on Dutch beaches are often not abandoned: the mother leaves them for hours to go hunting. If people come close, she may not dare to come back. Seal centres advise staying at least 30 metres away, keeping dogs on a lead and calling a seal centre or animal ambulance instead of touching the pup.",
    },
    intro: {
      words: ["pup", "huilen", "aanraken", "jagen", "verrekijker"],
      pills: ["dat", "als"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa wandelen op het strand. Ineens zien ze een kleine zeehond in het zand. Het is een pup.",
        en: "Tom and Lisa are walking on the beach. Suddenly they see a small seal in the sand. It is a pup.",
      },
      {
        nl: "De pup huilt. Tom wil hem meteen helpen, maar Lisa zegt: \"Niet aanraken!\" {{Ze weet dat een moeder haar pup vaak alleen laat om te jagen.|dat}}",
        en: "The pup is crying. Tom wants to help it at once, but Lisa says: \"Don't touch it!\" She knows that a mother often leaves her pup alone to go hunting.",
      },
      {
        nl: "\"{{Als er mensen dichtbij staan, komt de moeder niet terug,|als}}\" legt ze uit. Ze lopen ver weg en kijken met een verrekijker.",
        en: "\"If people are standing close by, the mother doesn't come back,\" she explains. They walk far away and watch with binoculars.",
      },
      {
        nl: "Een uur later zwemt er een grote zeehond naar het strand. De moeder is terug! Tom is blij dat hij niets heeft gedaan.",
        en: "An hour later a big seal swims to the beach. The mother is back! Tom is glad that he didn't do anything.",
      },
    ],
    quiz: [
      { q: "What does “Niet aanraken!” mean?", options: ["Don't touch!", "Don't come back!", "Don't cry!"], answer: 0 },
      { q: "Which word fits? “___ er mensen dichtbij staan, komt de moeder niet terug.”", options: ["Als", "Toen", "Of"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ze weet dat de moeder vaak gaat jagen.", "Ze weet dat de moeder gaat vaak jagen.", "Ze weet dat gaat de moeder vaak jagen."], answer: 0 },
    ],
  },
  {
    id: "de-kringloopwinkel",
    title: "De kringloopwinkel",
    titleEn: "The second-hand shop",
    emoji: "♻️",
    topic: "Shopping",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The kringloopwinkel",
      text: "Most Dutch towns have a kringloopwinkel: a big second-hand shop where people bring furniture, books, dishes and clothes they no longer need, and others buy them cheaply. Many are run by local organisations, often with volunteers, and they help to throw less away.",
    },
    intro: {
      words: ["kringloopwinkel", "tweedehands", "meubel", "kast", "goedkoop"],
      pills: ["comp", "perf"],
    },
    paragraphs: [
      {
        nl: "Lisa heeft een nieuw huis, maar nog weinig meubels. Ze gaat met Tom naar de kringloopwinkel.",
        en: "Lisa has a new house, but still few pieces of furniture. She goes to the second-hand shop with Tom.",
      },
      {
        nl: "Daar staan tweedehands stoelen, kasten, borden en boeken. Bijna alles is goedkoop.",
        en: "There are second-hand chairs, cupboards, plates and books. Almost everything is cheap.",
      },
      {
        nl: "Lisa vindt een oude kast. {{Een tweedehands kast is veel goedkoper dan een nieuwe,|comp}} en deze is nog heel mooi.",
        en: "Lisa finds an old cupboard. A second-hand cupboard is much cheaper than a new one, and this one is still very nice.",
      },
      {
        nl: "{{Tom heeft een lamp voor vijf euro gekocht.|perf}} \"Zo gooien we minder weg,\" zegt Lisa tevreden.",
        en: "Tom has bought a lamp for five euros. \"This way we throw less away,\" says Lisa, pleased.",
      },
    ],
    quiz: [
      { q: "What does “tweedehands” mean?", options: ["second-hand", "handmade", "two for one"], answer: 0 },
      { q: "Which word fits? “Een tweedehands kast is veel ___ dan een nieuwe.”", options: ["goedkoper", "goedkoop", "goedkoopst"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Tom heeft een lamp gekocht.", "Tom heeft een lamp kopen.", "Tom is een lamp gekocht."], answer: 0 },
    ],
  },
  {
    id: "een-tweede-slot",
    title: "Een tweede slot",
    titleEn: "A second lock",
    emoji: "🔒",
    topic: "Cycling",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Bike theft: lock it twice",
      text: "In 2024 people in the Netherlands reported about 86,000 stolen bikes to the police (CBS), and the real number is higher because many thefts are never reported. Very few stolen bikes come back. That is why many Dutch cyclists use two locks and chain the bike to a rack.",
    },
    intro: {
      words: ["slot", "rek", "stelen", "dief", "vastzetten"],
      pills: ["modal", "omdat"],
    },
    paragraphs: [
      {
        nl: "Tom heeft een nieuwe fiets gekocht. Hij zet hem bij het station neer, met één slot.",
        en: "Tom has bought a new bike. He leaves it at the station, with one lock.",
      },
      {
        nl: "Lisa schudt haar hoofd. \"{{Je moet je fiets altijd aan een rek vastzetten,|modal}}\" zegt ze. \"En gebruik ook een tweede slot.\"",
        en: "Lisa shakes her head. \"You must always lock your bike to a rack,\" she says. \"And use a second lock too.\"",
      },
      {
        nl: "Elk jaar worden er in Nederland tienduizenden fietsen gestolen. {{Een dief neemt liever een fiets met één slot, omdat dat sneller gaat.|omdat}}",
        en: "Every year tens of thousands of bikes are stolen in the Netherlands. A thief would rather take a bike with one lock, because that is quicker.",
      },
      {
        nl: "Tom koopt meteen een tweede slot. \"Duur,\" zegt hij, \"maar goedkoper dan een nieuwe fiets.\"",
        en: "Tom buys a second lock at once. \"Expensive,\" he says, \"but cheaper than a new bike.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Een dief neemt liever een fiets met één slot, ___ dat sneller gaat.”", options: ["omdat", "dus", "maar"], answer: 0 },
      { q: "What does “gestolen” mean in “fietsen worden gestolen”?", options: ["stolen", "broken", "sold"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Je moet je fiets altijd vastzetten.", "Je moet altijd vastzetten je fiets.", "Je moet je fiets altijd zetten vast."], answer: 0 },
    ],
  },
  {
    id: "de-rijn-bij-lobith",
    title: "De Rijn bij Lobith",
    titleEn: "The Rhine at Lobith",
    emoji: "🌊",
    topic: "Water",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Lobith: where the Rhine comes in",
      text: "The Rhine enters the Netherlands at Lobith, near the German border. The water level measured there is in the news whenever the rivers are high. Above about 12 metres above NAP the rivers spread over their floodplains (uiterwaarden). In 1995 the water rose so high that around 250,000 people had to leave their homes.",
    },
    intro: {
      words: ["rivier", "grens", "meten", "stijgen", "uiterwaard"],
      pills: ["indirect", "toen"],
    },
    paragraphs: [
      {
        nl: "Op het nieuws hoort Tom vaak hetzelfde woord: Lobith. Lisa legt uit dat de Rijn daar Nederland binnenkomt, vlak bij de grens met Duitsland.",
        en: "On the news Tom often hears the same word: Lobith. Lisa explains that the Rhine enters the Netherlands there, close to the border with Germany.",
      },
      {
        nl: "{{Bij Lobith meten ze hoe hoog het water in de rivier is.|indirect}} Na veel regen in Duitsland en Zwitserland stijgt het water snel.",
        en: "At Lobith they measure how high the water in the river is. After a lot of rain in Germany and Switzerland the water rises fast.",
      },
      {
        nl: "\"Boven de twaalf meter staan de uiterwaarden onder water,\" zegt Lisa. \"{{Toen het water ruim dertig jaar geleden heel hoog was, moesten veel mensen hun huis uit.|toen}}\"",
        en: "\"Above twelve metres the floodplains are under water,\" says Lisa. \"When the water was very high over thirty years ago, many people had to leave their homes.\"",
      },
      {
        nl: "Tom kijkt naar het nieuws. Vandaag is de rivier gelukkig rustig.",
        en: "Tom watches the news. Luckily, the river is calm today.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Bij Lobith meten ze ___ hoog het water is.”", options: ["hoe", "wat", "of"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Toen het water hoog was, moesten mensen weg.", "Toen het water was hoog, moesten mensen weg.", "Toen het water hoog was, mensen moesten weg."], answer: 0 },
      { q: "What does “binnenkomen” mean in “de Rijn komt Nederland binnen”?", options: ["to come in, to enter", "to go out", "to flow back"], answer: 0 },
    ],
  },
  {
    id: "de-agenda",
    title: "De agenda",
    titleEn: "The diary",
    emoji: "📅",
    topic: "People",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Everything in the agenda",
      text: "Many Dutch people plan their free time as carefully as their work: a coffee with a friend can easily be planned two or three weeks ahead in the agenda (diary). Dropping by unannounced is not very common. It is not unfriendly; it is about being reliable.",
    },
    intro: {
      words: ["agenda", "afspreken", "verbaasd", "zomaar", "verwachten"],
      pills: ["zullen", "mening"],
    },
    paragraphs: [
      {
        nl: "Tom wil koffie drinken met een collega. \"Heb je morgen tijd?\" vraagt hij.",
        en: "Tom wants to have coffee with a colleague. \"Do you have time tomorrow?\" he asks.",
      },
      {
        nl: "De collega kijkt in de agenda op haar telefoon. \"Morgen niet, en volgende week ook niet. {{Zullen we over twee weken afspreken?|zullen}}\"",
        en: "The colleague looks at the diary on her phone. \"Not tomorrow, and not next week either. Shall we meet in two weeks?\"",
      },
      {
        nl: "Tom is verbaasd. Lisa legt uit dat veel Nederlanders ook hun vrije tijd plannen. Zomaar bij iemand op bezoek gaan, dat doen ze niet vaak.",
        en: "Tom is surprised. Lisa explains that many Dutch people plan their free time too. Just dropping in on someone is something they don't often do.",
      },
      {
        nl: "\"{{Ik vind het eigenlijk wel handig,|mening}}\" zegt Tom later. \"Dan weet je precies wat je kunt verwachten.\"",
        en: "\"Actually, I think it's quite handy,\" Tom says later. \"Then you know exactly what to expect.\"",
      },
    ],
    quiz: [
      { q: "What does “Zullen we afspreken?” mean?", options: ["Shall we meet up?", "Do we have to meet?", "Did we meet?"], answer: 0 },
      { q: "Which word fits? “Ik ___ het eigenlijk wel handig.”", options: ["vind", "denk", "weet"], answer: 0 },
      { q: "What does “zomaar” mean in “zomaar op bezoek gaan”?", options: ["just like that, unannounced", "often", "together"], answer: 0 },
    ],
  },
  {
    id: "de-markthal",
    title: "De Markthal",
    titleEn: "The Market Hall",
    emoji: "🌈",
    topic: "Cities",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Rotterdam's Markthal: a market under an arch",
      text: "The Markthal in Rotterdam, opened in 2014, is a covered food market inside a huge horseshoe-shaped arch. The arch itself contains some 228 apartments. Its ceiling is covered by a giant artwork of fruit, vegetables and flowers of about 11,000 square metres, roughly the size of two football pitches.",
    },
    intro: {
      words: ["boog", "markt", "appartement", "plafond", "voetbalveld"],
      pills: ["erzijn", "comp"],
    },
    paragraphs: [
      {
        nl: "In Rotterdam staat een gebouw dat op een enorme boog lijkt. Het is de Markthal.",
        en: "In Rotterdam there is a building that looks like an enormous arch. It is the Market Hall.",
      },
      {
        nl: "Binnen is een overdekte markt met kaas, vis, brood en fruit. {{Er zijn ook ruim tweehonderd appartementen in de boog.|erzijn}}",
        en: "Inside is a covered market with cheese, fish, bread and fruit. There are also over two hundred apartments in the arch.",
      },
      {
        nl: "Tom kijkt omhoog. Het hele plafond is een kleurrijk kunstwerk van groenten, fruit en bloemen. {{Het is groter dan een voetbalveld.|comp}}",
        en: "Tom looks up. The whole ceiling is a colourful work of art of vegetables, fruit and flowers. It is bigger than a football pitch.",
      },
      {
        nl: "Lisa koopt een warme stroopwafel. \"Wonen boven de markt,\" zegt Tom. \"Dan ruik je elke ochtend vers brood!\"",
        en: "Lisa buys a warm stroopwafel. \"Living above the market,\" says Tom. \"Then you smell fresh bread every morning!\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “___ zijn ruim tweehonderd appartementen in de boog.”", options: ["Er", "Het", "Dat"], answer: 0 },
      { q: "Which word fits? “Het plafond is groter ___ een voetbalveld.”", options: ["dan", "als", "of"], answer: 0 },
      { q: "What does “een boog” mean?", options: ["an arch", "a tower", "a bridge"], answer: 0 },
    ],
  },
  {
    id: "de-kortste-dag",
    title: "De kortste dag",
    titleEn: "The shortest day",
    emoji: "🕯️",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The shortest day of the year",
      text: "Around 21 December the middle of the Netherlands gets only about 7 hours and 43 minutes of daylight. Oddly, the earliest sunset is already around 12–13 December, while the latest sunrise only comes around 29–30 December (KNMI). The Dutch call this time \"de donkere dagen voor kerst\": the dark days before Christmas.",
    },
    intro: {
      words: ["kort", "licht", "lang", "ochtend", "aansteken"],
      pills: ["sup", "comp"],
    },
    paragraphs: [
      {
        nl: "{{Op eenentwintig december is het de kortste dag van het jaar.|sup}} Het is nog geen acht uur licht.",
        en: "On the twenty-first of December it is the shortest day of the year. It is light for less than eight hours.",
      },
      {
        nl: "Tom gaat in het donker naar zijn werk en komt in het donker weer thuis. \"Wat een lange nacht,\" zucht hij.",
        en: "Tom goes to work in the dark and comes home in the dark again. \"What a long night,\" he sighs.",
      },
      {
        nl: "Lisa heeft goed nieuws. {{Na vandaag worden de dagen weer langer.|comp}} Maar in de ochtend blijft het tot eind december nog donker.",
        en: "Lisa has good news. After today the days get longer again. But in the morning it stays dark until the end of December.",
      },
      {
        nl: "Tom steekt een kaars aan. \"Dan maken we het zelf gezellig,\" zegt hij.",
        en: "Tom lights a candle. \"Then we'll make it cosy ourselves,\" he says.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Het is de ___ dag van het jaar.”", options: ["kortste", "korter", "kort"], answer: 0 },
      { q: "Which word fits? “Na vandaag worden de dagen weer ___.”", options: ["langer", "lang", "langst"], answer: 0 },
      { q: "What does “steekt een kaars aan” mean?", options: ["lights a candle", "buys a candle", "blows out a candle"], answer: 0 },
    ],
  },
  {
    id: "tot-zo",
    title: "Tot zo!",
    titleEn: "See you in a bit!",
    emoji: "👋",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Tot zo, tot straks, doei",
      text: "Dutch goodbyes tell you when you will meet again: \"tot zo\" means in a few minutes, \"tot straks\" later today, \"tot morgen\" tomorrow. \"Doei\" is the everyday bye among friends; \"tot ziens\" is a little more formal.",
    },
    intro: {
      words: ["straks", "verschil", "doei", "weggaan", "minuut"],
      pills: ["indirect", "als"],
    },
    paragraphs: [
      {
        nl: "Tom gaat even naar de supermarkt. \"Tot zo!\" roept Lisa.",
        en: "Tom pops out to the supermarket. \"See you in a bit!\" Lisa calls.",
      },
      {
        nl: "Bij de deur zegt de buurman: \"Tot morgen!\" En bij de kassa zegt de verkoper: \"Fijne dag nog!\"",
        en: "At the door the neighbour says: \"See you tomorrow!\" And at the till the shop assistant says: \"Have a nice day!\"",
      },
      {
        nl: "Thuis vraagt Tom: \"{{Kun je uitleggen wat het verschil is?|indirect}}\" Lisa lacht. \"Tot zo is over een paar minuten. Tot straks is later vandaag.\"",
        en: "At home Tom asks: \"Can you explain what the difference is?\" Lisa laughs. \"Tot zo is in a few minutes. Tot straks is later today.\"",
      },
      {
        nl: "\"{{En als je weggaat, zeg je gewoon doei.|als}}\" Tom pakt zijn jas. \"Doei!\" zegt hij, en hij gaat naar de sportschool.",
        en: "\"And when you leave, you just say doei.\" Tom takes his coat. \"Bye!\" he says, and he goes to the gym.",
      },
    ],
    quiz: [
      { q: "What does “Tot zo!” mean?", options: ["See you in a bit!", "See you tomorrow!", "See you next week!"], answer: 0 },
      { q: "Which word fits? “Kun je uitleggen ___ het verschil is?”", options: ["wat", "dat", "of"], answer: 0 },
      { q: "What does “Doei!” mean?", options: ["Bye!", "Thanks!", "Sorry!"], answer: 0 },
    ],
  },
  {
    id: "de-bever",
    title: "De bever",
    titleEn: "The beaver",
    emoji: "🦫",
    topic: "Nature",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Beavers back in the Biesbosch",
      text: "The beaver had disappeared from the Netherlands by the 19th century. From 1988 a few dozen beavers from the river Elbe were released in the Biesbosch, a large freshwater tidal area of creeks, reeds and willow woods. Today hundreds of beavers live along the Dutch rivers again; you mostly see their pencil-shaped tree stumps.",
    },
    intro: {
      words: ["bever", "kano", "riet", "potlood", "verdwijnen"],
      pills: ["perf", "omdat"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa varen met een kano door de Biesbosch. Overal zien ze water, riet en bos.",
        en: "Tom and Lisa paddle a canoe through the Biesbosch. Everywhere they see water, reeds and woods.",
      },
      {
        nl: "Lisa wijst naar een boom met een punt, net een potlood. \"{{Hier heeft een bever gewerkt,|perf}}\" zegt ze.",
        en: "Lisa points at a tree with a point, just like a pencil. \"A beaver has been working here,\" she says.",
      },
      {
        nl: "{{Bijna veertig jaar geleden zijn hier bevers teruggezet, omdat ze in Nederland verdwenen waren.|omdat}}",
        en: "Almost forty years ago beavers were put back here, because they had disappeared from the Netherlands.",
      },
      {
        nl: "Nu leven er weer honderden bevers langs de rivieren. Tom ziet er niet één, maar hij maakt wel een foto van de boom.",
        en: "Now hundreds of beavers live along the rivers again. Tom doesn't see a single one, but he does take a photo of the tree.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Hier heeft een bever gewerkt.", "Hier is een bever gewerkt.", "Hier heeft een bever werken."], answer: 0 },
      { q: "Which word fits? “Ze zijn teruggezet, ___ ze verdwenen waren.”", options: ["omdat", "dus", "maar"], answer: 0 },
      { q: "What does “een bever” mean?", options: ["a beaver", "a heron", "a fox"], answer: 0 },
    ],
  },
  {
    id: "bij-de-tandarts",
    title: "Bij de tandarts",
    titleEn: "At the dentist's",
    emoji: "🦷",
    topic: "Health",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The dentist and your insurance",
      text: "In the Netherlands dental care for children under 18 is largely paid by the basic health insurance (basisverzekering). For adults it is not: since 2006 normal check-ups and fillings for over-18s are only covered if you take out extra dental insurance (aanvullende verzekering).",
    },
    intro: {
      words: ["tandarts", "kiespijn", "gaatje", "verzekering", "poetsen"],
      pills: ["toen", "zou"],
    },
    paragraphs: [
      {
        nl: "Tom heeft al een week kiespijn. Hij belt de tandarts en mag morgen komen.",
        en: "Tom has had toothache for a week. He calls the dentist and can come tomorrow.",
      },
      {
        nl: "{{Toen de tandarts in zijn mond keek, vond ze een gaatje.|toen}} Ze maakt het meteen dicht.",
        en: "When the dentist looked in his mouth, she found a cavity. She fills it straight away.",
      },
      {
        nl: "Thuis krijgt Tom de rekening. Hij schrikt: de verzekering betaalt niets. Lisa legt uit dat de tandarts voor volwassenen niet in de basisverzekering zit.",
        en: "At home Tom gets the bill. He gets a shock: the insurance pays nothing. Lisa explains that the dentist for adults is not in the basic insurance.",
      },
      {
        nl: "\"{{Ik zou volgend jaar een aanvullende verzekering nemen,|zou}}\" zegt ze. Tom knikt. Hij poetst nu elke dag twee keer zijn tanden.",
        en: "\"I would take extra insurance next year,\" she says. Tom nods. He now brushes his teeth twice every day.",
      },
    ],
    quiz: [
      { q: "What does “kiespijn” mean?", options: ["toothache", "earache", "back pain"], answer: 0 },
      { q: "Which word fits? “___ de tandarts in zijn mond keek, vond ze een gaatje.”", options: ["Toen", "Als", "Dan"], answer: 0 },
      { q: "What does “een aanvullende verzekering” mean?", options: ["extra insurance", "basic insurance", "a dental check-up"], answer: 0 },
    ],
  },
  {
    id: "wilde-zwijnen",
    title: "Wilde zwijnen",
    titleEn: "Wild boars",
    emoji: "🐗",
    topic: "Nature",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Veluwe: forests, heath and wild boars",
      text: "The Veluwe in Gelderland, about 1,000 km², is the largest nature area in the Netherlands. Its hills are push moraines from an ice age some 150,000 years ago. Between the forests and the purple heath live red deer and wild boars; walkers often meet them on the paths at dusk.",
    },
    intro: {
      words: ["natuurgebied", "heide", "heuvel", "ijstijd", "zwijn"],
      pills: ["sup", "dat"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa wandelen op de Veluwe. {{Het is het grootste natuurgebied van Nederland.|sup}}",
        en: "Tom and Lisa are walking on the Veluwe. It is the largest nature area in the Netherlands.",
      },
      {
        nl: "Er zijn bossen, heide en lage heuvels. {{Lisa vertelt dat de heuvels heel oud zijn: ze komen uit de ijstijd.|dat}}",
        en: "There are forests, heath and low hills. Lisa tells him that the hills are very old: they come from the ice age.",
      },
      {
        nl: "Ineens hoort Tom iets tussen de bomen. Een groep wilde zwijnen loopt over het pad!",
        en: "Suddenly Tom hears something between the trees. A group of wild boars walks across the path!",
      },
      {
        nl: "Ze blijven stil staan tot de dieren weg zijn. \"Dit vergeet ik nooit,\" fluistert Tom.",
        en: "They stand still until the animals have gone. \"I'll never forget this,\" Tom whispers.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Het is het ___ natuurgebied van Nederland.”", options: ["grootste", "groter", "groot"], answer: 0 },
      { q: "What does “wilde zwijnen” mean?", options: ["wild boars", "wild horses", "red deer"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa vertelt dat de heuvels heel oud zijn.", "Lisa vertelt dat de heuvels zijn heel oud.", "Lisa vertelt dat zijn de heuvels heel oud."], answer: 0 },
    ],
  },
  {
    id: "de-kerststol",
    title: "De kerststol",
    titleEn: "The Christmas stollen",
    emoji: "🍞",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Kerststol for Christmas breakfast",
      text: "A kerststol is a sweet oval Christmas bread with raisins, currants and candied peel, and a roll of almond paste (amandelspijs) in the middle. It is dusted with powdered sugar and often eaten in slices at Christmas breakfast. Around Easter the same bread is called paasstol.",
    },
    intro: {
      words: ["kerststol", "krent", "amandelspijs", "plak", "zoet"],
      pills: ["perf", "imp"],
    },
    paragraphs: [
      {
        nl: "Op Eerste Kerstdag staat er een kerststol op de ontbijttafel. Het is een zoet brood met rozijnen en krenten.",
        en: "On Christmas Day there is a Christmas stollen on the breakfast table. It is a sweet bread with raisins and currants.",
      },
      {
        nl: "In het midden zit een lange rol amandelspijs. Er ligt poedersuiker op, net sneeuw.",
        en: "In the middle there is a long roll of almond paste. There is powdered sugar on top, just like snow.",
      },
      {
        nl: "{{Lisa heeft de stol gisteren bij de bakker gekocht.|perf}} Tom neemt een plak. \"Lekker!\" zegt hij.",
        en: "Lisa bought the stollen at the baker's yesterday. Tom takes a slice. \"Delicious!\" he says.",
      },
      {
        nl: "\"{{Neem er nog een!|imp}}\" zegt Lisa. \"Met Pasen eten we bijna hetzelfde brood. Dan heet het paasstol.\"",
        en: "\"Have another one!\" says Lisa. \"At Easter we eat almost the same bread. Then it is called paasstol.\"",
      },
    ],
    quiz: [
      { q: "What does “amandelspijs” mean?", options: ["almond paste", "raisins", "powdered sugar"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa heeft de stol gekocht.", "Lisa is de stol gekocht.", "Lisa heeft de stol kopen."], answer: 0 },
      { q: "What does “Neem er nog een!” mean?", options: ["Have another one!", "Don't take one!", "Take it away!"], answer: 0 },
    ],
  },
  {
    id: "dichte-mist",
    title: "Dichte mist",
    titleEn: "Thick fog",
    emoji: "🌫️",
    topic: "Weather",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Dichte mist: less than 200 metres",
      text: "In autumn and winter thick fog is common in the Netherlands. The KNMI calls fog \"dicht\" when you can see less than 200 metres, and often gives code yellow for it: drive slower and keep more distance. Front fog lights go on below 200 metres of visibility, rear fog lights only below 50 metres.",
    },
    intro: {
      words: ["mist", "dicht", "overkant", "langzaam", "zicht"],
      pills: ["als", "comp"],
    },
    paragraphs: [
      {
        nl: "Op een koude ochtend in december is alles wit. Er hangt dichte mist.",
        en: "On a cold morning in December everything is white. There is thick fog.",
      },
      {
        nl: "Tom kan de overkant van de straat bijna niet zien. Op de radio waarschuwt het KNMI: code geel.",
        en: "Tom can hardly see the other side of the street. On the radio the KNMI gives a warning: code yellow.",
      },
      {
        nl: "\"{{Als het zicht zo slecht is, moet je langzaam rijden,|als}}\" zegt Lisa. {{Ze fietst langzamer dan normaal, met haar licht aan.|comp}}",
        en: "\"If the visibility is this bad, you have to ride slowly,\" says Lisa. She cycles more slowly than usual, with her light on.",
      },
      {
        nl: "Om elf uur is de mist weg. De zon schijnt, en de bomen zijn wit van de rijp.",
        en: "At eleven o'clock the fog is gone. The sun shines, and the trees are white with frost.",
      },
    ],
    quiz: [
      { q: "What does “dichte mist” mean?", options: ["thick fog", "heavy rain", "black ice"], answer: 0 },
      { q: "Which word fits? “Lisa fietst ___ dan normaal.” (= more slowly)", options: ["langzamer", "langzaam", "langzaamst"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Als het zicht slecht is, moet je langzaam rijden.", "Als het zicht slecht is, je moet langzaam rijden.", "Als het zicht is slecht, moet je langzaam rijden."], answer: 0 },
    ],
  },
  {
    id: "goede-voornemens",
    title: "Goede voornemens",
    titleEn: "Good resolutions",
    emoji: "📝",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "New Year's resolutions",
      text: "Around New Year many Dutch people make goede voornemens (resolutions). In a 2025 survey (Hart van Nederland panel) about a third said they had some; losing weight and exercising more were the favourites. Only about a quarter of those who had resolutions the year before said they had (partly) kept them.",
    },
    intro: {
      words: ["voornemen", "sporten", "snoepen", "volhouden", "onderzoek"],
      pills: ["indirect", "wens"],
    },
    paragraphs: [
      {
        nl: "Het is bijna oud en nieuw. {{Lisa vraagt Tom of hij goede voornemens heeft.|indirect}}",
        en: "It is almost New Year's Eve. Lisa asks Tom whether he has any good resolutions.",
      },
      {
        nl: "\"{{Ik hoop dat ik volgend jaar meer ga sporten,|wens}}\" zegt Tom. \"En dat ik minder ga snoepen.\"",
        en: "\"I hope that I'll exercise more next year,\" says Tom. \"And that I'll eat fewer sweets.\"",
      },
      {
        nl: "Lisa lacht. Volgens een onderzoek heeft ongeveer een derde van de Nederlanders goede voornemens. Maar weinig mensen houden ze het hele jaar vol.",
        en: "Lisa laughs. According to a survey, about a third of Dutch people have good resolutions. But few people keep them up all year.",
      },
      {
        nl: "\"Dan begin ik gewoon klein,\" zegt Tom. \"Elke dag tien minuten wandelen. Dat kan ik wel volhouden.\"",
        en: "\"Then I'll just start small,\" says Tom. \"Ten minutes of walking every day. I can keep that up.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Lisa vraagt ___ hij goede voornemens heeft.”", options: ["of", "dat", "wat"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ik hoop dat ik meer ga sporten.", "Ik hoop dat ik ga meer sporten.", "Ik hoop dat ga ik meer sporten."], answer: 0 },
      { q: "What does “volhouden” mean in “Dat kan ik wel volhouden”?", options: ["to keep it up", "to give up", "to begin"], answer: 0 },
    ],
  },
  {
    id: "zelf-scannen",
    title: "Zelf scannen",
    titleEn: "Scanning yourself",
    emoji: "🛒",
    topic: "Shopping",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Self-scanning and the spot check",
      text: "In many Dutch supermarkets you can scan your own shopping with a hand scanner or at a self-checkout. Now and then the system asks for a spot check (steekproef): a staff member scans a few items again. Supermarkets call it random, but consumer programmes report that it is not always pure chance.",
    },
    intro: {
      words: ["scanner", "boodschappen", "controle", "medewerker", "kloppen"],
      pills: ["terwijl", "perf"],
    },
    paragraphs: [
      {
        nl: "In de supermarkt pakt Tom een scanner. {{Terwijl hij boodschappen doet, scant hij alles zelf.|terwijl}}",
        en: "In the supermarket Tom takes a scanner. While he does the shopping, he scans everything himself.",
      },
      {
        nl: "Bij de uitgang wil hij betalen. Maar dan staat er op het scherm: controle.",
        en: "At the exit he wants to pay. But then the screen says: check.",
      },
      {
        nl: "Een medewerker komt naar hem toe en scant een paar producten opnieuw. Tom is een beetje nerveus.",
        en: "A staff member comes over to him and scans a few products again. Tom is a bit nervous.",
      },
      {
        nl: "\"Alles klopt,\" zegt de medewerker. {{Gelukkig heeft Tom niets vergeten.|perf}} Hij betaalt met zijn pinpas en gaat naar huis.",
        en: "\"Everything is correct,\" says the staff member. Luckily Tom hasn't forgotten anything. He pays with his debit card and goes home.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Terwijl hij boodschappen doet, scant hij alles.", "Terwijl hij doet boodschappen, scant hij alles.", "Terwijl hij boodschappen doet, hij scant alles."], answer: 0 },
      { q: "What does “klopt” mean in “Alles klopt”?", options: ["is correct", "is broken", "is cheap"], answer: 0 },
      { q: "Which word fits? “Gelukkig heeft Tom niets ___.”", options: ["vergeten", "vergeet", "vergat"], answer: 0 },
    ],
  },
  {
    id: "de-ooievaar",
    title: "De ooievaar",
    titleEn: "The stork",
    emoji: "🪺",
    topic: "Animals",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The stork came back",
      text: "By the 1970s the white stork had almost disappeared as a breeding bird in the Netherlands. From 1969 bird protection groups helped it with stork stations and nests on tall poles. It worked: today well over a thousand pairs breed again, and since 2004 the stork is no longer on the Dutch Red List.",
    },
    intro: {
      words: ["ooievaar", "nest", "paal", "broeden", "wei"],
      pills: ["dat", "vroeger"],
    },
    paragraphs: [
      {
        nl: "Op een hoge paal naast de wei ligt een groot nest. Er staat een ooievaar op.",
        en: "On a tall pole next to the meadow there is a big nest. A stork is standing on it.",
      },
      {
        nl: "{{Lisa vertelt dat de ooievaar bijna uit Nederland verdwenen was.|dat}}",
        en: "Lisa tells him that the stork had almost disappeared from the Netherlands.",
      },
      {
        nl: "{{Vroeger waren er nog maar een paar paren over.|vroeger}} Maar mensen hebben de vogels geholpen, met nesten op hoge palen.",
        en: "In the past there were only a few pairs left. But people helped the birds, with nests on tall poles.",
      },
      {
        nl: "Nu broeden er weer meer dan duizend paren in Nederland. Tom maakt een foto. \"En hij brengt de baby's, toch?\" lacht hij.",
        en: "Now more than a thousand pairs breed in the Netherlands again. Tom takes a photo. \"And it brings the babies, right?\" he laughs.",
      },
    ],
    quiz: [
      { q: "What does “een nest” mean?", options: ["a nest", "a pole", "a meadow"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa vertelt dat de ooievaar bijna verdwenen was.", "Lisa vertelt dat de ooievaar was bijna verdwenen.", "Lisa vertelt dat was de ooievaar bijna verdwenen."], answer: 0 },
      { q: "What does “broeden” mean in “Er broeden duizend paren”?", options: ["to breed, to sit on eggs", "to fly away", "to look for food"], answer: 0 },
    ],
  },
  {
    id: "het-van-gogh-museum",
    title: "Het Van Gogh Museum",
    titleEn: "The Van Gogh Museum",
    emoji: "🌻",
    topic: "Museums",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Van Gogh: book a time first",
      text: "The Van Gogh Museum in Amsterdam opened in 1973 and holds the largest Van Gogh collection in the world: about 200 paintings, 500 drawings and more than 750 letters, with works like Sunflowers and Almond Blossom. You cannot buy a ticket at the door: you book online and choose a start time.",
    },
    intro: {
      words: ["kaartje", "bestellen", "schilderij", "tekening", "brief"],
      pills: ["modpast", "te"],
    },
    paragraphs: [
      {
        nl: "Lisa wil met Tom naar het Van Gogh Museum. {{Vorig jaar kon Tom bij de deur geen kaartje kopen.|modpast}} Hij moest weer naar huis.",
        en: "Lisa wants to go to the Van Gogh Museum with Tom. Last year Tom couldn't buy a ticket at the door. He had to go home again.",
      },
      {
        nl: "{{Daarom probeert Lisa de kaartjes nu online te bestellen.|te}} Ze moet ook een tijd kiezen. Om tien uur is alles vol, maar om twee uur is er nog plek.",
        en: "That's why Lisa tries to order the tickets online now. She also has to choose a time. At ten o'clock everything is full, but at two o'clock there is still room.",
      },
      {
        nl: "In het museum zijn schilderijen, tekeningen en brieven van Vincent van Gogh te zien. Tom blijft lang staan bij de Zonnebloemen.",
        en: "In the museum you can see paintings, drawings and letters by Vincent van Gogh. Tom stands for a long time at the Sunflowers.",
      },
      {
        nl: "\"Wat een kleuren!\" zegt hij. \"De bloemen lijken echt.\" Na een paar uur hebben ze honger. Ze eten een broodje in het café van het museum.",
        en: "\"What colours!\" he says. \"The flowers look real.\" After a few hours they are hungry. They eat a sandwich in the museum café.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Vorig jaar ___ Tom geen kaartje kopen.”", options: ["kon", "kan", "kunnen"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa probeert de kaartjes online te bestellen.", "Lisa probeert de kaartjes online bestellen.", "Lisa probeert te de kaartjes online bestellen."], answer: 0 },
      { q: "What does “een tekening” mean?", options: ["a drawing", "a painting", "a letter"], answer: 0 },
    ],
  },
  {
    id: "de-albert-cuypmarkt",
    title: "De Albert Cuypmarkt",
    titleEn: "The Albert Cuyp market",
    emoji: "🧀",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Albert Cuyp and “een onsje meer”",
      text: "The Albert Cuyp Market in De Pijp, Amsterdam, has been there since 1905, when the city decided to organise the street trade in the neighbourhood. With about 260 stalls it is open from Monday to Saturday. At a market you often still buy by the ons (100 grams), and a seller may ask: “Mag het een onsje meer zijn?”",
    },
    intro: {
      words: ["kraam", "verkoper", "kaas", "onsje", "weegschaal"],
      pills: ["zou", "als"],
    },
    paragraphs: [
      {
        nl: "Op zaterdag gaan Tom en Lisa naar de Albert Cuypmarkt. Het is druk en overal roepen verkopers wat ze hebben.",
        en: "On Saturday Tom and Lisa go to the Albert Cuyp market. It is busy and everywhere sellers call out what they have.",
      },
      {
        nl: "Bij een kraam met kaas vraagt de verkoper: \"Wat mag het zijn?\" {{Lisa zegt: \"Ik zou graag twee ons oude kaas willen.\"|zou}}",
        en: "At a cheese stall the seller asks: \"What would you like?\" Lisa says: \"I would like two hundred grams of old cheese, please.\"",
      },
      {
        nl: "De verkoper snijdt een stuk en legt het op de weegschaal. \"Het is iets meer. Mag het een onsje meer zijn?\" Lisa lacht en zegt ja.",
        en: "The seller cuts a piece and puts it on the scales. \"It's a bit more. Is a little more okay?\" Lisa laughs and says yes.",
      },
      {
        nl: "Verderop ruikt het naar warme stroop. {{\"Als je hier bent, moet je een verse stroopwafel eten,\" zegt Tom.|als}} Ze eten hem meteen op.",
        en: "Further on it smells of warm syrup. \"If you're here, you have to eat a fresh stroopwafel,\" says Tom. They eat it straight away.",
      },
    ],
    quiz: [
      { q: "What does “twee ons” mean in “twee ons kaas”?", options: ["two hundred grams", "two kilos", "twenty grams"], answer: 0 },
      { q: "You want to ask politely for cheese. What do you say?", options: ["Ik zou graag twee ons kaas willen.", "Ik zou graag twee ons kaas wil.", "Ik zal graag twee ons kaas willen."], answer: 0 },
      { q: "Which sentence is correct?", options: ["Als je hier bent, moet je een stroopwafel eten.", "Als je bent hier, moet je een stroopwafel eten.", "Als je hier bent, je moet een stroopwafel eten."], answer: 0 },
    ],
  },
  {
    id: "de-kerstmarkt-in-de-grot",
    title: "De kerstmarkt in de grot",
    titleEn: "The Christmas market in the cave",
    emoji: "🎄",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Kerststad Valkenburg: Christmas underground",
      text: "Before Christmas, Valkenburg in South Limburg calls itself Kerststad Valkenburg (Christmas Town). Its best-known Christmas markets are underground, in old marl quarries such as the Gemeentegrot, where people cut soft limestone (mergel) for centuries. The markets draw hundreds of thousands of visitors each year.",
    },
    intro: {
      words: ["grot", "mergel", "steen", "gang", "verdwalen"],
      pills: ["toen", "indirect"],
    },
    paragraphs: [
      {
        nl: "Vorige week gingen Tom en Lisa naar Valkenburg, in het zuiden van Limburg. Daar is de kerstmarkt niet op een plein, maar onder de grond.",
        en: "Last week Tom and Lisa went to Valkenburg, in the south of Limburg. There the Christmas market is not on a square, but underground.",
      },
      {
        nl: "{{Toen ze de grot in liepen, zagen ze overal lichtjes.|toen}} De muren waren van mergel, een zachte, gele steen. Vroeger haalden mensen die steen hier uit de grond.",
        en: "When they walked into the cave, they saw little lights everywhere. The walls were made of marl, a soft, yellow stone. In the past people took that stone out of the ground here.",
      },
      {
        nl: "Tussen de kraampjes rook het naar warme chocolademelk. {{Lisa vroeg aan een verkoper hoe lang de gangen zijn.|indirect}} \"Kilometers lang,\" zei hij. \"Je kunt hier echt verdwalen.\"",
        en: "Between the little stalls it smelled of hot chocolate. Lisa asked a seller how long the tunnels are. \"Kilometres long,\" he said. \"You can really get lost here.\"",
      },
      {
        nl: "Tom kocht een kerstbal voor de boom. Buiten was het koud en donker. \"Volgend jaar gaan we weer,\" zei Lisa.",
        en: "Tom bought a Christmas bauble for the tree. Outside it was cold and dark. \"Next year we'll go again,\" said Lisa.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Toen ze de grot in liepen, zagen ze lichtjes.", "Toen ze liepen de grot in, zagen ze lichtjes.", "Toen ze de grot in liepen, ze zagen lichtjes."], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa vroeg hoe lang de gangen zijn.", "Lisa vroeg hoe lang zijn de gangen.", "Lisa vroeg hoe de gangen zijn lang."], answer: 0 },
      { q: "What does “verdwalen” mean in “Je kunt hier echt verdwalen”?", options: ["to get lost", "to slip and fall", "to get cold"], answer: 0 },
    ],
  },
  {
    id: "deventer-koek",
    title: "Deventer koek",
    titleEn: "Deventer koek",
    emoji: "🍯",
    topic: "Provinces",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Overijssel: Hanseatic towns and Deventer koek",
      text: "Zwolle is the capital of Overijssel. Along the river IJssel lie the old Hanseatic towns Deventer, Kampen, Zwolle and Hasselt, which traded with cities around the North Sea and the Baltic in the Middle Ages. Deventer is known for Deventer koek, a spiced honey cake with rye flour; rules for it are known from 1417, and the recipe is kept secret.",
    },
    intro: {
      words: ["koek", "honing", "kruid", "recept", "geheim"],
      pills: ["perf", "omdat"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa gaan een dagje naar Deventer, een oude stad aan de IJssel in Overijssel.",
        en: "Tom and Lisa go to Deventer for a day, an old town on the IJssel in Overijssel.",
      },
      {
        nl: "Vroeger was Deventer een Hanzestad. Schepen kwamen hier met producten uit andere landen, en de stad werd rijk.",
        en: "In the past Deventer was a Hanseatic town. Ships came here with products from other countries, and the town became rich.",
      },
      {
        nl: "In een winkeltje koopt Tom een Deventer koek. {{Hij heeft die koek nog nooit geproefd.|perf}} De koek is bruin en zacht en ruikt naar honing en kruiden.",
        en: "In a little shop Tom buys a Deventer koek. He has never tasted that cake. The cake is brown and soft and smells of honey and spices.",
      },
      {
        nl: "{{Lisa koopt er ook een, omdat haar moeder dol is op koek.|omdat}} \"Het recept is geheim,\" zegt de verkoper. \"Alleen de bakker weet het.\"",
        en: "Lisa buys one too, because her mother loves cake. \"The recipe is secret,\" says the seller. \"Only the baker knows it.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Hij heeft die koek nog nooit ___.”", options: ["geproefd", "proeft", "proefde"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Lisa koopt er een, omdat haar moeder dol is op koek.", "Lisa koopt er een, omdat haar moeder is dol op koek.", "Lisa koopt er een, omdat is haar moeder dol op koek."], answer: 0 },
      { q: "What does “geheim” mean in “Het recept is geheim”?", options: ["secret", "famous", "old"], answer: 0 },
    ],
  },
  {
    id: "delfts-blauw",
    title: "Delfts blauw",
    titleEn: "Delft blue",
    emoji: "🏺",
    topic: "Cities",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Delft Blue: a Dutch copy of Chinese porcelain",
      text: "Delft Blue (Delfts blauw) is blue-and-white earthenware from Delft in Zuid-Holland. In the 17th century Chinese porcelain was rare and expensive, so Delft potters made earthenware that looked like it; around 1700 the town had more than thirty potteries. Only one of them, founded in 1653, still works today.",
    },
    intro: {
      words: ["aardewerk", "porselein", "tegel", "duur", "eeuw"],
      pills: ["waswas", "die"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Delft, een oude stad in Zuid-Holland. In bijna elke winkel zien ze blauw en wit aardewerk.",
        en: "Tom and Lisa are in Delft, an old town in Zuid-Holland. In almost every shop they see blue and white earthenware.",
      },
      {
        nl: "{{In de zeventiende eeuw was Chinees porselein heel duur.|waswas}} {{Daarom maakten pottenbakkers in Delft aardewerk dat erop leek.|die}}",
        en: "In the seventeenth century Chinese porcelain was very expensive. That is why potters in Delft made earthenware that looked like it.",
      },
      {
        nl: "Lisa kiest een kleine tegel met een molen erop. \"Die is voor mijn oma,\" zegt ze. Tom vraagt of de tegel echt met de hand geschilderd is.",
        en: "Lisa chooses a small tile with a windmill on it. \"That one is for my grandma,\" she says. Tom asks whether the tile is really painted by hand.",
      },
      {
        nl: "\"Ja, en daarom is hij ook duurder,\" zegt de verkoper. Lisa betaalt toch, want haar oma houdt van molens.",
        en: "\"Yes, and that is why it is also more expensive,\" says the seller. Lisa pays anyway, because her grandma loves windmills.",
      },
    ],
    quiz: [
      { q: "Which word fits? “In de zeventiende eeuw ___ porselein heel duur.”", options: ["was", "is", "waren"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ze maakten aardewerk dat erop leek.", "Ze maakten aardewerk die erop leek.", "Ze maakten aardewerk wat erop leek."], answer: 0 },
      { q: "What does “een tegel” mean?", options: ["a tile", "a cup", "a plate"], answer: 0 },
    ],
  },
  {
    id: "de-kerstboom",
    title: "De kerstboom",
    titleEn: "The Christmas tree",
    emoji: "🌲",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Fifty cents per Christmas tree",
      text: "After New Year many Dutch towns collect the old Christmas trees. Children often help: they drag trees to a collection point and get a small reward, usually 50 cents per tree (a few towns give more or less). Some kids collect dozens of trees and save the money.",
    },
    intro: {
      words: ["kerstboom", "naald", "kar", "inleveren", "sparen"],
      pills: ["zullen", "als"],
    },
    paragraphs: [
      {
        nl: "Het is begin januari. De kerstboom staat nog in de kamer, maar hij verliest veel naalden. {{\"Zullen we hem vandaag weggooien?\" vraagt Lisa.|zullen}}",
        en: "It is early January. The Christmas tree is still in the living room, but it is losing a lot of needles. \"Shall we throw it away today?\" Lisa asks.",
      },
      {
        nl: "Dan gaat de bel. Voor de deur staat de buurjongen met een kar vol bomen.",
        en: "Then the doorbell rings. The neighbour's boy is standing at the door with a cart full of trees.",
      },
      {
        nl: "\"Mag ik uw kerstboom?\" vraagt hij. {{\"Als ik hem inlever, krijg ik vijftig cent.\"|als}}",
        en: "\"May I have your Christmas tree?\" he asks. \"If I hand it in, I get fifty cents.\"",
      },
      {
        nl: "Tom helpt hem met de boom. \"Ik heb er al twaalf,\" zegt de jongen trots. \"Ik spaar voor een nieuwe fiets.\"",
        en: "Tom helps him with the tree. \"I already have twelve,\" the boy says proudly. \"I'm saving for a new bike.\"",
      },
    ],
    quiz: [
      { q: "What does “Zullen we hem vandaag weggooien?” mean?", options: ["Shall we throw it away today?", "Will it fall over today?", "Did we throw it away today?"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Als ik hem inlever, krijg ik vijftig cent.", "Als ik hem inlever, ik krijg vijftig cent.", "Als ik inlever hem, krijg ik vijftig cent."], answer: 0 },
      { q: "What does “sparen” mean in “Ik spaar voor een nieuwe fiets”?", options: ["to save money", "to borrow money", "to repair"], answer: 0 },
    ],
  },
  {
    id: "kerstkransjes",
    title: "Kerstkransjes",
    titleEn: "Little Christmas wreaths",
    emoji: "🍪",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Kerstkransjes: biscuits for the tree",
      text: "Kerstkransjes (little Christmas wreaths) are traditional Dutch Christmas biscuits: small round rings with a hole in the middle, often topped with flaked almonds. The hole is there so you can hang them in the Christmas tree on a ribbon, and take one off now and then.",
    },
    intro: {
      words: ["koekje", "gat", "amandel", "deeg", "lint"],
      pills: ["imp", "sup"],
    },
    paragraphs: [
      {
        nl: "Op Eerste Kerstdag bakt Lisa kerstkransjes met Tom. Het zijn ronde koekjes met een gat in het midden.",
        en: "On Christmas Day Lisa bakes kerstkransjes with Tom. They are round biscuits with a hole in the middle.",
      },
      {
        nl: "{{\"Strooi wat amandelen op het deeg,\" zegt Lisa.|imp}} Tom maakt met een dopje een gaatje in elk koekje.",
        en: "\"Sprinkle some almonds on the dough,\" says Lisa. Tom makes a little hole in each biscuit with a bottle cap.",
      },
      {
        nl: "Na twintig minuten komen ze uit de oven. Ze ruiken naar boter en suiker. {{\"Dit zijn de lekkerste koekjes van het jaar,\" zegt Tom.|sup}}",
        en: "After twenty minutes they come out of the oven. They smell of butter and sugar. \"These are the tastiest biscuits of the year,\" says Tom.",
      },
      {
        nl: "Door elk gaatje doen ze een rood lintje. Dan hangen ze de kransjes in de kerstboom. Maar Tom eet er stiekem al twee op.",
        en: "Through each little hole they put a red ribbon. Then they hang the little wreaths in the Christmas tree. But Tom secretly eats two of them already.",
      },
    ],
    quiz: [
      { q: "Lisa tells Tom what to do. Which sentence does she say?", options: ["Strooi wat amandelen op het deeg.", "Je strooit amandelen op het deeg.", "Ze strooit amandelen op het deeg."], answer: 0 },
      { q: "Which word fits? “Dit zijn de ___ koekjes van het jaar.”", options: ["lekkerste", "lekkerder", "lekker"], answer: 0 },
      { q: "What does “een lintje” mean?", options: ["a little ribbon", "a little hole", "a little biscuit"], answer: 0 },
    ],
  },
  {
    id: "de-beste-wensen",
    title: "De beste wensen",
    titleEn: "The best wishes",
    emoji: "🥂",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "“De beste wensen!” — but until when?",
      text: "In January the Dutch wish everyone they meet for the first time that year “Gelukkig nieuwjaar!” or “De beste wensen!”, at work too. There is no fixed end date: many people stop after Driekoningen (6 January), others keep going until about the middle of the month.",
    },
    intro: {
      words: ["wens", "nieuwjaar", "collega", "koffieautomaat", "stoppen"],
      pills: ["mening", "zou"],
    },
    paragraphs: [
      {
        nl: "Het is acht januari. Bij de koffieautomaat ziet Tom een collega. Hij heeft haar dit jaar nog niet gezien.",
        en: "It is the eighth of January. At the coffee machine Tom sees a colleague. He hasn't seen her yet this year.",
      },
      {
        nl: "\"Gelukkig nieuwjaar! De beste wensen!\" zegt hij. \"Jij ook,\" lacht ze. \"Maar is het daar niet een beetje laat voor?\"",
        en: "\"Happy New Year! Best wishes!\" he says. \"You too,\" she laughs. \"But isn't it a bit late for that?\"",
      },
      {
        nl: "{{\"Ik vind dat het tot half januari nog mag,\" zegt Tom.|mening}} De collega denkt dat je na Driekoningen moet stoppen, op zes januari.",
        en: "\"I think it's still fine until the middle of January,\" says Tom. The colleague thinks you should stop after Driekoningen, on the sixth of January.",
      },
      {
        nl: "{{\"Dan zou ik volgend jaar eerder moeten zijn,\" lacht Tom.|zou}} Ze drinken samen koffie en praten over de vakantie.",
        en: "\"Then I should be earlier next year,\" Tom laughs. They drink coffee together and talk about the holidays.",
      },
    ],
    quiz: [
      { q: "You meet a colleague in January for the first time that year. What do you say?", options: ["De beste wensen!", "Fijne verjaardag!", "Goede reis!"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ik vind dat het nog mag.", "Ik vind dat mag het nog.", "Ik vind dat het mag nog."], answer: 0 },
      { q: "What does “Dan zou ik volgend jaar eerder moeten zijn” mean?", options: ["Then I should be earlier next year.", "Then I was earlier last year.", "Then I will not come next year."], answer: 0 },
    ],
  },
  {
    id: "welke-bak",
    title: "Welke bak?",
    titleEn: "Which bin?",
    emoji: "♻️",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Gft, pmd and restafval",
      text: "Most Dutch households separate their waste: gft (groente-, fruit- en tuinafval: vegetable, fruit and garden waste, which becomes compost), paper, glass and often pmd (plastic, metal and drink cartons). What is left is restafval. The rules differ per municipality: in some big cities, such as Amsterdam and Utrecht, a factory sorts the pmd out of the general waste instead.",
    },
    intro: {
      words: ["afval", "afvalbak", "restafval", "drankkarton", "compost"],
      pills: ["dus", "die"],
    },
    paragraphs: [
      {
        nl: "In de keuken van Tom en Lisa staan drie afvalbakken: een voor gft, een voor pmd en een voor restafval.",
        en: "In Tom and Lisa's kitchen there are three bins: one for gft, one for pmd and one for general waste.",
      },
      {
        nl: "Tom heeft een leeg melkpak in zijn hand. {{Het is een drankkarton, dus het moet bij het pmd.|dus}}",
        en: "Tom has an empty milk carton in his hand. It is a drink carton, so it has to go with the pmd.",
      },
      {
        nl: "{{Het gft is het afval dat compost wordt: schillen, koffiedik en bladeren uit de tuin.|die}}",
        en: "The gft is the waste that becomes compost: peels, coffee grounds and leaves from the garden.",
      },
      {
        nl: "Dan twijfelt Tom over een vette pizzadoos. \"Die mag niet bij het oud papier,\" zegt Lisa. \"Die gaat bij het restafval.\"",
        en: "Then Tom is unsure about a greasy pizza box. \"That can't go with the old paper,\" says Lisa. \"That goes in the general waste.\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Het is een drankkarton, ___ het moet bij het pmd.”", options: ["dus", "omdat", "of"], answer: 0 },
      { q: "Which word fits? “Het gft is het afval ___ compost wordt.”", options: ["dat", "die", "wie"], answer: 0 },
      { q: "What does “het restafval” mean?", options: ["the general waste (what is left)", "the garden waste", "the old paper"], answer: 0 },
    ],
  },
  {
    id: "leren-reanimeren",
    title: "Leren reanimeren",
    titleEn: "Learning to resuscitate",
    emoji: "❤️",
    topic: "Health",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "HartslagNu: help within six minutes",
      text: "More than 240,000 trained volunteers (burgerhulpverleners) are registered with HartslagNu. When someone nearby has a cardiac arrest and 112 is called, the ambulance control room can send them an alert. That way, in more than 90% of the Netherlands, resuscitation with an AED can start within six minutes.",
    },
    intro: {
      words: ["reanimeren", "hartstilstand", "oefenen", "borst", "aanmelden"],
      pills: ["indirect", "modal"],
    },
    paragraphs: [
      {
        nl: "Op het werk doet Tom een cursus: hij leert reanimeren. {{De instructeur legt uit wat je moet doen bij een hartstilstand.|indirect}}",
        en: "At work Tom does a course: he learns how to resuscitate. The instructor explains what you have to do when someone has a cardiac arrest.",
      },
      {
        nl: "Tom oefent op een pop. Hij drukt dertig keer hard op de borst en beademt dan twee keer. Daarna oefent hij met een AED.",
        en: "Tom practises on a dummy. He presses hard on the chest thirty times and then gives two rescue breaths. After that he practises with an AED.",
      },
      {
        nl: "{{\"Je kunt je ook aanmelden als burgerhulpverlener,\" zegt de instructeur.|modal}} \"Als iemand in de buurt een hartstilstand heeft, krijg je een bericht op je telefoon.\"",
        en: "\"You can also sign up as a volunteer responder,\" says the instructor. \"If someone nearby has a cardiac arrest, you get a message on your phone.\"",
      },
      {
        nl: "Tom meldt zich meteen aan. \"Hopelijk krijg ik nooit een bericht,\" zegt hij. \"Maar nu weet ik wat ik moet doen.\"",
        en: "Tom signs up right away. \"Hopefully I'll never get a message,\" he says. \"But now I know what I have to do.\"",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["De instructeur legt uit wat je moet doen.", "De instructeur legt uit wat moet je doen.", "De instructeur legt uit wat doe je moeten."], answer: 0 },
      { q: "What does “een hartstilstand” mean?", options: ["a cardiac arrest", "a heart test", "a slow heartbeat"], answer: 0 },
      { q: "What does “Tom meldt zich aan” mean?", options: ["Tom signs up.", "Tom calls in sick.", "Tom gives up."], answer: 0 },
    ],
  },
  {
    id: "snert",
    title: "Snert",
    titleEn: "Snert",
    emoji: "🥣",
    topic: "Food",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Snert: pea soup as heritage",
      text: "Snert, or erwtensoep, is a thick Dutch winter soup of split peas with vegetables and often smoked sausage (rookworst). Many people say it is even better, and thicker, the day after cooking. Cooking snert is on the Dutch national list of intangible cultural heritage, and there is even a snert-cooking championship.",
    },
    intro: {
      words: ["soep", "pan", "rookworst", "lepel", "dik"],
      pills: ["sepperf", "comp"],
    },
    paragraphs: [
      {
        nl: "Het is koud en grijs buiten. Lisa zet een grote pan snert op het vuur: soep van erwten met groente en rookworst.",
        en: "It is cold and grey outside. Lisa puts a big pan of snert on the stove: soup of peas with vegetables and smoked sausage.",
      },
      {
        nl: "{{Ze heeft de soep gisteren al klaargemaakt.|sepperf}} {{\"Snert is de tweede dag dikker en lekkerder dan de eerste dag,\" zegt ze.|comp}}",
        en: "She already made the soup yesterday. \"Snert is thicker and tastier on the second day than on the first day,\" she says.",
      },
      {
        nl: "Tom snijdt de rookworst in stukjes. Dan zet hij een lepel rechtop in de soep. De lepel blijft staan!",
        en: "Tom cuts the smoked sausage into pieces. Then he stands a spoon upright in the soup. The spoon stays standing!",
      },
      {
        nl: "\"Zo moet het,\" lacht Lisa. Ze eten de snert met roggebrood en drinken er thee bij.",
        en: "\"That's how it should be,\" Lisa laughs. They eat the snert with rye bread and drink tea with it.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Ze heeft de soep gisteren al ___.”", options: ["klaargemaakt", "klaarmaakt", "klaarmaken"], answer: 0 },
      { q: "Which word fits? “Snert is de tweede dag dikker ___ de eerste dag.”", options: ["dan", "als", "of"], answer: 0 },
      { q: "What does “De lepel blijft staan” mean?", options: ["The spoon stays upright.", "The spoon falls over.", "The spoon is hot."], answer: 0 },
    ],
  },
  {
    id: "zeg-maar-je",
    title: "Zeg maar je",
    titleEn: "Just say je",
    emoji: "🤝",
    topic: "Language",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Je or u?",
      text: "Dutch has two words for “you”: informal je/jij and formal u. In many workplaces, shops and websites people use je, even with the boss, and someone may tell you “Zeg maar je” (just call me je). U is still used to show respect or distance, for example with older people or strangers.",
    },
    intro: {
      words: ["baan", "manager", "klant", "twijfelen", "voelen"],
      pills: ["polite", "toen"],
    },
    paragraphs: [
      {
        nl: "Lisa begint vandaag aan een nieuwe baan. {{Ze geeft haar manager een hand en zegt: \"Goedemorgen, hoe gaat het met u?\"|polite}}",
        en: "Lisa starts a new job today. She shakes hands with her manager and says: \"Good morning, how are you?\" (with the polite u)",
      },
      {
        nl: "De manager lacht. \"Zeg maar je, hoor. Hier zegt iedereen je tegen elkaar.\"",
        en: "The manager laughs. \"Just say je. Here everyone says je to each other.\"",
      },
      {
        nl: "{{Toen Lisa een kind was, zei ze altijd u tegen haar opa en oma.|toen}} Maar haar nieuwe collega's zeggen zelfs je tegen de directeur.",
        en: "When Lisa was a child, she always said u to her grandpa and grandma. But her new colleagues even say je to the director.",
      },
      {
        nl: "Na de lunch belt een oudere klant. Lisa twijfelt even en kiest dan toch voor u. Dat voelt beter.",
        en: "After lunch an older customer calls. Lisa hesitates for a moment and then chooses u after all. That feels better.",
      },
    ],
    quiz: [
      { q: "You meet an older stranger. What do you ask politely?", options: ["Hoe gaat het met u?", "Hoe gaat het met jij?", "Hoe gaat het met uw?"], answer: 0 },
      { q: "What does “Zeg maar je” mean?", options: ["You can call me je (informal).", "Please say your name.", "Please speak louder."], answer: 0 },
      { q: "Which sentence is correct?", options: ["Toen Lisa een kind was, zei ze u.", "Toen Lisa was een kind, zei ze u.", "Toen Lisa een kind was, ze zei u."], answer: 0 },
    ],
  },
  {
    id: "de-ov-fiets",
    title: "De OV-fiets",
    titleEn: "The OV bike",
    emoji: "🚲",
    topic: "Cycling",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The OV-fiets: a bike at the station",
      text: "At almost 300 stations and stops you can rent a blue-and-yellow OV-fiets (public transport bike) for 24 hours, using a personal OV-chipkaart linked to an NS account. In 2026 a ride costs about €4.80, paid afterwards. You bring the bike back to the same place. Millions of rides are made each year.",
    },
    intro: {
      words: ["trein", "afspraak", "huren", "fietsenstalling", "terugbrengen"],
      pills: ["plan", "dat"],
    },
    paragraphs: [
      {
        nl: "Tom neemt de trein naar een andere stad. Zijn afspraak is twintig minuten lopen van het station.",
        en: "Tom takes the train to another town. His appointment is a twenty-minute walk from the station.",
      },
      {
        nl: "{{Daarom gaat hij een OV-fiets huren.|plan}} In de fietsenstalling scant hij zijn OV-chipkaart en krijgt hij een blauw-gele fiets.",
        en: "That's why he is going to rent an OV bike. In the bike park he scans his OV-chipkaart and gets a blue-and-yellow bike.",
      },
      {
        nl: "{{De medewerker zegt dat hij de fiets op dezelfde plek moet terugbrengen.|dat}} \"Dat is de regel,\" zegt hij.",
        en: "The staff member says that he has to bring the bike back to the same place. \"That is the rule,\" he says.",
      },
      {
        nl: "Na zijn afspraak fietst Tom terug naar het station. Het kost maar een paar euro, en hij was precies op tijd.",
        en: "After his appointment Tom cycles back to the station. It only costs a few euros, and he was right on time.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Daarom ___ hij een OV-fiets huren.”", options: ["gaat", "gaan", "gegaan"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Hij zegt dat hij de fiets moet terugbrengen.", "Hij zegt dat hij moet de fiets terugbrengen.", "Hij zegt dat moet hij de fiets terugbrengen."], answer: 0 },
      { q: "What does “terugbrengen” mean?", options: ["to bring back", "to pick up", "to pay for"], answer: 0 },
    ],
  },
  {
    id: "post-van-het-waterschap",
    title: "Post van het waterschap",
    titleEn: "Post from the water board",
    emoji: "💧",
    topic: "Water",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The water boards: older than the country",
      text: "The water boards (waterschappen) look after the dikes, the water levels and the cleaning of waste water. The first ones date from the 13th century, when farmers and villages joined forces against the water, which makes them the oldest democratic form of government in the Netherlands. Every household pays water board tax, and residents elect the board.",
    },
    intro: {
      words: ["waterschap", "belasting", "dijk", "rekening", "boer"],
      pills: ["omdat", "vroeger"],
    },
    paragraphs: [
      {
        nl: "Lisa krijgt een brief van het waterschap. Het is een rekening: ze moet belasting betalen.",
        en: "Lisa gets a letter from the water board. It is a bill: she has to pay tax.",
      },
      {
        nl: "\"Waarom betalen we aan het waterschap?\" vraagt Tom. {{\"Omdat het waterschap voor de dijken en het water zorgt,\" zegt Lisa.|omdat}}",
        en: "\"Why do we pay the water board?\" Tom asks. \"Because the water board takes care of the dikes and the water,\" says Lisa.",
      },
      {
        nl: "{{Vroeger werkten de boeren samen om het land droog te houden.|vroeger}} Zo ontstonden de eerste waterschappen, al in de dertiende eeuw.",
        en: "In the past the farmers worked together to keep the land dry. That is how the first water boards began, as early as the thirteenth century.",
      },
      {
        nl: "Tom betaalt de rekening. \"Liever dit dan natte voeten,\" zegt hij.",
        en: "Tom pays the bill. \"Better this than wet feet,\" he says.",
      },
    ],
    quiz: [
      { q: "Which word fits? “We betalen, ___ het waterschap voor de dijken zorgt.”", options: ["omdat", "want", "dus"], answer: 0 },
      { q: "What does “Vroeger werkten de boeren samen” mean?", options: ["In the past the farmers worked together.", "The farmers will work together.", "The farmers work together early in the day."], answer: 0 },
      { q: "What does “Liever dit dan natte voeten” mean?", options: ["Better this than wet feet.", "I like wet feet.", "This is wetter than my feet."], answer: 0 },
    ],
  },
  {
    id: "lootjes-trekken",
    title: "Lootjes trekken",
    titleEn: "Drawing lots",
    emoji: "🎁",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Surprise and poem on pakjesavond",
      text: "Around 5 December (pakjesavond) many families, schools and workplaces draw names (lootjes trekken). Everyone makes a surprise for the person they drew: a homemade, often funny package, with a rhyming poem that is read aloud before the gift is opened and that gently teases the receiver.",
    },
    intro: {
      words: ["lootje", "trekken", "surprise", "gedicht", "rijmen"],
      pills: ["partirr", "terwijl"],
    },
    paragraphs: [
      {
        nl: "Eind november trekken Tom en Lisa lootjes met de familie van Lisa. Tom trekt de naam van haar vader.",
        en: "At the end of November Tom and Lisa draw names with Lisa's family. Tom draws the name of Lisa's father.",
      },
      {
        nl: "Hij moet een surprise maken en een gedicht schrijven. Hij maakt een grote koffiepot van karton. {{Over het gedicht heeft hij lang nagedacht.|partirr}}",
        en: "He has to make a surprise and write a poem. He makes a big coffee pot out of cardboard. He has thought about the poem for a long time.",
      },
      {
        nl: "Op vijf december zit de hele familie in de kamer. {{Terwijl iedereen luistert, leest de vader van Lisa het gedicht voor.|terwijl}}",
        en: "On the fifth of December the whole family sits in the living room. While everyone listens, Lisa's father reads the poem aloud.",
      },
      {
        nl: "Het gedicht rijmt en plaagt hem een beetje met zijn vele koppen koffie. Iedereen lacht. In de koffiepot zit een nieuwe mok.",
        en: "The poem rhymes and teases him a little about his many cups of coffee. Everyone laughs. Inside the coffee pot there is a new mug.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Terwijl iedereen luistert, leest hij het gedicht voor.", "Terwijl iedereen luistert, hij leest het gedicht voor.", "Terwijl luistert iedereen, leest hij het gedicht voor."], answer: 0 },
      { q: "Which word fits? “Over het gedicht heeft hij lang ___.”", options: ["nagedacht", "nadenkt", "nadacht"], answer: 0 },
      { q: "What does “lootjes trekken” mean?", options: ["to draw names", "to wrap presents", "to write poems"], answer: 0 },
    ],
  },
  {
    id: "tweeduizend-liedjes",
    title: "Tweeduizend liedjes",
    titleEn: "Two thousand songs",
    emoji: "📻",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "The Top 2000 between Christmas and New Year",
      text: "Since 1999 the public radio station NPO Radio 2 has broadcast the Top 2000 every year. From Christmas Day until midnight on New Year's Eve it plays the 2,000 songs that listeners voted for, ending with number one just before the new year begins. Millions of people listen.",
    },
    intro: {
      words: ["radio", "lijst", "liedje", "stemmen", "middernacht"],
      pills: ["erzijn", "mening"],
    },
    paragraphs: [
      {
        nl: "Tussen Kerst en Oud en Nieuw staat bij Tom en Lisa de radio bijna de hele dag aan.",
        en: "Between Christmas and New Year the radio is on almost all day at Tom and Lisa's.",
      },
      {
        nl: "{{Er is een lijst met tweeduizend liedjes, en de luisteraars hebben zelf gestemd.|erzijn}} Elk jaar staan er oude en nieuwe liedjes in.",
        en: "There is a list of two thousand songs, and the listeners voted themselves. Every year there are old and new songs on it.",
      },
      {
        nl: "{{\"Ik vind dat mijn lievelingsliedje veel hoger moet staan,\" zegt Tom.|mening}} Lisa lacht. \"Dat zeg je elk jaar.\"",
        en: "\"I think my favourite song should be much higher,\" says Tom. Lisa laughs. \"You say that every year.\"",
      },
      {
        nl: "Op oudejaarsavond, vlak voor middernacht, horen ze het laatste liedje: nummer één. Daarna begint het nieuwe jaar.",
        en: "On New Year's Eve, just before midnight, they hear the last song: number one. Then the new year begins.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Er ___ een lijst met tweeduizend liedjes.”", options: ["is", "zijn", "heeft"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Ik vind dat het liedje hoger moet staan.", "Ik vind dat het liedje moet hoger staan.", "Ik vind dat moet het liedje hoger staan."], answer: 0 },
      { q: "What does “middernacht” mean?", options: ["midnight", "midday", "the middle of the week"], answer: 0 },
    ],
  },
  {
    id: "een-dagje-haarlem",
    title: "Een dagje Haarlem",
    titleEn: "A day in Haarlem",
    emoji: "🏛️",
    topic: "Provinces",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Haarlem, not Amsterdam",
      text: "Many people think Amsterdam is the capital of Noord-Holland, but the provincial capital is Haarlem. Haarlem is also home to Teylers Museum on the river Spaarne, the oldest museum in the Netherlands, open to the public since 1784. Its Oval Room from that year is still there.",
    },
    intro: {
      words: ["hoofdstad", "museum", "zaal", "kast", "fossiel"],
      pills: ["hebzijn", "sup"],
    },
    paragraphs: [
      {
        nl: "{{Tom en Lisa zijn met de trein naar Haarlem gegaan.|hebzijn}} Haarlem is de hoofdstad van Noord-Holland, niet Amsterdam!",
        en: "Tom and Lisa have gone to Haarlem by train. Haarlem is the capital of Noord-Holland, not Amsterdam!",
      },
      {
        nl: "Ze lopen over de Grote Markt en wandelen langs het water van het Spaarne.",
        en: "They walk across the Grote Markt and stroll along the water of the Spaarne.",
      },
      {
        nl: "{{Daarna bezoeken ze het oudste museum van Nederland.|sup}} Het is al meer dan tweehonderd jaar open.",
        en: "After that they visit the oldest museum in the Netherlands. It has been open for more than two hundred years.",
      },
      {
        nl: "In een grote ovale zaal staan oude kasten vol stenen, fossielen en instrumenten. \"Het is alsof de tijd hier stilstaat,\" zegt Lisa.",
        en: "In a big oval hall there are old cabinets full of stones, fossils and instruments. \"It's as if time stands still here,\" says Lisa.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Tom en Lisa ___ met de trein naar Haarlem gegaan.”", options: ["zijn", "hebben", "worden"], answer: 0 },
      { q: "Which word fits? “Ze bezoeken het ___ museum van Nederland.”", options: ["oudste", "ouder", "oud"], answer: 0 },
      { q: "What does “de hoofdstad” mean?", options: ["the capital", "the main street", "the old town"], answer: 0 },
    ],
  },
  {
    id: "de-huisartsenpost",
    title: "De huisartsenpost",
    titleEn: "The GP post",
    emoji: "🩺",
    topic: "Health",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "After hours: call the huisartsenpost",
      text: "In the evening, at night and at weekends you call the huisartsenpost (out-of-hours GP service) when something can't wait for your own doctor. You always call first: an assistant asks questions and decides whether you need to come in. For life-threatening emergencies you call 112. The huisartsenpost does not count towards your deductible (eigen risico).",
    },
    intro: {
      words: ["koorts", "oor", "huisartsenpost", "assistent", "erg"],
      pills: ["als", "te"],
    },
    paragraphs: [
      {
        nl: "Op zaterdagavond heeft Tom hoge koorts en veel pijn in zijn oor. De praktijk van zijn huisarts is dicht.",
        en: "On Saturday evening Tom has a high fever and a lot of pain in his ear. His GP's practice is closed.",
      },
      {
        nl: "{{\"Als de huisarts dicht is, bel je de huisartsenpost,\" zegt Lisa.|als}} \"Je mag er niet zomaar naartoe gaan.\"",
        en: "\"If the GP is closed, you call the huisartsenpost,\" says Lisa. \"You can't just go there.\"",
      },
      {
        nl: "Tom belt. Een assistent stelt veel vragen. {{\"U hoeft vanavond niet te komen,\" zegt ze.|te}} \"Neem paracetamol en bel maandag uw eigen huisarts.\"",
        en: "Tom calls. An assistant asks a lot of questions. \"You don't need to come tonight,\" she says. \"Take paracetamol and call your own GP on Monday.\"",
      },
      {
        nl: "Als het erger wordt, mag hij altijd terugbellen. Tom gaat met een warme kruik naar bed.",
        en: "If it gets worse, he can always call back. Tom goes to bed with a hot-water bottle.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Als de huisarts dicht is, bel je de huisartsenpost.", "Als de huisarts dicht is, je belt de huisartsenpost.", "Als de huisarts is dicht, bel je de huisartsenpost."], answer: 0 },
      { q: "Which word fits? “U hoeft vanavond niet ___ komen.”", options: ["te", "om", "naar"], answer: 0 },
      { q: "What does “koorts” mean?", options: ["fever", "a cough", "a headache"], answer: 0 },
    ],
  },
  {
    id: "het-openluchtmuseum",
    title: "Het Openluchtmuseum",
    titleEn: "The Open Air Museum",
    emoji: "🏡",
    topic: "Museums",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "A whole country in one park",
      text: "Near Arnhem, the capital of Gelderland, lies the Nederlands Openluchtmuseum (Netherlands Open Air Museum), founded in 1912 after Scandinavian examples. Real houses, farms, mills and workshops from all over the country were moved there, and staff show how people lived and worked in the past.",
    },
    intro: {
      words: ["boerderij", "gebouw", "molen", "wasbord", "zwaar"],
      pills: ["waswas", "erprep"],
    },
    paragraphs: [
      {
        nl: "Bij Arnhem, de hoofdstad van Gelderland, ligt een groot park vol oude huizen, boerderijen en molens.",
        en: "Near Arnhem, the capital of Gelderland, there is a big park full of old houses, farms and windmills.",
      },
      {
        nl: "De gebouwen stonden eerst in andere delen van Nederland. Later zijn ze naar het museum gebracht.",
        en: "The buildings first stood in other parts of the Netherlands. Later they were brought to the museum.",
      },
      {
        nl: "In een oude boerderij laat een medewerker zien hoe mensen vroeger hun kleren wasten. {{Het werk was zwaar en er waren geen machines.|waswas}}",
        en: "In an old farmhouse a staff member shows how people used to wash their clothes. The work was hard and there were no machines.",
      },
      {
        nl: "Tom mag het zelf proberen op een wasbord. {{\"Ik ben er niet blij mee,\" lacht hij.|erprep}} \"Mijn armen doen pijn!\"",
        en: "Tom may try it himself on a washboard. \"I'm not happy with it,\" he laughs. \"My arms hurt!\"",
      },
    ],
    quiz: [
      { q: "Which word fits? “Vroeger ___ het werk zwaar.”", options: ["was", "waren", "heeft"], answer: 0 },
      { q: "What does “Ik ben er niet blij mee” mean?", options: ["I'm not happy with it.", "I'm not there with him.", "I'm not happy to be there."], answer: 0 },
      { q: "What does “de boerderij” mean?", options: ["the farm", "the factory", "the mill"], answer: 0 },
    ],
  },
  {
    id: "trakteren",
    title: "Trakteren",
    titleEn: "Treating",
    emoji: "🎂",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Your birthday, your treat",
      text: "In many Dutch workplaces the person whose birthday it is brings the treats (trakteren): cake, biscuits or something savoury for the colleagues, often with the morning coffee. Customs differ per company, so it is wise to ask how it works at yours. Colleagues congratulate you with “Gefeliciteerd!”",
    },
    intro: {
      words: ["jarig", "taart", "trakteren", "kantine", "feliciteren"],
      pills: ["refl", "zou"],
    },
    paragraphs: [
      {
        nl: "Vandaag is Lisa jarig. {{Ze haast zich naar de bakker voordat ze naar haar werk gaat.|refl}}",
        en: "Today is Lisa's birthday. She hurries to the baker's before she goes to work.",
      },
      {
        nl: "Ze koopt een grote appeltaart, want op haar werk trakteert de jarige zelf.",
        en: "She buys a big apple pie, because at her work the person with the birthday brings the treats.",
      },
      {
        nl: "Om elf uur zet ze de taart in de kantine. Haar collega's komen haar feliciteren en zingen een liedje.",
        en: "At eleven o'clock she puts the pie in the canteen. Her colleagues come to congratulate her and sing a song.",
      },
      {
        nl: "{{\"Zou jij ook een stuk willen?\" vraagt Lisa aan een nieuwe collega.|zou}} \"Graag,\" zegt hij. \"En gefeliciteerd!\"",
        en: "\"Would you like a piece too?\" Lisa asks a new colleague. \"Yes, please,\" he says. \"And happy birthday!\"",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Ze haast zich naar de bakker.", "Ze haast haar naar de bakker.", "Ze haast me naar de bakker."], answer: 0 },
      { q: "What does “de jarige” mean?", options: ["the person whose birthday it is", "the youngest colleague", "the boss"], answer: 0 },
      { q: "Which word fits? “___ jij ook een stuk willen?”", options: ["Zou", "Zal", "Wil"], answer: 0 },
    ],
  },
  {
    id: "de-hortus-in-leiden",
    title: "De Hortus in Leiden",
    titleEn: "The Hortus in Leiden",
    emoji: "🌿",
    topic: "Nature",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Leiden: the oldest university and garden",
      text: "Leiden University, founded in 1575, is the oldest university in the Netherlands. Its Hortus botanicus was started in 1590 as a garden of medicinal plants for the students, and it is the oldest botanical garden in the country. Some of the first tulips in the Netherlands were grown there in the 1590s.",
    },
    intro: {
      words: ["tuin", "plant", "medicijn", "kas", "kweken"],
      pills: ["die", "sep"],
    },
    paragraphs: [
      {
        nl: "Tom en Lisa zijn in Leiden, een oude studentenstad in Zuid-Holland. Ze bezoeken de Hortus, de oudste botanische tuin van Nederland.",
        en: "Tom and Lisa are in Leiden, an old student town in Zuid-Holland. They visit the Hortus, the oldest botanical garden in the Netherlands.",
      },
      {
        nl: "{{Vroeger kweekten ze hier planten die je als medicijn kon gebruiken.|die}}",
        en: "In the past they grew plants here that you could use as medicine.",
      },
      {
        nl: "In een warme kas staan planten uit de hele wereld. {{Tom doet zijn jas uit, want het is daar heel warm.|sep}}",
        en: "In a warm greenhouse there are plants from all over the world. Tom takes off his coat, because it is very warm in there.",
      },
      {
        nl: "Lisa leest op een bordje dat hier al heel vroeg tulpen groeiden. \"Dus zonder deze tuin misschien geen Keukenhof,\" lacht ze.",
        en: "Lisa reads on a little sign that tulips grew here very early on. \"So without this garden maybe no Keukenhof,\" she laughs.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Tom doet zijn jas uit.", "Tom uitdoet zijn jas.", "Tom doet uit zijn jas."], answer: 0 },
      { q: "Which word fits? “Ze kweekten planten ___ je als medicijn kon gebruiken.”", options: ["die", "dat", "wie"], answer: 0 },
      { q: "What does “de kas” mean?", options: ["the greenhouse", "the cash desk", "the garden path"], answer: 0 },
    ],
  },
  {
    id: "krokusvakantie",
    title: "Krokusvakantie",
    titleEn: "Crocus holiday",
    emoji: "🎿",
    topic: "Calendar",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Three regions, three holiday dates",
      text: "The Netherlands spreads its school holidays over three regions (Noord, Midden and Zuid), so that not everyone has time off at the same moment. The spring holiday in February is called krokusvakantie (crocus holiday) or voorjaarsvakantie; in the south it is usually planned around carnival. It is a popular week for a winter sports trip.",
    },
    intro: {
      words: ["krokusvakantie", "buurvrouw", "sneeuw", "regio", "tegelijk"],
      pills: ["als", "wens"],
    },
    paragraphs: [
      {
        nl: "Het is februari en bijna krokusvakantie. De buurvrouw gaat met haar kinderen naar de sneeuw.",
        en: "It is February and almost the crocus holiday. The neighbour is going to the snow with her children.",
      },
      {
        nl: "Maar niet alle scholen zijn tegelijk vrij. Nederland is verdeeld in drie regio's: noord, midden en zuid.",
        en: "But not all schools are off at the same time. The Netherlands is divided into three regions: north, middle and south.",
      },
      {
        nl: "{{\"Als alle scholen tegelijk vrij zijn, staan de wegen vol,\" legt de buurvrouw uit.|als}}",
        en: "\"If all schools are off at the same time, the roads are full,\" the neighbour explains.",
      },
      {
        nl: "{{\"Ik zou willen dat ik ook vakantie had,\" zucht Tom.|wens}} Maar hij moet gewoon werken.",
        en: "\"I wish I had a holiday too,\" Tom sighs. But he simply has to work.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Als alle scholen vrij zijn, staan de wegen vol.", "Als alle scholen vrij zijn, de wegen staan vol.", "Als alle scholen zijn vrij, staan de wegen vol."], answer: 0 },
      { q: "What does “Ik zou willen dat ik ook vakantie had” mean?", options: ["I wish I had a holiday too.", "I will have a holiday too.", "I had a holiday too."], answer: 0 },
      { q: "What does “tegelijk” mean?", options: ["at the same time", "together with friends", "too late"], answer: 0 },
    ],
  },
  {
    id: "naar-de-bibliotheek",
    title: "Naar de bibliotheek",
    titleEn: "To the library",
    emoji: "📚",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Free library membership until 18",
      text: "Dutch public libraries are required by law to offer free membership to children and teenagers up to 18. Adults usually pay for a subscription, although more and more libraries offer free or cheaper membership to young adults. About three in four young people under 18 are members.",
    },
    intro: {
      words: ["bibliotheek", "pasje", "lid", "lenen", "abonnement"],
      pills: ["indirect", "comp"],
    },
    paragraphs: [
      {
        nl: "Het regent, dus Tom en Lisa gaan naar de bibliotheek.",
        en: "It is raining, so Tom and Lisa go to the library.",
      },
      {
        nl: "{{Tom vraagt aan de medewerker of hij een pasje kan krijgen.|indirect}} \"Natuurlijk,\" zegt ze. \"Volwassenen betalen voor een abonnement, maar kinderen tot achttien jaar zijn gratis lid.\"",
        en: "Tom asks the staff member whether he can get a library card. \"Of course,\" she says. \"Adults pay for a subscription, but children up to eighteen are members for free.\"",
      },
      {
        nl: "Lisa leent drie boeken en een strip. {{\"Lenen is veel goedkoper dan kopen,\" zegt ze.|comp}}",
        en: "Lisa borrows three books and a comic. \"Borrowing is much cheaper than buying,\" she says.",
      },
      {
        nl: "Over een paar weken moeten de boeken terug. Tom zet een herinnering in zijn telefoon, want anders vergeet hij het.",
        en: "In a few weeks the books have to go back. Tom puts a reminder in his phone, because otherwise he forgets.",
      },
    ],
    quiz: [
      { q: "Which sentence is correct?", options: ["Tom vraagt of hij een pasje kan krijgen.", "Tom vraagt of kan hij een pasje krijgen.", "Tom vraagt of hij kan een pasje krijgen."], answer: 0 },
      { q: "Which word fits? “Lenen is veel ___ dan kopen.”", options: ["goedkoper", "goedkoop", "goedkoopst"], answer: 0 },
      { q: "What does “lenen” mean?", options: ["to borrow", "to buy", "to sell"], answer: 0 },
    ],
  },
  {
    id: "verhuizen",
    title: "Verhuizen",
    titleEn: "Moving house",
    emoji: "📦",
    topic: "Everyday life",
    level: "A2",
    difficulty: 10,
    insight: {
      title: "Moved? Tell the municipality within five days",
      text: "When you move house in the Netherlands, you must report your new address to the municipality where you go to live: at most four weeks before and at the latest five days after the move. Most people do it online with DigiD. If you are late, you are registered from the date you report it, which can affect benefits, and you may get a fine.",
    },
    intro: {
      words: ["verhuizen", "doos", "gemeente", "adres", "doorgeven"],
      pills: ["hebzijn", "modpast"],
    },
    paragraphs: [
      {
        nl: "{{Tom en Lisa zijn vorige week verhuisd.|hebzijn}} Overal in de nieuwe flat staan nog dozen.",
        en: "Tom and Lisa moved house last week. There are still boxes everywhere in the new flat.",
      },
      {
        nl: "\"Hebben we ons nieuwe adres al aan de gemeente doorgegeven?\" vraagt Lisa opeens.",
        en: "\"Have we already given our new address to the municipality?\" Lisa suddenly asks.",
      },
      {
        nl: "Tom kijkt op de website van de gemeente. {{Dat moest binnen vijf dagen na de verhuizing.|modpast}} Vandaag is dag vier!",
        en: "Tom looks at the municipality's website. That had to be done within five days of the move. Today is day four!",
      },
      {
        nl: "Snel logt hij in met zijn DigiD en geeft hij het adres door. \"Op tijd!\" roept hij.",
        en: "Quickly he logs in with his DigiD and passes on the address. \"Just in time!\" he calls out.",
      },
    ],
    quiz: [
      { q: "Which word fits? “Tom en Lisa ___ vorige week verhuisd.”", options: ["zijn", "hebben", "worden"], answer: 0 },
      { q: "What does “Dat moest binnen vijf dagen” mean?", options: ["That had to be done within five days.", "That can be done in five days.", "That will take five days."], answer: 0 },
      { q: "What does “doorgeven” mean in “het adres doorgeven”?", options: ["to pass on, to report", "to forget", "to change"], answer: 0 },
    ],
  },
];
