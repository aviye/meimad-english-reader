import { Story } from '../../types/story';

export const STORIES_PART_1: Story[] = [
  {
    id: 'story_001',
    titleHe: 'הספרייה השקטה על גלגלים',
    instructionHe: 'קרא את הקטע בעיון וענה על השאלות שמתחתיו.',
    categoryHe: 'קהילה וחינוך',
    level: 'BASIC',
    sentences: [
      'Every Tuesday afternoon, a bright blue van parks near the central playground in Haifa.',
      'Inside the van, there are more than four hundred books in English, Hebrew, and Arabic.',
      'Children do not need a library card to borrow a book from the van.',
      'Instead, they simply write their first name and phone number in a green notebook.',
      'Last month, over ninety students returned their books on time and chose new stories for the weekend.'
    ],
    wordBank: [
      { en: 'playground', he: 'מגרש משחקים' },
      { en: 'borrow', he: 'לשאול (ספר)' },
      { en: 'instead', he: 'במקום זאת' },
      { en: 'notebook', he: 'מחברת' },
      { en: 'on time', he: 'בזמן' }
    ],
    questions: [
      {
        id: 'q_001_1',
        promptEn: 'What do children need to do in order to borrow a book from the van?',
        options: [
          'Show a school library card.',
          'Write their first name and phone number in a green notebook.',
          'Pay five shekels every Tuesday.',
          'Bring an old book from home.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שהילדים אינם צריכים כרטיס ספרייה, ובמקום זאת הם כותבים את שמם הפרטי ומספר הטלפון במחברת ירוקה.'
      },
      {
        id: 'q_001_2',
        promptEn: 'When does the blue van visit the playground?',
        options: [
          'Every Tuesday afternoon.',
          'Every Sunday morning.',
          'Only on rainy weekends.',
          'Once a month on Friday.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: 'המשפט הראשון מציין שהרכב הכחול חונה ליד מגרש המשחקים בכל יום שלישי אחר הצהריים.'
      },
      {
        id: 'q_001_3',
        promptEn: 'How many languages are represented in the books inside the van?',
        options: [
          'Two languages.',
          'Three languages.',
          'Four languages.',
          'Only English.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שיש ספרים באנגלית, עברית וערבית — כלומר שלוש שפות.'
      }
    ]
  },
  {
    id: 'story_002',
    titleHe: 'רובוט קטן בגינה הביתית',
    instructionHe: 'קרא על הפרויקט של מאיה וענה על השאלות.',
    categoryHe: 'מדע וטכנולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Maya wanted to help her grandfather take care of his tomato plants during the hot summer.',
      'Because her grandfather sometimes forgot to water the garden, Maya built a simple sensor using a small computer board.',
      'When the soil becomes too dry, the sensor sends a short message to her grandfather\'s phone.',
      'It also turns on a tiny green light near the kitchen window.',
      'Thanks to Maya\'s invention, the garden stayed healthy all August without wasting extra water.'
    ],
    wordBank: [
      { en: 'take care of', he: 'לטפל ב-' },
      { en: 'sensor', he: 'חיישן' },
      { en: 'soil', he: 'אדמה' },
      { en: 'invention', he: 'המצאה' },
      { en: 'wasting', he: 'לבזבז' }
    ],
    questions: [
      {
        id: 'q_002_1',
        promptEn: 'Why did Maya build the garden sensor?',
        options: [
          'Her grandfather sometimes forgot to water the tomato plants.',
          'She wanted to win a school art prize.',
          'The tomatoes were growing too slowly in winter.',
          'Her grandfather asked for a new phone.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 מוסבר שסבא של מאיה שכח לפעמים להשקות את הגינה, ולכן היא בנתה חיישן שיזכיר לו.'
      },
      {
        id: 'q_002_2',
        promptEn: 'What does the sensor do when the soil becomes dry?',
        options: [
          'It rings a loud siren outside.',
          'It sends a phone message and turns on a green light.',
          'It opens the garden hose automatically.',
          'It turns off the kitchen electricity.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שהחיישן שולח הודעה קצרה לטלפון ומדליק נורה ירוקה ליד חלון המטבח.'
      },
      {
        id: 'q_002_3',
        promptEn: 'What was the result of Maya\'s invention during August?',
        options: [
          'The family bought vegetables at the market.',
          'The garden stayed healthy without wasting water.',
          'The sensor broke after two days.',
          'Her grandfather planted apple trees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שבאוגוסט הגינה נשארה בריאה בלי לבזבז מים מיותרים.'
      }
    ]
  },
  {
    id: 'story_003',
    titleHe: 'מעיל שלג באמצע הקיץ',
    instructionHe: 'שים לב לפרטים הקטנים בסיפור וענה נכון.',
    categoryHe: 'חיי היומיום',
    level: 'BASIC',
    sentences: [
      'Omer was packing his backpack for a three-day school trip to the Golan Heights in July.',
      'His older sister laughed when she saw him putting a thick wool sweater inside his bag.',
      'Omer explained that his guide had told the class to prepare for cool evening winds near the mountains.',
      'During the day, the hikers wore hats and drank plenty of water under the bright sun.',
      'At nine o\'clock at night, everyone was shivering around the campfire except Omer, who felt warm and comfortable.'
    ],
    wordBank: [
      { en: 'backpack', he: 'תרמיל גב' },
      { en: 'wool sweater', he: 'סוודר צמר' },
      { en: 'guide', he: 'מדריך' },
      { en: 'shivering', he: 'רועד מקור' },
      { en: 'comfortable', he: 'נוח' }
    ],
    questions: [
      {
        id: 'q_003_1',
        promptEn: 'How long was the school trip to the Golan Heights?',
        options: [
          'One afternoon.',
          'Three days.',
          'One full week.',
          'Ten days.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעומר ארז תרמיל לטיול בית ספר בן שלושה ימים ברמת הגולן.'
      },
      {
        id: 'q_003_2',
        promptEn: 'Why did Omer pack a thick wool sweater in July?',
        options: [
          'His sister forced him to take it.',
          'The guide warned the class about cool evening winds.',
          'He wanted to use it as a pillow.',
          'It was snowing in July.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 עומר הסביר שהמדריך הנחה את הכיתה להתכונן לרוחות קרירות בערב.'
      },
      {
        id: 'q_003_3',
        promptEn: 'How did Omer feel around the campfire at nine o\'clock at night?',
        options: [
          'He was shivering more than anyone.',
          'He felt warm and comfortable.',
          'He was too hot and took off his coat.',
          'He went back to the bus immediately.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שכולם רעדו מקור מלבד עומר, שהרגיש חם ונעים.'
      }
    ]
  },
  {
    id: 'story_004',
    titleHe: 'דבורים על גג בניין המשרדים',
    instructionHe: 'קרא את הטקסט המדעי הקצר ובחר את התשובה המתאימה.',
    categoryHe: 'טבע וסביבה',
    level: 'INTERMEDIATE',
    sentences: [
      'In the center of Tel Aviv, visitors are often surprised to hear gentle buzzing high above a busy street.',
      'A local beekeeper placed four wooden beehives on the flat roof of an office building five years ago.',
      'City bees actually stay very healthy because neighborhood balconies and parks offer flowers all year round.',
      'Unlike countryside farms, city gardens rarely use strong chemical sprays on their plants.',
      'Every autumn, the building workers receive small jars of sweet rooftop honey as a holiday gift.'
    ],
    wordBank: [
      { en: 'buzzing', he: 'זמזום' },
      { en: 'beehives', he: 'כוורות' },
      { en: 'flat roof', he: 'גג שטוח' },
      { en: 'rarely', he: 'לעתים רחוקות' },
      { en: 'chemical sprays', he: 'ריסוסים כימיים' }
    ],
    questions: [
      {
        id: 'q_004_1',
        promptEn: 'How long have the beehives been on the office roof?',
        options: [
          'For two months.',
          'For five years.',
          'Since last autumn.',
          'For twenty years.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שדבוראי מקומי הציב ארבע כוורות על הגג לפני חמש שנים.'
      },
      {
        id: 'q_004_2',
        promptEn: 'Why do the city bees stay so healthy?',
        options: [
          'Office workers leave sugar water on every desk.',
          'Flowers grow all year and fewer chemical sprays are used.',
          'There is no wind on top of office buildings.',
          'A veterinarian checks the hives every morning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שבעיר יש פרחים כל השנה ובגינות עירוניות כמעט לא מרססים בחומרים כימיים חזקים.'
      },
      {
        id: 'q_004_3',
        promptEn: 'What do the building workers get every autumn?',
        options: [
          'Free flower pots for their homes.',
          'Small jars of rooftop honey.',
          'A tour of a countryside farm.',
          'Tickets to a nature museum.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שבכל סתיו העובדים מקבלים צנצנות קטנות של דבש מתוק מהגג.'
      }
    ]
  },
  {
    id: 'story_005',
    titleHe: 'המפתח האבוד של מועדון השחמט',
    instructionHe: 'קרא את הסיפור ואתר את הפתרון שמצא המאמן.',
    categoryHe: 'בית ספר',
    level: 'BASIC',
    sentences: [
      'Every Wednesday, twelve students meet in Room 8 after school to practice chess.',
      'Last Wednesday, the students arrived early, but the classroom door was locked.',
      'Mr. Levi, the coach, searched his pockets and his brown leather bag, yet the silver key was nowhere to be found.',
      'Before canceling the practice, Mr. Levi asked the school secretary for a spare key.',
      'She smiled and pointed to the chess table in the hallway, where Mr. Levi had left the key next to a wooden knight.'
    ],
    wordBank: [
      { en: 'locked', he: 'נעול' },
      { en: 'searched', he: 'חיפש' },
      { en: 'spare key', he: 'מפתח רזרבי' },
      { en: 'hallway', he: 'מסדרון' },
      { en: 'knight', he: 'פרש (בשחמט)' }
    ],
    questions: [
      {
        id: 'q_005_1',
        promptEn: 'How often does the chess club meet in Room 8?',
        options: [
          'Every Sunday morning.',
          'Every Wednesday after school.',
          'Twice a month on Friday.',
          'Every day during lunch break.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששנים-עשר תלמידים נפגשים בחדר 8 בכל יום רביעי אחרי הלימודים.'
      },
      {
        id: 'q_005_2',
        promptEn: 'Who did Mr. Levi ask for help before canceling the practice?',
        options: [
          'The school principal.',
          'The school secretary.',
          'The oldest student.',
          'The building guard.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שמר לוי ביקש ממזכירת בית הספר מפתח רזרבי.'
      },
      {
        id: 'q_005_3',
        promptEn: 'Where was the missing silver key actually located?',
        options: [
          'Inside Mr. Levi\'s brown leather bag.',
          'On the chess table in the hallway.',
          'Under the classroom carpet.',
          'Inside the secretary\'s desk drawer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 המזכירה הצביעה על שולחן השחמט במסדרון, שם הושאר המפתח ליד הפרש מעץ.'
      }
    ]
  },
  {
    id: 'story_006',
    titleHe: 'למה ינשופים מסובבים את הראש?',
    instructionHe: 'קרא את הקטע וענה על שאלות ההבנה.',
    categoryHe: 'בעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Most birds have eyes on the sides of their heads, which helps them watch for danger in two directions at once.',
      'Owls are different because their large eyes face straight forward, just like human eyes.',
      'However, an owl\'s eyeballs cannot move from left to right inside their sockets.',
      'To look around without moving their whole body, owls have flexible necks with fourteen neck bones.',
      'This special structure lets an owl turn its head almost three-quarters of a circle to spot quiet mice in the grass.'
    ],
    wordBank: [
      { en: 'straight forward', he: 'ישר קדימה' },
      { en: 'flexible', he: 'גמיש' },
      { en: 'structure', he: 'מבנה' },
      { en: 'spot', he: 'להבחין ב-' }
    ],
    questions: [
      {
        id: 'q_006_1',
        promptEn: 'How are owl eyes similar to human eyes?',
        options: [
          'They are placed on the sides of the head.',
          'They face straight forward.',
          'They change color in the dark.',
          'They blink once every hour.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שעיני הינשוף פונות ישר קדימה, ממש כמו עיני אדם.'
      },
      {
        id: 'q_006_2',
        promptEn: 'Why must an owl turn its head to look sideways?',
        options: [
          'Its eyeballs cannot move left and right inside their sockets.',
          'Its wings block its side vision.',
          'It only opens one eye at a time.',
          'Its feathers cover its ears.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפט 3 מוסבר שגלגלי העין של הינשוף אינם יכולים לנוע ימינה ושמאלה, ולכן הוא מסובב את ראשו.'
      },
      {
        id: 'q_006_3',
        promptEn: 'How many neck bones help an owl turn its head?',
        options: [
          'Seven neck bones.',
          'Ten neck bones.',
          'Fourteen neck bones.',
          'Twenty-four neck bones.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שלעורף הגמיש של הינשוף יש ארבע-עשרה עצמות צוואר.'
      }
    ]
  },
  {
    id: 'story_007',
    titleHe: 'שוק ההחלפות השכונתי',
    instructionHe: 'קרא על היוזמה של תלמידי כיתה ו׳ וענה על השאלות.',
    categoryHe: 'קהילה וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'Instead of buying brand-new costumes for Purim, sixth-grade students in Modi\'in organized a neighborhood swap market.',
      'Each family brought clean costumes, hats, and games that they no longer needed.',
      'At the entrance of the community center, volunteers gave each visitor one paper ticket for every item they donated.',
      'Visitors could then use their tickets to pick out different items from the long tables inside.',
      'By five o\'clock, almost every costume had found a new home, and the leftover items were sent to a local shelter.'
    ],
    wordBank: [
      { en: 'swap market', he: 'שוק החלפות' },
      { en: 'community center', he: 'מתנ״ס' },
      { en: 'donated', he: 'תרמו' },
      { en: 'leftover', he: 'שנותרו' },
      { en: 'shelter', he: 'מעון / מקלט' }
    ],
    questions: [
      {
        id: 'q_007_1',
        promptEn: 'Who organized the neighborhood swap market in Modi\'in?',
        options: [
          'Local shop owners.',
          'Sixth-grade students.',
          'City bus drivers.',
          'High school teachers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון נכתב שתלמידי כיתה ו׳ במודיעין ארגנו את שוק ההחלפות השכונתי.'
      },
      {
        id: 'q_007_2',
        promptEn: 'How did visitors choose different costumes inside the community center?',
        options: [
          'They used paper tickets earned by donating items.',
          'They paid a small amount of money at the door.',
          'They wrote their names on a waiting list.',
          'They won prizes in a costume contest.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שמתנדבים נתנו כרטיס נייר על כל פריט שנתרם, ובעזרת הכרטיסים בחרו המבקרים פריטים אחרים.'
      },
      {
        id: 'q_007_3',
        promptEn: 'What happened to the items that were left at the end of the day?',
        options: [
          'They were thrown into the trash.',
          'They were sent to a local shelter.',
          'They were kept until next summer.',
          'They were sold online.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהפריטים שנותרו נשלחו למעון מקומי.'
      }
    ]
  },
  {
    id: 'story_008',
    titleHe: 'שחייה נגד השעון',
    instructionHe: 'קרא בעיון וגלה מה שינה את התוצאה של ליאם.',
    categoryHe: 'ספורט',
    level: 'ADVANCED',
    sentences: [
      'For three months, Liam trained hard at the swimming pool, hoping to break his personal record in the fifty-meter race.',
      'Although his arms grew stronger, his race times stayed exactly the same week after week.',
      'One morning, his coach filmed Liam underwater and showed him the video on a tablet.',
      'Liam immediately noticed that he lifted his head too high every time he took a breath, which slowed him down.',
      'After practicing smoother breathing for just two weeks, Liam shaved two full seconds off his best time.'
    ],
    wordBank: [
      { en: 'personal record', he: 'שיא אישי' },
      { en: 'filmed', he: 'צילם' },
      { en: 'noticed', he: 'הבחין' },
      { en: 'shaved off', he: 'קיצץ / הוריד (זמן)' }
    ],
    questions: [
      {
        id: 'q_008_1',
        promptEn: 'What problem did Liam face during his three months of training?',
        options: [
          'The swimming pool was closed for repairs.',
          'His race times did not improve even though he trained hard.',
          'He forgot how to swim fifty meters.',
          'His coach moved to another city.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שלמרות האימונים והתחזקות הידיים, זמני השחייה של ליאם נשארו זהים.'
      },
      {
        id: 'q_008_2',
        promptEn: 'What mistake did Liam see on the underwater video?',
        options: [
          'He kicked his feet too slowly.',
          'He lifted his head too high when taking a breath.',
          'He closed his eyes during turns.',
          'He started the race half a second late.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 ליאם הבחין שהוא מרים את הראש גבוה מדי בכל נשימה, מה שהאט אותו.'
      },
      {
        id: 'q_008_3',
        promptEn: 'How much faster did Liam become after two weeks of practicing smoother breathing?',
        options: [
          'Two full seconds faster.',
          'Ten seconds faster.',
          'Half a second faster.',
          'His time stayed the same.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שהוא הוריד שתי שניות שלמות מהזמן הטוב ביותר שלו.'
      }
    ]
  },
  {
    id: 'story_009',
    titleHe: 'המגדלור העתיק של עכו',
    instructionHe: 'קרא על מבנה היסטורי חשוב וענה על השאלות.',
    categoryHe: 'היסטוריה ומקומות',
    level: 'INTERMEDIATE',
    sentences: [
      'Standing near the southern wall of Old Akko, the white stone lighthouse has guided fishing boats for over a century.',
      'Long before GPS maps existed, sailors relied on its steady light to avoid dangerous rocks near the shore.',
      'Inside the tower, a narrow spiral staircase leads up to a small glass room facing the Mediterranean Sea.',
      'Today, modern ships use digital navigation systems, yet the lighthouse still flashes brightly every evening.',
      'Tourists often climb to the nearby wall at sunset to watch the orange sky reflect on the water beside the tower.'
    ],
    wordBank: [
      { en: 'lighthouse', he: 'מגדלור' },
      { en: 'century', he: 'מאה שנה' },
      { en: 'relied on', he: 'הסתמכו על' },
      { en: 'spiral staircase', he: 'מדרגות לולייניות' },
      { en: 'reflect', he: 'להשתקף' }
    ],
    questions: [
      {
        id: 'q_009_1',
        promptEn: 'Where is the white stone lighthouse located?',
        options: [
          'On an island far from the coast.',
          'Near the southern wall of Old Akko.',
          'Inside a modern shopping port.',
          'Next to a train station.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון נכתב שהמגדלור עומד ליד החומה הדרומית של עכו העתיקה.'
      },
      {
        id: 'q_009_2',
        promptEn: 'How did the lighthouse help sailors before GPS existed?',
        options: [
          'Its steady light helped them avoid dangerous rocks near the shore.',
          'Workers shouted weather reports from the window.',
          'It measured how deep the sea was.',
          'It provided free fuel for fishing boats.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מוסבר שלפני ה-GPS, המלחים הסתמכו על האור היציב כדי להימנע מסלעים מסוכנים ליד החוף.'
      },
      {
        id: 'q_009_3',
        promptEn: 'What is true about the lighthouse today?',
        options: [
          'It was completely closed and turned off.',
          'It still flashes brightly every evening.',
          'Its stone tower was moved to a museum.',
          'Only modern ships are allowed to photograph it.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שגם היום המגדלור עדיין מהבהב בבהירות בכל ערב.'
      }
    ]
  },
  {
    id: 'story_010',
    titleHe: 'ארוחת הבוקר של האסטרונאוטים',
    instructionHe: 'קרא את הקטע על החיים בתחנת החלל וענה.',
    categoryHe: 'חלל ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Eating breakfast on the International Space Station requires clever planning because nothing stays on a plate by itself.',
      'Astronauts avoid regular bread since tiny crumbs can float into sensitive air filters and computers.',
      'Instead, they wrap eggs or peanut butter inside soft tortillas that do not crumble easily.',
      'Drinks such as orange juice come in sealed foil pouches with built-in straws that close with a clip.',
      'Before taking a bite, astronauts stick their food packets to the dining table using small strips of Velcro.'
    ],
    wordBank: [
      { en: 'crumbs', he: 'פירורים' },
      { en: 'sensitive', he: 'רגיש' },
      { en: 'crumble', he: 'להתפורר' },
      { en: 'sealed pouches', he: 'שקיות אטומות' }
    ],
    questions: [
      {
        id: 'q_010_1',
        promptEn: 'Why do astronauts avoid eating regular bread in space?',
        options: [
          'It tastes bitter without gravity.',
          'Tiny crumbs can float into air filters and computers.',
          'Bread takes up too much room in the fridge.',
          'Astronauts are allergic to flour in space.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מוסבר שפירורים זעירים מלחם רגיל עלולים לרחף לתוך מסנני האוויר והמחשבים הרגישים.'
      },
      {
        id: 'q_010_2',
        promptEn: 'How are drinks like orange juice packaged on the space station?',
        options: [
          'In heavy glass bottles.',
          'In open plastic cups.',
          'In sealed foil pouches with clip-closing straws.',
          'In frozen metal cans.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שמשקאות מגיעים בשקיות אלומיניום אטומות עם קשית מובנית הנסגרת בקליפס.'
      },
      {
        id: 'q_010_3',
        promptEn: 'How do astronauts keep their food packets from floating off the table?',
        options: [
          'They hold them with heavy magnets.',
          'They attach them using small strips of Velcro.',
          'They tie them to their chairs with string.',
          'They eat everything inside a sleeping bag.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שהם מצמידים את חבילות המזון לשולחן בעזרת רצועות סקוץ׳ (Velcro).'
      }
    ]
  },
  {
    id: 'story_011',
    titleHe: 'קונצרט מפתיע בתחנת הרכבת',
    instructionHe: 'קרא על האירוע המוזיקלי ובחר את התשובות הנכונות.',
    categoryHe: 'תרבות ומוזיקה',
    level: 'BASIC',
    sentences: [
      'On rainy Thursday mornings, the main train station in Jerusalem is usually crowded and noisy.',
      'Last week, commuters heard the soft sound of a violin echoing near the ticket machines.',
      'Three music high-school students had received permission to play classical songs for travelers waiting for their trains.',
      'Many tired passengers stopped checking their phones and smiled as they listened to the melody.',
      'When the train finally arrived, the crowd clapped warmly, and the students promised to return next month.'
    ],
    wordBank: [
      { en: 'commuters', he: 'נוסעים קבועים' },
      { en: 'echoing', he: 'מהדהד' },
      { en: 'permission', he: 'אישור' },
      { en: 'melody', he: 'מנגינה' },
      { en: 'clapped', he: 'מחאו כפיים' }
    ],
    questions: [
      {
        id: 'q_011_1',
        promptEn: 'Who was playing classical music near the ticket machines?',
        options: [
          'Three station workers.',
          'Three music high-school students.',
          'A famous orchestra from Haifa.',
          'Two passengers waiting for a bus.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין ששלושה תלמידי תיכון למוזיקה קיבלו אישור לנגן שירים קלאסיים.'
      },
      {
        id: 'q_011_2',
        promptEn: 'What did tired passengers do when they heard the melody?',
        options: [
          'They asked the police to stop the music.',
          'They stopped checking their phones and smiled.',
          'They walked out into the rain.',
          'They bought extra train tickets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שנוסעים עייפים הפסיקו לבדוק את הטלפונים וחייכו כשהקשיבו למנגינה.'
      },
      {
        id: 'q_011_3',
        promptEn: 'What did the students promise before leaving?',
        options: [
          'To give free violin lessons.',
          'To return next month.',
          'To record a video inside the train.',
          'To play louder pop songs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון התלמידים הבטיחו לחזור בחודש הבא.'
      }
    ]
  },
  {
    id: 'story_012',
    titleHe: 'הסוד של העץ המדברי',
    instructionHe: 'קרא את קטע המדע על עצי השיטה בנגב.',
    categoryHe: 'טבע ומדע',
    level: 'ADVANCED',
    sentences: [
      'In the dry valleys of the Negev Desert, acacia trees survive months without a single drop of rain.',
      'Unlike backyard fruit trees, an acacia sends its main root more than twenty meters straight down into the ground.',
      'Deep beneath the hot sand, these roots reach hidden underground water left behind by winter floods.',
      'The tree also grows tiny leaves that fold slightly at noon to reduce water loss in the harsh sunlight.',
      'Because of these adaptations, desert gazelles and birds depend on acacia trees for both shade and food.'
    ],
    wordBank: [
      { en: 'survive', he: 'לשרוד' },
      { en: 'underground', he: 'תת-קרקעי' },
      { en: 'reduce', he: 'להפחית' },
      { en: 'adaptations', he: 'התאמות לסביבה' },
      { en: 'shade', he: 'צל' }
    ],
    questions: [
      {
        id: 'q_012_1',
        promptEn: 'How deep can an acacia tree\'s main root grow?',
        options: [
          'About two meters deep.',
          'More than twenty meters straight down.',
          'Just under the surface sand.',
          'Exactly five meters sideways.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעץ השיטה שולח את השורש המרכזי שלו לעומק של יותר מעשרים מטרים.'
      },
      {
        id: 'q_012_2',
        promptEn: 'Why do the acacia\'s tiny leaves fold slightly at noon?',
        options: [
          'To catch falling rain.',
          'To reduce water loss in the harsh sunlight.',
          'To hide from hungry insects.',
          'To help the branches grow faster.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהעלים הקטנים מתקפלים מעט בצהריים כדי לצמצם איבוד מים בשמש הקשה.'
      },
      {
        id: 'q_012_3',
        promptEn: 'Which animals depend on the acacia tree for shade and food?',
        options: [
          'Desert gazelles and birds.',
          'Camels and sea turtles.',
          'Mountain goats and owls.',
          'Foxes and frogs.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שצבאי מדבר וציפורים תלויים בעצי השיטה לצל ולמזון.'
      }
    ]
  },
  {
    id: 'story_013',
    titleHe: 'מכתב בבקבוק מחוף נהריה',
    instructionHe: 'קרא את הסיפור וענה על השאלות.',
    categoryHe: 'סיפורים מהחיים',
    level: 'BASIC',
    sentences: [
      'While walking along the beach in Nahariya with his dog, Nadav spotted a shiny glass bottle half buried in the wet sand.',
      'Inside the tightly closed bottle was a rolled sheet of yellow paper tied with blue string.',
      'Nadav carefully opened the bottle and read a short note written by a girl named Sofia from Cyprus.',
      'She had dropped the bottle from her father\'s sailboat two weeks earlier as part of a geography project.',
      'That evening, Nadav sent an email to the address on the note, and the two students became regular pen pals.'
    ],
    wordBank: [
      { en: 'half buried', he: 'קבור למחצה' },
      { en: 'tightly', he: 'בחוזקה' },
      { en: 'sailboat', he: 'סירת מפרש' },
      { en: 'pen pals', he: 'חברים לעט' }
    ],
    questions: [
      {
        id: 'q_013_1',
        promptEn: 'What was Nadav doing when he found the bottle?',
        options: [
          'Swimming with his friends.',
          'Walking along the beach with his dog.',
          'Building a sandcastle with his sister.',
          'Fishing from a wooden pier.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שנדב טייל לאורך החוף בנהריה עם הכלב שלו.'
      },
      {
        id: 'q_013_2',
        promptEn: 'Why had Sofia dropped the bottle into the sea?',
        options: [
          'She was lost on an island.',
          'It was part of a geography project.',
          'She wanted to clean her father\'s boat.',
          'She dropped it by accident.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שסופיה השליכה את הבקבוק כחלק מפרויקט בגאוגרפיה.'
      },
      {
        id: 'q_013_3',
        promptEn: 'How did Nadav contact Sofia that evening?',
        options: [
          'He sent a new bottle back into the sea.',
          'He sent an email to the address on the note.',
          'He called Cyprus on the telephone.',
          'He mailed a postcard at the post office.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שבאותו ערב נדב שלח דוא״ל לכתובת שהייתה רשומה בפתק.'
      }
    ]
  },
  {
    id: 'story_014',
    titleHe: 'למה שלטים בכביש מנצנצים בלילה?',
    instructionHe: 'קרא את ההסבר המדעי הקצר וענה.',
    categoryHe: 'מדע וטכנולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Have you ever wondered why road signs glow brightly at night even though they have no batteries or wires?',
      'Engineers cover street signs with millions of microscopic glass beads mixed into special paint.',
      'When a car\'s headlights shine on the sign, these tiny glass beads bounce the light straight back toward the driver\'s eyes.',
      'Because the light returns directly to its source, the sign looks almost as bright as an electric lamp.',
      'This simple optical trick helps drivers read speed limits and sharp turns safely in dark weather.'
    ],
    wordBank: [
      { en: 'glow', he: 'לזהור' },
      { en: 'microscopic', he: 'זעיר ביותר' },
      { en: 'headlights', he: 'פנסי רכב' },
      { en: 'bounce', he: 'להחזיר / להקפיץ' },
      { en: 'optical', he: 'אופטי' }
    ],
    questions: [
      {
        id: 'q_014_1',
        promptEn: 'What are street signs covered with to make them glow at night?',
        options: [
          'Tiny solar panels.',
          'Millions of microscopic glass beads in special paint.',
          'Small electric lightbulbs.',
          'Sheets of polished silver.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמהנדסים מצפים את השלטים במיליוני חרוזי זכוכית מיקרוסקופיים בתוך צבע מיוחד.'
      },
      {
        id: 'q_014_2',
        promptEn: 'Where does the light from a car\'s headlights go after hitting the beads?',
        options: [
          'It disappears into the metal sign.',
          'It bounces straight back toward the driver\'s eyes.',
          'It spreads upward into the sky.',
          'It heats up the road.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שחרוזי הזכוכית מחזירים את האור ישירות אל עיני הנהג.'
      },
      {
        id: 'q_014_3',
        promptEn: 'How does this optical trick help drivers?',
        options: [
          'It lets them drive without headlights.',
          'It helps them read speed limits and sharp turns safely in the dark.',
          'It warns them when traffic lights break.',
          'It saves car fuel during winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהתופעה הזו עוזרת לנהגים לקרוא הגבלות מהירות ופניות חדות בבטחה בחושך.'
      }
    ]
  },
  {
    id: 'story_015',
    titleHe: 'גינת הצמחים הרפואיים של סבתא',
    instructionHe: 'קרא וענה על השאלות לפי הטקסט.',
    categoryHe: 'משפחה ומסורת',
    level: 'BASIC',
    sentences: [
      'On Friday afternoons, Daniel loves sitting on his grandmother\'s porch while she prepares hot tea from fresh herbs.',
      'She grows mint, sage, and lemon verbena in recycled wooden boxes along the balcony rail.',
      'Whenever Daniel has a mild stomachache, his grandmother picks three sage leaves and boils them in water.',
      'She learned the names and uses of these plants from her mother in Morocco many years ago.',
      'Daniel is now writing all of her tea recipes in a digital folder so the family will never forget them.'
    ],
    wordBank: [
      { en: 'porch', he: 'מרפסת' },
      { en: 'herbs', he: 'עשבי תיבול' },
      { en: 'sage', he: 'מרווה' },
      { en: 'mild', he: 'קל / מתון' },
      { en: 'recipes', he: 'מתכונים' }
    ],
    questions: [
      {
        id: 'q_015_1',
        promptEn: 'Where does Daniel\'s grandmother grow her fresh herbs?',
        options: [
          'In a large field behind the house.',
          'In recycled wooden boxes along the balcony rail.',
          'Inside glass jars in the kitchen.',
          'On the roof of the supermarket.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהיא מגדלת נענע, מרווה ולואיזה בארגזי עץ ממוחזרים לאורך מעקה המרפסת.'
      },
      {
        id: 'q_015_2',
        promptEn: 'What does she use to help Daniel when he has a mild stomachache?',
        options: [
          'Three boiled sage leaves.',
          'Cold lemon juice with honey.',
          'Fresh mint ice cream.',
          'Medicine from the pharmacy.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכאשר כואבת לדניאל הבטן, סבתא קוטפת שלושה עלי מרווה ומרתיחה אותם במים.'
      },
      {
        id: 'q_015_3',
        promptEn: 'Why is Daniel writing all the tea recipes in a digital folder?',
        options: [
          'To open a restaurant in Morocco.',
          'So the family will never forget them.',
          'For a science homework grade.',
          'To sell the wooden boxes online.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שדניאל שומר את המתכונים בתיקייה דיגיטלית כדי שהמשפחה לעולם לא תשכח אותם.'
      }
    ]
  },
  {
    id: 'story_016',
    titleHe: 'אוטובוס החיות של כפר סבא',
    instructionHe: 'קרא על המתנדבים בעיר וענה על השאלות.',
    categoryHe: 'בעלי חיים וקהילה',
    level: 'BASIC',
    sentences: [
      'Every Sunday morning, a volunteer named Yael drives a yellow minibus across Kfar Saba to help rescue dogs.',
      'She picks up elderly citizens who cannot walk far and brings them to the local animal shelter for one hour.',
      'At the shelter, the visitors sit in a sunny yard and gently brush the dogs or throw soft tennis balls.',
      'Spending time together makes the dogs calmer and helps the seniors feel cheerful and active.',
      'Since the project began six months ago, twenty-four dogs have also been adopted by neighbors of the visitors.'
    ],
    wordBank: [
      { en: 'volunteer', he: 'מתנדב/ת' },
      { en: 'elderly citizens', he: 'אזרחים ותיקים' },
      { en: 'gently', he: 'בעדינות' },
      { en: 'cheerful', he: 'שמח / מעודד' },
      { en: 'adopted', he: 'אומצו' }
    ],
    questions: [
      {
        id: 'q_016_1',
        promptEn: 'Who does Yael bring to the animal shelter every Sunday?',
        options: [
          'Elementary school students.',
          'Elderly citizens who cannot walk far.',
          'Veterinarians from Tel Aviv.',
          'Tourists staying at hotels.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שיעל אוספת אזרחים ותיקים שאינם יכולים ללכת למרחקים.'
      },
      {
        id: 'q_016_2',
        promptEn: 'What do the visitors do with the dogs in the sunny yard?',
        options: [
          'They teach them how to swim.',
          'They brush them gently or throw soft tennis balls.',
          'They wash the yellow minibus.',
          'They cook special meals for them.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמבקרים מברישים את הכלבים בעדינות או זורקים להם כדורי טניס רכים.'
      },
      {
        id: 'q_016_3',
        promptEn: 'What bonus result happened since the project started six months ago?',
        options: [
          'Twenty-four dogs were adopted by neighbors of the visitors.',
          'The shelter bought three more yellow buses.',
          'The visits were moved to Saturday nights.',
          'Every visitor became a professional dog trainer.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שעשרים וארבעה כלבים אומצו על ידי שכנים של המבקרים.'
      }
    ]
  },
  {
    id: 'story_017',
    titleHe: 'מדוע סירה ממתכת צפה על המים?',
    instructionHe: 'קרא את הניסוי המדעי של איתי וענה על השאלות.',
    categoryHe: 'מדע ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Itai dropped a small steel nail into a bowl of water and watched it sink straight to the bottom.',
      'Then his science teacher gave him a thin sheet of aluminum foil and asked him to fold it into a wide bowl shape.',
      'When Itai placed the foil boat gently on the water, it floated easily and even held twelve glass marbles.',
      'The teacher explained that shaping metal into a hollow boat traps a large pocket of air inside.',
      'Because the combined boat and air are lighter than the water they push aside, the heavy metal stays afloat.'
    ],
    wordBank: [
      { en: 'steel nail', he: 'מסמר פלדה' },
      { en: 'aluminum foil', he: 'רדיד אלומיניום' },
      { en: 'hollow', he: 'חלול' },
      { en: 'marbles', he: 'גולות' },
      { en: 'afloat', he: 'צף' }
    ],
    questions: [
      {
        id: 'q_017_1',
        promptEn: 'What happened when Itai dropped a steel nail into the water?',
        options: [
          'It floated near the edge.',
          'It sank straight to the bottom.',
          'It turned sideways and spun.',
          'It pushed the marbles out.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון נכתב שהמסמר שקע ישר אל תחתית הקערה.'
      },
      {
        id: 'q_017_2',
        promptEn: 'How many glass marbles did the aluminum foil boat hold?',
        options: [
          'Four marbles.',
          'Eight marbles.',
          'Twelve marbles.',
          'Twenty marbles.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שסירת האלומיניום החזיקה שתים-עשרה גולות זכוכית.'
      },
      {
        id: 'q_017_3',
        promptEn: 'Why does a hollow metal boat float on water?',
        options: [
          'Aluminum is always lighter than water in every shape.',
          'The hollow shape traps air, making the boat lighter than the water it pushes aside.',
          'Warm water pushes metal upward.',
          'Glass marbles pull the metal toward the air.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שהצורה החלולה לוכדת אוויר, וכך השילוב של הסירה והאוויר קל יותר מהמים שהיא דוחקת.'
      }
    ]
  },
  {
    id: 'story_018',
    titleHe: 'אלופת הקיפולי נייר של אשדוד',
    instructionHe: 'קרא על התחביב של שירה וענה על השאלות.',
    categoryHe: 'אמנות ויצירה',
    level: 'BASIC',
    sentences: [
      'Shira learned the Japanese art of origami when she broke her ankle and had to rest on the sofa for three weeks.',
      'At first, she could barely fold a simple paper airplane without tearing the corner.',
      'After watching step-by-step video lessons every afternoon, she mastered frogs, stars, and tiny paper cranes.',
      'Last week, Shira decorated her school library with a colorful chain of one hundred paper butterflies.',
      'Now five of her classmates stay after lunch twice a week so Shira can teach them her favorite folds.'
    ],
    wordBank: [
      { en: 'barely', he: 'בקושי' },
      { en: 'tearing', he: 'לקרוע' },
      { en: 'mastered', he: 'שלטה היטב ב-' },
      { en: 'cranes', he: 'עגורים' },
      { en: 'decorated', he: 'קישטה' }
    ],
    questions: [
      {
        id: 'q_018_1',
        promptEn: 'When did Shira first start learning origami?',
        options: [
          'During a summer camp in Japan.',
          'While resting on the sofa with a broken ankle.',
          'On the first day of sixth grade.',
          'At a birthday party in Ashdod.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששירה למדה אוריגמי כששברה את הקרסול ונאלצה לנוח על הספה שלושה שבועות.'
      },
      {
        id: 'q_018_2',
        promptEn: 'What did Shira use to decorate her school library last week?',
        options: [
          'Giant paper airplanes.',
          'A chain of one hundred paper butterflies.',
          'Fifty paper frogs on the desks.',
          'Painted cardboard stars.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהיא קישטה את ספריית בית הספר בשרשרת צבעונית של מאה פרפרי נייר.'
      },
      {
        id: 'q_018_3',
        promptEn: 'How often does Shira teach origami to her classmates now?',
        options: [
          'Once a month.',
          'Twice a week after lunch.',
          'Every morning before class.',
          'Only on Fridays.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שחמישה מחבריה נשארים אחרי ארוחת הצהריים פעמיים בשבוע כדי ללמוד ממנה.'
      }
    ]
  },
  {
    id: 'story_019',
    titleHe: 'מדוע לעיזים יש עיניים מלבניות?',
    instructionHe: 'קרא את עובדות הטבע וענה על השאלות.',
    categoryHe: 'בעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'If you look closely at a goat\'s face, you will notice that the black center of its eye is shaped like a horizontal rectangle.',
      'Most animals that eat grass on open hills have wide pupils like this.',
      'This rectangular shape gives goats an almost complete panoramic view around their bodies while they bend down to eat.',
      'Even when a goat lowers its head to chew dry bushes, its eyes rotate slightly to stay parallel with the ground.',
      'Thanks to this clever design, a goat can spot an approaching wolf from the left or right without lifting its head.'
    ],
    wordBank: [
      { en: 'horizontal', he: 'אופקי' },
      { en: 'pupils', he: 'אישונים' },
      { en: 'panoramic view', he: 'שדה ראייה רחב' },
      { en: 'parallel', he: 'מקביל' },
      { en: 'approaching', he: 'מתקרב' }
    ],
    questions: [
      {
        id: 'q_019_1',
        promptEn: 'What shape is the black center (pupil) of a goat\'s eye?',
        options: [
          'A tiny triangle.',
          'A horizontal rectangle.',
          'A vertical line like a cat.',
          'A perfect square.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהמרכז השחור של עין העז הוא בצורת מלבן אופקי.'
      },
      {
        id: 'q_019_2',
        promptEn: 'What happens to a goat\'s eyes when it bends down to eat grass?',
        options: [
          'They close completely.',
          'They rotate slightly to stay parallel with the ground.',
          'They look straight at the goat\'s hooves.',
          'They lose focus for a few seconds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שכאשר העז מורידה את ראשה, עיניה מסתובבות מעט כדי להישאר מקבילות לקרקע.'
      },
      {
        id: 'q_019_3',
        promptEn: 'How does this eye design help goats survive?',
        options: [
          'It lets them see in total darkness.',
          'It helps them spot predators from the sides while eating.',
          'It helps them find sweet fruit high in trees.',
          'It protects their eyes from rain.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 4],
        explanationHe: 'במשפטים 3 ו-5 מוסבר ששדה הראייה הרחב מאפשר לעז לזהות זאב מתקרב משמאל או מימין מבלי להרים את הראש.'
      }
    ]
  },
  {
    id: 'story_020',
    titleHe: 'שוקולד בתוך קערת קרח',
    instructionHe: 'קרא על מה שקרה במטבח של תום וענה.',
    categoryHe: 'אוכל ובישול',
    level: 'BASIC',
    sentences: [
      'Tom wanted to surprise his mother with homemade chocolate cups for her birthday.',
      'He melted dark chocolate in a warm bowl and painted the inside of six small paper cupcake liners.',
      'However, when Tom placed the cups near the sunny kitchen window, the chocolate stayed soft and sticky.',
      'His older brother suggested putting the tray inside the freezer for fifteen minutes.',
      'When they peeled off the paper liners later, six shiny, crunchy chocolate cups stood neatly on the plate.'
    ],
    wordBank: [
      { en: 'melted', he: 'המיס' },
      { en: 'liners', he: 'מנג׳טים (כוסיות נייר)' },
      { en: 'sticky', he: 'דביק' },
      { en: 'peeled off', he: 'קילפו' },
      { en: 'crunchy', he: 'פריך' }
    ],
    questions: [
      {
        id: 'q_020_1',
        promptEn: 'Why did Tom make chocolate cups?',
        options: [
          'To sell them at a school fair.',
          'To surprise his mother for her birthday.',
          'For a science test at school.',
          'Because his brother asked for dessert.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שתום רצה להפתיע את אמו ליום הולדתה.'
      },
      {
        id: 'q_020_2',
        promptEn: 'Why did the chocolate stay soft at first?',
        options: [
          'He forgot to melt it.',
          'He placed the cups near a sunny kitchen window.',
          'He added too much cold milk.',
          'The paper liners were wet.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שתום הניח את הכוסיות ליד חלון המטבח השטוף שמש, ולכן השוקולד נשאר רך ודביק.'
      },
      {
        id: 'q_020_3',
        promptEn: 'How did Tom solve the problem?',
        options: [
          'He put the tray in the freezer for fifteen minutes.',
          'He baked the chocolate in the oven.',
          'He added sugar on top.',
          'He washed the paper liners.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפט 4 אחיו הציע לשים את המגש במקפיא לחמש-עשרה דקות, וכך השוקולד התקשה.'
      }
    ]
  },
  {
    id: 'story_021',
    titleHe: 'הפנס שמאיר בעזרת חום היד',
    instructionHe: 'קרא על ההמצאה של תלמידה צעירה וענה.',
    categoryHe: 'מדע והמצאות',
    level: 'ADVANCED',
    sentences: [
      'A fifteen-year-old student named Ann noticed that flashlights always stopped working when batteries ran out during power cuts.',
      'Remembering that the human body produces steady warmth, she designed a hollow aluminum tube holding tiny heat tiles.',
      'When a person grips the flashlight, one side of the tiles warms up from the palm while the other side stays cool from the air.',
      'This difference in temperature creates a gentle electric current strong enough to light three bright LED bulbs.',
      'Ann\'s battery-free flashlight won a major science award and proved that everyday body heat can be useful energy.'
    ],
    wordBank: [
      { en: 'power cuts', he: 'הפסקות חשמל' },
      { en: 'grips', he: 'אוחז' },
      { en: 'palm', he: 'כף יד' },
      { en: 'electric current', he: 'זרם חשמלי' },
      { en: 'award', he: 'פרס' }
    ],
    questions: [
      {
        id: 'q_021_1',
        promptEn: 'What problem inspired Ann to invent a new flashlight?',
        options: [
          'Flashlights were too heavy to carry.',
          'Normal flashlights stopped working when batteries ran out.',
          'LED bulbs broke easily in the rain.',
          'People lost flashlights in dark rooms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון נכתב שאן הבחינה שפנסים מפסיקים לעבוד כשהסוללות נגמרות בזמן הפסקות חשמל.'
      },
      {
        id: 'q_021_2',
        promptEn: 'What creates the electric current inside Ann\'s flashlight?',
        options: [
          'Shaking the aluminum tube quickly.',
          'The temperature difference between the warm palm and cool air.',
          'Solar panels hidden on the handle.',
          'Tiny rechargeable batteries inside the bulbs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהפרש הטמפרטורה בין כף היד החמה לאוויר הקריר יוצר זרם חשמלי עדין.'
      },
      {
        id: 'q_021_3',
        promptEn: 'How many LED bulbs does the flashlight power?',
        options: [
          'One bulb.',
          'Two bulbs.',
          'Three bulbs.',
          'Six bulbs.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהזרם מספיק כדי להאיר שלוש נורות LED בהירות.'
      }
    ]
  },
  {
    id: 'story_022',
    titleHe: 'שביל האופניים האדום של רעננה',
    instructionHe: 'קרא על השינוי בדרך לבית הספר וענה.',
    categoryHe: 'תחבורה וסביבה',
    level: 'BASIC',
    sentences: [
      'Every morning at seven-thirty, the road outside Rimon Elementary School used to be full of honking cars.',
      'Parents worried that riding bicycles to school was unsafe without a separate path.',
      'Last spring, the city painted a wide red bicycle lane along the park sidewalk and added bright signs at every crossing.',
      'Within two months, more than half of the fifth and sixth graders began riding bikes or scooters to class.',
      'Now the school gate is much quieter in the morning, and students arrive awake and energetic.'
    ],
    wordBank: [
      { en: 'honking', he: 'צפירות' },
      { en: 'separate', he: 'נפרד' },
      { en: 'bicycle lane', he: 'נתיב אופניים' },
      { en: 'crossing', he: 'מעבר חצייה' },
      { en: 'energetic', he: 'מלא אנרגיה' }
    ],
    questions: [
      {
        id: 'q_022_1',
        promptEn: 'Why did parents avoid letting children ride bikes to school before?',
        options: [
          'Bicycles were too expensive.',
          'There was no separate, safe path for bicycles.',
          'The school had no bicycle parking.',
          'The road was closed every morning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שההורים חששו שהרכיבה אינה בטוחה ללא שביל נפרד.'
      },
      {
        id: 'q_022_2',
        promptEn: 'What did the city build last spring?',
        options: [
          'A larger car parking lot.',
          'A wide red bicycle lane with bright signs.',
          'A wooden bridge over the park.',
          'A new bus stop near the gate.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהעירייה צבעה נתיב אופניים אדום רחב והוסיפה שלטים בולטים.'
      },
      {
        id: 'q_022_3',
        promptEn: 'How did the school entrance change after two months?',
        options: [
          'It became noisier with more buses.',
          'It became much quieter and students arrived energetic.',
          'Teachers started riding motorcycles.',
          'Class started one hour later.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב ששער בית הספר שקט יותר בבוקר והתלמידים מגיעים ערניים ומלאי אנרגיה.'
      }
    ]
  },
  {
    id: 'story_023',
    titleHe: 'הכלב שמבין שפת סימנים',
    instructionHe: 'קרא על הקשר המיוחד בין עידו לכלבו וענה.',
    categoryHe: 'בעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'When Ido adopted a white puppy named Milo, the vet discovered that Milo had been born completely deaf.',
      'Ido wondered how he would ever call Milo back at the park if the dog could not hear his voice.',
      'A dog trainer showed Ido how to use simple hand signals instead of spoken words.',
      'Holding an open palm upward meant "sit," while tapping his knee twice told Milo to run over.',
      'Today, Milo watches Ido\'s hands closely and responds faster than many dogs that can hear perfectly.'
    ],
    wordBank: [
      { en: 'vet', he: 'וטרינר' },
      { en: 'deaf', he: 'חירש' },
      { en: 'hand signals', he: 'אותות ידיים' },
      { en: 'responds', he: 'מגיב' }
    ],
    questions: [
      {
        id: 'q_023_1',
        promptEn: 'What did the vet discover about Milo?',
        options: [
          'Milo could not see colors.',
          'Milo was born completely deaf.',
          'Milo was afraid of green grass.',
          'Milo was older than Ido thought.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהווטרינר גילה שמילו נולד חירש לחלוטין.'
      },
      {
        id: 'q_023_2',
        promptEn: 'What hand signal tells Milo to run over to Ido?',
        options: [
          'Holding an open palm upward.',
          'Tapping his knee twice.',
          'Waving a blue scarf.',
          'Clapping his hands loudly.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שטפיחה כפולה על הברך מסמנת למילו לרוץ אל עידו.'
      },
      {
        id: 'q_023_3',
        promptEn: 'How well does Milo follow Ido\'s signals today?',
        options: [
          'He only understands the signal for food.',
          'He responds faster than many hearing dogs.',
          'He still gets confused in the park.',
          'He only listens when inside the house.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שמילו מגיב מהר יותר מכלבים רבים ששומעים היטב.'
      }
    ]
  },
  {
    id: 'story_024',
    titleHe: 'איך מודדים גיל של עץ עתיק?',
    instructionHe: 'קרא על עבודת חוקרי היער וענה.',
    categoryHe: 'טבע ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Scientists can tell the exact age of a fallen tree by counting the dark and light rings inside its trunk.',
      'Each pair of rings represents one full year of growth, with wide rings showing rainy springs and narrow rings showing dry summers.',
      'Of course, researchers do not want to cut down healthy ancient trees just to check their age.',
      'Instead, they use a thin hollow drill to remove a pencil-sized wood sample without hurting the tree.',
      'After counting the rings under a microscope, scientists seal the tiny hole with natural wax so insects stay out.'
    ],
    wordBank: [
      { en: 'trunk', he: 'גזע' },
      { en: 'represents', he: 'מייצג' },
      { en: 'ancient', he: 'עתיק' },
      { en: 'wood sample', he: 'דגימת עץ' },
      { en: 'seal', he: 'לאטום' }
    ],
    questions: [
      {
        id: 'q_024_1',
        promptEn: 'What do wide rings inside a tree trunk tell scientists?',
        options: [
          'That the tree grew during a rainy season.',
          'That a forest fire happened that year.',
          'That insects lived inside the bark.',
          'That the summer was very dry.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שטבעות רחבות מעידות על אביבים גשומים (שנת צמיחה טובה).'
      },
      {
        id: 'q_024_2',
        promptEn: 'How do researchers study living ancient trees without cutting them down?',
        options: [
          'They measure the height of the top branches.',
          'They take a pencil-sized wood sample using a thin hollow drill.',
          'They count all the leaves in autumn.',
          'They take X-ray pictures from an airplane.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהם משתמשים במקדח חלול דק כדי להוציא דגימת עץ בגודל עיפרון מבלי לפגוע בעץ.'
      },
      {
        id: 'q_024_3',
        promptEn: 'Why do scientists cover the tiny hole with natural wax?',
        options: [
          'To make the trunk shine in sunlight.',
          'To keep insects out of the tree.',
          'To help new branches grow there.',
          'To mark which trees they already measured.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהם אוטמים את החור הזעיר בשעווה טבעית כדי שחרקים לא ייכנסו.'
      }
    ]
  },
  {
    id: 'story_025',
    titleHe: 'יומן מזג האוויר של נדב',
    instructionHe: 'קרא על התחנה הקטנה בחצר וענה על השאלות.',
    categoryHe: 'מזג אוויר ומדע',
    level: 'BASIC',
    sentences: [
      'Last November, Nadav built a homemade rain gauge using a clear plastic bottle and a waterproof marker.',
      'He placed the bottle in an open corner of his yard, away from trees and house roofs.',
      'Every morning before school, Nadav checked the water level and wrote the exact millimeters in a chart.',
      'In January, he measured more rain during a single stormy Tuesday than in the entire month of December.',
      'His teacher loved the neat chart so much that she hung it on the science board for the whole school to see.'
    ],
    wordBank: [
      { en: 'rain gauge', he: 'מד גשם' },
      { en: 'waterproof', he: 'עמיד במים' },
      { en: 'chart', he: 'טבלה' },
      { en: 'stormy', he: 'סוער' },
      { en: 'neat', he: 'מסודר' }
    ],
    questions: [
      {
        id: 'q_025_1',
        promptEn: 'Why did Nadav place the bottle away from trees and roofs?',
        options: [
          'So nothing would block or drip extra rain into the bottle.',
          'Because his dog liked playing near the trees.',
          'To keep the bottle warm in winter.',
          'So neighbors could see it from the street.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהוא הציב את הבקבוק בפינה פתוחה רחוק מעצים ומגגות (כדי לקבל מדידה מדויקת).'
      },
      {
        id: 'q_025_2',
        promptEn: 'What surprising fact did Nadav record in January?',
        options: [
          'No rain fell in January at all.',
          'One stormy Tuesday had more rain than all of December.',
          'Snow melted the plastic bottle.',
          'The rain was warmer than in November.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבינואר נמדד ביום שלישי סוער אחד יותר גשם מבכל חודש דצמבר.'
      },
      {
        id: 'q_025_3',
        promptEn: 'What did Nadav\'s teacher do with his chart?',
        options: [
          'She asked him to type it on a computer.',
          'She hung it on the school science board.',
          'She mailed it to a weather office.',
          'She used it as a test for older students.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהמורה תלתה את הטבלה על לוח המדע של בית הספר.'
      }
    ]
  },
  {
    id: 'story_026',
    titleHe: 'מדוע ספורטאים שותים מיץ דובדבנים?',
    instructionHe: 'קרא את הקטע על תזונת ספורט וענה.',
    categoryHe: 'בריאות וספורט',
    level: 'ADVANCED',
    sentences: [
      'After running a long marathon, athletes often wake up with sore muscles that make walking down stairs difficult.',
      'Sports researchers discovered that drinking tart cherry juice helps runners recover much faster after heavy exercise.',
      'Dark red cherries contain natural plant compounds that calm tiny muscle swelling inside the legs.',
      'In a recent study, runners who drank cherry juice for five days before a race felt less pain afterward than those who drank apple juice.',
      'Of course, coaches remind young athletes that good sleep and plain water remain the most important habits of all.'
    ],
    wordBank: [
      { en: 'sore muscles', he: 'שרירים תפוסים' },
      { en: 'recover', he: 'להתאושש' },
      { en: 'compounds', he: 'תרכובות' },
      { en: 'swelling', he: 'נפיחות / דלקתיות' },
      { en: 'habits', he: 'הרגלים' }
    ],
    questions: [
      {
        id: 'q_026_1',
        promptEn: 'How do natural compounds in tart cherries help runners?',
        options: [
          'They help runners sprint faster at the start.',
          'They calm tiny muscle swelling after heavy exercise.',
          'They replace the need to drink water.',
          'They make running shoes feel softer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שתרכובות טבעיות בדובדבנים מרגיעות נפיחות זעירה בשרירים.'
      },
      {
        id: 'q_026_2',
        promptEn: 'What did the recent study compare?',
        options: [
          'Runners drinking cherry juice versus runners drinking apple juice.',
          'Morning runners versus evening swimmers.',
          'Fresh cherries versus chocolate bars.',
          'Young students versus professional coaches.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהמחקר השווה בין רצים ששתו מיץ דובדבנים לרצים ששתו מיץ תפוחים.'
      },
      {
        id: 'q_026_3',
        promptEn: 'According to coaches, what are STILL the most important habits?',
        options: [
          'Buying expensive sports drinks.',
          'Good sleep and plain water.',
          'Running every single day without rest.',
          'Eating fruit only after midnight.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 המאמנים מזכירים ששינה טובה ומים רגילים נשארים ההרגלים החשובים ביותר.'
      }
    ]
  },
  {
    id: 'story_027',
    titleHe: 'פינגווינים שמקבלים סוודרים סרוגים',
    instructionHe: 'קרא על המבצע המיוחד באוסטרליה וענה.',
    categoryHe: 'בעלי חיים וסביבה',
    level: 'INTERMEDIATE',
    sentences: [
      'On Phillip Island in Australia, tiny fairy penguins sometimes get sticky oil on their waterproof feathers from passing ships.',
      'Because the oil ruins their natural coat, the penguins quickly get freezing cold in the ocean and try to lick the oil off.',
      'Wildlife nurses gently wash the birds and dress each penguin in a tiny knitted wool sweater.',
      'The sweater keeps the bird warm and stops it from swallowing harmful oil while waiting for its turn in the bath.',
      'Kind volunteers from around the world have knitted thousands of colorful sweaters for the rescue center.'
    ],
    wordBank: [
      { en: 'waterproof', he: 'אטום למים' },
      { en: 'ruins', he: 'הורס' },
      { en: 'knitted', he: 'סרוג' },
      { en: 'swallowing', he: 'לבלוע' },
      { en: 'rescue center', he: 'מרכז הצלה' }
    ],
    questions: [
      {
        id: 'q_027_1',
        promptEn: 'What happens to fairy penguins when oil gets on their feathers?',
        options: [
          'They fly away to warmer islands.',
          'They get freezing cold and try to lick the oil off.',
          'Their feathers turn bright blue.',
          'They sleep on the beach for weeks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהשמן הורס את הכיסוי הטבעי, הפינגווינים קופאים מקור ומנסים ללקק את השמן.'
      },
      {
        id: 'q_027_2',
        promptEn: 'Give TWO reasons why wildlife nurses put sweaters on the penguins.',
        options: [
          'To help them swim faster and look cute in photos.',
          'To keep them warm and stop them from swallowing oil.',
          'To protect them from seagulls and hot sun.',
          'To mark which penguins have already eaten fish.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהסוודר שומר על חום גופם ומונע מהם לבלוע את השמן המזיק.'
      },
      {
        id: 'q_027_3',
        promptEn: 'Who makes the tiny wool sweaters?',
        options: [
          'A factory in Sydney.',
          'Volunteers from around the world.',
          'Nurses during night shifts.',
          'Local fishing crews.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שמתנדבים מרחבי העולם סרגו אלפי סוודרים למרכז ההצלה.'
      }
    ]
  },
  {
    id: 'story_028',
    titleHe: 'שעון החול של הסלון',
    instructionHe: 'קרא על הפתרון היצירתי לזמן מסכים בבית.',
    categoryHe: 'משפחה וטכנולוגיה',
    level: 'BASIC',
    sentences: [
      'In the Ben-Ami family, Ronen and his little sister Gal always argued about whose turn it was to play on the tablet.',
      'Setting an alarm on a phone only made things worse because they kept resetting it when nobody was looking.',
      'One weekend, their father bought a large wooden hourglass filled with bright blue sand that takes twenty minutes to fall.',
      'Whenever one child sits down with the tablet, they flip the hourglass on the coffee table in front of everyone.',
      'Because both kids can clearly see the sand running down, the arguments disappeared within a single week.'
    ],
    wordBank: [
      { en: 'argued', he: 'רבו / התווכחו' },
      { en: 'hourglass', he: 'שעון חול' },
      { en: 'flip', he: 'להפוך' },
      { en: 'disappeared', he: 'נעלמו' }
    ],
    questions: [
      {
        id: 'q_028_1',
        promptEn: 'Why did the phone alarm fail to solve the children\'s arguments?',
        options: [
          'The phone battery died every hour.',
          'They kept resetting it when nobody was looking.',
          'The alarm sound was too quiet to hear.',
          'They forgot the phone password.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהם המשיכו לאפס את השעון המעורר בטלפון כשאף אחד לא הסתכל.'
      },
      {
        id: 'q_028_2',
        promptEn: 'How long does it take for the blue sand to fall?',
        options: [
          'Ten minutes.',
          'Fifteen minutes.',
          'Twenty minutes.',
          'Half an hour.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שלחול הכחול לוקח עשרים דקות לרדת.'
      },
      {
        id: 'q_028_3',
        promptEn: 'Why did the hourglass work so well?',
        options: [
          'It played music every five minutes.',
          'Both kids could clearly see the sand running down.',
          'Their father locked the tablet inside a box.',
          'They stopped playing on the tablet completely.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר ששני הילדים יכולים לראות בבירור את החול יורד, ולכן הוויכוחים נעלמו.'
      }
    ]
  },
  {
    id: 'story_029',
    titleHe: 'מדוע ספוג הים הוא בעל חיים?',
    instructionHe: 'קרא על היצור המפתיע במעמקי הים וענה.',
    categoryHe: 'מדע וים',
    level: 'INTERMEDIATE',
    sentences: [
      'When people see a colorful sponge attached to a coral reef, they often guess it is a soft ocean plant.',
      'For hundreds of years, even scientists believed sponges belonged to the plant kingdom because they never swim away.',
      'In reality, sea sponges are simple animals that pump hundreds of liters of water through tiny holes in their bodies every day.',
      'As the water passes through, special cells inside the sponge catch microscopic food bits floating in the sea.',
      'Sponges also help keep coral reefs clean by filtering bacteria out of the ocean water.'
    ],
    wordBank: [
      { en: 'coral reef', he: 'שונית אלמוגים' },
      { en: 'pump', he: 'לשאוב' },
      { en: 'tiny holes', he: 'נקבים זעירים' },
      { en: 'filtering', he: 'לסנן' }
    ],
    questions: [
      {
        id: 'q_029_1',
        promptEn: 'Why did scientists once think sea sponges were plants?',
        options: [
          'They grow green leaves in summer.',
          'They stay attached in one place and never swim away.',
          'They need bright sunlight to bloom.',
          'They look exactly like seaweed.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שספוגים צמודים לשונית ואינם שוחים, ולכן מדענים חשבו פעם שהם צמחים.'
      },
      {
        id: 'q_029_2',
        promptEn: 'How do sea sponges get their food?',
        options: [
          'They catch small fish with long arms.',
          'They pump water through tiny holes and trap microscopic food bits.',
          'They eat pieces of hard coral rock.',
          'They absorb sugar from sunlight.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהם שואבים מים דרך נקבים זעירים ולוכדים חלקיקי מזון מיקרוסקופיים.'
      },
      {
        id: 'q_029_3',
        promptEn: 'How do sponges benefit the coral reef?',
        options: [
          'They keep the water clean by filtering bacteria.',
          'They push away large sharks.',
          'They make the water warmer in winter.',
          'They build sand islands.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שספוגים עוזרים לשמור על השונית נקייה על ידי סינון חיידקים מהמים.'
      }
    ]
  },
  {
    id: 'story_030',
    titleHe: 'חצי שעה של שתיקה בספרייה',
    instructionHe: 'קרא על השינוי שיזם דור בבית הספר וענה.',
    categoryHe: 'בית ספר וקריאה',
    level: 'BASIC',
    sentences: [
      'During the long recess, the school library at Alon Middle School was often as loud as the basketball court.',
      'Students wanted to read quietly or finish homework, yet friends kept chatting near the bookshelves.',
      'Dor, a seventh-grade representative, proposed creating a "Quiet Bell" for the first twenty minutes of recess.',
      'While a soft green lamp glows above the librarian\'s desk, anyone inside the library whispers or reads silently.',
      'After the twenty minutes end, the lamp turns off, and students can discuss group projects normally.'
    ],
    wordBank: [
      { en: 'recess', he: 'הפסקה' },
      { en: 'representative', he: 'נציג' },
      { en: 'proposed', he: 'הציע' },
      { en: 'whispers', he: 'לוחש' },
      { en: 'discuss', he: 'לדון / לשוחח' }
    ],
    questions: [
      {
        id: 'q_030_1',
        promptEn: 'What problem did students face in the library during the long recess?',
        options: [
          'There were not enough chairs.',
          'It was too noisy for reading or doing homework.',
          'The librarian locked the door early.',
          'The books were all in foreign languages.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שהספרייה הייתה רועשת ותלמידים התקשו לקרוא בשקט או להכין שיעורים.'
      },
      {
        id: 'q_030_2',
        promptEn: 'How do students know when the twenty-minute quiet time is active?',
        options: [
          'A loud whistle blows every five minutes.',
          'A soft green lamp glows above the librarian\'s desk.',
          'The library windows are closed.',
          'The principal stands at the entrance.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שנורה ירוקה עדינה דולקת מעל שולחן הספרנית בזמן השקט.'
      },
      {
        id: 'q_030_3',
        promptEn: 'What can students do after the green lamp turns off?',
        options: [
          'They must leave the library immediately.',
          'They can discuss group projects normally.',
          'They play basketball inside.',
          'They check out ten books.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאחרי שעשרים הדקות מסתיימות התלמידים יכולים לשוחח על פרויקטים כרגיל.'
      }
    ]
  },
  {
    id: 'story_031',
    titleHe: 'כובע השמש שנטען מהשמש',
    instructionHe: 'קרא על היריד הטכנולוגי בבאר שבע וענה.',
    categoryHe: 'טכנולוגיה וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'At the annual Youth Tech Fair in Be\'er Sheva, three eighth-grade friends presented a clever outdoor sun hat.',
      'They stitched a flexible, feather-light solar strip directly onto the top rim of a wide cotton cap.',
      'A thin wire tucked inside the hatband leads to a small USB port behind the wearer\'s ear.',
      'When hikers walk under the Negev sun for two hours, the hat generates enough electricity to recharge a phone halfway.',
      'Local desert guides praised the invention because hikers can keep their emergency GPS phones working far from outlets.'
    ],
    wordBank: [
      { en: 'stitched', he: 'תפרו' },
      { en: 'flexible', he: 'גמיש' },
      { en: 'hatband', he: 'רצועת הכובע' },
      { en: 'generates', he: 'מייצר' },
      { en: 'outlets', he: 'שקעי חשמל' }
    ],
    questions: [
      {
        id: 'q_031_1',
        promptEn: 'Who created the solar sun hat?',
        options: [
          'Three eighth-grade friends.',
          'University engineers in Haifa.',
          'Local desert tour guides.',
          'A clothing store manager.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששלושה חברים מכיתה ח׳ הציגו את הכובע ביריד בבאר שבע.'
      },
      {
        id: 'q_031_2',
        promptEn: 'How much phone power does the hat create during a two-hour sunny walk?',
        options: [
          'Enough to recharge a phone halfway.',
          'Enough for three full phone charges.',
          'Enough only for a tiny flashlight.',
          'It takes ten hours to charge one percent.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נכתב שאחרי הליכה של שעתיים בשמש הכובע מייצר מספיק חשמל להטענת הטלפון לחצי.'
      },
      {
        id: 'q_031_3',
        promptEn: 'Why did desert guides praise this invention?',
        options: [
          'The hat is cheaper than regular caps.',
          'It keeps emergency GPS phones working far from outlets.',
          'It turns cool inside when it rains.',
          'It looks fashionable in winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 מוסבר שהכובע עוזר למטיילים לשמור על טלפוני GPS לשעת חירום פעילים גם רחוק משקעי חשמל.'
      }
    ]
  },
  {
    id: 'story_032',
    titleHe: 'מדוע פלמינגו עומד על רגל אחת?',
    instructionHe: 'קרא את קטע הטבע וגלה את התשובה המדעית.',
    categoryHe: 'בעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Visitors at the zoo often wonder why pink flamingos look so comfortable standing on a single thin leg for hours.',
      'For many years, people thought flamingos stood that way to keep their muscles strong.',
      'However, scientists discovered that standing on one leg actually requires almost zero muscle effort for the bird.',
      'A flamingo\'s leg joints naturally lock into place when its weight rests on one foot, almost like a folding chair.',
      'Tucking the other leg up into warm feathers also prevents the bird from losing body heat in cool water.'
    ],
    wordBank: [
      { en: 'effort', he: 'מאמץ' },
      { en: 'joints', he: 'מפרקים' },
      { en: 'tucking', he: 'להכניס / לקפל פנימה' },
      { en: 'body heat', he: 'חום גוף' }
    ],
    questions: [
      {
        id: 'q_032_1',
        promptEn: 'What did scientists discover about a flamingo standing on one leg?',
        options: [
          'It makes the bird feel dizzy.',
          'It requires almost no muscle effort.',
          'It helps the flamingo run faster.',
          'It only happens when the bird is hungry.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שעמידה על רגל אחת דורשת כמעט אפס מאמץ שרירי מהציפור.'
      },
      {
        id: 'q_032_2',
        promptEn: 'What are the flamingo\'s leg joints compared to in the text?',
        options: [
          'A wooden ladder.',
          'A folding chair.',
          'A bicycle wheel.',
          'A rubber band.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 המפרקים הננעלים מושווים לכיסא מתקפל.'
      },
      {
        id: 'q_032_3',
        promptEn: 'What is another benefit of tucking the second leg into the feathers?',
        options: [
          'It hides the leg from fish.',
          'It prevents the bird from losing body heat in cool water.',
          'It cleans mud off the toes.',
          'It helps the bird sleep upside down.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שקיפול הרגל השנייה לתוך הנוצות החמות מונע איבוד חום גוף במים קרירים.'
      }
    ]
  },
  {
    id: 'story_033',
    titleHe: 'מרק הירקות של יום גשום',
    instructionHe: 'קרא על המסורת המשפחתית של אורי וענה.',
    categoryHe: 'אוכל ומשפחה',
    level: 'BASIC',
    sentences: [
      'Whenever the first heavy rain hits the windows in November, Ori\'s father puts on his striped kitchen apron.',
      'Together, they wash carrots, sweet potatoes, pumpkins, and fresh parsley from the neighborhood greengrocer.',
      'Ori carefully cuts the soft pumpkin cubes while his father chops onions near the stove.',
      'After simmering for forty minutes, the golden soup fills the entire apartment with a warm, comforting smell.',
      'Ori always pours an extra thermos of hot soup to bring to their elderly neighbor across the hall.'
    ],
    wordBank: [
      { en: 'apron', he: 'סינר' },
      { en: 'greengrocer', he: 'ירקן' },
      { en: 'simmering', he: 'להתבשל על אש קטנה' },
      { en: 'thermos', he: 'תרמוס' }
    ],
    questions: [
      {
        id: 'q_033_1',
        promptEn: 'When do Ori and his father make vegetable soup?',
        options: [
          'Every Friday afternoon in July.',
          'Whenever the first heavy rain arrives in November.',
          'Only on Ori\'s birthday.',
          'Every Monday after school.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שכאשר הגשם הכבד הראשון יורד בנובמבר, אבא של אורי שם סינר.'
      },
      {
        id: 'q_033_2',
        promptEn: 'How long does the soup simmer on the stove?',
        options: [
          'Fifteen minutes.',
          'Forty minutes.',
          'Two full hours.',
          'Ten minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהמרק מתבשל על אש קטנה במשך ארבעים דקות.'
      },
      {
        id: 'q_033_3',
        promptEn: 'Who else receives a thermos of the hot soup?',
        options: [
          'Ori\'s science teacher.',
          'Their elderly neighbor across the hall.',
          'The neighborhood greengrocer.',
          'Ori\'s soccer coach.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שאורי מוזג תרמוס נוסף עבור השכנה המבוגרת שמעבר למסדרון.'
      }
    ]
  },
  {
    id: 'story_034',
    titleHe: 'למה אצטרובל נפתח ונסגר?',
    instructionHe: 'קרא על חיישן הטבע של האורן וענה.',
    categoryHe: 'טבע ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Have you ever picked up a dry pine cone on a sunny forest walk and noticed its wooden scales standing wide open?',
      'If you place that same pine cone in a bowl of water for half an hour, the scales slowly fold shut.',
      'Even after falling off the tree, a pine cone responds automatically to changes in air moisture.',
      'In damp rainy weather, the closed cone protects its delicate seeds from rotting near the puddle below.',
      'When dry sunshine returns, the scales open wide again so breezes can carry the light seeds far away to grow new trees.'
    ],
    wordBank: [
      { en: 'pine cone', he: 'אצטרובל' },
      { en: 'scales', he: 'קשקשים' },
      { en: 'moisture', he: 'לחות' },
      { en: 'rotting', he: 'להירקב' },
      { en: 'breezes', he: 'משבי רוח קלים' }
    ],
    questions: [
      {
        id: 'q_034_1',
        promptEn: 'What happens if you put an open pine cone into a bowl of water?',
        options: [
          'It turns bright green.',
          'Its wooden scales slowly fold shut.',
          'It breaks into tiny pieces.',
          'It sinks immediately and opens wider.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאם מניחים אצטרובל במים לחצי שעה, הקשקשים שלו נסגרים בהדרגה.'
      },
      {
        id: 'q_034_2',
        promptEn: 'Why do pine cones close in rainy weather?',
        options: [
          'To trap raindrops for drinking.',
          'To protect their delicate seeds from rotting.',
          'To look smaller to hungry squirrels.',
          'To roll down hills faster.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהאצטרובל הסגור מגן על הזרעים העדינים מפני ריקבון.'
      },
      {
        id: 'q_034_3',
        promptEn: 'How are the seeds spread when the scales open in dry sunshine?',
        options: [
          'Breezes carry the light seeds away.',
          'Birds swallow them whole.',
          'Ants push them underground.',
          'Water washes them into rivers.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שכשהקשקשים נפתחים בשמש יבשה, הרוח נושאת את הזרעים הקלים למרחק.'
      }
    ]
  },
  {
    id: 'story_035',
    titleHe: 'ארגז התודה של כיתה ה׳2',
    instructionHe: 'קרא על הרעיון היפה בכיתה של נוגה וענה.',
    categoryHe: 'בית ספר וחברות',
    level: 'BASIC',
    sentences: [
      'At the back of Room 12, Noga\'s homeroom teacher placed a small wooden box painted with yellow stars.',
      'Next to the box sat a stack of blank green slips and a cup of colored pens.',
      'Whenever one student helped another—by sharing a ruler, explaining math, or cheering up a friend—they could write a thank-you note.',
      'On Friday morning before going home, the teacher read five random notes aloud to the whole class.',
      'Students began looking for ways to be kind, and even the shyest kids smiled proudly when their names were read.'
    ],
    wordBank: [
      { en: 'homeroom teacher', he: 'מחנכת כיתה' },
      { en: 'slips', he: 'פתקים' },
      { en: 'cheering up', he: 'לעודד' },
      { en: 'aloud', he: 'בקול רם' },
      { en: 'proudly', he: 'בגאווה' }
    ],
    questions: [
      {
        id: 'q_035_1',
        promptEn: 'What was next to the wooden box at the back of Room 12?',
        options: [
          'A stack of green slips and colored pens.',
          'A jar of chocolate candies.',
          'A pile of English dictionaries.',
          'A calendar with exam dates.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שליד הקופסה הונחו ערימת פתקים ירוקים וכוס עם עטים צבעוניים.'
      },
      {
        id: 'q_035_2',
        promptEn: 'When did students write a thank-you note?',
        options: [
          'Only after winning a sports game.',
          'Whenever someone helped or cheered up a classmate.',
          'Every time they finished homework early.',
          'Only on the last day of the year.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכאשר תלמיד עזר לאחר — בחלוקת סרגל, בהסבר או בעידוד — כתבו פתק תודה.'
      },
      {
        id: 'q_035_3',
        promptEn: 'How did the teacher share the notes on Friday mornings?',
        options: [
          'She hung all of them on the hallway door.',
          'She read five random notes aloud to the class.',
          'She sent them by mail to parents.',
          'She gave prizes to the longest writers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שביום שישי בבוקר המורה הקריאה חמישה פתקים אקראיים בקול רם.'
      }
    ]
  },
  {
    id: 'story_036',
    titleHe: 'מדוע כדורי גולף מלאים בגומות?',
    instructionHe: 'קרא על ההיסטוריה המפתיעה של כדור הגולף וענה.',
    categoryHe: 'מדע וספורט',
    level: 'ADVANCED',
    sentences: [
      'A hundred and fifty years ago, golf balls were completely smooth like tiny billiard balls.',
      'Surprisingly, players noticed that old, scratched golf balls flew much farther through the air than brand-new smooth ones.',
      'Curious engineers tested the balls in wind tunnels and discovered why those scratches helped.',
      'The small dents—called dimples—create a thin swirling layer of air around the ball that reduces drag behind it.',
      'Today, every modern golf ball is manufactured with more than three hundred tiny dimples so it can soar twice as far.'
    ],
    wordBank: [
      { en: 'smooth', he: 'חלק' },
      { en: 'scratched', he: 'שרוט' },
      { en: 'dents', he: 'שקעים / גומות' },
      { en: 'reduces drag', he: 'מפחית גרר (התנגדות)' },
      { en: 'soar', he: 'לנסוק / לעוף רחוק' }
    ],
    questions: [
      {
        id: 'q_036_1',
        promptEn: 'What surprised golf players 150 years ago?',
        options: [
          'Smooth balls were too heavy to lift.',
          'Old scratched balls flew farther than new smooth ones.',
          'White balls were easier to lose in grass.',
          'Wooden clubs broke on cold mornings.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נכתב שהשחקנים הבחינו שכדורים ישנים ושרוטים עפים רחוק יותר מכדורים חלקים וחדשים.'
      },
      {
        id: 'q_036_2',
        promptEn: 'How do dimples help a golf ball travel farther?',
        options: [
          'They make the ball heavier inside.',
          'They reduce air drag behind the ball.',
          'They collect sunlight as it flies.',
          'They stop the ball from spinning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהגומות יוצרות שכבת אוויר דקה המפחיתה את ההתנגדות (גרר) מאחורי הכדור.'
      },
      {
        id: 'q_036_3',
        promptEn: 'How many dimples does a modern golf ball usually have?',
        options: [
          'About fifty dimples.',
          'Exactly one hundred dimples.',
          'More than three hundred dimples.',
          'Less than twenty dimples.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכל כדור גולף מודרני מיוצר עם יותר משלוש מאות גומות זעירות.'
      }
    ]
  },
  {
    id: 'story_037',
    titleHe: 'אוטובוס החשמל של אילת',
    instructionHe: 'קרא על התחבורה הירוקה בדרום וענה.',
    categoryHe: 'סביבה ותחבורה',
    level: 'INTERMEDIATE',
    sentences: [
      'During the hot summer months in Eilat, stepping onto an air-conditioned bus feels like a huge relief.',
      'Recently, the city replaced several noisy diesel buses with quiet electric buses powered by large batteries.',
      'Since Eilat enjoys sunny skies nearly every day of the year, solar panels above the bus depot help charge the batteries.',
      'Passengers notice right away that the ride is smoother and there is no smoky exhaust smell at the bus stops.',
      'Clean electric transit is helping keep the Red Sea air fresh for both residents and visiting divers.'
    ],
    wordBank: [
      { en: 'relief', he: 'הקלה' },
      { en: 'replaced', he: 'החליפו' },
      { en: 'depot', he: 'חניון / מסוף' },
      { en: 'exhaust smell', he: 'ריח פליטת עשן' },
      { en: 'residents', he: 'תושבים' }
    ],
    questions: [
      {
        id: 'q_037_1',
        promptEn: 'What did Eilat replace some of its old diesel buses with?',
        options: [
          'Double-decker tourist trains.',
          'Quiet electric buses.',
          'Small gas-powered vans.',
          'Bicycle taxis.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהעיר החליפה כמה אוטובוסי דיזל רועשים באוטובוסים חשמליים שקטים.'
      },
      {
        id: 'q_037_2',
        promptEn: 'How does Eilat\'s sunny weather help run these buses?',
        options: [
          'Solar panels above the bus depot help charge the batteries.',
          'Sunlight warms the engines in the morning.',
          'Drivers do not need headlights during the day.',
          'Windows stay open instead of using fans.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שלוחות סולאריים מעל חניון האוטובוסים מסייעים לטעון את הסוללות.'
      },
      {
        id: 'q_037_3',
        promptEn: 'What difference do passengers notice at bus stops?',
        options: [
          'Ticket prices doubled.',
          'The ride is smoother with no smoky exhaust smell.',
          'The buses stop only once an hour.',
          'Seats are made of wood.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהנוסעים מרגישים בנסיעה חלקה יותר וללא ריח עשן פליטה בתחנות.'
      }
    ]
  },
  {
    id: 'story_038',
    titleHe: 'טביעת האצבע של הכלב',
    instructionHe: 'קרא את עובדת הטבע המפתיעה וענה.',
    categoryHe: 'בעלי חיים',
    level: 'BASIC',
    sentences: [
      'Every human being has a unique pattern of tiny lines on their fingertips that nobody else in the world shares.',
      'Interestingly, dogs have their own special "fingerprint"—not on their paws, but right on the tip of their wet noses.',
      'If you look very closely at a dog\'s nose, you can see a maze of tiny ridges and dots.',
      'No two dogs have the exact same nose print, even puppies born in the very same litter.',
      'Some pet identification apps even let owners scan their dog\'s nose with a phone camera to help find lost pets.'
    ],
    wordBank: [
      { en: 'unique', he: 'ייחודי' },
      { en: 'paws', he: 'כפות רגליים' },
      { en: 'ridges', he: 'תלמים / חריצים' },
      { en: 'litter', he: 'שגר (גורים מאותה המלטה)' },
      { en: 'scan', he: 'לסרוק' }
    ],
    questions: [
      {
        id: 'q_038_1',
        promptEn: 'Where is a dog\'s unique "fingerprint" located?',
        options: [
          'On the back of its ears.',
          'On the tip of its nose.',
          'Under its front paws.',
          'Around its tail.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נכתב ש״טביעת האצבע״ של הכלב נמצאת ממש בקצה האף הרטוב שלו.'
      },
      {
        id: 'q_038_2',
        promptEn: 'Do puppies from the same litter have matching nose prints?',
        options: [
          'Yes, when they are born.',
          'No, no two dogs share the exact same nose print.',
          'Only twin puppies match.',
          'They match until they turn one year old.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שאין שני כלבים עם טביעת אף זהה, אפילו גורים מאותה המלטה.'
      },
      {
        id: 'q_038_3',
        promptEn: 'How can phone apps use a dog\'s nose print?',
        options: [
          'To measure if the dog has a fever.',
          'To help identify and find lost pets.',
          'To check what food the dog likes.',
          'To teach the dog new tricks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שאפליקציות סורקות את אף הכלב כדי לעזור בזיהוי ואיתור חיות מחמד אבודות.'
      }
    ]
  },
  {
    id: 'story_039',
    titleHe: 'אוסף המכתבים של יובל',
    instructionHe: 'קרא על הקשר בין יובל לדודו שבחו״ל וענה.',
    categoryHe: 'משפחה ותקשורת',
    level: 'BASIC',
    sentences: [
      'Yuval\'s uncle moved to Canada two years ago to work as a hospital doctor in Toronto.',
      'Even though they talk on video calls every Shabbat, Yuval still misses having him nearby.',
      'Last winter, his uncle began mailing a real paper postcard to Yuval every single month.',
      'Each postcard shows snow-covered forests, giant lakes, or famous red maple leaves from his travels.',
      'Yuval pins every postcard onto a corkboard above his desk and writes a funny reply on the back of a blank card.'
    ],
    wordBank: [
      { en: 'postcard', he: 'גלויה' },
      { en: 'maple leaves', he: 'עלי אדר (מייפל)' },
      { en: 'corkboard', he: 'לוח שעם' },
      { en: 'reply', he: 'תשובה / מענה' }
    ],
    questions: [
      {
        id: 'q_039_1',
        promptEn: 'What is Yuval\'s uncle\'s job in Toronto?',
        options: [
          'He is a school teacher.',
          'He works as a hospital doctor.',
          'He designs winter coats.',
          'He takes photos for a magazine.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שדודו של יובל עובד כרופא בבית חולים בטורונטו.'
      },
      {
        id: 'q_039_2',
        promptEn: 'How often does the uncle mail a paper postcard to Yuval?',
        options: [
          'Every week.',
          'Every single month.',
          'Once a year on Yuval\'s birthday.',
          'Every time it snows.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהדוד שולח בדואר גלויית נייר אמיתית בכל חודש.'
      },
      {
        id: 'q_039_3',
        promptEn: 'Where does Yuval keep the postcards he receives?',
        options: [
          'Inside a shoebox under his bed.',
          'Pinned onto a corkboard above his desk.',
          'In his school backpack.',
          'On the kitchen refrigerator.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שיובל נועץ כל גלויה על לוח שעם מעל שולחן הכתיבה שלו.'
      }
    ]
  },
  {
    id: 'story_040',
    titleHe: 'מגדל המים שהפך למצפה כוכבים',
    instructionHe: 'קרא על השיפוץ המפתיע במושב וענה.',
    categoryHe: 'אסטרונומיה וקהילה',
    level: 'INTERMEDIATE',
    sentences: [
      'For forty years, a tall concrete water tower stood empty at the top of a hill in a small farming village.',
      'Instead of tearing the old tower down, a group of parents and teens decided to give it a second life.',
      'They cleaned the round roof, added safe metal railings, and mounted two powerful telescopes pointing at the night sky.',
      'Because the hilltop is far from bright city streetlights, thousands of stars and even the rings of Saturn are clearly visible.',
      'Every Thursday evening, families bring warm blankets and gather on the tower roof to learn constellations together.'
    ],
    wordBank: [
      { en: 'concrete', he: 'בטון' },
      { en: 'railings', he: 'מעקות' },
      { en: 'mounted', he: 'התקינו / הציבו' },
      { en: 'constellations', he: 'קבוצות כוכבים' }
    ],
    questions: [
      {
        id: 'q_040_1',
        promptEn: 'What stood empty on the hilltop for forty years?',
        options: [
          'An old train station.',
          'A concrete water tower.',
          'A stone windmill.',
          'A wooden schoolhouse.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שמגדל מים מבטון עמד ריק בראש הגבעה במשך ארבעים שנה.'
      },
      {
        id: 'q_040_2',
        promptEn: 'Why is the hilltop such a good place for stargazing?',
        options: [
          'It is far from bright city streetlights.',
          'It never has clouds in winter.',
          'The concrete tower heats the air.',
          'There are electricity outlets on the grass.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שראש הגבעה רחוק מפנסי רחוב בהירים של עיר, ולכן הכוכבים נראים בבירור.'
      },
      {
        id: 'q_040_3',
        promptEn: 'When do families gather on the tower roof?',
        options: [
          'Every Sunday morning.',
          'Every Thursday evening.',
          'Only during summer vacations.',
          'Every Friday afternoon.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבכל יום חמישי בערב המשפחות מתאספות על גג המגדל.'
      }
    ]
  },
  {
    id: 'story_041',
    titleHe: 'מדוע לעטלפים יש כישרון ניווט בחושך?',
    instructionHe: 'קרא את קטע המדע על עטלפים וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'ADVANCED',
    sentences: [
      'Contrary to a common myth, bats are not blind—most bats can actually see fairly well during the day.',
      'However, because they hunt tiny insects at night, eyes alone are not enough in pitch-black caves and orchards.',
      'As a bat flies, it sends out rapid high-pitched squeaks that humans cannot hear.',
      'When these sound waves hit a moth or a tree branch, they bounce back to the bat\'s large sensitive ears as echoes.',
      'By measuring how quickly the echo returns, the bat creates a detailed mental map of its surroundings in milliseconds.'
    ],
    wordBank: [
      { en: 'myth', he: 'מיתוס (אמונה שגויה)' },
      { en: 'orchards', he: 'מטעים / פרדסים' },
      { en: 'high-pitched', he: 'בעל צליל גבוה' },
      { en: 'echoes', he: 'הדים' },
      { en: 'surroundings', he: 'סביבה' }
    ],
    questions: [
      {
        id: 'q_041_1',
        promptEn: 'What common myth about bats does the passage correct?',
        options: [
          'That bats sleep during winter.',
          'That bats are blind.',
          'That bats only live in deserts.',
          'That bats eat fruit.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבניגוד למיתוס הנפוץ, עטלפים אינם עיוורים ויכולים לראות די טוב ביום.'
      },
      {
        id: 'q_041_2',
        promptEn: 'Why can\'t humans hear the squeaks bats make while flying?',
        options: [
          'They are too quiet inside caves.',
          'They are rapid, high-pitched sounds outside human hearing.',
          'Bats only make them underwater.',
          'The wind blows the sound away.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהעטלף משמיע ציוצים מהירים וגבוהי-תדר שבני אדם אינם מסוגלים לשמוע.'
      },
      {
        id: 'q_041_3',
        promptEn: 'How does the bat know where a moth or branch is located?',
        options: [
          'By smelling the insect from far away.',
          'By measuring how quickly the sound echo returns to its ears.',
          'By feeling warm air near the wings.',
          'By following moonlight on the leaves.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שגלי הקול פוגעים בחרק וחוזרים כהד אל אוזני העטלף, וכך הוא ממפה את הסביבה.'
      }
    ]
  },
  {
    id: 'story_042',
    titleHe: 'ארוחת עשר צבעונית ללא פלסטיק',
    instructionHe: 'קרא על השינוי בכיתות היסודי וענה.',
    categoryHe: 'קיימות ובית ספר',
    level: 'BASIC',
    sentences: [
      'Every day after the ten o\'clock snack break, the classroom trash cans at Gefen School overflowed with plastic bags.',
      'The green council students counted over four hundred throwaway wrappers in a single week.',
      'To reduce waste, the school gave every student a washable cloth pouch and a sturdy reusable box.',
      'Classes that brought zero single-use plastic for an entire month earned an extra afternoon of outdoor games.',
      'By the end of the semester, the school\'s daily plastic trash dropped by more than eighty percent.'
    ],
    wordBank: [
      { en: 'overflowed', he: 'עלו על גדותיהם' },
      { en: 'wrappers', he: 'עטיפות' },
      { en: 'washable', he: 'ניתן לכביסה' },
      { en: 'sturdy', he: 'עמיד / חזק' },
      { en: 'reusable', he: 'רב-פעמי' }
    ],
    questions: [
      {
        id: 'q_042_1',
        promptEn: 'How many throwaway wrappers did the green council count in one week?',
        options: [
          'About fifty wrappers.',
          'Over four hundred wrappers.',
          'Around eighty wrappers.',
          'One thousand wrappers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שתלמידי המועצה הירוקה ספרו יותר מארבע מאות עטיפות חד-פעמיות בשבוע אחד.'
      },
      {
        id: 'q_042_2',
        promptEn: 'What did the school give every student to help reduce waste?',
        options: [
          'A metal water bottle and a backpack.',
          'A washable cloth pouch and a reusable box.',
          'Ten paper lunch bags.',
          'A recycling book to read at home.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שבית הספר חילק לכל תלמיד שקיק בד כביס וקופסה רב-פעמית חזקה.'
      },
      {
        id: 'q_042_3',
        promptEn: 'What reward did classes earn for bringing zero single-use plastic for a month?',
        options: [
          'Free ice cream on Friday.',
          'An extra afternoon of outdoor games.',
          'No homework for a week.',
          'A trip to the recycling factory.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שכיתות שעמדו באתגר זכו באחר צהריים נוסף של משחקי חוץ.'
      }
    ]
  },
  {
    id: 'story_043',
    titleHe: 'הכיסא השבור והנגרית הצעירה',
    instructionHe: 'קרא על שיעור הנגרות של רוני וענה.',
    categoryHe: 'מלאכה ויוזמה',
    level: 'BASIC',
    sentences: [
      'In the corner of her grandfather\'s shed, Roni found an old wooden chair with one wobbly leg.',
      'Instead of throwing the chair away, she asked her grandfather to teach her how to repair it safely.',
      'First, Roni sanded away the scratched paint until the smooth oak wood appeared underneath.',
      'Next, they applied strong wood glue to the loose joint and held it tightly with a metal clamp overnight.',
      'After painting the chair soft sky blue, Roni placed it beside her bookshelf as her favorite reading seat.'
    ],
    wordBank: [
      { en: 'shed', he: 'מחסן' },
      { en: 'wobbly', he: 'מתנדנד' },
      { en: 'sanded', he: 'שייפה בנייר זכוכית' },
      { en: 'clamp', he: 'מלחציים / קליבה' },
      { en: 'overnight', he: 'למשך הלילה' }
    ],
    questions: [
      {
        id: 'q_043_1',
        promptEn: 'What was wrong with the wooden chair Roni found?',
        options: [
          'It was missing its seat.',
          'It had one wobbly leg.',
          'It was too small for a child.',
          'Its back was broken in half.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שלכיסא העץ הישן הייתה רגל אחת מתנדנדת.'
      },
      {
        id: 'q_043_2',
        promptEn: 'What did Roni do first before gluing the loose joint?',
        options: [
          'She painted the chair sky blue.',
          'She sanded away the old scratched paint.',
          'She hammered two extra nails.',
          'She washed the chair with soap.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שקודם כול רוני שייפה את הצבע הישן והשרוט עד שעץ האלון החלק נחשף.'
      },
      {
        id: 'q_043_3',
        promptEn: 'How does Roni use the repaired chair now?',
        options: [
          'She keeps it outside in the garden.',
          'She uses it as her favorite reading seat beside her bookshelf.',
          'She gave it back to the shed.',
          'She sold it at a street market.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שרוני הציבה אותו ליד מדף הספרים ככיסא הקריאה האהוב עליה.'
      }
    ]
  },
  {
    id: 'story_044',
    titleHe: 'מדוע מים קפואים תופסים יותר מקום?',
    instructionHe: 'קרא על תופעה מדעית מפתיעה בחורף וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'If you fill a glass bottle completely with water and leave it in the freezer overnight, the glass will probably crack.',
      'Unlike almost every other liquid, water expands instead of shrinking when it freezes into solid ice.',
      'At room temperature, water molecules slide close together freely like people in a crowded hallway.',
      'As the temperature drops below zero, those molecules lock into open six-sided crystal rings with empty space inside.',
      'Because ice takes up about nine percent more space than liquid water, ice cubes always float on top of your cold drink.'
    ],
    wordBank: [
      { en: 'crack', he: 'להיסדק' },
      { en: 'expands', he: 'מתרחב' },
      { en: 'shrinking', he: 'להתכווץ' },
      { en: 'molecules', he: 'מולקולות' },
      { en: 'crystal', he: 'גביש' }
    ],
    questions: [
      {
        id: 'q_044_1',
        promptEn: 'What makes water different from most other liquids when it freezes?',
        options: [
          'It shrinks into a smaller size.',
          'It expands instead of shrinking.',
          'It turns into gas first.',
          'It becomes heavier than metal.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שבניגוד לכמעט כל נוזל אחר, מים מתרחבים במקום להתכווץ כשהם קופאים.'
      },
      {
        id: 'q_044_2',
        promptEn: 'How do water molecules arrange themselves below zero degrees?',
        options: [
          'They press tightly without any gaps.',
          'They lock into open six-sided crystal rings with space inside.',
          'They spin around in circles forever.',
          'They separate into oxygen and dust.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהמולקולות ננעלות בטבעות גבישיות משושות עם חלל ריק בפנים.'
      },
      {
        id: 'q_044_3',
        promptEn: 'Why do ice cubes float on top of a cold drink?',
        options: [
          'Ice is colder than the glass.',
          'Ice takes up more space and is less dense than liquid water.',
          'Air bubbles stick to the bottom of the cup.',
          'Liquid water pushes cold objects upward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שמכיוון שקרח תופס כ-9% יותר נפח ממים נוזליים (צפיפותו נמוכה יותר), קוביות הקרח צפות.'
      }
    ]
  },
  {
    id: 'story_045',
    titleHe: 'פסטיבל העפיפונים בחוף אשקלון',
    instructionHe: 'קרא על יום שישי המיוחד בחוף וענה.',
    categoryHe: 'תרבות ופנאי',
    level: 'BASIC',
    sentences: [
      'Every October, strong afternoon breezes turn the sandy beach in Ashkelon into a colorful sky show.',
      'Hundreds of families bring homemade kites shaped like dragons, giant octopuses, and bright stars.',
      'Ten-year-old Amit spent two evenings building a triangle kite out of bamboo sticks and lightweight nylon cloth.',
      'At first, his kite spun wildly and crashed into the sand because its tail was too short.',
      'After Amit tied three extra colorful ribbons to the bottom, the kite soared smoothly high above the waves.'
    ],
    wordBank: [
      { en: 'octopus', he: 'תמנון' },
      { en: 'bamboo sticks', he: 'מקלות במבוק' },
      { en: 'lightweight', he: 'קל משקל' },
      { en: 'spun wildly', he: 'הסתחרר בפראות' },
      { en: 'ribbons', he: 'סרטים' }
    ],
    questions: [
      {
        id: 'q_045_1',
        promptEn: 'When does the kite show take place at Ashkelon Beach?',
        options: [
          'Every July morning.',
          'Every October.',
          'In the middle of January.',
          'Every Saturday night.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבכל חודש אוקטובר מתקיים מופע העפיפונים בחוף אשקלון.'
      },
      {
        id: 'q_045_2',
        promptEn: 'Why did Amit\'s kite crash at first?',
        options: [
          'The bamboo stick broke in half.',
          'Its tail was too short.',
          'There was no wind at the beach.',
          'The nylon cloth was wet.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהעפיפון הסתחרר והתרסק בחול מכיוון שהזנב שלו היה קצר מדי.'
      },
      {
        id: 'q_045_3',
        promptEn: 'How did Amit fix his kite so it could fly smoothly?',
        options: [
          'He bought a plastic kite from a shop.',
          'He tied three extra colorful ribbons to the bottom.',
          'He ran faster along the water.',
          'He cut the string shorter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שעמית קשר שלושה סרטים צבעוניים נוספים לתחתית, והעפיפון המריא חלק.'
      }
    ]
  },
  {
    id: 'story_046',
    titleHe: 'למה ציפורים עפות בצורת V?',
    instructionHe: 'קרא על הנדידה בשמי ישראל וענה.',
    categoryHe: 'טבע וציפורים',
    level: 'INTERMEDIATE',
    sentences: [
      'Every autumn, thousands of storks and cranes fly over Israel on their long journey from Europe to warm Africa.',
      'Looking up at the sky, you can often see the flock arranged in a neat V-shaped line.',
      'As the front bird flaps its wings, it pushes air upward behind its wingtips, creating an invisible lift.',
      'The birds flying just behind and to the side ride that upward air current, saving up to twenty percent of their energy.',
      'Whenever the leader at the point grows tired, it drops to the back of the line and a fresh bird takes the lead.'
    ],
    wordBank: [
      { en: 'storks', he: 'חסידות' },
      { en: 'flock', he: 'להקה' },
      { en: 'flaps', he: 'מנפנף' },
      { en: 'air current', he: 'זרם אוויר' },
      { en: 'takes the lead', he: 'מוביל / תופס את הראש' }
    ],
    questions: [
      {
        id: 'q_046_1',
        promptEn: 'Where are the storks and cranes flying to in autumn?',
        options: [
          'From Africa to northern Europe.',
          'From Europe to warm Africa.',
          'From Haifa to Eilat only.',
          'Across the Atlantic Ocean.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחסידות והעגורים נודדים מאירופה לאפריקה החמה.'
      },
      {
        id: 'q_046_2',
        promptEn: 'How does flying in a V-shape help the birds behind the leader?',
        options: [
          'It protects them from rain.',
          'They ride the upward air lift and save energy.',
          'It helps them see food on the ground.',
          'It keeps them warmer at night.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהציפורים שמאחור רוכבות על זרם האוויר העולה וחוסכות עד עשרים אחוז מהאנרגיה.'
      },
      {
        id: 'q_046_3',
        promptEn: 'What happens when the leading bird gets tired?',
        options: [
          'The whole flock lands in a field.',
          'It moves to the back and another bird takes the lead.',
          'It flies higher above the clouds.',
          'It flies alone behind the group.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שכשהמוביל מתעייף הוא יורד לאחור, וציפור רעננה מחליפה אותו בראש.'
      }
    ]
  },
  {
    id: 'story_047',
    titleHe: 'קוד מורס באור פנס',
    instructionHe: 'קרא על ההרפתקה של אריאל וגיא בחצר וענה.',
    categoryHe: 'הרפתקה ותקשורת',
    level: 'INTERMEDIATE',
    sentences: [
      'Ariel and Guy live in apartment buildings across the street from each other, with their bedroom windows facing directly opposite.',
      'One evening after reading a spy book, they decided to invent a silent way to say goodnight without phones.',
      'They printed a Morse code chart showing short dots and long dashes for every letter of the alphabet.',
      'Using small flashlights from their windows, short blinks stood for dots and two-second beams stood for dashes.',
      'Within a month, both boys could spell short messages like "READY FOR SOCCER" across the street in less than a minute.'
    ],
    wordBank: [
      { en: 'opposite', he: 'ממול' },
      { en: 'spy', he: 'מרגל' },
      { en: 'dashes', he: 'קווים' },
      { en: 'blinks', he: 'הבהובים' },
      { en: 'spell', he: 'לאיית' }
    ],
    questions: [
      {
        id: 'q_047_1',
        promptEn: 'Why could Ariel and Guy easily signal each other from home?',
        options: [
          'They shared the same bedroom.',
          'Their bedroom windows faced directly opposite across the street.',
          'They had walkie-talkies in their desks.',
          'Their apartments were on the same balcony.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שחלונות חדרי השינה שלהם פונים זה מול זה מעבר לרחוב.'
      },
      {
        id: 'q_047_2',
        promptEn: 'In their flashlight code, what did a two-second beam represent?',
        options: [
          'A dot.',
          'A dash.',
          'A question mark.',
          'The end of the message.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהבהוב קצר סימל נקודה, ואילו אלומת אור של שתי שניות סימלה קו.'
      },
      {
        id: 'q_047_3',
        promptEn: 'How quickly could they spell short messages after a month of practice?',
        options: [
          'In about ten minutes.',
          'In less than a minute.',
          'In five seconds.',
          'Only one letter per night.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שתוך חודש הם הצליחו לאיית מסרים קצרים בפחות מדקה.'
      }
    ]
  },
  {
    id: 'story_048',
    titleHe: 'מדוע בננות משחירות במקרר?',
    instructionHe: 'קרא על מדע המטבח וגלה היכן לשמור בננות.',
    categoryHe: 'אוכל ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Many people put fresh yellow bananas inside the refrigerator thinking the cold air will keep them fresh longer.',
      'Surprisingly, the banana peels turn dark brown within just one or two days in the fridge.',
      'Bananas originally grow in warm tropical countries, so temperatures below ten degrees damage the tiny cells in their skin.',
      'When those skin cells break, natural enzymes mix with air and paint the peel brown, even though the fruit inside is still sweet.',
      'To keep bananas bright yellow, food experts advise leaving them in a cool bowl on the kitchen counter instead.'
    ],
    wordBank: [
      { en: 'peels', he: 'קליפות' },
      { en: 'tropical', he: 'טרופי' },
      { en: 'damage', he: 'לפגוע ב-' },
      { en: 'enzymes', he: 'אנזימים' },
      { en: 'counter', he: 'שיש / דלפק' }
    ],
    questions: [
      {
        id: 'q_048_1',
        promptEn: 'What happens to banana peels inside a refrigerator?',
        options: [
          'They stay bright yellow for a month.',
          'They turn dark brown within one or two days.',
          'They freeze into hard ice immediately.',
          'They become thicker and sweeter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שקליפות הבננה משחירות תוך יום או יומיים במקרר.'
      },
      {
        id: 'q_048_2',
        promptEn: 'Why does cold air damage banana skin?',
        options: [
          'Bananas come from warm tropical places and cannot handle cold below 10 degrees.',
          'Refrigerator lights burn the yellow color.',
          'Other vegetables touch the bananas.',
          'The air inside refrigerators is too dry.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שבננות גדלות בארצות טרופיות חמות, וטמפרטורה מתחת לעשר מעלות פוגעת בתאי הקליפה.'
      },
      {
        id: 'q_048_3',
        promptEn: 'Where do food experts suggest keeping yellow bananas?',
        options: [
          'Inside the freezer.',
          'In a cool bowl on the kitchen counter.',
          'Wrapped in wet paper towels.',
          'Inside a closed plastic box.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 מומחי מזון ממליצים להשאיר את הבננות בקערה קרירה על דלפק המטבח.'
      }
    ]
  },
  {
    id: 'story_049',
    titleHe: 'משחק הזיכרון של שפות העולם',
    instructionHe: 'קרא על הפרויקט הרב-תרבותי בנצרת וענה.',
    categoryHe: 'שפות וקהילה',
    level: 'BASIC',
    sentences: [
      'Students at a joint arts club in Nazareth noticed that many kids in their town spoke Hebrew, Arabic, or Russian at home.',
      'To celebrate all three languages, the club created a handmade memory card game with colorful watercolor drawings.',
      'Each matching pair featured an everyday object—like a teapot, bicycle, or pomegranate—with its name written in three scripts.',
      'Before turning over a match, players tried reading the word aloud in the language they did not know yet.',
      'Parents loved the game so much that the town library ordered twenty sets for weekend family mornings.'
    ],
    wordBank: [
      { en: 'joint', he: 'משותף' },
      { en: 'watercolor', he: 'צבעי מים' },
      { en: 'pomegranate', he: 'רימון' },
      { en: 'scripts', he: 'מערכות כתב' }
    ],
    questions: [
      {
        id: 'q_049_1',
        promptEn: 'Which three languages were featured in the card game?',
        options: [
          'Hebrew, English, and French.',
          'Hebrew, Arabic, and Russian.',
          'Arabic, Spanish, and English.',
          'Hebrew, German, and Italian.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 מצוין שהילדים דיברו עברית, ערבית ורוסית, והמשחק חגג את שלוש השפות.'
      },
      {
        id: 'q_049_2',
        promptEn: 'What did players try to do before picking up a matching pair?',
        options: [
          'Draw the picture in their notebook.',
          'Read the word aloud in a language they did not know yet.',
          'Count to ten in English.',
          'Spell the word backward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהשחקנים ניסו לקרוא את המילה בקול בשפה שעדיין לא הכירו.'
      },
      {
        id: 'q_049_3',
        promptEn: 'What did the town library do after seeing the game?',
        options: [
          'Ordered twenty sets for weekend family mornings.',
          'Asked the students to make a computer version.',
          'Displayed only one card in a glass case.',
          'Closed the arts club during winter.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שספריית העיר הזמינה עשרים סטים של המשחק עבור בקרי משפחה בסופי שבוע.'
      }
    ]
  },
  {
    id: 'story_050',
    titleHe: 'מדוע ספינות עוגנות ליד קיסריה?',
    instructionHe: 'קרא על הנמל העתיק והתגליות מתחת למים וענה.',
    categoryHe: 'היסטוריה וארכיאולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Two thousand years ago, King Herod built one of the largest artificial harbors in the ancient world at Caesarea.',
      'Because there was no natural bay to block giant winter waves, Roman engineers poured huge concrete blocks that hardened right under seawater.',
      'Over the centuries, earthquakes broke parts of the old harbor, and those stone ruins sank beneath the Mediterranean.',
      'Today, scuba divers can swim along a special underwater archaeological trail marked with waterproof signs.',
      'Divers regularly spot ancient stone anchors, broken clay jars, and paving stones resting quietly among schools of silver fish.'
    ],
    wordBank: [
      { en: 'artificial harbor', he: 'נמל מלאכותי' },
      { en: 'hardened', he: 'התקשה' },
      { en: 'ruins', he: 'חורבות / שרידים' },
      { en: 'anchors', he: 'עוגנים' },
      { en: 'paving stones', he: 'אבני ריצוף' }
    ],
    questions: [
      {
        id: 'q_050_1',
        promptEn: 'Why was building a harbor at Caesarea a difficult challenge?',
        options: [
          'There was no natural bay to block giant winter waves.',
          'The water was too shallow for any ships.',
          'There were no stones anywhere near the coast.',
          'Fishermen refused to leave the beach.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נכתב שלא היה מפרץ טבעי שיעצור את גלי החורף הענקיים.'
      },
      {
        id: 'q_050_2',
        promptEn: 'What caused parts of the ancient harbor to sink beneath the sea?',
        options: [
          'A volcanic eruption.',
          'Earthquakes over the centuries.',
          'Heavy cargo ships crashing into the wall.',
          'Strong summer winds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שרעידות אדמה לאורך המאות שברו חלקים מהנמל והם שקעו.'
      },
      {
        id: 'q_050_3',
        promptEn: 'What can scuba divers see along the underwater trail today?',
        options: [
          'Modern steel submarines.',
          'Ancient stone anchors, clay jars, and paving stones.',
          'A sunken wooden lighthouse.',
          'Gold coins inside treasure chests.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שצוללנים רואים עוגני אבן עתיקים, כדי חרס שבורים ואבני ריצוף.'
      }
    ]
  }
];
