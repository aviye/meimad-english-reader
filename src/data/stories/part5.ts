import { Story } from '../../types/story';

export const STORIES_PART_5: Story[] = [
  {
    id: 'story_201',
    titleHe: 'מדוע ספינות קדומות חיברו עופרת או פליז לחבל?',
    instructionHe: 'קרא על מדידת העומק הימית בעבר וענה.',
    categoryHe: 'היסטוריה וים',
    level: 'INTERMEDIATE',
    sentences: [
      'Before electronic depth sensors existed, sailing captains entering an unfamiliar rocky bay faced the constant danger of running aground.',
      'To measure how deep the water was beneath the bow, a sailor stood near the front railing holding a long knotted rope tied to a heavy cone of lead.',
      'After tossing the lead weight forward into the waves, the sailor counted how many knots slipped through his wet fingers until the rope went slack on the seabed.',
      'Even cleverer, sailors pressed a tiny dab of soft beeswax into a hollow cup at the bottom of the lead weight.',
      'When hauled back up, stuck sand, broken shells, or dark mud on the wax told the captain exactly what kind of ocean floor lay below.'
    ],
    wordBank: [
      { en: 'running aground', he: 'עלייה על שרטון' },
      { en: 'knotted', he: 'עם קשרים' },
      { en: 'slack', he: 'רפוי' },
      { en: 'hauled', he: 'נמשך למעלה' }
    ],
    questions: [
      {
        id: 'q_201_1',
        promptEn: 'How did a sailor measure water depth using the knotted rope?',
        options: [
          'By timing how long the lead weight took to sink.',
          'By counting how many knots slipped through his fingers until the weight hit bottom.',
          'By listening to the splash sound.',
          'By checking how wet the rope looked.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהמלח ספר כמה קשרים החליקו בין אצבעותיו עד שהחבל נעשה רפוי על קרקעית הים.'
      },
      {
        id: 'q_201_2',
        promptEn: 'Why did sailors put soft beeswax inside the bottom of the lead weight?',
        options: [
          'To make the heavy weight sink faster.',
          'To pick up sand, shells, or mud from the ocean floor.',
          'To keep the rope from getting tangled.',
          'To mark the exact depth on the rope.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שנדבקו לשעווה חול, צדפים או בוץ, וכך רב-החובל ידע איזו קרקעית נמצאת למטה.'
      },
      {
        id: 'q_201_3',
        promptEn: 'When was this depth-measuring tool especially important?',
        options: [
          'When entering an unfamiliar rocky bay.',
          'When fishing in deep open ocean.',
          'During calm summer afternoons at harbor.',
          'When repairing torn sails.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהסכנה הייתה קיימת בעת כניסה למפרץ סלעי לא מוכר.'
      }
    ]
  },
  {
    id: 'story_202',
    titleHe: 'ארוחת הבוקר של קבוצת ההליכה המוקדמת',
    instructionHe: 'קרא על הקבוצה שצעדה בטיילת אשדוד וענה.',
    categoryHe: 'בריאות וקהילה',
    level: 'BASIC',
    sentences: [
      'Every Sunday and Thursday at six-thirty in the morning, fifteen neighbors in Ashdod meet beside the lighthouse sculpture for a brisk coastal walk.',
      'The group includes retired grandparents, busy office workers, and two high school runners recovering from ankle sprains.',
      'Nobody rushes ahead alone; instead, the walkers pair up to talk while breathing in fresh salty Mediterranean air.',
      'Halfway along the promenade, everyone stops for five minutes of gentle stretching facing the blue horizon.',
      'Walking together at sunrise helps neighbors stay active and makes waking up early feel surprisingly easy.'
    ],
    wordBank: [
      { en: 'sculpture', he: 'פסל' },
      { en: 'brisk', he: 'נמרץ / מהיר' },
      { en: 'sprains', he: 'נקעים (בקרסול)' },
      { en: 'promenade', he: 'טיילת' }
    ],
    questions: [
      {
        id: 'q_202_1',
        promptEn: 'How often do the Ashdod neighbors meet for their coastal walk?',
        options: [
          'Every Friday morning.',
          'Twice a week, on Sunday and Thursday mornings.',
          'Every evening at sunset.',
          'Once a month on Saturday.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שחמישה-עשר שכנים נפגשים בכל יום ראשון וחמישי ב-06:30 בבוקר.'
      },
      {
        id: 'q_202_2',
        promptEn: 'What do the walkers do halfway along the promenade?',
        options: [
          'They sprint back to the sculpture.',
          'They stop for five minutes of gentle stretching.',
          'They buy iced coffee at a kiosk.',
          'They swim in the sea for ten minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שבאמצע הטיילת כולם עוצרים לחמש דקות של מתיחות עדינות.'
      },
      {
        id: 'q_202_3',
        promptEn: 'Why don\'t the fastest walkers rush ahead alone?',
        options: [
          'The path is too narrow.',
          'They pair up to chat and enjoy the walk together.',
          'Coaches forbid walking quickly.',
          'They carry heavy backpacks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 נאמר שאף אחד לא ממהר קדימה לבד, אלא מתחלקים לזוגות כדי לשוחח תוך כדי הליכה.'
      }
    ]
  },
  {
    id: 'story_203',
    titleHe: 'מדוע לעטלפי נקטאר לשון ארוכה במיוחד?',
    instructionHe: 'קרא על ההאבקה הלילית במדבר וענה.',
    categoryHe: 'טבע וצמחים',
    level: 'INTERMEDIATE',
    sentences: [
      'In warm deserts of Mexico and the American Southwest, giant saguaro cactus flowers open only after sunset and close again by late morning.',
      'Because bees sleep at night, those tall white desert blossoms rely on special nectar-feeding bats to carry pollen from cactus to cactus.',
      'Unlike insect-eating bats, the tiny lesser long-nosed bat has a long slender snout and a tongue longer than its entire body!',
      'Hovering like a hummingbird in front of a trumpet-shaped blossom, the bat darts its feathery tongue deep inside to sip sweet nectar.',
      'Yellow pollen dusts the bat\'s furry forehead during each sip, helping desert cactuses produce delicious red fruit weeks later.'
    ],
    wordBank: [
      { en: 'nectar', he: 'צוף' },
      { en: 'pollen', he: 'אבקה (של פרח)' },
      { en: 'slender', he: 'צר וארוך' },
      { en: 'hummingbird', he: 'קוליברי' },
      { en: 'feathery', he: 'דמוי נוצה' }
    ],
    questions: [
      {
        id: 'q_203_1',
        promptEn: 'When do giant saguaro cactus flowers open?',
        options: [
          'Only at noon in bright sun.',
          'After sunset, closing again by late morning.',
          'Only after desert rainstorms.',
          'All day and all night in summer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שפרחי הקקטוס הענק נפתחים רק לאחר השקיעה ונסגרים לקראת שעות הבוקר המאוחרות.'
      },
      {
        id: 'q_203_2',
        promptEn: 'How long is the lesser long-nosed bat\'s tongue?',
        options: [
          'Shorter than its ears.',
          'About two millimeters long.',
          'Longer than its entire body.',
          'The same length as its wings.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שלעטלף זה יש לשון ארוכה יותר מכל גופו.'
      },
      {
        id: 'q_203_3',
        promptEn: 'How does the bat help the cactus produce red fruit?',
        options: [
          'It scares away hungry desert beetles.',
          'Pollen dusts its furry forehead and gets carried to the next blossom.',
          'It drops cactus seeds into damp sand.',
          'It brings rainwater to the flower petals.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 כתוב שאבקה צהובה מכסה את מצחו של העטלף ועוברת לפרח הבא, וכך הקקטוס מצמיח פירות.'
      }
    ]
  },
  {
    id: 'story_204',
    titleHe: 'פינת המחזור של עטיפות השוקולד',
    instructionHe: 'קרא על האתגר הירוק בשכבת ה׳ וענה.',
    categoryHe: 'קיימות ויצירה',
    level: 'BASIC',
    sentences: [
      'Most plastic bottles and cardboard boxes go easily into street recycling bins, yet shiny snack wrappers and foil chip bags usually cannot be recycled locally.',
      'Fifth graders in Kfar Sava noticed dozens of shiny metallic wrappers piling up after birthday parties at school.',
      'Art teacher Dana showed the class how to wash the foil wrappers clean, flatten them smoothly, and cut them into tiny mosaic tiles.',
      'Over three weeks, the whole grade glued hundreds of silver, red, and blue tiles onto a giant wooden board in the lobby.',
      'The finished mosaic formed a sparkling underwater sea turtle, reminding everyone to keep plastic out of oceans.'
    ],
    wordBank: [
      { en: 'wrappers', he: 'עטיפות' },
      { en: 'mosaic', he: 'פסיפס' },
      { en: 'tiles', he: 'אריחים' },
      { en: 'sparkling', he: 'נוצץ' }
    ],
    questions: [
      {
        id: 'q_204_1',
        promptEn: 'What problem did the fifth graders notice after birthday parties?',
        options: [
          'Too much cake was thrown away.',
          'Shiny snack wrappers that could not be recycled were piling up.',
          'Paper cups spilled juice on desks.',
          'Balloons got stuck in ceiling fans.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שעטיפות חטיפים מבריקות שאינן ניתנות למחזור רגיל הצטברו אחרי מסיבות יום הולדת.'
      },
      {
        id: 'q_204_2',
        promptEn: 'What did the students turn the washed foil wrappers into?',
        options: [
          'Shiny party hats.',
          'Tiny mosaic tiles glued onto a wooden board.',
          'Origami butterflies.',
          'Bookmarks for the library.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מצוין שהם גזרו אותן לאריחי פסיפס קטנים והדביקו על לוח עץ ענק.'
      },
      {
        id: 'q_204_3',
        promptEn: 'What picture did the finished mosaic show?',
        options: [
          'A forest of olive trees.',
          'An underwater sea turtle.',
          'The school building.',
          'A rainbow over Kfar Sava.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהפסיפס המוגמר יצר צב ים תת-ימי נוצץ.'
      }
    ]
  },
  {
    id: 'story_205',
    titleHe: 'מדוע ספירת הקרניזים בכוכבים משתנה לפי צבע?',
    instructionHe: 'קרא על צבעי הכוכבים בלילה וענה על השאלות.',
    categoryHe: 'אסטרונומיה ומדע',
    level: 'ADVANCED',
    sentences: [
      'Gaze closely at the winter night sky around Orion, and you will notice not every star shines the exact same white color.',
      'One bright shoulder star named Betelgeuse glows noticeably orange-red, while Rigel at Orion\'s foot sparkles icy blue-white.',
      'Unlike painted traffic lights where red means hot danger and blue means cold ice, star colors work in the complete opposite way!',
      'Think of a metal poker heated in a blacksmith\'s fire: it glows dull red first when warming, then bright yellow, and finally blinding blue-white at extreme heat.',
      'Blue stars are therefore the hottest furnaces in space—burning more than thirty thousand degrees—while red stars are much cooler giants.'
    ],
    wordBank: [
      { en: 'gaze', he: 'להביט / לבהות' },
      { en: 'blacksmith', he: 'נפח' },
      { en: 'dull', he: 'עמום' },
      { en: 'furnaces', he: 'כבשנים' }
    ],
    questions: [
      {
        id: 'q_205_1',
        promptEn: 'How do Betelgeuse and Rigel differ in appearance?',
        options: [
          'Betelgeuse is tiny and green while Rigel is dark.',
          'Betelgeuse glows orange-red while Rigel sparkles blue-white.',
          'Both stars shine the exact same yellow shade.',
          'Rigel disappears every winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שביטלג\'וז זוהר בכתום-אדום, ואילו ריגל מנצנץ בכחול-לבן.'
      },
      {
        id: 'q_205_2',
        promptEn: 'Which stars are actually the HOTTEST in space?',
        options: [
          'Red stars.',
          'Orange stars.',
          'Blue-white stars.',
          'Yellow stars like our sun.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שמתכת לוהטת מאדימה תחילה ורק בחום קיצוני הופכת כחולה-לבנה, ולכן כוכבים כחולים הם החמים ביותר.'
      },
      {
        id: 'q_205_3',
        promptEn: 'How hot can blue stars burn?',
        options: [
          'About one hundred degrees.',
          'One thousand degrees.',
          'More than thirty thousand degrees.',
          'Five hundred degrees.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שכוכבים כחולים בוערים ביותר משלושים אלף מעלות.'
      }
    ]
  },
  {
    id: 'story_206',
    titleHe: 'מחברת התשבצים של סבא ברוך',
    instructionHe: 'קרא על הקשר היפה בין אלון לסבו וענה.',
    categoryHe: 'משפחה ושפה',
    level: 'BASIC',
    sentences: [
      'Every Friday evening after dinner, eighty-year-old Grandfather Baruch sits on the sofa with a pencil and a thick book of crossword puzzles.',
      'Ten-year-old Alon used to think crosswords were only for grown-ups until his grandfather invited him to try the easy Sunday puzzle together.',
      'Whenever Baruch got stuck on a modern English or music clue, Alon happily jumped in with the answer.',
      'In return, Grandfather taught Alon clever wordplay, old Hebrew proverbs, and geography facts from countries he visited as a sailor.',
      'Now solving puzzles side by side is their favorite weekend ritual—and Alon\'s vocabulary has grown faster than ever.'
    ],
    wordBank: [
      { en: 'crossword puzzles', he: 'תשבצים' },
      { en: 'grown-ups', he: 'מבוגרים' },
      { en: 'wordplay', he: 'משחקי מילים' },
      { en: 'proverbs', he: 'פתגמים' },
      { en: 'ritual', he: 'טקס / מנהג קבוע' }
    ],
    questions: [
      {
        id: 'q_206_1',
        promptEn: 'When did Alon help his grandfather solve clues?',
        options: [
          'When clues were about old history.',
          'When clues were about modern English or music.',
          'When clues were about sailing ships.',
          'Only at the very end of the book.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכאשר סבא ברוך נתקע בהגדרה באנגלית מודרנית או במוזיקה, אלון נחלץ לעזרתו.'
      },
      {
        id: 'q_206_2',
        promptEn: 'What did Grandfather Baruch teach Alon in return?',
        options: [
          'How to sharpen pencils quickly.',
          'Wordplay, old Hebrew proverbs, and geography facts.',
          'How to tie sailing knots.',
          'How to bake Friday challah.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שסבא לימד את אלון משחקי מילים, פתגמים בעברית ועובדות גאוגרפיות.'
      },
      {
        id: 'q_206_3',
        promptEn: 'How did solving crosswords together benefit Alon?',
        options: [
          'He won a prize at school.',
          'His vocabulary grew faster than ever.',
          'He became a sailor like his grandfather.',
          'He started writing his own puzzle book.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שאוצר המילים של אלון צמח מהר מתמיד.'
      }
    ]
  },
  {
    id: 'story_207',
    titleHe: 'מדוע ספורטאי טניס בדמנטון משתמשים בנוצות?',
    instructionHe: 'קרא על כדור הנוצה המהיר ביותר בעולם וענה.',
    categoryHe: 'ספורט ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'A badminton shuttlecock weighs only five grams—lighter than two sheets of printer paper—yet top players smash it faster than any golf ball or tennis serve.',
      'Traditional tournament shuttlecocks are handcrafted from sixteen real goose feathers glued symmetrically into a rounded cork base.',
      'Watch closely after a player hits a powerful smash: the shuttlecock shoots off the racket at shocking speed, then drops almost straight down near the net.',
      'Why does it slow down so dramatically in midair?',
      'Its wide cone of flared feathers creates huge air drag, forcing the shuttlecock to flip cork-first every time and turn fast rallies into thrilling tests of reflex.'
    ],
    wordBank: [
      { en: 'shuttlecock', he: 'כדור נוצה (בדמינטון)' },
      { en: 'smash', he: 'הנחתה חזקה' },
      { en: 'symmetrically', he: 'בצורה סימטרית' },
      { en: 'flared', he: 'מתרחב החוצה' },
      { en: 'reflex', he: 'רפלקס / תגובה מהירה' }
    ],
    questions: [
      {
        id: 'q_207_1',
        promptEn: 'How much does a badminton shuttlecock weigh?',
        options: [
          'Fifty grams.',
          'Only five grams.',
          'Twenty grams.',
          'One hundred grams.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שכדור נוצה שוקל חמישה גרמים בלבד.'
      },
      {
        id: 'q_207_2',
        promptEn: 'What are traditional tournament shuttlecocks made from?',
        options: [
          'Plastic rings and foam balls.',
          'Sixteen goose feathers glued into a cork base.',
          'Cardboard cones and rubber bands.',
          'Lightweight aluminum wire.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שכדורים מקצועיים מיוצרים בעבודת יד משש-עשרה נוצות אווז המודבקות לבסיס שעם.'
      },
      {
        id: 'q_207_3',
        promptEn: 'What causes the shuttlecock to slow down quickly and drop sharply near the net?',
        options: [
          'The heavy cork base pulls it straight down.',
          'Its wide cone of feathers creates huge air drag.',
          'Air inside the cork leaks out.',
          'Sweat on the racket slows the hit.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שחרוט הנוצות הרחב יוצר התנגדות אוויר עצומה.'
      }
    ]
  },
  {
    id: 'story_208',
    titleHe: 'מדוע סוסי ים אבות נושאים את הביצים?',
    instructionHe: 'קרא על ההורים יוצאי הדופן של עולם הים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Among nearly every animal species on Earth—from sea turtles to lions—mothers carry the eggs or babies before birth.',
      'However, seahorses and their close cousins, pipefish, follow a famous natural role reversal in warm coastal lagoons.',
      'After a colorful morning courtship dance, the female seahorse gently transfers hundreds of tiny eggs into a special kangaroo-like pouch on the male\'s belly.',
      'For the next two to four weeks, the father protects the eggs safely inside his pouch, supplying oxygen and adjusting salt levels as the babies grow.',
      'When the miniature seahorses—each no larger than an eyelash—are ready, the father bends forward and releases dozens of swimming babies into the seagrass.'
    ],
    wordBank: [
      { en: 'role reversal', he: 'היפוך תפקידים' },
      { en: 'lagoons', he: 'לגונות' },
      { en: 'pouch', he: 'כיס (כמו של קנגורו)' },
      { en: 'eyelash', he: 'ריס' }
    ],
    questions: [
      {
        id: 'q_208_1',
        promptEn: 'Which parent carries the growing eggs in seahorses?',
        options: [
          'The mother carries them under her fins.',
          'The father carries them inside a special belly pouch.',
          'Both parents hide them in coral rocks.',
          'Older brothers guard them in seagrass.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שהנקבה מעבירה את הביצים לכיס מיוחד בבטנו של הזכר, והוא שומר ומזין אותן.'
      },
      {
        id: 'q_208_2',
        promptEn: 'How long do the eggs stay inside the father\'s pouch?',
        options: [
          'About two days.',
          'Two to four weeks.',
          'Six months.',
          'One full year.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהאב מגן על הביצים בכיסו במשך שבועיים עד ארבעה שבועות.'
      },
      {
        id: 'q_208_3',
        promptEn: 'How big are baby seahorses when they leave the pouch?',
        options: [
          'As big as a thumb.',
          'No larger than an eyelash.',
          'About ten centimeters long.',
          'The size of a coin.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שכל סוסון ים זעיר אינו גדול יותר מריס.'
      }
    ]
  },
  {
    id: 'story_209',
    titleHe: 'דוכן הלימונדה למען כלבי השכונה',
    instructionHe: 'קרא על היוזמה של שתי החברות בקיץ וענה.',
    categoryHe: 'יוזמה ובעלי חיים',
    level: 'BASIC',
    sentences: [
      'On a hot Friday morning in Rehovot, eleven-year-old twins Maya and Noa set up a small folding table beneath a shady ficus tree.',
      'Using lemons picked from their grandfather\'s backyard tree, they squeezed two big glass pitchers of ice-cold lemonade with fresh mint.',
      'Instead of keeping the coins for toys, they taped a neat hand-drawn poster saying "Every Cup Buys Dog Food for the Local Shelter."',
      'Neighbors jogging past, parents pushing strollers, and even the mail carrier stopped happily for a five-shekel cup.',
      'By noon, the pitchers were empty, and the twins proudly delivered three giant sacks of puppy food to the shelter manager.'
    ],
    wordBank: [
      { en: 'pitchers', he: 'קנקנים' },
      { en: 'shady', he: 'מוצל' },
      { en: 'strollers', he: 'עגלות תינוק' },
      { en: 'sacks', he: 'שקים' }
    ],
    questions: [
      {
        id: 'q_209_1',
        promptEn: 'Where did Maya and Noa get the lemons for their lemonade?',
        options: [
          'From the corner grocery store.',
          'From their grandfather\'s backyard tree.',
          'From a farmers\' market.',
          'From a school garden.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהן סחטו לימונים שנקטפו מעץ בחצר האחורית של סבן.'
      },
      {
        id: 'q_209_2',
        promptEn: 'What did the twins plan to do with the money they earned?',
        options: [
          'Buy new bicycles.',
          'Buy dog food for the local animal shelter.',
          'Save it for summer camp.',
          'Buy ice cream for their class.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהשלט הבטיח שכל כוס קונה אוכל לכלבים במקלט המקומי.'
      },
      {
        id: 'q_209_3',
        promptEn: 'What did Maya and Noa deliver to the shelter manager at noon?',
        options: [
          'Two pitchers of lemonade.',
          'Three giant sacks of puppy food.',
          'An envelope with fifty coins.',
          'Old blankets and towels.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהן מסרו שלושה שקי ענק של מזון לגורים.'
      }
    ]
  },
  {
    id: 'story_210',
    titleHe: 'מדוע ספורטאי קשתות שמים מגן עור על הזרוע?',
    instructionHe: 'קרא על שיעור הקשתות במועדון הנוער וענה.',
    categoryHe: 'ספורט והיסטוריה',
    level: 'INTERMEDIATE',
    sentences: [
      'When eleven-year-old Tomer attended his first archery lesson in Zichron Yaakov, the instructor handed him a sleek leather strap before letting him touch a bow.',
      'Tomer buckled the stiff armguard snugly along the inside of his left forearm, wondering why anyone needed armor for a wooden target.',
      'As the instructor explained, when you release a tightly stretched bowstring, the cord snaps forward faster than the eye can follow.',
      'Even a tiny bend in the archer\'s elbow can bring the flying string slapping painfully across bare skin—leaving a bright red bruise.',
      'Thanks to his leather armguard and calm breathing lessons, Tomer safely aimed three steady arrows right into the yellow center circle by the end of practice.'
    ],
    wordBank: [
      { en: 'archery', he: 'קשתות (ירי בחץ וקשת)' },
      { en: 'armguard', he: 'מגן זרוע' },
      { en: 'forearm', he: 'אמה (חלק הזרוע)' },
      { en: 'bowstring', he: 'מיתר הקשת' },
      { en: 'bruise', he: 'חבורה / סימן כחול' }
    ],
    questions: [
      {
        id: 'q_210_1',
        promptEn: 'Where did Tomer buckle the leather armguard?',
        options: [
          'Around his right hand.',
          'Along the inside of his left forearm.',
          'Across his shoulders.',
          'Above his left ankle.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שתומר רכס את המגן הקשיח לאורך החלק הפנימי של אמת ידו השמאלית.'
      },
      {
        id: 'q_210_2',
        promptEn: 'Why is an armguard needed in archery?',
        options: [
          'To keep the wooden bow from slipping.',
          'To protect bare skin if the fast bowstring slaps the arm.',
          'To make arrows fly straighter.',
          'To hold extra arrows near the wrist.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שמיתר הקשת נורה קדימה במהירות ועלול להצליף בעור החשוף ולהשאיר סימן אדום.'
      },
      {
        id: 'q_210_3',
        promptEn: 'How did Tomer perform by the end of his first practice?',
        options: [
          'He missed the wooden target completely.',
          'He aimed three steady arrows into the yellow center circle.',
          'He asked to switch to a smaller bow.',
          'He dropped his arrows in the grass.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שתומר קלע שלושה חצים ישר לתוך העיגול הצהוב המרכזי.'
      }
    ]
  },
  {
    id: 'story_211',
    titleHe: 'מדוע ספינות קדומות צבעו עיניים על החרטום?',
    instructionHe: 'קרא על מנהג הימאים העתיק בים התיכון וענה.',
    categoryHe: 'היסטוריה ותרבות',
    level: 'INTERMEDIATE',
    sentences: [
      'Visit traditional fishing harbors in Malta, Greece, or ancient Mediterranean museums, and you will often see large painted eyes staring out from the front of wooden boats.',
      'Known in Greek history as "ophthalmoi," those striking black-and-white eyes were painted on both sides of a ship\'s bow nearly three thousand years ago.',
      'Superstitious sailors believed a boat needed sharp eyes to spot hidden reefs, dodge sea monsters, and find safe harbors through foggy nights.',
      'Even more practical, painted eyes served as clear pride symbols showing which home port or merchant family owned the ship.',
      'Although modern GPS screens guide today\'s boats, traditional wooden fishing skiffs across the Mediterranean still proudly wear painted eyes for good luck.'
    ],
    wordBank: [
      { en: 'superstitious', he: 'בעל אמונות תפלות' },
      { en: 'reefs', he: 'שוניות' },
      { en: 'dodge', he: 'להתחמק מ-' },
      { en: 'merchant', he: 'סוחר' },
      { en: 'skiffs', he: 'סירות קטנות' }
    ],
    questions: [
      {
        id: 'q_211_1',
        promptEn: 'How long ago did Mediterranean sailors start painting eyes on ship bows?',
        options: [
          'About two hundred years ago.',
          'Nearly three thousand years ago.',
          'Only since the 1950s.',
          'Five hundred years ago.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהעיניים צוירו על שני צידי חרטום הספינה לפני כמעט שלושת אלפים שנה.'
      },
      {
        id: 'q_211_2',
        promptEn: 'What superstitious reason did sailors have for painting eyes on boats?',
        options: [
          'To scare away hungry seagulls.',
          'They believed the boat needed eyes to spot reefs and find harbors.',
          'To keep rainwater off the deck.',
          'To help fish swim toward nets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 נאמר שמלחים האמינו שספינה זקוקה לעיניים כדי לזהות שוניות נסתרות ולמצוא נמלים.'
      },
      {
        id: 'q_211_3',
        promptEn: 'What practical purpose did the painted eyes also serve?',
        options: [
          'They showed water depth on the hull.',
          'They acted as symbols showing which port or family owned the ship.',
          'They reflected sunlight to signal other boats.',
          'They protected wood from salt rot.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהעיניים שימשו גם כסמלים המראים לאיזה נמל או משפחת סוחרים שייכת הספינה.'
      }
    ]
  },
  {
    id: 'story_212',
    titleHe: 'יומן הפרפרים של חצר בית הספר',
    instructionHe: 'קרא על המחקר הצעיר בכיתה ג׳ וענה.',
    categoryHe: 'טבע ובעלי חיים',
    level: 'BASIC',
    sentences: [
      'Every morning during spring, bright orange painted-lady butterflies danced over the purple lavender bushes outside Grade 3.',
      'To learn how many butterflies visited the schoolyard, teacher Ravit hung a sunny clipboard by the garden gate.',
      'For ten minutes at ten o\'clock each day, two rotating student "Butterfly Watchers" stood quietly without running or shouting.',
      'They counted every butterfly that landed on a flower and marked tiny tally lines beside its color on the chart.',
      'At the end of April, the class graphed their numbers and discovered that sunny, windless mornings brought twice as many visitors as breezy days.'
    ],
    wordBank: [
      { en: 'lavender', he: 'לבנדר (אזוביון)' },
      { en: 'clipboard', he: 'לוח כתיבה נייד' },
      { en: 'rotating', he: 'מתחלפים (בתורנות)' },
      { en: 'tally lines', he: 'קווי ספירה' },
      { en: 'windless', he: 'ללא רוח' }
    ],
    questions: [
      {
        id: 'q_212_1',
        promptEn: 'How long did the student "Butterfly Watchers" observe the garden each day?',
        options: [
          'Five minutes.',
          'Ten minutes.',
          'Half an hour.',
          'One full recess.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שבמשך עשר דקות בשעה עשר בכל יום עמדו שני תצפיתנים בשקט.'
      },
      {
        id: 'q_212_2',
        promptEn: 'Why did the observers stand quietly without running or shouting?',
        options: [
          'So they would not scare the butterflies away.',
          'Because other classes were taking math tests.',
          'So they could hear birds singing.',
          'Because the teacher was reading aloud.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהם עמדו בשקט בלי לרוץ כדי לספור כל פרפר שנוחת על פרח.'
      },
      {
        id: 'q_212_3',
        promptEn: 'What did the class discover from their graph at the end of April?',
        options: [
          'Butterflies preferred yellow dandelions over lavender.',
          'Sunny, windless mornings brought twice as many butterflies as breezy days.',
          'No butterflies visited after noon.',
          'Rainy days brought the largest butterflies.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבבקרים שטופי שמש וללא רוח הגיעו פי שניים יותר פרפרים מאשר בימים עם רוח.'
      }
    ]
  },
  {
    id: 'story_213',
    titleHe: 'מדוע לעטלפים יש תפקיד חשוב ביערות גשם?',
    instructionHe: 'קרא על הקשר המפתיע בין אגבה, מנגו ועטלפים וענה.',
    categoryHe: 'טבע ואקולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'If you enjoy eating sweet mangoes, ripe bananas, or wild figs, you owe a quiet thank-you to fruit-eating bats.',
      'In tropical forests around the world, more than five hundred species of trees depend directly on bats for pollination or seed spreading.',
      'Unlike colorful birds that fly during daylight and prefer landing on open grassy fields, bats soar freely across cleared dark patches at night.',
      'Because bats digest soft fruit quickly while flying, they drop tiny seeds across damaged forest clearings where new trees would otherwise struggle to return.',
      'Ecologists call fruit bats "night gardeners" because a single small colony can scatter thousands of seeds before dawn.'
    ],
    wordBank: [
      { en: 'pollination', he: 'האבקה' },
      { en: 'digest', he: 'לעכל' },
      { en: 'clearings', he: 'קרחות יער' },
      { en: 'ecologists', he: 'אקולוגים (חוקרי סביבה)' }
    ],
    questions: [
      {
        id: 'q_213_1',
        promptEn: 'How many tropical tree species depend directly on bats?',
        options: [
          'About fifty species.',
          'Around one hundred species.',
          'More than five hundred species.',
          'Only twenty species.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שיותר מחמש מאות מיני עצים תלויים ישירות בעטלפים להאבקה או להפצת זרעים.'
      },
      {
        id: 'q_213_2',
        promptEn: 'Why are bats especially good at helping damaged forest clearings recover?',
        options: [
          'They dig deep holes for rainwater.',
          'They fly over open dark clearings at night and drop seeds as they fly.',
          'They chase away tree-eating insects.',
          'They carry soil from rivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שעטלפים טסים בלילה מעל קרחות יער פתוחות ומשחררים זרעים תוך כדי מעוף.'
      },
      {
        id: 'q_213_3',
        promptEn: 'What nickname do ecologists give to fruit bats?',
        options: [
          'Flying farmers.',
          'Night gardeners.',
          'Shadow pilots.',
          'Forest helpers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאקולוגים מכנים אותם "גנני הלילה" (night gardeners).'
      }
    ]
  },
  {
    id: 'story_214',
    titleHe: 'ארגז החול של כלי הנגינה המפתיעים',
    instructionHe: 'קרא על כלי הנגינה שמצאה אמא של עדי וענה.',
    categoryHe: 'מוזיקה ותרבות',
    level: 'BASIC',
    sentences: [
      'When Adi helped clear out a dusty cupboard in the music room at school, she pulled out a small wooden box filled with odd rattles and drums.',
      'One instrument looked like a hollowed-out dried gourd covered with colorful beads, while another was a long wooden tube filled with tiny pebbles.',
      'When Adi tilted the long wooden tube slowly from side to side, the pebbles slid through tiny inner pins, making the exact sound of falling summer rain.',
      'Her music teacher smiled and explained it was a traditional South American rainstick.',
      'That afternoon, the whole music class used rainsticks, shakers, and hand drums to create an exciting storm soundtrack behind a poem.'
    ],
    wordBank: [
      { en: 'rattles', he: 'רעשנים' },
      { en: 'gourd', he: 'דלעת מיובשת' },
      { en: 'pebbles', he: 'חלוקי נחל קטנים' },
      { en: 'rainstick', he: 'מקל גשם' },
      { en: 'soundtrack', he: 'פסקול' }
    ],
    questions: [
      {
        id: 'q_214_1',
        promptEn: 'What did the long wooden tube sound like when Adi tilted it slowly?',
        options: [
          'Rolling thunder.',
          'Falling rain.',
          'Ocean waves.',
          'A whistling train.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכשהיטתה את הצינור, חלוקי הנחל השמיעו צליל זהה לגשם יורד.'
      },
      {
        id: 'q_214_2',
        promptEn: 'Where did the rainstick tradition originate according to the teacher?',
        options: [
          'Japan.',
          'South America.',
          'Morocco.',
          'Greece.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהמורה הסבירה שזהו מקל גשם מסורתי מדרום אמריקה.'
      },
      {
        id: 'q_214_3',
        promptEn: 'How did the music class use the instruments that afternoon?',
        options: [
          'They painted new beads onto the gourd.',
          'They created a storm soundtrack behind a poem.',
          'They performed for the whole school on stage.',
          'They repaired broken hand drums.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שכל הכיתה יצרה פסקול של סופה לרקע שיר.'
      }
    ]
  },
  {
    id: 'story_215',
    titleHe: 'מדוע שעוני חול מעולם לא התיישנו לגמרי?',
    instructionHe: 'קרא על הדרך העתיקה למדוד זמן וענה.',
    categoryHe: 'היסטוריה ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Before mechanical gears and quartz watches arrived, medieval sailors used glass hourglasses filled with fine dry sand to measure shifts on bumpy ships.',
      'Unlike delicate water clocks that spilled when waves rocked the deck—or froze solid in northern winters—sealed sand timers stayed accurate in storms.',
      'To keep sand flowing smoothly at a steady speed without jamming, craftmakers carefully baked crushed eggshells, powdered marble, or fine coastal sand until bone-dry.',
      'Even today, hourglasses remain popular in kitchens for timing boiled eggs and in classrooms for quiet reading games.',
      'Unlike flashing digital phone timers that tempt kids to peek at notifications, a silent stream of falling sand keeps everyone calm and focused.'
    ],
    wordBank: [
      { en: 'medieval', he: 'מימי הביניים' },
      { en: 'jamming', he: 'להיתקע' },
      { en: 'crushed', he: 'כתוש' },
      { en: 'bone-dry', he: 'יבש לחלוטין' },
      { en: 'notifications', he: 'התראות' }
    ],
    questions: [
      {
        id: 'q_215_1',
        promptEn: 'Why were sand hourglasses better on ships than water clocks?',
        options: [
          'Sand was brighter to see at midnight.',
          'Water clocks spilled on rocking waves and froze in cold winters.',
          'Hourglasses floated if dropped in the sea.',
          'Water clocks ran too fast in warm rooms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששעוני מים נשפכו בגלים וקפאו בחורפים קרים, בעוד שעוני חול אטומים נשארו מדויקים.'
      },
      {
        id: 'q_215_2',
        promptEn: 'How did craftmakers stop sand from sticking or jamming inside the glass?',
        options: [
          'They added drops of olive oil.',
          'They baked fine sand, marble dust, or crushed eggshells until completely dry.',
          'They made the middle hole huge.',
          'They shook the glass every five minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שאומנים אפו קליפות ביצים כתושות, אבקת שיש או חול דק עד שהיו יבשים לחלוטין.'
      },
      {
        id: 'q_215_3',
        promptEn: 'Why do many classrooms still like using hourglasses today?',
        options: [
          'They ring louder than school bells.',
          'They keep students calm without tempting them to check phone notifications.',
          'They never break if dropped on tile floors.',
          'They measure exact milliseconds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שזרם חול שקט שומר על רוגע וריכוז בלי לפתות להציץ בהתראות טלפון.'
      }
    ]
  },
  {
    id: 'story_216',
    titleHe: 'מדוע ספורטאי טניס שולחן וחץ וקשת עוצרים נשימה?',
    instructionHe: 'קרא על כוח הנשימה העמוקה לפני מבחן או תחרות וענה.',
    categoryHe: 'בריאות וגוף האדם',
    level: 'INTERMEDIATE',
    sentences: [
      'Right before stepping up to take an important penalty kick or starting an English test, your heart often pounds loudly and your palms feel cold.',
      'That sudden rush happens because your brain senses pressure and sends out quick "get ready for danger" stress signals.',
      'Fortunately, humans carry a built-in calming switch that works within sixty seconds: slow, steady belly breathing.',
      'Doctors suggest the simple "4-4-6" pattern: breathe in gently through your nose for four seconds, hold briefly for four, and breathe out slowly for six.',
      'Making the exhale slightly longer than the inhale sends a clear message back to your heart to slow down, clearing your mind to focus.'
    ],
    wordBank: [
      { en: 'penalty kick', he: 'בעיטת עונשין (פנדל)' },
      { en: 'pounds', he: 'פועם בחוזקה' },
      { en: 'inhale', he: 'שאיפה' },
      { en: 'exhale', he: 'נשיפה' }
    ],
    questions: [
      {
        id: 'q_216_1',
        promptEn: 'Why does your heart beat fast right before a big test or penalty kick?',
        options: [
          'Because you walked too fast to the desk.',
          'Your brain senses pressure and sends quick stress signals.',
          'Your lungs need extra sugar.',
          'The classroom air is too warm.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמוח מזהה לחץ ושולח אותות דחק מהירים.'
      },
      {
        id: 'q_216_2',
        promptEn: 'In the "4-4-6" breathing pattern, how many seconds should you breathe OUT?',
        options: [
          'Two seconds.',
          'Four seconds.',
          'Six seconds.',
          'Ten seconds.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שנושפים החוצה באיטיות במשך שש שניות.'
      },
      {
        id: 'q_216_3',
        promptEn: 'Why is making the exhale longer than the inhale helpful?',
        options: [
          'It warms up cold hands immediately.',
          'It tells the heart to slow down and clears the mind to focus.',
          'It makes you feel sleepy right away.',
          'It helps you run faster afterward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שנשיפה ארוכה מהשאיפה מאותתת ללב להאט ומנקה את הראש לריכוז.'
      }
    ]
  },
  {
    id: 'story_217',
    titleHe: 'אוטובוס הכלים הירוק של הגינה הקהילתית',
    instructionHe: 'קרא על הגינה המשותפת בעיר וענה על השאלות.',
    categoryHe: 'טבע וקהילה',
    level: 'BASIC',
    sentences: [
      'Behind the railway bridge in Lod, an empty lot that once held old weeds has blossomed into a vibrant community garden.',
      'Forty families from surrounding apartment towers share neat wooden plots where they grow mint, radishes, sunflowers, and sweet basil.',
      'Instead of each family buying expensive fertilizers, everyone drops kitchen fruit peels and dry leaves into three wooden compost bins by the gate.',
      'Over a few months, tiny earthworms and helpful bacteria turn those kitchen scraps into dark, sweet-smelling soil.',
      'Every Saturday morning, children race to see whose sunflower grew tallest while grandparents swap fresh herb cuttings over lemonade.'
    ],
    wordBank: [
      { en: 'vibrant', he: 'תוסס / פורח' },
      { en: 'plots', he: 'חלקות' },
      { en: 'radishes', he: 'צנוניות' },
      { en: 'earthworms', he: 'שלשולים (תולעי אדמה)' },
      { en: 'cuttings', he: 'ייחורים (לשתילה)' }
    ],
    questions: [
      {
        id: 'q_217_1',
        promptEn: 'What used to cover the lot behind the railway bridge in Lod?',
        options: [
          'A car parking area.',
          'Old weeds in an empty lot.',
          'A playground with swings.',
          'A fruit market.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהמגרש הריק היה מכוסה פעם בעשבים ישנים.'
      },
      {
        id: 'q_217_2',
        promptEn: 'What do families put into the three wooden compost bins by the gate?',
        options: [
          'Empty plastic bottles.',
          'Kitchen fruit peels and dry leaves.',
          'Old garden hoses.',
          'Rocks and gravel.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכולם משליכים קליפות פירות מהמטבח ועלים יבשים לתוך תיבות הקומפוסט.'
      },
      {
        id: 'q_217_3',
        promptEn: 'What turns the kitchen scraps into dark rich soil?',
        options: [
          'Sunlight and ocean wind.',
          'Earthworms and helpful bacteria.',
          'Rainwater mixed with sand.',
          'Hot garden lamps.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שתולעי אדמה וחיידקים מועילים הופכים את השאריות לאדמה כהה ועשירה.'
      }
    ]
  },
  {
    id: 'story_218',
    titleHe: 'מדוע ספורטאי טניס ומרוצי אופניים מתקנים כידון?',
    instructionHe: 'קרא על כוח האווירודינמיקה ברכיבה וענה.',
    categoryHe: 'מדע וספורט',
    level: 'ADVANCED',
    sentences: [
      'When cycling peacefully along a flat beach path, most of your leg effort goes toward pushing your bike and body forward through invisible air.',
      'Even on a calm windless morning, riding at thirty kilometers per hour feels like pedaling straight into a steady headwind.',
      'Aerodynamics engineers discovered that nearly eighty percent of a cyclist\'s energy goes toward overcoming air resistance rather than tire friction.',
      'That explains why racing cyclists bend forward low over curved handlebars, tucking their elbows inward and wearing smooth teardrop-shaped helmets.',
      'Cutting a smaller flat profile through the air lets racers ride several kilometers per hour faster using the exact same leg strength.'
    ],
    wordBank: [
      { en: 'headwind', he: 'רוח נגדית' },
      { en: 'air resistance', he: 'התנגדות אוויר' },
      { en: 'handlebars', he: 'כידון (אופניים)' },
      { en: 'teardrop-shaped', he: 'בצורת טיפה' },
      { en: 'profile', he: 'פרופיל / צורה חיצונית' }
    ],
    questions: [
      {
        id: 'q_218_1',
        promptEn: 'What uses up about eighty percent of a fast cyclist\'s energy?',
        options: [
          'Heavy bicycle frames.',
          'Overcoming invisible air resistance.',
          'Friction inside pedal chains.',
          'Climbing steep hills.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכמעט שמונים אחוז מאנרגיית הרוכב מושקעים בהתגברות על התנגדות האוויר.'
      },
      {
        id: 'q_218_2',
        promptEn: 'Why do racing cyclists bend low over curved handlebars?',
        options: [
          'To see potholes better.',
          'To present a smaller profile and cut through air with less resistance.',
          'To keep their backs shaded from sun.',
          'To balance better on wet curves.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שכיפוף נמוך מקטין את השטח שפוגש באוויר ומאפשר לרכוב מהר יותר באותו מאמץ.'
      },
      {
        id: 'q_218_3',
        promptEn: 'What shape are professional cycling helmets often designed in?',
        options: [
          'Square blocks.',
          'Smooth teardrop shapes.',
          'Round spheres.',
          'Flat ovals.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שרוכבי מרוצים חובשים קסדות חלקות בצורת טיפה.'
      }
    ]
  },
  {
    id: 'story_219',
    titleHe: 'ארוחת הצהריים של המטיילים במדבר יהודה',
    instructionHe: 'קרא על היעלים בעין גדי וענה על השאלות.',
    categoryHe: 'טבע ובעלי חיים',
    level: 'BASIC',
    sentences: [
      'Hiking up the rocky canyon of Ein Gedi near the Dead Sea, visitors are often thrilled to spot Nubian ibex goats leaping gracefully along high cliffs.',
      'Even though ibexes look completely fearless balancing on narrow stone ledges above waterfalls, they follow strict safety rules when walking.',
      'Their split rubbery hooves bend apart slightly to grip dusty rocks like special climbing boots.',
      'During hot midday hours, whole herds rest quietly under cool cliff caves and only walk down to drink from freshwater pools early in the morning.',
      'Park signs remind hikers never to feed the ibexes salty crackers or fruit, because human snacks harm their stomachs and make them wander too close to busy parking lots.'
    ],
    wordBank: [
      { en: 'Nubian ibex', he: 'יעל נובי' },
      { en: 'ledges', he: 'מדפי סלע' },
      { en: 'hooves', he: 'פרסות' },
      { en: 'wander', he: 'לשוטט' }
    ],
    questions: [
      {
        id: 'q_219_1',
        promptEn: 'What helps Nubian ibexes grip narrow rocky ledges without slipping?',
        options: [
          'Long curved horns.',
          'Split rubbery hooves that grip rocks like climbing boots.',
          'Thick wool fur on their legs.',
          'Walking very slowly in single file.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהפרסות הגמישות והמפוצלות שלהם נאחזות בסלעים מאובקים כמו נעלי טיפוס.'
      },
      {
        id: 'q_219_2',
        promptEn: 'Where do ibex herds rest during the hot midday hours?',
        options: [
          'Beside the busy parking lot.',
          'Under cool cliff caves.',
          'Inside shallow water pools.',
          'At the top of date palm trees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שבשעות הצהריים החמות העדרים נחים מתחת למערות מצוק קרירות.'
      },
      {
        id: 'q_219_3',
        promptEn: 'Why must hikers NOT feed crackers or fruit to the ibexes?',
        options: [
          'It attracts dangerous birds.',
          'Human food harms their stomachs and draws them to busy parking lots.',
          'The park charges a big fine only for fruit.',
          'Crackers make them lose their balance on cliffs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שחטיפים אנושיים מזיקים לקיבתם וגורמים להם להתקרב לחניונים סואנים.'
      }
    ]
  },
  {
    id: 'story_220',
    titleHe: 'מדוע ספורטאי טאקוונדו שוברים לוחות עץ דקים?',
    instructionHe: 'קרא על הפיזיקה של אמנויות הלחימה וענה.',
    categoryHe: 'מדע וספורט',
    level: 'INTERMEDIATE',
    sentences: [
      'Watching a martial arts demonstration, spectators gasp when a young black-belt student snaps a clean wooden pine board in half with one swift palm strike.',
      'Is the secret simply having giant arm muscles, or is clever physics helping too?',
      'First, instructors carefully turn the dry pine board so its natural wood grain lines run straight across the direction of the strike—making it split cleanly.',
      'Second, the martial artist focuses on speed rather than heavy pushing, aiming mentally several centimeters PAST the wood rather than stopping right at the surface.',
      'Training for months on calm breathing, sharp focus, and proper wrist alignment teaches students discipline far beyond breaking wooden boards.'
    ],
    wordBank: [
      { en: 'spectators', he: 'צופים' },
      { en: 'wood grain', he: 'סיבי העץ' },
      { en: 'alignment', he: 'יישור / מנח נכון' },
      { en: 'discipline', he: 'משמעת' }
    ],
    questions: [
      {
        id: 'q_220_1',
        promptEn: 'How do instructors position the pine board before a strike?',
        options: [
          'They soak the middle in water.',
          'They align the wood grain so it splits cleanly across the strike.',
          'They saw a hidden crack underneath.',
          'They hold the board loosely with one finger.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהמדריכים מסובבים את הלוח כך שסיבי העץ ירוצו בקו מתאים לשבירה נקייה.'
      },
      {
        id: 'q_220_2',
        promptEn: 'Where does a skilled martial artist aim mentally when striking?',
        options: [
          'Right at the front surface of the wood.',
          'Several centimeters past the wood.',
          'Slightly above the holder\'s hands.',
          'Down toward the floor.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהמתאמן מתמקד במהירות ומכוון במחשבה כמה סנטימטרים מעבר ללוח.'
      },
      {
        id: 'q_220_3',
        promptEn: 'What valuable skill does this training teach students beyond board breaking?',
        options: [
          'How to build wooden furniture.',
          'Calm breathing, sharp focus, and discipline.',
          'How to lift heavy weights.',
          'How to run marathons faster.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהאימונים מלמדים נשימה רגועה, ריכוז חד ומשמעת.'
      }
    ]
  },
  {
    id: 'story_221',
    titleHe: 'ארון הספרים של תחנת האוטובוס בכפר',
    instructionHe: 'קרא על הספרייה הזעירה שבתחנה וענה.',
    categoryHe: 'קהילה וקריאה',
    level: 'BASIC',
    sentences: [
      'At the entrance to Moshav Beit Herut, commuters waiting twenty minutes for the morning bus used to stare silently at their watches.',
      'Last spring, twelve-year-old Shani and her father mounted a weatherproof wooden cabinet with a clear glass door right inside the bus shelter.',
      'Using bright blue paint, Shani lettered "Take a Book, Leave a Book" across the top roof.',
      'Neighbors filled the three shelves with mysteries, cookbooks, and English paperbacks they had already enjoyed at home.',
      'Now waiting for a delayed bus feels like visiting a quiet mini-bookstore—and passengers often leave smiling with a fresh chapter tucked under their arm.'
    ],
    wordBank: [
      { en: 'cabinet', he: 'ארונית' },
      { en: 'bus shelter', he: 'סככת אוטובוס' },
      { en: 'mysteries', he: 'ספרי מתח / תעלומה' },
      { en: 'paperbacks', he: 'ספרים בכריכה רכה' }
    ],
    questions: [
      {
        id: 'q_221_1',
        promptEn: 'What did Shani and her father build inside the bus shelter?',
        options: [
          'A bench for elderly travelers.',
          'A weatherproof wooden book cabinet with a glass door.',
          'A stand for free umbrellas.',
          'A noticeboard for village events.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששני ואביה התקינו ארונית עץ עמידה לגשם עם דלת זכוכית שקופה.'
      },
      {
        id: 'q_221_2',
        promptEn: 'Where did the books inside the cabinet come from?',
        options: [
          'The local school library donated old copies.',
          'Neighbors brought books they had already read at home.',
          'Shani bought them at a book fair.',
          'Bus drivers left magazines behind.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהשכנים מילאו את שלושת המדפים בספרים שכבר נהנו לקרוא בבית.'
      },
      {
        id: 'q_221_3',
        promptEn: 'How did the cabinet change waiting for a delayed bus?',
        options: [
          'Buses started arriving earlier.',
          'Waiting feels like visiting a mini-bookstore.',
          'Passengers stopped checking bus schedules.',
          'Kids did their math homework at the stop.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שההמתנה לאוטובוס מאחר מרגישה כמו ביקור בחנות ספרים קטנה ושקטה.'
      }
    ]
  },
  {
    id: 'story_222',
    titleHe: 'מדוע ספינות חלל מצופות בשמיכת זהב?',
    instructionHe: 'קרא על הנדסת החלל והגנה מחום קיצוני וענה.',
    categoryHe: 'חלל וטכנולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Look at photographs of lunar landers, satellites, or the James Webb Space Telescope, and you will notice shiny crinkled foil that looks like gift wrap.',
      'Even though it resembles pure gold, that shimmering space blanket is usually made of ultra-thin plastic film coated with microscopic aluminum or gold layers.',
      'Up in space, there is no cozy atmosphere of air to even out temperatures like a warm spring breeze on Earth.',
      'The side of a satellite facing the blazing sun can roast above two hundred degrees, while its shaded back side plunges to minus one hundred fifty degrees at the same instant!',
      'Shiny reflective blankets bounce fierce sunlight right back out into space while trapping delicate electronics\' gentle warmth safely inside.'
    ],
    wordBank: [
      { en: 'lunar', he: 'ירחי (של הירח)' },
      { en: 'crinkled', he: 'מקומט' },
      { en: 'blazing', he: 'לוהט / יוקד' },
      { en: 'delicate', he: 'עדין' }
    ],
    questions: [
      {
        id: 'q_222_1',
        promptEn: 'What is the shiny crinkled "gold blanket" on satellites actually made of?',
        options: [
          'Heavy solid gold sheets.',
          'Ultra-thin plastic film coated with microscopic aluminum or gold.',
          'Woven yellow glass fibers.',
          'Polished copper foil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהשמיכה עשויה מסרט פלסטיק דקיק המצופה בשכבות מיקרוסקופיות של אלומיניום או זהב.'
      },
      {
        id: 'q_222_2',
        promptEn: 'Why are temperatures in space so extreme from one side of a satellite to the other?',
        options: [
          'Satellites fly very close to volcanoes.',
          'There is no air atmosphere to smooth out temperatures.',
          'Space dust heats up metal corners.',
          'Solar panels freeze overnight.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שבחלל אין אטמוספירת אוויר שמאזנת טמפרטורות, ולכן הצד בשמש לוהט והצד המוצל קפוא.'
      },
      {
        id: 'q_222_3',
        promptEn: 'What two protective jobs does the shiny blanket perform?',
        options: [
          'Powering engines and blocking space rocks.',
          'Bouncing sunlight away and keeping delicate electronics warm inside.',
          'Making satellites easier for astronauts to spot.',
          'Reducing satellite weight during launch.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהשמיכות מחזירות את אור השמש העז ושומרות על חום עדין עבור האלקטרוניקה בפנים.'
      }
    ]
  },
  {
    id: 'story_223',
    titleHe: 'מדוע לעטלפים, ינשופים ודרורים יש מקורים שונים?',
    instructionHe: 'קרא על כלי העבודה הטבעיים של הציפורים וענה.',
    categoryHe: 'ציפורים וטבע',
    level: 'BASIC',
    sentences: [
      'A bird does not carry forks, spoons, or nutcrackers—its beak must serve as every kitchen tool it needs to survive.',
      'Look at a tiny goldfinch eating thistles in a Galilee meadow, and you will see a short, thick, cone-shaped beak perfect for cracking hard seeds.',
      'Nearby, a dazzling sunbird hovers near bright red hibiscus blossoms, dipping a long curved needle-like beak deep inside to sip nectar.',
      'Meanwhile, a heron standing patiently beside a fishpond uses a sharp dagger beak to snatch darting silver fish in a flash.',
      'Learning to read beak shapes lets nature watchers guess what almost any wild bird eats for lunch before ever seeing it hunt.'
    ],
    wordBank: [
      { en: 'beak', he: 'מקור' },
      { en: 'nutcrackers', he: 'מפצחי אגוזים' },
      { en: 'goldfinch', he: 'חוחית' },
      { en: 'heron', he: 'אנפה' },
      { en: 'dagger', he: 'פגיון (חד)' }
    ],
    questions: [
      {
        id: 'q_223_1',
        promptEn: 'What kind of beak does a goldfinch use to crack hard seeds?',
        options: [
          'A long curved needle beak.',
          'A short, thick, cone-shaped beak.',
          'A wide flat scoop.',
          'A sharp hooked dagger.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שלחוחית יש מקור קצר, עבה וחרוטי המושלם לפיצוח זרעים קשים.'
      },
      {
        id: 'q_223_2',
        promptEn: 'What does a sunbird sip using its long curved beak?',
        options: [
          'Pond water.',
          'Sweet flower nectar.',
          'Tree sap.',
          'Tiny river shrimp.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהצופית טובלת מקור ארוך ומעוקל בתוך פרחים כדי לינוק צוף.'
      },
      {
        id: 'q_223_3',
        promptEn: 'How does knowing beak shapes help nature watchers?',
        options: [
          'It tells them how old the bird is.',
          'It helps them guess what the bird eats.',
          'It shows where the bird migrates in winter.',
          'It helps identify male and female songs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שזיהוי צורת המקור מאפשר לנחש מה הציפור אוכלת עוד לפני שרואים אותה צדה.'
      }
    ]
  },
  {
    id: 'story_224',
    titleHe: 'פינת המנוחה של ספריית בית הספר',
    instructionHe: 'קרא על השינוי שיצרה קבוצת תלמידות בכיתה ז׳ וענה.',
    categoryHe: 'בית ספר ורווחה',
    level: 'BASIC',
    sentences: [
      'When middle school started at Shaked School, several seventh graders found noisy crowded corridors between classes exhausting.',
      'Three friends—Noa, Lihi, and Yarden—asked the counselor if they could transform an unused corner behind the art room into a "Quiet Nook."',
      'With donated floor cushions, two soft rugs, and a small bookshelf of word puzzles and origami sheets, the corner looked cozy within one afternoon.',
      'Any student needing five peaceful minutes to take a breath or read quietly during break was welcome to slip off their shoes and sit inside.',
      'Teachers noticed right away that calmer breaks helped students return to afternoon lessons feeling focused and friendly.'
    ],
    wordBank: [
      { en: 'corridors', he: 'מסדרונות' },
      { en: 'exhausting', he: 'מתיש' },
      { en: 'nook', he: 'פינה נעימה' },
      { en: 'cushions', he: 'כריות' }
    ],
    questions: [
      {
        id: 'q_224_1',
        promptEn: 'Where did the three friends set up the "Quiet Nook"?',
        options: [
          'Inside the gym locker room.',
          'In an unused corner behind the art room.',
          'Under a tree beside the main gate.',
          'Inside the school library.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהן ביקשו להפוך פינה לא מנוצלת מאחורי חדר האמנות לפינה שקטה.'
      },
      {
        id: 'q_224_2',
        promptEn: 'What items were placed inside the Quiet Nook?',
        options: [
          'Desks and math flashcards.',
          'Floor cushions, soft rugs, word puzzles, and origami sheets.',
          'Beanbags and comic movies.',
          'Tea kettles and plastic cups.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהונחו שם כריות רצפה, שטיחים רכים ומדף עם תשבצים ודפי אוריגמי.'
      },
      {
        id: 'q_224_3',
        promptEn: 'How did the Quiet Nook affect afternoon lessons?',
        options: [
          'Students got sleepy and wanted to go home.',
          'Students returned feeling more focused and friendly.',
          'More kids stayed in the corridors.',
          'Breaks became five minutes shorter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהפסקות רגועות יותר עזרו לתלמידים לחזור לשיעורי אחר הצהריים ממוקדים וידידותיים.'
      }
    ]
  },
  {
    id: 'story_225',
    titleHe: 'מדוע ספורטאי מרתון שותים לפני שהם צמאים?',
    instructionHe: 'קרא על מאזן המים בגוף האדם וענה.',
    categoryHe: 'בריאות ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Roughly sixty percent of a young person\'s body weight is water—flowing in blood, cooling skin through sweat, and helping brain cells send crisp signals.',
      'During a sunny afternoon soccer practice, an active kid can easily lose half a liter of water through sweat without even noticing.',
      'Surprisingly, the human thirst alarm inside your brain turns on slightly late—only after your body has already lost noticeable water.',
      'Even mild dehydration of just two percent can slow reaction times, trigger tired headaches, and make math homework feel twice as hard.',
      'That is why coaches teach young players to take small sips of plain water every fifteen minutes rather than gulping a giant bottle only after feeling parched.'
    ],
    wordBank: [
      { en: 'sweat', he: 'זיעה' },
      { en: 'dehydration', he: 'התייבשות' },
      { en: 'reaction times', he: 'זמני תגובה' },
      { en: 'gulping', he: 'לגמוע בבת אחת' },
      { en: 'parched', he: 'צמא מאוד / יבש' }
    ],
    questions: [
      {
        id: 'q_225_1',
        promptEn: 'Why shouldn\'t athletes wait until they feel very thirsty to drink?',
        options: [
          'Cold water hurts the stomach during soccer.',
          'The brain\'s thirst alarm turns on late, after water is already lost.',
          'Drinking late makes shoes feel heavier.',
          'Water fountains close halfway through practice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שאזעקת הצמא במוח מופעלת באיחור קל, רק לאחר שהגוף כבר איבד כמות מים ניכרת.'
      },
      {
        id: 'q_225_2',
        promptEn: 'How can even mild two-percent dehydration affect a student?',
        options: [
          'It causes muscles to grow stiff overnight.',
          'It slows reaction times, triggers headaches, and makes thinking harder.',
          'It raises body temperature permanently.',
          'It makes food taste salty.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שאפילו התייבשות קלה של 2% מאטה תגובה, גורמת לכאבי ראש ומקשה על הכנת שיעורים.'
      },
      {
        id: 'q_225_3',
        promptEn: 'What drinking habit do coaches recommend during practice?',
        options: [
          'Drink sweet juice at the end of the game.',
          'Take small sips of plain water every fifteen minutes.',
          'Drink one full liter right before running.',
          'Wait until dinner at home.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שמאמנים מלמדים לקחת לגימות קטנות של מים רגילים כל רבע שעה.'
      }
    ]
  },
  {
    id: 'story_226',
    titleHe: 'מדוע ספירת הקרניזים בכפר הדרוזי שומרת על הגשם?',
    instructionHe: 'קרא על בורות המים העתיקים בגליל ובגולן וענה.',
    categoryHe: 'היסטוריה ומים',
    level: 'INTERMEDIATE',
    sentences: [
      'High atop rocky limestone hills in the Galilee and Carmel, villages receive heavy winter rains for four months followed by seven completely dry months.',
      'Long before steel water pipes reached mountain towns, builders carved deep bottle-shaped cisterns straight into solid bedrock beneath courtyards.',
      'Slanted stone roofs and smooth paved courtyards acted like giant funnels, guiding clean winter rainwater through clay channels right into the dark cisterns.',
      'Because sunlight could not enter the narrow covered opening at the top, cool water stayed fresh and algae-free all through scorching August.',
      'Today, several eco-friendly schools in Israel are reviving ancient rainwater cisterns to water classroom gardens without draining city water pipes.'
    ],
    wordBank: [
      { en: 'cisterns', he: 'בורות מים' },
      { en: 'bedrock', he: 'סלע אם (סלע יסוד)' },
      { en: 'funnels', he: 'משפכים' },
      { en: 'algae-free', he: 'ללא אצות' },
      { en: 'reviving', he: 'מחיים / משקמים' }
    ],
    questions: [
      {
        id: 'q_226_1',
        promptEn: 'How did mountain builders guide rainwater into underground cisterns?',
        options: [
          'By carrying buckets from nearby rivers.',
          'Using slanted roofs and paved courtyards as funnels with clay channels.',
          'By digging wells next to olive groves.',
          'By melting winter snow inside metal pots.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שגגות משופעים וחצרות מרוצפות פעלו כמשפכים שהזרימו מים בתעלות חרס לבורות.'
      },
      {
        id: 'q_226_2',
        promptEn: 'Why did stored rainwater stay fresh and algae-free through August?',
        options: [
          'Builders added sea salt every spring.',
          'Sunlight could not enter the narrow covered top opening.',
          'Fish lived inside the cisterns.',
          'Wind cooled the courtyard stones.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שמכיוון שאור השמש לא נכנס דרך הפתח הצר והמכוסה, המים הקרים נשארו טריים ונקיים מאצות.'
      },
      {
        id: 'q_226_3',
        promptEn: 'How are some eco-friendly schools using old cisterns today?',
        options: [
          'As storage rooms for sports balls.',
          'To water school gardens without using city pipe water.',
          'As cool summer classrooms.',
          'To teach rock climbing.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבתי ספר ירוקים מחיים את הבורות להשקיית גינות הלימוד בלי לצרוך מי ברז.'
      }
    ]
  },
  {
    id: 'story_227',
    titleHe: 'הכובע הסגול של משחק הזיכרון החי',
    instructionHe: 'קרא על משחק האנגלית החדש בחצר וענה.',
    categoryHe: 'אנגלית ומשחק',
    level: 'BASIC',
    sentences: [
      'During English week, teacher Liat invented an active outdoor game called "Word Tag" to help fifth graders review opposite adjectives.',
      'Each student pinned a large cardboard word card onto their shirt—like "heavy," "whisper," "ancient," or "tiny."',
      'At the blow of a whistle, everyone walked swiftly across the courtyard trying to find the classmate wearing their exact opposite word.',
      'Once "ancient" linked arms with "modern" and "whisper" found "shout," each pair hurried to sit down on a bench and invent one quick sentence.',
      'Laughing while dashing across the yard helped the students remember twenty pairs of adjectives far better than staring at a silent worksheet.'
    ],
    wordBank: [
      { en: 'opposite', he: 'הפך / מילה הפוכה' },
      { en: 'adjectives', he: 'שמות תואר' },
      { en: 'swiftly', he: 'בזריזות' },
      { en: 'dashing', he: 'לזנק / לרוץ מהר' }
    ],
    questions: [
      {
        id: 'q_227_1',
        promptEn: 'What kind of English words did "Word Tag" help fifth graders review?',
        options: [
          'Irregular past verbs.',
          'Opposite adjectives.',
          'Names of animals.',
          'Numbers and dates.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהמשחק עזר לתלמידי כיתה ה׳ לחזור על שמות תואר הפוכים.'
      },
      {
        id: 'q_227_2',
        promptEn: 'What did each pair have to do after finding their matching opposite?',
        options: [
          'Trade shirts immediately.',
          'Sit on a bench and invent one quick sentence.',
          'Run two laps around the court.',
          'Spell both words backward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שכל זוג מיהר לשבת על ספסל ולהמציא משפט מהיר.'
      },
      {
        id: 'q_227_3',
        promptEn: 'How many pairs of adjectives did the game help them remember?',
        options: [
          'Ten pairs.',
          'Fifteen pairs.',
          'Twenty pairs.',
          'Fifty pairs.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהמשחק עזר לתלמידים לזכור עשרים זוגות של שמות תואר.'
      }
    ]
  },
  {
    id: 'story_228',
    titleHe: 'מדוע ספורטאי שלג מורחים משחה שחורה מתחת לעיניים?',
    instructionHe: 'קרא על "שחור העין" במשחקי חוץ תחת השמש וענה.',
    categoryHe: 'ספורט ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch daytime baseball, football, or beach volleyball games under bright afternoon sunshine, and you may spot athletes wearing dark black stripes painted beneath both eyes.',
      'Those dark streaks—called "eye black"—are not team face paint for scaring opponents.',
      'Under fierce sunlight, light bounces brightly off an athlete\'s pale cheekbones straight up into their eyes, creating harsh glare that blurs flying balls.',
      'Just as dark black velvet inside a camera absorbs stray light, matte black grease or dark stickers beneath the eyes soak up extra glare.',
      'Noticeably, wild animals like cheetahs and falcons evolved dark black "tear stripes" below their eyes for the exact same reason when hunting on sunny plains.'
    ],
    wordBank: [
      { en: 'streaks', he: 'פסים' },
      { en: 'cheekbones', he: 'עצמות לחיים' },
      { en: 'glare', he: 'סנוור' },
      { en: 'matte', he: 'מאט (לא מבריק)' },
      { en: 'cheetahs', he: 'ברדלסים (צ׳יטות)' }
    ],
    questions: [
      {
        id: 'q_228_1',
        promptEn: 'Why do outdoor athletes wear dark black stripes beneath their eyes?',
        options: [
          'To scare rival players.',
          'To reduce harsh sunlight glare bouncing off their cheekbones.',
          'To protect skin from cold wind.',
          'To keep sweat out of their eyes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שפסי השחור סופגים אור עודף ומפחיתים סנוור שקופץ מעצמות הלחיים אל העיניים.'
      },
      {
        id: 'q_228_2',
        promptEn: 'What camera part works in a similar way to "eye black"?',
        options: [
          'Glass zoom lenses.',
          'Dark black velvet inside the camera that absorbs stray light.',
          'The silver metal flash.',
          'The shutter button.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שקטיפה שחורה בתוך מצלמה סופגת אור תועה באותו אופן.'
      },
      {
        id: 'q_228_3',
        promptEn: 'Which wild animals naturally have dark stripes under their eyes for the same reason?',
        options: [
          'Lions and zebras.',
          'Cheetahs and falcons.',
          'Polar bears and owls.',
          'Wolves and deer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שלברדלסים ולבזים יש "פסי דמע" שחורים מאותה סיבה ממש.'
      }
    ]
  },
  {
    id: 'story_229',
    titleHe: 'מפגש הגיטרות של יום חמישי בגינה',
    instructionHe: 'קרא על המפגש המוזיקלי הפתוח בשכונה וענה.',
    categoryHe: 'מוזיקה וקהילה',
    level: 'BASIC',
    sentences: [
      'Every Thursday evening during summer, an informal "Park Song Circle" gathers on the grassy slope near the pond in Ra\'anana Park.',
      'Unlike formal concerts with tickets and spotlights, anyone may bring an acoustic guitar, tambourine, or simply their singing voice.',
      'Twelve-year-old Nadav started attending with his uncle in May, knowing only three simple guitar chords: C, G, and D.',
      'Sitting beside patient adult players, Nadav watched their fingers change shapes smoothly and learned two classic Hebrew songs in a single month.',
      'Passersby walking their dogs often pause on nearby benches to clap along as gentle acoustic music drifts across the evening water.'
    ],
    wordBank: [
      { en: 'informal', he: 'לא רשמי' },
      { en: 'slope', he: 'מדרון' },
      { en: 'tambourine', he: 'תוף מרים' },
      { en: 'chords', he: 'אקורדים' },
      { en: 'passersby', he: 'עוברי אורח' }
    ],
    questions: [
      {
        id: 'q_229_1',
        promptEn: 'How is the "Park Song Circle" different from a formal concert?',
        options: [
          'It takes place indoors.',
          'There are no tickets or spotlights, and anyone can join in.',
          'Only professional singers are allowed.',
          'Electric amplifiers are required.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שבניגוד לקונצרט רשמי, אין כרטיסים או זרקורים וכל אחד יכול להביא כלי או להצטרף בשירה.'
      },
      {
        id: 'q_229_2',
        promptEn: 'How many guitar chords did Nadav know when he started in May?',
        options: [
          'Only one chord.',
          'Three simple chords.',
          'Ten chords.',
          'He had never held a guitar before.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שנדב ידע רק שלושה אקורדים פשוטים כשהצטרף במאי.'
      },
      {
        id: 'q_229_3',
        promptEn: 'How did Nadav learn two classic songs in a single month?',
        options: [
          'By watching online lessons at home.',
          'By watching patient adult players\' fingers beside him.',
          'By taking private lessons at school.',
          'By reading a thick chord dictionary.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שנדב ישב ליד נגנים מבוגרים סבלניים, צפה באצבעותיהם ולמד שני שירים בחודש.'
      }
    ]
  },
  {
    id: 'story_230',
    titleHe: 'מדוע ספינות קרח ארקטיות שוברות קרח בעזרת משקל?',
    instructionHe: 'קרא על כוחן של ספינות שוברות קרח וענה.',
    categoryHe: 'מדע והנדסה',
    level: 'ADVANCED',
    sentences: [
      'Ordinary steel cargo ships cannot sail through frozen Arctic seas because thick winter sea ice acts like a solid concrete wall.',
      'To open safe shipping lanes for supply boats, engineers build specialized vessels called icebreakers.',
      'Surprisingly, an icebreaker does not slice straight forward through frozen ice sheets with a sharp knife-like nose.',
      'Instead, its rounded, extra-thick steel bow slides smoothly UP onto the edge of the ice sheet—and then lets the ship\'s massive weight crush the ice downward until it snaps.',
      'Meanwhile, extra-wide rounded hulls prevent frozen ice blocks from squeezing the ship tightly, allowing it to back up and ram thick ridges safely.'
    ],
    wordBank: [
      { en: 'shipping lanes', he: 'נתיבי שיט' },
      { en: 'icebreakers', he: 'שוברות קרח' },
      { en: 'crush', he: 'למעוך / לשבור' },
      { en: 'ram', he: 'לנגוח' }
    ],
    questions: [
      {
        id: 'q_230_1',
        promptEn: 'Why do ordinary cargo ships fail to sail through Arctic winter ice?',
        options: [
          'Their engines freeze instantly.',
          'Thick sea ice acts like a solid concrete wall.',
          'Icebergs block every compass signal.',
          'Their paint peels off in cold water.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שקרח ימי עבה פועל כמו קיר בטון מוצק בפני אוניות משא רגילות.'
      },
      {
        id: 'q_230_2',
        promptEn: 'How does an icebreaker actually break thick ice?',
        options: [
          'It cuts the ice with hot steam jets.',
          'Its rounded bow slides onto the ice edge and crushes it downward with the ship\'s weight.',
          'It slices the ice with a razor-sharp steel blade.',
          'It drops anchors onto the ice from cranes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר ששוברת הקרח מחליקה עם חרטום עגול מעל שפת הקרח ומועכת אותו כלפי מטה בעזרת משקלה העצום.'
      },
      {
        id: 'q_230_3',
        promptEn: 'What protects the icebreaker from getting squeezed and trapped by ice blocks?',
        options: [
          'An extra-wide rounded hull.',
          'Two propellers at the front.',
          'Rubber bumpers around the deck.',
          'Heated water pipes along the sides.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שגוף האונייה הרחב והמעוגל מונע מגושי קרח למחוץ וללכוד אותה.'
      }
    ]
  },
  {
    id: 'story_231',
    titleHe: 'מדוע ספורטאי טניס ומרתון אוכלים בננות בהפסקה?',
    instructionHe: 'קרא על חטיף האנרגיה הטבעי במגרש וענה.',
    categoryHe: 'בריאות וספורט',
    level: 'BASIC',
    sentences: [
      'Watch a three-hour professional tennis match, and during brief changeover breaks you will almost always see players peeling fresh yellow bananas.',
      'Unlike heavy chocolate bars that sit slowly in the stomach during exercise, ripe bananas provide natural sugars that release quick fuel cleanly.',
      'Even better, bananas are packed with potassium—a vital mineral that helps muscles contract smoothly and reduces sudden leg cramps.',
      'Because bananas arrive in their own clean biodegradable wrapper, players can eat them neatly with sticky court fingers without touching dirt.',
      'Youth coaches across Israel recommend packing a ripe banana alongside water for tournament mornings instead of sugary soda.'
    ],
    wordBank: [
      { en: 'changeover', he: 'החלפת צדדים / הפסקה קצרה' },
      { en: 'potassium', he: 'אשלגן' },
      { en: 'cramps', he: 'התכווצויות שרירים' },
      { en: 'biodegradable', he: 'מתכלה באופן טבעי' }
    ],
    questions: [
      {
        id: 'q_231_1',
        promptEn: 'Why are bananas better than heavy chocolate bars during a tennis match?',
        options: [
          'Chocolate melts on court benches.',
          'Bananas provide natural sugars that release quick fuel without sitting heavily.',
          'Bananas make players feel less thirsty.',
          'Chocolate is banned by tennis referees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שבניגוד לשוקולד כבד, בננות מספקות סוכרים טבעיים שמשחררים אנרגיה מהירה ונקייה.'
      },
      {
        id: 'q_231_2',
        promptEn: 'Which important mineral in bananas helps prevent leg cramps?',
        options: [
          'Calcium.',
          'Iron.',
          'Potassium.',
          'Salt.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שבננות עשירות באשלגן (potassium), המסייע לשרירים לפעול חלק ומפחית התכווצויות.'
      },
      {
        id: 'q_231_3',
        promptEn: 'What neat advantage does a banana peel offer on dusty courts?',
        options: [
          'It wipes sweat off the racket.',
          'It acts as a clean natural wrapper so dusty fingers do not touch the fruit.',
          'It cools down warm water bottles.',
          'It marks lines on clay courts.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהבננה מגיעה באריזה טבעית משלה, כך שהשחקן אוכל נקי מבלי לגעת בפרי בידיים מלוכלכות.'
      }
    ]
  },
  {
    id: 'story_232',
    titleHe: 'פינת הציור של בית הקפה השכונתי',
    instructionHe: 'קרא על הקשר בין אמנים צעירים לבית הקפה וענה.',
    categoryHe: 'אמנות וקהילה',
    level: 'BASIC',
    sentences: [
      'A cozy corner cafe in Kiryat Tivon had long blank plaster walls above its wooden tables that always looked too bare.',
      'Instead of hanging expensive framed prints from a catalog, owner Michal invited middle school art students to exhibit their work for free.',
      'Every two months, a different class chooses a theme—such as "Galilee Spring," "My Street," or "Dream Machines"—and hangs twelve original paintings.',
      'Each small canvas bears a neat card showing the young artist\'s first name, grade, and two sentences explaining their idea.',
      'Neighbors love sipping morning coffee surrounded by fresh student creativity, and young painters burst with pride seeing their art displayed publicly.'
    ],
    wordBank: [
      { en: 'plaster', he: 'טיח / קיר גבס' },
      { en: 'exhibit', he: 'להציג בתערוכה' },
      { en: 'theme', he: 'נושא' },
      { en: 'canvas', he: 'בד ציור (קנבס)' }
    ],
    questions: [
      {
        id: 'q_232_1',
        promptEn: 'How often does the art display at the cafe change?',
        options: [
          'Every week.',
          'Every two months.',
          'Once a year.',
          'Every six months.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שבכל חודשיים כיתה אחרת בוחרת נושא ותולה שנים-עשר ציורים מקוריים.'
      },
      {
        id: 'q_232_2',
        promptEn: 'What information appears on the card beside each painting?',
        options: [
          'The price of the canvas.',
          'The student\'s first name, grade, and a short explanation.',
          'The name of the art store.',
          'How many hours it took to paint.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שעל הכרטיס רשומים שם פרטי, כיתה ושני משפטים המסבירים את הרעיון.'
      },
      {
        id: 'q_232_3',
        promptEn: 'How much did the students pay to exhibit their paintings?',
        options: [
          'Twenty shekels per canvas.',
          'Nothing—owner Michal invited them for free.',
          'They traded paintings for coffee.',
          'The school paid a monthly rent.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שבעלת בית הקפה הזמינה את התלמידים להציג בחינם.'
      }
    ]
  },
  {
    id: 'story_233',
    titleHe: 'מדוע ספינות קדומות חיברו קלפים משולשים לתרנים?',
    instructionHe: 'קרא על ההמצאה ששינתה את הספנות העתיקה וענה.',
    categoryHe: 'היסטוריה והמצאות',
    level: 'INTERMEDIATE',
    sentences: [
      'Early Egyptian and Roman cargo ships used giant square sails hung horizontally across the wooden mast.',
      'Square sails worked wonderfully when steady wind blew straight from behind the ship, pushing it briskly across open water.',
      'However, if the wind shifted sideways, square-sailed ships struggled terribly and often stayed stuck inside harbors waiting days for favorable weather.',
      'Around two thousand years ago, Mediterranean sailors popularized a sleek triangular sail called the "lateen sail" slanted diagonally along the mast.',
      'Because a curved triangular sail could catch side breezes cleanly, trading vessels sailed faster in changing winds and opened year-round sea routes.'
    ],
    wordBank: [
      { en: 'briskly', he: 'במהירות / במרץ' },
      { en: 'favorable', he: 'נוח / מתאים' },
      { en: 'popularized', he: 'הפכו לנפוץ' },
      { en: 'diagonally', he: 'באלכסון' }
    ],
    questions: [
      {
        id: 'q_233_1',
        promptEn: 'When did ancient square sails work best?',
        options: [
          'When wind blew straight from behind the ship.',
          'When sailing sideways along rocky cliffs.',
          'During calm windless mornings.',
          'During strong winter storms.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמפרשים מרובעים פעלו נהדר כשהרוח נשבה ישר מאחורי הספינה.'
      },
      {
        id: 'q_233_2',
        promptEn: 'What was the main shape of the "lateen sail"?',
        options: [
          'Round like a circle.',
          'Triangular and slanted diagonally.',
          'Narrow and rectangular.',
          'Diamond-shaped.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שזהו מפרש משולש המתוח באלכסון לאורך התורן.'
      },
      {
        id: 'q_233_3',
        promptEn: 'How did the lateen sail improve Mediterranean sea trade?',
        options: [
          'Ships could catch side breezes and sail year-round without waiting days.',
          'Sails needed half as much rope.',
          'Ships carried twice as many heavy stones.',
          'Sailors stopped needing wooden oars.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2, 4],
        explanationHe: 'במשפטים 3 ו-5 מוסבר שהמפרש המשולש קלט רוחות צד ואפשר שיט לאורך כל השנה בלי להיתקע בנמלים.'
      }
    ]
  },
  {
    id: 'story_234',
    titleHe: 'קבוצת הכתיבה הצעירה של עיתון השכונה',
    instructionHe: 'קרא על הכתבים הצעירים במבשרת ציון וענה.',
    categoryHe: 'תקשורת ובית ספר',
    level: 'BASIC',
    sentences: [
      'Every two months, residents of Mevaseret Zion find a crisp four-page printed bulletin titled "Our Street" inside their lobby mailboxes.',
      'Unlike national newspapers filled with distant politics, every single article inside "Our Street" is written by local kids aged ten to thirteen.',
      'Twelve-year-old reporter Shira recently interviewed the baker who wakes up at three a.m. and the gardener who tends the roundabouts.',
      'Before printing, a retired journalist volunteers one evening a week to help the kids check facts, sharpen headlines, and edit clear paragraphs.',
      'Reading local good-news stories written by neighborhood youths has become a favorite Thursday afternoon habit for hundreds of families.'
    ],
    wordBank: [
      { en: 'bulletin', he: 'עלון חדשות' },
      { en: 'roundabouts', he: 'כיכרות תנועה' },
      { en: 'journalist', he: 'עיתונאי' },
      { en: 'edit', he: 'לערוך (טקסט)' }
    ],
    questions: [
      {
        id: 'q_234_1',
        promptEn: 'Who writes all the articles inside the "Our Street" bulletin?',
        options: [
          'Retired teachers.',
          'Local kids aged ten to thirteen.',
          'Town council workers.',
          'Parents from elementary schools.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכל כתבה בעלון נכתבת על ידי ילדים מקומיים בגילי עשר עד שלוש-עשרה.'
      },
      {
        id: 'q_234_2',
        promptEn: 'Who did twelve-year-old Shira interview recently?',
        options: [
          'The city mayor and a bus driver.',
          'A baker who wakes at three a.m. and a town gardener.',
          'Two soccer coaches.',
          'A bookstore owner and a librarian.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין ששירה ראיינה את האופה שקם בשלוש לפנות בוקר ואת הגנן שמטפח את הכיכרות.'
      },
      {
        id: 'q_234_3',
        promptEn: 'How does the retired journalist help the young reporters?',
        options: [
          'He delivers bulletins to every mailbox.',
          'He helps check facts, sharpen headlines, and edit paragraphs.',
          'He takes all the photographs.',
          'He pays for the paper printing.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שעיתונאי בגמלאות מתנדב לעזור בבדיקת עובדות, חידוד כותרות ועריכה.'
      }
    ]
  },
  {
    id: 'story_235',
    titleHe: 'מדוע ספורטאי טניס ומרוצי סקי חובשים משקפי שלג כתומים?',
    instructionHe: 'קרא על צבעי העדשות בשלג ובאובך וענה.',
    categoryHe: 'מדע וספורט',
    level: 'INTERMEDIATE',
    sentences: [
      'When skiers glide down cloudy snow slopes on Mount Hermon, white snow and white fog blend into one flat pale sheet—making bumps nearly invisible.',
      'That tricky visual condition, known as "flat light," makes judging dips or icy patches dangerous even for experienced skiers.',
      'If you check ski goggles in a sports store, you will notice many lenses are tinted bright amber, rose, or warm yellow rather than dark gray.',
      'Those warm tints filter out scattered blue light wavelengths that bounce everywhere in fog and haze.',
      'By cutting blue haze away, amber lenses sharpen shadows and contrast across the snow, letting skiers spot subtle hills clearly in overcast weather.'
    ],
    wordBank: [
      { en: 'slopes', he: 'מדרונות' },
      { en: 'dips', he: 'שקעים' },
      { en: 'tinted', he: 'בעל גוון' },
      { en: 'contrast', he: 'ניגודיות' },
      { en: 'overcast', he: 'מעונן' }
    ],
    questions: [
      {
        id: 'q_235_1',
        promptEn: 'What problem does "flat light" cause on cloudy ski slopes?',
        options: [
          'Snow melts faster under gray skies.',
          'White snow and white fog blend together, hiding bumps and dips.',
          'Skiers get blinded by bright yellow sunshine.',
          'Goggles freeze shut in minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 מוסבר שבמזג אוויר מעונן השלג והערפל מתמזגים למשטח חיוור שבו שקעים ובליטות נעלמים.'
      },
      {
        id: 'q_235_2',
        promptEn: 'Which light wavelengths do amber and yellow lenses filter out?',
        options: [
          'Red wavelengths.',
          'Scattered blue light wavelengths.',
          'Green wavelengths.',
          'All light rays equally.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שעדשות בגוון חם מסננות גלי אור כחולים המתפזרים בערפל ובאובך.'
      },
      {
        id: 'q_235_3',
        promptEn: 'How do amber lenses help skiers in overcast weather?',
        options: [
          'They warm up the skin around the eyes.',
          'They sharpen shadows and contrast so bumps are easier to see.',
          'They turn gray skies bright blue.',
          'They prevent fog from sticking to gloves.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שעדשות ענבריות מחדדות צללים וניגודיות ומאפשרות לראות גבעות קטנות בבירור.'
      }
    ]
  },
  {
    id: 'story_236',
    titleHe: 'מדוע ספירת הקרניזים בקול תמנון היא ללא עצמות?',
    instructionHe: 'קרא על כוח הגמישות של התמנונים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'A giant Pacific octopus can weigh twenty kilograms and stretch over three meters across—yet squeeze its entire body cleanly through a coin-sized pipe.',
      'How can such a large, muscular creature pass through an opening narrower than an apricot?',
      'Unlike fish, frogs, or mammals, an octopus has zero bones anywhere inside its body—no spine, no ribs, and no skull.',
      'The single hard structure inside an octopus is its sharp parrot-like beak at the center of its mouth.',
      'As long as a crack in a coral reef is wide enough for that small beak to slip through, every soft arm and organ follows smoothly behind.'
    ],
    wordBank: [
      { en: 'muscular', he: 'שרירי' },
      { en: 'ribs', he: 'צלעות' },
      { en: 'skull', he: 'גולגולת' },
      { en: 'organ', he: 'איבר' }
    ],
    questions: [
      {
        id: 'q_236_1',
        promptEn: 'What allows a large octopus to squeeze through a coin-sized opening?',
        options: [
          'Its ribs fold flat like an umbrella.',
          'It has no bones anywhere in its body except a small mouth beak.',
          'It shrinks when scared.',
          'Its arms detach and regrow.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3, 4],
        explanationHe: 'במשפטים 3–5 כתוב שלתמנון אין עצמות כלל, והחלק הקשיח היחיד בגופו הוא המקור הקטן במרכז פיו.'
      },
      {
        id: 'q_236_2',
        promptEn: 'What does the single hard part inside an octopus look like?',
        options: [
          'A flat seashell.',
          'A sharp parrot-like beak.',
          'A thin fishbone.',
          'A round marble.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהחלק הקשיח היחיד הוא מקור חד דמוי מקור תוכי.'
      },
      {
        id: 'q_236_3',
        promptEn: 'How big can a giant Pacific octopus grow?',
        options: [
          'About fifty centimeters long.',
          'Twenty kilograms and over three meters across.',
          'Five kilograms and one meter long.',
          'Less than two kilograms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון נאמר שתמנון פסיפי ענק יכול לשקול עשרים קילוגרם ולהגיע למוטת זרועות של מעל שלושה מטרים.'
      }
    ]
  },
  {
    id: 'story_237',
    titleHe: 'ארוחת הערב של יום שישי ללא שאריות',
    instructionHe: 'קרא על השינוי במטבח של משפחת לוי וענה.',
    categoryHe: 'אוכל וקיימות',
    level: 'BASIC',
    sentences: [
      'Every Sunday morning, Mrs. Levy noticed half-eaten pieces of roast potato, wilted parsley, and leftover rice sitting untouched in the back of the fridge.',
      'Realizing how much good food ended up in the bin each week, eleven-year-old Nadav proposed "Zero-Waste Sunday" dinners.',
      'Instead of cooking a brand-new meal on Sunday nights, the whole family empties every leftover container onto the kitchen counter and gets creative.',
      'Leftover roasted vegetables become warm omelet fillings, soft bread cubes turn into crunchy garlic croutons, and plain rice transforms into crispy fried rice with egg and peas.',
      'Within two months, the family cut their food trash nearly in half and saved hundreds of shekels on monthly groceries.'
    ],
    wordBank: [
      { en: 'wilted', he: 'נבול' },
      { en: 'leftovers', he: 'שאריות מזון' },
      { en: 'croutons', he: 'קרוטונים' },
      { en: 'groceries', he: 'מצרכי מכולת' }
    ],
    questions: [
      {
        id: 'q_237_1',
        promptEn: 'Why did Nadav suggest "Zero-Waste Sunday" dinners?',
        options: [
          'Nobody wanted to wash pots on Sundays.',
          'Too much leftover food from the fridge was ending up in the trash.',
          'Supermarkets were closed on Sundays.',
          'He wanted to learn how to bake bread.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שאמא שמה לב לשאריות אוכל במקרר שנזרקות לפח, ונדב הציע ארוחות ללא בזבוז.'
      },
      {
        id: 'q_237_2',
        promptEn: 'What does the family make out of leftover soft bread cubes?',
        options: [
          'Sweet bread pudding.',
          'Crunchy garlic croutons.',
          'Breadcrumbs for fish.',
          'Warm toast with jam.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שקוביות לחם רך הופכות לקרוטונים פריכים עם שום.'
      },
      {
        id: 'q_237_3',
        promptEn: 'What two benefits did the family see after two months?',
        options: [
          'Cleaner dishes and faster cooking.',
          'Food trash was cut nearly in half and they saved money on groceries.',
          'Everyone learned to make omelets.',
          'The refrigerator had room for ice cream.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שפסולת המזון נחתכה כמעט בחצי והם חסכו מאות שקלים בקניות.'
      }
    ]
  },
  {
    id: 'story_238',
    titleHe: 'מדוע לעטלפים, ינשופים ולווייתנים יש אוזניים לא סימטריות?',
    instructionHe: 'קרא על השמיעה התלת-ממדית של הינשוף וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'ADVANCED',
    sentences: [
      'Our two human ears sit neatly at the exact same height on opposite sides of our head, making it easy to tell whether a car horn comes from the left or right.',
      'A hunting barn owl, however, needs to know not just left or right—it must also pinpoint whether a quiet mouse is hiding high on a branch or low beneath snow.',
      'Look carefully under the facial feathers of many nocturnal owls, and you will discover a surprising secret: their left ear opening sits noticeably higher than their right ear.',
      'When a tiny twig snaps below, the sound reaches one ear a split second earlier and slightly louder than the other.',
      'By comparing both left-right and up-down differences instantly inside its brain, an owl can catch a hidden mouse in pitch darkness on the first silent dive.'
    ],
    wordBank: [
      { en: 'pinpoint', he: 'לאתר במדויק' },
      { en: 'nocturnal', he: 'פעיל לילה' },
      { en: 'twig', he: 'זרד / ענף דק' },
      { en: 'pitch darkness', he: 'חושך מוחלט' }
    ],
    questions: [
      {
        id: 'q_238_1',
        promptEn: 'How are a barn owl\'s ear openings placed differently from human ears?',
        options: [
          'Both ears sit right on top of its beak.',
          'One ear opening sits noticeably higher than the other.',
          'Owls only have one functioning ear.',
          'Both ears face straight backward.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שפתח האוזן השמאלית של התנשמת נמצא גבוה יותר מפתח האוזן הימנית.'
      },
      {
        id: 'q_238_2',
        promptEn: 'Why is uneven ear height useful for an owl hunting at night?',
        options: [
          'It keeps cold wind out of its feathers.',
          'It lets the owl tell both left-right and up-down sound locations.',
          'It helps the owl hear louder wingbeats.',
          'It improves eyesight in snow.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 3, 4],
        explanationHe: 'במשפטים 2 ו-4–5 מוסבר שגובה האוזניים השונה מאפשר לתנשמת להשוות הפרשי זמן ועוצמה כדי לדעת גם גובה (למעלה-למטה) וגם צד.'
      },
      {
        id: 'q_238_3',
        promptEn: 'Where are the owl\'s ear openings hidden?',
        options: [
          'Behind its back neck feathers.',
          'Under its facial feathers.',
          'Just above its eyes.',
          'Near the base of its wings.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהאוזניים מסתתרות מתחת לנוצות הפנים.'
      }
    ]
  },
  {
    id: 'story_239',
    titleHe: 'פינת החלומות של קבוצת האסטרונומיה',
    instructionHe: 'קרא על התצפית בחצר בית הספר וענה.',
    categoryHe: 'חלל וחינוך',
    level: 'BASIC',
    sentences: [
      'Once a month during clear evenings, the schoolyard of Rimon School stays open late for "Family Moon Night."',
      'Science teacher Mr. Ron sets up two sturdy white telescopes near the basketball hoop and aims them carefully at bright craters on the moon.',
      'Even without expensive lenses, students waiting in line learn how to spot the dark flat plains ancient astronomers mistook for lunar "seas."',
      'While waiting their turn at the eyepiece, families sip hot cocoa and use a free star chart app to locate Jupiter and Venus.',
      'Seeing real mountain shadows inside moon craters inspires dozens of kids to borrow space books from the library the very next morning.'
    ],
    wordBank: [
      { en: 'craters', he: 'מכתשים' },
      { en: 'plains', he: 'מישורים' },
      { en: 'eyepiece', he: 'עינית (של טלסקופ)' },
      { en: 'inspires', he: 'מעורר השראה' }
    ],
    questions: [
      {
        id: 'q_239_1',
        promptEn: 'How often does Rimon School host "Family Moon Night"?',
        options: [
          'Every Friday night.',
          'Once a month during clear evenings.',
          'Twice a year in winter.',
          'Every full moon in summer only.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ש"ליל ירח משפחתי" מתקיים פעם בחודש בערבים בהירים.'
      },
      {
        id: 'q_239_2',
        promptEn: 'What did ancient astronomers mistake the moon\'s dark flat plains for?',
        options: [
          'Deep forests.',
          'Lunar seas.',
          'Thick snow clouds.',
          'Giant black shadows from Earth.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שאסטרונומים קדומים טעו וחשבו שהמישורים השטוחים והכהים הם "ימים" על הירח.'
      },
      {
        id: 'q_239_3',
        promptEn: 'What do students often do the morning after looking through the telescopes?',
        options: [
          'Draw moon maps in art class.',
          'Borrow space books from the school library.',
          'Ask Mr. Ron to buy a bigger basketball hoop.',
          'Build telescopes out of paper.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שצפייה בצללי ההרים מעודדת עשרות ילדים לשאול ספרי חלל מהספרייה למחרת בבוקר.'
      }
    ]
  },
  {
    id: 'story_240',
    titleHe: 'מדוע ספורטאים שותים מיץ סלק לפני מרוצים?',
    instructionHe: 'קרא על המחקר המדעי בירקות השורש וענה.',
    categoryHe: 'מדע וספורט',
    level: 'ADVANCED',
    sentences: [
      'Walk past a cycling team\'s breakfast table before an international stage race, and you might spot cyclists drinking tall glasses of deep purple beetroot juice.',
      'Why would athletes choose earthy vegetable juice over sweet sports drinks?',
      'Sports nutritionists discovered that red beets are naturally rich in harmless compounds called nitrates.',
      'Inside the human body, nitrates gently widen blood vessels and help tiny muscle cells produce energy using slightly less oxygen.',
      'Laboratory treadmill tests showed cyclists who drank beetroot juice before riding could pedal at top speed nearly fifteen percent longer before growing exhausted.'
    ],
    wordBank: [
      { en: 'beetroot', he: 'סלק' },
      { en: 'nutritionists', he: 'תזונאים' },
      { en: 'nitrates', he: 'ניטרטים (מלחי חנקן)' },
      { en: 'treadmill', he: 'הליכון / מסילה' },
      { en: 'exhausted', he: 'מותש' }
    ],
    questions: [
      {
        id: 'q_240_1',
        promptEn: 'What natural compounds found in red beets help athletes?',
        options: [
          'Natural sugars.',
          'Nitrates.',
          'Vitamin C.',
          'Iron salts.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שסלק עשיר באופן טבעי בתרכובות הנקראות ניטרטים.'
      },
      {
        id: 'q_240_2',
        promptEn: 'How do nitrates help leg muscles during hard cycling?',
        options: [
          'They cool muscles down in hot air.',
          'They widen blood vessels and help cells produce energy using less oxygen.',
          'They block pain signals in knees.',
          'They store extra water inside blood cells.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שניטרטים מרחיבים בעדינות כלי דם ועוזרים לתאי השריר לייצר אנרגיה בפחות חמצן.'
      },
      {
        id: 'q_240_3',
        promptEn: 'How much longer could cyclists pedal at top speed in lab tests after drinking beetroot juice?',
        options: [
          'About two percent longer.',
          'Nearly fifteen percent longer.',
          'Fifty percent longer.',
          'Twice as long.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבבדיקות מעבדה רוכבים ששתו מיץ סלק התמידו במהירות שיא כמעט 15% יותר זמן.'
      }
    ]
  },
  {
    id: 'story_241',
    titleHe: 'אוטובוס המיחזור של מוצרי החשמל הקטנים',
    instructionHe: 'קרא על הפתרון החכם לפסולת האלקטרונית וענה.',
    categoryHe: 'קיימות וטכנולוגיה',
    level: 'BASIC',
    sentences: [
      'Almost every family has a kitchen drawer stuffed with tangled old phone chargers, broken earphones, and dead remote controls.',
      'Throwing old electronics into regular street trash is harmful because tiny batteries and circuit boards contain metals that can leak into soil.',
      'To make proper recycling effortless, the city of Givatayim partnered with local middle schools to install bright turquoise "E-Waste Boxes" in school lobbies.',
      'Students brought outgrown keyboards, old computer mice, and tangled cables from home during Eco Week.',
      'Certified recycling teams later collected the boxes to safely recover useful copper and aluminum for new products.'
    ],
    wordBank: [
      { en: 'chargers', he: 'מטענים' },
      { en: 'circuit boards', he: 'לוחות מעגלים אלקטרוניים' },
      { en: 'leak', he: 'לדלוף' },
      { en: 'certified', he: 'מוסמך' },
      { en: 'recover', he: 'להפיק מחדש / לחלץ' }
    ],
    questions: [
      {
        id: 'q_241_1',
        promptEn: 'Why shouldn\'t old chargers and remote controls go into regular trash?',
        options: [
          'They take up too much room in garbage trucks.',
          'Batteries and circuit boards contain metals that can leak into soil.',
          'Trash bins are only for paper and food.',
          'Old cables melt in summer sun.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שסוללות ולוחות אלקטרוניים מכילים מתכות שעלולות לדלוף לקרקע.'
      },
      {
        id: 'q_241_2',
        promptEn: 'Where did Givatayim place the turquoise "E-Waste Boxes"?',
        options: [
          'Inside neighborhood supermarkets.',
          'In school lobbies.',
          'Beside bus stops.',
          'At public library entrances.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהתיבות הוצבו במבואות (לובי) של בתי הספר.'
      },
      {
        id: 'q_241_3',
        promptEn: 'Which useful metals did the certified recycling teams recover?',
        options: [
          'Gold and silver.',
          'Copper and aluminum.',
          'Iron and lead.',
          'Zinc and tin.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שצוותי המיחזור המוסמכים הפיקו מחדש נחושת ואלומיניום שימושיים.'
      }
    ]
  },
  {
    id: 'story_242',
    titleHe: 'מדוע ספינות טרופות הופכות לשוניות אלמוגים?',
    instructionHe: 'קרא על החיים התת-ימיים באילת וענה.',
    categoryHe: 'ים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'Out on flat, sandy ocean bottoms, small fish and colorful coral polyps actually struggle to find solid places to attach and hide.',
      'When an old retired steel boat is carefully cleaned of fuel and sunk on purpose in deep sand, something magical happens within months.',
      'First, microscopic green algae and tiny barnacles coat the iron hull, turning smooth metal into a rough underwater apartment building.',
      'Soon, colorful soft corals, sponges, and bright sea anemones settle onto the decks, drawing schools of yellow snappers and shy octopuses.',
      'Off Eilat\'s coast, sunken ships have turned empty sandy beds into thriving artificial reefs that also relieve tourist pressure from delicate natural coral gardens.'
    ],
    wordBank: [
      { en: 'polyps', he: 'פוליפים (יצורי אלמוג)' },
      { en: 'sunk', he: 'הוטבע' },
      { en: 'sea anemones', he: 'שושנות ים' },
      { en: 'thriving', he: 'משגשג' },
      { en: 'relieve pressure', he: 'להקל את העומס' }
    ],
    questions: [
      {
        id: 'q_242_1',
        promptEn: 'Why do small fish and corals struggle on flat sandy ocean bottoms?',
        options: [
          'The water is too warm there.',
          'They have few solid places to attach and hide.',
          'Strong waves wash away all sand.',
          'Sharks patrol sandy floors constantly.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעל קרקעית חולית שטוחה דגים קטנים ואלמוגים מתקשים למצוא מקומות מוצקים להיאחז ולהסתתר.'
      },
      {
        id: 'q_242_2',
        promptEn: 'What must workers do BEFORE sinking an old retired boat to build a reef?',
        options: [
          'Paint it bright coral pink.',
          'Carefully clean it of fuel.',
          'Fill the decks with sand.',
          'Remove all metal ladders.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שמנקים את הסירה הישנה מדלק בקפידה לפני הטבעתה.'
      },
      {
        id: 'q_242_3',
        promptEn: 'How do artificial ship reefs help natural coral gardens in Eilat?',
        options: [
          'They block big waves from hitting beaches.',
          'They draw divers away, relieving tourist pressure on delicate natural reefs.',
          'They provide food for visiting dolphins.',
          'They stop algae from growing.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר ששוניות מלאכותיות מקלות את עומס התיירים והצוללנים על שוניות האלמוגים הטבעיות העדינות.'
      }
    ]
  },
  {
    id: 'story_243',
    titleHe: 'סיפור השלטים של מרתון בית הספר',
    instructionHe: 'קרא על כוח העידוד ביום הספורט וענה.',
    categoryHe: 'ספורט וערכים',
    level: 'BASIC',
    sentences: [
      'At the annual two-kilometer fun run around the school park, sixth grader Liam twisted his shoelace right at the start and fell behind the entire pack.',
      'Running alone near the back while faster kids were already far ahead made Liam feel discouraged halfway through the second lap.',
      'Suddenly, as he rounded the corner by the oak trees, third-grade students lined the grass waving bright cardboard signs reading "KEEP GOING!" and "YOU CAN DO IT!"',
      'Two classmates who had already crossed the finish line even jogged beside Liam for the final hundred meters cheering him on.',
      'Liam crossed the finish banner breathing hard with a huge grin—learning that encouragement matters even more than coming in first.'
    ],
    wordBank: [
      { en: 'twisted', he: 'הסתבך / הסתובב' },
      { en: 'pack', he: 'דבוקת הרצים' },
      { en: 'discouraged', he: 'מיואש / מוחלש' },
      { en: 'encouragement', he: 'עידוד' }
    ],
    questions: [
      {
        id: 'q_243_1',
        promptEn: 'Why did Liam fall behind the other runners at the start?',
        options: [
          'He tripped on a park bench.',
          'His shoelace got twisted right at the start.',
          'He stopped to drink water.',
          'He started on the wrong path.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששרוך הנעל של ליאם הסתבך מיד בזינוק והוא נשאר מאחור.'
      },
      {
        id: 'q_243_2',
        promptEn: 'What were the third-grade students doing by the oak trees?',
        options: [
          'Handing out cold oranges.',
          'Waving encouraging cardboard signs like "KEEP GOING!"',
          'Taking photos of the fastest runners.',
          'Measuring lap times.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שתלמידי כיתה ג׳ עמדו עם שלטי קרטון מעודדים.'
      },
      {
        id: 'q_243_3',
        promptEn: 'What did two classmates who had already finished do for Liam?',
        options: [
          'They carried his backpack.',
          'They jogged beside him for the last hundred meters cheering.',
          'They waited for him at the water fountain.',
          'They gave him their winner ribbons.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב ששני חברים שכבר סיימו רצו לצדו במאה המטרים האחרונים ועודדו אותו.'
      }
    ]
  },
  {
    id: 'story_244',
    titleHe: 'מדוע לעטלפים, ינשופים וצבאים יש עצמות חלולות?',
    instructionHe: 'קרא על סוד התעופה של הציפורים וענה.',
    categoryHe: 'ציפורים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Pick up an average pigeon or eagle feather, and it feels almost weightless in your palm—yet feathers are only half the secret of how birds lift into the clouds.',
      'Inside a dog, horse, or human body, leg and arm bones are heavy and filled with dense solid marrow.',
      'If an eagle carried solid mammal bones of the same size, its heavy skeleton would keep the giant bird glued to the ground.',
      'Instead, most flying birds possess remarkably light, hollow bones criss-crossed inside by tiny honeycomb-like bone bridges called struts.',
      'Just like hollow metal beams holding up modern skyscraper roofs, those airy strut bridges keep bird skeletons super strong while weighing almost nothing.'
    ],
    wordBank: [
      { en: 'weightless', he: 'חסר משקל' },
      { en: 'marrow', he: 'מח עצם' },
      { en: 'skeleton', he: 'שלד' },
      { en: 'struts', he: 'תמוכות / חיזוקים פנימיים' },
      { en: 'skyscraper', he: 'גורד שחקים' }
    ],
    questions: [
      {
        id: 'q_244_1',
        promptEn: 'How are most flying birds\' bones different from mammal bones?',
        options: [
          'Bird bones are made of soft rubber.',
          'Bird bones are hollow with tiny inner support bridges.',
          'Birds have twice as many leg bones.',
          'Bird bones bend easily like plastic.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 3],
        explanationHe: 'במשפטים 2 ו-4 מוסבר שעצמות יונקים מלאות וכבדות, בעוד עצמות ציפורים חלולות ומחוזקות מבפנים בגשרונים דמויי חלת דבש.'
      },
      {
        id: 'q_244_2',
        promptEn: 'What prevents hollow bird bones from breaking easily?',
        options: [
          'Thick layers of skin.',
          'Tiny honeycomb-like inner struts inside the bone.',
          'Warm blood flowing faster.',
          'Feathers wrapped tightly around the wings.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שהתמוכות הפנימיות שומרות על חוזק עצום של השלד למרות משקלו הקל.'
      },
      {
        id: 'q_244_3',
        promptEn: 'What human structures use a similar hollow-beam engineering idea?',
        options: [
          'Submarines.',
          'Modern skyscraper roofs.',
          'Car tires.',
          'Wooden sailboats.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהרעיון דומה לקורות מתכת חלולות המחזיקות גגות של גורדי שחקים.'
      }
    ]
  },
  {
    id: 'story_245',
    titleHe: 'פינת הפאזלים של בית הספר',
    instructionHe: 'קרא על היוזמה של ספריית בית הספר וענה.',
    categoryHe: 'למידה ומשחק',
    level: 'BASIC',
    sentences: [
      'When rainy winter days kept students indoors during long breaks, the school library grew packed within five minutes of the bell.',
      'Not everyone wanted to read silently for twenty minutes, yet running or loud games were not allowed among bookshelves.',
      'Librarian Orna set up a round oak table in the sunny corner and poured out a giant thousand-piece jigsaw puzzle showing a colorful world map.',
      'Anyone could sit down for three minutes between classes, snap two ocean or mountain pieces into place, and leave for the next student to continue.',
      'Within ten days, dozens of different kids from grades three through six had collaborated silently to finish the entire world map together.'
    ],
    wordBank: [
      { en: 'packed', he: 'עמוס / צפוף' },
      { en: 'jigsaw puzzle', he: 'פאזל הרכבה' },
      { en: 'snap into place', he: 'לחבר למקום' },
      { en: 'collaborated', he: 'שיתפו פעולה' }
    ],
    questions: [
      {
        id: 'q_245_1',
        promptEn: 'Why did the school library get crowded during winter breaks?',
        options: [
          'Books were being given away for free.',
          'Rainy weather kept students indoors.',
          'The cafeteria was closed.',
          'Computers had new games.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שימי חורף גשומים השאירו את התלמידים בפנים בהפסקות הארוכות.'
      },
      {
        id: 'q_245_2',
        promptEn: 'What picture did the thousand-piece jigsaw puzzle show?',
        options: [
          'A forest of pine trees.',
          'A colorful world map.',
          'Outer space planets.',
          'A busy train station.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהספרנית הניחה פאזל בן אלף חלקים של מפת עולם צבעונית.'
      },
      {
        id: 'q_245_3',
        promptEn: 'How long did it take students from different grades to finish the puzzle together?',
        options: [
          'Two days.',
          'Ten days.',
          'One full month.',
          'Six weeks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שתוך עשרה ימים תלמידים מכיתות ג׳ עד ו׳ שיתפו פעולה והשלימו את המפה.'
      }
    ]
  },
  {
    id: 'story_246',
    titleHe: 'מדוע ספירת הדופק במעמקים יורדת אצל כלבי ים?',
    instructionHe: 'קרא על כוח הצלילה של יונקי הים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'ADVANCED',
    sentences: [
      'Unlike fish that breathe oxygen dissolved in seawater through gills, seals and sea lions are warm-blooded mammals that must hold their breath every time they dive.',
      'Surprisingly, a Weddell seal in Antarctica can dive six hundred meters deep and stay underwater hunting squid for more than a full hour on one breath!',
      'How does a mammal survive without breathing for sixty minutes?',
      'The moment a seal\'s face sinks underwater, its body triggers an automatic "dive reflex": its heartbeat plunges from eighty beats per minute down to just ten.',
      'Meanwhile, blood shifts away from outer flippers to protect the heart and brain, while oxygen-rich muscles act like built-in scuba tanks throughout the deep swim.'
    ],
    wordBank: [
      { en: 'dissolved', he: 'מומס' },
      { en: 'gills', he: 'זימים' },
      { en: 'dive reflex', he: 'רפלקס צלילה' },
      { en: 'flippers', he: 'סנפירים (של כלב ים)' },
      { en: 'scuba tanks', he: 'מיכלי צלילה' }
    ],
    questions: [
      {
        id: 'q_246_1',
        promptEn: 'How long can an Antarctic Weddell seal stay underwater on a single breath?',
        options: [
          'About ten minutes.',
          'Half an hour.',
          'More than a full hour.',
          'Around five minutes.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכלב הים מסוגל לצלול ולהישאר מתחת למים יותר משעה שלמה בנשימה אחת.'
      },
      {
        id: 'q_246_2',
        promptEn: 'What happens to the seal\'s heartbeat as soon as it dives underwater?',
        options: [
          'It speeds up to two hundred beats per minute.',
          'It drops sharply from eighty beats per minute down to ten.',
          'It stops completely until the seal returns.',
          'It stays at eighty beats per minute.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שברגע הצלילה קצב הלב צונח משמונים פעימות לדקה לעשר בלבד.'
      },
      {
        id: 'q_246_3',
        promptEn: 'Where does the seal\'s blood shift during a deep dive?',
        options: [
          'Toward its outer flippers.',
          'Away from outer flippers to protect the heart and brain.',
          'Into its stomach to digest squid.',
          'Toward its whiskers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהדם מוסט מהסנפירים החיצוניים כדי להגן על הלב והמוח.'
      }
    ]
  },
  {
    id: 'story_247',
    titleHe: 'מתכון הקיץ של גלילי המלפפון והטונה',
    instructionHe: 'קרא על הכנת ארוחת הפיקניק המשפחתית וענה.',
    categoryHe: 'אוכל ומשפחה',
    level: 'BASIC',
    sentences: [
      'Before driving to Park HaBesor for a spring family picnic, ten-year-old Ron volunteered to prepare a healthy finger food everyone could eat without forks.',
      'Instead of making ordinary white-bread sandwiches, Ron sliced crisp green cucumbers lengthwise into thin ribbons using a vegetable peeler.',
      'He spread a smooth spoonful of creamy cheese mixed with lemon zest along each cucumber strip.',
      'Rolling each strip up tightly like a tiny green sushi roll, he stood twenty neat spirals inside a chilled lunch container.',
      'At the shaded picnic table, Ron\'s crunchy cucumber rolls vanished faster than any bag of salty chips in the cooler.'
    ],
    wordBank: [
      { en: 'lengthwise', he: 'לאורך' },
      { en: 'peeler', he: 'קולפן' },
      { en: 'lemon zest', he: 'גרידת לימון' },
      { en: 'spirals', he: 'ספירלות / גלילים' }
    ],
    questions: [
      {
        id: 'q_247_1',
        promptEn: 'What tool did Ron use to slice cucumbers into thin ribbons?',
        options: [
          'A sharp bread knife.',
          'A vegetable peeler.',
          'Kitchen scissors.',
          'A cheese grater.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שרון פרס את המלפפונים לרצועות דקות בעזרת קולפן ירקות.'
      },
      {
        id: 'q_247_2',
        promptEn: 'What did Ron spread along each cucumber strip?',
        options: [
          'Peanut butter and honey.',
          'Creamy cheese mixed with lemon zest.',
          'Tomato sauce and herbs.',
          'Mashed avocado and salt.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהוא מרח גבינת שמנת מעורבבת עם גרידת לימון.'
      },
      {
        id: 'q_247_3',
        promptEn: 'Why did Ron want to make finger food?',
        options: [
          'They ran out of pita bread at home.',
          'So everyone could eat easily at the picnic without forks.',
          'His father disliked regular sandwiches.',
          'It was part of a school cooking test.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שרון התנדב להכין אוכל אצבעות בריא שכולם יוכלו לאכול בלי מזלגות.'
      }
    ]
  },
  {
    id: 'story_248',
    titleHe: 'מדוע לעץ הג\'ינקו יש עלים בצורת מניפה?',
    instructionHe: 'קרא על העץ העתיק ששרד מתקופת הדינוזאורים וענה.',
    categoryHe: 'טבע והיסטוריה',
    level: 'INTERMEDIATE',
    sentences: [
      'Walk down city sidewalks in Europe, Asia, or North America in November, and you may see rows of unusual trees dropping golden fan-shaped leaves.',
      'Known as the ginkgo tree, it is one of the oldest living tree species on Earth—appearing in ancient rock fossils from two hundred million years ago.',
      'Unlike most broad-leaved trees that branch veins out like messy spiderwebs, a ginkgo leaf has neat straight veins spreading outward like a paper folding fan.',
      'Even stranger, ginkgo trees are extraordinarily tough against city air pollution, salty winter road splash, and hungry insects.',
      'Every autumn, all the golden leaves on a single ginkgo tree often drop onto the pavement within the same dramatic forty-eight hours, creating a bright yellow carpet.'
    ],
    wordBank: [
      { en: 'fan-shaped', he: 'בצורת מניפה' },
      { en: 'fossils', he: 'מאובנים' },
      { en: 'veins', he: 'עורקים (של עלה)' },
      { en: 'pollution', he: 'זיהום (אוויר)' },
      { en: 'dramatic', he: 'דרמטי / מרשים' }
    ],
    questions: [
      {
        id: 'q_248_1',
        promptEn: 'How old are the earliest rock fossils of the ginkgo tree?',
        options: [
          'Two thousand years old.',
          'One million years old.',
          'Two hundred million years old.',
          'Five hundred thousand years old.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעץ הג׳ינקו מופיע במאובני סלע בני מאתיים מיליון שנה.'
      },
      {
        id: 'q_248_2',
        promptEn: 'Why do cities like planting ginkgo trees along busy sidewalks?',
        options: [
          'They grow edible oranges in spring.',
          'They are super tough against air pollution, road salt, and insects.',
          'Their roots stay very short.',
          'They never drop leaves in autumn.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שעצי הג׳ינקו עמידים במיוחד לזיהום אוויר עירוני, למלח כבישים ולחרקים.'
      },
      {
        id: 'q_248_3',
        promptEn: 'What happens to a ginkgo tree\'s golden leaves in autumn?',
        options: [
          'They stay green until February.',
          'They often all drop within the same forty-eight hours.',
          'They slowly fall one by one over three months.',
          'They turn dark purple before dropping.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שכל העלים הזהובים נושרים לרוב תוך אותן ארבעים ושמונה שעות ויוצרים שטיח צהוב.'
      }
    ]
  },
  {
    id: 'story_249',
    titleHe: 'קבוצת הבנייה של גשר הפסטה',
    instructionHe: 'קרא על אתגר ההנדסה בשיעור מדעים וענה.',
    categoryHe: 'מדע והנדסה',
    level: 'INTERMEDIATE',
    sentences: [
      'Every spring, eighth graders at Carmel High compete to build the strongest tiny bridge using solely dry spaghetti sticks and white school glue.',
      'The strict challenge requires a lightweight bridge stretching forty centimeters across two wooden desks—capable of holding heavy steel weights hung from the middle.',
      'On day one, most teams glued flat rows of spaghetti straight across the gap, yet those flat bridges snapped easily under just one kilogram.',
      'Team leader Yael noticed real steel railway bridges never use flat single bars; instead, they arrange bars into repeated triangle shapes called trusses.',
      'By rebuilding their spaghetti bridge out of neat glued triangles, Yael\'s team cheered as their fragile pasta frame held more than twelve kilograms without cracking.'
    ],
    wordBank: [
      { en: 'solely', he: 'בלבד' },
      { en: 'snapped', he: 'נשברו בבת אחת' },
      { en: 'trusses', he: 'מסבכים (מבני משולשים)' },
      { en: 'fragile', he: 'שביר' }
    ],
    questions: [
      {
        id: 'q_249_1',
        promptEn: 'Which two materials were students allowed to use for the bridge contest?',
        options: [
          'Wooden popsicle sticks and tape.',
          'Dry spaghetti sticks and white school glue.',
          'Plastic straws and string.',
          'Cardboard strips and clay.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהתלמידים הורשו להשתמש אך ורק במקלות ספגטי יבשים ודבק לבן.'
      },
      {
        id: 'q_249_2',
        promptEn: 'What geometric shape did Yael borrow from real steel railway bridges?',
        options: [
          'Circles.',
          'Squares.',
          'Triangles.',
          'Hexagons.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מצוין שיעל שמה לב שגשרי רכבת מסדרים מוטות במשולשים חוזרים, ובנתה מחדש ממשולשי ספגטי.'
      },
      {
        id: 'q_249_3',
        promptEn: 'How much weight did Yael\'s triangle pasta bridge hold?',
        options: [
          'One kilogram.',
          'Five kilograms.',
          'More than twelve kilograms.',
          'Twenty-five kilograms.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שגשר הפסטה החזיק יותר משנים-עשר קילוגרמים בלי להיסדק.'
      }
    ]
  },
  {
    id: 'story_250',
    titleHe: 'מדוע לתמנון יש שלושה לבבות ודם כחול?',
    instructionHe: 'קרא על מערכת הדם המיוחדת של התמנון וענה.',
    categoryHe: 'ים ומדע',
    level: 'ADVANCED',
    sentences: [
      'A human body relies on one tireless fist-sized heart pumping red blood through arteries and veins every second of life.',
      'Down in deep ocean reefs, however, an octopus swims around using three separate hearts and pale blue blood!',
      'Two smaller side hearts sit near the octopus\'s gills, working full-time to pump oxygen-poor blood directly over the feathery gills to pick up fresh sea oxygen.',
      'Meanwhile, a larger central heart pushes that newly oxygenated blood onward to the octopus\'s eight muscular arms and large clever brain.',
      'Why is its blood blue instead of red? Instead of iron-based hemoglobin, octopuses carry copper-based hemocyanin, which carries oxygen far better in freezing deep water.'
    ],
    wordBank: [
      { en: 'tireless', he: 'לא מתעייף' },
      { en: 'arteries', he: 'עורקים' },
      { en: 'oxygenated', he: 'מחומצן (עשיר בחמצן)' },
      { en: 'iron-based', he: 'מבוסס ברזל' }
    ],
    questions: [
      {
        id: 'q_250_1',
        promptEn: 'How many hearts does an octopus have?',
        options: [
          'One large heart.',
          'Two hearts.',
          'Three separate hearts.',
          'Eight tiny hearts—one per arm.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהתמנון שוחה בעזרת שלושה לבבות נפרדים.'
      },
      {
        id: 'q_250_2',
        promptEn: 'What is the job of the octopus\'s two smaller side hearts?',
        options: [
          'They help the arms grab rocks.',
          'They pump blood across the gills to pick up fresh oxygen.',
          'They store extra food energy.',
          'They control ink spraying.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר ששני הלבבות הקטנים מזרימים דם דרך הזימים כדי לקלוט חמצן טרי מהים.'
      },
      {
        id: 'q_250_3',
        promptEn: 'Why is octopus blood blue and useful in freezing deep water?',
        options: [
          'It absorbs blue light from ocean waves.',
          'It uses copper-based hemocyanin, which carries oxygen well in cold water.',
          'It contains cold seawater mixed with salt.',
          'Iron freezes inside deep-sea fish.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שדם התמנון מבוסס על נחושת (hemocyanin), שמוביל חמצן טוב יותר במים קפואים.'
      }
    ]
  }
];
