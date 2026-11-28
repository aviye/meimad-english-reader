import { Story } from '../../types/story';

export const STORIES_PART_4: Story[] = [
  {
    id: 'story_151',
    titleHe: 'מדוע ספירת הקרניז של בית העץ עובדת?',
    instructionHe: 'קרא על מחנה הקיץ ביער ביריה וענה.',
    categoryHe: 'טבע ומחנאות',
    level: 'BASIC',
    sentences: [
      'During summer camp in Birya Forest, Counselor Neta noticed campers constantly losing their way back to the main dining tent.',
      'Instead of handing out paper maps that quickly tore in pockets, she led the kids on a "Landmark Walk" on the very first afternoon.',
      'At every trail fork, the campers painted a flat river stone bright yellow and drew a clear arrow pointing toward the dining area.',
      'They placed each painted stone neatly beside a tree root at eye level so nobody could kick it out of place.',
      'For the rest of the week, even the youngest campers walked confidently back from crafts without asking for directions once.'
    ],
    wordBank: [
      { en: 'counselor', he: 'מדריך/ה' },
      { en: 'trail fork', he: 'פיצול שבילים' },
      { en: 'eye level', he: 'גובה העיניים' },
      { en: 'confidently', he: 'בביטחון' }
    ],
    questions: [
      {
        id: 'q_151_1',
        promptEn: 'What problem did Counselor Neta notice at the start of summer camp?',
        options: [
          'Campers forgot to bring water bottles.',
          'Campers kept losing their way back to the main dining tent.',
          'Paper maps were too expensive to print.',
          'The forest trails were blocked by fallen branches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהמדריכה נטע הבחינה שחניכים מאבדים את הדרך חזרה לאוהל חדר האוכל.'
      },
      {
        id: 'q_151_2',
        promptEn: 'What did the campers paint to mark every trail fork?',
        options: [
          'Wooden signs nailed to trees.',
          'Flat river stones painted bright yellow with an arrow.',
          'Blue ribbons tied to bushes.',
          'White chalk circles on the dirt.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהחניכים צבעו אבני נחל שטוחות בצהוב בוהק עם חץ ברור.'
      },
      {
        id: 'q_151_3',
        promptEn: 'Why did they place the painted stones beside tree roots at eye level?',
        options: [
          'So birds would not fly away with them.',
          'So nobody could kick them out of place.',
          'To keep them dry during rain.',
          'To hide them from wild animals.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהם הניחו אותן ליד שורש עץ בגובה העיניים כדי שאף אחד לא יבעט בהן מהמקום.'
      }
    ]
  },
  {
    id: 'story_152',
    titleHe: 'מדוע ספינות קרחוניות שרות מתחת למים?',
    instructionHe: 'קרא על הקולות המסתוריים בקוטב הצפוני וענה.',
    categoryHe: 'מדע וים',
    level: 'ADVANCED',
    sentences: [
      'Underwater microphones placed beneath frozen Arctic bays often record strange squeaks, whistles, and rhythmic groans that sound almost like space music.',
      'Many listeners are surprised to learn those mysterious sounds come from beluga whales and cracking sea ice rather than machines.',
      'Beluga whales are nicknamed "sea canaries" because they chatter constantly using dozens of chirps and trills to locate breathing holes in thick ice.',
      'At the same time, shifting ocean tides bend floating ice sheets until trapped air pockets pop cleanly like tiny underwater fireworks.',
      'Listening to these Arctic recordings helps climate researchers track ice thickness safely from thousands of kilometers away.'
    ],
    wordBank: [
      { en: 'groans', he: 'אנחות / חריקות עמוקות' },
      { en: 'canaries', he: 'קנריות (ציפורי שיר)' },
      { en: 'chatter', he: 'לפטפט' },
      { en: 'tides', he: 'גאות ושפל' },
      { en: 'track', he: 'לעקוב אחר' }
    ],
    questions: [
      {
        id: 'q_152_1',
        promptEn: 'What two natural sources create the strange underwater sounds in Arctic bays?',
        options: [
          'Submarines and winter storms.',
          'Beluga whales and cracking sea ice.',
          'Polar bears and falling snow.',
          'Ocean volcanoes and coral reefs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהצלילים המסתוריים מגיעים מלווייתני בלוגה ומקרח ימי נסדק.'
      },
      {
        id: 'q_152_2',
        promptEn: 'Why are beluga whales nicknamed "sea canaries"?',
        options: [
          'Their skin turns bright yellow in summer.',
          'They chatter constantly using dozens of chirps and trills.',
          'They swim very close to flying birds.',
          'They build nests near the shore.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהם מכונים "קנריות הים" כי הם משמיעים ללא הרף עשרות ציוצים וסלסולים.'
      },
      {
        id: 'q_152_3',
        promptEn: 'How do these underwater recordings help climate scientists?',
        options: [
          'They predict where polar bears sleep.',
          'They help track sea ice thickness safely from far away.',
          'They teach whales safer migration routes.',
          'They measure salt levels in rivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שההאזנה להקלטות עוזרת לחוקרי אקלים לעקוב אחר עובי הקרח ממרחק.'
      }
    ]
  },
  {
    id: 'story_153',
    titleHe: 'פינת המטריה של תחנת הרכבת הקלה',
    instructionHe: 'קרא על הרעיון החברתי בחורף בירושלים וענה.',
    categoryHe: 'קהילה ועזרה הדדית',
    level: 'BASIC',
    sentences: [
      'In Jerusalem, sudden January rain showers often catch morning commuters walking out of the light-rail station without a raincoat.',
      'To keep neighbors dry, a group of high school volunteers placed a large green plastic barrel beside three busy stops.',
      'Inside each barrel sat twenty donated umbrellas painted with a bright white sticker reading "Borrow Me, Return Me."',
      'Anyone caught in a downpour could grab an umbrella for free and drop it back into any station barrel the next sunny day.',
      'Even though some umbrellas blew inside out in strong winds, nearly all of them returned safely to help dozens of strangers.'
    ],
    wordBank: [
      { en: 'light-rail', he: 'רכבת קלה' },
      { en: 'barrel', he: 'חבית / מתקן עגול' },
      { en: 'downpour', he: 'מבול / גשם כבד' },
      { en: 'strangers', he: 'זרים' }
    ],
    questions: [
      {
        id: 'q_153_1',
        promptEn: 'Who placed the umbrella barrels beside the light-rail stops?',
        options: [
          'Train ticket inspectors.',
          'High school volunteers.',
          'Umbrella shop owners.',
          'City bus drivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שקבוצת מתנדבים מהתיכון הציבה חביות ירוקות ליד שלוש תחנות עמוסות.'
      },
      {
        id: 'q_153_2',
        promptEn: 'What did the white sticker on each umbrella say?',
        options: [
          'Do Not Take Home.',
          'Borrow Me, Return Me.',
          'Jerusalem Winter Gift.',
          'Ten Shekels Deposit.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שעל המדבקה הלבנה היה כתוב "Borrow Me, Return Me" (שאל אותי, החזר אותי).'
      },
      {
        id: 'q_153_3',
        promptEn: 'What happened to most of the umbrellas over the winter?',
        options: [
          'Almost all of them disappeared within one week.',
          'Nearly all returned safely to help many strangers.',
          'They were stored away in the high school.',
          'People kept them as souvenirs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שלמרות הרוחות, כמעט כל המטריות הוחזרו בבטחה ועזרו לעשרות אנשים.'
      }
    ]
  },
  {
    id: 'story_154',
    titleHe: 'מדוע סוסונים ימיים נאחזים באצות?',
    instructionHe: 'קרא על הדג המפתיע של מפרץ אילת וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Hovering upright among green seagrass meadows near Eilat, a tiny yellow seahorse looks more like a chess piece than an ordinary fish.',
      'Unlike fast tuna or mackerel, seahorses have tiny delicate back fins that flutter thirty-five times a second just to move slowly forward.',
      'Because they are among the slowest swimmers in the entire ocean, strong currents could easily sweep a seahorse miles out to open sea.',
      'To anchor safely in one spot, a seahorse wraps its curly, monkey-like tail tightly around coral stems or tall seagrass blades.',
      'Staying still among swaying sea plants also helps the seahorse ambush tiny shrimp passing right past its long straw-shaped snout.'
    ],
    wordBank: [
      { en: 'hovering', he: 'מרחף' },
      { en: 'upright', he: 'זקוף' },
      { en: 'seagrass', he: 'עשב ים' },
      { en: 'ambush', he: 'לארוב ל-' },
      { en: 'snout', he: 'חרטום' }
    ],
    questions: [
      {
        id: 'q_154_1',
        promptEn: 'Why are seahorses among the slowest swimmers in the ocean?',
        options: [
          'Their heavy shells weigh them down.',
          'They only have tiny back fins for moving forward.',
          'They prefer walking on the sandy bottom.',
          'Their curly tails drag behind them.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 מוסבר שלסוסון הים יש סנפיר גב זעיר ועדין, ולכן הוא שוחה לאט מאוד.'
      },
      {
        id: 'q_154_2',
        promptEn: 'How does a seahorse keep from being swept away by ocean currents?',
        options: [
          'It hides inside empty snail shells.',
          'It wraps its curly tail tightly around coral or seagrass.',
          'It swims deep beneath rocks.',
          'It clings to passing sea turtles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהוא כורך את זנבו המסולסל בחוזקה סביב אלמוגים או גבעולי עשב ים.'
      },
      {
        id: 'q_154_3',
        promptEn: 'What does a seahorse eat while hiding among swaying sea plants?',
        options: [
          'Tiny shrimp.',
          'Green seagrass leaves.',
          'Small crabs.',
          'Floating plankton eggs.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהוא אורב לחסילונים זעירים (tiny shrimp) החולפים ליד חרטומו.'
      }
    ]
  },
  {
    id: 'story_155',
    titleHe: 'ארוחת הערב ללא חשמל של משפחת שחר',
    instructionHe: 'קרא על ערב המשפחה המיוחד וענה על השאלות.',
    categoryHe: 'משפחה וקיימות',
    level: 'BASIC',
    sentences: [
      'Every first Wednesday evening of the month, the Shahar family turns off every television, tablet, and ceiling light for two hours at home.',
      'They call it "Candlelight Hour"—though they safely use rechargeable LED camping lanterns placed in the middle of the dining table.',
      'Before dark, everyone helps prepare easy no-cook snacks like avocado toast, sliced cucumbers, and chilled fruit.',
      'Sitting in the cozy glow, they play board games, invent silly chain stories, and talk without a single phone chime interrupting.',
      'Even eleven-year-old Yuval admits he looks forward to Wednesday nights because the whole house feels calm and connected.'
    ],
    wordBank: [
      { en: 'lanterns', he: 'פנסים / עששיות' },
      { en: 'cozy', he: 'נעים וחמים' },
      { en: 'interrupting', he: 'להפריע / לקטוע' },
      { en: 'admits', he: 'מודה' }
    ],
    questions: [
      {
        id: 'q_155_1',
        promptEn: 'How often does the Shahar family hold "Candlelight Hour"?',
        options: [
          'Every Friday night.',
          'Every first Wednesday evening of the month.',
          'Once a year during winter.',
          'Every Sunday afternoon.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבכל ערב רביעי הראשון של החודש המשפחה מכבה מסכים ואורות לשעתיים.'
      },
      {
        id: 'q_155_2',
        promptEn: 'What safe light source do they place on the dining table?',
        options: [
          'Tall wax candles.',
          'Rechargeable LED camping lanterns.',
          'Car flashlights.',
          'Glow sticks from a party.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהם משתמשים בבטחה בפנסי קמפינג נטענים מסוג LED.'
      },
      {
        id: 'q_155_3',
        promptEn: 'Why does eleven-year-old Yuval look forward to these nights?',
        options: [
          'He gets to stay awake until midnight.',
          'The whole house feels calm and connected without phone chimes.',
          'They eat pizza and ice cream.',
          'He does not have to do homework.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שאין התראות טלפון שמפריעות וכל הבית מרגיש רגוע ומחובר.'
      }
    ]
  },
  {
    id: 'story_156',
    titleHe: 'מדוע סירת מפרש יכולה לשוט נגד הרוח?',
    instructionHe: 'קרא על סוד השיט המפרשי בהרצליה וענה.',
    categoryHe: 'מדע וים',
    level: 'ADVANCED',
    sentences: [
      'When wind blows straight from the north, sailing southward with the breeze behind your back looks simple and obvious.',
      'Wait—how do sailors in Herzliya Marina manage to sail northward right back toward the direction the wind is blowing from?',
      'A sailboat cannot point its bow directly head-on into the wind, yet it can zigzag forward at a forty-five-degree angle in a clever maneuver called tacking.',
      'As wind curves smoothly across the curved cloth sail, it creates forward pulling lift—the exact same invisible force that lifts airplane wings into the sky.',
      'Meanwhile, a deep flat board under the boat called a keel pushes against the water, stopping sideways drift and turning wind lift into steady forward speed.'
    ],
    wordBank: [
      { en: 'marina', he: 'מרינה (מעגן סירות)' },
      { en: 'bow', he: 'חרטום הסירה' },
      { en: 'maneuver', he: 'תמרון' },
      { en: 'keel', he: 'שדרית (סנפיר תחתון)' },
      { en: 'drift', he: 'סחיפה' }
    ],
    questions: [
      {
        id: 'q_156_1',
        promptEn: 'What is "tacking" in sailing?',
        options: [
          'Tying the sail tightly during a storm.',
          'Zigzagging forward at a forty-five-degree angle toward the wind.',
          'Paddling with wooden oars when wind stops.',
          'Dropping the anchor near the marina.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר ש-tacking הוא תמרון של שיט בזיגזג בזווית של 45 מעלות מול כיוון הרוח.'
      },
      {
        id: 'q_156_2',
        promptEn: 'What else uses the same curved-lift force as a sailboat\'s sail?',
        options: [
          'Bicycle pedals.',
          'Airplane wings.',
          'Train wheels.',
          'Submarine propellers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהרוח יוצרת כוח עילוי — בדיוק אותו כוח שמרים כנפי מטוס לשמיים.'
      },
      {
        id: 'q_156_3',
        promptEn: 'What is the job of the deep keel underneath the boat?',
        options: [
          'It catches fish while sailing.',
          'It stops sideways drift and turns lift into forward speed.',
          'It stores fresh drinking water.',
          'It helps the boat float on shallow sand.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהשדרית מונעת סחיפה הצדה והופכת את העילוי לתנועה קדימה.'
      }
    ]
  },
  {
    id: 'story_157',
    titleHe: 'אלוף ההקשות של מועדון הטניס',
    instructionHe: 'קרא על השינוי שעשה עידו במגרש וענה.',
    categoryHe: 'ספורט וערכים',
    level: 'BASIC',
    sentences: [
      'When Ido first joined the junior tennis group in Hod HaSharon, he always aimed for fast winning shots right near the white boundary line.',
      'Unfortunately, half of his hard hits flew just outside the court, costing him easy points in practice matches.',
      'One afternoon, his coach placed two orange cones one meter inside the back line and challenged Ido to aim solely between them.',
      'By slowing his swing down slightly and focusing on safe, steady rallies, Ido stopped giving away free points.',
      'In Saturday\'s friendly tournament, he won three straight sets not by hitting hardest, but by staying patient until opponents missed.'
    ],
    wordBank: [
      { en: 'boundary line', he: 'קו גבול' },
      { en: 'cones', he: 'קונוסים' },
      { en: 'rallies', he: 'חילופי חבטות' },
      { en: 'patient', he: 'סבלני' }
    ],
    questions: [
      {
        id: 'q_157_1',
        promptEn: 'Why did Ido lose easy points when he first joined the tennis group?',
        options: [
          'He arrived late to practice matches.',
          'His fast shots often flew outside the boundary line.',
          'His racket strings were too loose.',
          'He forgot the scoring rules.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שעידו כיוון לחבטות מהירות ליד הקו, וחצי מהן עפו מחוץ למגרש.'
      },
      {
        id: 'q_157_2',
        promptEn: 'What challenge did his coach set up with two orange cones?',
        options: [
          'Run around the cones in ten seconds.',
          'Aim his shots between the cones placed one meter inside the line.',
          'Knock the cones over with fast serves.',
          'Jump over the cones during warm-ups.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמאמן הציב שני קונוסים מטר בתוך הקו האחורי ואתגר את עידו לכוון ביניהם.'
      },
      {
        id: 'q_157_3',
        promptEn: 'How did Ido win three straight sets in Saturday\'s tournament?',
        options: [
          'By hitting the hardest serves in the club.',
          'By staying patient with steady rallies until opponents missed.',
          'By borrowing his coach\'s racket.',
          'Because other players got tired in the heat.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהוא ניצח לא בזכות הכוח הרב ביותר, אלא בזכות סבלנות עד שהיריבים החטיאו.'
      }
    ]
  },
  {
    id: 'story_158',
    titleHe: 'מדוע ספירת הפינגווינים נעשית מהחלל?',
    instructionHe: 'קרא על הדרך המפתיעה של חוקרי הטבע וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Counting how many emperor penguins live across icy Antarctica sounds nearly impossible because thousands of birds gather in freezing, remote colonies.',
      'Sending ships and helicopters to every ice shelf every winter would be too expensive and could disturb nesting families.',
      'Instead, wildlife scientists discovered a clever shortcut using high-resolution satellite cameras orbiting hundreds of kilometers overhead.',
      'While white-and-black penguins themselves look tiny from space, large colonies stain the bright white snow a clear brownish-pink color.',
      'By measuring the size of those colored snow patches on satellite photos each year, researchers accurately estimate colony populations without leaving their desks.'
    ],
    wordBank: [
      { en: 'remote', he: 'מרוחק' },
      { en: 'colonies', he: 'מושבות' },
      { en: 'shortcut', he: 'קיצור דרך' },
      { en: 'satellite', he: 'לוויין' },
      { en: 'stain', he: 'להכתים' }
    ],
    questions: [
      {
        id: 'q_158_1',
        promptEn: 'Why do scientists avoid sending helicopters to every penguin colony every winter?',
        options: [
          'Helicopters freeze in cold air.',
          'It is too expensive and could disturb nesting families.',
          'Penguins swim underwater all winter.',
          'There is nowhere to land on ice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששליחת ספינות ומסוקים יקרה מדי ועלולה להפריע למשפחות המקננות.'
      },
      {
        id: 'q_158_2',
        promptEn: 'What can satellite cameras spot clearly on the bright white snow?',
        options: [
          'Individual penguin footprints.',
          'Large brownish-pink stained patches where colonies gather.',
          'Nests built from green grass.',
          'Fish swimming beneath thin ice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהמושבות הגדולות מכתימות את השלג הלבן בגוון חום-ורדרד ברור.'
      },
      {
        id: 'q_158_3',
        promptEn: 'How do researchers use those satellite photos?',
        options: [
          'To measure ocean wave height.',
          'To accurately estimate penguin colony populations.',
          'To guide tourist cruise ships.',
          'To predict summer snowstorms.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שבאמצעות מדידת גודל הכתמים החוקרים מעריכים בדיוק את גודל האוכלוסייה.'
      }
    ]
  },
  {
    id: 'story_159',
    titleHe: 'ארגז הנעליים שנדד ליער בן שמן',
    instructionHe: 'קרא על פרויקט השימור המשפחתי וענה.',
    categoryHe: 'משפחה וזיכרון',
    level: 'BASIC',
    sentences: [
      'When Maya\'s family moved to a new apartment, they uncovered an old cardboard shoebox filled with hundreds of loose paper photographs from the 1980s.',
      'Many photos showed funny picnics in Ben Shemen Forest, dusty desert jeeps, and Maya\'s dad as a tiny toddler holding a huge watermelon.',
      'Sadly, nobody had written dates or names on the backs of the prints, so her younger cousins did not recognize half the relatives.',
      'Over two rainy evenings, Maya invited her grandparents to sort the photos onto the living room floor and tell the story behind each picture.',
      'Using a soft pencil so the paper would not smudge, Maya labeled every back and slipped them neatly into plastic album sleeves.'
    ],
    wordBank: [
      { en: 'uncovered', he: 'גילו / חשפו' },
      { en: 'toddler', he: 'פעוט' },
      { en: 'relatives', he: 'קרובי משפחה' },
      { en: 'smudge', he: 'להימרח' }
    ],
    questions: [
      {
        id: 'q_159_1',
        promptEn: 'Why didn\'t Maya\'s younger cousins recognize many people in the old photos?',
        options: [
          'The photos were black and white.',
          'Nobody had written dates or names on the backs.',
          'The pictures were folded into small squares.',
          'The relatives wore costumes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שאף אחד לא רשם תאריכים או שמות בגב התמונות.'
      },
      {
        id: 'q_159_2',
        promptEn: 'Who helped Maya identify the stories behind each photograph?',
        options: [
          'Her school history teacher.',
          'Her grandparents.',
          'The apartment movers.',
          'Her younger cousins.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שמאיה הזמינה את סבא וסבתא למיין את התמונות ולספר את הסיפור שמאחורי כל אחת.'
      },
      {
        id: 'q_159_3',
        promptEn: 'Why did Maya write on the backs with a soft pencil instead of ink?',
        options: [
          'She ran out of pens.',
          'So the writing would not smudge on the photo paper.',
          'So she could erase mistakes easily.',
          'Pencil ink is brighter in albums.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהיא השתמשה בעיפרון רך כדי שהכתב לא יימרח על הנייר.'
      }
    ]
  },
  {
    id: 'story_160',
    titleHe: 'מדוע ספורטאי גלישה מצפים את הגלשן בשעווה?',
    instructionHe: 'קרא על המדע שמאחורי גלישת הגלים וענה.',
    categoryHe: 'ספורט וים',
    level: 'INTERMEDIATE',
    sentences: [
      'Early every morning off the coast of Ashdod, surfers paddle out through gentle white foam carrying colorful fiberglass boards.',
      'Before stepping into the waves, almost every surfer takes a small square block from their bag and rubs circles across the top deck of the board.',
      'That white block is surfboard wax—a sticky mixture made partly from beeswax or pine resin.',
      'While the smooth bottom of a surfboard needs to slide effortlessly across seawater, the top deck becomes dangerously slick as soon as it gets wet.',
      'Rubbing wax creates thousands of tiny bumpy grip dots across the board, letting surfers plant bare feet firmly even on steep turning waves.'
    ],
    wordBank: [
      { en: 'fiberglass', he: 'פיברגלס (סיבי זכוכית)' },
      { en: 'resin', he: 'שרף' },
      { en: 'slick', he: 'חלקלק' },
      { en: 'bumpy', he: 'גבשושי' },
      { en: 'steep', he: 'תלול' }
    ],
    questions: [
      {
        id: 'q_160_1',
        promptEn: 'Where on the surfboard do surfers rub the wax block?',
        options: [
          'Across the smooth bottom.',
          'Across the top deck of the board.',
          'Only around the back fins.',
          'Along the sharp side edges.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהגולשים משפשפים מעגלים על גבי המשטח העליון של הגלשן.'
      },
      {
        id: 'q_160_2',
        promptEn: 'Why is a wet unpainted top deck dangerous without wax?',
        options: [
          'It absorbs water and gets heavy.',
          'It becomes slick, making surfers slip off.',
          'It reflects bright sunlight.',
          'It attracts crabs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהמשטח העליון הופך לחלקלק ומסוכן ברגע שהוא נרטב.'
      },
      {
        id: 'q_160_3',
        promptEn: 'How does the wax help surfers stand firmly?',
        options: [
          'It melts into sticky glue in hot sun.',
          'It creates thousands of tiny bumpy grip dots for bare feet.',
          'It softens the hard fiberglass.',
          'It cools the feet in summer.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שהשעווה יוצרת אלפי נקודות אחיזה גבשושיות זעירות לכפות הרגליים היחפות.'
      }
    ]
  },
  {
    id: 'story_161',
    titleHe: 'גינת התותים של תאיר בכיתה ה׳',
    instructionHe: 'קרא על מדע הצמחים בחלון הכיתה וענה.',
    categoryHe: 'מדע ובית ספר',
    level: 'BASIC',
    sentences: [
      'In science class, Tair noticed that two identical bean sprouts placed on different sides of the classroom grew completely differently.',
      'The plant sitting right next to the eastern window grew tall, straight, and bright green.',
      'Meanwhile, the second pot sitting on a shelf three meters away leaned noticeably sideways toward the light.',
      'Her teacher explained a natural plant behavior called phototropism—meaning plants actively turn their stems toward sunlight.',
      'To prove it, Tair rotated the leaning pot half a turn, and within three days the bent stem curved gracefully back toward the sunny window.'
    ],
    wordBank: [
      { en: 'bean sprouts', he: 'נבטי שעועית' },
      { en: 'leaned', he: 'נטה הצדה' },
      { en: 'stems', he: 'גבעולים' },
      { en: 'rotated', he: 'סובבה' },
      { en: 'gracefully', he: 'בחן / בעדינות' }
    ],
    questions: [
      {
        id: 'q_161_1',
        promptEn: 'How did the pot sitting three meters away from the window grow?',
        options: [
          'Straight upward toward the ceiling.',
          'It leaned noticeably sideways toward the light.',
          'It stayed tiny with yellow leaves.',
          'It grew faster than the window plant.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהעציץ שעל המדף המרוחק נטה בבירור הצדה לכיוון האור.'
      },
      {
        id: 'q_161_2',
        promptEn: 'What does "phototropism" mean?',
        options: [
          'Plants drinking water only during daylight.',
          'Plants actively turning their stems toward sunlight.',
          'Seeds sleeping inside cold soil.',
          'Flowers closing their petals at night.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שפוטוטרופיזם הוא נטייה טבעית של צמחים להפנות את גבעוליהם לעבר אור השמש.'
      },
      {
        id: 'q_161_3',
        promptEn: 'What happened after Tair turned the leaning pot halfway around?',
        options: [
          'The leaves fell off within two days.',
          'The stem curved back toward the sunny window within three days.',
          'The plant stopped growing completely.',
          'The stem snapped in the middle.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שתוך שלושה ימים הגבעול התעקל שוב בחן לעבר החלון השטוף שמש.'
      }
    ]
  },
  {
    id: 'story_162',
    titleHe: 'מדוע ספינות קדומות עקבו אחרי ציפורים?',
    instructionHe: 'קרא על הטכניקה של יורדי הים הפולינזים וענה.',
    categoryHe: 'היסטוריה וגאוגרפיה',
    level: 'ADVANCED',
    sentences: [
      'Over a thousand years ago, skilled Polynesian navigators crossed vast stretches of the open Pacific Ocean in wooden double-hulled canoes.',
      'Even without magnetic compasses or paper charts, they reliably discovered tiny green islands scattered across millions of square kilometers of sea.',
      'When sailing within fifty kilometers of unseen land, navigators watched seabirds closely at dawn and dusk.',
      'Land-nesting birds like terns and boobies fly out to sea each morning to catch fish, yet always fly straight back toward solid ground before dark.',
      'By reading the flight direction of returning birds alongside wave ripples, ancient crews knew exactly which way to steer toward safe harbor.'
    ],
    wordBank: [
      { en: 'navigators', he: 'נווטים' },
      { en: 'reliably', he: 'באמינות' },
      { en: 'dawn', he: 'שחר' },
      { en: 'seabirds', he: 'עופות ים' },
      { en: 'steer', he: 'לנווט' }
    ],
    questions: [
      {
        id: 'q_162_1',
        promptEn: 'What boats did ancient Polynesian navigators sail across the Pacific Ocean?',
        options: [
          'Large iron steamships.',
          'Wooden double-hulled canoes.',
          'Single-log rafts with paper sails.',
          'Small fishing rowboats.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהם חצו את האוקיינוס השקט בסירות קאנו מעץ בעלות גוף כפול.'
      },
      {
        id: 'q_162_2',
        promptEn: 'How did seabirds like terns help sailors find hidden islands?',
        options: [
          'They landed on boat sails to rest.',
          'They flew straight back toward solid land before dark.',
          'They dropped tree leaves onto the water.',
          'They sang loudly near rocky beaches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שעופות ים המקננים ביבשה יוצאים לדוג בבוקר, אך תמיד טסים חזרה לכיוון היבשה לפני החשיכה.'
      },
      {
        id: 'q_162_3',
        promptEn: 'How far from land could navigators use this bird-watching trick?',
        options: [
          'Within five kilometers.',
          'Within fifty kilometers.',
          'Up to five hundred kilometers.',
          'Only when the island was already visible.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכאשר הפליגו בטווח של חמישים קילומטר מיבשה נסתרת, עקבו אחר עופות הים.'
      }
    ]
  },
  {
    id: 'story_163',
    titleHe: 'מתכון הקיץ של גלידת היוגורט הביתית',
    instructionHe: 'קרא על הקינוח הבריא שהכינו גיא ונועה וענה.',
    categoryHe: 'אוכל ומשפחה',
    level: 'BASIC',
    sentences: [
      'On a scorching August afternoon in Tiberias, Guy and his sister Noa wanted cold ice cream, yet the corner shop had already closed for a break.',
      'Checking the kitchen freezer, they found a large bag of frozen mango cubes and ripe sliced bananas they had saved earlier in the week.',
      'Noa scooped the frozen fruit into the food processor along with three spoonfuls of plain creamy yogurt and a drizzle of date honey.',
      'After blending for forty seconds, the mixture turned into thick, velvety mango frozen yogurt with zero extra sugar.',
      'They served two bowls topped with toasted coconut flakes and decided homemade fruit ice cream tasted better than store-bought tubs.'
    ],
    wordBank: [
      { en: 'food processor', he: 'מעבד מזון' },
      { en: 'drizzle', he: 'זילוף' },
      { en: 'date honey', he: 'סילאן (דבש תמרים)' },
      { en: 'velvety', he: 'קטיפתי / חלק' },
      { en: 'toasted', he: 'קלוי' }
    ],
    questions: [
      {
        id: 'q_163_1',
        promptEn: 'Why didn\'t Guy and Noa buy ice cream from the corner shop?',
        options: [
          'They had no pocket money left.',
          'The corner shop was closed for an afternoon break.',
          'The shop ran out of mango flavor.',
          'Their parents told them not to go outside.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחנות הפינתית כבר נסגרה להפסקת צהריים.'
      },
      {
        id: 'q_163_2',
        promptEn: 'Which four ingredients did Noa blend in the food processor?',
        options: [
          'Milk, ice cubes, strawberries, and white sugar.',
          'Frozen mango, sliced bananas, plain yogurt, and date honey.',
          'Chocolate chips, cream, butter, and dates.',
          'Watermelon, lemon juice, honey, and mint.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שנועה ערבבה קוביות מנגו קפואות, בננות פרוסות, יוגורט וסילאן.'
      },
      {
        id: 'q_163_3',
        promptEn: 'What did they sprinkle on top of their bowls?',
        options: [
          'Crushed nuts.',
          'Toasted coconut flakes.',
          'Chocolate sprinkles.',
          'Fresh blueberries.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהם הגישו שתי קערות עם פתיתי קוקוס קלויים מעל.'
      }
    ]
  },
  {
    id: 'story_164',
    titleHe: 'מדוע ספורטאי טניס ומרתון לובשים גרביים גבוהים?',
    instructionHe: 'קרא על טכנולוגיית הבגדים בספורט וענה.',
    categoryHe: 'ספורט וטכנולוגיה',
    level: 'INTERMEDIATE',
    sentences: [
      'At big city marathons, you have probably noticed runners wearing snug knee-high socks even on warm sunny mornings.',
      'Those tall socks are not worn to keep calves warm—they are special elastic compression socks designed by sports engineers.',
      'When a runner pounds hard pavement for hours, blood naturally tries to pool in the lower ankles due to gravity.',
      'Compression socks squeeze gently around the ankle and slightly less near the knee, helping push tired blood steadily back up toward the heart.',
      'Many long-distance athletes report that wearing these snug socks cuts down post-race leg stiffness the very next day.'
    ],
    wordBank: [
      { en: 'snug', he: 'צמוד' },
      { en: 'compression', he: 'דחיסה / לחץ עדין' },
      { en: 'pavement', he: 'מדרכה / אספלט' },
      { en: 'pool', he: 'להצטבר' },
      { en: 'stiffness', he: 'נוקשות (שרירים)' }
    ],
    questions: [
      {
        id: 'q_164_1',
        promptEn: 'Why do marathon runners wear snug knee-high socks even in warm weather?',
        options: [
          'To protect their shins from pebbles.',
          'They are compression socks that help blood flow back up toward the heart.',
          'To hide bright bandages on their legs.',
          'Because race rules require matching tall socks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 3],
        explanationHe: 'במשפטים 2 ו-4 מוסבר שאלה גרבי לחץ (compression) המסייעים לדחוף דם חזרה למעלה אל הלב.'
      },
      {
        id: 'q_164_2',
        promptEn: 'Where do compression socks squeeze slightly tighter?',
        options: [
          'Around the knee.',
          'Around the ankle.',
          'Around the toes only.',
          'Equally from top to bottom.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהגרביים לוחצים בעדינות סביב הקרסול ומעט פחות ליד הברך.'
      },
      {
        id: 'q_164_3',
        promptEn: 'What difference do many athletes notice the day after a race?',
        options: [
          'Their running shoes stay cleaner.',
          'Less leg stiffness.',
          'They sleep two hours longer.',
          'They feel hungrier at breakfast.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שספורטאים רבים מדווחים על הפחתה בנוקשות הרגליים למחרת.'
      }
    ]
  },
  {
    id: 'story_165',
    titleHe: 'ציפור השיר שמחקה אזעקות וצלצולים',
    instructionHe: 'קרא על הציפור המפתיעה של אוסטרליה וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'Deep inside misty eucalyptus forests in southern Australia lives a medium-sized brown bird with extraordinary tail feathers: the superb lyrebird.',
      'Named after the harp-like shape of the male bird\'s spread tail, the lyrebird is famous across the animal kingdom as a champion mimic.',
      'Instead of singing just one simple species tune, a lyrebird listens closely to everything echoing through its forest home.',
      'Researchers recorded wild lyrebirds perfectly copying twenty different songbirds, barking farm dogs, clicking camera shutters, and even whistling hikers.',
      'Young male birds spend years practicing these complex sound concerts to impress potential mates among the tall ferns.'
    ],
    wordBank: [
      { en: 'extraordinary', he: 'יוצא דופן' },
      { en: 'mimic', he: 'חקיין' },
      { en: 'species', he: 'מין (בטבע)' },
      { en: 'shutters', he: 'תריסי מצלמה' },
      { en: 'mates', he: 'בני זוג' }
    ],
    questions: [
      {
        id: 'q_165_1',
        promptEn: 'Where does the superb lyrebird get its name?',
        options: [
          'From the sweet berries it eats.',
          'From the harp-like (lyre) shape of the male\'s tail.',
          'From the loud song it sings at midnight.',
          'From the river where it nests.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהציפור נקראת על שם צורת הנבל (lyre) של זנב הזכר הפרוש.'
      },
      {
        id: 'q_165_2',
        promptEn: 'Which human-made sounds have researchers heard wild lyrebirds copy?',
        options: [
          'Airplanes and boat horns.',
          'Clicking camera shutters and whistling hikers.',
          'Guitar music and doorbells.',
          'Train whistles and school bells.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שחוקרים הקליטו אותן מחקות קליקים של מצלמות ושריקות של מטיילים.'
      },
      {
        id: 'q_165_3',
        promptEn: 'Why do young male lyrebirds spend years practicing these sounds?',
        options: [
          'To scare foxes away from their nests.',
          'To impress potential mates.',
          'To confuse passing hikers.',
          'To call other flocks for food.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שזכרים צעירים מתאמנים שנים כדי להרשים בנות זוג פוטנציאליות.'
      }
    ]
  },
  {
    id: 'story_166',
    titleHe: 'אוטובוס הכלבים של חופשת הקיץ',
    instructionHe: 'קרא על השירות המיוחד למטיילים בעיר וענה.',
    categoryHe: 'בעלי חיים וקהילה',
    level: 'BASIC',
    sentences: [
      'Whenever Ariel\'s family went away for three days during summer vacation, leaving their friendly terrier Coco at a noisy kennel made everyone sad.',
      'Last July, Ariel\'s neighbor Eden—a responsible high school student—started a small neighborhood "Pet Helper" team with two friends.',
      'Before any trip, Eden meets the pet owner to write down exact meal amounts, favorite walking paths, and the local vet\'s phone number.',
      'While the family is away, Eden visits Coco three times a day, fills fresh water, and sends cheerful photo updates every evening.',
      'Coco stayed relaxed in her own cozy living room, and Eden saved enough money to buy a new digital drawing tablet.'
    ],
    wordBank: [
      { en: 'kennel', he: 'פנסיון כלבים' },
      { en: 'responsible', he: 'אחראי' },
      { en: 'updates', he: 'עדכונים' },
      { en: 'relaxed', he: 'רגוע' }
    ],
    questions: [
      {
        id: 'q_166_1',
        promptEn: 'Why did Ariel\'s family dislike leaving Coco at a kennel?',
        options: [
          'The kennel was too far out of town.',
          'It was noisy and made everyone sad.',
          'Coco refused to eat dry food there.',
          'The kennel closed in July.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהשארת קוקו בפנסיון רועש העציבה את כולם.'
      },
      {
        id: 'q_166_2',
        promptEn: 'What details does Eden write down before a family leaves?',
        options: [
          'How to water the backyard grass.',
          'Meal amounts, favorite walking paths, and the vet\'s phone number.',
          'When the mail arrives each morning.',
          'Which television shows Coco likes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שעדן רושמת כמויות אוכל מדויקות, מסלולי טיול אהובים ומספר הטלפון של הווטרינר.'
      },
      {
        id: 'q_166_3',
        promptEn: 'How did Eden spend the money she earned?',
        options: [
          'She bought a new bicycle.',
          'She bought a digital drawing tablet.',
          'She donated it all to a shelter.',
          'She paid for summer camp.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שעדן חסכה מספיק כסף כדי לקנות לוח ציור דיגיטלי חדש.'
      }
    ]
  },
  {
    id: 'story_167',
    titleHe: 'מדוע ספורטאי חתירה יושבים עם הגב לקו הסיום?',
    instructionHe: 'קרא על ספורט החתירה בירקון ובכנרת וענה.',
    categoryHe: 'ספורט ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch an Olympic rowing race on a calm lake, and one strange detail stands out right away: every rower faces backward toward the starting line.',
      'Unlike canoe paddlers who face forward, rowers pull long oars hooked onto metal locks along the sides of narrow shells.',
      'Human back and leg muscles are far stronger when pulling backward toward the chest than when pushing forward away from the body.',
      'Sitting backward lets each rower drive powerfully with their legs and lean back smoothly, sending the slender boat gliding like an arrow.',
      'In eight-person boats, a small leader called a coxswain sits facing forward at the rear to steer straight and keep everyone pulling in exact rhythm.'
    ],
    wordBank: [
      { en: 'rowing', he: 'חתירה' },
      { en: 'oars', he: 'משוטים' },
      { en: 'slender', he: 'צר ודק' },
      { en: 'coxswain', he: 'הגאי (בסירת חתירה)' },
      { en: 'rhythm', he: 'קצב' }
    ],
    questions: [
      {
        id: 'q_167_1',
        promptEn: 'Why do Olympic rowers face backward instead of forward?',
        options: [
          'To watch rival boats behind them.',
          'Leg and back muscles are much stronger when pulling backward.',
          'Sunlight shines brightly from the finish line.',
          'So water does not splash their faces.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר ששרירי הרגליים והגב חזקים הרבה יותר במשיכה לאחור מאשר בדחיפה קדימה.'
      },
      {
        id: 'q_167_2',
        promptEn: 'Which person in an eight-person rowing boat faces forward?',
        options: [
          'The tallest rower in the middle.',
          'The coxswain sitting at the rear.',
          'Nobody faces forward.',
          'The front two rowers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שבסירות של שמונה חותרים, ההגאי (coxswain) יושב עם הפנים קדימה.'
      },
      {
        id: 'q_167_3',
        promptEn: 'What are the coxswain\'s two main jobs?',
        options: [
          'Rowing fastest and watching the clock.',
          'Steering straight and keeping everyone pulling in exact rhythm.',
          'Fixing broken oars and measuring wind.',
          'Holding the boat steady at the start.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שההגאי מנווט בקו ישר ושומר שכולם יחתרו בקצב מדויק.'
      }
    ]
  },
  {
    id: 'story_168',
    titleHe: 'סיפורה של מפת הנייר שהפכה לתלת-ממד',
    instructionHe: 'קרא על פרויקט הגאוגרפיה של כיתה ו׳ וענה.',
    categoryHe: 'גאוגרפיה ויצירה',
    level: 'BASIC',
    sentences: [
      'When looking at a flat classroom wall map of Israel, many fifth graders struggled to picture why Mount Hermon looks different from the Dead Sea.',
      'To help everyone feel the shape of the land, geography teacher Mr. Amir brought ten bags of homemade salt dough to class.',
      'Working in small teams over large wooden boards, students sculpted the Galilee hills, the coastal plain, and the deep Jordan Valley.',
      'Once the dough baked hard and cooled, teams painted blue rivers, green forests, and golden Negev sands across the bumps and valleys.',
      'Touching the tall northern peaks and low southern basin helped every student memorize Israel\'s regions effortlessly before the end-of-year quiz.'
    ],
    wordBank: [
      { en: 'struggled', he: 'התקשו' },
      { en: 'salt dough', he: 'בצק מלח' },
      { en: 'sculpted', he: 'פיסלו' },
      { en: 'coastal plain', he: 'מישור החוף' },
      { en: 'basin', he: 'אגן / שקע גאוגרפי' }
    ],
    questions: [
      {
        id: 'q_168_1',
        promptEn: 'Why did Mr. Amir bring ten bags of homemade salt dough to class?',
        options: [
          'To bake pretzels for a party.',
          'So students could build a 3D map and feel the shape of Israel\'s land.',
          'To test how fast dough dries in sunlight.',
          'For an art contest against another school.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1, 2],
        explanationHe: 'במשפטים 1–3 כתוב שהתלמידים התקשו לדמיין את תוואי השטח ממפה שטוחה, ולכן פיסלו מפה תלת-ממדית מבצק מלח.'
      },
      {
        id: 'q_168_2',
        promptEn: 'What did the students do after the salt dough baked hard and cooled?',
        options: [
          'They weighed each wooden board.',
          'They painted rivers, forests, and desert sands on the model.',
          'They glued tiny plastic houses on top.',
          'They wrapped the boards in foil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שאחרי שהבצק התקשה והתקרר, הקבוצות צבעו נהרות כחולים, יערות ירוקים וחול זהוב.'
      },
      {
        id: 'q_168_3',
        promptEn: 'How did the 3D map help the students?',
        options: [
          'It helped them memorize Israel\'s regions effortlessly for their quiz.',
          'It taught them how to bake bread at home.',
          'It decorated the school entrance.',
          'It won first prize at a museum.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שמישוש ההרים והעמקים עזר לתלמידים לזכור את אזורי הארץ בקלות למבחן.'
      }
    ]
  },
  {
    id: 'story_169',
    titleHe: 'מדוע ספורטאי החלקה על הקרח אינם מסתחררים?',
    instructionHe: 'קרא על הסוד של הרקדנים והמחליקים וענה.',
    categoryHe: 'מדע וגוף האדם',
    level: 'ADVANCED',
    sentences: [
      'Spin around quickly three times in your living room, and when you stop, the walls still seem to whirl around you for several seconds.',
      'How then can figure skaters and ballet dancers spin twenty times in a row without stumbling off the stage?',
      'Inside your inner ear sits a tiny fluid-filled maze that senses rotation; when you stop spinning, that fluid keeps sloshing briefly, fooling your brain.',
      'Dancers avoid dizziness using a clever eye technique called "spotting": they fix their eyes on one bright wall target and whip their head around faster than their body on each turn.',
      'Over years of practice, figure skaters\' brains also learn to ignore false dizziness signals from the inner ear—allowing razor-sharp landings every time.'
    ],
    wordBank: [
      { en: 'whirl', he: 'להסתחרר' },
      { en: 'stumbling', he: 'למעוד' },
      { en: 'inner ear', he: 'אוזן פנימית' },
      { en: 'dizziness', he: 'סחרחורת' },
      { en: 'razor-sharp', he: 'חד ומדויק' }
    ],
    questions: [
      {
        id: 'q_169_1',
        promptEn: 'Why do ordinary people feel dizzy right after spinning in circles?',
        options: [
          'Their eyes get tired from bright lights.',
          'Fluid inside the inner ear keeps sloshing briefly and fools the brain.',
          'Blood rushes out of their legs.',
          'Air spinning around them pushes their shoulders.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהנוזל שבאוזן הפנימית ממשיך לנוע לרגע אחרי שעוצרים, ומטעה את המוח.'
      },
      {
        id: 'q_169_2',
        promptEn: 'What is the dance technique called "spotting"?',
        options: [
          'Closing both eyes while turning.',
          'Fixing the eyes on one target and whipping the head around quickly.',
          'Spinning only on carpeted floors.',
          'Staring straight down at your shoes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שרקדנים מתמקדים בנקודת מטרה אחת ומסובבים את הראש מהר יותר מהגוף בכל סיבוב.'
      },
      {
        id: 'q_169_3',
        promptEn: 'What extra ability do experienced figure skaters develop over years of practice?',
        options: [
          'Their inner ears stop containing fluid.',
          'Their brains learn to ignore false dizziness signals.',
          'They spin only toward the left side.',
          'They wear special heavy skates.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שמוחם של מחליקים מנוסים לומד להתעלם מאותות הסחרחורת המטעים.'
      }
    ]
  },
  {
    id: 'story_170',
    titleHe: 'עוגיות התמרים של החנות הקטנה ביפו',
    instructionHe: 'קרא על המאפייה המשפחתית והשכן הצעיר וענה.',
    categoryHe: 'קהילה ועבודה',
    level: 'BASIC',
    sentences: [
      'Every morning at five-thirty, delicious cinnamon and cardamom smells drift out of Abu Karim\'s small bakery in Old Jaffa.',
      'Twelve-year-old Nadav lives right upstairs and helps carry empty metal trays from the cooling rack every Friday morning before school.',
      'Last month, Abu Karim noticed that tourists often stared curiously at the pastries yet felt shy to ask what ingredients were inside.',
      'Nadav volunteered to write neat little wooden signs in Hebrew, Arabic, and English—like "Date & Walnut Cookie" and "Sesame Ring."',
      'Sales jumped right away because visitors knew exactly what they were tasting, and Abu Karim rewarded Nadav with a warm tray of cookies every Shabbat.'
    ],
    wordBank: [
      { en: 'cardamom', he: 'הל (תבלין)' },
      { en: 'pastries', he: 'מאפים' },
      { en: 'curiously', he: 'בסקרנות' },
      { en: 'walnut', he: 'אגוז מלך' }
    ],
    questions: [
      {
        id: 'q_170_1',
        promptEn: 'How did Nadav already help at the bakery on Friday mornings?',
        options: [
          'He kneaded dough with Abu Karim.',
          'He carried empty metal trays from the cooling rack.',
          'He delivered bread by bicycle.',
          'He swept the sidewalk outside.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שנדב עוזר לשאת מגשי מתכת ריקים ממתקן הקירור בכל בוקר שישי.'
      },
      {
        id: 'q_170_2',
        promptEn: 'Why did tourists hesitate before buying pastries?',
        options: [
          'The bakery looked closed.',
          'They felt shy to ask what ingredients were inside.',
          'Prices were too high.',
          'They preferred salty snacks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שתיירים הסתכלו בסקרנות אך התביישו לשאול אילו רכיבים יש במאפים.'
      },
      {
        id: 'q_170_3',
        promptEn: 'What did Nadav create that helped bakery sales jump?',
        options: [
          'A colorful street poster.',
          'Small wooden signs naming the pastries in three languages.',
          'Free sample boxes on the street.',
          'An online delivery page.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שנדב כתב שלטים קטנים מעץ בעברית, ערבית ואנגלית, והמכירות קפצו מיד.'
      }
    ]
  },
  {
    id: 'story_171',
    titleHe: 'מדוע ספינות קדומות נבנו מעץ ארז?',
    instructionHe: 'קרא על ההיסטוריה של עצי הארז בלבנון ובים התיכון וענה.',
    categoryHe: 'היסטוריה וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'Three thousand years ago, Phoenician sailors built the fastest trading ships in the eastern Mediterranean along the coasts north of Israel.',
      'To survive violent winter waves and salty sea spray, shipbuilders needed timber that was tall, straight, and resistant to rot.',
      'They found the ideal material high in nearby mountain forests: giant cedar trees whose trunks grew straight up like natural masts.',
      'Cedar wood contains rich natural oils that give off a pleasant spicy scent while keeping seawater worms and fungus away.',
      'Today, ancient cedar groves are carefully protected as natural treasures so visitors can still admire trees over a thousand years old.'
    ],
    wordBank: [
      { en: 'timber', he: 'עץ לבנייה' },
      { en: 'rot', he: 'ריקבון' },
      { en: 'cedar', he: 'ארז' },
      { en: 'masts', he: 'תרנים' },
      { en: 'fungus', he: 'פטרייה / עובש' }
    ],
    questions: [
      {
        id: 'q_171_1',
        promptEn: 'Why were cedar trunks especially great for ship masts?',
        options: [
          'They floated higher than oak barrels.',
          'They grew tall and straight like natural masts.',
          'They bent easily around sharp rocks.',
          'They were the lightest wood in deserts.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שגזעי הארז גדלו גבוה וישר כמו תרנים טבעיים והיו עמידים לריקבון.'
      },
      {
        id: 'q_171_2',
        promptEn: 'How do natural oils inside cedar wood protect ships?',
        options: [
          'They make sails dry faster.',
          'They keep seawater worms and fungus away.',
          'They change the color of wood to dark blue.',
          'They soften wooden nails.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהשמנים הטבעיים שבעץ הארז מרחיקים תולעי ים ופטריות.'
      },
      {
        id: 'q_171_3',
        promptEn: 'How are ancient cedar groves treated today?',
        options: [
          'They are used for building modern yachts.',
          'They are carefully protected as natural treasures.',
          'They were moved to botanical greenhouses.',
          'They are closed to all visitors.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שחורשות הארזים העתיקות מוגנות בקפידה כאוצרות טבע.'
      }
    ]
  },
  {
    id: 'story_172',
    titleHe: 'משימת המדידה במטבח של דנה',
    instructionHe: 'קרא על השיעור המעשי בשברים מתמטיים וענה.',
    categoryHe: 'מתמטיקה ואוכל',
    level: 'BASIC',
    sentences: [
      'Dana always found multiplying fractions on classroom worksheets confusing until her uncle invited her to bake oatmeal cookies on Sunday.',
      'The recipe called for three-quarters of a cup of oats and half a cup of brown sugar for a single tray of twelve cookies.',
      'Because Dana wanted to bring twenty-four cookies to share with her entire sixth-grade class, she had to double every fraction carefully.',
      'Pouring two half-cups of brown sugar together into a glass measuring jug showed her instantly why one-half plus one-half equals one whole.',
      'After pulling two trays of warm chewy cookies from the oven, Dana suddenly understood fractions better than ever before.'
    ],
    wordBank: [
      { en: 'fractions', he: 'שברים (במתמטיקה)' },
      { en: 'oatmeal', he: 'שיבולת שועל' },
      { en: 'measuring jug', he: 'כוס מדידה' },
      { en: 'chewy', he: 'רך ולעיס' }
    ],
    questions: [
      {
        id: 'q_172_1',
        promptEn: 'How many cookies did the original recipe make?',
        options: [
          'Six cookies.',
          'Twelve cookies.',
          'Twenty-four cookies.',
          'Thirty cookies.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמתכון הבסיסי הספיק למגש אחד של שתים-עשרה עוגיות.'
      },
      {
        id: 'q_172_2',
        promptEn: 'Why did Dana have to double every ingredient?',
        options: [
          'She dropped the first bowl on the floor.',
          'She wanted twenty-four cookies for her whole class.',
          'Her uncle asked for extra cookies for work.',
          'She preferred thicker cookies.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שדנה רצתה להביא עשרים וארבע עוגיות לכיתה, ולכן הכפילה כל שבר.'
      },
      {
        id: 'q_172_3',
        promptEn: 'What helped Dana finally understand adding fractions?',
        options: [
          'Watching a math video on a tablet.',
          'Pouring two half-cups of brown sugar into a glass measuring jug.',
          'Counting oats one by one.',
          'Drawing circles on notebook paper.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שמזיגת שתי חצאי כוסות של סוכר חום לכלי מדידה הראתה לה מיד שחצי ועוד חצי שווים שלם.'
      }
    ]
  },
  {
    id: 'story_173',
    titleHe: 'מדוע סנאים מקפיאים את עצמם בחורף הארקטי?',
    instructionHe: 'קרא על השיא המדהים של הסנאי הקרקעי וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'ADVANCED',
    sentences: [
      'Deep underneath frozen Alaskan tundra, the Arctic ground squirrel survives eight long winter months without eating a single bite of food.',
      'Unlike black bears whose body temperature drops only a few degrees during winter sleep, this small squirrel enters extreme hibernation.',
      'Every couple of weeks, its body temperature plunges to nearly minus three degrees Celsius—actually colder than freezing water!',
      'Normally, ice crystals would form inside cells and kill a mammal, yet the squirrel\'s blood stays smoothly liquid in a supercooled state.',
      'When April sunlight warms the snow above, the squirrel\'s heartbeat speeds back up from one beat per minute to over three hundred in just hours.'
    ],
    wordBank: [
      { en: 'tundra', he: 'טונדרה (אזור קפוא)' },
      { en: 'hibernation', he: 'תרדמת חורף' },
      { en: 'plunges', he: 'צונח' },
      { en: 'supercooled', he: 'בקירור-על (נוזלי מתחת לאפס)' }
    ],
    questions: [
      {
        id: 'q_173_1',
        promptEn: 'How long does the Arctic ground squirrel hibernate without eating?',
        options: [
          'Two months.',
          'Four months.',
          'Eight long months.',
          'All year except July.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהסנאי שורד שמונה חודשי חורף ארוכים בלי לאכול דבר.'
      },
      {
        id: 'q_173_2',
        promptEn: 'What is extraordinary about the squirrel\'s blood at minus three degrees?',
        options: [
          'It freezes solid until spring.',
          'It stays liquid in a supercooled state without forming ice crystals.',
          'It turns bright blue.',
          'It stops flowing for six months.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שטמפרטורת גופו יורדת למינוס שלוש מעלות, אך הדם נשאר נוזלי במצב קירור-על ללא גבישי קרח.'
      },
      {
        id: 'q_173_3',
        promptEn: 'How fast does the squirrel\'s heart beat during deep hibernation?',
        options: [
          'About one beat per minute.',
          'Fifty beats per minute.',
          'Three hundred beats per minute.',
          'Ten beats per minute.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבאביב הדופק עולה חזרה מפעימה אחת בדקה ליותר משלוש מאות.'
      }
    ]
  },
  {
    id: 'story_174',
    titleHe: 'אוטובוס הירקות הטריים של השכונה',
    instructionHe: 'קרא על השוק הנייד ליד מרכז הקליטה וענה.',
    categoryHe: 'קהילה ובריאות',
    level: 'BASIC',
    sentences: [
      'Some elderly residents living on steep hills in Haifa found carrying heavy bags of potatoes and melons up from the supermarket too tiring.',
      'To help out, two young farmers began parking a small green refrigerated truck in the neighborhood square every Wednesday morning.',
      'Wooden baskets filled with fresh cucumbers, oranges, eggs, and whole-grain loaves line up at waist height beside the open side door.',
      'Teen volunteers help pack the produce into rolling fabric carts and walk neighbors back to their apartment elevators.',
      'Wednesday mornings quickly turned into a cheerful street meetup where neighbors trade recipes while picking fresh food.'
    ],
    wordBank: [
      { en: 'refrigerated', he: 'מקורר' },
      { en: 'whole-grain', he: 'דגנים מלאים' },
      { en: 'produce', he: 'תוצרת חקלאית' },
      { en: 'carts', he: 'עגלות' }
    ],
    questions: [
      {
        id: 'q_174_1',
        promptEn: 'Why was supermarket shopping hard for some elderly residents in Haifa?',
        options: [
          'The supermarket closed on Wednesdays.',
          'Carrying heavy bags up steep hills was too tiring.',
          'There were no buses in the afternoon.',
          'Potatoes and melons were too expensive.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שנשיאת שקיות כבדות במעלה הגבעות התלולות הייתה מעייפת מדי עבור חלק מהקשישים.'
      },
      {
        id: 'q_174_2',
        promptEn: 'How do teen volunteers help at the mobile market?',
        options: [
          'They drive the refrigerated truck.',
          'They pack produce into carts and walk neighbors to their elevators.',
          'They bake whole-grain loaves inside the truck.',
          'They paint signs for the square.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שמתנדבים צעירים אורזים את התוצרת לעגלות בד ומלווים את השכנים עד המעלית.'
      },
      {
        id: 'q_174_3',
        promptEn: 'When does the green truck visit the neighborhood square?',
        options: [
          'Every Monday afternoon.',
          'Every Wednesday morning.',
          'Every Friday at noon.',
          'Once a month on Sunday.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 נאמר שהמשאית הירוקה חונה בכיכר בכל יום רביעי בבוקר.'
      }
    ]
  },
  {
    id: 'story_175',
    titleHe: 'מדוע לעטלפים יש אף בצורת עלה?',
    instructionHe: 'קרא על עטלף הפרסה הייחודי במערות הגליל וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Deep inside quiet limestone caves across the Galilee rests a tiny insect-hunting bat with a very unusual nose.',
      'Instead of a plain round snout, the horseshoe bat has curved flaps of skin around its nostrils shaped just like a U-shaped horseshoe.',
      'While many other bats shout echolocation clicks out of their open mouths, horseshoe bats send sound beams straight through their nostrils.',
      'That curved leaf-like nose acts like a tiny satellite dish, focusing outgoing sound waves into a tight, accurate spotlight.',
      'Because the nose dish aims sounds so precisely, a horseshoe bat can keep its mouth closed while flying and catch tiny beetles hiding among dense leaves.'
    ],
    wordBank: [
      { en: 'limestone', he: 'אבן גיר' },
      { en: 'horseshoe', he: 'פרסה' },
      { en: 'nostrils', he: 'נחיריים' },
      { en: 'satellite dish', he: 'צלחת לוויין' },
      { en: 'dense', he: 'צפוף' }
    ],
    questions: [
      {
        id: 'q_175_1',
        promptEn: 'Where do horseshoe bats send their echolocation sound beams from?',
        options: [
          'Through their open mouths.',
          'Straight through their nostrils.',
          'By clapping their wingtips.',
          'From their throat feathers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שעטלפי הפרסה משדרים אלומות קול ישירות דרך הנחיריים.'
      },
      {
        id: 'q_175_2',
        promptEn: 'What does the horseshoe-shaped nose flap act like?',
        options: [
          'A tiny umbrella.',
          'A tiny satellite dish focusing sound waves.',
          'A pair of binoculars.',
          'A warm winter scarf.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שצורת הפרסה פועלת כצלחת לוויין זעירה הממקדת את גלי הקול.'
      },
      {
        id: 'q_175_3',
        promptEn: 'What can a horseshoe bat do while flying thanks to its nose dish?',
        options: [
          'Sleep with both eyes open.',
          'Keep its mouth closed and spot beetles among dense leaves.',
          'Fly underwater for ten seconds.',
          'Change its fur color at sunset.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהעטלף יכול לשמור על פיו סגור תוך כדי תעופה ולתפוס חיפושיות בין עלים צפופים.'
      }
    ]
  },
  {
    id: 'story_176',
    titleHe: 'אלוף החידונים של הדרך באוטובוס',
    instructionHe: 'קרא על הדרך המהנה שבה האחים מעבירים נסיעה ארוכה וענה.',
    categoryHe: 'משפחה ונסיעות',
    level: 'BASIC',
    sentences: [
      'Whenever the Cohen family drove three hours south from Tel Aviv to visit cousins in Eilat, twelve-year-old Amit used to stare bored out the window.',
      'Playing on phones in a moving car always gave Amit a dizzy headache after twenty minutes.',
      'To pass the long desert highway happily, Amit\'s older sister Shaked invented a spoken game called "Three Clues."',
      'One person secretly picks an animal, city, or everyday object—like "giraffe" or "refrigerator"—and gives only three short hints in English.',
      'Between guessing clever riddles and laughing at wild answers, the three-hour drive passed so fast that everyone was surprised to see the Red Sea.'
    ],
    wordBank: [
      { en: 'bored', he: 'משועמם' },
      { en: 'dizzy', he: 'סחרחורת' },
      { en: 'highway', he: 'כביש מהיר' },
      { en: 'hints', he: 'רמזים' }
    ],
    questions: [
      {
        id: 'q_176_1',
        promptEn: 'Why didn\'t Amit play on a phone during the long car trip?',
        options: [
          'Phones had no battery chargers in the car.',
          'Looking at a phone in a moving car gave him a headache.',
          'His sister wanted to use the phone.',
          'His parents forbade talking in the car.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמשחק בטלפון ברכב נוסע גרם לעמית לסחרחורת וכאב ראש.'
      },
      {
        id: 'q_176_2',
        promptEn: 'How do you play Shaked\'s game "Three Clues"?',
        options: [
          'Count how many red cars pass the highway.',
          'Pick a secret item and give three short hints in English.',
          'Sing three songs in different languages.',
          'Draw animals with eyes closed.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שבוחרים חיה, עיר או חפץ בסוד ונותנים שלושה רמזים קצרים באנגלית.'
      },
      {
        id: 'q_176_3',
        promptEn: 'How did the family feel when they reached Eilat?',
        options: [
          'Exhausted from arguing.',
          'Surprised how quickly the three-hour drive had passed.',
          'Too dizzy to eat dinner.',
          'Ready to play on phones at the hotel.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהנסיעה עברה כל כך מהר שכולם הופתעו לראות את הים האדום.'
      }
    ]
  },
  {
    id: 'story_177',
    titleHe: 'מדוע ספורטאי ריצה מסמנים יעדים קטנים?',
    instructionHe: 'קרא על כוח הצעדים הקטנים בריצה וענה.',
    categoryHe: 'ספורט ומוטיבציה',
    level: 'INTERMEDIATE',
    sentences: [
      'On the first day of school running club, many seventh graders sprinted as fast as they could for one lap and immediately gasped for breath.',
      'Coach Ayala gathered the tired runners on the grass and shared a clever rule called "One Lamppost Further."',
      'Instead of staring anxiously at the distant two-kilometer finish banner, she told runners to jog at a steady talking pace toward the next park lamppost.',
      'Whenever a runner reached that post feeling steady, they simply picked the next bench or oak tree thirty meters ahead.',
      'Breaking one intimidating race into tiny bite-sized goals helped every single student finish the two-kilometer run smiling a month later.'
    ],
    wordBank: [
      { en: 'lap', he: 'הקפה (של מסלול)' },
      { en: 'gasped', he: 'התנשמו בכבדות' },
      { en: 'anxiously', he: 'בחשש / בדאגה' },
      { en: 'intimidating', he: 'מאיים / מרתיע' },
      { en: 'bite-sized', he: 'קטן ונוח להתמודדות' }
    ],
    questions: [
      {
        id: 'q_177_1',
        promptEn: 'What mistake did the seventh graders make on their first day?',
        options: [
          'They forgot their running shoes.',
          'They sprinted too fast on the first lap and got out of breath.',
          'They walked backward around the grass.',
          'They skipped warm-up stretches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהם רצו ספרינט מהיר מדי בהקפה הראשונה ומיד התנשמו בכבדות.'
      },
      {
        id: 'q_177_2',
        promptEn: 'What does Coach Ayala\'s "One Lamppost Further" rule mean?',
        options: [
          'Stop running after passing one lamppost.',
          'Focus on reaching one small nearby target at a time at a steady pace.',
          'Only practice running at night under lampposts.',
          'Sprint as fast as possible between benches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שבמקום להילחץ מקו הסיום הרחוק, בוחרים יעד קטן וקרוב בקצב דיבור יציב.'
      },
      {
        id: 'q_177_3',
        promptEn: 'What happened one month later?',
        options: [
          'Only the fastest runners stayed in the club.',
          'Every student finished the two-kilometer run smiling.',
          'The club switched to playing basketball.',
          'They ran ten kilometers without stopping.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שפירוק המטרה לצעדים קטנים עזר לכל תלמיד לסיים שני קילומטרים בחיוך.'
      }
    ]
  },
  {
    id: 'story_178',
    titleHe: 'מדוע ספינות אבק מדברי חוצות יבשות?',
    instructionHe: 'קרא על הקשר המפתיע בין מדבר סהרה ליער הגשם וענה.',
    categoryHe: 'גאוגרפיה ומדע',
    level: 'ADVANCED',
    sentences: [
      'During dry spring winds in Israel, a hazy yellow blanket of desert dust from North Africa sometimes settles across windows and parked cars.',
      'Surprisingly, satellite sensors show that huge plumes of Sahara Desert sand travel far beyond the Mediterranean—all the way across the Atlantic Ocean.',
      'Every year, strong trade winds lift millions of tons of fine desert dust high into the sky and drop it directly over South America\'s Amazon rainforest.',
      'Even though those two places look like total opposites—one scorching dry sand, the other lush green jungle—the rainforest actually depends on that dust.',
      'Sahara dust carries phosphorus, a vital mineral nutrient washed out of Amazon soil by daily heavy rains, helping giant jungle trees keep growing.'
    ],
    wordBank: [
      { en: 'hazy', he: 'מעורפל / אביך' },
      { en: 'plumes', he: 'תימרות / עננים' },
      { en: 'opposites', he: 'ניגודים' },
      { en: 'lush', he: 'שופע וירוק' },
      { en: 'phosphorus', he: 'זרחן' }
    ],
    questions: [
      {
        id: 'q_178_1',
        promptEn: 'How far does Sahara Desert dust travel across the Atlantic Ocean?',
        options: [
          'Only as far as Spain.',
          'All the way to South America\'s Amazon rainforest.',
          'Just to the middle of the ocean.',
          'Only to northern Europe.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שענני אבק מהסהרה חוצים את האוקיינוס האטלנטי עד ליער הגשם של האמזונס בדרום אמריקה.'
      },
      {
        id: 'q_178_2',
        promptEn: 'Why does the rainy Amazon rainforest need dust from a dry desert?',
        options: [
          'The dust blocks too much sunlight.',
          'The dust brings phosphorus, a mineral washed out of jungle soil by rain.',
          'Rainforest birds build nests out of sand.',
          'Desert dust cools down warm jungle rivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שאבק הסהרה נושא זרחן, מינרל חיוני שנשטף מאדמת האמזונס בגשמים.'
      },
      {
        id: 'q_178_3',
        promptEn: 'How do scientists observe these giant dust plumes crossing oceans?',
        options: [
          'From tall ships.',
          'Using satellite sensors.',
          'From weather balloons in Brazil.',
          'By measuring dust on parked cars in Tel Aviv.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שחיישני לוויין מראים את מסע תימרות האבק.'
      }
    ]
  },
  {
    id: 'story_179',
    titleHe: 'ארון המשחקים של בית החולים לילדים',
    instructionHe: 'קרא על הפרויקט של תלמידי כיתה ו׳ וענה.',
    categoryHe: 'קהילה ונתינה',
    level: 'BASIC',
    sentences: [
      'When Ori broke his wrist during a soccer game last autumn, he had to wait two long hours in the hospital clinic waiting room.',
      'Bored while waiting for his X-ray results, Ori noticed there were only two old torn magazines on the low waiting-room table.',
      'The following week, Ori told his sixth-grade classmates about the long wait and suggested creating a "Smile Shelf" for young patients.',
      'Students brought gently used Lego bricks, wipe-clean board games, washable markers, and coloring books from their bedrooms.',
      'Two weeks later, Ori delivered three neat plastic crates to the clinic, where nurses cheered and thanked the whole class warmly.'
    ],
    wordBank: [
      { en: 'clinic', he: 'מרפאה' },
      { en: 'X-ray', he: 'צילום רנטגן' },
      { en: 'wipe-clean', he: 'ניתן לניגוב' },
      { en: 'delivered', he: 'מסר / הביא' }
    ],
    questions: [
      {
        id: 'q_179_1',
        promptEn: 'Why did Ori visit the hospital clinic last autumn?',
        options: [
          'To volunteer with nurses.',
          'He broke his wrist during a soccer game.',
          'His little sister had a fever.',
          'For a school science tour.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שאורי שבר את פרק היד במהלך משחק כדורגל.'
      },
      {
        id: 'q_179_2',
        promptEn: 'What gave Ori the idea for the "Smile Shelf"?',
        options: [
          'Nurses asked his school for help.',
          'There were only two old torn magazines while he waited two hours.',
          'He saw a toy store next to the clinic.',
          'His teacher assigned a charity homework task.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שהוא השתעמם בהמתנה הארוכה עם שני מגזינים קרועים בלבד, והציע לכיתה ליצור מדף חיוכים.'
      },
      {
        id: 'q_179_3',
        promptEn: 'What items did the classmates donate?',
        options: [
          'Old televisions and pillows.',
          'Lego bricks, wipe-clean board games, markers, and coloring books.',
          'Storybooks in five languages.',
          'Soccer balls and jump ropes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהתלמידים הביאו קוביות לגו, משחקי קופסה הניתנים לניגוב, טושים רחיצים וחוברות צביעה.'
      }
    ]
  },
  {
    id: 'story_180',
    titleHe: 'מדוע לחלונות במטוס יש חור זעיר?',
    instructionHe: 'קרא על פרטי העיצוב המפתיעים במטוסים וענה.',
    categoryHe: 'תעופה ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Sit in a window seat on a passenger airplane, look closely near the bottom edge of the clear plastic pane, and you may spot a tiny round pinhole.',
      'At first, seeing a hole in a plane cruising ten kilometers above Earth sounds alarming—until you learn how airplane windows are built.',
      'Each cabin window is actually made of three separate clear acrylic layers rather than one single piece of glass.',
      'The thick outer pane holds back the huge air pressure difference between the cozy cabin inside and thin freezing air outside.',
      'That tiny pinhole—called a bleed hole—sits in the middle layer to balance air pressure gently and prevent frost from fogging up your view of the clouds.'
    ],
    wordBank: [
      { en: 'pane', he: 'שמשה / לוח זכוכית' },
      { en: 'cruising', he: 'משייט (בטיסה)' },
      { en: 'alarming', he: 'מדאיג / מבהיל' },
      { en: 'air pressure', he: 'לחץ אוויר' },
      { en: 'frost', he: 'כפור' }
    ],
    questions: [
      {
        id: 'q_180_1',
        promptEn: 'How many separate acrylic layers make up an airplane cabin window?',
        options: [
          'One thick layer.',
          'Two layers.',
          'Three separate layers.',
          'Five layers.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שכל חלון מורכב משלוש שכבות שקופות נפרדות.'
      },
      {
        id: 'q_180_2',
        promptEn: 'Which layer holds back the big air pressure difference outside the plane?',
        options: [
          'The thin inner scratch shield.',
          'The thick outer pane.',
          'The window shade.',
          'The middle layer with the pinhole.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהשמשה החיצונית העבה מחזיקה את הפרש לחצי האוויר הגדול.'
      },
      {
        id: 'q_180_3',
        promptEn: 'What are the two jobs of the tiny bleed hole in the middle layer?',
        options: [
          'Let fresh outside wind in and cool drinks.',
          'Balance air pressure gently and stop frost from fogging the window.',
          'Drain rainwater and reduce engine noise.',
          'Help flight attendants open the window.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהחור הזעיר מאזן את לחץ האוויר בעדינות ומונע מכפור לערפל את התצפית על העננים.'
      }
    ]
  },
  {
    id: 'story_181',
    titleHe: 'אלוף ההליכה של שכונת נווה צדק',
    instructionHe: 'קרא על הסיורים הקהילתיים של שבת בבוקר וענה.',
    categoryHe: 'היסטוריה וקהילה',
    level: 'BASIC',
    sentences: [
      'Before Tel Aviv even existed, families built the quiet neighborhood of Neve Tzedek with painted wooden shutters and narrow stone lanes.',
      'Twelve-year-old Alma loves history so much that she spent winter break reading old neighborhood diaries in the city archive.',
      'Last month, she designed a free forty-minute "Kids\' Walking Tour" for families visiting on Saturday mornings.',
      'Instead of reciting long lists of dry dates, Alma tells lively stories about the first ice-cream cart, the old railway bridge, and famous writers\' cats.',
      'Neighbors wave happily from balconies as groups of curious kids follow Alma\'s colorful paper umbrella through the historic alleys.'
    ],
    wordBank: [
      { en: 'shutters', he: 'תריסים' },
      { en: 'archive', he: 'ארכיון' },
      { en: 'reciting', he: 'לדקלם' },
      { en: 'lively', he: 'חי / מרתק' }
    ],
    questions: [
      {
        id: 'q_181_1',
        promptEn: 'Where did Alma research old stories about Neve Tzedek?',
        options: [
          'In her grandfather\'s attic.',
          'By reading old neighborhood diaries in the city archive.',
          'On tourist billboards.',
          'By interviewing bus drivers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שעלמה בילתה את חופשת החורף בקריאת יומנים ישנים של השכונה בארכיון העירוני.'
      },
      {
        id: 'q_181_2',
        promptEn: 'How long is Alma\'s Saturday morning walking tour?',
        options: [
          'Twenty minutes.',
          'Forty minutes.',
          'Two hours.',
          'One full afternoon.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהיא תכננה סיור הליכה חינמי בן ארבעים דקות.'
      },
      {
        id: 'q_181_3',
        promptEn: 'What makes Alma\'s tours enjoyable for kids?',
        options: [
          'She hands out ice cream at the railway bridge.',
          'She tells lively stories instead of long lists of dry dates.',
          'She drives groups in an electric cart.',
          'She gives prizes at the end of every alley.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבמקום לדקלם תאריכים יבשים, עלמה מספרת סיפורים חיים על עגלת הגלידה הראשונה והחתולים.'
      }
    ]
  },
  {
    id: 'story_182',
    titleHe: 'מדוע ספורטאי טבעת ומתעמלים מסובבים ידיים?',
    instructionHe: 'קרא על כוח הצנטריפוגלי והשעון העתיק וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Take a small plastic bucket filled halfway with water, hold the handle tightly, and swing your arm swiftly around in a giant vertical circle.',
      'Even when the bucket flips completely upside down right above your head, not a single drop of water splashes onto your hair!',
      'Why doesn\'t gravity pull the water straight down out of the upside-down bucket?',
      'As the bucket swings around a curve, the water wants to keep moving forward in a straight line—pressing firmly against the bucket\'s bottom.',
      'As long as your arm swings fast enough to keep that outward push stronger than gravity, the water stays neatly tucked inside the pail.'
    ],
    wordBank: [
      { en: 'bucket / pail', he: 'דלי' },
      { en: 'vertical', he: 'אנכי' },
      { en: 'splashes', he: 'ניתז' },
      { en: 'tucked', he: 'מוחזק בפנים' }
    ],
    questions: [
      {
        id: 'q_182_1',
        promptEn: 'What happens when you swing a half-full bucket quickly in a vertical circle?',
        options: [
          'Half the water spills out at the top.',
          'Not a single drop spills out, even when upside down.',
          'The handle snaps from the weight.',
          'The water turns into foam.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שגם כשהדלי הפוך לגמרי מעל הראש, אף טיפת מים אינה נשפכת.'
      },
      {
        id: 'q_182_2',
        promptEn: 'What keeps the water pressed against the bottom of the upside-down bucket?',
        options: [
          'Air suction from the sky.',
          'The water\'s tendency to keep moving in a straight line while swinging in a curve.',
          'Magnetic forces inside the plastic.',
          'Warm sunlight heating the handle.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהמים שואפים להמשיך לנוע בקו ישר, ולכן הם נצמדים בחוזקה לתחתית הדלי המסתובב.'
      },
      {
        id: 'q_182_3',
        promptEn: 'What would happen if you slowed your arm down too much at the top?',
        options: [
          'The water would spin faster.',
          'Gravity would become stronger than the outward push and spill the water.',
          'The bucket would float upward.',
          'The water would freeze.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שרק כל עוד הזרוע מסתובבת מספיק מהר כדי שהדחיפה תהיה חזקה מהכבידה, המים נשארים בפנים.'
      }
    ]
  },
  {
    id: 'story_183',
    titleHe: 'מדוע לדבורים יש מפה רוקדת בכוורת?',
    instructionHe: 'קרא על השפה המדהימה של דבורי הדבש וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'ADVANCED',
    sentences: [
      'When a honeybee scout finds a field bursting with sweet lavender blossoms two kilometers away, she rushes straight back to her dark hive.',
      'Inside the pitch-black honeycomb, she cannot point a wing or draw a map—so she shares the exact location by dancing.',
      'Climbing onto the vertical wax wall, the bee performs a "waggle dance" shaped like a figure eight while shaking her abdomen rapidly.',
      'The angle of her straight middle run compared to straight up tells sister bees which angle from the sun to fly.',
      'Even cleverer, the number of milliseconds she spends waggling tells the hive almost to the meter how far away the flowers are waiting.'
    ],
    wordBank: [
      { en: 'blossoms', he: 'פריחה / פרחים' },
      { en: 'abdomen', he: 'בטן (של חרק)' },
      { en: 'figure eight', he: 'צורת הספרה 8' },
      { en: 'angle', he: 'זווית' }
    ],
    questions: [
      {
        id: 'q_183_1',
        promptEn: 'What shape does a honeybee\'s waggle dance follow?',
        options: [
          'A wide circle.',
          'A figure eight.',
          'A zigzag square.',
          'A straight vertical line.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהדבורה מבצעת ריקוד בצורת הספרה שמונה תוך נענוע מהיר של הבטן.'
      },
      {
        id: 'q_183_2',
        promptEn: 'How does the dancing bee communicate the DIRECTION of the flowers?',
        options: [
          'By buzzing louder toward the east.',
          'Through the angle of her middle run compared to straight up (relative to the sun).',
          'By leaving flower petals near the entrance.',
          'By flying out the door three times.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שזווית הריצה האמצעית ביחס לקו אנכי מסמנת לאחיותיה את הזווית ביחס לשמש.'
      },
      {
        id: 'q_183_3',
        promptEn: 'What tells the other bees how FAR away the flowers are?',
        options: [
          'How fast she beats her wings.',
          'How long she spends waggling.',
          'How loud she hums.',
          'How high she climbs on the wall.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שמשך הזמן שבו היא מנענעת את גופה מציין כמעט במדויק את המרחק לפרחים.'
      }
    ]
  },
  {
    id: 'story_184',
    titleHe: 'קבוצת הגינון של חצר הבניין',
    instructionHe: 'קרא על השינוי שעשו הילדים בבניין משותף וענה.',
    categoryHe: 'שכנות וטבע',
    level: 'BASIC',
    sentences: [
      'Beside the bicycle shed of an apartment building in Kiryat Motzkin lay a narrow strip of hard gray dirt where nothing grew.',
      'Four neighborhood friends—aged nine to eleven—asked the building committee if they could adopt the corner as a "Kids\' Flower Strip."',
      'With a donated watering can and two small hand shovels, they loosened the dry soil and mixed in rich brown compost.',
      'They planted bright orange marigolds, purple rosemary bushes, and sweet cherry tomatoes along the fence.',
      'Within six weeks, butterflies fluttered outside the lobby windows, and elderly neighbors came downstairs just to sit beside the colorful blooms.'
    ],
    wordBank: [
      { en: 'dirt', he: 'עפר / אדמה' },
      { en: 'hand shovels', he: 'כפות שתילה' },
      { en: 'loosened', he: 'תחחו / ריככו' },
      { en: 'marigolds', he: 'ציפורני חתול (פרחים)' },
      { en: 'fluttered', he: 'רפרפו' }
    ],
    questions: [
      {
        id: 'q_184_1',
        promptEn: 'Who started the "Kids\' Flower Strip" project?',
        options: [
          'A professional gardener.',
          'Four neighborhood friends aged nine to eleven.',
          'The city parks department.',
          'Grandparents on the first floor.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שארבעה חברים מהשכונה בגילי תשע עד אחת-עשרה ביקשו לאמץ את הפינה.'
      },
      {
        id: 'q_184_2',
        promptEn: 'What did the kids mix into the dry soil before planting?',
        options: [
          'Beach sand.',
          'Rich brown compost.',
          'Crushed pebbles.',
          'Rainwater and salt.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהם תיחחו את האדמה היבשה וערבבו בה קומפוסט חום ועשיר.'
      },
      {
        id: 'q_184_3',
        promptEn: 'How did the project affect the building after six weeks?',
        options: [
          'Cats dug up all the tomatoes.',
          'Butterflies arrived and elderly neighbors came down to enjoy the flowers.',
          'The bicycle shed was painted orange.',
          'Birds ate all the marigold seeds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שפרפרים ריחפו ליד הלובי ושכנים מבוגרים ירדו לשבת ליד הפריחה.'
      }
    ]
  },
  {
    id: 'story_185',
    titleHe: 'מדוע שלולית סבון מציגה צבעי קשת?',
    instructionHe: 'קרא על הצבעים המרצדים של בועת הסבון וענה.',
    categoryHe: 'מדע ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Blow a soap bubble into sunny backyard air, and shimmering swirls of pink, gold, turquoise, and green dance across its thin transparent skin.',
      'Surprisingly, the soap liquid inside your plastic bottle has no rainbow dye at all—it looks completely clear or pale white.',
      'Each floating soap bubble has an ultra-thin film wall made of a tiny layer of water sandwiched between two microscopic layers of soap.',
      'When sunlight strikes the bubble, part of the light bounces off the outer soap wall, while another part travels through and bounces off the inner wall.',
      'As those two reflected light waves meet and overlap, some colors cancel out while others brighten, painting shifting rainbows as the bubble thickness changes.'
    ],
    wordBank: [
      { en: 'shimmering', he: 'מנצנץ' },
      { en: 'transparent', he: 'שקוף' },
      { en: 'dye', he: 'צבע מאכל / צבען' },
      { en: 'overlap', he: 'לחפוף / להיפגש' },
      { en: 'cancel out', he: 'לבטל זה את זה' }
    ],
    questions: [
      {
        id: 'q_185_1',
        promptEn: 'What does a soap bubble\'s thin wall consist of?',
        options: [
          'Colored paint wrapped in oil.',
          'A tiny layer of water sandwiched between two layers of soap.',
          'Frozen air droplets and dust.',
          'Thick sugar syrup.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שדופן הבועה עשויה משכבת מים זעירה הלכודה בין שתי שכבות מיקרוסקופיות של סבון.'
      },
      {
        id: 'q_185_2',
        promptEn: 'What creates the shifting rainbow colors on the clear bubble?',
        options: [
          'Sunlight bouncing off both inner and outer walls and overlapping.',
          'Rainbow dye mixed into the soap bottle.',
          'Reflections from colorful flowers nearby.',
          'Hot air trapped inside the bubble.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שאור חוזר מהדופן החיצונית ומהדופן הפנימית, וכשהגלים נפגשים נוצרים צבעי הקשת.'
      },
      {
        id: 'q_185_3',
        promptEn: 'Why do the colors keep shifting and swirling across the bubble?',
        options: [
          'Because soap bubbles spin fast.',
          'Because the thickness of the bubble film constantly changes.',
          'Because the sun moves rapidly.',
          'Because insects tap the bubble.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהצבעים משתנים וזזים ככל שעובי קרום הבועה משתנה.'
      }
    ]
  },
  {
    id: 'story_186',
    titleHe: 'המספרה השקטה של ימי שני',
    instructionHe: 'קרא על הרגישות והיוזמה של ספר שכונתי וענה.',
    categoryHe: 'קהילה והכלה',
    level: 'INTERMEDIATE',
    sentences: [
      'A busy hair salon can feel overwhelming for children who are sensitive to loud hair dryers, buzzing clippers, bright ceiling lights, and crowded mirrors.',
      'Noticing how anxious young six-year-old Nadav felt during noisy afternoon haircuts, barber Moshe decided to make a change.',
      'Every Monday morning from eight until ten, Moshe turns his salon into "Quiet Hours" with soft acoustic music and dimmed lamps.',
      'Instead of noisy electric clippers, he uses gentle scissors and allows kids to sit beside a window watching birds or holding a favorite toy.',
      'Parents now drive across town just for Monday mornings, grateful that getting a neat haircut has turned into a peaceful experience.'
    ],
    wordBank: [
      { en: 'overwhelming', he: 'מציף / מכריע' },
      { en: 'clippers', he: 'מכונת תספורת' },
      { en: 'acoustic', he: 'אקוסטי (שקט וטבעי)' },
      { en: 'dimmed', he: 'מעומעם' },
      { en: 'grateful', he: 'אסיר תודה' }
    ],
    questions: [
      {
        id: 'q_186_1',
        promptEn: 'Why can busy hair salons feel overwhelming for some children?',
        options: [
          'Haircuts take too many hours.',
          'Loud dryers, buzzing clippers, bright lights, and crowds can feel stressful.',
          'Chairs are too tall for kids.',
          'Salons do not offer magazines for children.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שמייבשי שיער רועשים, מכונות תספורת, אורות חזקים וצפיפות עלולים להציף ילדים רגישים.'
      },
      {
        id: 'q_186_2',
        promptEn: 'What does barber Moshe use instead of noisy electric clippers during Quiet Hours?',
        options: [
          'Special silent batteries.',
          'Gentle scissors.',
          'Plastic combs only.',
          'Water sprays and towels.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שבמקום מכונות רועשות הוא משתמש במספריים עדינים.'
      },
      {
        id: 'q_186_3',
        promptEn: 'When does Moshe hold "Quiet Hours" at his salon?',
        options: [
          'Every Friday afternoon.',
          'Every Monday morning from eight until ten.',
          'Every Sunday evening.',
          'Once a month on Tuesday.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 נאמר שבימי שני בבוקר, משמונה עד עשר, המספרה עוברת למתכונת שעות שקטות.'
      }
    ]
  },
  {
    id: 'story_187',
    titleHe: 'מדוע ספורטאי טניס שולחן שמים דגש על קשת?',
    instructionHe: 'קרא על כוח המגנוס בכדור מסתובב וענה.',
    categoryHe: 'מדע וספורט',
    level: 'ADVANCED',
    sentences: [
      'When a skilled soccer player kicks a free kick around a wall of defenders, the ball seems to bend miraculously in midair like a boomerang.',
      'That surprising curve is not magic—it is a real physics effect called the Magnus effect, discovered more than a century ago.',
      'When a kicker strikes the side of the ball, the ball spins rapidly as it flies forward through the air.',
      'On one side of the spinning ball, air rushes smoothly in the same direction as the spin, creating lower air pressure; on the opposite side, pressure builds higher.',
      'That uneven air pressure pushes the spinning ball sideways in midair, helping soccer stars curl shots cleanly into the top corner of the net.'
    ],
    wordBank: [
      { en: 'defenders', he: 'שחקני הגנה' },
      { en: 'miraculously', he: 'באופן פלאי' },
      { en: 'uneven', he: 'לא שווה' },
      { en: 'curl', he: 'לסובב (בעיטה בקשת)' }
    ],
    questions: [
      {
        id: 'q_187_1',
        promptEn: 'What causes a kicked soccer ball to curve in midair?',
        options: [
          'Sudden gusts of stadium wind.',
          'Spinning the ball creates uneven air pressure on its two sides (Magnus effect).',
          'Heavy leather stitching on one side.',
          'Gravity pulls harder near the goal.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2, 3, 4],
        explanationHe: 'במשפטים 2–5 מוסבר שסיבוב הכדור יוצר הפרש לחצי אוויר בין שני צדדיו (אפקט מגנוס) שדוחף אותו בקשת.'
      },
      {
        id: 'q_187_2',
        promptEn: 'What must a player do when kicking the ball to create this curve?',
        options: [
          'Kick dead center with flat toes.',
          'Strike the side of the ball so it spins rapidly.',
          'Kick high toward the stadium lights.',
          'Use a deflated ball.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהבועט פוגע בצד הכדור כדי שיסתובב במהירות במעופו.'
      },
      {
        id: 'q_187_3',
        promptEn: 'When was the Magnus effect discovered?',
        options: [
          'Ten years ago.',
          'More than a century ago.',
          'Last summer during the World Cup.',
          'In the 1990s.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאפקט מגנוס התגלה לפני יותר ממאה שנה.'
      }
    ]
  },
  {
    id: 'story_188',
    titleHe: 'אוטובוס המדע והניסויים בגליל',
    instructionHe: 'קרא על המעבדה הניידת שביקרה בבית הספר וענה.',
    categoryHe: 'מדע וחינוך',
    level: 'BASIC',
    sentences: [
      'Early Monday morning, a silver truck decorated with painted planets and microscopes parked right inside the yard of Emek Elementary School.',
      'It was the "Mobile Science Lab," bringing real lab coats, safety goggles, and digital sensors directly to schools far from big city museums.',
      'Inside the air-conditioned truck, groups of ten students tested mystery clear liquids using colorful red-cabbage juice that changed pink or green.',
      'Next, they built tiny electrical buzzers using lemons, copper pennies, and zinc nails to learn how fruit acids conduct electricity.',
      'By the final bell, half of the fifth graders asked their teacher when they could open an afternoon science club at school.'
    ],
    wordBank: [
      { en: 'lab coats', he: 'חלוקי מעבדה' },
      { en: 'liquids', he: 'נוזלים' },
      { en: 'buzzers', he: 'זמזמים' },
      { en: 'conduct', he: 'להוליך (חשמל)' }
    ],
    questions: [
      {
        id: 'q_188_1',
        promptEn: 'Who does the "Mobile Science Lab" visit?',
        options: [
          'University physics students.',
          'Schools located far from big city science museums.',
          'Only high schools in Tel Aviv.',
          'Summer camps on beaches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמעבדה הניידת מגיעה לבתי ספר המרוחקים ממוזיאונים בערים הגדולות.'
      },
      {
        id: 'q_188_2',
        promptEn: 'What happened when students mixed red-cabbage juice with mystery liquids?',
        options: [
          'The liquids boiled immediately.',
          'The juice changed color to pink or green.',
          'It smelled like lemons.',
          'The juice froze inside the cup.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שמיץ הכרוב האדום שינה צבע לוורוד או לירוק.'
      },
      {
        id: 'q_188_3',
        promptEn: 'What items did students use to power tiny electrical buzzers?',
        options: [
          'Solar panels and mirrors.',
          'Lemons, copper pennies, and zinc nails.',
          'AA batteries and switches.',
          'Magnets and aluminum foil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם בנו זמזמים בעזרת לימונים, מטבעות נחושת ומסמרי אבץ.'
      }
    ]
  },
  {
    id: 'story_189',
    titleHe: 'מדוע לעטלפים, ינשופים וחתולים יש תכונת לילה דומה?',
    instructionHe: 'קרא על כוח השקט של דורסי הלילה וענה.',
    categoryHe: 'ציפורים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Flap your arms quickly wearing a windbreaker jacket, and the cloth makes a loud "whoosh" sound right next to your ears.',
      'Pigeons and ducks make similar noisy flapping sounds whenever they take off from a park bench or pond.',
      'Barn owls, however, fly through dark orchards in almost complete silence—not even sensitive microphones can detect their wingbeats from two meters away.',
      'Look closely at an owl\'s primary flight feather, and you will see tiny comb-like teeth along the front edge plus velvety soft fringe along the back.',
      'Those special serrated edges break noisy rushing air into gentle micro-currents, helping owls hear quiet mice squeaks—and even inspiring quieter wind turbine blades.'
    ],
    wordBank: [
      { en: 'windbreaker', he: 'מעיל רוח' },
      { en: 'barn owls', he: 'תנשמות' },
      { en: 'fringe', he: 'גדילים / שוליים רכים' },
      { en: 'serrated', he: 'משונן' },
      { en: 'wind turbine', he: 'טורבינת רוח' }
    ],
    questions: [
      {
        id: 'q_189_1',
        promptEn: 'What makes a barn owl\'s flight nearly silent?',
        options: [
          'Owls never flap their wings at night.',
          'Comb-like teeth and velvety soft fringe on their feathers break up noisy air.',
          'Owls glide only when wind stops.',
          'Their wings are much smaller than pigeon wings.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שלכנופי התנשמת יש שיניים זעירות בחזית ושוליים קטיפתיים מאחור המפרקים את זרם האוויר הרועש.'
      },
      {
        id: 'q_189_2',
        promptEn: 'How does silent flight help an owl while hunting?',
        options: [
          'It saves energy during long migrations.',
          'It lets the owl hear quiet mice squeaks clearly.',
          'It keeps feathers warm in winter.',
          'It helps the owl fly faster than hawks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט 5 כתוב שהטיסה השקטה עוזרת לתנשמת לשמוע היטב ציוצים שקטים של עכברים.'
      },
      {
        id: 'q_189_3',
        promptEn: 'What human technology has been inspired by owl feathers?',
        options: [
          'Faster passenger jets.',
          'Quieter wind turbine blades.',
          'Waterproof raincoats.',
          'Lighter bicycle helmets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהתכונה הזו נתנה השראה לתכנון להבים שקטים יותר לטורבינות רוח.'
      }
    ]
  },
  {
    id: 'story_190',
    titleHe: 'ארוחת הבוקר של קבוצת הסיור הירושלמית',
    instructionHe: 'קרא על הצעדה המוקדמת של חוג הסיור וענה.',
    categoryHe: 'טיולים וקיימות',
    level: 'BASIC',
    sentences: [
      'Every Friday at six-thirty in the morning, twelve teenagers from the Jerusalem Youth Hiking Club meet at the edge of Sataf Forest.',
      'Before walking down the rocky stone terraces, leader Tamar checks that everyone carries two liters of water and wears a wide-brimmed hat.',
      'Halfway down the valley, the group pauses beside an ancient stone spring where cold mountain water flows into a clear stone pool.',
      'Each hiker pulls out a reusable mug for hot herbal tea made from wild sage leaves growing nearby.',
      'On the climb back up, they carry reusable cloth bags and pick up stray plastic bottles left by careless weekend visitors.'
    ],
    wordBank: [
      { en: 'terraces', he: 'טרסות (מדרגות חקלאיות)' },
      { en: 'wide-brimmed', he: 'רחב שוליים' },
      { en: 'spring', he: 'מעיין' },
      { en: 'careless', he: 'חסר זהירות / רשלן' }
    ],
    questions: [
      {
        id: 'q_190_1',
        promptEn: 'What two items does leader Tamar check that every hiker carries before starting?',
        options: [
          'A flashlight and a map.',
          'Two liters of water and a wide-brimmed hat.',
          'Hiking poles and extra socks.',
          'Snacks and a compass.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמדריכה תמר בודקת שלכל אחד יש שני ליטרים של מים וכובע רחב שוליים.'
      },
      {
        id: 'q_190_2',
        promptEn: 'What do the hikers drink beside the ancient stone spring?',
        options: [
          'Cold orange juice.',
          'Hot herbal tea made with wild sage leaves.',
          'Sweet chocolate milk.',
          'Iced coffee from a thermos.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שכל מטייל שולף ספל רב-פעמי לתה צמחים חם מעלי מרווה.'
      },
      {
        id: 'q_190_3',
        promptEn: 'What good deed does the club do on the climb back up?',
        options: [
          'They plant new pine saplings.',
          'They pick up stray plastic bottles in cloth bags.',
          'They paint white trail markers on rocks.',
          'They fix broken wooden benches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שבעלייה חזרה הם אוספים בקבוקי פלסטיק שנשכחו בשטח.'
      }
    ]
  },
  {
    id: 'story_191',
    titleHe: 'מדוע קשת בענן תמיד נמצאת מולך?',
    instructionHe: 'קרא על התופעה האופטית אחרי הגשם וענה.',
    categoryHe: 'מזג אוויר ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'When sunshine suddenly breaks through dark clouds while rain is still falling across the street, people rush outside hoping to photograph a rainbow.',
      'Here is a strange rule about rainbows: two friends standing ten meters apart never actually see the exact same rainbow.',
      'To spot a rainbow, you must stand with the bright sun directly behind your back and rain curtains falling in front of you.',
      'Sunlight enters millions of tiny round raindrops, bends inside, reflects off the back of each drop, and exits back toward your eyes at a strict forty-two-degree angle.',
      'Because each person\'s eyes sit in a slightly different spot, every viewer receives light from a different set of raindrops—making every rainbow personally yours.'
    ],
    wordBank: [
      { en: 'rain curtains', he: 'מסכי גשם' },
      { en: 'bends', he: 'נשבר / מתעקם' },
      { en: 'strict', he: 'מדויק / קפדני' },
      { en: 'personally', he: 'באופן אישי' }
    ],
    questions: [
      {
        id: 'q_191_1',
        promptEn: 'Where must the sun be positioned for you to see a rainbow?',
        options: [
          'Directly in front of your eyes.',
          'Directly behind your back.',
          'Straight overhead at noon.',
          'Hidden behind thick fog.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שעליך לעמוד כשהשמש הבהירה נמצאת ישירות מאחורי גבך והגשם מלפניך.'
      },
      {
        id: 'q_191_2',
        promptEn: 'At what angle does sunlight exit raindrops back toward your eyes?',
        options: [
          'Ten degrees.',
          'Forty-two degrees.',
          'Ninety degrees.',
          'One hundred degrees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהאור יוצא חזרה לעיניך בזווית מדויקת של 42 מעלות.'
      },
      {
        id: 'q_191_3',
        promptEn: 'Why do two friends standing apart see slightly different rainbows?',
        options: [
          'One friend has taller shoulders.',
          'Each person\'s eyes receive reflected light from a different set of raindrops.',
          'Wind blows the rainbow faster than sound.',
          'Camera lenses filter out purple light.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שכל צופה מקבל אור מקבוצת טיפות גשם שונה, ולכן כל קשת היא אישית.'
      }
    ]
  },
  {
    id: 'story_192',
    titleHe: 'פינת תיקוני הבגדים של בית הספר',
    instructionHe: 'קרא על היוזמה של מועצת התלמידים וענה.',
    categoryHe: 'בית ספר וקיימות',
    level: 'BASIC',
    sentences: [
      'Every week, dozens of forgotten sweatshirts and torn sports shirts piled up in the school\'s Lost-and-Found corner.',
      'To keep good clothes from going to waste, the student council opened a tiny "Fix-It Table" in the lobby every Tuesday recess.',
      'Two parent volunteers brought iron-on patches, spare buttons, and bright fabric markers.',
      'Students brought backpacks with broken zipper pulls or jeans with knee holes and turned them into cool custom designs.',
      'Not only did fewer clothes end up in the trash, students also learned patience and pride in caring for things they already own.'
    ],
    wordBank: [
      { en: 'Lost-and-Found', he: 'מחלקת אבידות ומציאות' },
      { en: 'iron-on patches', he: 'טלאים לגיהוץ' },
      { en: 'zipper pulls', he: 'לשוניות רוכסן' },
      { en: 'custom', he: 'מותאם אישית' }
    ],
    questions: [
      {
        id: 'q_192_1',
        promptEn: 'When is the student council\'s "Fix-It Table" open?',
        options: [
          'Every Sunday morning before class.',
          'Every Tuesday during recess.',
          'Every Friday afternoon.',
          'Once a month after school.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב ששולחן התיקונים פתוח בלובי בכל הפסקה של יום שלישי.'
      },
      {
        id: 'q_192_2',
        promptEn: 'Who brought the patches, buttons, and fabric markers?',
        options: [
          'The school art teacher.',
          'Two parent volunteers.',
          'A local clothing shop.',
          'Eighth-grade students.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין ששני הורים מתנדבים הביאו טלאים לגיהוץ, כפתורים וטושים לבד.'
      },
      {
        id: 'q_192_3',
        promptEn: 'What did students bring to repair at the table?',
        options: [
          'Broken umbrellas and torn books.',
          'Backpacks with broken zippers and jeans with knee holes.',
          'Old winter boots.',
          'Sports rackets and balls.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שתלמידים הביאו תיקים עם רוכסנים שבורים ומכנסי ג\'ינס עם חורים בברכיים.'
      }
    ]
  },
  {
    id: 'story_193',
    titleHe: 'מדוע ספינות קדומות נשאו כדי שמן זית חתומים?',
    instructionHe: 'קרא על התגלית הארכיאולוגית במצולות הים וענה.',
    categoryHe: 'היסטוריה וארכיאולוגיה',
    level: 'ADVANCED',
    sentences: [
      'Deep beneath the Mediterranean Sea off the Israeli coast, underwater archaeologists frequently discover clusters of tall, pointed clay jars called amphorae.',
      'Unlike flat-bottomed kitchen bowls that tip over easily on rocking waves, amphorae had narrow pointed tips at the base.',
      'Sailors tucked those pointed bottoms neatly upright into beds of soft beach sand or wooden racks inside a ship\'s cargo hold.',
      'Each jar had two strong side handles for easy lifting and a sealed cork stopper coated in pine resin to keep olive oil or wine fresh for months.',
      'By reading tiny Greek or Hebrew merchant stamps pressed onto jar handles, historians map ancient trade routes linking Galilee farms to distant ports.'
    ],
    wordBank: [
      { en: 'amphorae', he: 'אמפורות (כדי חרס עתיקים)' },
      { en: 'cargo hold', he: 'בטן האונייה / תא מטען' },
      { en: 'merchant stamps', he: 'חותמות סוחרים' },
      { en: 'trade routes', he: 'נתיבי מסחר' }
    ],
    questions: [
      {
        id: 'q_193_1',
        promptEn: 'Why were ancient amphora jars shaped with narrow pointed bottoms?',
        options: [
          'So they could stand upright in soft sand or wooden racks on rocking ships.',
          'To make pouring olive oil faster.',
          'Because clay pots were cheaper without flat bases.',
          'So sailors could stick them into beach rocks.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 מוסבר שקערות שטוחות מתהפכות בגלים, ואילו קצה מחודד נתקע יציב בתוך חול או מתקני עץ בספינה.'
      },
      {
        id: 'q_193_2',
        promptEn: 'How did sailors keep olive oil or wine fresh inside the jars for months?',
        options: [
          'By storing jars in ice barrels.',
          'Using cork stoppers sealed with pine resin.',
          'By wrapping the clay in wet leather.',
          'By painting the jars dark blue.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שהכדים נאטמו בפקקי שעם מצופים בשרף אורן.'
      },
      {
        id: 'q_193_3',
        promptEn: 'What do tiny merchant stamps on the handles help modern historians learn?',
        options: [
          'How much each sailor weighed.',
          'Ancient trade routes connecting Galilee farms to distant ports.',
          'How many ships sank during storms.',
          'What spices ancient families liked.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שחותמות הסוחרים עוזרות להיסטוריונים למפות נתיבי מסחר עתיקים מהגליל לנמלים רחוקים.'
      }
    ]
  },
  {
    id: 'story_194',
    titleHe: 'שיעור השחמט של שעת הצהריים',
    instructionHe: 'קרא על השחקן הצעיר ועל סבתו וענה.',
    categoryHe: 'משפחה ומשחק',
    level: 'BASIC',
    sentences: [
      'Every Friday afternoon, ten-year-old Yonatan walks three blocks to visit his grandfather, who taught him chess when he was six.',
      'For the first three years, Grandfather Danny gently let Yonatan win a few games by leaving his queen unguarded on purpose.',
      'Last month, however, Grandfather announced seriously that Yonatan had grown too sharp for easy tricks.',
      'During their latest match, Yonatan thought three moves ahead, traded two pawns cleanly, and trapped Grandfather\'s king in the corner.',
      'Grandfather laughed loudly, shook Yonatan\'s hand across the wooden board, and promised to bring a harder puzzle book next Friday.'
    ],
    wordBank: [
      { en: 'blocks', he: 'רחובות / בלוקים' },
      { en: 'unguarded', he: 'לא מוגן' },
      { en: 'on purpose', he: 'בכוונה' },
      { en: 'pawns', he: 'רגלים (בשחמט)' }
    ],
    questions: [
      {
        id: 'q_194_1',
        promptEn: 'How old was Yonatan when his grandfather first taught him chess?',
        options: [
          'Four years old.',
          'Six years old.',
          'Eight years old.',
          'Ten years old.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שסבו לימד אותו שחמט כשהיה בן שש.'
      },
      {
        id: 'q_194_2',
        promptEn: 'Why did Grandfather stop leaving his queen unguarded last month?',
        options: [
          'He forgot the chess rules.',
          'Yonatan had become too skilled and sharp for easy tricks.',
          'Yonatan asked to play checkers instead.',
          'They bought a faster chess clock.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שסבא הכריז שיונתן נעשה חד מדי עבור טריקים קלים.'
      },
      {
        id: 'q_194_3',
        promptEn: 'How did Grandfather react when Yonatan fairly won the latest match?',
        options: [
          'He felt upset and put the board away.',
          'He laughed, shook Yonatan\'s hand, and promised a harder puzzle book.',
          'He asked for an immediate rematch.',
          'He gave Yonatan a new wooden chess set.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שסבא צחק, לחץ את ידו של יונתן והבטיח להביא ספר חידות קשה יותר.'
      }
    ]
  },
  {
    id: 'story_195',
    titleHe: 'מדוע לעטלפים, דולפינים וכרישים אין אותו צבע בטן?',
    instructionHe: 'קרא על ההסוואה החכמה מתחת למים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Look closely at sharks, penguins, sea turtles, and sardines, and you will notice an odd color pattern shared by almost every ocean swimmer.',
      'Their backs are painted dark blue, gray, or black, while their bellies glow bright silver or pure white.',
      'Marine biologists call this clever two-tone camouflage "countershading," and it protects sea creatures from both above and below.',
      'When a hungry eagle or larger shark looks downward from above, the swimmer\'s dark back blends cleanly into the deep dark ocean floor.',
      'When a predator looks upward from deep water toward the sunlit surface, the swimmer\'s white belly vanishes against bright sky light.'
    ],
    wordBank: [
      { en: 'pattern', he: 'דפוס / תבנית' },
      { en: 'bellies', he: 'בטן' },
      { en: 'countershading', he: 'הצללה נגדית' },
      { en: 'predator', he: 'טורף' },
      { en: 'vanishes', he: 'נעלם' }
    ],
    questions: [
      {
        id: 'q_195_1',
        promptEn: 'What does "countershading" look like on sharks and penguins?',
        options: [
          'Bright stripes across the tail.',
          'A dark back and a bright white or silver belly.',
          'Spotted fins and orange heads.',
          'Changing colors every hour.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שגבם כהה ובטנם לבנה או כסופה — תבנית שנקראת הצללה נגדית.'
      },
      {
        id: 'q_195_2',
        promptEn: 'How does a dark back protect a fish when viewed from above?',
        options: [
          'It absorbs warmth from sunlight.',
          'It blends into the deep dark ocean below.',
          'It scares away flying birds.',
          'It reflects moonlight.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שכשטורף מביט מלמעלה, הגב הכהה נטמע בתוך מעמקי הים הכהים.'
      },
      {
        id: 'q_195_3',
        promptEn: 'How does a white belly protect the creature from predators swimming underneath?',
        options: [
          'It looks like floating ice.',
          'It vanishes against the bright sunlit water surface.',
          'It blinds predators like a mirror.',
          'It matches white coral sand.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שמלמטה הבטן הלבנה נעלמת על רקע פני המים המוארים.'
      }
    ]
  },
  {
    id: 'story_196',
    titleHe: 'אוטו הגינה של שכונת רמת אביב',
    instructionHe: 'קרא על כלי הגינון המשותפים בשכונה וענה.',
    categoryHe: 'קהילה וקיימות',
    level: 'BASIC',
    sentences: [
      'Most families living in city apartments rarely use an electric drill, pruning shears, or a tall folding ladder more than twice a year.',
      'Instead of twenty neighbors each buying and storing dusty tools in small closets, residents in Ramat Aviv started a "Tool Library."',
      'Inside a small locked wooden shed beside the community garden sit shovels, saws, sewing kits, and camping tents.',
      'Anyone who pays a tiny annual fee of fifty shekels can reserve a tool online and pick it up on Sunday or Wednesday evening.',
      'Neighbors save money, clutter disappears from hallways, and people even share quick advice when returning borrowed equipment.'
    ],
    wordBank: [
      { en: 'pruning shears', he: 'מזמרה (לגינה)' },
      { en: 'ladder', he: 'סולם' },
      { en: 'annual fee', he: 'דמי מנוי שנתיים' },
      { en: 'clutter', he: 'עומס / בלגן' }
    ],
    questions: [
      {
        id: 'q_196_1',
        promptEn: 'Why did neighbors decide to start a "Tool Library"?',
        options: [
          'Hardware stores closed down.',
          'Most apartment families use big tools only a couple of times a year.',
          'The community garden ran out of shovels.',
          'City rules banned ladders on balconies.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שמשפחות בדירות משתמשות בכלים כמו מקדחה או סולם רק פעמיים בשנה, ולכן פתחו ספריית כלים משותפת.'
      },
      {
        id: 'q_196_2',
        promptEn: 'How much does the annual membership fee cost?',
        options: [
          'Ten shekels.',
          'Fifty shekels.',
          'Two hundred shekels.',
          'It is completely free.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שדמי המנוי השנתיים הם חמישים שקלים.'
      },
      {
        id: 'q_196_3',
        promptEn: 'When can members pick up reserved tools?',
        options: [
          'Every Friday morning.',
          'On Sunday or Wednesday evening.',
          'Only on Saturdays.',
          'Every afternoon at four.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שאפשר לאסוף כלים ביום ראשון או ביום רביעי בערב.'
      }
    ]
  },
  {
    id: 'story_197',
    titleHe: 'מדוע לצמיגי מכוניות יש חריצים עמוקים?',
    instructionHe: 'קרא על הנדסת הבטיחות בכבישים רטובים וענה.',
    categoryHe: 'טכנולוגיה ובטיחות',
    level: 'INTERMEDIATE',
    sentences: [
      'On a dry racing track, Formula One race cars actually use completely smooth tires—called "slicks"—to touch as much asphalt as possible.',
      'Put those smooth racing tires onto a rainy city street, however, and the car will slide uncontrollably like a sled on ice.',
      'When heavy rain puddles cover asphalt, a fast tire can lift up on a thin sheet of water, losing contact with the road—a danger called hydroplaning.',
      'Deep zigzag channels carved into regular car tires act like tiny water pumps, squeezing rainwater swiftly outward from beneath the rubber.',
      'Because the channels clear water away in milliseconds, the tire rubber stays firmly pressed against solid pavement even in winter storms.'
    ],
    wordBank: [
      { en: 'asphalt', he: 'אספלט' },
      { en: 'uncontrollably', he: 'ללא שליטה' },
      { en: 'sled', he: 'מזחלת' },
      { en: 'hydroplaning', he: 'ציפה על מים (החלקה)' },
      { en: 'carved', he: 'חרוט / מגולף' }
    ],
    questions: [
      {
        id: 'q_197_1',
        promptEn: 'Why do Formula One cars use completely smooth tires on dry tracks?',
        options: [
          'Smooth tires are cheaper to replace.',
          'To touch as much dry asphalt surface as possible.',
          'Because racing tracks have no curves.',
          'Smooth tires never get hot.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שמכוניות פורמולה 1 משתמשות בצמיגים חלקים במסלול יבש כדי לגעת בכמה שיותר אספלט.'
      },
      {
        id: 'q_197_2',
        promptEn: 'What happens during "hydroplaning" on a rainy street?',
        options: [
          'The engine stops in deep puddles.',
          'The tire lifts onto a thin layer of water and loses contact with the road.',
          'The brakes freeze solid.',
          'Water fills the inside of the tire.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שהצמיג עולה על שכבת מים דקה ומאבד מגע עם הכביש.'
      },
      {
        id: 'q_197_3',
        promptEn: 'How do deep zigzag grooves on regular tires prevent sliding in rain?',
        options: [
          'They heat the puddles until they evaporate.',
          'They pump rainwater swiftly outward from under the tire.',
          'They dig into soft mud beneath the road.',
          'They make the car drive slower automatically.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שהחריצים פועלים כמשאבות מים זעירות המנקזות את המים החוצה במהירות.'
      }
    ]
  },
  {
    id: 'story_198',
    titleHe: 'מדוע יערות במבוק גדלים במהירות שיא?',
    instructionHe: 'קרא על הצמח המהיר בעולם וענה על השאלות.',
    categoryHe: 'טבע ובוטניקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Most tall forest trees take fifty to eighty years to reach full height, adding just a few centimeters of wood every spring.',
      'Giant bamboo—which looks like a slender wooden tree—is actually the world\'s tallest member of the grass family!',
      'Certain species of bamboo can shoot upward nearly one meter in a single day, growing fast enough that you can literally watch it rise with a ruler.',
      'Before shooting skyward, bamboo spends several years building a massive underground root network packed with stored nutrients and water.',
      'Because cutting bamboo stems does not kill those underground roots, farmers can harvest strong, eco-friendly bamboo poles repeatedly for furniture and floors.'
    ],
    wordBank: [
      { en: 'species', he: 'מינים' },
      { en: 'shoot upward', he: 'לזנק כלפי מעלה' },
      { en: 'literally', he: 'פשוטו כמשמעו' },
      { en: 'nutrients', he: 'חומרי הזנה' },
      { en: 'eco-friendly', he: 'ידידותי לסביבה' }
    ],
    questions: [
      {
        id: 'q_198_1',
        promptEn: 'To which plant family does giant bamboo actually belong?',
        options: [
          'The oak tree family.',
          'The grass family.',
          'The cactus family.',
          'The pine family.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שבמבוק ענק הוא למעשה בן למשפחת הדגניים/העשבים (grass family).'
      },
      {
        id: 'q_198_2',
        promptEn: 'How fast can certain bamboo species grow in a single day?',
        options: [
          'About two centimeters.',
          'Up to ten centimeters.',
          'Nearly one meter.',
          'Five meters.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שמינים מסוימים יכולים לצמוח כמעט מטר אחד ביום בודד.'
      },
      {
        id: 'q_198_3',
        promptEn: 'Why can bamboo be harvested repeatedly without killing the plant?',
        options: [
          'New seeds drop every afternoon.',
          'Its massive underground root network stays alive and regrows stems.',
          'Rainwater turns old leaves into new poles.',
          'Workers glue top branches back into soil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שכריתת הגבעולים אינה פוגעת ברשת השורשים התת-קרקעית העשירה.'
      }
    ]
  },
  {
    id: 'story_199',
    titleHe: 'ארוחת הבוקר של קבוצת השחייה בים',
    instructionHe: 'קרא על אימון הבוקר המוקדם של יעל וענה.',
    categoryHe: 'ספורט והרגלים',
    level: 'BASIC',
    sentences: [
      'Every Sunday and Wednesday at six in the morning, Yael meets her swim team near the lifeguards\' tower at Bat Yam Beach.',
      'Even in October when ocean water cools slightly, swimming beside the rising golden sun makes the morning feel peaceful.',
      'Before entering the waves, every swimmer wears a bright orange inflatable buoy tied loosely by a strap around their waist.',
      'The bright buoy does not slow them down in the water, yet it helps coaches and lifeguards spot every swimmer easily from the sand.',
      'After forty minutes in the sea, the swimmers jog onto shore, wrap up in thick towels, and drink warm tea together before heading to school.'
    ],
    wordBank: [
      { en: 'lifeguards\' tower', he: 'סוכת מציל' },
      { en: 'inflatable', he: 'מתנפח' },
      { en: 'strap', he: 'רצועה' },
      { en: 'shore', he: 'חוף' }
    ],
    questions: [
      {
        id: 'q_199_1',
        promptEn: 'Where does Yael\'s swim team meet twice a week?',
        options: [
          'At the city indoor pool.',
          'Near the lifeguards\' tower at Bat Yam Beach.',
          'At Tel Aviv marina.',
          'Inside the school gym.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהקבוצה נפגשת ליד סוכת המציל בחוף בת ים.'
      },
      {
        id: 'q_199_2',
        promptEn: 'Why does every swimmer tie a bright orange buoy around their waist?',
        options: [
          'To store snacks while swimming.',
          'So coaches and lifeguards can spot every swimmer easily from shore.',
          'To keep their towels dry.',
          'To measure how fast they swim.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהמצוף הכתום הבולט עוזר למאמנים ולמצילים לראות כל שחיין בקלות מהחוף.'
      },
      {
        id: 'q_199_3',
        promptEn: 'What do the swimmers do right before heading to school?',
        options: [
          'They play volleyball on the sand.',
          'They wrap up in thick towels and drink warm tea together.',
          'They clean the lifeguards\' tower.',
          'They swim another forty minutes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאחרי ארבעים דקות הם מתעטפים במגבות עבות ושותים תה חם יחד.'
      }
    ]
  },
  {
    id: 'story_200',
    titleHe: 'מדוע פנדה אדומה מכסה את אפה בזנב?',
    instructionHe: 'קרא על היצור הנדיר בהרי ההימלאיה וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'High in misty bamboo forests of the eastern Himalayas lives a small, rust-colored mammal called the red panda.',
      'Roughly the size of a house cat, the red panda spends most of its day curled up high among mossy tree branches.',
      'Even though it shares a name with the giant black-and-white panda, the red panda has a long, bushy striped tail nearly half a meter long.',
      'During freezing mountain nights, the red panda wraps that thick fluffy tail tightly around its face like a built-in winter scarf to keep its nose warm.',
      'When walking across narrow icy branches, that same long tail also acts as a balancing pole so the climber never slips.'
    ],
    wordBank: [
      { en: 'rust-colored', he: 'בצבע חלודה / אדמדם' },
      { en: 'mossy', he: 'מכוסה טחב' },
      { en: 'bushy', he: 'סבוך / שעיר' },
      { en: 'balancing pole', he: 'מוט איזון' }
    ],
    questions: [
      {
        id: 'q_200_1',
        promptEn: 'About how big is a red panda?',
        options: [
          'As big as a brown bear.',
          'Roughly the size of a house cat.',
          'As small as a squirrel.',
          'The size of a large wolf.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהפנדה האדומה היא בערך בגודל של חתול בית.'
      },
      {
        id: 'q_200_2',
        promptEn: 'How does the red panda use its tail on freezing mountain nights?',
        options: [
          'To sweep snow off tree branches.',
          'It wraps the tail around its face like a scarf to keep its nose warm.',
          'It hangs upside down by its tail.',
          'It signals other pandas in the dark.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שהיא כורכת את זנבה העבה והרך סביב פניה כמו צעיף חורף לחימום האף.'
      },
      {
        id: 'q_200_3',
        promptEn: 'What second job does the long tail do during the day?',
        options: [
          'It catches falling bamboo leaves.',
          'It acts as a balancing pole on narrow icy branches.',
          'It fans cool air in summer.',
          'It hides the panda\'s paws from eagles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שהזנב משמש כמוט איזון בהליכה על ענפים צרים וקפואים.'
      }
    ]
  }
];
