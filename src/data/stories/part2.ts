import { Story } from '../../types/story';

export const STORIES_PART_2: Story[] = [
  {
    id: 'story_051',
    titleHe: 'מדוע לחתולים יש שפם ארוך?',
    instructionHe: 'קרא את הקטע על החושים של החתול וענה על השאלות.',
    categoryHe: 'בעלי חיים',
    level: 'BASIC',
    sentences: [
      'A cat\'s long facial whiskers are much thicker and stiffer than the soft fur on its back.',
      'Deep under the skin, each whisker connects to tiny nerves that sense even the slightest breeze or touch.',
      'Because a cat\'s whiskers are roughly the same width as its body, they act like a built-in measuring tape.',
      'Before squeezing through a narrow fence gap or under a bed, a cat pokes its face forward to check if its body will fit.',
      'Cutting or trimming a cat\'s whiskers can confuse the animal and make it bump into furniture at night.'
    ],
    wordBank: [
      { en: 'whiskers', he: 'שפם (של חתול)' },
      { en: 'stiffer', he: 'קשיח יותר' },
      { en: 'nerves', he: 'עצבים' },
      { en: 'measuring tape', he: 'סרט מדידה' },
      { en: 'squeezing', he: 'להשתחל' }
    ],
    questions: [
      {
        id: 'q_051_1',
        promptEn: 'How are a cat\'s whiskers different from the fur on its back?',
        options: [
          'They are shorter and softer.',
          'They are much thicker and stiffer.',
          'They fall out every winter.',
          'They change color in bright sun.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששפם החתול עבה וקשיח הרבה יותר מהפרווה הרכה שעל גבו.'
      },
      {
        id: 'q_051_2',
        promptEn: 'How do whiskers act like a measuring tape?',
        options: [
          'They are roughly the same width as the cat\'s body.',
          'They grow longer when the cat gets hungry.',
          'They shine in the dark near walls.',
          'They count how many mice are nearby.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שרוחב השפם דומה לרוחב גוף החתול, וכך הוא בודק אם יוכל לעבור במרווח צר.'
      },
      {
        id: 'q_051_3',
        promptEn: 'What can happen if someone trims a cat\'s whiskers?',
        options: [
          'The cat will sleep all day.',
          'The cat can become confused and bump into furniture.',
          'The cat will stop purring.',
          'Its ears will stop working.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שגזירת השפם עלולה לבלבל את החתול ולגרום לו להיתקל ברהיטים בלילה.'
      }
    ]
  },
  {
    id: 'story_052',
    titleHe: 'אוטובוס הספרים של העמק',
    instructionHe: 'קרא על פרויקט הקריאה בעמק יזרעאל וענה.',
    categoryHe: 'חינוך וקהילה',
    level: 'BASIC',
    sentences: [
      'In small farming villages across the Jezreel Valley, not every community has its own public library building.',
      'To make sure children have plenty of books, a regional driver named Alon visits six villages every week in a converted bus.',
      'Inside the bus, wooden shelves hold adventure novels, comic books, and science encyclopedias.',
      'Students climb up the steps during afternoon breaks to return finished stories and ask Alon for new recommendations.',
      'During summer holidays, the mobile library even brings folding chairs so kids can read together under olive trees.'
    ],
    wordBank: [
      { en: 'regional', he: 'אזורי' },
      { en: 'converted', he: 'מוסב (ששונה ייעודו)' },
      { en: 'novels', he: 'רומנים / ספרי עלילה' },
      { en: 'recommendations', he: 'המלצות' },
      { en: 'folding chairs', he: 'כיסאות מתקפלים' }
    ],
    questions: [
      {
        id: 'q_052_1',
        promptEn: 'Why does Alon drive a book bus to six villages?',
        options: [
          'School buses broke down during winter.',
          'Not every small village has its own public library building.',
          'Villagers wanted to sell old books.',
          'The main library was closed for painting.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 מוסבר שלא לכל יישוב קטן יש ספרייה ציבורית משלו, ולכן אלון מביא אליהם ספרים באוטובוס.'
      },
      {
        id: 'q_052_2',
        promptEn: 'What kinds of books are kept on the wooden shelves inside the bus?',
        options: [
          'Only school math workbooks.',
          'Adventure novels, comic books, and science encyclopedias.',
          'Cooking magazines for adults.',
          'Dictionaries in five languages.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שעל מדפי העץ יש ספרי הרפתקאות, קומיקס ואנציקלופדיות מדע.'
      },
      {
        id: 'q_052_3',
        promptEn: 'What extra thing does the mobile library bring during summer holidays?',
        options: [
          'Cold watermelons.',
          'Folding chairs for reading under olive trees.',
          'Laptops for playing games.',
          'Sun umbrellas for the beach.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שבחופשת הקיץ הספרייה הניידת מביאה כיסאות מתקפלים לקריאה תחת עצי הזית.'
      }
    ]
  },
  {
    id: 'story_053',
    titleHe: 'מדוע תפוח חתוך משחים?',
    instructionHe: 'קרא את קטע המדע הקצר וענה על השאלות.',
    categoryHe: 'אוכל ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'When you bite into a crisp green apple and leave half of it on your desk, the white fruit soon turns brownish.',
      'This change happens because slicing the apple breaks tiny plant cells open to the oxygen in the air.',
      'Natural substances inside the fruit react with oxygen—almost the exact same way iron metal rusts outside in the rain.',
      'Although the brown spots look unappealing, the apple is still completely safe to eat.',
      'To keep apple slices fresh in your school lunchbox, simply squeeze a few drops of sour lemon juice over them.'
    ],
    wordBank: [
      { en: 'crisp', he: 'פריך' },
      { en: 'oxygen', he: 'חמצן' },
      { en: 'rusts', he: 'מחליד' },
      { en: 'unappealing', he: 'לא מעורר תיאבון' },
      { en: 'squeeze', he: 'לסחוט' }
    ],
    questions: [
      {
        id: 'q_053_1',
        promptEn: 'What causes a sliced apple to turn brown?',
        options: [
          'Warm sunlight dries out the sugar.',
          'Substances inside broken cells react with oxygen in the air.',
          'Dust from the desk sticks to the fruit.',
          'Cold air freezes the apple juice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 מוסבר שחיתוך התפוח חושף תאים שבורים לחמצן שבאוויר, והחומרים בתוך התפוח מגיבים איתו.'
      },
      {
        id: 'q_053_2',
        promptEn: 'Is a browned apple dangerous to eat?',
        options: [
          'Yes, it must be thrown away immediately.',
          'No, it is still completely safe to eat.',
          'Only the skin becomes unsafe.',
          'It is safe only after boiling it.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שלמרות הכתמים החומים, התפוח עדיין בטוח לחלוטין לאכילה.'
      },
      {
        id: 'q_053_3',
        promptEn: 'How can you keep apple slices looking fresh in a lunchbox?',
        options: [
          'Cover them with warm salt water.',
          'Squeeze a few drops of lemon juice over them.',
          'Wrap them tightly in dark paper.',
          'Store them next to hot soup.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שאפשר לסחוט כמה טיפות מיץ לימון על הפלחים כדי שיישארו רעננים.'
      }
    ]
  },
  {
    id: 'story_054',
    titleHe: 'גינת התבלינים של בית האבות',
    instructionHe: 'קרא על הפרויקט הבין-דורי וענה על השאלות.',
    categoryHe: 'קהילה וטבע',
    level: 'BASIC',
    sentences: [
      'Behind the Golden Oaks Senior Home in Petah Tikva, an unused patch of dry grass sat empty for years.',
      'Last spring, eighth graders from a nearby school partnered with the residents to build raised wooden garden beds.',
      'Because the beds stand waist-high, grandparents in wheelchairs can plant basil and cherry tomatoes without bending down.',
      'Every Wednesday afternoon, the students return to pull weeds, water the soil, and hear stories about the old days.',
      'At the end of the summer, both generations celebrated together with fresh tomato pasta made from their own harvest.'
    ],
    wordBank: [
      { en: 'patch', he: 'חלקה' },
      { en: 'raised beds', he: 'ערוגות מוגבהות' },
      { en: 'waist-high', he: 'בגובה המותניים' },
      { en: 'weeds', he: 'עשבים שוטים' },
      { en: 'harvest', he: 'יבול' }
    ],
    questions: [
      {
        id: 'q_054_1',
        promptEn: 'Why were the wooden garden beds built waist-high?',
        options: [
          'To keep stray cats away from the plants.',
          'So residents in wheelchairs can garden without bending down.',
          'To make the plants grow closer to the sun.',
          'Because wood was cheaper than digging the ground.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהערוגות בגובה המותניים כדי שסבים וסבתות בכיסאות גלגלים יוכלו לשתול בלי להתכופף.'
      },
      {
        id: 'q_054_2',
        promptEn: 'What do the students do on Wednesday afternoons?',
        options: [
          'They clean the dining room windows.',
          'They weed, water the soil, and listen to stories.',
          'They sell vegetables at the entrance.',
          'They teach computer skills in the lobby.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהתלמידים חוזרים לעשב, להשקות ולהקשיב לסיפורים על פעם.'
      },
      {
        id: 'q_054_3',
        promptEn: 'How did the two generations celebrate at the end of summer?',
        options: [
          'By planting ten orange trees.',
          'With fresh tomato pasta made from their harvest.',
          'By holding a photo exhibition.',
          'With a concert in the park.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 נאמר שהם חגגו יחד עם פסטה ברוטב עגבניות טריות מהיבול שגידלו.'
      }
    ]
  },
  {
    id: 'story_055',
    titleHe: 'שפת השריקות של תושבי האי',
    instructionHe: 'קרא על השפה הייחודית באיים הקנריים וענה.',
    categoryHe: 'תרבות ושפות',
    level: 'ADVANCED',
    sentences: [
      'On the steep volcanic island of La Gomera in Spain, deep valleys separate small mountain villages.',
      'Long before mobile phones existed, shepherds needed a fast way to send messages across three-kilometer canyons.',
      'They developed "Silbo Gomero," a remarkable language made entirely of clear, sharp whistles instead of spoken words.',
      'Each whistled pitch matches a different vowel or consonant in Spanish, carrying messages farther than any shout could reach.',
      'Today, every schoolchild on the island learns Silbo Gomero in class so the ancient whistling tradition never fades away.'
    ],
    wordBank: [
      { en: 'steep', he: 'תלול' },
      { en: 'shepherds', he: 'רועי צאן' },
      { en: 'canyons', he: 'קניונים (ערוצים עמוקים)' },
      { en: 'pitch', he: 'גובה צליל' },
      { en: 'fades away', he: 'נעלם / דועך' }
    ],
    questions: [
      {
        id: 'q_055_1',
        promptEn: 'Why did shepherds on La Gomera create a whistled language?',
        options: [
          'To call their sheep back from the sea.',
          'To send messages across deep canyons before phones existed.',
          'To entertain tourists on steep trails.',
          'To warn ships about volcanic rocks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שלפני הטלפונים הניידים, רועי הצאן היו צריכים דרך להעביר מסרים למרחק של קילומטרים מעל הערוצים.'
      },
      {
        id: 'q_055_2',
        promptEn: 'How does Silbo Gomero represent words?',
        options: [
          'By whistling songs from popular radio.',
          'Each whistled pitch matches a Spanish vowel or consonant.',
          'Short whistles mean numbers and long ones mean names.',
          'Two shepherds whistle together in harmony.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שכל גובה שריקה תואם תנועה או עיצור בשפה הספרדית.'
      },
      {
        id: 'q_055_3',
        promptEn: 'How is the island protecting this tradition today?',
        options: [
          'Tourists must buy a whistling guidebook.',
          'Every schoolchild learns Silbo Gomero in class.',
          'Phones are banned in the mountain villages.',
          'Only shepherds are allowed to teach it.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכל תלמיד באי לומד את השפה בבית הספר כדי שהמסורת לא תיעלם.'
      }
    ]
  },
  {
    id: 'story_056',
    titleHe: 'מדוע סנאים שוכחים איפה החביאו בלוטים?',
    instructionHe: 'קרא את הקטע על החיים ביער וענה על השאלות.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'Every autumn, gray squirrels work tirelessly burying thousands of acorns and nuts underground for the cold winter months.',
      'Unlike some animals that store all their food in a single big cave, a squirrel scatters its nuts across hundreds of tiny holes.',
      'Squirrels have an impressive spatial memory and use trees and rocks as landmarks to find most of their snacks again.',
      'Even so, a busy squirrel forgets about twenty percent of the acorns it buried.',
      'Those forgotten nuts sprout into tall oak trees in the spring, meaning forgetful squirrels accidentally plant new forests.'
    ],
    wordBank: [
      { en: 'tirelessly', he: 'ללא לאות' },
      { en: 'acorns', he: 'בלוטים' },
      { en: 'scatters', he: 'מפזר' },
      { en: 'landmarks', he: 'ציוני דרך' },
      { en: 'sprout', he: 'לנבוט' }
    ],
    questions: [
      {
        id: 'q_056_1',
        promptEn: 'How do gray squirrels store food for winter?',
        options: [
          'They pile everything inside one hollow log.',
          'They scatter nuts across hundreds of tiny underground holes.',
          'They hide acorns inside bird nests.',
          'They carry food in their cheeks until spring.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שהסנאי מפזר את האגוזים במאות גומות קטנות באדמה.'
      },
      {
        id: 'q_056_2',
        promptEn: 'How do squirrels find most of their hidden nuts again?',
        options: [
          'By using trees and rocks as landmarks.',
          'By following footprints in the snow.',
          'By asking other squirrels for help.',
          'By digging randomly under every bush.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהסנאים משתמשים בעצים ובסלעים כציוני דרך בזיכרון המרחבי שלהם.'
      },
      {
        id: 'q_056_3',
        promptEn: 'How does a squirrel\'s forgetfulness help the forest?',
        options: [
          'Hungry deer eat the extra nuts.',
          'Forgotten acorns sprout into new oak trees.',
          'Insects build warm homes inside the shells.',
          'Rain washes the nuts into streams.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שהבלוטים שנשכחו נובטים באביב והופכים לעצי אלון חדשים.'
      }
    ]
  },
  {
    id: 'story_057',
    titleHe: 'ציור הקיר של רחוב הרצל',
    instructionHe: 'קרא על השינוי הצבעוני בשכונה וענה.',
    categoryHe: 'אמנות וקהילה',
    level: 'BASIC',
    sentences: [
      'For many years, the long gray wall behind the bus station on Herzl Street looked dull and covered with old torn posters.',
      'A local art teacher named Tamar received city approval to turn the blank concrete into a community mural.',
      'Over two sunny weekends, more than forty parents, kids, and grandparents picked up paintbrushes and rollers.',
      'They painted huge blue sea turtles, orange groves, and bright yellow bicycles stretching twenty meters across the wall.',
      'Now waiting for the morning bus feels cheerful, and pedestrians often stop to take photos in front of the artwork.'
    ],
    wordBank: [
      { en: 'dull', he: 'משעמם / אפרורי' },
      { en: 'approval', he: 'אישור' },
      { en: 'mural', he: 'ציור קיר' },
      { en: 'groves', he: 'פרדסים' },
      { en: 'pedestrians', he: 'הולכי רגל' }
    ],
    questions: [
      {
        id: 'q_057_1',
        promptEn: 'Who organized the community mural project on Herzl Street?',
        options: [
          'The bus company manager.',
          'A local art teacher named Tamar.',
          'A group of city street cleaners.',
          'A famous museum photographer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמורה המקומית לאמנות, תמר, קיבלה אישור מהעירייה להפוך את הקיר לציור קיר קהילתי.'
      },
      {
        id: 'q_057_2',
        promptEn: 'How long did it take the volunteers to paint the mural?',
        options: [
          'One rainy afternoon.',
          'Two sunny weekends.',
          'An entire month.',
          'Five school days.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שיותר מארבעים מתנדבים ציירו במהלך שני סופי שבוע שטופי שמש.'
      },
      {
        id: 'q_057_3',
        promptEn: 'Which images appear on the painted twenty-meter wall?',
        options: [
          'Mountains, trains, and tall castles.',
          'Blue sea turtles, orange groves, and yellow bicycles.',
          'Soccer players and musical instruments.',
          'Maps of Israel and street signs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהם ציירו צבי ים כחולים, פרדסי תפוזים ואופניים צהובים.'
      }
    ]
  },
  {
    id: 'story_058',
    titleHe: 'מדוע ספורטאים לוקחים פסק זמן באמבטיית קרח?',
    instructionHe: 'קרא על ההתאוששות של שחקני הכדורסל וענה.',
    categoryHe: 'ספורט ומדע',
    level: 'ADVANCED',
    sentences: [
      'After an intense basketball tournament, professional players often step into large tubs filled with cold water and floating ice cubes.',
      'Even though sitting in ten-degree water for eight minutes sounds unpleasant, athletic trainers strongly recommend the routine.',
      'Hard sprinting and jumping create microscopic tears inside leg muscles, which causes soreness the next morning.',
      'Cold water gently narrows blood vessels around the muscles, helping limit swelling and fluid buildup.',
      'When the player steps out and warms up again, fresh blood rushes back into the legs, carrying oxygen to repair tissue faster.'
    ],
    wordBank: [
      { en: 'intense', he: 'אינטנסיבי' },
      { en: 'unpleasant', he: 'לא נעים' },
      { en: 'blood vessels', he: 'כלי דם' },
      { en: 'buildup', he: 'הצטברות' },
      { en: 'tissue', he: 'רקמה' }
    ],
    questions: [
      {
        id: 'q_058_1',
        promptEn: 'How long do professional players usually sit in the cold ice tub?',
        options: [
          'About two minutes.',
          'About eight minutes.',
          'Half an hour.',
          'One full hour.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שישיבה במים של עשר מעלות נמשכת שמונה דקות.'
      },
      {
        id: 'q_058_2',
        promptEn: 'What does cold water do to blood vessels around the leg muscles?',
        options: [
          'It gently narrows them to limit swelling.',
          'It freezes them completely solid.',
          'It makes them grow wider immediately.',
          'It removes all oxygen from the legs.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהמים הקרים מצרים בעדינות את כלי הדם ומסייעים להגביל נפיחות והצטברות נוזלים.'
      },
      {
        id: 'q_058_3',
        promptEn: 'What happens once the athlete steps out and warms up?',
        options: [
          'The soreness doubles right away.',
          'Fresh blood carrying oxygen rushes back to help repair muscle tissue.',
          'The athlete must run another sprint.',
          'Their shoes shrink in size.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכשהשחקן יוצא ומתחמם, דם טרי עם חמצן זורם חזרה לרגליים ומסייע בשיקום הרקמה.'
      }
    ]
  },
  {
    id: 'story_059',
    titleHe: 'כפפת המתרגם של דניאל',
    instructionHe: 'קרא על התלמיד שיצר גשר לתלמידה חדשה וענה.',
    categoryHe: 'טכנולוגיה וחברות',
    level: 'INTERMEDIATE',
    sentences: [
      'When a new girl named Lin joined Daniel\'s class, she felt shy because she was deaf and communicated mainly in sign language.',
      'Daniel loved electronics, so he wondered if he could build something simple to help classmates greet Lin right away.',
      'With help from his robotics teacher, he sewed five bend sensors onto the fingers of an ordinary winter glove.',
      'Each time Lin wore the glove and formed basic signs like "hello," "water," or "thank you," a tiny speaker read the word aloud.',
      'Before long, the whole class learned the real hand signs directly from Lin, and the glove stayed in the school showcase.'
    ],
    wordBank: [
      { en: 'sign language', he: 'שפת סימנים' },
      { en: 'bend sensors', he: 'חיישני כיפוף' },
      { en: 'ordinary', he: 'רגיל' },
      { en: 'speaker', he: 'רמקול' },
      { en: 'showcase', he: 'ארון תצוגה' }
    ],
    questions: [
      {
        id: 'q_059_1',
        promptEn: 'Why did Daniel want to build a special glove?',
        options: [
          'To keep Lin\'s hands warm in winter.',
          'To help classmates communicate with a new deaf student.',
          'To play computer games without a keyboard.',
          'To measure how fast Lin could type.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שלין הייתה חירשת ותקשרה בשפת סימנים, ודניאל רצה לעזור לחברי הכיתה לתקשר איתה.'
      },
      {
        id: 'q_059_2',
        promptEn: 'What did the glove do when Lin formed basic hand signs?',
        options: [
          'It flashed colored lights on her shirt.',
          'A tiny speaker read the word aloud.',
          'It printed the letters on paper.',
          'It sent a text message to the teacher.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שרמקול קטן הקריא את המילה בקול רם בכל פעם שלין יצרה סימנים בסיסיים.'
      },
      {
        id: 'q_059_3',
        promptEn: 'Why was the glove eventually placed in the school showcase?',
        options: [
          'The battery stopped charging.',
          'The whole class learned real sign language directly from Lin.',
          'Lin moved to a different school.',
          'The sensors broke during recess.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שתוך זמן קצר כל הכיתה למדה את הסימנים האמיתיים ישירות מלין.'
      }
    ]
  },
  {
    id: 'story_060',
    titleHe: 'איך מנקים גינה עם כבשים?',
    instructionHe: 'קרא על השיטה הטבעית למניעת שריפות וענה.',
    categoryHe: 'טבע וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'Every summer across the hills around Jerusalem, tall dry weeds grow quickly and increase the risk of dangerous wildfires.',
      'In the past, workers used noisy gasoline trimmers for weeks to clear dry grass along forest edges.',
      'Recently, parks found a greener solution: inviting local shepherds to bring herds of hungry sheep and goats into the hills.',
      'The animals happily munch on dry bushes and weeds all morning without disturbing nesting birds or polluting the air.',
      'In addition to creating natural firebreaks, the sheep leave behind natural fertilizer that helps wild spring flowers bloom.'
    ],
    wordBank: [
      { en: 'wildfires', he: 'שריפות יער' },
      { en: 'trimmers', he: 'חרמשים ממונעים' },
      { en: 'herds', he: 'עדרים' },
      { en: 'munch', he: 'לכרסם' },
      { en: 'firebreaks', he: 'קווי חיץ נגד אש' }
    ],
    questions: [
      {
        id: 'q_060_1',
        promptEn: 'Why are dry weeds dangerous around Jerusalem in summer?',
        options: [
          'They block hiking trails for tourists.',
          'They increase the risk of dangerous wildfires.',
          'They attract too many butterflies.',
          'They drink all the underground water.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעשבים יבשים גבוהים מגדילים את הסיכון לשריפות יער מסוכנות.'
      },
      {
        id: 'q_060_2',
        promptEn: 'Why are sheep and goats better than gasoline trimmers?',
        options: [
          'They clear bushes quietly without polluting the air.',
          'They work faster during the night.',
          'They can climb tall pine trees.',
          'They chase away wild foxes.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1, 3],
        explanationHe: 'במשפטים 2 ו-4 מוסבר שהחיות מכרסמות את השיחים בלי להפריע לציפורים ובלי לזהם את האוויר כמו מכשירים רועשים.'
      },
      {
        id: 'q_060_3',
        promptEn: 'What extra benefit do the sheep leave behind for the hills?',
        options: [
          'Soft wool for hikers.',
          'Natural fertilizer that helps spring flowers bloom.',
          'Deep holes for rainwater.',
          'Smooth stone paths.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהכבשים משאירות דשן טבעי שמסייע לפריחת פרחי הבר באביב.'
      }
    ]
  },
  {
    id: 'story_061',
    titleHe: 'מדוע ספינות צבועות באדום בתחתית?',
    instructionHe: 'קרא על סוד הצבע של האוניות הגדולות וענה.',
    categoryHe: 'טכנולוגיה וים',
    level: 'INTERMEDIATE',
    sentences: [
      'When giant cargo ships are lifted out of the water for repairs, almost every ship has bright red paint along its bottom hull.',
      'That lower part of the ship stays underwater for months, where tiny sea creatures like barnacles try to stick to the metal.',
      'A thick crust of shells makes the ship heavier and rougher, forcing the engines to burn much more fuel.',
      'Centuries ago, sailors mixed copper into reddish hull paint because copper naturally stops barnacles from attaching.',
      'Even though modern paints use new safe formulas, shipbuilders kept the traditional red color so crews can easily spot water depth marks.'
    ],
    wordBank: [
      { en: 'cargo ships', he: 'ספינות משא' },
      { en: 'hull', he: 'גוף הספינה' },
      { en: 'barnacles', he: 'בלוטי ים (סרטנים נצמדים)' },
      { en: 'crust', he: 'קרום / שכבה קשה' },
      { en: 'copper', he: 'נחושת' }
    ],
    questions: [
      {
        id: 'q_061_1',
        promptEn: 'What problem do barnacles cause when they stick to a ship\'s hull?',
        options: [
          'They leak seawater into the kitchen.',
          'They make the ship heavier and rougher, burning more fuel.',
          'They turn the ship\'s windows green.',
          'They attract large whales near harbors.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב ששכבת הצדפות הופכת את הספינה לכבדה ומחוספסת יותר, כך שהמנועים שורפים הרבה יותר דלק.'
      },
      {
        id: 'q_061_2',
        promptEn: 'Why was old hull paint originally reddish in color?',
        options: [
          'Red paint was the cheapest paint in Europe.',
          'Sailors mixed copper into the paint to stop barnacles from sticking.',
          'Red helped rescue planes see ships from the sky.',
          'Sharks stayed away from red ships.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שבעבר המלחים ערבבו נחושת בצבע אדמדם כי נחושת מונעת מבלוטי ים להיצמד.'
      },
      {
        id: 'q_061_3',
        promptEn: 'Why do shipbuilders still paint the bottom red today?',
        options: [
          'So crews can easily read water depth marks.',
          'Because copper is still the only ingredient allowed.',
          'To hide rust spots near the anchor.',
          'Because harbor rules ban blue paint.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שצבע אדום נשמר כדי שהצוותים יוכלו לזהות בקלות את סימוני עומק המים.'
      }
    ]
  },
  {
    id: 'story_062',
    titleHe: 'ארוחת הערב המשותפת בבניין',
    instructionHe: 'קרא על הרעיון של משפחת כץ וענה על השאלות.',
    categoryHe: 'שכנות וקהילה',
    level: 'BASIC',
    sentences: [
      'Although sixteen families lived in the same apartment building in Givatayim, most neighbors only waved quickly in the elevator.',
      'To help everyone get to know one another, the Katz family hung an invitation for a "Building Soup Night" in the lobby.',
      'Each apartment brought one simple item: fresh pita bread, chopped salad, roasted chickpeas, or lemon tea.',
      'On Tuesday evening, they pushed three long tables into the shaded courtyard and shared stories under string lights.',
      'Since that night, neighbors borrow sugar freely, water each other\'s plants during vacations, and plan a monthly gathering.'
    ],
    wordBank: [
      { en: 'elevator', he: 'מעלית' },
      { en: 'invitation', he: 'הזמנה' },
      { en: 'lobby', he: 'לובי / מבואה' },
      { en: 'courtyard', he: 'חצר פנימית' },
      { en: 'gathering', he: 'מפגש' }
    ],
    questions: [
      {
        id: 'q_062_1',
        promptEn: 'How did the neighbors behave before the soup night?',
        options: [
          'They ate dinner together every week.',
          'Most only waved quickly in the elevator.',
          'They often argued about parking spots.',
          'They played cards in the courtyard.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שלמרות שגרו בבניין שש-עשרה משפחות, רוב השכנים רק נופפו לשלום בחטף במעלית.'
      },
      {
        id: 'q_062_2',
        promptEn: 'Where did the neighbors eat together on Tuesday evening?',
        options: [
          'Inside the Katz family\'s kitchen.',
          'At three long tables in the shaded courtyard.',
          'On the building roof.',
          'At a neighborhood cafe.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם הציבו שלושה שולחנות ארוכים בחצר המוצלת.'
      },
      {
        id: 'q_062_3',
        promptEn: 'How did life in the building change after that evening?',
        options: [
          'The elevator was painted blue.',
          'Neighbors help each other and plan a monthly gathering.',
          'Everyone moved to bigger apartments.',
          'They hired a professional cook.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שמאז השכנים שואלים סוכר, משקים זה לזה עציצים ומתכננים מפגש חודשי.'
      }
    ]
  },
  {
    id: 'story_063',
    titleHe: 'מדוע פופקורן מתפוצץ בחום?',
    instructionHe: 'קרא על המדע שבתוך סיר הפופקורן וענה.',
    categoryHe: 'מדע ואוכל',
    level: 'INTERMEDIATE',
    sentences: [
      'Not every kind of corn can turn into fluffy white popcorn when heated in a pan.',
      'Popcorn kernels have an extra-hard outer shell surrounding soft starch and a tiny drop of water locked inside.',
      'As the pot heats up above one hundred degrees, that hidden drop of water turns into trapped steam.',
      'The steam pushes harder and harder against the tough shell until—POP!—the shell bursts open in a fraction of a second.',
      'The hot starch foams outward and cools instantly into a crispy cloud ten times bigger than the original kernel.'
    ],
    wordBank: [
      { en: 'fluffy', he: 'אוורירי / תפוח' },
      { en: 'kernels', he: 'גרעינים' },
      { en: 'starch', he: 'עמילן' },
      { en: 'steam', he: 'אדים / קיטור' },
      { en: 'bursts', he: 'מתפקע / מתפוצץ' }
    ],
    questions: [
      {
        id: 'q_063_1',
        promptEn: 'What is trapped inside a popcorn kernel?',
        options: [
          'Honey and oil.',
          'Soft starch and a tiny drop of water.',
          'Air bubbles and sugar.',
          'Salt and melted butter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שבתוך הקליפה הקשה יש עמילן רך וטיפה זעירה של מים.'
      },
      {
        id: 'q_063_2',
        promptEn: 'What causes the tough outer shell to burst open?',
        options: [
          'The oil in the pan melts the shell.',
          'The water turns into steam and pushes against the shell.',
          'The lid of the pot presses the corn down.',
          'Cold air enters the kernel.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שטיפת המים הופכת לאדים שלוחצים על הקליפה עד שהיא מתפקעת.'
      },
      {
        id: 'q_063_3',
        promptEn: 'How much larger is the popped piece compared to the original kernel?',
        options: [
          'Twice as big.',
          'Three times bigger.',
          'Ten times bigger.',
          'Fifty times bigger.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהפופקורן המוכן גדול פי עשרה מהגרעין המקורי.'
      }
    ]
  },
  {
    id: 'story_064',
    titleHe: 'פנס הרחוב שנדלק רק כשעוברים',
    instructionHe: 'קרא על מערכת התאורה החכמה וענה.',
    categoryHe: 'טכנולוגיה ואנרגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Walking along empty park paths late at night uses plenty of electricity when dozens of tall lamps shine brightly for hours.',
      'To save energy without leaving streets dark, the town of Herzliya tested smart motion-sensing streetlights along a coastal trail.',
      'When nobody is nearby, the LED lamps dim gently to twenty percent brightness—enough to keep the path visible from afar.',
      'As soon as a walker, runner, or cyclist approaches within fifteen meters, the lamp smoothly brightens to full power.',
      'After six months, the town cut night electricity bills in half while keeping every evening jogger feeling safe.'
    ],
    wordBank: [
      { en: 'motion-sensing', he: 'חיישן תנועה' },
      { en: 'coastal trail', he: 'שביל חוף' },
      { en: 'dim', he: 'להתעמעם' },
      { en: 'approaches', he: 'מתקרב' },
      { en: 'jogger', he: 'רץ (ריצה קלה)' }
    ],
    questions: [
      {
        id: 'q_064_1',
        promptEn: 'What happens to the smart streetlights when nobody is on the trail?',
        options: [
          'They turn off completely into total darkness.',
          'They dim to twenty percent brightness.',
          'They flash red warning lights.',
          'They switch to solar batteries only.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכשאין אף אחד בסביבה, הנורות מתעמעמות לעשרים אחוז בהירות.'
      },
      {
        id: 'q_064_2',
        promptEn: 'How close must a walker or cyclist come for the lamp to brighten?',
        options: [
          'Within two meters.',
          'Within fifteen meters.',
          'Within fifty meters.',
          'They have to press a button on the pole.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שברגע שמישהו מתקרב לטווח של חמישה-עשר מטרים, המנורה מאירה בעוצמה מלאה.'
      },
      {
        id: 'q_064_3',
        promptEn: 'How much electricity did the coastal trail save after six months?',
        options: [
          'Ten percent.',
          'Fifty percent (cut in half).',
          'Ninety percent.',
          'None at all.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שחשבונות החשמל הליליים נחתכו בחצי.'
      }
    ]
  },
  {
    id: 'story_065',
    titleHe: 'לוח השנה של הכלב בוני',
    instructionHe: 'קרא על השגרה של אבי וכלבו וענה.',
    categoryHe: 'בעלי חיים ומשפחה',
    level: 'BASIC',
    sentences: [
      'Avi\'s golden retriever, Bonnie, cannot read a wall clock, yet she always seems to know what day of the week it is.',
      'Every weekday morning at seven o\'clock, Avi puts on his blue school backpack and gives Bonnie a short pat before leaving.',
      'On Fridays, however, Avi wears a white shirt and brings Bonnie along to walk his little sister to kindergarten.',
      'Even more amazing, Bonnie waits patiently by the front door at four o\'clock every Tuesday because that is her dog-park afternoon.',
      'Avi\'s dad jokes that Bonnie pays closer attention to the family\'s routine than anyone else in the house.'
    ],
    wordBank: [
      { en: 'pat', he: 'טפיחה / ליטוף' },
      { en: 'kindergarten', he: 'גן ילדים' },
      { en: 'patiently', he: 'בסבלנות' },
      { en: 'routine', he: 'שגרה' }
    ],
    questions: [
      {
        id: 'q_065_1',
        promptEn: 'What does Avi do every weekday morning at seven o\'clock?',
        options: [
          'He takes Bonnie to the dog park.',
          'He puts on his school backpack and pats Bonnie.',
          'He walks his sister to kindergarten.',
          'He feeds Bonnie a special Friday treat.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שבכל בוקר חול בשבע, אבי לובש את התיק הכחול ומלטף את בוני לפני שהוא יוצא.'
      },
      {
        id: 'q_065_2',
        promptEn: 'How is Friday morning different for Bonnie?',
        options: [
          'She sleeps outside in the yard.',
          'She walks with Avi and his little sister to kindergarten.',
          'She visits the vet for a checkup.',
          'She stays alone until evening.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שביום שישי אבי לוקח את בוני ללוות את אחותו הקטנה לגן.'
      },
      {
        id: 'q_065_3',
        promptEn: 'Why does Bonnie wait by the front door on Tuesdays at four o\'clock?',
        options: [
          'The mail carrier brings dog biscuits.',
          'Tuesday afternoon is her time for the dog park.',
          'Avi\'s dad comes home early from work.',
          'Her dinner bowl is filled at four.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שבוני מחכה ליד הדלת בארבע ביום שלישי כי זה אחר הצהריים של גינת הכלבים.'
      }
    ]
  },
  {
    id: 'story_066',
    titleHe: 'חממת התותים התלויה של עופר',
    instructionHe: 'קרא על החקלאות העירונית במרפסת וענה.',
    categoryHe: 'חקלאות וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'Living on the sixth floor of an apartment building in Netanya meant Ofer had no backyard soil for planting vegetables.',
      'After visiting a modern greenhouse near Hadera, Ofer learned how plants can grow cleanly inside hanging water pipes.',
      'With his aunt\'s help, he mounted three white plastic tubes along his sunny balcony wall and filled them with nutrient-rich water.',
      'A tiny aquarium pump gently circulates the water past the strawberry roots all day using less electricity than a nightlight.',
      'By April, Ofer was picking sweet red strawberries every morning—without dirt on the balcony floor or weeds to pull.'
    ],
    wordBank: [
      { en: 'greenhouse', he: 'חממה' },
      { en: 'pipes / tubes', he: 'צינורות' },
      { en: 'nutrient-rich', he: 'עשיר בחומרי הזנה' },
      { en: 'circulates', he: 'מזרים במעגל' }
    ],
    questions: [
      {
        id: 'q_066_1',
        promptEn: 'Why couldn\'t Ofer plant vegetables in a regular garden?',
        options: [
          'The soil in Netanya was too rocky.',
          'He lived on the sixth floor with no backyard soil.',
          'His aunt was allergic to flowers.',
          'Birds ate all the seeds on the roof.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעופר גר בקומה השישית ללא חצר ואדמה לשתילה.'
      },
      {
        id: 'q_066_2',
        promptEn: 'What circulates water past the strawberry roots?',
        options: [
          'A tiny aquarium pump.',
          'Rainwater from the roof.',
          'Ofer pouring buckets every hour.',
          'A wind-powered fan.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שמשאבת אקווריום זעירה מזרימה את המים סביב שורשי התותים.'
      },
      {
        id: 'q_066_3',
        promptEn: 'What advantage did Ofer enjoy with this hanging system?',
        options: [
          'The strawberries grew twice as big as apples.',
          'He picked sweet strawberries without dirt or weeds.',
          'The plants never needed sunlight.',
          'He did not need any water at all.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהוא קטף תותים מתוקים בלי לכלוך של אדמה ובלי עשבים שוטים.'
      }
    ]
  },
  {
    id: 'story_067',
    titleHe: 'הכובע הסודי של מנצח התזמורת',
    instructionHe: 'קרא על החזרה הגנרלית באולם המוזיקה וענה.',
    categoryHe: 'מוזיקה ותרבות',
    level: 'BASIC',
    sentences: [
      'Before the big spring concert, the youth orchestra in Rishon LeZion practiced every afternoon for three hours.',
      'During rehearsals, the young trumpet players kept losing their place because they stared down at their sheet music instead of watching the conductor.',
      'To teach them to look up, the conductor arrived one day wearing a silly bright orange hat with two spinning windmills on top.',
      'Whenever he waved his baton faster or slower, the funny windmills tilted and flashed above the music stands.',
      'Laughing as they played, every single musician kept watching the conductor\'s cues, and the final concert sounded crisp and unified.'
    ],
    wordBank: [
      { en: 'rehearsals', he: 'חזרות' },
      { en: 'sheet music', he: 'תווים' },
      { en: 'conductor', he: 'מנצח' },
      { en: 'baton', he: 'שרביט ניצוח' },
      { en: 'unified', he: 'מתואם / אחיד' }
    ],
    questions: [
      {
        id: 'q_067_1',
        promptEn: 'What mistake did the young trumpet players make during rehearsals?',
        options: [
          'They forgot to bring their trumpets.',
          'They stared down at their sheet music instead of watching the conductor.',
          'They played too softly during slow songs.',
          'They sat in the wrong row on stage.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שנגני החצוצרה הביטו למטה בתווים במקום להסתכל על המנצח.'
      },
      {
        id: 'q_067_2',
        promptEn: 'What did the conductor wear to catch the players\' attention?',
        options: [
          'A shiny silver jacket.',
          'A bright orange hat with two spinning windmills.',
          'Giant green sunglasses.',
          'A bell tied to his shoe.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהוא חבש כובע כתום בהיר עם שתי טחנות רוח מסתובבות.'
      },
      {
        id: 'q_067_3',
        promptEn: 'How did the trick help the final concert?',
        options: [
          'The audience clapped before the song ended.',
          'All the musicians watched the conductor\'s cues and played cleanly together.',
          'The trumpet players memorized every page overnight.',
          'The conductor wore the hat on stage too.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכל הנגנים שמרו קשר עין עם סימני המנצח, והקונצרט נשמע חד ומתואם.'
      }
    ]
  },
  {
    id: 'story_068',
    titleHe: 'מדוע לעץ הבאובב קוראים העץ ההפוך?',
    instructionHe: 'קרא על העץ המופלא של אפריקה וענה.',
    categoryHe: 'טבע וגאוגרפיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Across the dry savannas of Africa and Madagascar grows one of the strangest-looking trees on Earth: the baobab.',
      'For nine dry months of the year, the tree drops all its leaves, leaving bare crooked branches at the top of a huge smooth trunk.',
      'Because those leafless branches resemble tangled roots sticking into the sky, local legends call it the "upside-down tree."',
      'Inside its wide barrel-like trunk, a single baobab can store over one hundred thousand liters of rainwater.',
      'During severe droughts, elephants peel off strips of the soft bark to drink moisture, and small villages shelter inside hollow ancient trunks.'
    ],
    wordBank: [
      { en: 'crooked', he: 'מפותל / עקום' },
      { en: 'resemble', he: 'דומים ל-' },
      { en: 'tangled', he: 'סבוך' },
      { en: 'droughts', he: 'בצורות' },
      { en: 'bark', he: 'קליפת עץ' }
    ],
    questions: [
      {
        id: 'q_068_1',
        promptEn: 'Why do local legends call the baobab the "upside-down tree"?',
        options: [
          'Its fruit grows underground.',
          'Its bare branches look like tangled roots sticking into the sky.',
          'It leans sideways toward the ocean.',
          'Birds build nests only near the ground.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שענפיו החשופים מזכירים שורשים סבוכים המזדקרים לשמיים.'
      },
      {
        id: 'q_068_2',
        promptEn: 'What does a baobab store inside its wide trunk?',
        options: [
          'Sweet yellow honey.',
          'Over one hundred thousand liters of rainwater.',
          'Dry sand from the savanna.',
          'Winter seeds for elephants.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהגזע הרחב אוגר יותר ממאה אלף ליטר של מי גשמים.'
      },
      {
        id: 'q_068_3',
        promptEn: 'How do elephants use baobab trees during severe droughts?',
        options: [
          'They sleep in the shade under the leaves.',
          'They peel strips of soft bark to get moisture.',
          'They push the trunks down to cross rivers.',
          'They eat the wooden branches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 נאמר שבזמן בצורת קשה פילים מקלפים רצועות מקליפת העץ הרכה כדי לשתות ממנה לחות.'
      }
    ]
  },
  {
    id: 'story_069',
    titleHe: 'כריך הנסיעות של מועדון הסיור',
    instructionHe: 'קרא על הטיול בצפון וענה על השאלות.',
    categoryHe: 'טיולים ואוכל',
    level: 'BASIC',
    sentences: [
      'When the Carmel Hiking Club sets out at six in the morning, nobody wants to carry squashed sandwiches in a heavy backpack.',
      'Instead, every hiker packs a pita pocket stuffed with roasted vegetables, hard-boiled egg, and a spoonful of creamy tahini.',
      'To keep the pita from getting soggy by noon, leader Benny taught the group to place crisp lettuce leaves inside first as a shield.',
      'At twelve o\'clock beside the flowing mountain stream, everyone sits on flat stones to enjoy their fresh lunch.',
      'After eating, hikers double-check the picnic spot to make sure not even a single paper napkin is left behind in nature.'
    ],
    wordBank: [
      { en: 'squashed', he: 'מעוך' },
      { en: 'soggy', he: 'רטוב וספוג' },
      { en: 'shield', he: 'מגן / חוצץ' },
      { en: 'stream', he: 'נחל' },
      { en: 'napkin', he: 'מפית' }
    ],
    questions: [
      {
        id: 'q_069_1',
        promptEn: 'How does Benny keep pita sandwiches from getting soggy before noon?',
        options: [
          'By freezing the pita overnight.',
          'By placing crisp lettuce leaves inside first as a shield.',
          'By carrying the tahini in a glass bottle.',
          'By wrapping the pita in aluminum foil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 בני לימד את הקבוצה להניח קודם עלי חסה פריכים כחוצץ כדי שהפיתה לא תירטב.'
      },
      {
        id: 'q_069_2',
        promptEn: 'Where does the club eat lunch at twelve o\'clock?',
        options: [
          'Inside the tour bus.',
          'On flat stones beside a mountain stream.',
          'At a roadside restaurant.',
          'Near the top of Mount Hermon.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שבשעה 12 כולם יושבים על אבנים שטוחות ליד הנחל הזורם.'
      },
      {
        id: 'q_069_3',
        promptEn: 'What do the hikers check before leaving the picnic spot?',
        options: [
          'That everyone tied their shoelaces.',
          'That not even a single paper napkin is left in nature.',
          'That their water bottles are completely empty.',
          'That the stream water is warm.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהם בודקים שלא נותרה בטבע אף לא מפית נייר אחת.'
      }
    ]
  },
  {
    id: 'story_070',
    titleHe: 'למה אצבעות מתקמטות באמבטיה?',
    instructionHe: 'קרא על התגובה המפתיעה של הגוף למים וענה.',
    categoryHe: 'גוף האדם ומדע',
    level: 'ADVANCED',
    sentences: [
      'After soaking in a warm bath or swimming in a pool for twenty minutes, the skin on your fingertips and toes turns wrinkly like raisins.',
      'For decades, people assumed skin simply absorbed water and swelled up like a wet sponge.',
      'However, scientists realized that if skin just soaked up water, your arms and stomach would wrinkle just as much as your fingers.',
      'Instead, your nervous system actively shrinks tiny blood vessels beneath your fingertips whenever hands stay underwater for long.',
      'Experiments show that wrinkled fingers act like rain tires on a car, giving you much better grip on slippery wet objects.'
    ],
    wordBank: [
      { en: 'soaking', he: 'להשתכשך / לשהות במים' },
      { en: 'wrinkly', he: 'מקומט' },
      { en: 'assumed', he: 'הניחו / שיערו' },
      { en: 'grip', he: 'אחיזה' },
      { en: 'slippery', he: 'חלקלק' }
    ],
    questions: [
      {
        id: 'q_070_1',
        promptEn: 'Why did scientists doubt the old "wet sponge" explanation?',
        options: [
          'Sponge skin would turn blue in cold water.',
          'If skin just soaked up water, arms and stomachs would wrinkle too.',
          'Fingertips do not wrinkle in salt water.',
          'Skin dries out immediately after five minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שאילו העור רק היה סופג מים, גם הזרועות והבטן היו מתקמטות באותה מידה.'
      },
      {
        id: 'q_070_2',
        promptEn: 'What actually causes fingertips to wrinkle underwater?',
        options: [
          'Soap bubbles soften the nails.',
          'The nervous system shrinks tiny blood vessels beneath the fingertips.',
          'Hot water melts the top layer of skin.',
          'Air escapes from under the fingernails.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שמערכת העצבים מכווצת כלי דם זעירים מתחת לקצות האצבעות.'
      },
      {
        id: 'q_070_3',
        promptEn: 'How do wrinkled fingers help humans in wet conditions?',
        options: [
          'They help us swim faster.',
          'They give better grip on slippery wet objects, like rain tires.',
          'They keep hands warmer in cold oceans.',
          'They prevent skin from sunburn.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאצבעות מקומטות פועלות כמו צמיגי גשם ומעניקות אחיזה טובה יותר בחפצים חלקלקים.'
      }
    ]
  },
  {
    id: 'story_071',
    titleHe: 'מסעדת העצים של הסנאים והדרורים',
    instructionHe: 'קרא על תחנת ההאכלה שבנתה תמר בחורף וענה.',
    categoryHe: 'בעלי חיים ויצירה',
    level: 'BASIC',
    sentences: [
      'When cold January winds stripped the berries off the bushes, Tamar noticed hungry sparrows hopping near her window.',
      'Using an empty milk carton, wooden chopsticks, and bright acrylic paint, she built a hanging bird feeder.',
      'She cut two arch-shaped doorways on the sides, pushed a chopstick through as a perch, and filled the bottom with sunflower seeds.',
      'On the first morning, only one brave sparrow landed to nibble a seed before flying back to the cypress tree.',
      'Within a week, a whole group of finches and bulbuls visited every sunrise, turning Tamar\'s window into a lively nature channel.'
    ],
    wordBank: [
      { en: 'sparrows', he: 'דרורים' },
      { en: 'bird feeder', he: 'מתקן האכלה לציפורים' },
      { en: 'perch', he: 'מוט עמידה לציפור' },
      { en: 'nibble', he: 'לכרסם / לנקר' },
      { en: 'lively', he: 'תוסס / מלא חיים' }
    ],
    questions: [
      {
        id: 'q_071_1',
        promptEn: 'What materials did Tamar use to build the bird feeder?',
        options: [
          'Glass bottles and metal wire.',
          'An empty milk carton, wooden chopsticks, and paint.',
          'Cardboard shoeboxes and glue.',
          'Plastic flower pots and string.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שתמר השתמשה בקרטון חלב ריק, מקלות אכילה מעץ וצבע אקרילי.'
      },
      {
        id: 'q_071_2',
        promptEn: 'What food did Tamar place inside the feeder?',
        options: [
          'Bread crumbs and cheese.',
          'Sunflower seeds.',
          'Pieces of sweet apple.',
          'Dry rice and oats.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהיא מילאה את התחתית בגרעיני חמנייה.'
      },
      {
        id: 'q_071_3',
        promptEn: 'What happened after one week?',
        options: [
          'The rain soaked the milk carton.',
          'A group of finches and bulbuls visited every sunrise.',
          'Cats scared all the sparrows away.',
          'Tamar moved the feeder to the schoolyard.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שתוך שבוע להקה של פרושים ובולבולים ביקרה בכל זריחה.'
      }
    ]
  },
  {
    id: 'story_072',
    titleHe: 'מדוע לכלי חרס יש כוח קירור טבעי?',
    instructionHe: 'קרא על כד החרס המסורתי וענה על השאלות.',
    categoryHe: 'היסטוריה ומדע',
    level: 'ADVANCED',
    sentences: [
      'Thousands of years before electric refrigerators existed, people in the warm Middle East kept drinking water cool inside clay jars.',
      'Although a baked clay pot feels solid, its surface actually contains millions of microscopic pores.',
      'A tiny amount of water seeps slowly through those invisible pores to the outside of the jar.',
      'When dry desert breezes blow across the damp clay wall, that surface water evaporates into the air, carrying heat away with it.',
      'Thanks to simple evaporation, water inside an unglazed clay pitcher stays noticeably cooler than the room around it.'
    ],
    wordBank: [
      { en: 'clay', he: 'חרס / חימר' },
      { en: 'pores', he: 'נקבוביות' },
      { en: 'seeps', he: 'מחלחל' },
      { en: 'evaporates', he: 'מתאדה' },
      { en: 'unglazed', he: 'לא מזוגג' }
    ],
    questions: [
      {
        id: 'q_072_1',
        promptEn: 'What is special about the surface of an unglazed clay pot?',
        options: [
          'It is covered in tiny ice crystals.',
          'It contains millions of microscopic pores.',
          'It reflects sunlight like a mirror.',
          'It keeps all moisture trapped inside.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעל פני כד החרס האפוי יש מיליוני נקבוביות מיקרוסקופיות.'
      },
      {
        id: 'q_072_2',
        promptEn: 'How does evaporation cool the water inside the clay jar?',
        options: [
          'Hot air enters through the top lid.',
          'As seeped water evaporates from the outside wall, it carries heat away.',
          'Dry wind freezes the clay surface.',
          'Clay absorbs cold air from the ground.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שמעט מים מחלחלים החוצה ומתאדים ברוח היבשה, ותוך כדי אידוי הם לוקחים איתם חום.'
      },
      {
        id: 'q_072_3',
        promptEn: 'Where was this cooling method commonly used long ago?',
        options: [
          'In snowy northern mountains.',
          'In the warm Middle East before electric refrigerators existed.',
          'Inside deep ocean submarines.',
          'Only in ancient Roman palaces.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבמזרח התיכון החם השתמשו בכדי חרס אלפי שנים לפני המקררים החשמליים.'
      }
    ]
  },
  {
    id: 'story_073',
    titleHe: 'אלוף ההקפצות של שכונת נווה שאנן',
    instructionHe: 'קרא על האימונים של יונתן וענה.',
    categoryHe: 'ספורט והתמדה',
    level: 'BASIC',
    sentences: [
      'When Yonatan received a soccer ball for his eleventh birthday, he could barely juggle it three times without dropping it.',
      'His coach told him a simple secret: practice for just ten minutes every evening instead of three hours only on Saturday.',
      'Yonatan cleared a small space beside the olive tree in his courtyard and counted every touch in a notebook.',
      'In week one he reached seven juggles, by week three he hit twenty-five, and in two months he passed sixty.',
      'When tryouts arrived at school, Yonatan did not brag about his score—he simply showed steady control on the grass.'
    ],
    wordBank: [
      { en: 'juggle', he: 'להקפיץ (כדור)' },
      { en: 'cleared', he: 'פינה' },
      { en: 'tryouts', he: 'מבחני קבלה (לנבחרת)' },
      { en: 'brag', he: 'להתרברב' },
      { en: 'steady', he: 'יציב' }
    ],
    questions: [
      {
        id: 'q_073_1',
        promptEn: 'What advice did Yonatan\'s coach give him?',
        options: [
          'Buy lighter soccer cleats.',
          'Practice ten minutes every evening instead of only on Saturday.',
          'Kick the ball as hard as possible against a wall.',
          'Watch professional games on television.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 המאמן יעץ לו להתאמן עשר דקות בכל ערב במקום שלוש שעות רק בשבת.'
      },
      {
        id: 'q_073_2',
        promptEn: 'How many juggles did Yonatan reach after two months?',
        options: [
          'Seven juggles.',
          'Twenty-five juggles.',
          'More than sixty juggles.',
          'Exactly one hundred juggles.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שתוך חודשיים הוא עבר את השישים הקפצות.'
      },
      {
        id: 'q_073_3',
        promptEn: 'How did Yonatan behave at the school tryouts?',
        options: [
          'He boasted to everyone about his notebook.',
          'He stayed humble and showed steady control on the grass.',
          'He was too nervous to touch the ball.',
          'He taught the younger kids how to juggle.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שיונתן לא התרברב, אלא פשוט הראה שליטה יציבה בכדור על הדשא.'
      }
    ]
  },
  {
    id: 'story_074',
    titleHe: 'למה מדפיסים פסי זברה לבנים?',
    instructionHe: 'קרא על בטיחות בדרכים וענה על השאלות.',
    categoryHe: 'תחבורה ובטיחות',
    level: 'INTERMEDIATE',
    sentences: [
      'Before cars became common over a century ago, pedestrians could cross city streets almost anywhere they pleased.',
      'As traffic grew faster, British traffic engineers searched for a road marking that drivers could notice immediately from far away.',
      'After testing bright yellow dots and blue squares, they discovered that wide black-and-white stripes stood out clearest in fog and rain.',
      'People quickly nicknamed the pattern a "zebra crossing" because of its bold stripes.',
      'Even today, flashing beacon posts and bright white stripes remind drivers everywhere to slow down and give walkers the right of way.'
    ],
    wordBank: [
      { en: 'engineers', he: 'מהנדסים' },
      { en: 'stood out', he: 'בלטו' },
      { en: 'fog', he: 'ערפל' },
      { en: 'nicknamed', he: 'כינו' },
      { en: 'right of way', he: 'זכות קדימה' }
    ],
    questions: [
      {
        id: 'q_074_1',
        promptEn: 'What shapes did engineers test before choosing stripes?',
        options: [
          'Red triangles and green circles.',
          'Bright yellow dots and blue squares.',
          'Orange arrows and purple stars.',
          'Silver lines and gray boxes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמהנדסים בחנו נקודות צהובות בהירות וריבועים כחולים לפני שבחרו בפסים.'
      },
      {
        id: 'q_074_2',
        promptEn: 'Why were black-and-white stripes chosen?',
        options: [
          'White paint dried faster than yellow paint.',
          'They stood out clearest in fog and rain.',
          'Zebras were popular animals in London.',
          'They required less paint on narrow roads.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שפסים רחבים בשחור ולבן בלטו בצורה הברורה ביותר בערפל ובגשם.'
      },
      {
        id: 'q_074_3',
        promptEn: 'What does a zebra crossing remind drivers to do?',
        options: [
          'Honk before turning right.',
          'Slow down and give walkers the right of way.',
          'Park only on one side of the street.',
          'Turn off their headlights.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהסימון מזכיר לנהגים להאט ולתת זכות קדימה להולכי הרגל.'
      }
    ]
  },
  {
    id: 'story_075',
    titleHe: 'מועדון התפירה של סבתא רינה',
    instructionHe: 'קרא על כישורי החיים שלמדו הילדים וענה.',
    categoryHe: 'משפחה ומלאכה',
    level: 'BASIC',
    sentences: [
      'Whenever a button popped off a school shirt in the Tal family, everyone used to throw the shirt into the back of the closet.',
      'One rainy Friday, Grandmother Rina brought a tin box filled with colorful threads, needles, and spare buttons.',
      'She sat around the dining table with her three grandchildren and taught each of them how to thread a needle cleanly.',
      'Within twenty minutes, eleven-year-old Noa sewed back two loose jacket buttons and mended a small tear in her pencil case.',
      'Now the kids proudly repair their own backpacks and even stitch tiny smiling patches onto worn-out jeans.'
    ],
    wordBank: [
      { en: 'popped off', he: 'נפל / ניתק' },
      { en: 'tin box', he: 'קופסת פח' },
      { en: 'thread', he: 'חוט (או להשחיל)' },
      { en: 'mended', he: 'תיקנה' },
      { en: 'patches', he: 'טלאים' }
    ],
    questions: [
      {
        id: 'q_075_1',
        promptEn: 'What used to happen when a button fell off a shirt in the Tal family?',
        options: [
          'They immediately took it to a tailor.',
          'They threw the shirt into the back of the closet.',
          'They used safety pins every day.',
          'They gave the shirt to neighbors.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שפעם היו זורקים את החולצה לאחורי הארון כשנפל כפתור.'
      },
      {
        id: 'q_075_2',
        promptEn: 'What did Grandmother Rina bring on that rainy Friday?',
        options: [
          'A brand-new sewing machine.',
          'A tin box with threads, needles, and spare buttons.',
          'Three bags of winter clothes.',
          'A book of knitting patterns.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שסבתא רינה הביאה קופסת פח עם חוטים צבעוניים, מחטים וכפתורים רזרביים.'
      },
      {
        id: 'q_075_3',
        promptEn: 'What else did Noa fix in twenty minutes besides her jacket buttons?',
        options: [
          'A hole in her winter socks.',
          'A small tear in her pencil case.',
          'A broken zipper on her boots.',
          'A torn curtain in the living room.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שנועה תפרה שני כפתורים ותיקנה קרע קטן בקלמר שלה.'
      }
    ]
  },
  {
    id: 'story_076',
    titleHe: 'מדוע ספינות קרח שטות במעגלים באוקיינוס?',
    instructionHe: 'קרא על הקרחונים הענקיים באנטארקטיקה וענה.',
    categoryHe: 'גאוגרפיה ומדע',
    level: 'ADVANCED',
    sentences: [
      'An iceberg floating in the Southern Ocean looks like a white mountain sitting quietly above the blue waves.',
      'However, sailors know an important rule about icebergs: nearly ninety percent of the massive ice block stays hidden underwater.',
      'Because most of an iceberg sits deep below the surface, strong underwater ocean currents steer it more than surface winds do.',
      'As an iceberg slowly melts over months, it releases fresh cold water and minerals that feed tiny ocean plants called plankton.',
      'Those plankton clouds soon attract fish, penguins, and whales, turning melting icebergs into moving oasis spots at sea.'
    ],
    wordBank: [
      { en: 'iceberg', he: 'קרחון' },
      { en: 'massive', he: 'עצום' },
      { en: 'steer', he: 'לנווט / להניע' },
      { en: 'minerals', he: 'מינרלים' },
      { en: 'oasis', he: 'נווה מדבר (אי של חיים)' }
    ],
    questions: [
      {
        id: 'q_076_1',
        promptEn: 'How much of an iceberg is hidden beneath the ocean surface?',
        options: [
          'About twenty percent.',
          'Half of the iceberg.',
          'Nearly ninety percent.',
          'Only the bottom five percent.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכמעט תשעים אחוז מגוש הקרח העצום נסתר מתחת למים.'
      },
      {
        id: 'q_076_2',
        promptEn: 'What mostly controls the direction an iceberg moves?',
        options: [
          'Strong underwater ocean currents.',
          'Surface wind blowing on the top peak.',
          'Passing ships and waves.',
          'Flocks of migrating birds.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שמכיוון שרוב הקרחון נמצא עמוק מתחת לפני המים, זרמי הים התת-ימיים מנווטים אותו יותר מהרוח.'
      },
      {
        id: 'q_076_3',
        promptEn: 'Why do whales and penguins gather near melting icebergs?',
        options: [
          'They like climbing onto the flat ice.',
          'Minerals from the melting ice feed plankton, which attracts fish.',
          'The water is warmer near the ice.',
          'The icebergs block noisy ships.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שהמינרלים מזינים פלנקטון, שמושך דגים, פינגווינים ולווייתנים.'
      }
    ]
  },
  {
    id: 'story_077',
    titleHe: 'מועדון התיקונים של חולון',
    instructionHe: 'קרא על "בית הקפה לתיקונים" וענה על השאלות.',
    categoryHe: 'קהילה וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'When a toaster stops heating or a lamp cord breaks, most families simply toss the appliance into the trash and buy a new one.',
      'Once a month in Holon, retired electricians and mechanics set up long worktables inside a neighborhood club.',
      'Residents bring broken blenders, squeaky fans, and wobbly bicycles—and sit beside the volunteers to fix them together for free.',
      'While tightening screws or checking wires, the volunteers explain every step so visitors learn basic repair skills themselves.',
      'Last year alone, the Repair Cafe saved more than three hundred household items from ending up in a landfill.'
    ],
    wordBank: [
      { en: 'appliance', he: 'מכשיר חשמלי' },
      { en: 'retired', he: 'בגמלאות' },
      { en: 'squeaky', he: 'חורק' },
      { en: 'tightening', he: 'להדק' },
      { en: 'landfill', he: 'מזבלה / מטמנה' }
    ],
    questions: [
      {
        id: 'q_077_1',
        promptEn: 'Who volunteers at the Repair Cafe in Holon?',
        options: [
          'High school math teachers.',
          'Retired electricians and mechanics.',
          'Store clerks from a shopping mall.',
          'City bus drivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שחשמלאים ומכונאים בגמלאות פותחים שולחנות עבודה במועדון השכונתי.'
      },
      {
        id: 'q_077_2',
        promptEn: 'How much does it cost residents to repair an item there?',
        options: [
          'Ten shekels per item.',
          'It is completely free.',
          'Half the price of a new blender.',
          'Residents pay only for coffee.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמבקרים מתקנים את החפצים יחד עם המתנדבים בחינם.'
      },
      {
        id: 'q_077_3',
        promptEn: 'What do visitors gain besides a fixed appliance?',
        options: [
          'They receive a brand-new bicycle.',
          'They learn basic repair skills by watching and helping.',
          'They get a certificate from the mayor.',
          'They earn points for a supermarket.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהמתנדבים מסבירים כל שלב כך שהמבקרים לומדים מיומנויות תיקון בסיסיות בעצמם.'
      }
    ]
  },
  {
    id: 'story_078',
    titleHe: 'הכדור הפורח מנייר משי',
    instructionHe: 'קרא על הניסוי בשיעור המדעים וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'BASIC',
    sentences: [
      'During Science Week, Mr. Cohen showed his fifth-grade class how hot air balloons rise without any engines or propellers.',
      'First, students glued lightweight tissue paper sheets into a tall upside-down bag shape.',
      'Mr. Cohen held the open bottom of the paper bag safely above a warm hair dryer for thirty seconds.',
      'As the air inside the bag warmed up, it expanded and became lighter than the cooler air outside in the classroom.',
      'When he let go, the colorful tissue balloon floated smoothly straight up until it gently touched the ceiling.'
    ],
    wordBank: [
      { en: 'propellers', he: 'מדחפים' },
      { en: 'tissue paper', he: 'נייר משי' },
      { en: 'hair dryer', he: 'מייבש שיער' },
      { en: 'ceiling', he: 'תקרה' }
    ],
    questions: [
      {
        id: 'q_078_1',
        promptEn: 'What did Mr. Cohen use to warm the air inside the paper bag?',
        options: [
          'A small candle.',
          'A warm hair dryer.',
          'Sunlight through the window.',
          'A kettle of boiling water.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שמר כהן החזיק את התחתית הפתוחה מעל מייבש שיער חם למשך שלושים שניות.'
      },
      {
        id: 'q_078_2',
        promptEn: 'Why did the paper balloon float upward?',
        options: [
          'Warm air inside became lighter than the cooler classroom air.',
          'The tissue paper was filled with helium gas.',
          'A fan on the ceiling pulled it up.',
          'Students blew air under the bag.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהאוויר החם התרחב ונעשה קל יותר מהאוויר הקריר שבכיתה.'
      },
      {
        id: 'q_078_3',
        promptEn: 'Where did the paper balloon stop floating?',
        options: [
          'It flew out the open window.',
          'It gently touched the classroom ceiling.',
          'It landed on Mr. Cohen\'s desk.',
          'It popped halfway up.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהוא ריחף חלק למעלה עד שנגע בעדינות בתקרה.'
      }
    ]
  },
  {
    id: 'story_079',
    titleHe: 'שוק האיכרים של יום שישי בבוקר',
    instructionHe: 'קרא על הביקור של אלה בשוק וענה על השאלות.',
    categoryHe: 'אוכל וקהילה',
    level: 'BASIC',
    sentences: [
      'Every Friday at eight o\'clock, Ella walks with her mother to the open-air farmers\' market in Kfar Saba.',
      'Unlike a huge supermarket, the market lets shoppers talk directly to the farmers who grew the food the day before.',
      'At one wooden stall, an orchard grower hands Ella a slice of juicy red plum to taste before buying a bag.',
      'At the next stand, a baker sells warm sesame bread wrapped in brown paper.',
      'Ella always carries two canvas bags from home so they never need to ask for plastic sacks.'
    ],
    wordBank: [
      { en: 'open-air', he: 'תחת כיפת השמיים' },
      { en: 'stall', he: 'דוכן' },
      { en: 'orchard grower', he: 'מגדל מטעים' },
      { en: 'plum', he: 'שזיף' },
      { en: 'canvas bags', he: 'שקי בד (קנבס)' }
    ],
    questions: [
      {
        id: 'q_079_1',
        promptEn: 'How is the farmers\' market different from a huge supermarket?',
        options: [
          'Everything is sold in plastic boxes.',
          'Shoppers can talk directly to the farmers who grew the food.',
          'It stays open until midnight.',
          'Only bread and cheese are sold there.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שבניגוד לסופרמרקט, בשוק אפשר לשוחח ישירות עם החקלאים שגידלו את המזון.'
      },
      {
        id: 'q_079_2',
        promptEn: 'What did the orchard grower offer Ella to taste?',
        options: [
          'A slice of juicy red plum.',
          'Warm sesame bread.',
          'A spoonful of honey.',
          'Sweet green grapes.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שמגדל המטעים הגיש לאלה פרוסת שזיף אדום ועסיסי לטעימה.'
      },
      {
        id: 'q_079_3',
        promptEn: 'Why does Ella bring two canvas bags from home?',
        options: [
          'To carry extra jackets.',
          'So they do not need plastic sacks.',
          'To trade them with the baker.',
          'To hold cold ice packs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאלה מביאה שני תיקי בד כדי שלא יצטרכו לבקש שקיות פלסטיק.'
      }
    ]
  },
  {
    id: 'story_080',
    titleHe: 'מדוע סרטנים הולכים הצדה?',
    instructionHe: 'קרא את עובדות הטבע על חוף הים וענה.',
    categoryHe: 'בעלי חיים וים',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch a small crab scurrying across wet beach sand, and you will notice right away that it moves sideways instead of forward.',
      'Most land animals have legs that bend forward and backward, making straight walking easy.',
      'A crab\'s flat, wide shell protects its soft body, yet its ten legs are attached to the sides and bend outward.',
      'Because of how those leg joints are built, stepping sideways lets a crab sprint swiftly into a rock crack when a seagull dives.',
      'Interestingly, a few kinds of small spider crabs have rounder shells and actually can walk forward just like insects.'
    ],
    wordBank: [
      { en: 'scurrying', he: 'מתרוצץ בזריזות' },
      { en: 'sideways', he: 'הצדה' },
      { en: 'outward', he: 'החוצה' },
      { en: 'swiftly', he: 'במהירות' },
      { en: 'seagull', he: 'שחף' }
    ],
    questions: [
      {
        id: 'q_080_1',
        promptEn: 'How many legs does a crab have?',
        options: [
          'Six legs.',
          'Eight legs.',
          'Ten legs.',
          'Twelve legs.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שלסרטן יש עשר רגליים המחוברות לצדדים.'
      },
      {
        id: 'q_080_2',
        promptEn: 'Why do most crabs walk sideways?',
        options: [
          'Their eyes only point to the left.',
          'Their leg joints are attached to the sides and bend outward.',
          'Ocean waves push them sideways.',
          'Walking forward makes them dizzy.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שרגלי הסרטן מחוברות לצדדים ומתכופפות החוצה, ולכן ההליכה הצדה מהירה עבורו.'
      },
      {
        id: 'q_080_3',
        promptEn: 'Which crabs CAN walk forward?',
        options: [
          'Crabs that live on deep coral reefs.',
          'A few kinds of small spider crabs with rounder shells.',
          'Young crabs before they grow shells.',
          'Giant red ocean crabs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכמה מינים של סרטני עכביש קטנים בעלי שריון עגול יותר יכולים ללכת קדימה.'
      }
    ]
  },
  {
    id: 'story_081',
    titleHe: 'אוטובוס סולארי על גלגלים במוזיאון המדע',
    instructionHe: 'קרא על הדגם המיוחד שבנו התלמידים וענה.',
    categoryHe: 'מדע וטכנולוגיה',
    level: 'BASIC',
    sentences: [
      'For the national science competition in Haifa, four sixth graders designed a miniature toy car powered only by sunlight.',
      'Instead of using heavy batteries, they glued a flat blue solar cell onto the cardboard roof.',
      'Two thin wires carried electricity from the solar cell directly to a tiny electric motor on the back wheels.',
      'During the indoor practice, the car barely moved under the dim classroom ceiling lights.',
      'However, as soon as the team rolled it onto the sunny courtyard track, the little car zoomed across the finish line in four seconds.'
    ],
    wordBank: [
      { en: 'miniature', he: 'זעיר / מיניאטורי' },
      { en: 'solar cell', he: 'תא סולארי' },
      { en: 'motor', he: 'מנוע' },
      { en: 'zoomed', he: 'טס / דהר' }
    ],
    questions: [
      {
        id: 'q_081_1',
        promptEn: 'What powered the students\' miniature car?',
        options: [
          'Two AA batteries.',
          'A flat blue solar cell on the roof.',
          'A rubber band twisted around the wheels.',
          'Wind blowing from a classroom fan.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שהמכונית הופעלה רק מאור השמש בעזרת תא סולארי כחול ושטוח על הגג.'
      },
      {
        id: 'q_081_2',
        promptEn: 'Why did the car barely move inside the classroom?',
        options: [
          'The cardboard wheels were too heavy.',
          'The classroom ceiling lights were too dim.',
          'One wire came disconnected.',
          'The floor was covered with carpet.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שמתחת לאורות הכיתה העמומים המכונית בקושי זזה.'
      },
      {
        id: 'q_081_3',
        promptEn: 'How long did the car take to cross the sunny courtyard finish line?',
        options: [
          'Four seconds.',
          'Ten seconds.',
          'Half a minute.',
          'Two minutes.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבחצר שטופת השמש המכונית חצתה את קו הסיום בארבע שניות.'
      }
    ]
  },
  {
    id: 'story_082',
    titleHe: 'מחברת הציורים של הנחל',
    instructionHe: 'קרא על השינוי בשמורת הטבע וענה.',
    categoryHe: 'טבע ואמנות',
    level: 'INTERMEDIATE',
    sentences: [
      'Every spring, park ranger Alon leads school groups along the clear pools of Nahal Snir in northern Israel.',
      'Previously, students rushed past colorful dragonflies and river turtles just to reach the end of the trail first.',
      'This year, Alon handed every hiker a small blank pocket sketchbook and a short wooden pencil at the gate.',
      'At three quiet stops beside the water, students spent five minutes sketching a leaf, a bird, or ripples in the stream.',
      'Slowing down to draw helped the hikers notice tiny frogs and kingfishers they had never spotted on faster walks.'
    ],
    wordBank: [
      { en: 'park ranger', he: 'פקח שמורה' },
      { en: 'dragonflies', he: 'שפיריות' },
      { en: 'sketchbook', he: 'פנקס ציור' },
      { en: 'ripples', he: 'אדוות (במים)' },
      { en: 'kingfishers', he: 'שלדגים' }
    ],
    questions: [
      {
        id: 'q_082_1',
        promptEn: 'What problem did ranger Alon notice on previous school hikes?',
        options: [
          'Students threw trash into the pools.',
          'Students rushed through the trail without noticing wildlife.',
          'Students forgot to wear hiking shoes.',
          'The trail was too muddy in spring.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שבעבר התלמידים מיהרו לעקוף שפיריות וצבים רק כדי להגיע ראשונים לסוף המסלול.'
      },
      {
        id: 'q_082_2',
        promptEn: 'What did Alon give each hiker at the gate this year?',
        options: [
          'A camera and a hat.',
          'A small pocket sketchbook and a wooden pencil.',
          'A map of northern Israel.',
          'Binoculars for spotting birds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שאלון חילק לכל מטייל פנקס ציור קטן לכיס ועיפרון עץ קצר.'
      },
      {
        id: 'q_082_3',
        promptEn: 'How did drawing stops change the students\' hike?',
        options: [
          'They got too tired to finish the trail.',
          'They noticed tiny frogs and kingfishers they had missed before.',
          'They lost their pencils in the water.',
          'They finished the walk in half the time.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שההאטה לצורך הציור עזרה למטיילים להבחין בצפרדעים זעירות ובשלדגים.'
      }
    ]
  },
  {
    id: 'story_083',
    titleHe: 'מדוע לחם תופח בתנור?',
    instructionHe: 'קרא על הכימיה הפשוטה של האפייה וענה.',
    categoryHe: 'אוכל ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Before baking soft Friday challah, a baker mixes flour, warm water, a pinch of sugar, and tiny living grains called yeast.',
      'Even though dry yeast looks like ordinary sand inside a packet, adding warm water wakes the microscopic organisms up.',
      'As the yeast feeds on natural sugars in the dough, it releases thousands of tiny bubbles of carbon dioxide gas.',
      'Stretchy flour proteins trap those gas bubbles inside the dough, causing the ball of dough to double in size within an hour.',
      'In the hot oven, the bubbles expand one last time before the crust bakes firm, leaving soft airy pockets inside every slice.'
    ],
    wordBank: [
      { en: 'yeast', he: 'שמרים' },
      { en: 'dough', he: 'בצק' },
      { en: 'carbon dioxide', he: 'פחמן דו-חמצני' },
      { en: 'stretchy', he: 'גמיש / נמתח' },
      { en: 'crust', he: 'קרום (הלחם)' }
    ],
    questions: [
      {
        id: 'q_083_1',
        promptEn: 'What wakes up dry yeast when making bread dough?',
        options: [
          'Mixing it with cold butter.',
          'Adding warm water.',
          'Putting the bowl in the oven.',
          'Adding salt and sesame seeds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהוספת מים חמימים מעירה את האורגניזמים המיקרוסקופיים שבשמרים.'
      },
      {
        id: 'q_083_2',
        promptEn: 'What causes the ball of dough to double in size?',
        options: [
          'The flour absorbs air from the window.',
          'Yeast feeds on sugar and releases trapped gas bubbles.',
          'Warm water turns into ice crystals.',
          'Baking soda melts inside the pan.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהשמרים ניזונים מסוכר ומשחררים בועות גז שנלכדות בבצק הגמיש.'
      },
      {
        id: 'q_083_3',
        promptEn: 'What creates the soft airy pockets inside a baked slice of challah?',
        options: [
          'Cutting the dough with a fork.',
          'Gas bubbles expanding in the oven before the crust bakes firm.',
          'Spraying cold water inside the oven.',
          'Kneading the bread after baking.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שבתנור החם הבועות מתרחבות בפעם האחרונה לפני שהקרום מתקשה.'
      }
    ]
  },
  {
    id: 'story_084',
    titleHe: 'אלוף ההכתבה של הדרך לבית הספר',
    instructionHe: 'קרא על השיטה של נעם ללמוד מילים חדשות וענה.',
    categoryHe: 'למידה ובית ספר',
    level: 'BASIC',
    sentences: [
      'Noam used to dread Friday English spelling quizzes because studying long word lists at his desk felt boring.',
      'His older cousin suggested turning the fifteen-minute morning walk to school into a fun memory game.',
      'Each morning, Noam taped five target words onto the back of his plastic water bottle sleeve.',
      'While waiting at crosswalks, he spelled one word forward and tried to invent a funny short sentence using it.',
      'By the end of the term, Noam earned full marks on four quizzes in a row without spending extra hours indoors.'
    ],
    wordBank: [
      { en: 'dread', he: 'לחשוש מ-' },
      { en: 'quizzes', he: 'בחנים' },
      { en: 'sleeve', he: 'כיסוי / שרוול' },
      { en: 'crosswalks', he: 'מעברי חצייה' },
      { en: 'full marks', he: 'ציון מלא (100)' }
    ],
    questions: [
      {
        id: 'q_084_1',
        promptEn: 'Why did Noam dislike studying for English spelling quizzes at first?',
        options: [
          'His teacher gave too many words.',
          'Sitting at his desk reading long lists felt boring.',
          'He lost his English notebook.',
          'His cousin refused to help him.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שלמידת רשימות ארוכות ליד השולחן הרגישה משעממת עבור נעם.'
      },
      {
        id: 'q_084_2',
        promptEn: 'Where did Noam put his five target words each morning?',
        options: [
          'Inside his left shoe.',
          'On the back of his water bottle sleeve.',
          'On his classroom desk.',
          'On the kitchen fridge.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שנעם הדביק חמש מילים על גב כיסוי בקבוק המים שלו.'
      },
      {
        id: 'q_084_3',
        promptEn: 'When did Noam practice spelling the words?',
        options: [
          'Right before going to sleep.',
          'While waiting at crosswalks on his walk to school.',
          'During gym class.',
          'On bus rides to the mall.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבעת ההמתנה במעברי חצייה הוא איית מילה והמציא איתה משפט מצחיק.'
      }
    ]
  },
  {
    id: 'story_085',
    titleHe: 'מדוע הים התיכון מלוח יותר בחלק מהמקומות?',
    instructionHe: 'קרא את הקטע הגאוגרפי על הים התיכון וענה.',
    categoryHe: 'גאוגרפיה ומדע',
    level: 'ADVANCED',
    sentences: [
      'Anyone who swims off the coast of Tel Aviv and later swims in the Atlantic Ocean may notice that Mediterranean water makes floating slightly easier.',
      'The Mediterranean Sea is almost completely surrounded by warm land, with only one narrow opening to the Atlantic near Spain.',
      'Under strong sunshine along the eastern coast, huge amounts of surface water evaporate into the sky every summer.',
      'When fresh water evaporates, the salt stays behind in the sea, making the remaining water saltier and denser.',
      'Because denser salty water pushes upward more strongly against a swimmer\'s body, you float higher without kicking as hard.'
    ],
    wordBank: [
      { en: 'surrounded', he: 'מוקף' },
      { en: 'narrow opening', he: 'פתח צר' },
      { en: 'denser', he: 'צפוף יותר' },
      { en: 'remaining', he: 'שנותר' }
    ],
    questions: [
      {
        id: 'q_085_1',
        promptEn: 'Why is the Mediterranean Sea saltier than the Atlantic Ocean?',
        options: [
          'Salt mines under Spain leak into the water.',
          'Warm sun evaporates surface water, leaving the salt behind.',
          'No rivers flow into the sea.',
          'Large waves crush salt rocks on beaches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2, 3],
        explanationHe: 'במשפטים 2–4 מוסבר שהים מוקף ביבשה חמה, מים מתוקים רבים מתאדים בשמש והמלח נשאר מאחור.'
      },
      {
        id: 'q_085_2',
        promptEn: 'Where is the narrow opening connecting the Mediterranean to the Atlantic?',
        options: [
          'Near Italy.',
          'Near Spain.',
          'Near Cyprus.',
          'Near Greece.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שיש פתח צר אחד לאוקיינוס האטלנטי ליד ספרד.'
      },
      {
        id: 'q_085_3',
        promptEn: 'How does saltier water affect a swimmer?',
        options: [
          'It makes swimming much slower.',
          'It makes floating easier without kicking as hard.',
          'It makes the water feel colder.',
          'It causes waves to disappear.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 4],
        explanationHe: 'במשפטים 1 ו-5 כתוב שמים מלוחים וצפופים יותר דוחפים כלפי מעלה, וכך קל יותר לצוף.'
      }
    ]
  },
  {
    id: 'story_086',
    titleHe: 'תיבת המוזיקה של סבא אברהם',
    instructionHe: 'קרא על השיפוץ המרגש של איתן וסבו וענה.',
    categoryHe: 'משפחה ומסורת',
    level: 'BASIC',
    sentences: [
      'On a high shelf in Grandfather Avraham\'s study sat a carved wooden music box shaped like a tiny grand piano.',
      'It had been silent for twenty years because the metal winding key was stuck with old dust.',
      'Eitan carefully blew away the dust with a soft paintbrush and added one tiny drop of sewing-machine oil to the gear.',
      'When he slowly turned the silver key underneath, the little brass drum began spinning and chimed a gentle lullaby.',
      'Grandfather Avraham closed his eyes and smiled, remembering how his mother used to play that same tune in Warsaw.'
    ],
    wordBank: [
      { en: 'carved', he: 'מגולף' },
      { en: 'winding key', he: 'מפתח מתיחה' },
      { en: 'gear', he: 'גלגל שיניים' },
      { en: 'chimed', he: 'צילצל / השמיע מנגינה' },
      { en: 'lullaby', he: 'שיר ערש' }
    ],
    questions: [
      {
        id: 'q_086_1',
        promptEn: 'Why had the wooden music box been silent for twenty years?',
        options: [
          'Its wooden lid was broken.',
          'The winding key was stuck with old dust.',
          'Grandfather lost the silver key.',
          'The piano strings were missing.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמפתח המתיחה ממתכת היה תקוע בגלל אבק ישן.'
      },
      {
        id: 'q_086_2',
        promptEn: 'How did Eitan fix the music box?',
        options: [
          'He replaced the brass drum.',
          'He brushed away the dust and added a drop of oil.',
          'He washed it in warm soapy water.',
          'He put new batteries inside.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שאיתן ניקה את האבק במכחול רך והוסיף טיפת שמן למנגנון.'
      },
      {
        id: 'q_086_3',
        promptEn: 'Why did the melody make Grandfather Avraham smile?',
        options: [
          'It was his favorite movie song.',
          'It reminded him of his mother playing that tune in Warsaw.',
          'He wanted to sell the box at an antique fair.',
          'It was Eitan\'s birthday song.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהמנגינה הזכירה לסבא אברהם את אמו שניגנה את אותו שיר בוורשה.'
      }
    ]
  },
  {
    id: 'story_087',
    titleHe: 'כיצד דולפינים קוראים זה לזה בשם?',
    instructionHe: 'קרא על התקשורת החכמה באוקיינוס וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Marine biologists studying wild bottlenose dolphins noticed that every dolphin creates its own special whistle sound during its first year of life.',
      'This unique melody—called a signature whistle—works almost exactly like a human first name.',
      'Unlike many animals that only send general alarm cries, dolphins remember the signature whistles of family members for decades.',
      'When two separate pods meet in deep ocean water, individuals whistle their own names back and forth as friendly greetings.',
      'Researchers even observed mothers calling their calves\' specific whistles when the young dolphins swam too far away.'
    ],
    wordBank: [
      { en: 'marine biologists', he: 'ביולוגים ימיים' },
      { en: 'signature', he: 'חתימה / מזהה אישי' },
      { en: 'decades', he: 'עשרות שנים' },
      { en: 'pods', he: 'להקות (של דולפינים)' },
      { en: 'calves', he: 'גורים (של דולפין/לווייתן)' }
    ],
    questions: [
      {
        id: 'q_087_1',
        promptEn: 'When does a bottlenose dolphin create its signature whistle?',
        options: [
          'Only when it becomes an adult.',
          'During its first year of life.',
          'Right before migrating north.',
          'After meeting another pod.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שכל דולפין יוצר שריקה ייחודית משלו במהלך שנת חייו הראשונה.'
      },
      {
        id: 'q_087_2',
        promptEn: 'How do dolphins greet each other when two pods meet?',
        options: [
          'They jump high out of the waves together.',
          'They whistle their own "names" back and forth.',
          'They tap tails on the water surface.',
          'They swim in silent circles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שכאשר שתי להקות נפגשות, הפרטים שורקים זה לזה את שמותיהם כברכת שלום.'
      },
      {
        id: 'q_087_3',
        promptEn: 'How long can dolphins remember the whistles of family members?',
        options: [
          'For several days.',
          'For one winter.',
          'For decades.',
          'Only while swimming in the same pod.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שדולפינים זוכרים את השריקות המזהות של בני משפחתם במשך עשרות שנים.'
      }
    ]
  },
  {
    id: 'story_088',
    titleHe: 'ארגז החול שהפך לשביל של עקבות',
    instructionHe: 'קרא על חוקרי הטבע הצעירים בעמק החולה וענה.',
    categoryHe: 'טבע ובעלי חיים',
    level: 'BASIC',
    sentences: [
      'Many wild animals in Israel—like foxes, porcupines, and badgers—only come out to look for food after midnight.',
      'Students visiting a nature camp near the Hula Valley wanted to know which shy creatures passed near their tents at night.',
      'Before sunset, their guide raked a smooth two-meter strip of soft sand across a forest path.',
      'The next morning, the kids woke up early and spotted sharp fox paw prints and long, dragged porcupine quill marks.',
      'By comparing the prints with a wildlife field guide, the students mapped four different night visitors without disturbing a single animal.'
    ],
    wordBank: [
      { en: 'porcupines', he: 'דורבנים' },
      { en: 'badgers', he: 'גיריות' },
      { en: 'raked', he: 'גרף (במגרפה)' },
      { en: 'quill', he: 'קוץ (של דורבן)' },
      { en: 'field guide', he: 'מגדיר שדה' }
    ],
    questions: [
      {
        id: 'q_088_1',
        promptEn: 'Why is it difficult for campers to see foxes and badgers during the day?',
        options: [
          'They stay near snowy mountains.',
          'They usually come out to search for food after midnight.',
          'They hide inside deep rivers.',
          'They are afraid of sunny weather.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבעלי חיים רבים כמו שועלים, דורבנים וגיריות יוצאים לחפש מזון רק אחרי חצות.'
      },
      {
        id: 'q_088_2',
        promptEn: 'How did the students discover which animals walked near their tents?',
        options: [
          'They stayed awake with flashlights all night.',
          'They raked a smooth strip of sand and checked the footprints in the morning.',
          'They hung cameras on every tree.',
          'They left carrots beside the tents.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שהמדריך יישר רצועת חול רך ובבוקר התלמידים זיהו עליה עקבות.'
      },
      {
        id: 'q_088_3',
        promptEn: 'How many different night visitors did the students identify?',
        options: [
          'Two visitors.',
          'Four visitors.',
          'Seven visitors.',
          'Ten visitors.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהתלמידים מיפו ארבעה מבקרי לילה שונים.'
      }
    ]
  },
  {
    id: 'story_089',
    titleHe: 'מדוע ספורטאים חובשים משקפי שחייה כהים בחוץ?',
    instructionHe: 'קרא על הציוד של שחייני הים הפתוח וענה.',
    categoryHe: 'ספורט וטכנולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'When swimmers compete in indoor pools, they usually wear clear or light-blue goggles so they can see the black lines underwater.',
      'Open-water swimmers racing along Mediterranean beaches face a very different problem: blinding morning sun reflecting off ocean waves.',
      'That is why outdoor athletes choose mirrored or dark-tinted goggles that work just like sunglasses in the water.',
      'Even better, anti-fog coatings on the inside of the lenses prevent warm breath from clouding the swimmer\'s view.',
      'Seeing buoys clearly from two hundred meters away helps open-water racers swim straight lines instead of wasting energy swimming in curves.'
    ],
    wordBank: [
      { en: 'goggles', he: 'משקפת שחייה' },
      { en: 'blinding', he: 'מסנוור' },
      { en: 'mirrored', he: 'מראה / מוחזר אור' },
      { en: 'anti-fog', he: 'מונע אדים' },
      { en: 'buoys', he: 'מצופים' }
    ],
    questions: [
      {
        id: 'q_089_1',
        promptEn: 'Why do indoor pool swimmers usually prefer clear or light-blue goggles?',
        options: [
          'They are cheaper than dark goggles.',
          'They help swimmers see the black lines underwater.',
          'Indoor pools ban mirrored lenses.',
          'They keep water warmer around the eyes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבבריכות מקורות מעדיפים משקפת שקופה או תכלת כדי לראות את הקווים השחורים מתחת למים.'
      },
      {
        id: 'q_089_2',
        promptEn: 'What problem do open-water swimmers face on sunny beaches?',
        options: [
          'Waves push their caps off.',
          'Bright sun reflects off the waves into their eyes.',
          'Fish swim near the buoys.',
          'Pool walls are hard to spot.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין ששחייני מים פתוחים מתמודדים עם שמש מסנוורת המשתקפת מהגלים.'
      },
      {
        id: 'q_089_3',
        promptEn: 'Why is it important for open-water racers to spot buoys clearly?',
        options: [
          'So they know when to stop for water.',
          'So they swim straight lines and do not waste energy.',
          'To count how many swimmers are ahead.',
          'To avoid stepping on sharp rocks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שראיית המצופים עוזרת לשחות בקו ישר ולא לבזבז אנרגיה בסיבובים.'
      }
    ]
  },
  {
    id: 'story_090',
    titleHe: 'מכונת הכתיבה שבחדר הסופר',
    instructionHe: 'קרא על הביקור של ליהיא אצל סופר ילדים וענה.',
    categoryHe: 'ספרות ויצירה',
    level: 'BASIC',
    sentences: [
      'When Lihi\'s class visited a children\'s author in his quiet Zichron Yaakov studio, she expected to see only sleek laptops.',
      'Instead, right in the center of his wooden desk sat a heavy black metal typewriter from the 1960s.',
      'The author explained that when he writes the first draft of a new chapter, the internet on his computer tempts him to check messages.',
      'On the old typewriter, there are no pop-up alerts—only crisp black letters stamped onto white paper with every click.',
      'Lihi tried typing her own name on the keys and laughed at the joyful "DING!" bell at the end of the line.'
    ],
    wordBank: [
      { en: 'sleek', he: 'דק ומודרני' },
      { en: 'typewriter', he: 'מכונת כתיבה' },
      { en: 'first draft', he: 'טיוטה ראשונה' },
      { en: 'tempts', he: 'מפתה' },
      { en: 'pop-up alerts', he: 'התראות קופצות' }
    ],
    questions: [
      {
        id: 'q_090_1',
        promptEn: 'What surprised Lihi on the author\'s wooden desk?',
        options: [
          'Three giant television screens.',
          'A heavy black typewriter from the 1960s.',
          'Hundreds of unfinished comic books.',
          'A collection of antique clocks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעל שולחן העץ עמדה מכונת כתיבה כבדה ושחורה משנות ה-60.'
      },
      {
        id: 'q_090_2',
        promptEn: 'Why does the author prefer typing first drafts on the typewriter?',
        options: [
          'Paper ink lasts longer than digital files.',
          'There is no internet or pop-up alerts to distract him.',
          'His laptop keyboard is broken.',
          'He likes the smell of black ink.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 הסופר מסביר שהאינטרנט במחשב מפתה אותו לבדוק הודעות, ואילו במכונת הכתיבה אין התראות קופצות.'
      },
      {
        id: 'q_090_3',
        promptEn: 'What made Lihi laugh when she tried the typewriter?',
        options: [
          'The paper flew off the desk.',
          'The joyful "DING!" bell at the end of the line.',
          'She accidentally typed backward.',
          'The black ink stained her thumb.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שליהיא צחקה מצליל ה-"DING!" של הפעמון בסוף השורה.'
      }
    ]
  },
  {
    id: 'story_091',
    titleHe: 'מדוע ספינות קדומות ניווטו לפי הכוכבים?',
    instructionHe: 'קרא על כוכב הצפון וניווט ימי וענה.',
    categoryHe: 'היסטוריה ואסטרונומיה',
    level: 'INTERMEDIATE',
    sentences: [
      'Thousands of years ago, brave sailors crossed open seas without digital maps, compasses, or radio signals.',
      'During sunny days, they watched the rising and setting sun to guess whether they were heading east or west.',
      'At night, mariners searched the northern sky for Polaris—the North Star—because it appears to stay motionless while other stars circle around it.',
      'By holding a wooden measuring stick at arm\'s length between the horizon and Polaris, captains could estimate how far north they had sailed.',
      'This ancient star-measuring skill allowed explorers to cross vast oceans safely and return to their home ports.'
    ],
    wordBank: [
      { en: 'mariners', he: 'ימאים' },
      { en: 'motionless', he: 'ללא תנועה' },
      { en: 'horizon', he: 'אופק' },
      { en: 'estimate', he: 'להעריך / לאמוד' },
      { en: 'vast', he: 'עצום / רחב ידיים' }
    ],
    questions: [
      {
        id: 'q_091_1',
        promptEn: 'How did ancient sailors guess east and west during the day?',
        options: [
          'By watching ocean currents.',
          'By watching the rising and setting sun.',
          'By checking the direction of seagulls.',
          'By measuring water temperature.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שביום הם עקבו אחר זריחת השמש ושקיעתה כדי לשער את כיוון מזרח ומערב.'
      },
      {
        id: 'q_091_2',
        promptEn: 'Why was Polaris (the North Star) so useful at night?',
        options: [
          'It was brighter than the full moon.',
          'It appeared to stay in one steady spot while other stars circled.',
          'It shone directly above every harbor.',
          'It turned red when storms approached.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכוכב הצפון נראה עומד במקום אחד קבוע בעוד שאר הכוכבים חגים סביבו.'
      },
      {
        id: 'q_091_3',
        promptEn: 'What did captains use to estimate how far north they had sailed?',
        options: [
          'A wooden measuring stick held toward the horizon and Polaris.',
          'A long rope dropped to the sea floor.',
          'A glass hourglass on the deck.',
          'A copper bell tied to the sail.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם החזיקו מקל מדידה מעץ בין האופק לכוכב הצפון כדי להעריך את המיקום.'
      }
    ]
  },
  {
    id: 'story_092',
    titleHe: 'פינת ההשאלה של כלי הנגינה',
    instructionHe: 'קרא על היוזמה המוזיקלית בעיר וענה.',
    categoryHe: 'מוזיקה וקהילה',
    level: 'BASIC',
    sentences: [
      'Many children dream of learning to play a guitar, flute, or violin, yet buying a brand-new instrument can be expensive for families.',
      'Last autumn, the municipal library in Rehovot opened a special "Music Shelf" right beside the children\'s book section.',
      'Local residents donated gently used recorders, ukuleles, drums, and violins that had been sitting silently in closets.',
      'Every instrument was cleaned and tuned by a volunteer repairman before joining the collection.',
      'Now any student with a library card can borrow an instrument for two months to test whether they enjoy practicing music.'
    ],
    wordBank: [
      { en: 'municipal', he: 'עירוני' },
      { en: 'donated', he: 'תרמו' },
      { en: 'recorders', he: 'חליליות' },
      { en: 'tuned', he: 'כוונו (כלי נגינה)' },
      { en: 'borrow', he: 'לשאול' }
    ],
    questions: [
      {
        id: 'q_092_1',
        promptEn: 'Why did the Rehovot library open a "Music Shelf"?',
        options: [
          'Music books were out of stock.',
          'Buying new instruments can be expensive for families.',
          'Students needed louder drums for sports games.',
          'The city closed all music shops.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שקניית כלי נגינה חדש עלולה להיות יקרה, ולכן הספרייה פתחה מדף השאלת כלים.'
      },
      {
        id: 'q_092_2',
        promptEn: 'Who prepared the donated instruments before lending them out?',
        options: [
          'The library security guard.',
          'A volunteer repairman who cleaned and tuned them.',
          'Sixth-grade music students.',
          'The mayor\'s office staff.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שמתקן כלי נגינה מתנדב ניקה וכיוון כל כלי לפני שהצטרף לאוסף.'
      },
      {
        id: 'q_092_3',
        promptEn: 'How long can a student borrow an instrument with a library card?',
        options: [
          'For one weekend.',
          'For two weeks.',
          'For two months.',
          'For one full school year.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שכל תלמיד יכול לשאול כלי לחודשיים כדי לבדוק אם הוא נהנה לנגן.'
      }
    ]
  },
  {
    id: 'story_093',
    titleHe: 'מדוע לעלי הלוטוס לא נדבק בוץ?',
    instructionHe: 'קרא על הפלא המיקרוסקופי בטבע וענה.',
    categoryHe: 'טבע וטכנולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Although the lotus flower grows in muddy pond water, its broad green leaves always look spotless and sparkling clean.',
      'For centuries, people wondered why muddy water never stained a lotus petal.',
      'Under an electron microscope, scientists discovered that the leaf surface is not smooth—it is covered with millions of tiny waxy bumps.',
      'When a raindrop lands on those microscopic bumps, it cannot flatten out and instead rolls off as a tight round bead.',
      'As the water droplets roll down the leaf, they pick up dust and mud particles with them, inspiring modern waterproof paints and stain-free fabrics.'
    ],
    wordBank: [
      { en: 'muddy', he: 'בוצי' },
      { en: 'spotless', he: 'נקי ללא רבב' },
      { en: 'waxy bumps', he: 'בליטות שעוותיות' },
      { en: 'bead', he: 'חרוז / טיפה עגולה' },
      { en: 'stain-free', he: 'דוחה כתמים' }
    ],
    questions: [
      {
        id: 'q_093_1',
        promptEn: 'What does a lotus leaf look like under an electron microscope?',
        options: [
          'Like a flat sheet of glass.',
          'Covered with millions of tiny waxy bumps.',
          'Full of deep holes for storing mud.',
          'Covered with soft green hair.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שמתחת למיקרוסקופ אלקטרוני פני העלה מכוסים במיליוני בליטות שעוותיות זעירות.'
      },
      {
        id: 'q_093_2',
        promptEn: 'How do raindrops clean the lotus leaf?',
        options: [
          'They soak into the leaf and wash it from inside.',
          'They roll off as round beads, picking up dust and mud along the way.',
          'They evaporate instantly in the sun.',
          'They freeze into clean ice sheets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שטיפות המים מתגלגלות כחרוזים עגולים ואוספות איתן את חלקיקי האבק והבוץ.'
      },
      {
        id: 'q_093_3',
        promptEn: 'What human inventions were inspired by the lotus leaf?',
        options: [
          'Faster speedboats and underwater cameras.',
          'Waterproof paints and stain-free fabrics.',
          'Brighter microscopes and garden hoses.',
          'Solar panels and glass windows.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהתופעה נתנה השראה לצבעים עמידים במים ולבדים דוחי כתמים.'
      }
    ]
  },
  {
    id: 'story_094',
    titleHe: 'ארוחת הבוקר של קבוצת האופניים',
    instructionHe: 'קרא על רכיבת השבת בצפון וענה על השאלות.',
    categoryHe: 'ספורט וטיולים',
    level: 'BASIC',
    sentences: [
      'Every Saturday at sunrise, Maya and her parents meet eight neighbors for a fifteen-kilometer bike ride along the Jordan River.',
      'Before clipping on their helmets, everyone checks tire pressure, brakes, and full water bottles.',
      'Halfway through the route, the cyclists stop beneath a giant eucalyptus tree to rest their legs.',
      'Maya\'s father opens a cooler bag filled with cold watermelon cubes, dates, and crunchy almonds for quick energy.',
      'After riding smoothly back to the parking area by nine o\'clock, the riders still have the entire weekend ahead of them.'
    ],
    wordBank: [
      { en: 'sunrise', he: 'זריחה' },
      { en: 'tire pressure', he: 'לחץ אוויר בצמיגים' },
      { en: 'route', he: 'מסלול' },
      { en: 'dates', he: 'תמרים' },
      { en: 'almonds', he: 'שקדים' }
    ],
    questions: [
      {
        id: 'q_094_1',
        promptEn: 'How long is the Saturday morning bike ride?',
        options: [
          'Five kilometers.',
          'Ten kilometers.',
          'Fifteen kilometers.',
          'Thirty kilometers.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהרכיבה היא למרחק של חמישה-עשר קילומטרים.'
      },
      {
        id: 'q_094_2',
        promptEn: 'What safety steps do the riders check before starting?',
        options: [
          'Tire pressure, brakes, and full water bottles.',
          'Chain locks and bicycle bells.',
          'Raincoats and flashlights.',
          'Maps and sunglasses.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שכולם בודקים לחץ אוויר, בלמים ובקבוקי מים מלאים.'
      },
      {
        id: 'q_094_3',
        promptEn: 'What snacks does Maya\'s father bring for quick energy?',
        options: [
          'Sandwiches and hot coffee.',
          'Cold watermelon cubes, dates, and almonds.',
          'Chocolate cake and orange juice.',
          'Bananas and salted crackers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שאבא של מאיה מוציא קוביות אבטיח קר, תמרים ושקדים פריכים.'
      }
    ]
  },
  {
    id: 'story_095',
    titleHe: 'מדוע ספירת הקלוריות של צלחת קטנה עובדת?',
    instructionHe: 'קרא על הטריק הפסיכולוגי של הצלחת וענה.',
    categoryHe: 'מדע והתנהגות',
    level: 'INTERMEDIATE',
    sentences: [
      'Food scientists noticed an interesting optical illusion in home kitchens and cafeterias around the world.',
      'When you place the exact same scoop of rice onto a giant dinner plate, the portion looks tiny and leaves your eyes feeling hungry.',
      'When you serve that exact same scoop on a smaller salad plate, the plate looks generously full from edge to edge.',
      'In one university test, guests who used wide bowls served themselves thirty percent more cereal than guests given medium bowls.',
      'Because our brains judge fullness partly by how full our plate looks, smaller dishes help people enjoy meals without wasting leftover food.'
    ],
    wordBank: [
      { en: 'optical illusion', he: 'אשליה אופטית' },
      { en: 'portion', he: 'מנה' },
      { en: 'generously', he: 'בנדיבות' },
      { en: 'judge', he: 'לשפוט / להעריך' }
    ],
    questions: [
      {
        id: 'q_095_1',
        promptEn: 'How does the same scoop of rice look on a giant dinner plate?',
        options: [
          'It looks bigger than usual.',
          'It looks tiny and leaves the eyes feeling hungry.',
          'It spills over the edge.',
          'It cools down twice as fast.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעל צלחת גדולה המנה נראית זעירה וגורמת לעיניים להרגיש רעבות.'
      },
      {
        id: 'q_095_2',
        promptEn: 'What happened in the university cereal bowl test?',
        options: [
          'Guests with wide bowls served themselves thirty percent more.',
          'Everyone ate the exact same amount.',
          'Guests with medium bowls asked for seconds.',
          'Nobody finished their breakfast.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שאורחים שהשתמשו בקערות רחבות לקחו שלושים אחוז יותר דגני בוקר.'
      },
      {
        id: 'q_095_3',
        promptEn: 'What practical benefit do smaller dishes provide?',
        options: [
          'They fit more easily in dishwashers.',
          'They help people feel satisfied and waste less leftover food.',
          'They keep soup hotter for longer.',
          'They make vegetables taste sweeter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכלים קטנים יותר עוזרים ליהנות מהארוחה בלי לבזבז שאריות מזון.'
      }
    ]
  },
  {
    id: 'story_096',
    titleHe: 'היונה והשעון של גן העיר',
    instructionHe: 'קרא על השינוי בלוח הזמנים של העירייה וענה.',
    categoryHe: 'סיפורים עירוניים',
    level: 'BASIC',
    sentences: [
      'Above the historic clock tower in Safed, a brass bell used to ring loudly every quarter hour from morning until night.',
      'Recently, two rare kestrel falcons built a neat nest inside a shaded corner right behind the giant clock face.',
      'Wildlife volunteers worried that the loud midday bells might frighten the mother bird away from her four spotted eggs.',
      'To protect the falcon family, the municipality gently turned off the chiming hammer for six weeks until the chicks grew feathers.',
      'Once the young kestrels learned to fly safely over the Galilee hills, the historic clock bell rang out proudly once more.'
    ],
    wordBank: [
      { en: 'brass bell', he: 'פעמון פליז' },
      { en: 'kestrel falcons', he: 'בזים מצויים' },
      { en: 'spotted', he: 'מנוקד' },
      { en: 'chicks', he: 'גוזלים' }
    ],
    questions: [
      {
        id: 'q_096_1',
        promptEn: 'Where did the kestrel falcons build their nest?',
        options: [
          'On top of a tall pine tree.',
          'In a shaded corner right behind the giant clock face.',
          'Inside the mayor\'s balcony.',
          'Under a wooden bridge.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהבזים בנו קן בפינה מוצלת ממש מאחורי לוח השעון הענק.'
      },
      {
        id: 'q_096_2',
        promptEn: 'How did the municipality protect the falcon family?',
        options: [
          'By moving the nest to a zoo.',
          'By turning off the chiming bell for six weeks.',
          'By feeding the mother bird every afternoon.',
          'By painting the clock tower white.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהעירייה השתיקה את פטיש הפעמון לשישה שבועות עד שהגוזלים גידלו נוצות.'
      },
      {
        id: 'q_096_3',
        promptEn: 'When did the clock bell start ringing again?',
        options: [
          'After the winter rains stopped.',
          'Once the young kestrels learned to fly safely.',
          'Two days after the eggs hatched.',
          'Only on national holidays.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שברגע שהבזים הצעירים למדו לעוף בבטחה, פעמון השעון צילצל שוב.'
      }
    ]
  },
  {
    id: 'story_097',
    titleHe: 'מדוע ספורטאי טניס שולחן שומעים את הכדור?',
    instructionHe: 'קרא על כישורי הריכוז בטניס שולחן וענה.',
    categoryHe: 'ספורט ומוח',
    level: 'INTERMEDIATE',
    sentences: [
      'During a fast table-tennis match, a tiny white plastic ball flies across the net at more than one hundred kilometers per hour.',
      'Because a player has only a split second to react, top champions do not rely solely on their eyes.',
      'They also listen closely to the sharp "ping" sound when the ball strikes the opponent\'s wooden paddle.',
      'A crisp, flat hit produces a loud snap, whereas a tricky spinning slice makes a softer brushing sound.',
      'By combining sight and sound, skilled players predict where the ball will bounce before it even crosses the center net.'
    ],
    wordBank: [
      { en: 'split second', he: 'שבריר שנייה' },
      { en: 'solely', he: 'בלבד / אך ורק' },
      { en: 'opponent', he: 'יריב' },
      { en: 'paddle', he: 'מחבט (פינג פונג)' },
      { en: 'predict', he: 'לחזות / לנחש מראש' }
    ],
    questions: [
      {
        id: 'q_097_1',
        promptEn: 'How fast can a table-tennis ball travel during a fast match?',
        options: [
          'About twenty kilometers per hour.',
          'Fifty kilometers per hour.',
          'More than one hundred kilometers per hour.',
          'Three hundred kilometers per hour.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהכדור טס מעל הרשת במהירות של יותר ממאה קילומטרים לשעה.'
      },
      {
        id: 'q_097_2',
        promptEn: 'What does a soft brushing sound tell a skilled player?',
        options: [
          'The ball is broken.',
          'The opponent hit a tricky spinning slice.',
          'The match is about to pause.',
          'The ball touched the net.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שמכה מסובבת משמיעה צליל שפשוף רך יותר.'
      },
      {
        id: 'q_097_3',
        promptEn: 'Why do top champions combine sight and sound?',
        options: [
          'To hear when the audience claps.',
          'To predict where the ball will bounce before it crosses the net.',
          'To distract the referee.',
          'To keep rhythm with background music.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהשילוב בין ראייה לשמיעה עוזר לשחקנים לחזות היכן הכדור יקפוץ.'
      }
    ]
  },
  {
    id: 'story_098',
    titleHe: 'מסע הנמלים בעקבות ריח מתוק',
    instructionHe: 'קרא על הדרך שבה נמלים מנווטות וענה.',
    categoryHe: 'חרקים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'When a single tiny ant discovers a drop of sweet honey on a kitchen counter, dozens of other ants soon march in a neat line straight to it.',
      'How do the other ants know the exact route without getting lost along the way?',
      'As the scout ant walks back to its nest, it leaves an invisible trail of scent droplets called pheromones along the floor.',
      'Each ant that follows the scent and finds food adds more scent on the return trip, making the chemical highway stronger.',
      'Once all the honey is gone, ants stop adding scent, the trail fades away in the air, and the busy line vanishes.'
    ],
    wordBank: [
      { en: 'march', he: 'לצעוד' },
      { en: 'scout', he: 'סייר / גשש' },
      { en: 'scent droplets', he: 'טיפות ריח' },
      { en: 'chemical highway', he: 'כביש כימי' },
      { en: 'vanishes', he: 'נעלם' }
    ],
    questions: [
      {
        id: 'q_098_1',
        promptEn: 'What does the scout ant leave behind on its way back to the nest?',
        options: [
          'Tiny crumbs of honey.',
          'An invisible trail of scent droplets called pheromones.',
          'Scratch marks on the wood.',
          'White sand grains.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שנמלת הסייר משאירה שביל בלתי נראה של טיפות ריח (פרומונים).'
      },
      {
        id: 'q_098_2',
        promptEn: 'How does the scent trail become stronger?',
        options: [
          'Sunlight heats up the floor.',
          'Each ant that finds food adds more scent on the return trip.',
          'Wind blows the smell from the nest.',
          'The queen ant walks to the kitchen.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שכל נמלה שמוצאת אוכל מוסיפה עוד ריח בדרכה חזרה וכך מחזקת את השביל.'
      },
      {
        id: 'q_098_3',
        promptEn: 'What happens once all the honey is gone?',
        options: [
          'Ants search under the refrigerator forever.',
          'Ants stop adding scent, the trail fades, and the line vanishes.',
          'They carry the empty dish away.',
          'They build a new nest in the kitchen.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכשנגמר הדבש, הנמלים מפסיקות להוסיף ריח, השביל מתפוגג והשורה נעלמת.'
      }
    ]
  },
  {
    id: 'story_099',
    titleHe: 'ספריית הצעצועים של המרכז הקהילתי',
    instructionHe: 'קרא על המרכז המיוחד לילדים וענה.',
    categoryHe: 'קהילה ומשחק',
    level: 'BASIC',
    sentences: [
      'Right next to the children\'s book room in Kiryat Ono, families can visit a bright room filled with puzzles, board games, and wooden train sets.',
      'Instead of buying new toys every month that soon gather dust in closets, parents can borrow two games at a time.',
      'Before any game goes back onto the shelf, volunteers quickly count the puzzle pieces and wipe the plastic blocks clean.',
      'Each box has a small checklist taped inside the lid so families know nothing is missing.',
      'Children love trying out new strategy games every fortnight while saving storage space at home.'
    ],
    wordBank: [
      { en: 'board games', he: 'משחקי קופסה' },
      { en: 'gather dust', he: 'לצבור אבק' },
      { en: 'wipe', he: 'לנגב' },
      { en: 'checklist', he: 'רשימת בדיקה' },
      { en: 'fortnight', he: 'שבועיים' }
    ],
    questions: [
      {
        id: 'q_099_1',
        promptEn: 'How many games can a family borrow at one time?',
        options: [
          'One game.',
          'Two games.',
          'Four games.',
          'As many as fit in a bag.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהורים יכולים לשאול שני משחקים בכל פעם.'
      },
      {
        id: 'q_099_2',
        promptEn: 'What do volunteers do before placing a returned game back on the shelf?',
        options: [
          'They paint the box again.',
          'They count the pieces and wipe the blocks clean.',
          'They wrap it in gift paper.',
          'They play one full round.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שמתנדבים סופרים את חלקי הפאזל ומנגבים את הקוביות.'
      },
      {
        id: 'q_099_3',
        promptEn: 'Why is a checklist taped inside each box lid?',
        options: [
          'To show the price of the game.',
          'So families know no pieces are missing.',
          'To teach children how to spell.',
          'To list who borrowed it last year.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שיש רשימת בדיקה כדי שמשפחות יידעו ששום חלק לא חסר.'
      }
    ]
  },
  {
    id: 'story_100',
    titleHe: 'הספר שהוצל בעזרת סבתא ואינטרנט',
    instructionHe: 'קרא על הספר העתיק שמצאה עלמה וענה.',
    categoryHe: 'משפחה והיסטוריה',
    level: 'INTERMEDIATE',
    sentences: [
      'While helping clean out her grandmother\'s attic in Haifa, Alma found a worn leather-bound recipe book from 1952.',
      'The ink on several pages had faded badly, and two pages near the back were partly torn.',
      'Alma worried that the fragile paper would crumble if everyone kept flipping through it in the kitchen.',
      'Over the weekend, she carefully photographed every single page in bright daylight and typed the recipes into a shared family document.',
      'She even printed two colorful spiral-bound copies for her aunts while placing the precious original book safely inside an acid-free box.'
    ],
    wordBank: [
      { en: 'attic', he: 'עליית גג' },
      { en: 'faded', he: 'דהה' },
      { en: 'fragile', he: 'שביר / עדין' },
      { en: 'precious', he: 'יקר ערך' }
    ],
    questions: [
      {
        id: 'q_100_1',
        promptEn: 'Where did Alma find the old 1952 recipe book?',
        options: [
          'At a used bookstore in Tel Aviv.',
          'In her grandmother\'s attic in Haifa.',
          'Inside a kitchen drawer.',
          'At her school library.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעלמה מצאה את הספר בעליית הגג של סבתה בחיפה.'
      },
      {
        id: 'q_100_2',
        promptEn: 'What worried Alma about using the old book directly in the kitchen?',
        options: [
          'The recipes were written in French.',
          'The fragile paper might crumble from flipping through it.',
          'Her aunts did not like cooking.',
          'The leather cover was too heavy.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שעלמה חששה שהנייר העדין יתפורר אם ימשיכו לדפדף בו במטבח.'
      },
      {
        id: 'q_100_3',
        promptEn: 'What did Alma do with the original 1952 book after copying the recipes?',
        options: [
          'She donated it to a museum.',
          'She stored it safely inside an acid-free box.',
          'She framed one torn page on the wall.',
          'She kept it on the kitchen counter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהיא שמרה את הספר המקורי בבטחה בתוך קופסה נטולת חומצה.'
      }
    ]
  }
];
