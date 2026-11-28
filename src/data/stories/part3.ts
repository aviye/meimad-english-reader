import { Story } from '../../types/story';

export const STORIES_PART_3: Story[] = [
  {
    id: 'story_101',
    titleHe: 'מדוע לעטלפי פירות יש ראייה חדה?',
    instructionHe: 'קרא את קטע הטבע על פירות ולילה וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Walking beneath fig trees in Tel Aviv at dusk, you may spot large fruit bats swooping quietly from branch to branch.',
      'Unlike tiny insect-eating bats that hunt with echoes, Egyptian fruit bats have huge round eyes adapted for twilight vision.',
      'They use both sharp sight and a strong sense of smell to locate ripe figs, dates, and mangoes in the dark.',
      'After chewing the sweet fruit juice, fruit bats spit out the seeds or carry them to nearby parks.',
      'Because they scatter seeds across wide areas every night, fruit bats play a major role in helping new wild trees sprout.'
    ],
    wordBank: [
      { en: 'dusk', he: 'בין ערביים' },
      { en: 'swooping', he: 'צוללים במעוף' },
      { en: 'twilight', he: 'דמדומים' },
      { en: 'ripe', he: 'בשל' },
      { en: 'scatter', he: 'לפזר' }
    ],
    questions: [
      {
        id: 'q_101_1',
        promptEn: 'How do Egyptian fruit bats find ripe figs and mangoes at night?',
        options: [
          'By using sharp sight and a strong sense of smell.',
          'By listening for falling leaves.',
          'By following streetlamps only.',
          'By using echoes just like cave moths.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהם משתמשים בראייה חדה ובחוש ריח חזק כדי לאתר פירות בשלים.'
      },
      {
        id: 'q_101_2',
        promptEn: 'What do fruit bats do with the seeds after chewing the juice?',
        options: [
          'They swallow and digest every seed.',
          'They spit them out or carry them to nearby parks.',
          'They hide them inside tree bark.',
          'They drop them into rivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שעטלפי הפירות יורקים את הזרעים או נושאים אותם לפארקים סמוכים.'
      },
      {
        id: 'q_101_3',
        promptEn: 'Why are fruit bats helpful to nature?',
        options: [
          'They chase away mosquitoes in winter.',
          'They scatter seeds so new wild trees can sprout.',
          'They build nests for small birds.',
          'They eat dry grass before summer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבזכות פיזור הזרעים הם עוזרים לעצי בר חדשים לנבוט.'
      }
    ]
  },
  {
    id: 'story_102',
    titleHe: 'ארגז החסכון של השקיות והבקבוקים',
    instructionHe: 'קרא על פרויקט המחזור של כיתה ד׳ וענה.',
    categoryHe: 'קיימות ובית ספר',
    level: 'BASIC',
    sentences: [
      'Every Thursday afternoon, students in Room 4 collect empty plastic bottles left near the school soccer field.',
      'Instead of throwing the bottles into ordinary bins, the class washes them briefly and drops them into a deposit machine.',
      'Each recycled bottle returns thirty agorot, which goes straight into a bright blue jar on the teacher\'s desk.',
      'Over four months, the students collected more than eight hundred bottles and earned enough coins for a class picnic.',
      'With the money, they bought fresh fruit, pita bread, and two new soccer balls for everyone to share during recess.'
    ],
    wordBank: [
      { en: 'deposit machine', he: 'מכונת פיקדון' },
      { en: 'coins', he: 'מטבעות' },
      { en: 'ordinary', he: 'רגיל' },
      { en: 'earned', he: 'הרוויחו' }
    ],
    questions: [
      {
        id: 'q_102_1',
        promptEn: 'Where did the students find the empty plastic bottles?',
        options: [
          'Inside the school library.',
          'Near the school soccer field.',
          'Along a neighborhood beach.',
          'Behind the cafeteria kitchen.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהתלמידים אוספים בקבוקים ריקים ליד מגרש הכדורגל של בית הספר.'
      },
      {
        id: 'q_102_2',
        promptEn: 'How many bottles did the class collect over four months?',
        options: [
          'About two hundred bottles.',
          'Four hundred bottles.',
          'More than eight hundred bottles.',
          'Exactly three hundred bottles.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבארבעה חודשים אספו התלמידים יותר משמונה מאות בקבוקים.'
      },
      {
        id: 'q_102_3',
        promptEn: 'What did the students buy with the money they earned?',
        options: [
          'New curtains for Room 4.',
          'Fresh fruit, pita bread, and two new soccer balls.',
          'Blue paint for the recycling bins.',
          'Ten board games for rainy days.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהם קנו פירות טריים, פיתות ושני כדורי רגל חדשים להפסקות.'
      }
    ]
  },
  {
    id: 'story_103',
    titleHe: 'מדוע ספורטאים בודקים את כיוון הרוח?',
    instructionHe: 'קרא על תחרות הקפיצה לרוחק וענה.',
    categoryHe: 'ספורט ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'During track-and-field championships, an electronic wind gauge always stands silently beside the long-jump runway.',
      'Even a gentle breeze blowing from behind a sprinter\'s back can push the athlete slightly faster down the track.',
      'However, a strong wind blowing straight into the jumper\'s face slows their sprint and shortens the jump.',
      'According to official sports rules, if a helpful tailwind blows faster than two meters per second, a new world record cannot be counted.',
      'Measuring the wind ensures that athletes competing in different stadiums and seasons are judged fairly.'
    ],
    wordBank: [
      { en: 'wind gauge', he: 'מד רוח' },
      { en: 'runway', he: 'מסלול ריצה' },
      { en: 'tailwind', he: 'רוח גבית' },
      { en: 'fairly', he: 'בהגינות' }
    ],
    questions: [
      {
        id: 'q_103_1',
        promptEn: 'How does a wind blowing from behind affect a sprinter?',
        options: [
          'It pushes the athlete slightly faster.',
          'It makes the shoes heavier.',
          'It blows sand into the runner\'s eyes.',
          'It slows the runner down.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאפילו רוח קלה מאחורי הגב דוחפת את הרץ מעט מהר יותר.'
      },
      {
        id: 'q_103_2',
        promptEn: 'When is a new world record NOT counted according to official rules?',
        options: [
          'When it rains lightly during the jump.',
          'When a helpful tailwind blows faster than two meters per second.',
          'When the stadium is near the ocean.',
          'When the wind gauge breaks before the final round.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שאם רוח גבית חזקה משני מטרים לשנייה, שיא עולם חדש אינו נחשב.'
      },
      {
        id: 'q_103_3',
        promptEn: 'Why do officials measure wind speed in every stadium?',
        options: [
          'To decide which shoes athletes must wear.',
          'To make sure athletes in different places are judged fairly.',
          'To warn spectators when to wear coats.',
          'To test new electronic batteries.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שמדידת הרוח מבטיחה שספורטאים באצטדיונים שונים יישפטו בהגינות.'
      }
    ]
  },
  {
    id: 'story_104',
    titleHe: 'פינת המתנות של הדואר הישן',
    instructionHe: 'קרא על השינוי שעבר מבנה הדואר בעיירה וענה.',
    categoryHe: 'קהילה ועיצוב',
    level: 'BASIC',
    sentences: [
      'For three years, the small stone post office on HaNasi Street stood locked after a new branch opened near the mall.',
      'Last winter, two sisters named Michal and Ronit rented the empty room to create a "Give-and-Take" neighborhood shop.',
      'Neighbors drop off clean winter coats, puzzles, or baby strollers they have outgrown.',
      'Anyone in town may walk inside on Mondays or Thursdays and take whatever their family needs—completely free of charge.',
      'The sisters painted the old wooden mail counter bright mint green and placed a kettle inside so visitors can chat over tea.'
    ],
    wordBank: [
      { en: 'branch', he: 'סניף' },
      { en: 'rented', he: 'שכרו' },
      { en: 'outgrown', he: 'גדלו מ-(בגד/ציוד)' },
      { en: 'free of charge', he: 'ללא תשלום' }
    ],
    questions: [
      {
        id: 'q_104_1',
        promptEn: 'Why was the stone post office building empty for three years?',
        options: [
          'It needed roof repairs.',
          'A new branch opened near the mall.',
          'The street became a pedestrian park.',
          'Nobody sent letters anymore.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהסניף הקטן ננעל לאחר שנפתח סניף חדש ליד הקניון.'
      },
      {
        id: 'q_104_2',
        promptEn: 'When can residents visit the "Give-and-Take" shop?',
        options: [
          'Every Sunday and Tuesday.',
          'On Mondays and Thursdays.',
          'Only on Friday mornings.',
          'Every afternoon from three to six.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שכל תושב יכול להיכנס בימי שני או חמישי ולקחת מה שמשפחתו צריכה.'
      },
      {
        id: 'q_104_3',
        promptEn: 'Why did Michal and Ronit put a kettle inside the shop?',
        options: [
          'To wash donated baby strollers.',
          'So visitors can chat over tea.',
          'To sell hot drinks for charity.',
          'To keep the room warm in winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהן הניחו קומקום כדי שמבקרים יוכלו לשוחח על כוס תה.'
      }
    ]
  },
  {
    id: 'story_105',
    titleHe: 'מדוע לעץ הזית יש גזע מפותל?',
    instructionHe: 'קרא על עץ הזית בגליל וענה על השאלות.',
    categoryHe: 'טבע והיסטוריה',
    level: 'INTERMEDIATE',
    sentences: [
      'Across the rocky hills of the Galilee stand ancient olive trees whose trunks twist like thick braided ropes.',
      'Some of these remarkable trees are more than eight hundred years old, yet they still grow silver-green leaves and olives every autumn.',
      'Unlike fast-growing pine trees, olive trees grow very slowly and bend naturally around rocks and steady mountain winds.',
      'Even if the old center of an ancient trunk dries out and becomes hollow, the living outer ring beneath the bark keeps carrying water upward.',
      'That is why olive trees survive droughts, cold winters, and even mild fires for centuries without giving up.'
    ],
    wordBank: [
      { en: 'braided', he: 'קלוע (כמו צמה)' },
      { en: 'remarkable', he: 'יוצא דופן' },
      { en: 'hollow', he: 'חלול' },
      { en: 'outer ring', he: 'טבעת חיצונית' },
      { en: 'centuries', he: 'מאות שנים' }
    ],
    questions: [
      {
        id: 'q_105_1',
        promptEn: 'How old are some of the ancient olive trees in the Galilee?',
        options: [
          'About fifty years old.',
          'Around two hundred years old.',
          'More than eight hundred years old.',
          'Less than a century old.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שחלק מהעצים בני יותר משמונה מאות שנה.'
      },
      {
        id: 'q_105_2',
        promptEn: 'What helps an olive tree keep growing even if the center of its trunk becomes hollow?',
        options: [
          'Deep winter snow fills the trunk.',
          'The living outer ring beneath the bark keeps carrying water.',
          'Birds carry rainwater into the branches.',
          'Nearby pine trees share water through roots.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שגם כשהמרכז חלול, הטבעת החיה החיצונית שמתחת לקליפה ממשיכה להוביל מים.'
      },
      {
        id: 'q_105_3',
        promptEn: 'Why do ancient olive trunks twist as they grow?',
        options: [
          'Farmers tie ropes around young trees.',
          'They grow slowly and bend around rocks and steady winds.',
          'Animals scratch the bark every spring.',
          'Heavy olives pull the branches sideways.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שעצי זית גדלים לאט ומתפתלים באופן טבעי סביב סלעים ורוחות הרים.'
      }
    ]
  },
  {
    id: 'story_106',
    titleHe: 'ארוחת הצהריים שבישל רועי לסבתא',
    instructionHe: 'קרא על הביקור השבועי של רועי וענה.',
    categoryHe: 'משפחה ואוכל',
    level: 'BASIC',
    sentences: [
      'Every Tuesday after school, twelve-year-old Roy takes the bus directly to his grandmother\'s apartment in Ramat Gan.',
      'For years, Grandmother Mira cooked big lunches for Roy, yet lately her knees hurt when standing near the stove for long.',
      'Last month, Roy asked her to sit comfortably at the kitchen table and act as his "head chef" while he did all the cooking.',
      'Following her clear voice step by step, Roy learned how to stir tomato sauce, season rice, and flip golden potato pancakes.',
      'Now Grandmother Mira gets a delicious hot meal every Tuesday—and Roy feels proud knowing five family recipes by heart.'
    ],
    wordBank: [
      { en: 'lately', he: 'לאחרונה' },
      { en: 'head chef', he: 'שף ראשי' },
      { en: 'stir', he: 'לבחוש' },
      { en: 'season', he: 'לתבל' },
      { en: 'by heart', he: 'בעל פה' }
    ],
    questions: [
      {
        id: 'q_106_1',
        promptEn: 'Why did Roy decide to start cooking at his grandmother\'s apartment?',
        options: [
          'He wanted to win a television cooking show.',
          'Her knees hurt when standing near the stove for long.',
          'His mother asked him to practice cooking.',
          'The neighborhood restaurant closed.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שברכיה של סבתא מירה כאבו בעמידה ממושכת, ולכן רועי ביקש להיות הטבח.'
      },
      {
        id: 'q_106_2',
        promptEn: 'What role did Grandmother Mira play while Roy cooked?',
        options: [
          'She washed all the dishes afterward.',
          'She sat at the table and guided him like a head chef.',
          'She read the newspaper in the living room.',
          'She chopped onions beside the stove.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שהיא ישבה ליד השולחן והנחתה אותו צעד אחר צעד כשפית ראשית.'
      },
      {
        id: 'q_106_3',
        promptEn: 'How many family recipes does Roy now know by heart?',
        options: [
          'Two recipes.',
          'Three recipes.',
          'Five recipes.',
          'Ten recipes.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שרועי יודע כעת חמישה מתכונים משפחתיים בעל פה.'
      }
    ]
  },
  {
    id: 'story_107',
    titleHe: 'מדוע שלג נראה לבן למרות שקרח הוא שקוף?',
    instructionHe: 'קרא על האור והשלג בהר החרמון וענה.',
    categoryHe: 'מדע וטבע',
    level: 'ADVANCED',
    sentences: [
      'Hold a single clear ice cube up to a window, and light passes straight through it just like glass.',
      'Why then does a hillside covered with snow on Mount Hermon glow bright white instead of looking clear?',
      'A snowflake is not one solid flat block; it is made of hundreds of tiny six-sided ice crystals facing dozens of different angles.',
      'When white sunlight—which carries every color of the rainbow—hits a pile of snow, each crystal surface bounces the light in a new direction.',
      'Because all rainbow colors reflect back out equally toward our eyes without getting absorbed, our brains see brilliant pure white.'
    ],
    wordBank: [
      { en: 'clear', he: 'שקוף' },
      { en: 'snowflake', he: 'פתית שלג' },
      { en: 'angles', he: 'זוויות' },
      { en: 'equally', he: 'באופן שווה' },
      { en: 'absorbed', he: 'נספג' }
    ],
    questions: [
      {
        id: 'q_107_1',
        promptEn: 'What is a single snowflake made of?',
        options: [
          'Frozen white dust from high clouds.',
          'Hundreds of tiny six-sided ice crystals facing many angles.',
          'One solid square block of ice.',
          'Trapped drops of white milk.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שפתית שלג מורכב ממאות גבישי קרח משושים הפונים לזוויות שונות.'
      },
      {
        id: 'q_107_2',
        promptEn: 'What happens when sunlight hits a pile of snow?',
        options: [
          'The crystals absorb all the red and blue light.',
          'Each crystal bounces all colors in different directions back to our eyes.',
          'Light passes straight through into the dark soil.',
          'The crystals melt immediately.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שכל גביש מחזיר את האור לכיוונים שונים, וכל צבעי הקשת מוחזרים יחד כלבן בוהק.'
      },
      {
        id: 'q_107_3',
        promptEn: 'Which mountain in Israel is mentioned in the passage?',
        options: [
          'Mount Carmel.',
          'Mount Hermon.',
          'Mount Tabor.',
          'Mount Gilboa.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מוזכר הר החרמון המכוסה בשלג לבן בוהק.'
      }
    ]
  },
  {
    id: 'story_108',
    titleHe: 'לוח ההחלפות של ציוד הספורט',
    instructionHe: 'קרא על היוזמה של מועדון הכדורסל וענה.',
    categoryHe: 'ספורט וקהילה',
    level: 'BASIC',
    sentences: [
      'Growing kids often outgrow expensive soccer cleats and basketball sneakers in less than six months, long before the shoes wear out.',
      'At the start of the sports season in Bat Yam, Coach Gadi placed a large wooden locker near the gym entrance.',
      'Parents brought clean, outgrown sneakers, shin guards, and jump ropes that were still in great condition.',
      'Any player who needed a bigger pair of shoes could look inside the locker and take one home without paying.',
      'In exchange, players happily left their smaller pairs behind for younger teams joining next autumn.'
    ],
    wordBank: [
      { en: 'cleats', he: 'נעלי פקקים' },
      { en: 'wear out', he: 'להישחק / להתבלות' },
      { en: 'locker', he: 'ארונית' },
      { en: 'shin guards', he: 'מגני שוק' },
      { en: 'in exchange', he: 'בתמורה' }
    ],
    questions: [
      {
        id: 'q_108_1',
        promptEn: 'Why do growing kids often need new sports shoes every few months?',
        options: [
          'They lose them at the beach.',
          'Their feet outgrow the shoes before they wear out.',
          'Coaches require a new color every winter.',
          'The gym floor ruins the soles quickly.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שילדים צומחים ויוצאים ממידת הנעליים תוך פחות מחצי שנה, עוד לפני שהנעליים נשחקות.'
      },
      {
        id: 'q_108_2',
        promptEn: 'Where did Coach Gadi place the wooden locker?',
        options: [
          'Inside the school principal\'s office.',
          'Near the gym entrance.',
          'Beside the soccer goal.',
          'At a local shoe store.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהמאמן גדי הציב ארונית עץ גדולה ליד כניסת האולם.'
      },
      {
        id: 'q_108_3',
        promptEn: 'What do players leave in the locker when they take a bigger pair?',
        options: [
          'Twenty shekels in an envelope.',
          'Their smaller pairs for younger teams.',
          'A thank-you card for the coach.',
          'Extra water bottles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהשחקנים משאירים את הזוגות הקטנים שלהם עבור הקבוצות הצעירות.'
      }
    ]
  },
  {
    id: 'story_109',
    titleHe: 'מדוע צוללות מעלות פריסקופ?',
    instructionHe: 'קרא על כלי השייט התת-ימי וענה על השאלות.',
    categoryHe: 'טכנולוגיה והמצאות',
    level: 'INTERMEDIATE',
    sentences: [
      'A submarine spends most of its journey deep beneath ocean waves where ordinary windows cannot let sunlight in.',
      'When the captain wants to check if ships or seagulls are near the surface without raising the heavy submarine out of the water, the crew lifts a periscope.',
      'A classic periscope looks like a long metal tube containing two tilted mirrors placed at exact forty-five-degree angles.',
      'Light from ships above enters the top glass window, bounces down off the upper mirror through the tube, and hits the bottom mirror straight into the viewer\'s eye.',
      'Even today, science museum visitors and kids in school craft projects love building cardboard periscopes to peek safely over tall fences.'
    ],
    wordBank: [
      { en: 'submarine', he: 'צוללת' },
      { en: 'tilted', he: 'מוטה בזווית' },
      { en: 'angle', he: 'זווית' },
      { en: 'peek', he: 'להציץ' }
    ],
    questions: [
      {
        id: 'q_109_1',
        promptEn: 'Why does a submarine crew use a periscope?',
        options: [
          'To breathe fresh air while sleeping.',
          'To see what is on the surface without lifting the submarine out of water.',
          'To catch fish for dinner.',
          'To measure ocean depth.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהצוות מרים פריסקופ כדי לבדוק מה קורה על פני המים בלי להעלות את הצוללת.'
      },
      {
        id: 'q_109_2',
        promptEn: 'At what angle are the two mirrors placed inside a classic periscope?',
        options: [
          'Thirty degrees.',
          'Forty-five degrees.',
          'Sixty degrees.',
          'Ninety degrees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין ששתי המראות מוצבות בזווית מדויקת של 45 מעלות.'
      },
      {
        id: 'q_109_3',
        promptEn: 'What can kids build in school craft projects using this idea?',
        options: [
          'Wooden submarines for pools.',
          'Cardboard periscopes to peek over tall fences.',
          'Paper telescopes for looking at stars.',
          'Metal tubes for blowing bubbles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שילדים בונים פריסקופים מקרטון כדי להציץ בבטחה מעבר לגדרות גבוהות.'
      }
    ]
  },
  {
    id: 'story_110',
    titleHe: 'הקיפוד שבא לבקר בגינת הירק',
    instructionHe: 'קרא על השכן הקוצני בחצר של איילת וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'BASIC',
    sentences: [
      'One warm evening in May, Ayelet heard soft rustling noises inside the parsley patch in her backyard.',
      'Shining a gentle flashlight, she saw a round little hedgehog sniffing for snails under the green leaves.',
      'Ayelet\'s mother reminded her not to pick up the hedgehog and never to offer it cow\'s milk, which upsets a hedgehog\'s stomach.',
      'Instead, they left out a shallow ceramic saucer filled with fresh cool water and watched quietly from the kitchen steps.',
      'Since hedgehogs eat dozens of garden beetles and slugs every night, Ayelet\'s vegetable patch became healthier all summer long.'
    ],
    wordBank: [
      { en: 'rustling', he: 'רשרוש' },
      { en: 'hedgehog', he: 'קיפוד' },
      { en: 'snails', he: 'חלזונות' },
      { en: 'saucer', he: 'צלוחית' },
      { en: 'slugs', he: 'חשופיות' }
    ],
    questions: [
      {
        id: 'q_110_1',
        promptEn: 'What was the hedgehog looking for under the parsley leaves?',
        options: [
          'Dry grass for a bed.',
          'Snails to eat.',
          'Fallen tomatoes.',
          'Warm sunlight.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאיילת ראתה קיפוד מרחרח בחיפוש אחר חלזונות מתחת לעלים.'
      },
      {
        id: 'q_110_2',
        promptEn: 'Why should people NEVER give cow\'s milk to a hedgehog?',
        options: [
          'Hedgehogs dislike the white color.',
          'It upsets a hedgehog\'s stomach.',
          'It attracts stray dogs into the yard.',
          'Hedgehogs prefer hot tea.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שחלב פרה מזיק לבטן של הקיפוד.'
      },
      {
        id: 'q_110_3',
        promptEn: 'How did the hedgehog help Ayelet\'s vegetable garden?',
        options: [
          'It dug holes for new seeds.',
          'It ate garden beetles and slugs every night.',
          'It chased birds off the tomatoes.',
          'It carried water from the saucer to plants.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שקיפודים אוכלים חיפושיות וחשופיות בגינה, וכך הירקות נשארו בריאים.'
      }
    ]
  },
  {
    id: 'story_111',
    titleHe: 'לוח הזמנים של הדפוס העתיק בירושלים',
    instructionHe: 'קרא על הביקור בסדנת הדפוס וענה.',
    categoryHe: 'היסטוריה ותרבות',
    level: 'INTERMEDIATE',
    sentences: [
      'Before computers and laser printers existed, every newspaper and storybook had to be printed letter by letter on heavy metal presses.',
      'During a school field trip to an old printing workshop in Jerusalem, students saw wooden drawers filled with thousands of tiny lead letters.',
      'A master printer showed how workers used to arrange each letter backward in a metal frame so the words would read correctly when stamped on paper.',
      'After rolling thick black ink across the metal letters, he pressed a sheet of cotton paper firmly with a large iron wheel.',
      'Each student took home a freshly printed bookmark bearing their own name—and gained huge respect for how much effort books once required.'
    ],
    wordBank: [
      { en: 'presses', he: 'מכבשי דפוס' },
      { en: 'lead', he: 'עופרת' },
      { en: 'backward', he: 'הפוך (כתב מראה)' },
      { en: 'bookmark', he: 'סימנייה' },
      { en: 'respect', he: 'הערכה / כבוד' }
    ],
    questions: [
      {
        id: 'q_111_1',
        promptEn: 'Why did workers arrange the metal letters backward in the frame?',
        options: [
          'To test if students could read puzzles.',
          'So the words would appear forward when stamped onto paper.',
          'Because Hebrew and English use different inks.',
          'To save space inside the wooden drawers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהאותיות סודרו הפוך כדי שכאשר יוחתמו על הנייר, המילים ייקראו בכיוון הנכון.'
      },
      {
        id: 'q_111_2',
        promptEn: 'What did the master printer roll across the metal letters before pressing?',
        options: [
          'Warm wax.',
          'Thick black ink.',
          'Clean water.',
          'Soft glue.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהוא גלגל דיו שחור וסמיך על אותיות המתכת.'
      },
      {
        id: 'q_111_3',
        promptEn: 'What souvenir did each student bring home from the trip?',
        options: [
          'A tiny lead letter.',
          'A freshly printed bookmark with their name.',
          'An old newspaper from Jerusalem.',
          'A wooden pencil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכל תלמיד לקח הביתה סימנייה מודפסת טרייה עם שמו.'
      }
    ]
  },
  {
    id: 'story_112',
    titleHe: 'מרוץ הסירות מקרטון בכינרת',
    instructionHe: 'קרא על התחרות המהנה בחוף וענה על השאלות.',
    categoryHe: 'ספורט ויצירה',
    level: 'BASIC',
    sentences: [
      'Every June, youth teams from schools around Lake Kinneret compete in a playful Cardboard Boat Regatta.',
      'The strict rule is simple: every boat must be built solely out of recycled cardboard boxes and brown packing tape—no wood or plastic foam allowed.',
      'Our team, the Galilee Dolphins, folded thick double-walled refrigerator boxes into a flat boat and covered the seams carefully with tape.',
      'When the starting horn blew, two team members paddled quickly toward a yellow buoy fifty meters offshore.',
      'Even though three rival boats melted into soggy paper halfway out, our dry boat crossed the finish line to loud cheers from the beach.'
    ],
    wordBank: [
      { en: 'regatta', he: 'משט / תחרות סירות' },
      { en: 'solely', he: 'בלבד' },
      { en: 'seams', he: 'תפרים / חיבורים' },
      { en: 'offshore', he: 'מהחוף אל המים' },
      { en: 'rival', he: 'יריב' }
    ],
    questions: [
      {
        id: 'q_112_1',
        promptEn: 'What materials are allowed in the Cardboard Boat Regatta?',
        options: [
          'Light wood and plastic foam.',
          'Only recycled cardboard boxes and packing tape.',
          'Empty plastic bottles and rope.',
          'Aluminum sheets and glue.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכל סירה חייבת להיבנות אך ורק מקרטון ממוחזר וסרט הדבקה חום.'
      },
      {
        id: 'q_112_2',
        promptEn: 'How far did the paddlers have to race to the yellow buoy?',
        options: [
          'Ten meters.',
          'Twenty-five meters.',
          'Fifty meters.',
          'Two hundred meters.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין ששני חברי צוות חתרו לעבר מצוף צהוב במרחק חמישים מטרים מהחוף.'
      },
      {
        id: 'q_112_3',
        promptEn: 'What happened to three rival boats during the race?',
        options: [
          'They crashed into the buoy.',
          'They melted into soggy paper halfway out.',
          'They sailed faster than the Galilee Dolphins.',
          'The wind blew them back onto the beach.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר ששלוש סירות מתחרות נמסו לנייר ספוג באמצע הדרך.'
      }
    ]
  },
  {
    id: 'story_113',
    titleHe: 'מדוע ספירת הטבעות בשמיים משתנה בזריחה?',
    instructionHe: 'קרא על צבעי השמיים בשקיעה ובזריחה וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'ADVANCED',
    sentences: [
      'At noon on a clear summer day, the sky overhead appears brilliant blue, yet at sunset the western horizon glows deep orange and crimson.',
      'Sunlight looks white, but it is actually a mixture of all colors traveling in waves of different lengths.',
      'Short blue light waves scatter easily in every direction when they bump into tiny air molecules high above Earth.',
      'At sunset, the sun sits low near the horizon, so its light must travel through a much thicker layer of air before reaching your eyes.',
      'Most of the short blue waves scatter away long before arriving, leaving longer red and orange waves to paint the evening clouds.'
    ],
    wordBank: [
      { en: 'crimson', he: 'ארגמן / אדום עז' },
      { en: 'mixture', he: 'תערובת' },
      { en: 'wavelengths / waves', he: 'גלים (של אור)' },
      { en: 'scatter', he: 'להתפזר' },
      { en: 'horizon', he: 'אופק' }
    ],
    questions: [
      {
        id: 'q_113_1',
        promptEn: 'Why does the sky look blue at noon?',
        options: [
          'The blue ocean reflects onto the clouds.',
          'Short blue light waves scatter easily off air molecules in all directions.',
          'Air molecules are naturally painted blue.',
          'The sun shines brighter blue rays at midday.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שגלי האור הכחולים הקצרים מתפזרים בקלות לכל עבר כשהם פוגעים במולקולות האוויר.'
      },
      {
        id: 'q_113_2',
        promptEn: 'What changes about sunlight\'s path at sunset?',
        options: [
          'It travels faster through warm clouds.',
          'It travels through a much thicker layer of air near the horizon.',
          'It stops carrying blue wavelengths.',
          'It bounces off the moon first.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבשקיעה השמש נמוכה, ולכן האור עובר דרך שכבת אוויר עבה בהרבה.'
      },
      {
        id: 'q_113_3',
        promptEn: 'Which light waves survive the long path at sunset to reach our eyes?',
        options: [
          'Short purple waves.',
          'Longer red and orange waves.',
          'Green waves from trees.',
          'Invisible ultraviolet rays.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שרוב הגלים הכחולים מתפזרים בדרך, ומשאירים את הגלים האדומים והכתומים הארוכים.'
      }
    ]
  },
  {
    id: 'story_114',
    titleHe: 'מחברת המתכונים של שיעור האנגלית',
    instructionHe: 'קרא על הפרויקט הטעים של כיתה ו׳ וענה.',
    categoryHe: 'בית ספר ואנגלית',
    level: 'BASIC',
    sentences: [
      'Instead of writing an ordinary report about food vocabulary, Mrs. Ben-David asked her sixth graders to create a class English cookbook.',
      'Each student interviewed a parent or grandparent about one favorite family dish and translated the ingredients into clear English.',
      'Yaniv wrote down how to bake fluffy Yemenite kubaneh bread, while Shir shared her grandmother\'s crisp apple strudel.',
      'Students drew colorful illustrations around the recipes and practiced verbs like "chop," "boil," "bake," and "mix."',
      'Before Pesach break, every family received a printed copy, and the students even hosted a tasting afternoon in the school yard.'
    ],
    wordBank: [
      { en: 'cookbook', he: 'ספר בישול' },
      { en: 'ingredients', he: 'מצרכים / רכיבים' },
      { en: 'illustrations', he: 'איורים' },
      { en: 'verbs', he: 'פעלים' },
      { en: 'tasting', he: 'טעימות' }
    ],
    questions: [
      {
        id: 'q_114_1',
        promptEn: 'What project did Mrs. Ben-David assign instead of a regular food report?',
        options: [
          'A food photography contest.',
          'Creating a class English cookbook.',
          'Visiting a neighborhood bakery.',
          'Memorizing fifty restaurant menus.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהמורה ביקשה מהתלמידים ליצור ספר בישול כיתתי באנגלית.'
      },
      {
        id: 'q_114_2',
        promptEn: 'Where did the students get their family recipes?',
        options: [
          'They searched cooking websites in class.',
          'They interviewed parents or grandparents.',
          'They copied recipes from the library.',
          'They invented brand-new desserts.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שכל תלמיד ראיין הורה או סבא/סבתא ותרגם את המצרכים לאנגלית.'
      },
      {
        id: 'q_114_3',
        promptEn: 'How did the class celebrate before Pesach break?',
        options: [
          'They sold the books at a mall.',
          'Every family got a printed copy and they held a tasting afternoon.',
          'They cooked dinner for the school principal.',
          'They acted out a play in the gym.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכל משפחה קיבלה עותק מודפס והתלמידים קיימו אחר צהריים של טעימות בחצר.'
      }
    ]
  },
  {
    id: 'story_115',
    titleHe: 'מדוע לעטלפי ים אין רגליים, אבל למנטה-ריי יש "כנפיים"?',
    instructionHe: 'קרא על הדג הענק והשקט של האוקיינוס וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Gliding gracefully through tropical oceans, a giant manta ray looks almost like a huge underwater bird flapping wide black-and-white wings.',
      'Even though manta rays can measure seven meters from wingtip to wingtip, they are gentle giants that never harm humans.',
      'Unlike sharp-toothed sharks, manta rays have no biting teeth for hunting big fish.',
      'Instead, they swim slowly with their wide mouths open, using special gill plates to strain tiny plankton out of the seawater.',
      'Because a manta ray must keep swimming forward to push oxygen-rich water across its gills, it never stops moving—even while resting.'
    ],
    wordBank: [
      { en: 'gliding', he: 'גולש / דואה' },
      { en: 'wingtip', he: 'קצה כנף' },
      { en: 'gill plates', he: 'לוחות זימים' },
      { en: 'strain', he: 'לסנן' }
    ],
    questions: [
      {
        id: 'q_115_1',
        promptEn: 'How wide can a giant manta ray measure from wingtip to wingtip?',
        options: [
          'Two meters.',
          'Seven meters.',
          'Fifteen meters.',
          'One meter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שמנטה-ריי ענקית יכולה להגיע לרוחב של שבעה מטרים מקצה כנף לקצה כנף.'
      },
      {
        id: 'q_115_2',
        promptEn: 'How do manta rays eat?',
        options: [
          'They chase fast fish with sharp teeth.',
          'They swim with open mouths and strain tiny plankton from water.',
          'They dig clams out of ocean sand.',
          'They eat green seaweed near beaches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שאין להן שיני ציד, ובמקום זאת הן מסננות פלנקטון זעיר ממי הים.'
      },
      {
        id: 'q_115_3',
        promptEn: 'Why can a manta ray never stop swimming forward?',
        options: [
          'To stay warm near the surface.',
          'To keep pushing oxygen-rich water across its gills.',
          'To escape from dolphins.',
          'Because it sinks like a rock when still.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שהיא חייבת להמשיך לשחות קדימה כדי להזרים מים עשירים בחמצן על פני הזימים.'
      }
    ]
  },
  {
    id: 'story_116',
    titleHe: 'הגן הסודי של התחנה המרכזית הישנה',
    instructionHe: 'קרא על השינוי הירוק בעיר וענה על השאלות.',
    categoryHe: 'סביבה ועיר',
    level: 'INTERMEDIATE',
    sentences: [
      'A narrow concrete alley behind an old bus depot in Haifa used to trap summer heat and collect blowing litter.',
      'Two landscape architecture students volunteered to transform the forgotten strip into a shaded pocket park.',
      'Working with neighbors, they planted climbing jasmine vines along wire trellises and placed curved wooden benches beneath mulberry trees.',
      'They also paved the ground with special porous bricks that let winter rainwater soak into the soil instead of flooding the street.',
      'By summer, thermometers showed the alley was four degrees cooler than the sidewalk around the corner, drawing families to rest there.'
    ],
    wordBank: [
      { en: 'alley', he: 'סמטה' },
      { en: 'landscape', he: 'אדריכלות נוף' },
      { en: 'vines', he: 'צמחים מטפסים' },
      { en: 'porous bricks', he: 'לבנים מחלחלות' },
      { en: 'thermometers', he: 'מדי חום' }
    ],
    questions: [
      {
        id: 'q_116_1',
        promptEn: 'What was the concrete alley like before the project?',
        options: [
          'A busy fruit market.',
          'Hot and filled with blowing litter.',
          'A playground for elementary kids.',
          'A parking lot for bicycles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהסמטה הצרה לכדה חום קיצי ואספה פסולת מתעופפת.'
      },
      {
        id: 'q_116_2',
        promptEn: 'Why did they use special porous bricks on the ground?',
        options: [
          'They cost half as much as asphalt.',
          'They let winter rainwater soak into the soil instead of flooding.',
          'They glow gently at night.',
          'They stay warm during cold mornings.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שלבנים מחלחלות מאפשרות למי הגשמים לחלחל לאדמה במקום להציף את הרחוב.'
      },
      {
        id: 'q_116_3',
        promptEn: 'How much cooler did the alley become compared to the nearby sidewalk?',
        options: [
          'One degree cooler.',
          'Four degrees cooler.',
          'Ten degrees cooler.',
          'The temperature did not change.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שמדי החום הראו שהסמטה קרירה בארבע מעלות מהמדרכה הסמוכה.'
      }
    ]
  },
  {
    id: 'story_117',
    titleHe: 'אלוף החידות של ספריית חולון',
    instructionHe: 'קרא על משחק הבילוש בחופש הגדול וענה.',
    categoryHe: 'קריאה והרפתקה',
    level: 'BASIC',
    sentences: [
      'To keep kids excited about reading during August vacation, librarians in Holon invented a "Book Detective" treasure hunt.',
      'Each week, they hid five paper envelopes inside different non-fiction books about volcanoes, pirates, castles, and planets.',
      'Participants picked up a clue sheet at the front desk with riddles like "Find the chapter about Earth\'s deepest ocean trench."',
      'When eleven-year-old Gilad solved all five riddles using the library index, he found five colorful sticker stamps hidden between the pages.',
      'Not only did Gilad win a free hardcover adventure book, he also discovered three new favorite science topics along the way.'
    ],
    wordBank: [
      { en: 'treasure hunt', he: 'חיפוש מטמון' },
      { en: 'non-fiction', he: 'ספרי עיון / מידע' },
      { en: 'riddles', he: 'חידות' },
      { en: 'trench', he: 'תהום / בקע (באוקיינוס)' },
      { en: 'index', he: 'מפתח עניינים' }
    ],
    questions: [
      {
        id: 'q_117_1',
        promptEn: 'Why did the librarians in Holon create the "Book Detective" game?',
        options: [
          'To clean old bookshelves faster.',
          'To keep kids excited about reading during August vacation.',
          'To organize torn magazines.',
          'To raise money for new computers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהספרניות המציאו את המשחק כדי לשמור על התלהבות הילדים מקריאה בחופשת אוגוסט.'
      },
      {
        id: 'q_117_2',
        promptEn: 'Where were the five paper envelopes hidden?',
        options: [
          'Behind picture frames on the wall.',
          'Inside different non-fiction books.',
          'Under reading chairs in the garden.',
          'Inside the librarians\' desk drawers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהמעטפות הוחבאו בתוך ספרי עיון שונים על הרי געש, פיראטים, טירות וכוכבי לכת.'
      },
      {
        id: 'q_117_3',
        promptEn: 'What prize did Gilad win after solving all five riddles?',
        options: [
          'A library card for his dog.',
          'A free hardcover adventure book.',
          'A notebook and colored pencils.',
          'Movie tickets for his family.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שגלעד זכה בספר הרפתקאות בכריכה קשה במתנה.'
      }
    ]
  },
  {
    id: 'story_118',
    titleHe: 'מדוע זיקיות משנות צבע?',
    instructionHe: 'קרא את העובדות המדעיות על הזיקית וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Many people believe chameleons change skin colors mainly to hide from hungry eagles against green leaves or brown bark.',
      'While blending into the background certainly helps, scientists found that chameleons actually change shades mostly to show mood and temperature.',
      'When a chameleon feels cold on a chilly morning, its skin turns dark brown or charcoal to soak up more warmth from sunlight.',
      'When it gets excited, angry, or tries to impress another chameleon, tiny crystal layers inside its skin shift apart and flash bright yellow, turquoise, or red.',
      'Because these microscopic crystals reflect light like tiny mirrors, a calm green chameleon can transform into a dazzling rainbow in just twenty seconds.'
    ],
    wordBank: [
      { en: 'chameleons', he: 'זיקיות' },
      { en: 'blending into', he: 'להשתלב ב-' },
      { en: 'mood', he: 'מצב רוח' },
      { en: 'charcoal', he: 'שחור-פחם' },
      { en: 'dazzling', he: 'מרהיב / מסנוור' }
    ],
    questions: [
      {
        id: 'q_118_1',
        promptEn: 'According to scientists, what are the MAIN reasons chameleons change color?',
        options: [
          'To scare away rain clouds.',
          'To show mood and regulate body temperature.',
          'To copy colors of flowers they eat.',
          'To warn birds not to land on trees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שמדענים גילו שזיקיות משנות גוון בעיקר כדי להביע מצב רוח ולווסת טמפרטורה.'
      },
      {
        id: 'q_118_2',
        promptEn: 'Why does a chameleon turn dark brown on a chilly morning?',
        options: [
          'To sleep longer inside bushes.',
          'To soak up more warmth from sunlight.',
          'Because dark insects sit on its back.',
          'To hide in mud near rivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכשהזיקית קרה, עורה הופך לחום כהה כדי לספוג יותר חום מאור השמש.'
      },
      {
        id: 'q_118_3',
        promptEn: 'How quickly can a chameleon shift into bright rainbow colors?',
        options: [
          'In about twenty seconds.',
          'In five full minutes.',
          'Over two hours.',
          'Only once every week.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהשינוי לקשת מרהיבה יכול להתרחש תוך עשרים שניות בלבד.'
      }
    ]
  },
  {
    id: 'story_119',
    titleHe: 'ארגז העזרה הראשונה של שביל ישראל',
    instructionHe: 'קרא על תחנת המטיילים בערד וענה על השאלות.',
    categoryHe: 'טיולים וקהילה',
    level: 'BASIC',
    sentences: [
      'Every spring, hundreds of backpackers walk past Arad on their long journey along the Israel National Trail.',
      'Near the edge of town, a retired teacher named David keeps a shaded wooden bench and a bright red "Trail Angel" box outside his gate.',
      'Inside the neat waterproof box, hikers find cool bottled water, blister bandages, sunscreen, and a guestbook full of encouraging notes.',
      'Hikers do not pay a single shekel; instead, they leave a short message in the notebook before continuing into the desert.',
      'David reads the guestbook every Friday evening and feels glad that small kindnesses help travelers from around the world.'
    ],
    wordBank: [
      { en: 'backpackers', he: 'תרמילאים' },
      { en: 'blister', he: 'שלפוחית' },
      { en: 'sunscreen', he: 'קרם הגנה' },
      { en: 'guestbook', he: 'ספר אורחים' },
      { en: 'kindnesses', he: 'מעשי טוב' }
    ],
    questions: [
      {
        id: 'q_119_1',
        promptEn: 'Who maintains the "Trail Angel" box outside his gate in Arad?',
        options: [
          'A park ranger.',
          'A retired teacher named David.',
          'The city mayor.',
          'A hotel manager.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמורה בגמלאות בשם דוד מחזיק ספסל מוצל ותיבת "מלאך שביל" מחוץ לשער ביתו.'
      },
      {
        id: 'q_119_2',
        promptEn: 'What items can hikers find inside the waterproof box?',
        options: [
          'Warm jackets and flashlights.',
          'Water, blister bandages, sunscreen, and a guestbook.',
          'Fresh sandwiches and hot coffee.',
          'Maps and compasses.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שבתוך התיבה יש מים, פלסטרים לשלפוחיות, קרם הגנה וספר אורחים.'
      },
      {
        id: 'q_119_3',
        promptEn: 'What do hikers leave behind in return?',
        options: [
          'Coins in a jar.',
          'A short message in the guestbook.',
          'Unused camping tents.',
          'Postcards from their hometowns.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהמטיילים אינם משלמים, אלא משאירים הודעה קצרה במחברת האורחים.'
      }
    ]
  },
  {
    id: 'story_120',
    titleHe: 'מדוע לגשרים יש חריצים קטנים ממתכת?',
    instructionHe: 'קרא על סוד ההנדסה בכבישים המהירים וענה.',
    categoryHe: 'מדע והנדסה',
    level: 'ADVANCED',
    sentences: [
      'Next time you ride in a car over a long highway bridge, listen closely for the rhythmic "thump-thump" sound under the tires.',
      'Looking down, you will notice jagged steel tooth-like strips crossing the road at both ends of the bridge.',
      'Engineers call these gaps expansion joints, and without them, concrete bridges would crack during Israel\'s scorching August afternoons.',
      'Nearly all solid materials—including steel beams and concrete slabs—expand slightly when heated by summer sun and shrink on freezing winter nights.',
      'The interlocking metal teeth slide smoothly closer together in July and pull slightly apart in January, keeping the bridge safe all year.'
    ],
    wordBank: [
      { en: 'rhythmic', he: 'קצבי' },
      { en: 'jagged', he: 'משונן' },
      { en: 'scorching', he: 'לוהט / צורב' },
      { en: 'beams', he: 'קורות' },
      { en: 'interlocking', he: 'משתלבים זה בזה' }
    ],
    questions: [
      {
        id: 'q_120_1',
        promptEn: 'What causes the "thump-thump" sound when driving onto a long bridge?',
        options: [
          'Broken asphalt holes.',
          'Steel tooth-like expansion joints at the ends of the bridge.',
          'Strong winds hitting the car doors.',
          'Loose metal bolts under the tires.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1, 2],
        explanationHe: 'במשפטים 1–3 מוסבר שהרעש נגרם מפסי הפלדה המשוננים (תפרי התפשטות) בקצות הגשר.'
      },
      {
        id: 'q_120_2',
        promptEn: 'What happens to steel and concrete on hot August afternoons?',
        options: [
          'They expand slightly in the heat.',
          'They shrink and pull apart.',
          'They turn softer like rubber.',
          'They stay the exact same size.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שכמעט כל החומרים המוצקים מתרחבים מעט כשהם מתחממים בשמש הקיץ.'
      },
      {
        id: 'q_120_3',
        promptEn: 'Why are expansion joints necessary on bridges?',
        options: [
          'To drain rainwater off the road.',
          'To allow the bridge to expand and shrink without cracking.',
          'To remind drivers to slow down.',
          'To hold traffic lights securely.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 4],
        explanationHe: 'במשפטים 3 ו-5 מוסבר שבלעדיהם הבטון היה נסדק בחום הקיץ, ושיני המתכת מחליקות זו לזו לשמירה על הבטיחות.'
      }
    ]
  },
  {
    id: 'story_121',
    titleHe: 'משקפת הקרטון של החצר האחורית',
    instructionHe: 'קרא על סדנת האסטרונומיה הביתית וענה.',
    categoryHe: 'חלל ויצירה',
    level: 'BASIC',
    sentences: [
      'When a bright partial eclipse of the sun was announced for Tuesday afternoon, Yoni wanted his little cousins to watch safely.',
      'Looking directly at the sun—even through dark sunglasses—can seriously hurt human eyes.',
      'Using an empty cereal box, aluminum foil, white paper, and scissors, Yoni built a simple pinhole projector in ten minutes.',
      'He stood with his back toward the sun so sunlight passed through a tiny needle hole in the foil onto white paper taped inside the box.',
      'Looking into the side viewing window, his cousins cheered as they watched a crisp glowing crescent of the sun move across the paper.'
    ],
    wordBank: [
      { en: 'eclipse', he: 'ליקוי (חמה)' },
      { en: 'projector', he: 'מקרן' },
      { en: 'needle hole', he: 'חור מחט' },
      { en: 'crescent', he: 'סהר / חצי עיגול' }
    ],
    questions: [
      {
        id: 'q_121_1',
        promptEn: 'Why shouldn\'t people look directly at a solar eclipse through regular sunglasses?',
        options: [
          'Sunglasses block the entire sky.',
          'Direct sunlight can seriously hurt human eyes.',
          'The sun turns invisible behind sunglasses.',
          'Clouds reflect extra light off glasses.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהבטה ישירה בשמש — אפילו דרך משקפי שמש כהים — עלולה לפגוע קשות בעיניים.'
      },
      {
        id: 'q_121_2',
        promptEn: 'How did Yoni stand while using the cereal-box pinhole projector?',
        options: [
          'Facing straight toward the sun.',
          'With his back toward the sun.',
          'Lying flat on the grass.',
          'Inside a dark bedroom.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שיוני עמד עם הגב אל השמש כדי שאור יעבור דרך חור המחט אל הנייר שבתוך הקופסה.'
      },
      {
        id: 'q_121_3',
        promptEn: 'What did his cousins see inside the side viewing window?',
        options: [
          'A reflection of their own faces.',
          'A crisp glowing crescent of the sun on white paper.',
          'Tiny stars shining in the dark box.',
          'A rainbow stripe across the foil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהם ראו סהר חד וזוהר של השמש על גבי הנייר הלבן.'
      }
    ]
  },
  {
    id: 'story_122',
    titleHe: 'מדוע לעץ השעם קליפה עבה במיוחד?',
    instructionHe: 'קרא על עץ מיוחד שגדל בפורטוגל וספרד וענה.',
    categoryHe: 'טבע וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'Cork bottle stoppers, classroom bulletin boards, and light sandal soles all come from the outer bark of a special Mediterranean oak tree.',
      'Most trees die if farmers strip away their bark, yet the cork oak grows back a brand-new thick layer every nine years without being harmed.',
      'Inside cork bark are millions of microscopic air-filled cells shaped like tiny honeycombs, making cork feather-light, waterproof, and bouncy.',
      'This spongy armor originally evolved to shield the oak tree from scorching summer forest fires.',
      'Because skilled workers carefully peel the bark by hand using small axes, cork forests continue absorbing carbon dioxide for two hundred years.'
    ],
    wordBank: [
      { en: 'stoppers', he: 'פקקים' },
      { en: 'bulletin boards', he: 'לוחות מודעות' },
      { en: 'honeycombs', he: 'חלות דבש' },
      { en: 'spongy armor', he: 'שריון ספוגי' },
      { en: 'axes', he: 'גרזנים' }
    ],
    questions: [
      {
        id: 'q_122_1',
        promptEn: 'How often can workers safely harvest bark from a cork oak tree?',
        options: [
          'Every summer.',
          'Every two years.',
          'Every nine years.',
          'Only once in the tree\'s lifetime.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאלון השעם מצמיח שכבת קליפה חדשה ועבה כל תשע שנים בלי להיפגע.'
      },
      {
        id: 'q_122_2',
        promptEn: 'Why did the cork oak naturally evolve such thick spongy bark?',
        options: [
          'To store rainwater during droughts.',
          'To protect the tree from hot summer forest fires.',
          'To keep insects from eating its roots.',
          'To help the branches bend in snow.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהשריון הספוגי התפתח במקור כדי להגן על העץ משריפות יער לוהטות בקיץ.'
      },
      {
        id: 'q_122_3',
        promptEn: 'What makes cork both light and waterproof?',
        options: [
          'Natural oil coating the leaves.',
          'Millions of tiny air-filled honeycomb cells inside the bark.',
          'Deep roots drinking sea salt.',
          'Special factory glue added after harvest.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שבתוך השעם יש מיליוני תאים מיקרוסקופיים מלאי אוויר בצורת חלת דבש.'
      }
    ]
  },
  {
    id: 'story_123',
    titleHe: 'פינת ההחלפה של מועדון הקומיקס',
    instructionHe: 'קרא על המפגש השבועי של אורן וחבריו וענה.',
    categoryHe: 'קריאה וחברות',
    level: 'BASIC',
    sentences: [
      'Every Monday at four o\'clock, Oren meets five friends under the big ficus tree behind the public library in Rishon LeZion.',
      'Each boy and girl brings two comic books or graphic novels they have already finished reading at home.',
      'They spread a checkered picnic blanket on the grass and place all twelve books in a neat circle.',
      'Using polite turns decided by rock-paper-scissors, everyone chooses two different stories to borrow until next Monday.',
      'By sharing instead of buying every volume new, Oren read more than thirty adventure series over the past school year.'
    ],
    wordBank: [
      { en: 'graphic novels', he: 'רומנים גרפיים' },
      { en: 'checkered', he: 'משובץ' },
      { en: 'polite', he: 'מנומס' },
      { en: 'volume', he: 'כרך (של ספר)' }
    ],
    questions: [
      {
        id: 'q_123_1',
        promptEn: 'How many comic books does each friend bring to the Monday meeting?',
        options: [
          'One book.',
          'Two books.',
          'Five books.',
          'Twelve books.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכל ילד וילדה מביאים שני ספרי קומיקס שכבר סיימו לקרוא.'
      },
      {
        id: 'q_123_2',
        promptEn: 'How do the friends decide who picks a book first?',
        options: [
          'The youngest child goes first.',
          'They play rock-paper-scissors.',
          'They draw numbers from a hat.',
          'Oren always chooses first.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהתורות נקבעים בעזרת אבן-נייר-ומספריים.'
      },
      {
        id: 'q_123_3',
        promptEn: 'How many adventure series did Oren read during the school year?',
        options: [
          'Exactly twelve series.',
          'About fifteen series.',
          'More than thirty series.',
          'Almost fifty series.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שבזכות השיתוף אורן קרא יותר משלושים סדרות הרפתקאות בשנה.'
      }
    ]
  },
  {
    id: 'story_124',
    titleHe: 'מדוע ספינות קדומות לקחו חתולים למסע?',
    instructionHe: 'קרא על מלחי הים בעבר וענה על השאלות.',
    categoryHe: 'היסטוריה ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Hundreds of years ago, wooden sailing ships crossed oceans for months carrying barrels of grain, dried biscuits, and fresh water.',
      'Unfortunately, clever mice and rats often sneaked aboard while ships were parked at crowded harbor docks.',
      'Once out at sea, rodents chewed through ropes, spoiled food supplies, and even spread dangerous illnesses among the crew.',
      'To protect their ship, captains welcomed nimble cats aboard as official crew members—paying them daily bowls of fish scraps.',
      'Ship cats quickly became beloved mascots who warned sailors of storms by acting restless hours before dark clouds arrived.'
    ],
    wordBank: [
      { en: 'grain', he: 'דגנים / תבואה' },
      { en: 'rodents', he: 'מכרסמים' },
      { en: 'spoiled', he: 'קלקלו' },
      { en: 'nimble', he: 'זריז' },
      { en: 'mascots', he: 'קמיעות / סמלי מזל' }
    ],
    questions: [
      {
        id: 'q_124_1',
        promptEn: 'What damage did mice and rats cause on old sailing ships?',
        options: [
          'They scared the ship\'s cats away.',
          'They chewed ropes, spoiled food, and spread illnesses.',
          'They ate wooden anchors.',
          'They tore the white sails during storms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שמכרסמים כרסמו חבלים, קלקלו את אספקת המזון והפיצו מחלות.'
      },
      {
        id: 'q_124_2',
        promptEn: 'How were ship cats rewarded for their work?',
        options: [
          'With warm blankets in the captain\'s room.',
          'With daily bowls of fish scraps.',
          'With extra milk every Sunday.',
          'With tiny gold collars.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר ששכרם היה קערות יומיות של שאריות דגים.'
      },
      {
        id: 'q_124_3',
        promptEn: 'What extra sign did sailors notice from ship cats before bad weather?',
        options: [
          'Cats jumped into lifeboats.',
          'Cats acted restless hours before dark storm clouds arrived.',
          'Cats slept deeply inside grain barrels.',
          'Cats climbed to the top of the mast.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שחתולים התנהגו בחוסר שקט שעות לפני שהגיעו ענני סערה כהים.'
      }
    ]
  },
  {
    id: 'story_125',
    titleHe: 'סימני הדרך הירוקים של נעם',
    instructionHe: 'קרא על השינוי בכניסה לשכונה החדשה וענה.',
    categoryHe: 'קהילה ועזרה הדדית',
    level: 'BASIC',
    sentences: [
      'When twenty new families moved into a newly built street on the edge of Modi\'in, delivery drivers kept getting lost.',
      'Streetlamps were working, yet the new road name still had not appeared on popular phone navigation apps.',
      'Thirteen-year-old Noam noticed drivers turning around slowly outside his window every evening with confused faces.',
      'With permission from the neighborhood committee, Noam painted clear house-number boards on bright reflective wood and hung them at the corner.',
      'He also uploaded exact road photos and map pins online, and within two weeks every pizza box and parcel arrived straight at the right door.'
    ],
    wordBank: [
      { en: 'delivery drivers', he: 'שליחים' },
      { en: 'navigation apps', he: 'אפליקציות ניווט' },
      { en: 'committee', he: 'ועד (שכונה)' },
      { en: 'reflective', he: 'מחזיר אור' },
      { en: 'parcel', he: 'חבילה' }
    ],
    questions: [
      {
        id: 'q_125_1',
        promptEn: 'Why did delivery drivers keep getting lost on the new street?',
        options: [
          'There were no streetlamps.',
          'The new road name did not appear on phone navigation apps yet.',
          'The street was closed for roadwork.',
          'Houses had no front doors facing the road.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששם הרחוב החדש עדיין לא הופיע באפליקציות הניווט בטלפון.'
      },
      {
        id: 'q_125_2',
        promptEn: 'What two things did Noam do to solve the problem?',
        options: [
          'He stood at the corner with a flashlight and shouted.',
          'He hung reflective number boards and uploaded map pins online.',
          'He called the post office every morning.',
          'He drew chalk arrows on the sidewalk.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שנעם תלה שלטי מספרים מחזירי אור בפינה והעלה תמונות ונקודות מפה לרשת.'
      },
      {
        id: 'q_125_3',
        promptEn: 'How long did it take before deliveries started arriving correctly?',
        options: [
          'One day.',
          'Within two weeks.',
          'After three months.',
          'By the end of winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שתוך שבועיים כל פיצה וחבילה הגיעו ישירות לדלת הנכונה.'
      }
    ]
  },
  {
    id: 'story_126',
    titleHe: 'מדוע ספורטאי טריאתלון משמנים את הקרסוליים?',
    instructionHe: 'קרא על הטריק המהיר של השחיינים בתחרות וענה.',
    categoryHe: 'ספורט וטריקים',
    level: 'INTERMEDIATE',
    sentences: [
      'In a triathlon race, athletes must swim across open water, jump onto bicycles, and finally run several kilometers without pausing the clock.',
      'When ocean water is chilly, racers wear tight rubber wetsuits over their bodies to stay warm during the swimming stage.',
      'Taking off a wet, clinging rubber suit while standing wet on the beach can waste thirty precious seconds.',
      'To speed up the change, smart athletes rub a thin layer of vegetable cooking spray or baby oil around their ankles and wrists before entering the water.',
      'Thanks to that slippery trick, their wetsuit slides right off in three smooth seconds so they can hop onto their bikes immediately.'
    ],
    wordBank: [
      { en: 'triathlon', he: 'טריאתלון (שחייה, רכיבה וריצה)' },
      { en: 'wetsuits', he: 'חליפות צלילה/שחייה' },
      { en: 'clinging', he: 'נדבק' },
      { en: 'precious', he: 'יקר ערך' },
      { en: 'wrists', he: 'פרקי ידיים' }
    ],
    questions: [
      {
        id: 'q_126_1',
        promptEn: 'What three sports make up a triathlon race?',
        options: [
          'Running, jumping, and rowing.',
          'Swimming, cycling, and running.',
          'Swimming, climbing, and skating.',
          'Sprinting, throwing, and cycling.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שטריאתלטים שוחים, רוכבים על אופניים ולבסוף רצים ברצף.'
      },
      {
        id: 'q_126_2',
        promptEn: 'Why do athletes rub oil or cooking spray on their ankles and wrists?',
        options: [
          'To swim faster through cold waves.',
          'To make the tight wetsuit slide off quickly on the beach.',
          'To protect their skin from jellyfish.',
          'To keep sand from sticking to their shoes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שהשמן גורם לחליפה ההדוקה להחליק החוצה תוך שלוש שניות בלבד.'
      },
      {
        id: 'q_126_3',
        promptEn: 'How much time can taking off a clinging wetsuit normally waste?',
        options: [
          'Five seconds.',
          'Thirty precious seconds.',
          'Five full minutes.',
          'Two minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהורדת חליפה רטובה על החוף עלולה לבזבז שלושים שניות יקרות.'
      }
    ]
  },
  {
    id: 'story_127',
    titleHe: 'גינת הצלילים של בית הספר היסודי',
    instructionHe: 'קרא על כלי הנגינה הממוחזרים בחצר וענה.',
    categoryHe: 'מוזיקה ויצירה',
    level: 'BASIC',
    sentences: [
      'During art week, sixth graders at HaShaked School built an outdoor "Sound Garden" along the shaded wooden fence.',
      'With help from the school handyman, they hung metal baking pans, copper pipes of different lengths, and empty soup pots by sturdy ropes.',
      'Next to the fence, they painted wooden mallets in bright yellow and red and tied them with cord so nothing got lost.',
      'During recess, younger first graders discovered that short copper pipes ring with high notes while long pipes produce deep, booming tones.',
      'Instead of shouting in the yard, kids now take turns composing cheerful rhythms together before the bell rings.'
    ],
    wordBank: [
      { en: 'handyman', he: 'איש תחזוקה' },
      { en: 'copper pipes', he: 'צינורות נחושת' },
      { en: 'mallets', he: 'מקלות הקשה' },
      { en: 'booming', he: 'עמוק / מהדהד' },
      { en: 'composing', he: 'להלחין / ליצור' }
    ],
    questions: [
      {
        id: 'q_127_1',
        promptEn: 'What did the sixth graders hang along the shaded fence?',
        options: [
          'Real pianos and guitars.',
          'Baking pans, copper pipes, and empty soup pots.',
          'Colorful plastic wind chimes from a store.',
          'Cardboard drums and paper horns.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהם תלו תבניות אפייה ממתכת, צינורות נחושת וסירים ריקים.'
      },
      {
        id: 'q_127_2',
        promptEn: 'What difference did the younger kids discover about the pipe lengths?',
        options: [
          'Long pipes do not make any sound.',
          'Short pipes make high notes and long pipes make deep tones.',
          'Both short and long pipes sound the exact same.',
          'Copper pipes only ring in cold weather.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שצינורות קצרים משמיעים צלילים גבוהים ואילו ארוכים מפיקים צלילים עמוקים.'
      },
      {
        id: 'q_127_3',
        promptEn: 'Why were the painted wooden mallets tied with cord?',
        options: [
          'So they would bounce higher.',
          'So none of them would get lost.',
          'To make them louder.',
          'To hang them inside classrooms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמקלות נקשרו בחבל כדי שאף אחד לא ילך לאיבוד.'
      }
    ]
  },
  {
    id: 'story_128',
    titleHe: 'מדוע סנאים דואים אינם ממש עפים?',
    instructionHe: 'קרא את עובדות הטבע על חיות היער וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Deep in misty forests of North America and Asia lives a remarkable night creature called the flying squirrel.',
      'Despite its name, a flying squirrel cannot flap wings upward into the clouds like a bird or a bat.',
      'Instead, it has a soft furry membrane stretching between its front wrists and back ankles like a built-in parachute.',
      'When jumping from the top of a tall pine tree, the squirrel spreads all four legs wide to catch the air and glide smoothly.',
      'Using its flat fluffy tail like a ship\'s rudder, a gliding squirrel can steer around branches and travel fifty meters in a single leap.'
    ],
    wordBank: [
      { en: 'misty', he: 'מעורפל' },
      { en: 'membrane', he: 'קרום' },
      { en: 'parachute', he: 'מצנח' },
      { en: 'glide', he: 'לדאות' },
      { en: 'rudder', he: 'הגה (של ספינה)' }
    ],
    questions: [
      {
        id: 'q_128_1',
        promptEn: 'Why is the "flying squirrel" not truly flying like a bird?',
        options: [
          'It only jumps on the ground.',
          'It glides downward using a furry membrane instead of flapping wings upward.',
          'It sleeps inside caves all winter.',
          'It travels only when wind storms blow.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2, 3],
        explanationHe: 'במשפטים 2–4 מוסבר שהוא אינו מנפנף בכנפיים כלפי מעלה אלא דואה בעזרת קרום פרוותי כמו מצנח.'
      },
      {
        id: 'q_128_2',
        promptEn: 'How does the flying squirrel steer around tree branches in midair?',
        options: [
          'By moving its long ears.',
          'By using its flat fluffy tail like a ship\'s rudder.',
          'By closing one eye at a time.',
          'By kicking off trunks with its teeth.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שהוא משתמש בזנב השטוח והרך שלו כמו בהגה של ספינה כדי לנווט סביב ענפים.'
      },
      {
        id: 'q_128_3',
        promptEn: 'How far can a flying squirrel travel in one leap?',
        options: [
          'Up to five meters.',
          'About fifteen meters.',
          'Up to fifty meters.',
          'More than two hundred meters.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהסנאי הדואה יכול לעבור חמישים מטרים בזינוק אחד.'
      }
    ]
  },
  {
    id: 'story_129',
    titleHe: 'ארוחת הבוקר של קבוצת הסיור הימית',
    instructionHe: 'קרא על הניקיון בחוף מכמורת וענה על השאלות.',
    categoryHe: 'ים וקיימות',
    level: 'BASIC',
    sentences: [
      'Every first Saturday of the month, thirty teens meet at Mikhmoret Beach at seven in the morning wearing gardening gloves.',
      'Armed with reusable cloth sacks, they walk slowly along the rocky shore picking up bottle caps, tangled fishing lines, and foam cups.',
      'Removing tiny plastic caps is especially important because sea turtles often mistake floating plastic for jellyfish.',
      'After ninety minutes of teamwork, the volunteers weigh the filled sacks and record the numbers for a national sea survey.',
      'Then everyone drops their gloves, cools off in the clean blue waves, and shares warm pita with labneh on the sand.'
    ],
    wordBank: [
      { en: 'bottle caps', he: 'פקקי בקבוקים' },
      { en: 'tangled', he: 'סבוך' },
      { en: 'jellyfish', he: 'מדוזה' },
      { en: 'survey', he: 'סקר' }
    ],
    questions: [
      {
        id: 'q_129_1',
        promptEn: 'How often do the teens meet at Mikhmoret Beach?',
        options: [
          'Every Sunday afternoon.',
          'Every first Saturday of the month.',
          'Twice a year in summer.',
          'Every Friday morning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהם נפגשים בכל שבת ראשונה של החודש בשבע בבוקר.'
      },
      {
        id: 'q_129_2',
        promptEn: 'Why is picking up tiny plastic caps especially helpful for sea turtles?',
        options: [
          'Turtles step on caps when laying eggs.',
          'Turtles often mistake floating plastic for jellyfish.',
          'Caps block sunlight from coral reefs.',
          'Fish build nests inside plastic caps.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שצבי ים מתבלבלים לעתים קרובות בין פלסטיק צף למדוזות.'
      },
      {
        id: 'q_129_3',
        promptEn: 'What do the teens do with the filled sacks after ninety minutes?',
        options: [
          'Leave them beside the lifeguard tower.',
          'Weigh them and record the numbers for a national survey.',
          'Use them to build sand walls.',
          'Wash the plastic in the sea.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם שוקלים את השקים המלאים ומתעדים את הנתונים לסקר ימי ארצי.'
      }
    ]
  },
  {
    id: 'story_130',
    titleHe: 'הקוד הסודי על אריזת המזון',
    instructionHe: 'קרא על ההמצאה ששינתה את הסופרמרקטים וענה.',
    categoryHe: 'המצאות וטכנולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Fifty years ago, grocery store cashiers had to type the price of every single jar and cereal box by hand, creating endless checkout lines.',
      'In 1948, an American inventor named Norman Woodland sketched a smart idea while sitting on a sandy Miami beach.',
      'Drawing four parallel fingers through the sand, he wondered if thick and thin lines—inspired by Morse code—could store product numbers.',
      'Decades later, laser scanners arrived in stores, reading those black-and-white barcodes with a single swift "beep!" in milliseconds.',
      'Today, more than five billion barcodes are scanned around the globe every day, helping shops track inventory and speed up shopping.'
    ],
    wordBank: [
      { en: 'cashiers', he: 'קופאים' },
      { en: 'sketched', he: 'שרטט' },
      { en: 'parallel', he: 'מקביל' },
      { en: 'barcodes', he: 'ברקודים' },
      { en: 'inventory', he: 'מלאי' }
    ],
    questions: [
      {
        id: 'q_130_1',
        promptEn: 'What problem did grocery stores face fifty years ago?',
        options: [
          'Plastic bags tore too easily.',
          'Cashiers had to type every price by hand, causing long lines.',
          'Stores ran out of cereal boxes.',
          'Paper receipts faded quickly.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שקופאים נאלצו להקליד ידנית את המחיר של כל מוצר, מה שיצר תורים ארוכים.'
      },
      {
        id: 'q_130_2',
        promptEn: 'What inspired Norman Woodland\'s thick-and-thin line idea on the beach?',
        options: [
          'Zebra stripes at a zoo.',
          'Morse code and drawing fingers through the sand.',
          'Ocean waves hitting wooden docks.',
          'Piano keys.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהוא העביר ארבע אצבעות בחול וקיבל השראה מקוד מורס.'
      },
      {
        id: 'q_130_3',
        promptEn: 'About how many barcodes are scanned worldwide each day today?',
        options: [
          'Five million.',
          'Fifty million.',
          'More than five billion.',
          'Around one hundred million.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שיותר מחמישה מיליארד ברקודים נסרקים ברחבי העולם מדי יום.'
      }
    ]
  },
  {
    id: 'story_131',
    titleHe: 'קונצרט הצפרדעים של החורף',
    instructionHe: 'קרא על השמורה המוגנת בשרון וענה.',
    categoryHe: 'טבע ובעלי חיים',
    level: 'BASIC',
    sentences: [
      'After heavy January rains fill the seasonal winter pond near Netanya, an orchestra of tiny green tree frogs wakes up.',
      'Even though a European tree frog is smaller than a human thumb, its evening croak can be heard half a kilometer away.',
      'Underneath its chin, the male frog inflates a stretchy golden throat bubble that acts like a natural megaphone.',
      'During dry summer months, the pond vanishes completely, so the frogs hide safely under damp tree roots and garden stones.',
      'Students from nearby schools visit the pond boardwalk in February with flashlights wrapped in red paper so they can spot frogs without blinding them.'
    ],
    wordBank: [
      { en: 'seasonal', he: 'עונתי' },
      { en: 'croak', he: 'קרקור' },
      { en: 'inflates', he: 'מנפח' },
      { en: 'megaphone', he: 'מגפון (מגביר קול)' },
      { en: 'boardwalk', he: 'טיילת עץ' }
    ],
    questions: [
      {
        id: 'q_131_1',
        promptEn: 'How big is a European tree frog?',
        options: [
          'As big as a dinner plate.',
          'Smaller than a human thumb.',
          'The size of a soccer ball.',
          'About thirty centimeters long.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאילנית (צפרדע העצים) קטנה יותר מאגודל אדם.'
      },
      {
        id: 'q_131_2',
        promptEn: 'How can such a tiny frog be heard half a kilometer away?',
        options: [
          'It climbs to the top of pine trees.',
          'It inflates a stretchy throat bubble that acts like a megaphone.',
          'Hundreds of frogs croak inside hollow logs.',
          'Wind carries the sound across dry sand.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהזכר מנפח בועת גרון גמישה הפועלת כמגפון טבעי.'
      },
      {
        id: 'q_131_3',
        promptEn: 'Why do visiting students wrap their flashlights in red paper?',
        options: [
          'To make the water look colorful.',
          'To avoid blinding the frogs.',
          'Because red light warms the air.',
          'To signal their teachers from afar.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהתלמידים עוטפים את הפנסים בנייר אדום כדי לא לסנוור את הצפרדעים.'
      }
    ]
  },
  {
    id: 'story_132',
    titleHe: 'איך מציירים צלליות בתיאטרון הסיני?',
    instructionHe: 'קרא על הצגת הצלליות של כיתה ה׳ וענה.',
    categoryHe: 'אמנות ותיאטרון',
    level: 'BASIC',
    sentences: [
      'For the school festival, fifth graders in Ashdod decided to stage a shadow-puppet show instead of a regular play.',
      'They stretched a large white cotton bedsheet tightly across a wooden doorway and placed a bright desk lamp two meters behind it.',
      'Students cut black cardboard silhouettes of sailing ships, camels, and tall towers and taped them onto long bamboo skewers.',
      'Holding a camel puppet close to the bright lamp made its shadow grow into a giant monster across the sheet.',
      'When the lights in the auditorium dimmed, the audience gasped at how magical simple cardboard and light could look.'
    ],
    wordBank: [
      { en: 'shadow-puppet', he: 'בובת צלליות' },
      { en: 'stretched', he: 'מתחו' },
      { en: 'silhouettes', he: 'צלליות' },
      { en: 'skewers', he: 'שיפודים' },
      { en: 'gasped', he: 'נשמו בהשתאות' }
    ],
    questions: [
      {
        id: 'q_132_1',
        promptEn: 'What did the students stretch across the wooden doorway?',
        options: [
          'A painted blue curtain.',
          'A large white cotton bedsheet.',
          'Thin sheets of plastic wrap.',
          'Rows of colorful ribbons.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהם מתחו סדין כותנה לבן וגדול על מסגרת העץ.'
      },
      {
        id: 'q_132_2',
        promptEn: 'How did a student make a puppet shadow grow huge on the sheet?',
        options: [
          'By cutting a bigger cardboard camel.',
          'By holding the puppet closer to the bright lamp.',
          'By turning on two lamps at once.',
          'By moving the sheet forward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהחזקת הבובה קרוב למנורה הבהירה גרמה לצל לגדול לממדי ענק.'
      },
      {
        id: 'q_132_3',
        promptEn: 'How did the audience react when the show began?',
        options: [
          'They asked for brighter ceiling lights.',
          'They gasped in amazement at the magical shadows.',
          'They could not see behind the doorway.',
          'They walked onto the stage.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהקהל נשם בהשתאות מול הקסם של קרטון ואור פשוטים.'
      }
    ]
  },
  {
    id: 'story_133',
    titleHe: 'מדוע ספורטאי טיפוס משתמשים באבקה לבנה?',
    instructionHe: 'קרא על מדע האחיזה בקיר הטיפוס וענה.',
    categoryHe: 'ספורט ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Before grabbing steep colorful handholds on an indoor climbing wall, rock climbers always dip their fingers into a small cloth bag hanging at their waist.',
      'Inside the bag is fine white magnesium chalk—different from classroom blackboard chalk, though it looks almost identical.',
      'Even in an air-conditioned gym, climbing demands intense effort, causing palms and fingertips to sweat slightly within minutes.',
      'Sweat turns smooth plastic holds slippery, making a climber\'s grip lose strength quickly.',
      'A light dusting of climbing chalk absorbs moisture instantly, keeping fingers dry so climbers can hold tiny edges safely.'
    ],
    wordBank: [
      { en: 'handholds', he: 'מאחזים (לקיר טיפוס)' },
      { en: 'identical', he: 'זהה' },
      { en: 'chalk', he: 'גיר / מגנזיום' },
      { en: 'absorbs', he: 'סופג' },
      { en: 'edges', he: 'קצוות / שוליים' }
    ],
    questions: [
      {
        id: 'q_133_1',
        promptEn: 'Where do climbers carry their white chalk powder?',
        options: [
          'Inside their climbing shoes.',
          'In a small cloth bag hanging at their waist.',
          'In a plastic bottle on the floor.',
          'Inside their jacket pockets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שמטפסים טובלים אצבעות בשקיק בד קטן התלוי על מותניהם.'
      },
      {
        id: 'q_133_2',
        promptEn: 'What problem does sweat cause during rock climbing?',
        options: [
          'It washes the paint off the wall.',
          'It makes holds slippery and weakens the climber\'s grip.',
          'It makes the ropes too heavy.',
          'It blinds the climber\'s eyes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שזיעה הופכת את המאחזים לחלקלקים ומחלישה את האחיזה.'
      },
      {
        id: 'q_133_3',
        promptEn: 'How does magnesium chalk help?',
        options: [
          'It cools the palms like ice.',
          'It absorbs moisture and keeps fingers dry.',
          'It glues fingers to the plastic holds.',
          'It softens sharp rock corners.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאבקת הגיר סופגת לחות מיד ושומרת על האצבעות יבשות.'
      }
    ]
  },
  {
    id: 'story_134',
    titleHe: 'אוטובוס ליל הכוכבים במצפה רמון',
    instructionHe: 'קרא על הטיול הלילי במדבר וענה על השאלות.',
    categoryHe: 'אסטרונומיה ומדבר',
    level: 'INTERMEDIATE',
    sentences: [
      'Deep inside Makhtesh Ramon in the Negev Desert, nights are so dark that the glowing Milky Way arches cleanly from horizon to horizon.',
      'Because ordinary car headlights ruin night vision for nearly twenty minutes, the town enforces strict "dark-sky" lighting rules.',
      'Streetlamps point strictly downward with warm amber bulbs instead of shining harsh white light up into the atmosphere.',
      'Every Friday evening in summer, guide Shai drives small groups into the crater floor and rolls out thick woven carpets on the sand.',
      'Sipping sweet mint tea in silence, visitors spot shooting stars and learn how ancient desert travelers navigated by Orion.'
    ],
    wordBank: [
      { en: 'Milky Way', he: 'שביל החלב' },
      { en: 'enforces', he: 'אוכפת' },
      { en: 'amber', he: 'ענברי / צהוב-חם' },
      { en: 'crater', he: 'מכתש' },
      { en: 'shooting stars', he: 'כוכבים נופלים' }
    ],
    questions: [
      {
        id: 'q_134_1',
        promptEn: 'Why does Mitzpe Ramon use warm amber streetlights that point downward?',
        options: [
          'They attract fewer desert insects.',
          'To protect the dark night sky from harsh upward glare.',
          'White bulbs break in cold desert winds.',
          'Amber lights help drivers see goats better.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שהעיר שומרת על "שמיים חשוכים" בעזרת פנסים הפונים מטה ואינם מאירים לשמיים.'
      },
      {
        id: 'q_134_2',
        promptEn: 'How long can bright car headlights ruin human night vision?',
        options: [
          'For two minutes.',
          'For nearly twenty minutes.',
          'For one hour.',
          'Only for ten seconds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שפנסי רכב רגילים פוגעים בראיית הלילה לכמעט עשרים דקות.'
      },
      {
        id: 'q_134_3',
        promptEn: 'What do visitors do on the woven carpets inside the crater?',
        options: [
          'They build campfires and sing.',
          'They sip mint tea, watch shooting stars, and learn about constellations.',
          'They sleep until sunrise.',
          'They photograph desert foxes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהמבקרים שותים תה נענע בשקט, צופים בכוכבים נופלים ולומדים על אוריון.'
      }
    ]
  },
  {
    id: 'story_135',
    titleHe: 'מדוע ספורטאים ישנים באוהלי גובה?',
    instructionHe: 'קרא על האימונים בהרים הגבוהים וענה.',
    categoryHe: 'מדע וספורט',
    level: 'ADVANCED',
    sentences: [
      'High in the Andes or Alps, the air feels crisp yet noticeably thinner than the air along coastal beaches at sea level.',
      'Because there are fewer oxygen molecules in every breath at high altitude, distance runners at first tire much faster when training on mountain trails.',
      'After two or three weeks at height, however, the human body adapts in a clever way by producing extra oxygen-carrying red blood cells.',
      'When those mountain-trained athletes return down to sea level for an Olympic race, their enriched blood delivers oxygen to leg muscles more efficiently.',
      'That natural boost explains why top marathon runners from Kenya and Ethiopia often train on high plateaus two thousand meters above the sea.'
    ],
    wordBank: [
      { en: 'altitude', he: 'גובה (מעל פני הים)' },
      { en: 'adapts', he: 'מסתגל' },
      { en: 'red blood cells', he: 'תאי דם אדומים' },
      { en: 'efficiently', he: 'ביעילות' },
      { en: 'plateaus', he: 'רמות (מישורים גבוהים)' }
    ],
    questions: [
      {
        id: 'q_135_1',
        promptEn: 'Why do runners tire faster when they first arrive at high mountains?',
        options: [
          'The trails are covered in ice.',
          'There are fewer oxygen molecules in each breath at high altitude.',
          'Mountain gravity pulls harder on their shoes.',
          'The weather is always rainy.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מוסבר שבגובה רב יש פחות מולקולות חמצן בכל נשימה, ולכן מתעייפים מהר יותר בהתחלה.'
      },
      {
        id: 'q_135_2',
        promptEn: 'How does the body adapt after two or three weeks at high altitude?',
        options: [
          'Lungs shrink in size.',
          'It produces extra oxygen-carrying red blood cells.',
          'Heart rate stops increasing during sprints.',
          'Muscles stop needing water.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהגוף מסתגל באמצעות ייצור מוגבר של תאי דם אדומים נושאי חמצן.'
      },
      {
        id: 'q_135_3',
        promptEn: 'What advantage do mountain-trained runners have when racing back at sea level?',
        options: [
          'Their enriched blood delivers oxygen to muscles more efficiently.',
          'They feel warmer than other athletes.',
          'They weigh less after sleeping in tents.',
          'They never feel thirsty during marathons.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהדם העשיר מזרים חמצן לשרירי הרגליים ביעילות רבה יותר.'
      }
    ]
  },
  {
    id: 'story_136',
    titleHe: 'סלט הפירות של שוק מחנה יהודה',
    instructionHe: 'קרא על העזרה של גל לדוכן הפירות וענה.',
    categoryHe: 'קהילה ועבודה',
    level: 'BASIC',
    sentences: [
      'Every Friday morning before Shabbat, Mr. Mizrahi\'s fruit stall in Mahane Yehuda Market overflows with sweet figs, peaches, and melons.',
      'By two o\'clock in the afternoon, dozens of soft, extra-ripe peaches always remained in the crates—still delicious, yet too bruised to stay fresh until Sunday.',
      'Instead of letting good fruit spoil, Mr. Mizrahi\'s grandson Gal invented a colorful "Zero-Waste Fruit Cup" table.',
      'Gal washed and sliced the ripe peaches and melons, mixed them with fresh mint, and offered cups at half price to rushing shoppers.',
      'Now zero crates go into the evening bin, and tired shoppers love grabbing a cold, healthy treat on their walk home.'
    ],
    wordBank: [
      { en: 'crates', he: 'ארגזים' },
      { en: 'bruised', he: 'חבול / מעוך מעט' },
      { en: 'spoil', he: 'להתקלקל' },
      { en: 'rushing', he: 'ממהרים' }
    ],
    questions: [
      {
        id: 'q_136_1',
        promptEn: 'What problem did Mr. Mizrahi face at two o\'clock on Fridays?',
        options: [
          'He ran out of paper bags.',
          'Extra-ripe peaches remained that would not stay fresh until Sunday.',
          'The market closed two hours early.',
          'Tourists only wanted to buy figs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שנשארו אפרסקים בשלים מדי שלא יכלו להישמר טריים עד יום ראשון.'
      },
      {
        id: 'q_136_2',
        promptEn: 'How did Gal turn the leftover ripe fruit into a success?',
        options: [
          'He baked peach pies in a nearby bakery.',
          'He sliced the fruit with mint and sold "Zero-Waste Fruit Cups" at half price.',
          'He froze the crates for next Friday.',
          'He donated the peaches to a zoo.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שגל חתך את הפירות עם נענע טרייה ומכר כוסות פירות בחצי מחיר.'
      },
      {
        id: 'q_136_3',
        promptEn: 'What was the result of Gal\'s idea?',
        options: [
          'Zero crates go into the trash and shoppers enjoy a healthy treat.',
          'Mr. Mizrahi stopped selling melons.',
          'Prices doubled on Friday mornings.',
          'Gal opened three ice-cream shops.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאף ארגז לא נזרק לפח בערב, והקונים נהנים מפינוק קר ובריא.'
      }
    ]
  },
  {
    id: 'story_137',
    titleHe: 'מדוע ספינות שלג מחליקות כל כך מהר?',
    instructionHe: 'קרא על פיזיקה פשוטה של החלקה על הקרח וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Try sliding a wooden block across a dry kitchen floor, and friction quickly stops it within inches.',
      'Step onto an ice skating rink with thin steel blades, however, and you can glide smoothly across the entire arena with a single push.',
      'For a long time, people wondered why solid ice feels so much more slippery than polished glass or marble.',
      'Scientists discovered that even well below freezing, the very top layer of ice molecules behaves like a microscopic film of liquid water.',
      'Your skate blade glides effortlessly over that ultra-thin watery sheen—and the moment you turn sideways, the sharp steel digs in to brake safely.'
    ],
    wordBank: [
      { en: 'friction', he: 'חיכוך' },
      { en: 'rink', he: 'זירת החלקה' },
      { en: 'blades', he: 'להבים' },
      { en: 'effortlessly', he: 'ללא מאמץ' },
      { en: 'sheen', he: 'שכבה דקה ומבריקה' }
    ],
    questions: [
      {
        id: 'q_137_1',
        promptEn: 'Why does ice feel much more slippery than glass or marble?',
        options: [
          'Skating rinks spray soap on the ice every hour.',
          'The very top layer of ice molecules acts like a microscopic film of liquid water.',
          'Ice is softer than wooden floors.',
          'Cold air lifts skaters slightly upward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שגם מתחת לאפס, השכבה העליונה ביותר של מולקולות הקרח מתנהגת כשכבה דקיקה של מים נוזליים.'
      },
      {
        id: 'q_137_2',
        promptEn: 'How does an ice skater stop safely on the rink?',
        options: [
          'By jumping straight up into the air.',
          'By turning the sharp steel blade sideways to dig into the ice.',
          'By dragging one hand on the floor.',
          'By bumping gently into the wall.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכשמטים את הלהב הצדה, הפלדה החדה ננעצת בקרח לבלימה בטוחה.'
      },
      {
        id: 'q_137_3',
        promptEn: 'What stops a wooden block pushed across a dry kitchen floor?',
        options: [
          'Gravity.',
          'Friction.',
          'Air moisture.',
          'Tile edges.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחיכוך עוצר את קוביית העץ במהירות על רצפה יבשה.'
      }
    ]
  },
  {
    id: 'story_138',
    titleHe: 'אוסף המכתבים של ספריית בית הספר',
    instructionHe: 'קרא על הקשר בין כיתות ו׳ מישראל ולונדון וענה.',
    categoryHe: 'שפות וחברות',
    level: 'BASIC',
    sentences: [
      'In October, Mrs. Gold\'s English class in Karmiel partnered with a sixth-grade class in North London for a Pen-Pal Exchange.',
      'Rather than sending quick two-word text messages, every student wrote a thoughtful two-paragraph letter about their hobbies and neighborhood.',
      'Lior wrote to a London boy named Sam about hiking in the Galilee, eating falafel, and playing basketball after school.',
      'Three weeks later, a thick envelope arrived from England with colorful stamps, London bus tickets, and Sam\'s neat handwritten reply.',
      'By spring, Lior realized his English writing felt much more natural—and he had a real friend waiting to show him around London.'
    ],
    wordBank: [
      { en: 'exchange', he: 'חילופי (מכתבים/תלמידים)' },
      { en: 'thoughtful', he: 'מעמיק / מתחשב' },
      { en: 'envelope', he: 'מעטפה' },
      { en: 'stamps', he: 'בולים' },
      { en: 'handwritten', he: 'כתוב בכתב יד' }
    ],
    questions: [
      {
        id: 'q_138_1',
        promptEn: 'Where was the partner sixth-grade class located?',
        options: [
          'In New York.',
          'In North London.',
          'In Paris.',
          'In Toronto.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שכיתת האנגלית מכרמיאל חברה לכיתה ו׳ בצפון לונדון.'
      },
      {
        id: 'q_138_2',
        promptEn: 'What surprises were inside the thick envelope from England?',
        options: [
          'English candy and postcards.',
          'Colorful stamps, London bus tickets, and Sam\'s handwritten letter.',
          'A soccer scarf and a dictionary.',
          'Photos of snow and a key chain.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שבמעטפה היו בולים צבעוניים, כרטיסי אוטובוס מלונדון ומכתבו של סם בכתב יד.'
      },
      {
        id: 'q_138_3',
        promptEn: 'How did the pen-pal exchange help Lior by spring?',
        options: [
          'He learned to ride a London double-decker bus.',
          'His English writing felt much more natural.',
          'He memorized all English stamps.',
          'He moved to England for a year.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שליאור הרגיש שהכתיבה שלו באנגלית נעשתה טבעית הרבה יותר.'
      }
    ]
  },
  {
    id: 'story_139',
    titleHe: 'מדוע ספורטאי טניס דופקים את הכדור לפני הגשה?',
    instructionHe: 'קרא על הרגלי הריכוז של שחקני הטניס וענה.',
    categoryHe: 'ספורט ופסיכולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch any professional tennis match, and you will see players bounce the fuzzy yellow ball four or five times before tossing it up to serve.',
      'At first glance, bouncing the ball looks like a simple habit or a check to see if the ball has enough air.',
      'Actually, sports psychologists explain that this steady routine acts like a mental reset button between stressful points.',
      'By focusing on the predictable rhythm of bounce, catch, and breath, the player clears away frustration from an earlier mistake.',
      'Studies show that athletes who follow a calm pre-serve routine make fewer double faults when the match score is tied.'
    ],
    wordBank: [
      { en: 'fuzzy', he: 'פלומתי / שעיר' },
      { en: 'serve', he: 'הגשה (בטניס)' },
      { en: 'reset button', he: 'כפתור איפוס' },
      { en: 'frustration', he: 'תסכול' },
      { en: 'tied', he: 'בשוויון (תוצאה)' }
    ],
    questions: [
      {
        id: 'q_139_1',
        promptEn: 'What do sports psychologists say the pre-serve bounce routine really does?',
        options: [
          'It warms up the tennis racket strings.',
          'It acts like a mental reset button between stressful points.',
          'It makes the opponent wait and get tired.',
          'It wipes sand off the yellow ball.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהשגרה הקבועה משמשת ככפתור איפוס מנטלי בין נקודות מלחיצות.'
      },
      {
        id: 'q_139_2',
        promptEn: 'What does focusing on the rhythm of bounce and breath clear away?',
        options: [
          'Noise from the stadium crowd.',
          'Frustration from an earlier mistake.',
          'Sunlight shining in the player\'s eyes.',
          'Pain in the player\'s shoulders.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהתמקדות בקצב מפיגה את התסכול מטעות קודמת.'
      },
      {
        id: 'q_139_3',
        promptEn: 'What benefit did studies find for players with a calm pre-serve routine?',
        options: [
          'They run faster to the net.',
          'They make fewer double faults when the score is tied.',
          'They hit balls twice as hard.',
          'They play shorter matches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין ששחקנים עם שגרה רגועה עושים פחות טעויות הגשה כפולות כשהתוצאה צמודה.'
      }
    ]
  },
  {
    id: 'story_140',
    titleHe: 'מדוע לעטלפים, לווייתנים וצוללנים יש מכנה משותף?',
    instructionHe: 'קרא על הטכנולוגיה שלמדה מהטבע וענה.',
    categoryHe: 'מדע וטכנולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Long before engineers invented modern underwater sonar machines, toothed whales and dolphins were already using sound to map deep, dark oceans.',
      'Because sunlight vanishes a couple hundred meters beneath the waves, deep-diving whales cannot rely on sight to locate squid.',
      'Instead, a whale emits sharp underwater clicks that travel four times faster through water than sound travels through air.',
      'When those clicks bounce off a rocky cliff or a school of fish, the returning echoes reveal exact distance, size, and direction.',
      'Studying whale biosonar helped engineers design safer ship depth finders and medical ultrasound tools that look cleanly inside the human body.'
    ],
    wordBank: [
      { en: 'sonar', he: 'סונאר (איתור בעזרת קול)' },
      { en: 'squid', he: 'דיונון' },
      { en: 'emits', he: 'פולט / משדר' },
      { en: 'reveal', he: 'לחשוף / לגלות' },
      { en: 'ultrasound', he: 'אולטרסאונד' }
    ],
    questions: [
      {
        id: 'q_140_1',
        promptEn: 'Why can\'t deep-diving whales rely on eyesight to hunt squid?',
        options: [
          'Whales keep their eyes closed underwater.',
          'Sunlight disappears a few hundred meters beneath the waves.',
          'Squid glow too brightly in deep caves.',
          'Saltwater blurs their vision.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאור השמש נעלם כמה מאות מטרים מתחת לגלים, ולכן הלווייתנים אינם יכולים להסתמך על הראייה.'
      },
      {
        id: 'q_140_2',
        promptEn: 'How fast does sound travel through water compared to air?',
        options: [
          'Half as fast.',
          'At the exact same speed.',
          'Four times faster.',
          'Ten times slower.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהנקישות התת-ימיות נעות במים מהר פי ארבעה מאשר באוויר.'
      },
      {
        id: 'q_140_3',
        promptEn: 'Which human medical tool benefited from studying whale biosonar?',
        options: [
          'X-ray glasses.',
          'Medical ultrasound tools.',
          'Digital thermometers.',
          'Laser eye bandages.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שחקר הביוסונאר של הלווייתנים סייע לפתח מכשירי אולטרסאונד רפואיים.'
      }
    ]
  },
  {
    id: 'story_141',
    titleHe: 'ארוחת הבוקר המשותפת של כיתה ד׳1',
    instructionHe: 'קרא על יום ראשון המיוחד בבית הספר וענה.',
    categoryHe: 'בית ספר ובריאות',
    level: 'BASIC',
    sentences: [
      'Too often, students arrived at school rushing so fast that they skipped breakfast and felt sleepy before ten o\'clock.',
      'Once a month, teacher Michal invites everyone in Grade 4 to bring one healthy topping for a classroom "Rainbow Breakfast" buffet.',
      'One table holds whole-wheat pita halves, while another displays sliced cucumbers, cherry tomatoes, yellow peppers, and soft white cheese.',
      'Before eating, students practice naming every fruit and vegetable in English and setting polite table manners.',
      'After eating together for twenty minutes, the whole class feels wide awake and ready for math and reading.'
    ],
    wordBank: [
      { en: 'skipped', he: 'דילגו על' },
      { en: 'topping', he: 'תוספת' },
      { en: 'buffet', he: 'מזנון' },
      { en: 'whole-wheat', he: 'חיטה מלאה' },
      { en: 'table manners', he: 'נימוסי שולחן' }
    ],
    questions: [
      {
        id: 'q_141_1',
        promptEn: 'Why did some students feel sleepy before ten o\'clock?',
        options: [
          'They stayed up late playing games.',
          'They rushed to school and skipped breakfast.',
          'The classroom windows were closed.',
          'Gym class was too early.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שתלמידים מיהרו ודילגו על ארוחת הבוקר, ולכן הרגישו ישנוניים.'
      },
      {
        id: 'q_141_2',
        promptEn: 'How often does Grade 4 hold the "Rainbow Breakfast" buffet?',
        options: [
          'Every Sunday morning.',
          'Once a month.',
          'Twice a year.',
          'Every Friday.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהמורה מיכל מקיימת את הארוחה פעם בחודש.'
      },
      {
        id: 'q_141_3',
        promptEn: 'What do students practice in English before eating?',
        options: [
          'Singing morning songs.',
          'Naming every fruit and vegetable.',
          'Reading a short poem.',
          'Counting all the chairs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שלפני האכילה התלמידים מתרגלים לומר באנגלית את שמות כל הפירות והירקות.'
      }
    ]
  },
  {
    id: 'story_142',
    titleHe: 'מדוע ספוגית הכלים ישנה בצבע צהוב וירוק?',
    instructionHe: 'קרא על מוצר יומיומי פשוט במטבח וענה.',
    categoryHe: 'חיי היומיום וטכנולוגיה',
    level: 'BASIC',
    sentences: [
      'Almost every kitchen sink holds a small rectangular sponge with a soft yellow foam side and a rough dark-green layer on top.',
      'The two sides are designed for completely different jobs when washing dishes after dinner.',
      'The fluffy yellow foam holds plenty of soapy water and gently cleans smooth glass cups and ceramic plates without leaving scratches.',
      'The tough green fiber side contains tiny gritty minerals made for scrubbing baked-on cheese or burnt spots off metal pots.',
      'Remembering not to scrub coated non-stick pans with the rough green side helps kitchen cookware last for many extra years.'
    ],
    wordBank: [
      { en: 'rectangular', he: 'מלבני' },
      { en: 'foam', he: 'ספוג / קצף' },
      { en: 'scratches', he: 'שריטות' },
      { en: 'gritty', he: 'גרגירי / מחוספס' },
      { en: 'non-stick', he: 'נוגד הידבקות (טפלון)' }
    ],
    questions: [
      {
        id: 'q_142_1',
        promptEn: 'What is the soft yellow foam side of a kitchen sponge best for?',
        options: [
          'Scrubbing burnt metal pots.',
          'Washing glass cups and ceramic plates without scratching them.',
          'Polishing wooden dining tables.',
          'Cleaning muddy shoes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהצד הצהוב הרך אוגר מי סבון ומנקה בעדינות כוסות וצלחות בלי לשרוט.'
      },
      {
        id: 'q_142_2',
        promptEn: 'What is inside the rough dark-green layer?',
        options: [
          'Dried sea grass.',
          'Tiny gritty minerals for scrubbing tough spots.',
          'Extra lemon soap.',
          'Soft cotton threads.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהשכבה הירוקה המחוספסת מכילה מינרלים גרגיריים לקרצוף כתמים קשים.'
      },
      {
        id: 'q_142_3',
        promptEn: 'Which kitchen items should you NOT scrub with the rough green side?',
        options: [
          'Stainless steel spoons.',
          'Coated non-stick pans.',
          'Glass bowls.',
          'Metal baking sheets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שחשוב לא לקרצף מחבתות מצופות (non-stick) בצד הירוק הגס.'
      }
    ]
  },
  {
    id: 'story_143',
    titleHe: 'מדוע לברבורי בר יש "דרכון" על הרגל?',
    instructionHe: 'קרא על עבודת חוקרי הציפורים בעמק החולה וענה.',
    categoryHe: 'טבע ומחקר',
    level: 'INTERMEDIATE',
    sentences: [
      'Every winter, thousands of wild pelicans, storks, and cranes pause in Israel\'s wetlands to rest and feed on their long migration routes.',
      'Before sunrise, licensed bird scientists carefully catch a few resting birds in soft nets to perform a quick ten-minute health check.',
      'They weigh the bird, check its wing feathers, and gently snap a feather-light aluminum band marked with a unique code around one ankle.',
      'Whenever a birdwatcher miles away in Poland or Kenya spots that tiny band through binoculars and reports the number online, researchers learn the bird\'s exact travel speed.',
      'Tracking bird bands for decades has helped countries protect the vital lakes and marshes migrating birds depend on for survival.'
    ],
    wordBank: [
      { en: 'wetlands', he: 'ביצות ומקווי מים' },
      { en: 'licensed', he: 'מורשה' },
      { en: 'band', he: 'טבעת זיהוי' },
      { en: 'binoculars', he: 'משקפת' },
      { en: 'vital', he: 'חיוני' }
    ],
    questions: [
      {
        id: 'q_143_1',
        promptEn: 'How long does the scientists\' health check on each bird usually take?',
        options: [
          'Two minutes.',
          'About ten minutes.',
          'One full hour.',
          'All morning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמדענים עורכים בדיקת בריאות מהירה בת עשר דקות.'
      },
      {
        id: 'q_143_2',
        promptEn: 'What information does the aluminum ankle band carry?',
        options: [
          'A tiny GPS battery.',
          'A unique code number.',
          'The bird\'s weight in grams.',
          'A map of Africa.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהטבעת הקלה מאלומיניום מסומנת בקוד ייחודי.'
      },
      {
        id: 'q_143_3',
        promptEn: 'How has tracking bird bands helped protect wild birds?',
        options: [
          'It taught birds to fly faster.',
          'It helped countries protect the lakes and marshes birds need for survival.',
          'It stopped winter storms in Europe.',
          'It replaced binoculars in parks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהמעקב עזר למדינות להגן על האגמים והביצות החיוניים להישרדות הציפורים.'
      }
    ]
  },
  {
    id: 'story_144',
    titleHe: 'אוטו הגלידה שהוחלף בספרייה ניידת בקיץ',
    instructionHe: 'קרא על השינוי בפארק הירקון וענה על השאלות.',
    categoryHe: 'קריאה וקהילה',
    level: 'BASIC',
    sentences: [
      'On hot July afternoons in Park HaYarkon, families usually spread blankets under tall trees to escape the midday heat.',
      'This summer, the city parked a cheerful striped cargo bicycle beside the main lawn—not to sell snacks, but to lend shaded reading books.',
      'Parents and kids could pick up picture books, puzzle magazines, or English storybooks to enjoy right there on the grass.',
      'At sunset, visitors returned the books cleanly to the wooden basket on the bike before walking home.',
      'Over eight weeks of summer break, more than twelve hundred books were read outdoors on the park lawn without a single copy getting lost.'
    ],
    wordBank: [
      { en: 'cargo bicycle', he: 'אופני משא' },
      { en: 'lawn', he: 'מדשאה' },
      { en: 'lend', he: 'להשאיל' },
      { en: 'copy', he: 'עותק' }
    ],
    questions: [
      {
        id: 'q_144_1',
        promptEn: 'What was parked beside the main lawn in Park HaYarkon?',
        options: [
          'A yellow ice-cream truck.',
          'A striped cargo bicycle carrying books to lend.',
          'A blue library bus.',
          'A juice stand.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהעירייה החנתה אופני משא מפוספסים להשאלת ספרי קריאה.'
      },
      {
        id: 'q_144_2',
        promptEn: 'When did visitors return the books to the wooden basket?',
        options: [
          'The next Tuesday.',
          'At sunset, before walking home.',
          'At noon the following day.',
          'They kept them until September.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבשקיעה המבקרים החזירו את הספרים לסל העץ לפני שהלכו הביתה.'
      },
      {
        id: 'q_144_3',
        promptEn: 'How many books were read outdoors over the eight weeks?',
        options: [
          'About two hundred books.',
          'Five hundred books.',
          'More than twelve hundred books.',
          'Ninety books.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שיותר מאלף ומאתיים ספרים נקראו על הדשא במשך שמונה שבועות.'
      }
    ]
  },
  {
    id: 'story_145',
    titleHe: 'מדוע ספל הקפה של אבא אינו נשפך בתנועה?',
    instructionHe: 'קרא על כוס הטיולים החכמה של הנהגים וענה.',
    categoryHe: 'מדע וטכנולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Carry an open cup of tea while walking quickly across a tiled floor, and hot liquid soon sloshes over the rim.',
      'To keep drinks steady inside bumpy trains and buses, engineers created clever spill-proof travel mugs.',
      'Some modern mugs hide a small rubber valve inside the lid that stays sealed tight until your lips press gently or a button is clicked.',
      'Other clever designs place a weighted silicone suction ring on the base of the cup.',
      'If your elbow accidentally bumps the side of the cup on a study desk, the suction base grips the table firmly so your laptop stays completely dry.'
    ],
    wordBank: [
      { en: 'sloshes', he: 'משתכשך ונשפך' },
      { en: 'valve', he: 'שסתום' },
      { en: 'suction ring', he: 'טבעת ואקום / יניקה' },
      { en: 'grips', he: 'אוחז בחוזקה' }
    ],
    questions: [
      {
        id: 'q_145_1',
        promptEn: 'Where do spill-proof travel mugs help keep drinks steady?',
        options: [
          'Only inside cold refrigerators.',
          'Inside bumpy trains, buses, and on study desks.',
          'On swimming pool decks.',
          'Inside school backpacks without lids.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 מוזכרים רכבות, אוטובוסים ושולחנות לימוד ליד מחשבים ניידים.'
      },
      {
        id: 'q_145_2',
        promptEn: 'When does the small rubber valve inside the mug lid open?',
        options: [
          'Whenever the tea gets cold.',
          'When your lips press gently or a button is clicked.',
          'Every time the cup is shaken.',
          'Only when turned completely upside down.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהשסתום נשאר אטום עד שהשפתיים לוחצות בעדינות או שלוחצים על כפתור.'
      },
      {
        id: 'q_145_3',
        promptEn: 'How does the silicone suction ring protect a laptop on a desk?',
        options: [
          'It cools down hot drinks quickly.',
          'It grips the table firmly if the cup is bumped from the side.',
          'It absorbs spilled tea like a towel.',
          'It rings an alarm when bumped.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שבסיס היניקה אוחז בשולחן בחוזקה אם פוגעים בכוס מהצד.'
      }
    ]
  },
  {
    id: 'story_146',
    titleHe: 'מדוע תמנון מחליף מרקם ולא רק צבע?',
    instructionHe: 'קרא על אמן ההסוואה של הים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'ADVANCED',
    sentences: [
      'Even among ocean animals famous for hiding, the common octopus is an unmatched master of camouflage.',
      'Not only can an octopus shift its skin color from sandy beige to deep coral red in less than one second, it can also reshape its skin texture.',
      'Tiny muscles beneath its skin called papillae tighten on command, raising spiky bumps that look exactly like rough seaweed or rocky coral.',
      'Even stranger, octopuses seem to be colorblind—meaning their eyes mostly see shades of light and shadow rather than bright colors.',
      'Scientists recently found light-sensing proteins right inside the octopus\'s own skin, helping its body match the seabed automatically.'
    ],
    wordBank: [
      { en: 'camouflage', he: 'הסוואה' },
      { en: 'texture', he: 'מרקם' },
      { en: 'spiky', he: 'קוצני / מחוספס' },
      { en: 'colorblind', he: 'עיוור צבעים' },
      { en: 'seabed', he: 'קרקעית הים' }
    ],
    questions: [
      {
        id: 'q_146_1',
        promptEn: 'Besides color, what else can an octopus change in less than a second?',
        options: [
          'The number of arms it has.',
          'Its skin texture, raising spiky bumps.',
          'The warmth of the water around it.',
          'Its swimming speed to match sharks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שהתמנון משנה גם את מרקם עורו ומעלה בליטות קוצניות הדומות לאצות או סלעים.'
      },
      {
        id: 'q_146_2',
        promptEn: 'What surprising fact did scientists note about octopus eyes?',
        options: [
          'They have eight tiny eyes.',
          'Octopuses appear to be colorblind.',
          'Their eyes glow bright red in caves.',
          'They cannot open their eyes underwater.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שתמנונים נראים עיוורי צבעים ורואים בעיקר גוונים של אור וצל.'
      },
      {
        id: 'q_146_3',
        promptEn: 'What helps an octopus match seabed colors if its eyes are colorblind?',
        options: [
          'Other fish guide it toward matching rocks.',
          'Light-sensing proteins inside the octopus\'s own skin.',
          'Its arms taste the color of coral.',
          'Sunlight paints its skin automatically.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שמדענים מצאו חלבונים חושי-אור ממש בתוך עור התמנון.'
      }
    ]
  },
  {
    id: 'story_147',
    titleHe: 'פינת ההקראה של סבא שלמה בגן הילדים',
    instructionHe: 'קרא על המתנדב האהוב בגן וענה על השאלות.',
    categoryHe: 'קהילה וחינוך',
    level: 'BASIC',
    sentences: [
      'Every Tuesday morning at nine o\'clock, seventy-two-year-old Shlomo walks into the Sunflower Kindergarten wearing a silly felt hat.',
      'As soon as the twenty-five preschoolers spot him at the door, they cheer and gather on the soft blue reading rug.',
      'Shlomo used to be a radio announcer, so he reads picture books using exciting voices for bears, trains, and tiny mice.',
      'After the story, he helps the children water their mint pots and tells a quick riddle before heading home.',
      'The kindergarten teacher says Tuesday mornings have become the calmest, happiest hour of the entire week.'
    ],
    wordBank: [
      { en: 'felt hat', he: 'כובע לבד' },
      { en: 'preschoolers', he: 'ילדי גן' },
      { en: 'announcer', he: 'שדרן' },
      { en: 'riddle', he: 'חידה' }
    ],
    questions: [
      {
        id: 'q_147_1',
        promptEn: 'What was Shlomo\'s job before he retired?',
        options: [
          'A school bus driver.',
          'A radio announcer.',
          'A kindergarten teacher.',
          'A bookstore owner.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב ששלמה היה בעבר שדרן רדיו, ולכן הוא עושה קולות מרתקים בקריאת סיפורים.'
      },
      {
        id: 'q_147_2',
        promptEn: 'Where do the children sit when Shlomo arrives?',
        options: [
          'At small wooden desks.',
          'On the soft blue reading rug.',
          'On the outdoor grass.',
          'Around the kitchen table.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שברגע שהילדים רואים אותו, הם מתאספים על שטיח הקריאה הכחול והרך.'
      },
      {
        id: 'q_147_3',
        promptEn: 'What does Shlomo do with the children after finishing the story?',
        options: [
          'He teaches them to paint hats.',
          'He helps water the mint pots and tells a quick riddle.',
          'He plays guitar until lunch.',
          'He walks them to the park.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שאחרי הסיפור הוא עוזר להשקות את עציצי הנענע ומספר חידה קצרה.'
      }
    ]
  },
  {
    id: 'story_148',
    titleHe: 'למה אסטרונאוטים גדלים בחלל בכמה סנטימטרים?',
    instructionHe: 'קרא על ההשפעה המפתיעה של חוסר הכבידה וענה.',
    categoryHe: 'חלל וגוף האדם',
    level: 'INTERMEDIATE',
    sentences: [
      'When astronauts spend several months aboard the International Space Station, their clothes sometimes feel slightly shorter when they return to Earth.',
      'Amazingly, astronauts actually grow up to five centimeters taller while floating in space.',
      'Here on Earth, strong gravity pulls downward on our spine all day long, gently pressing the soft cushions between our back bones closer together.',
      'In zero gravity, there is no downward weight squeezing the spine, so those cushions relax and spread slightly apart.',
      'Within a few days back on Earth, normal gravity gently compresses the spine again, returning the astronaut to their original height.'
    ],
    wordBank: [
      { en: 'gravity', he: 'כוח כבידה' },
      { en: 'spine', he: 'עמוד שדרה' },
      { en: 'cushions', he: 'כריות (סחוס)' },
      { en: 'squeezing', he: 'לוחץ / מכווץ' },
      { en: 'original', he: 'מקורי' }
    ],
    questions: [
      {
        id: 'q_148_1',
        promptEn: 'How much taller can astronauts grow while living in space?',
        options: [
          'Up to one millimeter.',
          'Up to five centimeters.',
          'Up to twenty centimeters.',
          'They actually shrink in space.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאסטרונאוטים יכולים לגבוה עד חמישה סנטימטרים בזמן השהייה בחלל.'
      },
      {
        id: 'q_148_2',
        promptEn: 'Why does the spine stretch out in zero gravity?',
        options: [
          'Astronauts exercise twice as much.',
          'There is no downward weight pressing the cushions between back bones together.',
          'Space suits pull their shoulders upward.',
          'Sleeping in standing bags stretches their legs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שבאפס כבידה אין משקל שלוחץ כלפי מטה על עמוד השדרה, ולכן הכריות מתרפות ומתרווחות.'
      },
      {
        id: 'q_148_3',
        promptEn: 'What happens a few days after the astronaut returns to Earth?',
        options: [
          'They stay taller forever.',
          'Normal gravity compresses the spine back to original height.',
          'Their shoes become two sizes larger.',
          'They cannot walk straight for a month.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שתוך כמה ימים על כדור הארץ הכבידה מחזירה את האסטרונאוט לגובהו המקורי.'
      }
    ]
  },
  {
    id: 'story_149',
    titleHe: 'ארגז כלי העבודה של שרון',
    instructionHe: 'קרא על התיקון שביצעה שרון בעצמה וענה.',
    categoryHe: 'מלאכה ולמידה',
    level: 'BASIC',
    sentences: [
      'When Sharon\'s bicycle chain slipped off halfway up the street, she used to push the bike all the way home feeling frustrated.',
      'Last month, she joined an after-school bike workshop at the youth center in Nes Ziona.',
      'Using a small wrench, tire levers, and a hand pump, Sharon practiced fixing a flat tire and adjusting brake cables.',
      'Yesterday afternoon, her friend Ori\'s chain popped off near the park, and Sharon calmly fixed it in less than two minutes.',
      'Ori was so impressed that he immediately signed up for next month\'s workshop too.'
    ],
    wordBank: [
      { en: 'chain', he: 'שרשרת' },
      { en: 'frustrated', he: 'מתוסכל' },
      { en: 'wrench', he: 'מפתח ברגים' },
      { en: 'adjusting', he: 'לכוון / להתאים' },
      { en: 'impressed', he: 'התרשם' }
    ],
    questions: [
      {
        id: 'q_149_1',
        promptEn: 'Where did Sharon learn how to repair bicycles?',
        options: [
          'From her older brother at home.',
          'At an after-school bike workshop at the youth center.',
          'From watching repair videos online.',
          'At a bike store in Tel Aviv.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששרון הצטרפה לסדנת אופניים אחר הצהריים במרכז הנוער בנס ציונה.'
      },
      {
        id: 'q_149_2',
        promptEn: 'How long did it take Sharon to fix Ori\'s bike chain?',
        options: [
          'About twenty minutes.',
          'Less than two minutes.',
          'Ten minutes.',
          'Half an hour.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין ששרון תיקנה את השרשרת של אורי בפחות משתי דקות.'
      },
      {
        id: 'q_149_3',
        promptEn: 'What did Ori decide to do after watching Sharon fix his bike?',
        options: [
          'Buy a brand-new bicycle.',
          'Sign up for next month\'s workshop.',
          'Always carry spare chains in his bag.',
          'Walk to the park instead of riding.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שאורי התרשם ונרשם מיד לסדנה של החודש הבא.'
      }
    ]
  },
  {
    id: 'story_150',
    titleHe: 'מדוע לעטלפי מדבר אוזניים ענקיות?',
    instructionHe: 'קרא על חיות המדבר בנגב וענה על השאלות.',
    categoryHe: 'טבע ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Across the hot sandy dunes of the Sahara and the Negev live small desert creatures with surprisingly oversized ears.',
      'The tiny fennec fox, for example, weighs no more than a house cat, yet its pointed ears stretch fifteen centimeters tall.',
      'Those giant ears give the fox two powerful advantages in the harsh desert climate.',
      'First, thin blood vessels close to the skin inside the large ears release extra body heat into the evening air, cooling the fox like a car radiator.',
      'Second, the wide dish-like ears catch even the faintest scratching sound of beetles moving underneath dry desert sand.'
    ],
    wordBank: [
      { en: 'dunes', he: 'דיונות חול' },
      { en: 'oversized', he: 'גדול במיוחד' },
      { en: 'harsh', he: 'קשה / קיצוני' },
      { en: 'radiator', he: 'מקרן חום (רדיאטור)' },
      { en: 'faintest', he: 'החלש ביותר' }
    ],
    questions: [
      {
        id: 'q_150_1',
        promptEn: 'How tall are the ears of a small fennec fox?',
        options: [
          'Five centimeters tall.',
          'Fifteen centimeters tall.',
          'Thirty centimeters tall.',
          'Two centimeters tall.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאוזניו המחודדות של הפנק מגיעות לגובה של חמישה-עשר סנטימטרים.'
      },
      {
        id: 'q_150_2',
        promptEn: 'How do large ears help keep the desert fox cool?',
        options: [
          'They fan cool sand onto its back.',
          'Thin blood vessels inside the ears release extra body heat into the air.',
          'They block sunlight from its eyes.',
          'They trap morning dew for drinking.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שכלי הדם הדקים באוזניים משחררים חום גוף מיותר לאוויר הערב, כמו רדיאטור.'
      },
      {
        id: 'q_150_3',
        promptEn: 'What does the fox hear using its wide dish-like ears?',
        options: [
          'Rain clouds miles away.',
          'Tiny beetles scratching underneath dry desert sand.',
          'Wind blowing across ocean beaches.',
          'Campers talking in tents.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהאוזניים הרחבות קולטות אפילו את הרחש החלש ביותר של חיפושיות מתחת לחול.'
      }
    ]
  }
];
