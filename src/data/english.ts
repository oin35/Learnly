/**
 * English words: less common words you meet in articles more than in conversation.
 * Each word has a short English meaning, the Turkish meaning and two example sentences that use the word itself.
 * The daily run adds 3 new words at the END of this list (see docs/DAILY-RUN.md).
 */
export type EnPos = "noun" | "verb" | "adjective" | "adverb";

export interface EnWord {
  /** The word itself, lowercase; also its id */
  word: string;
  pos: EnPos;
  /** A short, plain English meaning */
  en: string;
  /** Turkish meaning (one or two common translations) */
  tr: string;
  /** Two example sentences that contain the word exactly as written above */
  examples: [string, string];
}

export const englishWords: EnWord[] = [
  {
    word: "frugality",
    pos: "noun",
    en: "being careful not to spend more money than needed",
    tr: "tutumluluk",
    examples: [
      "Her frugality allowed her to retire at fifty.",
      "The company praised frugality, yet its managers still flew business class.",
    ],
  },
  {
    word: "remedy",
    pos: "noun",
    en: "a way to fix a problem; also a medicine",
    tr: "çare, çözüm",
    examples: [
      "There is no quick remedy for slow economic growth.",
      "My grandmother swore by honey and lemon as a remedy for a sore throat.",
    ],
  },
  {
    word: "redundant",
    pos: "adjective",
    en: "not needed, because something else already does the job",
    tr: "gereksiz, fazla",
    examples: [
      "Cut the redundant sentences and the report will be half as long.",
      "The old server became redundant once everything moved to the cloud.",
    ],
  },
  {
    word: "ubiquitous",
    pos: "adjective",
    en: "found everywhere",
    tr: "her yerde bulunan, yaygın",
    examples: [
      "Smartphones have become ubiquitous in less than twenty years.",
      "Bicycles are ubiquitous in Dutch cities.",
    ],
  },
  {
    word: "mitigate",
    pos: "verb",
    en: "to make something bad less serious",
    tr: "hafifletmek, azaltmak",
    examples: [
      "New dikes help mitigate the risk of flooding.",
      "The bank tried to mitigate its losses by selling the shares early.",
    ],
  },
  {
    word: "scrutiny",
    pos: "noun",
    en: "careful and detailed examination",
    tr: "titiz inceleme, sıkı denetim",
    examples: [
      "The deal is now under scrutiny by the competition authority.",
      "His story did not survive close scrutiny.",
    ],
  },
  {
    word: "candid",
    pos: "adjective",
    en: "honest and direct, even when the truth is unpleasant",
    tr: "açık sözlü, samimi",
    examples: [
      "In a candid interview, the CEO admitted the launch had failed.",
      "Thank you for your candid feedback on my presentation.",
    ],
  },
  {
    word: "meticulous",
    pos: "adjective",
    en: "very careful about every detail",
    tr: "titiz, çok dikkatli",
    examples: [
      "The restoration of the painting took two years of meticulous work.",
      "She keeps meticulous records of every expense.",
    ],
  },
  {
    word: "ambiguous",
    pos: "adjective",
    en: "possible to understand in more than one way",
    tr: "belirsiz, iki anlamlı",
    examples: [
      "The contract was ambiguous about who pays for repairs.",
      "His answer was deliberately ambiguous.",
    ],
  },
  {
    word: "pragmatic",
    pos: "adjective",
    en: "dealing with problems in a practical, realistic way",
    tr: "pragmatik, gerçekçi",
    examples: [
      "The minister took a pragmatic approach and dropped the costly plan.",
      "Renting first was a pragmatic choice before buying a house.",
    ],
  },
  {
    word: "resilient",
    pos: "adjective",
    en: "able to recover quickly after something difficult",
    tr: "dayanıklı, çabuk toparlanan",
    examples: [
      "The local economy proved resilient after the crisis.",
      "Children are often more resilient than adults expect.",
    ],
  },
  {
    word: "scarcity",
    pos: "noun",
    en: "a situation in which there is not enough of something",
    tr: "kıtlık, azlık",
    examples: [
      "The scarcity of housing pushes rents up every year.",
      "Water scarcity is a growing problem in southern Europe.",
    ],
  },
  {
    word: "ephemeral",
    pos: "adjective",
    en: "lasting only a very short time",
    tr: "geçici, kısa ömürlü",
    examples: [
      "Social media fame is often ephemeral.",
      "The ephemeral beauty of the tulip fields draws crowds every April.",
    ],
  },
  {
    word: "complacent",
    pos: "adjective",
    en: "too pleased with how things are, so you stop trying or paying attention",
    tr: "rehavete kapılmış, fazla kendinden emin",
    examples: [
      "After years of growth, the company became complacent and lost its lead.",
      "Do not get complacent just because the first tests went well.",
    ],
  },
  {
    word: "exacerbate",
    pos: "verb",
    en: "to make a problem or a bad situation worse",
    tr: "kötüleştirmek, şiddetlendirmek",
    examples: [
      "High interest rates may exacerbate the housing shortage.",
      "Scratching will only exacerbate the itch.",
    ],
  },
  {
    word: "conundrum",
    pos: "noun",
    en: "a confusing and difficult problem with no easy answer",
    tr: "içinden çıkılmaz sorun, bilmece",
    examples: [
      "Where to build new homes is a real conundrum for a small, crowded country.",
      "Choosing between the two job offers was a conundrum.",
    ],
  },
  {
    word: "lethargic",
    pos: "adjective",
    en: "tired, slow and without energy",
    tr: "uyuşuk, halsiz",
    examples: [
      "The heat made everyone lethargic by the afternoon.",
      "After the flu he felt lethargic for a week.",
    ],
  },
  {
    word: "meander",
    pos: "verb",
    en: "to follow a winding route; to wander slowly without a clear aim",
    tr: "kıvrılarak akmak; amaçsızca dolaşmak",
    examples: [
      "The river meanders through the green polders.",
      "We let the conversation meander from politics to football.",
    ],
  },
  {
    word: "tenacious",
    pos: "adjective",
    en: "not giving up easily; holding on firmly",
    tr: "azimli, inatçı",
    examples: [
      "A tenacious reporter spent two years uncovering the scandal.",
      "Weeds are tenacious: they come back every spring.",
    ],
  },
  {
    word: "nuance",
    pos: "noun",
    en: "a small, subtle difference in meaning, colour or feeling",
    tr: "nüans, ince ayrım",
    examples: [
      "The translation lost much of the nuance of the original poem.",
      "Good debates leave room for nuance.",
    ],
  },
  {
    word: "procrastinate",
    pos: "verb",
    en: "to keep delaying something you should do",
    tr: "ertelemek, işi sürüncemede bırakmak",
    examples: [
      "I tend to procrastinate when a task feels too big.",
      "Students who procrastinate often study all night before the exam.",
    ],
  },
  {
    word: "eloquent",
    pos: "adjective",
    en: "speaking or writing clearly and in a way that moves people",
    tr: "etkili konuşan, belagatli",
    examples: [
      "She gave an eloquent speech about the value of public libraries.",
      "His silence was more eloquent than any answer.",
    ],
  },
  {
    word: "frivolous",
    pos: "adjective",
    en: "not serious or important; spending money or time on silly things",
    tr: "ciddiyetsiz, havai, önemsiz",
    examples: [
      "The court threw out the frivolous complaint.",
      "He cut all frivolous spending to save for a house.",
    ],
  },
  {
    word: "reluctant",
    pos: "adjective",
    en: "not wanting to do something, so you do it slowly or not at all",
    tr: "isteksiz, gönülsüz",
    examples: [
      "Banks are reluctant to lend money to new companies.",
      "She was reluctant to leave the party so early.",
    ],
  },
  {
    word: "obsolete",
    pos: "adjective",
    en: "no longer used or needed, because something newer has replaced it",
    tr: "modası geçmiş, kullanım dışı",
    examples: [
      "Fax machines became obsolete once everyone had email.",
      "The new law makes the old permit obsolete.",
    ],
  },
  {
    word: "lucrative",
    pos: "adjective",
    en: "making a lot of money",
    tr: "kârlı, kazançlı",
    examples: [
      "Selling coffee turned out to be a lucrative business.",
      "She turned down a lucrative offer to stay in her home town.",
    ],
  },
  {
    word: "deteriorate",
    pos: "verb",
    en: "to become worse",
    tr: "kötüleşmek, bozulmak",
    examples: [
      "The old bridge began to deteriorate after years without repairs.",
      "If the weather continues to deteriorate, the match will be cancelled.",
    ],
  },
  {
    word: "ambivalent",
    pos: "adjective",
    en: "having mixed feelings about something, both positive and negative",
    tr: "kararsız, ikircikli",
    examples: [
      "Many residents are ambivalent about the new tourist attraction.",
      "She felt ambivalent about moving abroad.",
    ],
  },
  {
    word: "scrupulous",
    pos: "adjective",
    en: "very careful to do things correctly and honestly",
    tr: "titiz, dürüst ve özenli",
    examples: [
      "The accountant was scrupulous about every receipt.",
      "A scrupulous reporter checks each fact twice.",
    ],
  },
  {
    word: "galvanize",
    pos: "verb",
    en: "to shock or excite people into taking action",
    tr: "harekete geçirmek, canlandırmak",
    examples: [
      "The flood helped galvanize support for stronger dikes.",
      "Her speech managed to galvanize the tired team.",
    ],
  },
  {
    word: "inevitable",
    pos: "adjective",
    en: "certain to happen; impossible to avoid",
    tr: "kaçınılmaz",
    examples: [
      "With so much rain, a few flooded cellars were inevitable.",
      "Some mistakes are inevitable when you learn a new language.",
    ],
  },
  {
    word: "benevolent",
    pos: "adjective",
    en: "kind and wanting to help others",
    tr: "iyiliksever, hayırsever",
    examples: [
      "A benevolent neighbour paid for the children's new playground.",
      "The old king was remembered as a benevolent ruler.",
    ],
  },
  {
    word: "ostensibly",
    pos: "adverb",
    en: "seemingly or officially, though perhaps not really",
    tr: "görünüşte, sözde",
    examples: [
      "The meeting was ostensibly about the budget, but everyone talked about the merger.",
      "He left early, ostensibly to catch a train.",
    ],
  },
  {
    word: "dubious",
    pos: "adjective",
    en: "probably not true, honest or good; also: doubtful about something",
    tr: "şüpheli, kuşkulu",
    examples: [
      "The website made some dubious claims about its health products.",
      "I was dubious about the plan at first, but it worked.",
    ],
  },
  {
    word: "mundane",
    pos: "adjective",
    en: "ordinary and not interesting",
    tr: "sıradan, yavan",
    examples: [
      "Most of the job is mundane paperwork.",
      "She finds beauty in mundane things, like rain on a window.",
    ],
  },
  {
    word: "insinuate",
    pos: "verb",
    en: "to suggest something unpleasant in an indirect way",
    tr: "ima etmek, üstü kapalı söylemek",
    examples: [
      "Are you trying to insinuate that I lied?",
      "The article seemed to insinuate that the mayor knew about the deal.",
    ],
  },
  {
    word: "plausible",
    pos: "adjective",
    en: "seeming reasonable or likely to be true",
    tr: "akla yatkın, makul",
    examples: [
      "His excuse sounded plausible, so nobody checked it.",
      "Scientists are looking for a plausible explanation for the warm winter.",
    ],
  },
  {
    word: "vindicate",
    pos: "verb",
    en: "to show that someone or something was right after all",
    tr: "haklı çıkarmak, aklamak",
    examples: [
      "The test results will vindicate the engineers who warned about the bridge.",
      "She felt vindicated when the plan finally worked.",
    ],
  },
  {
    word: "austere",
    pos: "adjective",
    en: "very simple and plain, without comfort or decoration; also: strict",
    tr: "sade, gösterişsiz; sert, katı",
    examples: [
      "The monks lived in small, austere rooms.",
      "The government announced an austere budget for next year.",
    ],
  },
  {
    word: "conspicuous",
    pos: "adjective",
    en: "very easy to see or notice",
    tr: "göze çarpan, dikkat çekici",
    examples: [
      "The bright orange bike was conspicuous among the black ones.",
      "His absence at the meeting was conspicuous.",
    ],
  },
  {
    word: "diligent",
    pos: "adjective",
    en: "working hard and carefully",
    tr: "çalışkan, özenli",
    examples: [
      "A diligent student reviews her notes every evening.",
      "Thanks to diligent checks, the error was found before printing.",
    ],
  },
  {
    word: "rhetoric",
    pos: "noun",
    en: "language used to persuade people, often impressive but not sincere",
    tr: "söylem, retorik",
    examples: [
      "The campaign was full of rhetoric but short on real plans.",
      "Behind the rhetoric, little has changed for the residents.",
    ],
  },
  {
    word: "nonchalant",
    pos: "adjective",
    en: "calm and relaxed, as if you do not care or worry",
    tr: "kayıtsız, umursamaz, rahat",
    examples: [
      "He gave a nonchalant shrug when they told him he had won.",
      "Her nonchalant tone hid how nervous she really was.",
    ],
  },
  {
    word: "tedious",
    pos: "adjective",
    en: "long, slow and boring",
    tr: "sıkıcı, usandırıcı",
    examples: [
      "Filling in the tax forms is a tedious job.",
      "The meeting was so tedious that half the room checked their phones.",
    ],
  },
  {
    word: "reconcile",
    pos: "verb",
    en: "to bring two things or people back into agreement",
    tr: "uzlaştırmak, bağdaştırmak, barıştırmak",
    examples: [
      "It is hard to reconcile low taxes with better public services.",
      "The two brothers tried to reconcile after years without speaking.",
    ],
  },
  {
    word: "precarious",
    pos: "adjective",
    en: "not safe or certain; likely to fall or go wrong",
    tr: "tehlikeli, güvencesiz, belirsiz",
    examples: [
      "Many young workers have precarious contracts with no fixed hours.",
      "The ladder stood in a precarious position on the wet floor.",
    ],
  },
  {
    word: "eclectic",
    pos: "adjective",
    en: "made of many different styles or sources",
    tr: "eklektik, çok çeşitli",
    examples: [
      "The café has an eclectic mix of old furniture.",
      "Her taste in music is eclectic, from jazz to Turkish pop.",
    ],
  },
  {
    word: "zealous",
    pos: "adjective",
    en: "full of strong enthusiasm, sometimes too much",
    tr: "gayretli, şevkli, aşırı hevesli",
    examples: [
      "A zealous ticket inspector checked every passenger twice.",
      "The new manager was zealous about cutting costs.",
    ],
  },
  {
    word: "unprecedented",
    pos: "adjective",
    en: "never having happened or existed before",
    tr: "eşi görülmemiş, emsalsiz",
    examples: [
      "The storm caused unprecedented damage along the coast.",
      "Prices rose at an unprecedented speed last year.",
    ],
  },
  {
    word: "succinct",
    pos: "adjective",
    en: "clear and short, using few words",
    tr: "kısa ve öz, özlü",
    examples: [
      "Please keep your answer succinct: two sentences at most.",
      "The report ends with a succinct summary of the main risks.",
    ],
  },
  {
    word: "lenient",
    pos: "adjective",
    en: "not as strict as expected when punishing or judging",
    tr: "hoşgörülü, müsamahakâr",
    examples: [
      "The judge gave him a lenient sentence because it was his first offence.",
      "My parents were lenient about bedtime during the holidays.",
    ],
  },
  {
    word: "pertinent",
    pos: "adjective",
    en: "directly connected to the subject being discussed",
    tr: "ilgili, yerinde, konuyla doğrudan bağlantılı",
    examples: [
      "She asked a pertinent question about the cost of the plan.",
      "Please keep your comments pertinent to the topic.",
    ],
  },
  {
    word: "superficial",
    pos: "adjective",
    en: "only on the surface; not deep or serious",
    tr: "yüzeysel, sığ",
    examples: [
      "The cut was superficial and healed in a few days.",
      "The article gave only a superficial view of the problem.",
    ],
  },
  {
    word: "corroborate",
    pos: "verb",
    en: "to support a claim with new evidence or information",
    tr: "doğrulamak, teyit etmek",
    examples: [
      "Two witnesses were able to corroborate her story.",
      "No other study has yet managed to corroborate these results.",
    ],
  },
  {
    word: "tenuous",
    pos: "adjective",
    en: "very weak or thin; easily broken or doubted",
    tr: "zayıf, çürük, pamuk ipliğine bağlı",
    examples: [
      "The link between the two events is tenuous at best.",
      "The coalition kept a tenuous majority of one seat.",
    ],
  },
  {
    word: "pivotal",
    pos: "adjective",
    en: "of central importance; the point everything turns on",
    tr: "kilit, belirleyici, çok önemli",
    examples: [
      "The final match was a pivotal moment in her career.",
      "Ports play a pivotal role in the Dutch economy.",
    ],
  },
  {
    word: "elusive",
    pos: "adjective",
    en: "hard to find, catch or achieve",
    tr: "yakalanması zor, ele geçmez",
    examples: [
      "The beaver is an elusive animal that mostly comes out at night.",
      "For years, a solution to the housing crisis has remained elusive.",
    ],
  },
  {
    word: "fortuitous",
    pos: "adjective",
    en: "happening by chance, usually in a lucky way",
    tr: "tesadüfi, şans eseri olan",
    examples: [
      "Their meeting at the station was entirely fortuitous.",
      "A fortuitous gap in the clouds let us see the eclipse.",
    ],
  },
  {
    word: "cogent",
    pos: "adjective",
    en: "clear, logical and convincing",
    tr: "ikna edici, güçlü, mantıklı",
    examples: [
      "She made a cogent case for building more cycle paths.",
      "The report offers no cogent reason for the delay.",
    ],
  },
  {
    word: "facetious",
    pos: "adjective",
    en: "joking about serious things in a way that is not appropriate",
    tr: "yersiz şakalar yapan, ciddiyetsiz",
    examples: [
      "He made a facetious remark during the safety briefing.",
      "I was being facetious; of course I'll help you move.",
    ],
  },
  {
    word: "anecdotal",
    pos: "adjective",
    en: "based on personal stories rather than careful research",
    tr: "kişisel anlatılara dayanan, kanıtsız",
    examples: [
      "The evidence that the diet works is purely anecdotal.",
      "Anecdotal reports suggest the new rule has changed little.",
    ],
  },
  {
    word: "ominous",
    pos: "adjective",
    en: "suggesting that something bad is going to happen",
    tr: "uğursuz, kötüye işaret eden",
    examples: [
      "Dark, ominous clouds gathered over the sea.",
      "There was an ominous silence after the announcement.",
    ],
  },
  {
    word: "sporadic",
    pos: "adjective",
    en: "happening only now and then, not regularly",
    tr: "seyrek, ara sıra olan, düzensiz",
    examples: [
      "The forecast is for sporadic showers in the afternoon.",
      "Contact between the two families has been sporadic.",
    ],
  },
  {
    word: "prudent",
    pos: "adjective",
    en: "careful and sensible, thinking about the future",
    tr: "tedbirli, sağduyulu",
    examples: [
      "It would be prudent to book your tickets early.",
      "She made a prudent decision to save part of her salary.",
    ],
  },
  {
    word: "jeopardize",
    pos: "verb",
    en: "to put something in danger of being harmed or lost",
    tr: "tehlikeye atmak",
    examples: [
      "One careless mistake could jeopardize the whole project.",
      "He did not want to jeopardize his friendship with her.",
    ],
  },
  {
    word: "reticent",
    pos: "adjective",
    en: "not willing to say much about your thoughts or feelings",
    tr: "suskun, ağzı sıkı, çekingen",
    examples: [
      "He is reticent about his plans for next year.",
      "The normally reticent manager spoke openly at the meeting.",
    ],
  },
  {
    word: "arduous",
    pos: "adjective",
    en: "needing a lot of effort and hard work over a long time",
    tr: "zahmetli, çetin, yorucu",
    examples: [
      "The climb to the top was long and arduous.",
      "Finding a flat in the city can be an arduous process.",
    ],
  },
  {
    word: "tangible",
    pos: "adjective",
    en: "real and clear enough to be seen, felt or measured",
    tr: "somut, elle tutulur",
    examples: [
      "The new plan has brought tangible results for local schools.",
      "There is no tangible evidence that the policy works.",
    ],
  },
  {
    word: "deter",
    pos: "verb",
    en: "to make someone decide not to do something",
    tr: "caydırmak, vazgeçirmek",
    examples: [
      "High prices deter many young people from buying a house.",
      "Cameras were installed to deter thieves.",
    ],
  },
  {
    word: "inherent",
    pos: "adjective",
    en: "being a natural and permanent part of something",
    tr: "doğasında olan, içkin",
    examples: [
      "Every investment carries some inherent risk.",
      "There is an inherent tension between speed and quality.",
    ],
  },
  {
    word: "rampant",
    pos: "adjective",
    en: "spreading or happening a lot, in a way that is hard to control",
    tr: "yaygın, kontrolsüz biçimde artan",
    examples: [
      "Rumours were rampant after the sudden announcement.",
      "The report warns of rampant fraud in online ticket sales.",
    ],
  },
  {
    word: "lament",
    pos: "verb",
    en: "to express sadness or regret about something",
    tr: "yakınmak, hayıflanmak, ağıt yakmak",
    examples: [
      "Older residents lament the loss of the local market.",
      "She lamented that she had never learned to play the piano.",
    ],
  },
  {
    word: "wary",
    pos: "adjective",
    en: "careful because you think something might be dangerous or cause problems",
    tr: "temkinli, ihtiyatlı",
    examples: [
      "Be wary of emails that ask for your bank details.",
      "Investors are wary of putting more money into the project.",
    ],
  },
  {
    word: "trivial",
    pos: "adjective",
    en: "small and not important",
    tr: "önemsiz, sıradan",
    examples: [
      "They argued for an hour about a trivial detail.",
      "The fix looked trivial, but it took all afternoon.",
    ],
  },
  {
    word: "ponder",
    pos: "verb",
    en: "to think carefully about something for a long time",
    tr: "derin derin düşünmek, kafa yormak",
    examples: [
      "She paused to ponder the question before answering.",
      "He spent the evening pondering his next move.",
    ],
  },
  {
    word: "daunting",
    pos: "adjective",
    en: "making you feel worried that something will be difficult",
    tr: "göz korkutucu, yıldırıcı",
    examples: [
      "Moving to a new country can be a daunting experience.",
      "The list of repairs looked daunting at first.",
    ],
  },
  {
    word: "stoic",
    pos: "adjective",
    en: "accepting pain or trouble calmly, without complaining",
    tr: "metanetli, sabırlı, soğukkanlı",
    examples: [
      "She remained stoic throughout the long hospital stay.",
      "The fans were stoic about another rainy match.",
    ],
  },
  {
    word: "culminate",
    pos: "verb",
    en: "to reach a final, often important, point after a series of events",
    tr: "doruğa ulaşmak, sonuçlanmak",
    examples: [
      "Months of planning will culminate in a big opening night.",
      "The protests culminated in a change of policy.",
    ],
  },
  {
    word: "meagre",
    pos: "adjective",
    en: "very small in amount and not enough",
    tr: "yetersiz, kıt, cılız",
    examples: [
      "They lived on a meagre income for years.",
      "The meagre results did not justify the cost.",
    ],
  },
  {
    word: "elated",
    pos: "adjective",
    en: "very happy and excited",
    tr: "çok sevinçli, coşkulu",
    examples: [
      "She was elated when she heard she had got the job.",
      "The elated fans sang all the way home.",
    ],
  },
  {
    word: "bolster",
    pos: "verb",
    en: "to make something stronger or more confident",
    tr: "desteklemek, güçlendirmek",
    examples: [
      "The good news helped bolster her confidence.",
      "The city hopes the new station will bolster local business.",
    ],
  },
  {
    word: "prevalent",
    pos: "adjective",
    en: "common or happening often in a particular place or time",
    tr: "yaygın, hâkim",
    examples: [
      "Colds are most prevalent in the winter months.",
      "This view is prevalent among younger voters.",
    ],
  },
  {
    word: "cursory",
    pos: "adjective",
    en: "done quickly, without paying attention to details",
    tr: "üstünkörü, yüzeysel",
    examples: [
      "He gave the contract only a cursory glance before signing.",
      "A cursory search of the room found nothing.",
    ],
  },
  {
    word: "astute",
    pos: "adjective",
    en: "clever at understanding situations and using them to your advantage",
    tr: "zeki, kurnaz, keskin görüşlü",
    examples: [
      "She is an astute observer of people.",
      "It was an astute decision to sell before prices fell.",
    ],
  },
  {
    word: "feasible",
    pos: "adjective",
    en: "possible to do, and likely to work",
    tr: "uygulanabilir, yapılabilir",
    examples: [
      "The engineers say the plan is technically feasible.",
      "Is it feasible to finish the work before spring?",
    ],
  },
  {
    word: "concise",
    pos: "adjective",
    en: "short and clear, using only the words that are needed",
    tr: "kısa ve öz, özlü",
    examples: [
      "Please keep your answers concise.",
      "The report ends with a concise summary of the findings.",
    ],
  },
  {
    word: "hinder",
    pos: "verb",
    en: "to make it difficult for something to happen or move forward",
    tr: "engellemek, zorlaştırmak",
    examples: [
      "Heavy snow hindered the rescue work.",
      "A lack of money may hinder the project.",
    ],
  },
  {
    word: "arbitrary",
    pos: "adjective",
    en: "based on chance or a personal choice, not on a reason or system",
    tr: "keyfi, rastgele",
    examples: [
      "The cut-off date seemed completely arbitrary.",
      "Players complained about the referee's arbitrary decisions.",
    ],
  },
  {
    word: "dwindle",
    pos: "verb",
    en: "to become smaller or fewer, little by little",
    tr: "azalmak, giderek küçülmek",
    examples: [
      "The number of visitors began to dwindle after the summer.",
      "Their savings dwindled during the long strike.",
    ],
  },
  {
    word: "lucid",
    pos: "adjective",
    en: "clear and easy to understand",
    tr: "açık, anlaşılır, berrak",
    examples: [
      "She gave a lucid explanation of a difficult topic.",
      "The book is written in lucid, simple prose.",
    ],
  },
  {
    word: "resolute",
    pos: "adjective",
    en: "very determined; not changing your mind",
    tr: "kararlı, azimli",
    examples: [
      "She was resolute in her decision to run the marathon.",
      "The team made a resolute start to the new year.",
    ],
  },
  {
    word: "benign",
    pos: "adjective",
    en: "kind and gentle, or not harmful",
    tr: "zararsız; iyi huylu",
    examples: [
      "The doctor said the lump was benign.",
      "The weather was benign for most of the trip.",
    ],
  },
  {
    word: "candour",
    pos: "noun",
    en: "the quality of being honest and open, even about difficult things",
    tr: "açık sözlülük, samimiyet",
    examples: [
      "I appreciated her candour about the project's problems.",
      "He spoke with surprising candour about his mistakes.",
    ],
  },
  {
    word: "intricate",
    pos: "adjective",
    en: "having many small parts or details that fit together",
    tr: "karmaşık, girift, ince işçilikli",
    examples: [
      "The old tiles have an intricate blue pattern.",
      "The plot of the novel is intricate but easy to follow.",
    ],
  },
  {
    word: "sceptical",
    pos: "adjective",
    en: "having doubts that something is true or will work",
    tr: "şüpheci, kuşkulu",
    examples: [
      "Many experts remain sceptical about the new diet.",
      "I was sceptical at first, but the plan worked.",
    ],
  },
  {
    word: "forthright",
    pos: "adjective",
    en: "saying clearly and honestly what you think",
    tr: "açık sözlü, dobra",
    examples: [
      "She is known for her forthright opinions.",
      "He gave a forthright answer to a difficult question.",
    ],
  },
  {
    word: "tentative",
    pos: "adjective",
    en: "not certain or final; done carefully, as a first try",
    tr: "geçici, kesin olmayan, çekingen",
    examples: [
      "We have a tentative date for the meeting in March.",
      "The child took a few tentative steps across the ice.",
    ],
  },
  {
    word: "pervasive",
    pos: "adjective",
    en: "spreading through every part of something",
    tr: "her yere yayılmış, yaygın",
    examples: [
      "The smell of coffee was pervasive in the small office.",
      "Smartphones have a pervasive influence on daily life.",
    ],
  },
  {
    word: "alleviate",
    pos: "verb",
    en: "to make pain or a problem less severe",
    tr: "hafifletmek, azaltmak",
    examples: [
      "The new bridge should alleviate traffic in the town centre.",
      "A warm drink can alleviate a sore throat.",
    ],
  },
];

export const englishById: Record<string, EnWord> = Object.fromEntries(englishWords.map((w) => [w.word, w]));
