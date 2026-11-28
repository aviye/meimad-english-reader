import { Story } from '../../types/story';

export const STORIES_PART_6: Story[] = [
  {
    id: 'story_251',
    titleHe: 'מדוע סנדלים מעור שורדים יותר מאלף שנה במדבר?',
    instructionHe: 'קרא על ממצאים ארכיאולוגיים ממערות מדבר יהודה וענה.',
    categoryHe: 'היסטוריה ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'High above the Dead Sea in steep rocky cliffs, archaeologists exploring dry desert caves regularly uncover wooden bowls, woven baskets, and two-thousand-year-old leather sandals.',
      'In damp forests or rainy fields, bacteria and mold normally break down leather and cloth within just a few seasons.',
      'Inside desert caves near Masada and Qumran, however, warm air holds almost zero moisture year-round.',
      'Without dampness, hungry decay microbes cannot survive or multiply on ancient fibers.',
      'That natural dryness turned isolated cliff caves into silent time capsules preserving everyday objects left behind by travelers centuries ago.'
    ],
    wordBank: [
      { en: 'archaeologists', he: 'ארכיאולוגים' },
      { en: 'moisture', he: 'לחות' },
      { en: 'decay', he: 'ריקבון' },
      { en: 'isolated', he: 'מבודד' },
      { en: 'time capsules', he: 'קפסולות זמן' }
    ],
    questions: [
      {
        id: 'q_251_1',
        promptEn: 'What everyday items do archaeologists find inside dry Dead Sea caves?',
        options: [
          'Glass bottles and iron swords.',
          'Wooden bowls, woven baskets, and ancient leather sandals.',
          'Gold coins and silk coats.',
          'Clay lamps filled with oil.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שמוצאים קערות עץ, סלים קלועים וסנדלי עור בני אלפיים שנה.'
      },
      {
        id: 'q_251_2',
        promptEn: 'Why do leather and cloth rot quickly in rainy forests?',
        options: [
          'Sunlight melts the fibers.',
          'Bacteria and mold break them down in damp places.',
          'Wind blows them away.',
          'Animals eat every basket.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שבאזורים לחים וגשומים חיידקים ועובש מפרקים עור ובד תוך כמה עונות.'
      },
      {
        id: 'q_251_3',
        promptEn: 'What kept objects preserved inside the desert caves for centuries?',
        options: [
          'Freezing mountain snow.',
          'Almost zero moisture in the warm cave air.',
          'Thick layers of river mud.',
          'Sealed stone boxes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שבאוויר המדברי אין כמעט לחות, ולכן מיקרובים של ריקבון אינם מתרבים.'
      },
      {
        id: 'q_251_4',
        promptEn: 'What does the writer compare the dry cliff caves to?',
        options: [
          'Underground libraries.',
          'Silent time capsules.',
          'Ancient shopping markets.',
          'Natural refrigerators.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון המערות מכונות "קפסולות זמן שקטות" ששומרות חפצים מתקופות קדומות.'
      }
    ]
  },
  {
    id: 'story_252',
    titleHe: 'אופני הגשם של אלון',
    instructionHe: 'קרא על הפתרון היצירתי לנסיעה לבית הספר וענה.',
    categoryHe: 'חיי יום-יום',
    level: 'BASIC',
    sentences: [
      'Every morning, sixth grader Alon rode his blue bicycle ten minutes down Maple Street to reach school.',
      'When November showers began, his backpack always got soaked even while wearing a yellow raincoat.',
      'Alon noticed that his jacket covered his shoulders well, yet water dripped straight off his hood onto the canvas bag behind him.',
      'At home, he clipped an old waterproof shower curtain piece inside a spare backpack cover and snapped it tightly around his school bag.',
      'When it poured the very next Tuesday, Alon arrived at class with completely dry math notebooks.'
    ],
    wordBank: [
      { en: 'soaked', he: 'ספוג מים' },
      { en: 'dripped', he: 'טפטף' },
      { en: 'waterproof', he: 'עמיד למים' },
      { en: 'poured', he: 'ירד גשם שוטף' }
    ],
    questions: [
      {
        id: 'q_252_1',
        promptEn: 'How did Alon usually travel to school?',
        options: [
          'By city bus.',
          'On his blue bicycle.',
          'Walking with friends.',
          'In his mother\'s car.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שאלון רכב כל בוקר עשר דקות באופניו הכחולים.'
      },
      {
        id: 'q_252_2',
        promptEn: 'Why did Alon\'s backpack still get wet when he wore a raincoat?',
        options: [
          'The raincoat had large holes.',
          'Water dripped from his hood onto the bag behind him.',
          'He forgot to zip the bag shut.',
          'Puddles splashed over the handlebars.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהמים טפטפו מהכובע של המעיל ישירות על התיק שמאחוריו.'
      },
      {
        id: 'q_252_3',
        promptEn: 'What material did Alon use to make a dry cover for his bag?',
        options: [
          'Thick cardboard.',
          'A piece of an old waterproof shower curtain.',
          'Two plastic grocery bags.',
          'A wool sweater.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שאלון חיבר חתיכה מווילון מקלחת עמיד למים.'
      }
    ]
  },
  {
    id: 'story_253',
    titleHe: 'מדוע לחלק מהכוכבים יש צבע כחול ולאחרים אדום?',
    instructionHe: 'קרא על הטמפרטורה של הכוכבים בשמי הלילה וענה.',
    categoryHe: 'חלל ואסטרונומיה',
    level: 'INTERMEDIATE',
    sentences: [
      'When you look closely at a clear winter night sky away from streetlights, not every star glows pure white.',
      'With sharp eyes or simple binoculars, you can spot pale blue-white stars like Rigel alongside warm orange-red stars like Betelgeuse.',
      'Unlike household water faucets where blue stands for cold and red stands for hot, outer space follows the exact opposite rule!',
      'A star\'s color reveals its surface temperature: cooler stars burn gently around three thousand degrees Celsius and shine deep red or orange.',
      'Meanwhile, fiercely hot giant stars blaze past twenty thousand degrees, pouring out bright blue-white light across the galaxy.'
    ],
    wordBank: [
      { en: 'binoculars', he: 'משקפת' },
      { en: 'faucets', he: 'ברזים' },
      { en: 'surface', he: 'פני השטח' },
      { en: 'fiercely', he: 'בעוצמה רבה' },
      { en: 'galaxy', he: 'גלקסיה' }
    ],
    questions: [
      {
        id: 'q_253_1',
        promptEn: 'What difference does the text point out between water faucets and stars?',
        options: [
          'Stars glow brighter during winter afternoons.',
          'In space, blue means very hot and red means cooler.',
          'Blue stars are much smaller than faucets.',
          'Red stars spin faster than blue ones.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3, 4],
        explanationHe: 'במשפטים 3–5 מוסבר שבחלל הכלל הפוך מברזי מים: כוכבים אדומים קרים יותר ואילו כחולים לוהטים במיוחד.'
      },
      {
        id: 'q_253_2',
        promptEn: 'What does a star\'s color tell astronomers?',
        options: [
          'How far it sits from Mars.',
          'Its surface temperature.',
          'How many moons orbit it.',
          'The season on Earth.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שצבע הכוכב חושף את טמפרטורת פני השטח שלו.'
      },
      {
        id: 'q_253_3',
        promptEn: 'Which star is given as an example of an orange-red star?',
        options: [
          'Polaris.',
          'Rigel.',
          'Betelgeuse.',
          'Sirius.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין ש-Betelgeuse הוא כוכב בצבע כתום-אדום חם.'
      }
    ]
  },
  {
    id: 'story_254',
    titleHe: 'פינת תיקון הצעצועים של סבא',
    instructionHe: 'קרא על הסדנה הקטנה בסופי שבוע וענה.',
    categoryHe: 'קהילה ומשפחה',
    level: 'BASIC',
    sentences: [
      'Every Friday afternoon, retired carpenter Avraham sets up two wooden folding tables outside the neighborhood community center.',
      'A hand-painted sign beside his toolbox invites children to bring broken wooden trains, loose doll arms, or wobbly scooter wheels.',
      'Instead of fixing items behind closed doors, Avraham lets each child sit beside him holding sandpaper or a small screwdriver.',
      'Together they glue split blocks, tighten rusty screws, and test every toy before walking home.',
      'Kids leave proud not only because their favorite toy works again, but because they helped repair it with their own hands.'
    ],
    wordBank: [
      { en: 'carpenter', he: 'נגר' },
      { en: 'wobbly', he: 'מתנדנד / רופף' },
      { en: 'sandpaper', he: 'נייר שיוף' },
      { en: 'tighten', he: 'להדק' }
    ],
    questions: [
      {
        id: 'q_254_1',
        promptEn: 'When does Avraham set up his repair tables outside the community center?',
        options: [
          'Every Monday morning.',
          'Every Friday afternoon.',
          'Only on rainy Sundays.',
          'Once a month on Saturdays.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שאברהם מקים את השולחנות בכל יום שישי אחר הצהריים.'
      },
      {
        id: 'q_254_2',
        promptEn: 'What does Avraham let each child do while fixing a toy?',
        options: [
          'Wait outside near the garden.',
          'Sit beside him and help with sandpaper or a small screwdriver.',
          'Paint the community center fence.',
          'Choose a brand-new plastic toy instead.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהוא נותן לכל ילד לשבת לצדו ולהחזיק נייר שיוף או מברג קטן.'
      },
      {
        id: 'q_254_3',
        promptEn: 'Why do children feel extra proud when they leave the table?',
        options: [
          'They receive gold stickers.',
          'They helped repair their own toy themselves.',
          'Avraham gives them free wooden trains.',
          'Their photo hangs on the wall.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהילדים גאים כי הם עזרו לתקן את הצעצוע בידיהם שלהם.'
      }
    ]
  },
  {
    id: 'story_255',
    titleHe: 'מדוע סנאים שוכחים איפה הטמינו חלק מהאגוזים?',
    instructionHe: 'קרא על הזיכרון של הסנאי ועל היער וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'During crisp autumn mornings, gray and red squirrels spend hours burying hundreds of acorns and walnuts beneath fallen forest leaves.',
      'Rather than storing every nut in one big hole where thieves could steal the whole stash, smart squirrels hide nuts separately across wide areas.',
      'Using sharp memory maps built around tree trunks, stones, and garden fences, squirrels actually recover nearly eighty percent of their hidden food all winter.',
      'What happens to the remaining twenty percent of forgotten acorns buried safely underground?',
      'When warm spring rain softens the soil, many of those lost acorns sprout tiny green roots and grow into tall new oak trees!'
    ],
    wordBank: [
      { en: 'acorns', he: 'בלוטים' },
      { en: 'stash', he: 'מצבור / מחבוא' },
      { en: 'recover', he: 'לאתר ולהוציא' },
      { en: 'sprout', he: 'להצמיח נבט' },
      { en: 'oak trees', he: 'עצי אלון' }
    ],
    questions: [
      {
        id: 'q_255_1',
        promptEn: 'Why do squirrels hide nuts in many separate spots instead of one big hole?',
        options: [
          'They dislike digging deep holes.',
          'So thieves cannot steal their entire food supply at once.',
          'Tree roots block deep tunnels.',
          'Other birds help guard separate spots.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מוסבר שהסנאים מפזרים את האגוזים כדי שגנבים לא ייקחו את כל המצבור בבת אחת.'
      },
      {
        id: 'q_255_2',
        promptEn: 'About how many of their hidden nuts do squirrels successfully find again?',
        options: [
          'Nearly twenty percent.',
          'Exactly half.',
          'Nearly eighty percent.',
          'Less than ten percent.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהסנאים מאתרים כמעט שמונים אחוז מהמזון שהחביאו.'
      },
      {
        id: 'q_255_3',
        promptEn: 'How do the forgotten acorns benefit the forest in spring?',
        options: [
          'They enrich dry soil with salt.',
          'They sprout and grow into new oak trees.',
          'They attract winter butterflies.',
          'They feed sleeping bears.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שבאביב הבלוטים האבודים נובטים וצומחים לעצי אלון חדשים.'
      }
    ]
  },
  {
    id: 'story_256',
    titleHe: 'לוח השעם של ההמלצות בספרייה',
    instructionHe: 'קרא על כרטיסי ההמלצה הקצרים בספרייה וענה.',
    categoryHe: 'ספרים וקריאה',
    level: 'BASIC',
    sentences: [
      'Students at Rimon School sometimes stood nervously in front of library shelves unsure which English storybook to pick next.',
      'To help readers choose, fifth grader Maya suggested hanging a colorful corkboard labeled "Kids Recommend" right next to the check-out desk.',
      'Whenever a pupil finishes a book, they can write three honest words on a bright index card—like "Funny dog adventure!"—and pin it up with the book title.',
      'Nobody writes long reports or gives grades; just quick clues written by real friends.',
      'Within a single month, borrowing from the easy-English shelf doubled because kids trusted recommendations from classmates.'
    ],
    wordBank: [
      { en: 'corkboard', he: 'לוח שעם' },
      { en: 'index card', he: 'כרטיסייה' },
      { en: 'clues', he: 'רמזים' },
      { en: 'borrowing', he: 'השאלת ספרים' }
    ],
    questions: [
      {
        id: 'q_256_1',
        promptEn: 'Why did Maya suggest adding the corkboard to the library?',
        options: [
          'To remind kids to return overdue books.',
          'To help students decide which English book to choose next.',
          'To display drawings from art class.',
          'To post quiet library rules.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שתלמידים התקשו לבחור ספר, ומאיה הציעה לוח שעם עם המלצות שיעזור להם.'
      },
      {
        id: 'q_256_2',
        promptEn: 'What do students write on each bright index card?',
        options: [
          'A full two-page summary.',
          'Three honest words and the book title.',
          'A list of difficult vocabulary.',
          'Their test score.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שכותבים שלוש מילים כנות על הכרטיסייה יחד עם שם הספר.'
      },
      {
        id: 'q_256_3',
        promptEn: 'What happened after the corkboard stayed up for one month?',
        options: [
          'Kids stopped reading long stories.',
          'Borrowing from the easy-English shelf doubled.',
          'The librarian moved the shelves outdoors.',
          'Only fifth graders used the board.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שההשאלות ממדף האנגלית הקלה הוכפלו תוך חודש.'
      }
    ]
  },
  {
    id: 'story_257',
    titleHe: 'מדוע סוסי פוני באיים גדלים קטנים יותר?',
    instructionHe: 'קרא על תופעת הננסות באיים בטבע וענה.',
    categoryHe: 'מדע וטבע',
    level: 'ADVANCED',
    sentences: [
      'On small windy islands off Scotland and Greece, wild ponies stand noticeably shorter than tall farm horses living on wide grassy continents.',
      'Biologists call this fascinating pattern "island dwarfism," and it appears across dozens of animal families over thousands of years.',
      'On an isolated island with limited grass and steep rocky hillsides, huge animals requiring giant piles of daily food face starvation during dry summers.',
      'Meanwhile, smaller individuals needing less grass survive dry seasons far better and pass their compact size on to future foals.',
      'Over countless generations, nature gently shrinks large mainland species into tough miniature versions perfectly matched to tight island resources.'
    ],
    wordBank: [
      { en: 'island dwarfism', he: 'ננסות איים' },
      { en: 'continents', he: 'יבשות' },
      { en: 'starvation', he: 'רעב' },
      { en: 'foals', he: 'סייחים' },
      { en: 'resources', he: 'משאבים' }
    ],
    questions: [
      {
        id: 'q_257_1',
        promptEn: 'What is "island dwarfism"?',
        options: [
          'A trick farmers use to train ponies.',
          'A pattern where large animals become smaller over generations on isolated islands.',
          'A disease caused by salty sea wind.',
          'A method of shrinking rocky hills.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 מוסבר שננסות איים היא תופעה שבה מינים גדולים הופכים קטנים יותר לאורך דורות על איים מבודדים.'
      },
      {
        id: 'q_257_2',
        promptEn: 'Why do smaller ponies survive better on small rocky islands?',
        options: [
          'They can swim across oceans faster.',
          'They need less daily grass when food is scarce in dry summers.',
          'Larger predators only hunt tall horses.',
          'Wind blows tall horses off cliffs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 כתוב שבאי עם מעט עשב, פרטים קטנים הזקוקים לפחות מזון שורדים טוב יותר עונות יבשות.'
      },
      {
        id: 'q_257_3',
        promptEn: 'How quickly does island dwarfism happen?',
        options: [
          'Within one single summer.',
          'Within three years of moving to an island.',
          'Over thousands of years and countless generations.',
          'Only after a volcanic eruption.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 מצוין שהתהליך מתרחש במשך אלפי שנים ואינספור דורות.'
      }
    ]
  },
  {
    id: 'story_258',
    titleHe: 'כלי הנגינה מקופסאות הפח',
    instructionHe: 'קרא על מקהלת הקצב מבקבוקים ופחיות וענה.',
    categoryHe: 'מוזיקה ומיחזור',
    level: 'BASIC',
    sentences: [
      'When the music room at Shaked Elementary lacked enough drums for all twenty-five fourth graders, music teacher Roni smiled and pulled out a large sack.',
      'Inside were clean metal coffee cans, wooden chopsticks, dry chickpeas, and sturdy plastic bottles collected by parents.',
      'Roni showed students how pouring different amounts of chickpeas into sealed bottles created high and low shaking rhythms.',
      'Stretching thick balloons across empty coffee cans turned ordinary trash into bouncy hand drums.',
      'By Friday morning, the "Recycled Band" performed a lively rhythm piece that earned loud applause from the entire school.'
    ],
    wordBank: [
      { en: 'lacked', he: 'היה חסר' },
      { en: 'chickpeas', he: 'גרגירי חומוס' },
      { en: 'sealed', he: 'אטום / סגור' },
      { en: 'applause', he: 'מחיאות כפיים' }
    ],
    questions: [
      {
        id: 'q_258_1',
        promptEn: 'What problem did music teacher Roni face with her fourth-grade class?',
        options: [
          'The music room was too noisy.',
          'There were not enough drums for all twenty-five students.',
          'The school piano needed tuning.',
          'Students forgot their songbooks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שלא היו מספיק תופים לכל עשרים וחמישה התלמידים.'
      },
      {
        id: 'q_258_2',
        promptEn: 'How did the students make hand drums out of coffee cans?',
        options: [
          'By filling them with cold water.',
          'By stretching thick balloons across the empty cans.',
          'By wrapping paper around wooden sticks.',
          'By tapping them with metal spoons.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהתלמידים מתחו בלונים עבים על קופסאות הקפה הריקות.'
      },
      {
        id: 'q_258_3',
        promptEn: 'What changed the pitch of the shaking bottle instruments?',
        options: [
          'Painting the bottles bright red.',
          'Pouring different amounts of chickpeas inside.',
          'Cooling the bottles in a fridge.',
          'Using shorter wooden chopsticks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שמזיגת כמויות שונות של גרגירי חומוס יצרה צלילי קצב גבוהים ונמוכים.'
      }
    ]
  },
  {
    id: 'story_259',
    titleHe: 'מדוע לחלק מהכבישים באזור ההר יש חריצים בצד?',
    instructionHe: 'קרא על פסי ההתרעה בכבישים מהירים וענה.',
    categoryHe: 'טכנולוגיה ובטיחות',
    level: 'INTERMEDIATE',
    sentences: [
      'If you ever ride inside a family car along a quiet highway and suddenly hear a loud buzzing rumble under the tires, your driver probably touched a rumble strip.',
      'Highway engineers carve shallow repeating grooves right into the white edge lines of long straight roads.',
      'When rubber car tires roll over those evenly spaced cuts at driving speed, the whole cabin vibrates and hums loudly.',
      'That sudden sound acts like a harmless alarm clock for tired drivers whose attention drifted for a brief moment.',
      'Simple concrete grooves cost almost nothing to cut, yet studies show they prevent thousands of roadside accidents every single year.'
    ],
    wordBank: [
      { en: 'rumble strip', he: 'פס הרעדה' },
      { en: 'grooves', he: 'חריצים' },
      { en: 'vibrates', he: 'רוטט' },
      { en: 'drifted', he: 'נדדה (תשומת הלב)' },
      { en: 'prevent', he: 'למנוע' }
    ],
    questions: [
      {
        id: 'q_259_1',
        promptEn: 'Where do highway engineers carve rumble strip grooves?',
        options: [
          'Right down the middle of bridges.',
          'Into the white edge lines of long straight roads.',
          'Around neighborhood parking lots.',
          'Only in front of traffic lights.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שמהנדסי כבישים חורצים חריצים רדודים בקווי השוליים הלבנים.'
      },
      {
        id: 'q_259_2',
        promptEn: 'What happens when car tires roll over those grooves?',
        options: [
          'The brakes lock automatically.',
          'The cabin vibrates and makes a loud buzzing sound.',
          'The tires lose air slowly.',
          'The headlights flash twice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 2],
        explanationHe: 'במשפטים 1 ו-3 מתואר שצמיגים שעולים על החריצים מרעידים את הרכב ומשמיעים זמזום חזק.'
      },
      {
        id: 'q_259_3',
        promptEn: 'Why are rumble strips called a "harmless alarm clock"?',
        options: [
          'They play soft morning music.',
          'They alert tired drivers whose focus slipped before leaving the lane.',
          'They show the exact time on road signs.',
          'They wake up passengers at rest stops.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שהרעש מעיר את תשומת לבם של נהגים עייפים וכך מונע תאונות שוליים.'
      }
    ]
  },
  {
    id: 'story_260',
    titleHe: 'פינת התבלינים בחלון הכיתה',
    instructionHe: 'קרא על המיזם הירוק של כיתה ה׳ וענה.',
    categoryHe: 'צמחים ולמידה',
    level: 'BASIC',
    sentences: [
      'Our classroom window faces south, soaking up warm morning sunshine all through winter.',
      'Last month, our science teacher brought six clay pots, fresh potting soil, and packets of basil, mint, and parsley seeds.',
      'Each week, two students serve as "sunshine keepers," checking soil dampness with one finger and rotating the pots so stems grow straight.',
      'Whenever a stem grows tall enough, we snip fresh mint leaves to steep hot herbal tea before recess.',
      'Studying math fractions feels much nicer when the entire classroom smells like a fresh green garden.'
    ],
    wordBank: [
      { en: 'potting soil', he: 'אדמת עציצים' },
      { en: 'rotating', he: 'לסובב' },
      { en: 'snip', he: 'לגזום קלות' },
      { en: 'herbal tea', he: 'תה צמחים' }
    ],
    questions: [
      {
        id: 'q_260_1',
        promptEn: 'Why did the teacher place the herb pots on the classroom windowsill?',
        options: [
          'It was out of the way of backpacks.',
          'The south-facing window gets warm morning sunshine.',
          'Cold drafts helped seeds sprout faster.',
          'There were no tables in the room.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחלון פונה דרומה וסופג שמש בוקר חמה כל החורף.'
      },
      {
        id: 'q_260_2',
        promptEn: 'Why do the "sunshine keepers" rotate the clay pots each week?',
        options: [
          'To mix different seeds together.',
          'So the plant stems grow straight.',
          'To dry the clay pots evenly.',
          'To keep insects off the glass.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שמסובבים את העציצים כדי שהגבעולים יצמחו ישר.'
      },
      {
        id: 'q_260_3',
        promptEn: 'What does the class do with the fresh mint leaves?',
        options: [
          'Sell them at the school gate.',
          'Make hot herbal tea before recess.',
          'Feed them to class hamsters.',
          'Press them inside science books.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם גוזמים עלי נענע טריים כדי לחלוט תה צמחים חם לפני ההפסקה.'
      }
    ]
  },
  {
    id: 'story_261',
    titleHe: 'מדוע ספירת הטבעות בעץ מספרת על מזג האוויר בעבר?',
    instructionHe: 'קרא על סודות גזעי העצים וענה.',
    categoryHe: 'מדע וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'Look closely at the flat top of a freshly cut pine stump, and you will see dozens of wooden circles packed outward from the center like a target.',
      'Each ring marks one single year in the tree\'s life—meaning counting rings tells a tree\'s exact age.',
      'Yet scientists who study ancient trees, called dendrochronologists, look closely at the width of every ring, not just the total count.',
      'During rainy, mild years with plenty of sunshine, a tree grows fast and adds a wide, healthy pale ring.',
      'During harsh droughts or freezing cold summers, growth slows down and leaves a paper-thin dark ring—turning old forest trunks into wooden weather diaries.'
    ],
    wordBank: [
      { en: 'stump', he: 'גדם עץ' },
      { en: 'width', he: 'רוחב' },
      { en: 'mild', he: 'מתון / נוח' },
      { en: 'droughts', he: 'שנות בצורת' },
      { en: 'diaries', he: 'יומנים' }
    ],
    questions: [
      {
        id: 'q_261_1',
        promptEn: 'What does each complete ring inside a tree trunk represent?',
        options: [
          'One strong winter storm.',
          'One single year of the tree\'s life.',
          'Ten months of dry weather.',
          'One large branch on top.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שכל טבעת מסמלת שנה אחת בחיי העץ.'
      },
      {
        id: 'q_261_2',
        promptEn: 'What does a wide, pale ring tell scientists about that past year?',
        options: [
          'There was a forest fire nearby.',
          'It was a rainy, mild year with plenty of sunshine.',
          'Insects ate all the leaves.',
          'The summer was freezing cold.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שבשנים גשומות ונוחות העץ צומח מהר ומוסיף טבעת רחבה ובהירה.'
      },
      {
        id: 'q_261_3',
        promptEn: 'When does a tree form a very thin, dark ring?',
        options: [
          'During warm spring rains.',
          'During harsh droughts or freezing cold summers.',
          'When squirrels climb the bark.',
          'Every fifth year automatically.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שבשנות בצורת קשות או קיץ קר הצמיחה מואטת ונוצרת טבעת דקה וכהה.'
      }
    ]
  },
  {
    id: 'story_262',
    titleHe: 'חילופי הספרים השכונתיים',
    instructionHe: 'קרא על הקיוסק הקטן בגינה הציבורית וענה.',
    categoryHe: 'קהילה וקריאה',
    level: 'BASIC',
    sentences: [
      'Beside the stone fountain in HaYarkon Park stands a bright turquoise wooden birdhouse-shaped cabinet with glass doors.',
      'Instead of holding birdseed, its three wooden shelves are lined with paperbacks in Hebrew, English, and Arabic.',
      'A small plaque on the roof explains the simple neighborhood rule: "Take a book to read, leave a book you loved."',
      'No library card, computer barcode, or late fee exists at the little park box.',
      'Every Sunday morning, neighbors walk past to drop off mystery novels they finished and discover unexpected new stories waiting inside.'
    ],
    wordBank: [
      { en: 'turquoise', he: 'טורקיז' },
      { en: 'plaque', he: 'לוחית / שלט קטן' },
      { en: 'late fee', he: 'קנס איחור' },
      { en: 'unexpected', he: 'בלתי צפוי' }
    ],
    questions: [
      {
        id: 'q_262_1',
        promptEn: 'What does the turquoise wooden cabinet in the park look like?',
        options: [
          'A tall red mailbox.',
          'A wooden birdhouse with glass doors.',
          'A green bus bench.',
          'A bicycle repair stand.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהארון מעוצב כמו בית ציפורים מעץ בצבע טורקיז עם דלתות זכוכית.'
      },
      {
        id: 'q_262_2',
        promptEn: 'What is the rule written on the roof plaque?',
        options: [
          'Return every book within three days.',
          'Take a book to read, leave a book you loved.',
          'Only children under twelve may borrow.',
          'Pay two shekels per paperback.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין הכלל הפשוט: קח ספר לקריאה, השאר ספר שאהבת.'
      },
      {
        id: 'q_262_3',
        promptEn: 'How is this park box different from a regular public library?',
        options: [
          'It only opens at midnight.',
          'It has no library card, barcode, or late fees.',
          'It lends out board games only.',
          'A guard checks bags at the gate.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שאין כרטיס ספרייה, ברקוד או קנסות איחור.'
      }
    ]
  },
  {
    id: 'story_263',
    titleHe: 'מדוע ספינות קרח שטות לאחור עם מנוע מיוחד?',
    instructionHe: 'קרא על שבירת קרחונים באזור הקוטב וענה.',
    categoryHe: 'טכנולוגיה וים',
    level: 'ADVANCED',
    sentences: [
      'When winter locks northern shipping lanes under thick sheets of Arctic sea ice, ordinary steel cargo vessels get trapped quickly.',
      'Special ships called icebreakers clear safe paths, yet they do not slice ice apart using sharp pointy bows like giant knives.',
      'Instead, an icebreaker has an extra-heavy, rounded, sloped front hull powered by enormous diesel or electric engines.',
      'Rather than smashing sideways, the ship glides straight up onto the thick frozen shelf so its massive steel weight crushes the ice downward beneath it.',
      'Even cleverer, modern icebreakers carry rotating propellers underneath that spin sideways or backward, turning frozen sea chunks out of the narrow channel.'
    ],
    wordBank: [
      { en: 'shipping lanes', he: 'נתיבי שיט' },
      { en: 'bows', he: 'חרטומים (קדמת הספינה)' },
      { en: 'hull', he: 'גוף הספינה' },
      { en: 'crushes', he: 'מועך / שובר' },
      { en: 'propellers', he: 'מדחפים' }
    ],
    questions: [
      {
        id: 'q_263_1',
        promptEn: 'Why don\'t icebreaker ships use sharp, knife-like noses to cut ice?',
        options: [
          'Sharp steel rusts faster in cold water.',
          'They use rounded sloped fronts to climb onto ice and crush it with their weight.',
          'Sharp fronts scare polar bears away.',
          'Knives only work on fresh river ice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2, 3],
        explanationHe: 'במשפטים 2–4 מוסבר ששוברות הקרח עולות עם חרטום מעוגל ומשופע על משטח הקרח ומועכות אותו כלפי מטה בעזרת משקלן העצום.'
      },
      {
        id: 'q_263_2',
        promptEn: 'What helps modern icebreakers push broken ice chunks out of the narrow path?',
        options: [
          'Giant metal nets hung off the stern.',
          'Rotating underwater propellers that can spin sideways or backward.',
          'Hot steam pipes along the railing.',
          'Helicopters hovering ahead.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שמדחפים מסתובבים מתחת לגוף מפנים את גושי הקרח הצדה ואחורה.'
      },
      {
        id: 'q_263_3',
        promptEn: 'Where do icebreakers clear safe paths during winter?',
        options: [
          'Shallow desert canals.',
          'Northern Arctic shipping lanes locked under sea ice.',
          'Warm tropical harbors.',
          'Rocky mountain waterfalls.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 נאמר שהן פותחות נתיבים בטוחים בנתיבי שיט צפוניים הקפואים בחורף.'
      }
    ]
  },
  {
    id: 'story_264',
    titleHe: 'ארוחת הבוקר של הצב ביער',
    instructionHe: 'קרא על המפגש השקט בשביל הטבע וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'BASIC',
    sentences: [
      'While hiking quietly along a shaded trail on Mount Carmel, seven-year-old Noam froze when dry oak leaves rustled beside his sneaker.',
      'Out from under a thorny bush crawled a spotted Greek tortoise no bigger than a round soup bowl.',
      'Noam crouched completely still ten steps back, careful not to cast a shadow or frighten the wild reptile.',
      'Slowly, the tortoise stretched its wrinkled neck and munched bright yellow dandelion blossoms growing near the rocks.',
      'After finishing breakfast, the tortoise tucked its head slightly and plodded peacefully into tall grass while Noam whispered goodbye.'
    ],
    wordBank: [
      { en: 'rustled', he: 'רשרשו' },
      { en: 'crouched', he: 'כרע נמוך' },
      { en: 'reptile', he: 'זוחל' },
      { en: 'munched', he: 'לעס בתאבון' }
    ],
    questions: [
      {
        id: 'q_264_1',
        promptEn: 'How did Noam first notice the tortoise near the trail?',
        options: [
          'His dog barked at a tree.',
          'Dry oak leaves rustled beside his sneaker.',
          'A park ranger pointed toward a rock.',
          'He stepped right next to a pond.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שעלי אלון יבשים רשרשו ליד נעל הספורט של נועם.'
      },
      {
        id: 'q_264_2',
        promptEn: 'Why did Noam crouch ten steps back without moving?',
        options: [
          'He was tying his sneaker.',
          'So he would not scare the wild tortoise.',
          'He wanted to eat his own snack.',
          'He was waiting for his sister.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שנועם כרע בשקט והקפיד לא להטיל צל ולא להבהיל את הזוחל.'
      },
      {
        id: 'q_264_3',
        promptEn: 'What did the tortoise eat for breakfast?',
        options: [
          'Green oak leaves.',
          'Bright yellow dandelion blossoms.',
          'Wild red berries.',
          'Tiny garden snails.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהצב לעס פרחי שן-ארי צהובים.'
      }
    ]
  },
  {
    id: 'story_265',
    titleHe: 'מדוע לעיני חתולים יש ברק בלילה?',
    instructionHe: 'קרא על ראיית הלילה של החתול וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Shine a flashlight toward a cat sitting across a dim backyard, and its eyes instantly flash back like two tiny glowing marbles.',
      'Cats do not actually produce light inside their eyes like fireflies or flashlights.',
      'Instead, hidden right behind a cat\'s retina lies a mirror-like silver layer of tissue called the tapetum lucidum.',
      'When faint moonlight enters a cat\'s eye at dusk, light that misses photoreceptors the first time bounces off that built-in mirror for a second pass.',
      'That clever biological mirror nearly doubles a cat\'s night vision—helping wild cats spot scurrying mice in darkness where humans see almost nothing.'
    ],
    wordBank: [
      { en: 'dim', he: 'עמום / חשוך חלקית' },
      { en: 'retina', he: 'רשתית העין' },
      { en: 'bounces off', he: 'מוחזר מ-' },
      { en: 'scurrying', he: 'מתרוצץ בזריזות' }
    ],
    questions: [
      {
        id: 'q_265_1',
        promptEn: 'Do cats create their own light inside their eyes?',
        options: [
          'Yes, like summer fireflies.',
          'No, a mirror-like layer reflects outside light.',
          'Only when they hunt during winter.',
          'Only orange cats glow in the dark.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 מוסבר שחתולים אינם מייצרים אור, אלא שכבה דמוית מראה מחזירה את האור שנכנס לעין.'
      },
      {
        id: 'q_265_2',
        promptEn: 'What does the tapetum lucidum mirror do with faint moonlight?',
        options: [
          'It blocks bright sunshine during noon.',
          'It bounces light back for a second pass to boost night vision.',
          'It changes blue light into warm green.',
          'It protects eyelids from dust.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 כתוב שהמראה מחזירה את האור למעבר נוסף וכך כמעט מכפילה את ראיית הלילה.'
      },
      {
        id: 'q_265_3',
        promptEn: 'Where in the cat\'s eye is this mirror-like tissue located?',
        options: [
          'Outside the pupil.',
          'Directly behind the retina.',
          'Along the eyelids.',
          'Inside the tear glands.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהשכבה נמצאת ממש מאחורי רשתית העין.'
      }
    ]
  },
  {
    id: 'story_266',
    titleHe: 'סוד המפה של העיר העתיקה',
    instructionHe: 'קרא על משחק הניווט המשפחתי בעכו וענה.',
    categoryHe: 'טיולים בישראל',
    level: 'BASIC',
    sentences: [
      'During the spring holiday, cousins Tamar and Ori visited the old stone port of Acre with a folded paper scavenger hunt.',
      'Instead of reading long guidebook pages, their uncle handed them five rhyming clues pointing toward landmarks inside the alleys.',
      'Clue one sent them counting bright blue wooden shutters beside a spice shop smelling of cinnamon and roasted coffee.',
      'Clue three led them down cool stone stairs into a vaulted underground hall built nearly nine hundred years ago.',
      'Solving the final riddle on the seawall earned both cousins crispy hot knafeh overlooking sailboats bobbing on the Mediterranean.'
    ],
    wordBank: [
      { en: 'scavenger hunt', he: 'משחק חפש את המטמון' },
      { en: 'rhyming clues', he: 'רמזים בחרוזים' },
      { en: 'shutters', he: 'תריסים' },
      { en: 'vaulted', he: 'קמור (תקרת קשתות)' }
    ],
    questions: [
      {
        id: 'q_266_1',
        promptEn: 'What did Tamar and Ori\'s uncle give them to explore Acre?',
        options: [
          'Audio headphones.',
          'A folded paper scavenger hunt with five rhyming clues.',
          'A heavy history textbook.',
          'Binoculars for watching boats.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שהדוד נתן להם משחק חפש את המטמון מקופל עם חמישה רמזים בחרוזים.'
      },
      {
        id: 'q_266_2',
        promptEn: 'What did Clue One ask the cousins to count?',
        options: [
          'Old stone arches.',
          'Bright blue wooden shutters near a spice shop.',
          'Fishing boats in the harbor.',
          'Steps leading down underground.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהרמז הראשון שלח אותם לספור תריסי עץ כחולים ליד חנות תבלינים.'
      },
      {
        id: 'q_266_3',
        promptEn: 'What treat did they get after solving the final riddle on the seawall?',
        options: [
          'Lemon popsicles.',
          'Crispy hot knafeh.',
          'Fresh dates and almonds.',
          'Homemade sesame bread.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שפתרון החידה האחרונה זיכה אותם בכנאפה חמה ופריכה.'
      }
    ]
  },
  {
    id: 'story_267',
    titleHe: 'מדוע ספוגי המטבח צומחים לעיתים בים?',
    instructionHe: 'קרא על ההבדל בין ספוג טבעי לספוג סינתטי וענה.',
    categoryHe: 'ים והיסטוריה',
    level: 'INTERMEDIATE',
    sentences: [
      'Before factories invented brightly colored yellow foam sponges in the 1950s, every bath and kitchen sponge actually came from the ocean floor.',
      'Real sea sponges look a bit like lumpy underwater plants, yet marine biologists classify them as some of Earth\'s simplest animals.',
      'Anchored firmly to rocky reefs, living sponges pull seawater through thousands of tiny pores, filtering microscopic food bits before pushing clean water back out.',
      'Ancient Greek and Roman divers swam deep holding heavy stones just to harvest soft Mediterranean sponge skeletons for washing armor and painting walls.',
      'Today, most household sponges are made from synthetic cellulose foam—letting wild coral-reef sea sponges filter ocean water peacefully.'
    ],
    wordBank: [
      { en: 'classify', he: 'מסווגים' },
      { en: 'pores', he: 'נקבוביות' },
      { en: 'harvest', he: 'לאסוף / לקצור' },
      { en: 'synthetic', he: 'מלאכותי / סינתטי' }
    ],
    questions: [
      {
        id: 'q_267_1',
        promptEn: 'Are real sea sponges classified by scientists as plants or animals?',
        options: [
          'Deep-sea plants.',
          'Some of Earth\'s simplest animals.',
          'Underwater mushrooms.',
          'Soft coral stones.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שביולוגים ימיים מסווגים ספוגי ים כבעלי חיים פשוטים ביותר.'
      },
      {
        id: 'q_267_2',
        promptEn: 'How do living sea sponges eat while anchored to rocky reefs?',
        options: [
          'They catch tiny shrimp with arms.',
          'They pump seawater through pores and filter microscopic food.',
          'They absorb sunlight through green leaves.',
          'They crawl slowly over sandy algae.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהם שואבים מי ים דרך אלפי נקבוביות ומסננים חלקיקי מזון מיקרוסקופיים.'
      },
      {
        id: 'q_267_3',
        promptEn: 'Why did ancient Greek divers carry heavy stones underwater?',
        options: [
          'To build underwater bridges.',
          'To sink down deep and harvest soft sea sponges.',
          'To chase away curious fish.',
          'To anchor wooden ships.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שצוללנים קדומים החזיקו אבנים כבדות כדי לצלול עמוק ולאסוף ספוגים רכים.'
      }
    ]
  },
  {
    id: 'story_268',
    titleHe: 'מד-הגשם של קבוצת המדע',
    instructionHe: 'קרא על מדידת משקעים בחצר בית הספר וענה.',
    categoryHe: 'מדע ומזג אוויר',
    level: 'BASIC',
    sentences: [
      'Every morning at eight o\'clock from November through March, two sixth-grade weather monitors check a clear plastic cylinder mounted in the school garden.',
      'Far away from overhanging tree branches or building roofs, the cylinder catches falling raindrops straight from the clouds.',
      'Using a crisp millimeter ruler printed along its side, monitors record exact rainfall numbers inside a spiral weather notebook.',
      'Last January, the school celebrated when one noisy weekend storm filled the tube to forty-two millimeters—the wettest weekend all winter.',
      'At the end of spring, the team draws a colorful bar chart comparing their numbers with official rainfall reports from the national weather station.'
    ],
    wordBank: [
      { en: 'cylinder', he: 'גליל מדידה' },
      { en: 'overhanging', he: 'בולט / תלוי מעל' },
      { en: 'millimeter', he: 'מילימטר' },
      { en: 'bar chart', he: 'גרף עמודות' }
    ],
    questions: [
      {
        id: 'q_268_1',
        promptEn: 'Why is the plastic rain gauge placed far away from trees and roofs?',
        options: [
          'So birds will not drink from it.',
          'So it catches falling rain directly without leaves or roofs blocking it.',
          'So afternoon sun warms the plastic.',
          'So soccer balls cannot hit it.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהגליל מוצב רחוק מענפים וגגות כדי לקלוט טיפות גשם ישירות מהעננים.'
      },
      {
        id: 'q_268_2',
        promptEn: 'How much rain fell during the wettest weekend storm last January?',
        options: [
          'Twelve millimeters.',
          'Twenty-four millimeters.',
          'Forty-two millimeters.',
          'Eighty millimeters.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שסופה בסוף שבוע מילאה את המד עד ארבעים ושניים מילימטרים.'
      },
      {
        id: 'q_268_3',
        promptEn: 'What does the science team compare its numbers with at the end of spring?',
        options: [
          'Last year\'s swimming pool depth.',
          'Official reports from the national weather station.',
          'Temperatures inside classrooms.',
          'Garden water hose bills.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהם משווים את המספרים לנתונים הרשמיים של התחנה המטאורולוגית הארצית.'
      }
    ]
  },
  {
    id: 'story_269',
    titleHe: 'מדוע ספינות טורפדו מתכתיות של פעם היו זקוקות לזגזגים?',
    instructionHe: 'קרא על הסוואה גאומטרית של אוניות בעבר וענה.',
    categoryHe: 'היסטוריה ועיצוב',
    level: 'ADVANCED',
    sentences: [
      'When you picture camouflage, you probably think of olive-green leaves or sandy brown uniforms helping soldiers blend quietly into bushes.',
      'During the First World War, however, British artists painted dozens of giant passenger ships in shocking black, white, and bright blue zigzags!',
      'Called "dazzle camouflage," those wild geometric stripes never tried to make a huge ship invisible against gray ocean waves.',
      'Instead, sharp diagonal triangles confused distant periscopes trying to figure out which direction the vessel was sailing and how fast it moved.',
      'Making an enemy misjudge a ship\'s speed or angle by even a few degrees often saved passengers from dangerous torpedoes.'
    ],
    wordBank: [
      { en: 'camouflage', he: 'הסוואה' },
      { en: 'dazzle', he: 'סנוור / בלבול חזותי' },
      { en: 'diagonal', he: 'אלכסוני' },
      { en: 'misjudge', he: 'להעריך בצורה שגויה' }
    ],
    questions: [
      {
        id: 'q_269_1',
        promptEn: 'Did "dazzle camouflage" try to hide giant ships and make them invisible?',
        options: [
          'Yes, by painting them gray like ocean fog.',
          'No, its wild zigzags aimed to confuse observers about speed and direction.',
          'Yes, by covering ships with real tree branches.',
          'No, it was purely decorative art for harbors.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהפסים לא ניסו להסתיר את האונייה אלא לבלבל לגבי כיוון השיט והמהירות.'
      },
      {
        id: 'q_269_2',
        promptEn: 'Who designed those bold black, white, and blue ship patterns?',
        options: [
          'Lighthouse keepers.',
          'British artists during the First World War.',
          'Submarine engineers.',
          'Shipyard carpenters.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שאמנים בריטים צבעו אוניות בדגמי זיגזג במלחמת העולם הראשונה.'
      },
      {
        id: 'q_269_3',
        promptEn: 'How did confusing an enemy\'s measurement protect the ship?',
        options: [
          'It reflected sunlight into airplane cockpits.',
          'Misjudging speed or angle caused torpedoes to miss.',
          'It slowed the ship\'s engines automatically.',
          'It scared sea birds away.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהטעות בהערכת המהירות והזווית הצילה אוניות מפגיעת טורפדו.'
      }
    ]
  },
  {
    id: 'story_270',
    titleHe: 'כריך האבוקדו המנצח של שירה',
    instructionHe: 'קרא על המתכון הבריא ליום הטיול וענה.',
    categoryHe: 'אוכל ובריאות',
    level: 'BASIC',
    sentences: [
      'Before her class field trip to Tel Dan Nature Reserve, Shira wanted a packed lunch that would stay fresh without squishing inside her daypack.',
      'She mashed half a ripe green avocado with fresh lemon juice and a pinch of garlic salt.',
      'She spread the bright green mixture inside sturdy whole-wheat pita pockets and tucked in crisp red pepper strips.',
      'Wrapping the pita tightly in wax paper kept every crunchy bite neat until lunchtime beside the cool river.',
      'Even friends who bought snacks at the park kiosk asked Shira for her simple lemon-avocado recipe on the bus ride home.'
    ],
    wordBank: [
      { en: 'squishing', he: 'להימעך' },
      { en: 'mashed', he: 'מעכה' },
      { en: 'sturdy', he: 'חזק / יציב' },
      { en: 'wax paper', he: 'נייר שעווה' }
    ],
    questions: [
      {
        id: 'q_270_1',
        promptEn: 'Where was Shira\'s class going on their field trip?',
        options: [
          'Masada National Park.',
          'Tel Dan Nature Reserve.',
          'Haifa Science Museum.',
          'Eilat Coral Beach.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהטיול היה לשמורת הטבע תל דן.'
      },
      {
        id: 'q_270_2',
        promptEn: 'What did Shira mix with the mashed avocado?',
        options: [
          'Olive oil and black olives.',
          'Fresh lemon juice and a pinch of garlic salt.',
          'Yogurt and mint leaves.',
          'Tomato sauce and cheese.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהיא ערבבה מיץ לימון טרי וקמצוץ מלח שום.'
      },
      {
        id: 'q_270_3',
        promptEn: 'What kept the pita pocket neat inside her daypack until lunch?',
        options: [
          'A metal soup jar.',
          'Tightly wrapped wax paper.',
          'Two freezing ice packs.',
          'A cardboard egg carton.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שעטיפה הדוקה בנייר שעווה שמרה על הכריך מסודר ונקי.'
      }
    ]
  },
  {
    id: 'story_271',
    titleHe: 'מדוע לעטלפים יש תועלת עצומה לחקלאים?',
    instructionHe: 'קרא על עטלפי החרקים בלילות הקיץ וענה.',
    categoryHe: 'טבע וחקלאות',
    level: 'INTERMEDIATE',
    sentences: [
      'As pink sunset fades over summer cornfields and fruit orchards, small insect-eating bats swoop silently out of caves and barns.',
      'Contrary to scary old campfire stories, tiny brown bats have zero interest in chasing humans or tangling in anyone\'s hair.',
      'Instead, using rapid high-pitched echoes invisible to human ears, each little bat tracks down moths, beetles, and biting mosquitoes in total darkness.',
      'Amazingly, a single hungry bat can gobble up more than a thousand mosquitoes and crop-eating insects in one single night!',
      'By naturally guarding orchards from hungry pests, bat colonies help farmers grow healthier apples and corn while spraying far fewer chemical pesticides.'
    ],
    wordBank: [
      { en: 'orchards', he: 'מטעים' },
      { en: 'swoop', he: 'צוללים / גולשים באוויר' },
      { en: 'echoes', he: 'הדים' },
      { en: 'gobble up', he: 'לטרוף במהירות' },
      { en: 'pesticides', he: 'חומרי הדברה' }
    ],
    questions: [
      {
        id: 'q_271_1',
        promptEn: 'How many mosquitoes and insects can one insect-eating bat eat in a single night?',
        options: [
          'About fifty.',
          'Around two hundred.',
          'More than a thousand.',
          'Roughly one hundred.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שעטלף רעב אחד מסוגל לאכול יותר מאלף יתושים ומזיקי יבולים בלילה אחד.'
      },
      {
        id: 'q_271_2',
        promptEn: 'How do bats locate moths and beetles in total darkness?',
        options: [
          'By smelling sweet flowers nearby.',
          'By using rapid high-pitched sound echoes.',
          'By following moonlight reflections.',
          'By feeling warm wind currents.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהעטלפים מאתרים חרקים בעזרת הדים מהירים בתדר גבוה.'
      },
      {
        id: 'q_271_3',
        promptEn: 'How do bat colonies help farmers?',
        options: [
          'They carry pollen between olive trees.',
          'They eat pests so farmers need far fewer chemical pesticides.',
          'They dig soft soil under corn plants.',
          'They scare hungry crows off fences.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שעטלפים מגנים על המטעים ממזיקים וכך החקלאים מרססים הרבה פחות חומרי הדברה כימיים.'
      }
    ]
  },
  {
    id: 'story_272',
    titleHe: 'מדוע לכל מברשת שיניים חשמלית יש טיימר של שתי דקות?',
    instructionHe: 'קרא על הרגלי צחצוח ובריאות השיניים וענה.',
    categoryHe: 'בריאות וגוף האדם',
    level: 'BASIC',
    sentences: [
      'Ask most people how long they brush their teeth before bedtime, and they usually guess about two minutes.',
      'Yet when dentists secretly timed volunteers with stopwatches in clinics, most brushers finished and rinsed their mouths in only forty-five seconds!',
      'At under one minute, foamy toothpaste barely has time to wash sticky plaque off back molars.',
      'That simple discovery convinced toothbrush makers to add gentle thirty-second vibrations and automatic two-minute shutoffs.',
      'Every thirty-second pause reminds you to switch corners—making sure top, bottom, front, and back teeth get equal gentle care.'
    ],
    wordBank: [
      { en: 'volunteers', he: 'מתנדבים' },
      { en: 'rinsed', he: 'שטפו' },
      { en: 'plaque', he: 'פלאק (רובד חיידקים)' },
      { en: 'molars', he: 'שיניים טוחנות' }
    ],
    questions: [
      {
        id: 'q_272_1',
        promptEn: 'How long did most volunteers actually brush when dentists timed them?',
        options: [
          'Two full minutes.',
          'Only forty-five seconds.',
          'Three minutes.',
          'Ninety seconds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שרוב הנבדקים סיימו ושטפו תוך ארבעים וחמש שניות בלבד.'
      },
      {
        id: 'q_272_2',
        promptEn: 'What does the gentle thirty-second vibration remind brushers to do?',
        options: [
          'Add more toothpaste.',
          'Switch to the next corner of the mouth.',
          'Spit out extra foam.',
          'Brush much harder.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שכל רטט של שלושים שניות מזכיר לעבור לפינה הבאה בפה.'
      },
      {
        id: 'q_272_3',
        promptEn: 'Why is brushing for less than one minute not enough?',
        options: [
          'Toothpaste tastes better after two minutes.',
          'It barely leaves time to clean sticky plaque off back molars.',
          'Cold water needs time to warm up.',
          'Brushes work slowly when wet.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שבפחות מדקה למשחה בקושי יש זמן לנקות פלאק דביק מהשיניים הטוחנות.'
      }
    ]
  },
  {
    id: 'story_273',
    titleHe: 'מגדל האבן המוזיקלי של אגם הברבורים',
    instructionHe: 'קרא על כלי הקשה מאבנים טבעיות ביפן וענה.',
    categoryHe: 'מוזיקה ותרבות',
    level: 'INTERMEDIATE',
    sentences: [
      'Deep inside traditional rock gardens and museums in southern China and Japan hangs an unusual percussion instrument made neither of brass nor oak—pure carved stone.',
      'Called a lithophone, this hanging xylophone uses smooth flat slabs of dense limestone suspended side by side from silk ropes.',
      'Careful stone carvers shape each slab slightly thicker or thinner until every rock rings like a clear singing bell when tapped with a wooden mallet.',
      'Because solid stone never stretches, rusts, or warps from damp humidity, lithophones carved over two thousand years ago still play the exact same notes today!',
      'Hearing crisp musical chimes float out of ordinary gray mountain rocks always surprises visitors seeing a stone xylophone for the very first time.'
    ],
    wordBank: [
      { en: 'percussion', he: 'כלי הקשה' },
      { en: 'limestone', he: 'אבן גיר' },
      { en: 'mallet', he: 'פטיש עץ לנגינה' },
      { en: 'warps', he: 'מתעוות' },
      { en: 'chimes', he: 'צלילי פעמון' }
    ],
    questions: [
      {
        id: 'q_273_1',
        promptEn: 'What material is used to make the musical bars of a lithophone?',
        options: [
          'Hollow bamboo tubes.',
          'Carved flat slabs of dense limestone.',
          'Shiny brass bells.',
          'Oak tree planks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שהכלי עשוי לוחות שטוחים וחלקים של אבן גיר צפופה.'
      },
      {
        id: 'q_273_2',
        promptEn: 'How do makers tune each stone slab to a specific musical note?',
        options: [
          'By soaking it in salt water.',
          'By carving each slab slightly thicker or thinner.',
          'By tightening metal strings behind it.',
          'By painting dots onto the surface.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהסתתים מעצבים כל לוח עבה או דק יותר עד שהוא מצלצל בצליל המדויק.'
      },
      {
        id: 'q_273_3',
        promptEn: 'Why can two-thousand-year-old lithophones still stay perfectly in tune today?',
        options: [
          'Musicians polish them with oil weekly.',
          'Solid stone never stretches, rusts, or warps from humidity.',
          'Silk ropes stretch to match winter temperatures.',
          'Museum glass keeps all sound inside.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שאבן מוצקה אינה נמתחת, מחלידה או מתעוותת מלחות ולכן הצלילים נשארים זהים.'
      }
    ]
  },
  {
    id: 'story_274',
    titleHe: 'מסע החבילה הקטנה עם שלושת הבולים',
    instructionHe: 'קרא על כרטיסי הברכה שנשלחו לסבתא וענה.',
    categoryHe: 'משפחה ותקשורת',
    level: 'BASIC',
    sentences: [
      'Even though Grandma Dvora loves talking with her grandchildren on video calls, nothing makes her smile wider than real paper mail.',
      'Last month, fourth grader Yotam drew a giant purple dinosaur riding a skateboard across a blank postcard.',
      'On the back, he wrote three short English sentences he learned in class and carefully stuck two colorful butterfly stamps in the corner.',
      'Walking down to the red corner postbox on Tuesday afternoon, Yotam dropped the card inside and listened for the soft plop.',
      'Three mornings later, Grandma Dvora called proudly reading every single English word aloud—and hung the dinosaur postcard right on her fridge.'
    ],
    wordBank: [
      { en: 'postcard', he: 'גלויה' },
      { en: 'stamps', he: 'בולים' },
      { en: 'postbox', he: 'תיבת דואר' },
      { en: 'proudly', he: 'בגאווה' }
    ],
    questions: [
      {
        id: 'q_274_1',
        promptEn: 'What picture did Yotam draw on the front of the postcard?',
        options: [
          'A blue dolphin jumping over waves.',
          'A giant purple dinosaur riding a skateboard.',
          'A yellow bus outside school.',
          'Two butterflies on green flowers.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שיותם צייר דינוזאור סגול ענק רוכב על סקייטבורד.'
      },
      {
        id: 'q_274_2',
        promptEn: 'What did Yotam write on the back of the postcard?',
        options: [
          'His weekly math homework.',
          'Three short English sentences he learned in class.',
          'A long birthday shopping list.',
          'His school soccer schedule.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהוא כתב שלושה משפטים קצרים באנגלית שלמד בכיתה.'
      },
      {
        id: 'q_274_3',
        promptEn: 'Where did Grandma Dvora put Yotam\'s postcard after receiving it?',
        options: [
          'Inside a drawer.',
          'Right on her fridge.',
          'Next to her bedroom lamp.',
          'Inside a photo album.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שסבתא דבורה תלתה את הגלויה על המקרר שלה.'
      }
    ]
  },
  {
    id: 'story_275',
    titleHe: 'מדוע ספירת הקלוריות אינה הדבר היחיד שחשוב בדבש?',
    instructionHe: 'קרא על מלאכת הדבורים בכוורת וענה.',
    categoryHe: 'טבע ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'A single teaspoon of golden honey may look simple, yet roughly twelve worker bees spend their entire adult lives gathering enough flower nectar to produce it!',
      'When a foraging honeybee drinks sweet nectar from wild clover or orange blossoms, she carries it home inside a special second stomach called a honey crop.',
      'Back at the busy hive, house bees pass droplets from mouth to mouth, adding tiny natural enzymes that prevent bacteria from spoiling the sweet food.',
      'Still too watery to keep safely, bees gather over open wax cells and fan their wings rapidly like miniature electric fans until extra moisture evaporates.',
      'Once thick and golden, the bees cap each hexagon cell with white beeswax—preserving clean honey edible for hundreds or even thousands of years.'
    ],
    wordBank: [
      { en: 'nectar', he: 'צוף' },
      { en: 'hive', he: 'כוורת' },
      { en: 'enzymes', he: 'אנזימים' },
      { en: 'evaporates', he: 'מתאדה' },
      { en: 'hexagon', he: 'משושה' }
    ],
    questions: [
      {
        id: 'q_275_1',
        promptEn: 'About how many worker bees spend their whole lives making just one teaspoon of honey?',
        options: [
          'Two bees.',
          'Roughly twelve bees.',
          'More than fifty bees.',
          'One hundred bees.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שכשתים-עשרה דבורים פועלות מקדישות את כל חייהן ליצירת כפית דבש אחת.'
      },
      {
        id: 'q_275_2',
        promptEn: 'How do bees remove extra water from the nectar inside the hive?',
        options: [
          'They soak it with dry flower petals.',
          'They fan their wings rapidly over open wax cells.',
          'They push it outside into warm sunlight.',
          'They mix it with tree bark.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהדבורים מנפנפות בכנפיהן במהירות מעל התאים הפתוחים כדי לאדות את המים העודפים.'
      },
      {
        id: 'q_275_3',
        promptEn: 'What helps honey stay fresh without spoiling for hundreds of years?',
        options: [
          'Keeping hives inside cold caves.',
          'Natural enzymes added by bees plus thick evaporation and wax caps.',
          'Adding salt from ocean breezes.',
          'Stirring nectar with tree sap.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3, 4],
        explanationHe: 'במשפטים 3–5 מוסבר שהאנזימים המונעים חיידקים, אידוי המים ואיטום הדונג משמרים את הדבש לאורך מאות ואלפי שנים.'
      }
    ]
  },
  {
    id: 'story_276',
    titleHe: 'מועדון המשקפת בגג בית הספר',
    instructionHe: 'קרא על חוג הצפרות בבוקר מוקדם וענה.',
    categoryHe: 'ציפורים וטבע',
    level: 'BASIC',
    sentences: [
      'Every Thursday at seven-thirty in the morning—half an hour before homeroom bell—ten sleepy students climb quietly onto the flat school roof.',
      'Guided by science teacher Gilad, the Bird Watchers Club sits behind a low wall facing green eucalyptus trees along the valley.',
      'During spring and autumn migrations, bright green bee-eaters, hoopoes with striped crests, and circling white storks glide past right at eye level.',
      'Students never shout or wave arms; instead, they trace bird shapes quickly inside pocket sketchbooks and write down beak colors.',
      'Seeing a flock of two hundred pelicans drift overhead turns Thursday morning into everyone\'s favorite day of the week.'
    ],
    wordBank: [
      { en: 'migrations', he: 'נדידות (ציפורים)' },
      { en: 'hoopoes', he: 'דוכיפתים' },
      { en: 'storks', he: 'חסידות' },
      { en: 'sketchbooks', he: 'מחברות ציור' }
    ],
    questions: [
      {
        id: 'q_276_1',
        promptEn: 'When does the Bird Watchers Club meet on the school roof?',
        options: [
          'Every Friday afternoon after school.',
          'Every Thursday at seven-thirty in the morning.',
          'During Tuesday lunch break.',
          'Every Monday evening at sunset.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחוג נפגש בכל יום חמישי בשבע וחצי בבוקר.'
      },
      {
        id: 'q_276_2',
        promptEn: 'What do students write or draw in their pocket sketchbooks?',
        options: [
          'English vocabulary lists.',
          'Quick bird shapes and beak colors.',
          'Names of tall eucalyptus trees.',
          'Daily weather temperatures.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהתלמידים משרטטים במהירות את צורת הציפור וכותבים את צבע המקור.'
      },
      {
        id: 'q_276_3',
        promptEn: 'Why must students stay quiet without waving their arms?',
        options: [
          'Classes inside are taking tests.',
          'So they do not scare migrating birds flying past.',
          'The roof railing is newly painted.',
          'Gilad records nature sounds on tape.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 2, 3],
        explanationHe: 'במשפטים 1, 3 ו-4 עולה שהם עולים בשקט ואינם צועקים או מנופפים כדי לצפות בציפורים הנודדות בגובה העיניים.'
      }
    ]
  },
  {
    id: 'story_277',
    titleHe: 'מדוע ספירת הקפיצות של הפשפש היא תופעה הנדסית?',
    instructionHe: 'קרא על כוח הקפיצה בטבע וענה.',
    categoryHe: 'חרקים ומדע',
    level: 'ADVANCED',
    sentences: [
      'A garden flea is tiny—smaller than a single sesame seed—yet it can launch itself straight up two hundred times its own body length in one leap.',
      'If a sixth-grade student possessed that exact jumping power, one push off the playground asphalt would soar clean over a thirty-story office tower!',
      'Strangely, flea leg muscles are far too small to generate such explosive force all by themselves during a split-second jump.',
      'Instead, right before leaping, a flea bends its back legs like cocking a bow and squeezes a stretchy rubber-like protein pad called resilin.',
      'When the tiny latch releases, that compressed resilin pad snaps back instantaneously, firing the flea skyward faster than a rocket leaving a launchpad.'
    ],
    wordBank: [
      { en: 'flea', he: 'פרעוש' },
      { en: 'soar', he: 'לזנק לגובה' },
      { en: 'explosive', he: 'מתפרץ / עצום' },
      { en: 'latch', he: 'תפס / מנעול קטן' },
      { en: 'instantaneously', he: 'באופן מיידי' }
    ],
    questions: [
      {
        id: 'q_277_1',
        promptEn: 'How high can a flea jump compared to its own tiny body length?',
        options: [
          'Ten times its body length.',
          'Fifty times its body length.',
          'Two hundred times its body length.',
          'Twenty times its body length.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהפרעוש מסוגל לקפוץ פי מאתיים מאורך גופו.'
      },
      {
        id: 'q_277_2',
        promptEn: 'Why aren\'t flea leg muscles strong enough alone for such a huge leap?',
        options: [
          'The muscles are far too small to produce explosive force in a split second.',
          'Fleas only have two short front legs.',
          'Muscles freeze during morning hours.',
          'Tiny wings slow them down.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין ששרירי הרגליים של הפרעוש קטנים מכדי לייצר כוח מתפרץ כזה לבדם.'
      },
      {
        id: 'q_277_3',
        promptEn: 'What does the stretchy protein pad called resilin work like?',
        options: [
          'A tiny umbrella catching wind.',
          'A spring or bent bow storing energy before snapping open.',
          'Sticky glue holding onto fur.',
          'A heavy rock balancing the flea.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שהרסלין נלחץ כמו קשת מתוחה ומשתחרר בבת אחת כדי לשגר את הפרעוש למעלה.'
      }
    ]
  },
  {
    id: 'story_278',
    titleHe: 'כרטיסיות המילים במקרר',
    instructionHe: 'קרא על השיטה המשותפת של אמא ואייל וענה.',
    categoryHe: 'למידה ומשפחה',
    level: 'BASIC',
    sentences: [
      'When sixth grader Eyal struggled to remember irregular English verbs before quizzes, long boring word lists only made him yawn.',
      'One evening, his mom cut bright green cardboard strips and stuck magnetic tape onto the back of each strip.',
      'Together they wrote five tricky pairs each week—like "buy / bought" and "bring / brought"—and lined them neatly across the kitchen fridge door.',
      'Every morning while pouring cereal or waiting for toast, Eyal grabbed a magnet card, read it aloud twice, and invented one silly sentence.',
      'By winter break, dozens of fridge verbs had moved into Eyal\'s long-term memory without feeling like extra homework.'
    ],
    wordBank: [
      { en: 'irregular verbs', he: 'פעלים יוצאי דופן' },
      { en: 'yawn', he: 'לפהק' },
      { en: 'magnetic tape', he: 'סרט מגנטי' },
      { en: 'long-term memory', he: 'זיכרון לטווח ארוך' }
    ],
    questions: [
      {
        id: 'q_278_1',
        promptEn: 'Where did Eyal and his mom place the green English verb cards?',
        options: [
          'Above his bedroom desk.',
          'Across the kitchen fridge door.',
          'Inside his math binder.',
          'On the bathroom mirror.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהם סידרו את הכרטיסיות על דלת המקרר במטבח.'
      },
      {
        id: 'q_278_2',
        promptEn: 'How many tricky verb pairs did they add each week?',
        options: [
          'Three pairs.',
          'Five pairs.',
          'Ten pairs.',
          'Twenty pairs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שהם כתבו חמישה זוגות מאתגרים בכל שבוע.'
      },
      {
        id: 'q_278_3',
        promptEn: 'When did Eyal practice the magnet cards?',
        options: [
          'Only right before bedtime.',
          'Every morning while pouring cereal or waiting for toast.',
          'During school recess.',
          'Every Saturday evening.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שבכל בוקר בזמן מזיגת הדגנים או ההמתנה לטוסט הוא קרא כרטיסייה והמציא משפט.'
      }
    ]
  },
  {
    id: 'story_279',
    titleHe: 'מדוע ספינות תבלינים גרמו למסעות סביב העולם?',
    instructionHe: 'קרא על ההיסטוריה המפתיעה של הפלפל השחור וענה.',
    categoryHe: 'היסטוריה ומסחר',
    level: 'INTERMEDIATE',
    sentences: [
      'Open any kitchen cupboard today, and a jar of ordinary black pepper sits quietly beside salt without costing more than a few coins.',
      'Five hundred years ago in Europe, however, dried black peppercorns were called "black gold" and sometimes traded weight-for-weight alongside silver!',
      'Back before refrigerators existed, salty or bland winter meats spoiled fast, and tiny pinches of pepper added wonderful warmth and flavor to plain stews.',
      'Because pepper vines grew only in hot rainy forests along India\'s southern coast, overland camel caravans took years bringing sacks safely westward.',
      'Searching for faster ocean sea routes directly to those Indian spice ports pushed brave sailors like Vasco da Gama around Africa—redrawing world maps forever.'
    ],
    wordBank: [
      { en: 'peppercorns', he: 'גרגירי פלפל' },
      { en: 'bland', he: 'תפל / חסר טעם' },
      { en: 'caravans', he: 'שיירות' },
      { en: 'redrawing', he: 'משרטט מחדש' }
    ],
    questions: [
      {
        id: 'q_279_1',
        promptEn: 'What nickname did Europeans give black peppercorns five hundred years ago?',
        options: [
          'Kitchen dust.',
          'Black gold.',
          'Royal seeds.',
          'Desert pearls.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שגרגירי הפלפל השחור כונו "זהב שחור" ולעיתים הוחלפו משקל מול משקל בכסף.'
      },
      {
        id: 'q_279_2',
        promptEn: 'Where did black pepper vines originally grow?',
        options: [
          'Along cold northern mountain cliffs.',
          'In hot rainy forests along India\'s southern coast.',
          'On sandy islands in the Mediterranean.',
          'In sunny Spanish orchards.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין ששיחי הפלפל גדלו ביערות גשם חמים בחוף הדרומי של הודו.'
      },
      {
        id: 'q_279_3',
        promptEn: 'How did the search for spices change world maps?',
        options: [
          'Sailors discovered faster sea routes around Africa to India.',
          'Merchants built wide paved roads across deserts.',
          'Farmers planted pepper vines across Europe.',
          'Camels began swimming across calm seas.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהחיפוש אחר נתיבי ים מהירים להודו הניע ספנים להקיף את אפריקה וכך שורטטו מפות העולם מחדש.'
      }
    ]
  },
  {
    id: 'story_280',
    titleHe: 'אחריותה של הכלבה טופי בגן החיות הקטן',
    instructionHe: 'קרא על עזרה בפינת החי של הקיבוץ וענה.',
    categoryHe: 'בעלי חיים וחיי יום-יום',
    level: 'BASIC',
    sentences: [
      'At Kibbutz Alon\'s small petting zoo, two brown goats named Pepper and Mint love nibbling fresh carrot tops every morning.',
      'Caregiver Danny always arrives at seven o\'clock carrying two heavy buckets of chopped lettuce and clean water.',
      'Right beside Danny trots Toffee, a gentle golden dog whose favorite morning job is greeting visitors calmly near the wooden gate.',
      'Whenever tiny preschoolers step nervously up to pet the goats, Toffee sits politely next to the fence wagging her fluffy tail.',
      'Seeing calm Toffee resting quietly beside the goats quickly helps shy children relax and smile.'
    ],
    wordBank: [
      { en: 'nibbling', he: 'מכרסמים בעדינות' },
      { en: 'trots', he: 'מדלגת / הולכת בקלילות' },
      { en: 'preschoolers', he: 'ילדי גן' },
      { en: 'wagging', he: 'מכשכשת (בזנב)' }
    ],
    questions: [
      {
        id: 'q_280_1',
        promptEn: 'What are the names of the two brown goats at the petting zoo?',
        options: [
          'Toffee and Sugar.',
          'Pepper and Mint.',
          'Danny and Alon.',
          'Carrot and Lettuce.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששתי העזים נקראות פפר ומינט.'
      },
      {
        id: 'q_280_2',
        promptEn: 'How does Toffee help shy young children visiting the goats?',
        options: [
          'She brings them small carrots.',
          'She sits calmly by the fence wagging her tail so children relax.',
          'She barks loudly to welcome buses.',
          'She carries heavy water buckets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שטופי יושבת בנימוס ליד הגדר ומכשכשת בזנב, וכך עוזרת לילדים הביישנים להירגע.'
      },
      {
        id: 'q_280_3',
        promptEn: 'What time does caregiver Danny arrive with food and water?',
        options: [
          'At six o\'clock.',
          'At seven o\'clock.',
          'At nine o\'clock.',
          'At noon.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שדני מגיע בשעה שבע בבוקר.'
      }
    ]
  },
  {
    id: 'story_281',
    titleHe: 'מדוע ספירת הקמטים באצבעות במים היא יתרון?',
    instructionHe: 'קרא על "אצבעות צימוק" באמבטיה וענה.',
    categoryHe: 'גוף האדם ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Soak inside a warm bath or swimming pool for fifteen minutes, and the skin on your fingertips and toes wrinkles up like tiny dried raisins.',
      'For decades, scientists assumed water simply soaked into outer skin cells and made them swell up unevenly.',
      'Then researchers noticed something surprising: patients with damaged finger nerves never got wrinkled fingers at all—proving the brain actually controls the wrinkles on purpose!',
      'When your nervous system senses wet fingertips, tiny blood vessels beneath the skin gently narrow, pulling the surface inward into neat channels.',
      'Just like deep tread grooves on rainy car tires, wrinkled fingertips push slippery water away—giving wet hands much stronger grip on smooth stones or cups.'
    ],
    wordBank: [
      { en: 'raisins', he: 'צימוקים' },
      { en: 'nerves', he: 'עצבים' },
      { en: 'blood vessels', he: 'כלי דם' },
      { en: 'tread grooves', he: 'חריצי סוליה (בצמיג)' },
      { en: 'grip', he: 'אחיזה' }
    ],
    questions: [
      {
        id: 'q_281_1',
        promptEn: 'What proved to scientists that finger wrinkles are controlled by the brain rather than just water soaking in?',
        options: [
          'Cold water causes faster wrinkles than warm water.',
          'People with damaged finger nerves do not get wrinkled fingers in water.',
          'Toes never wrinkle in salt water.',
          'Soaking gloves produces identical lines.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שאנשים עם פגיעה עצבית באצבעות אינם מתקמטים במים, מה שהוכיח שהמוח שולט בתהליך במכוון.'
      },
      {
        id: 'q_281_2',
        promptEn: 'How do wet wrinkled fingertips help humans in daily life?',
        options: [
          'They keep warm blood inside fingers.',
          'They drain water away like tire treads for a better wet grip.',
          'They help skin absorb soap faster.',
          'They make swimming strokes quieter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שהקמטים מנקזים את המים כמו חריצי צמיג ומעניקים אחיזה חזקה יותר בחפצים רטובים.'
      },
      {
        id: 'q_281_3',
        promptEn: 'What happens under the skin when the nervous system senses wet fingertips?',
        options: [
          'Tiny blood vessels gently narrow.',
          'Muscles pull fingernails backward.',
          'Outer skin cells grow twice as thick.',
          'Sweat glands pump extra oil.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שכלי דם קטנים מתחת לעור מתכווצים בעדינות ומושכים את פני העור פנימה.'
      }
    ]
  },
  {
    id: 'story_282',
    titleHe: 'מד-הקצב של קבוצת הריצה',
    instructionHe: 'קרא על האימון המשותף בטיילת הים וענה.',
    categoryHe: 'ספורט ובריאות',
    level: 'BASIC',
    sentences: [
      'Last autumn, three seventh-grade friends—Nadav, Amir, and Guy—decided to train together for the city\'s three-kilometer beach run.',
      'During their very first practice along the boardwalk, all three sprinted wildly from the start and felt exhausted after five hundred meters.',
      'Coach Ilan watched from a bench and taught them one golden rule of distance running: "Run at a talking pace."',
      'If a runner can still speak short comfortable sentences aloud beside a friend, their speed is steady enough to last the whole route.',
      'Following Ilan\'s steady talking pace, all three friends finished the entire three-kilometer race smiling side by side.'
    ],
    wordBank: [
      { en: 'boardwalk', he: 'טיילת' },
      { en: 'sprinted', he: 'רצו בספרינט מהיר' },
      { en: 'exhausted', he: 'תשושים' },
      { en: 'talking pace', he: 'קצב דיבור נוח' }
    ],
    questions: [
      {
        id: 'q_282_1',
        promptEn: 'What mistake did the three friends make during their first practice?',
        options: [
          'They forgot their running shoes.',
          'They sprinted too fast right at the start and tired quickly.',
          'They ran on deep soft sand instead of the boardwalk.',
          'They drank too much cold juice before starting.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהם פתחו בספרינט פראי והתעייפו כבר אחרי חמש מאות מטרים.'
      },
      {
        id: 'q_282_2',
        promptEn: 'How can runners tell if they are running at a good "talking pace"?',
        options: [
          'Their watch beeps every minute.',
          'They can still speak short sentences comfortably while running.',
          'They stay ten meters behind the leader.',
          'Their footsteps sound completely silent.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שאם הרץ מצליח לומר משפטים קצרים בנוחות, הקצב יציב ומתאים לכל המסלול.'
      },
      {
        id: 'q_282_3',
        promptEn: 'How long was the city beach run they trained for?',
        options: [
          'Five hundred meters.',
          'Two kilometers.',
          'Three kilometers.',
          'Five kilometers.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0, 4],
        explanationHe: 'במשפטים 1 ו-5 מצוין שאורך המרוץ לאורך החוף הוא שלושה קילומטרים.'
      }
    ]
  },
  {
    id: 'story_283',
    titleHe: 'מדוע ספינות חלל משנות צבע מצד אחד לצד שני?',
    instructionHe: 'קרא על אתגר החום והקור בחלל החיצון וענה.',
    categoryHe: 'חלל והנדסה',
    level: 'ADVANCED',
    sentences: [
      'Paint a house dark black in summer, and it absorbs sunlight fiercely; paint it bright white, and it bounces heat away.',
      'Astronauts orbiting Earth inside the International Space Station experience those two extremes every single hour—without any air outside to smooth temperatures!',
      'On the sunny side facing the Sun, outer spacecraft metal heats past one hundred and twenty degrees Celsius, hot enough to boil water.',
      'Forty-five minutes later inside Earth\'s dark night shadow, that very same hull plunges below minus one hundred and fifty degrees Celsius.',
      'To survive violent swings between oven heat and deep-freeze cold, engineers wrap satellites in shiny gold foil blankets and crisp white ceramic coatings.'
    ],
    wordBank: [
      { en: 'extremes', he: 'מצבי קיצון' },
      { en: 'boil', he: 'לרתוח' },
      { en: 'plunges', he: 'צונח בחדות' },
      { en: 'foil blankets', he: 'שמיכות בידוד מוזהבות' },
      { en: 'ceramic', he: 'קרמי' }
    ],
    questions: [
      {
        id: 'q_283_1',
        promptEn: 'How hot can the sunny side of an orbiting spacecraft get?',
        options: [
          'Around fifty degrees Celsius.',
          'Past one hundred and twenty degrees Celsius.',
          'About eighty degrees Celsius.',
          'Just thirty degrees Celsius.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהצד הפונה לשמש מתחמם מעבר למאה ועשרים מעלות צלזיוס.'
      },
      {
        id: 'q_283_2',
        promptEn: 'Why do temperatures swing so violently around the Space Station?',
        options: [
          'Because rocket engines turn on every hour.',
          'Because there is no air in space to smooth temperatures between sunlight and shadow.',
          'Because giant solar panels create lightning.',
          'Because Earth spins backward at night.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 3],
        explanationHe: 'במשפטים 2 ו-4 מוסבר שבאין אוויר בחלל, המעבר המהיר בין אור השמש לצל של כדור הארץ יוצר פער קיצוני של מאות מעלות.'
      },
      {
        id: 'q_283_3',
        promptEn: 'What materials do engineers use to protect satellites from extreme heat and cold?',
        options: [
          'Thick wooden panels and wool.',
          'Shiny gold foil blankets and white ceramic coatings.',
          'Black rubber paint.',
          'Layers of frozen ice.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שעוטפים לוויינים בשמיכות רדיד זהב מבריק ובציפויים קרמיים לבנים.'
      }
    ]
  },
  {
    id: 'story_284',
    titleHe: 'אופני המשלוחים של השכונה',
    instructionHe: 'קרא על עזרה למבוגרים בקניות וענה.',
    categoryHe: 'קהילה וערכים',
    level: 'BASIC',
    sentences: [
      'When heavy summer heat made carrying grocery bags hard for elderly neighbors on HaGefen Street, four eighth graders formed a free delivery team.',
      'They attached sturdy plastic milk crates behind their bicycle seats and painted a cheerful green leaf logo on each crate.',
      'Every Monday and Thursday afternoon, Mrs. Leah and Mr. Shmuel simply texted their short fruit-and-milk list to the team.',
      'Within twenty minutes, two cyclists picked up fresh bread and tomatoes from the corner market and carried everything straight inside each kitchen.',
      'Not only did neighbors stay cool indoors, they always rewarded the sweaty cyclists with icy lemonade and warm smiles.'
    ],
    wordBank: [
      { en: 'elderly', he: 'מבוגרים / קשישים' },
      { en: 'crates', he: 'ארגזים' },
      { en: 'corner market', he: 'המכולת השכונתית' },
      { en: 'rewarded', he: 'גמלו / תגמלו' }
    ],
    questions: [
      {
        id: 'q_284_1',
        promptEn: 'Why did the four eighth graders start their bicycle delivery team?',
        options: [
          'To earn money for new helmets.',
          'To help elderly neighbors avoid carrying heavy groceries in summer heat.',
          'To race bicycles down HaGefen Street.',
          'To advertise the corner market.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהחום הכבד הקשה על שכנים מבוגרים לשאת שקיות, ולכן התלמידים הקימו צוות משלוחים חינמי.'
      },
      {
        id: 'q_284_2',
        promptEn: 'How did they carry groceries on their bicycles?',
        options: [
          'Inside large hiking backpacks.',
          'In sturdy plastic milk crates attached behind their seats.',
          'Hung from the handlebars in cloth bags.',
          'In a wooden wagon pulled behind.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהם חיברו ארגזי פלסטיק יציבים מאחורי מושבי האופניים.'
      },
      {
        id: 'q_284_3',
        promptEn: 'Which days did Mrs. Leah and Mr. Shmuel send their shopping lists?',
        options: [
          'Sundays and Tuesdays.',
          'Mondays and Thursdays.',
          'Fridays only.',
          'Every single morning.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 נאמר שבכל שני וחמישי אחר הצהריים הם שלחו את הרשימה הקצרה.'
      }
    ]
  },
  {
    id: 'story_285',
    titleHe: 'מדוע סלמון חוזר בדיוק לנחל שבו בקע?',
    instructionHe: 'קרא על חוש הריח המדהים של דג הסלמון וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Every autumn along icy North American and European rivers, millions of silver salmon leap straight up roaring waterfalls swimming against strong currents.',
      'Born as tiny finger-sized fry in quiet freshwater gravel streams, young salmon swim thousands of kilometers out into the open ocean to grow strong.',
      'Three or four years later, without owning maps, compasses, or GPS satellites, nearly every surviving salmon turns back and finds the exact home creek where it hatched!',
      'Scientists once wondered how a fish could steer across wide gray oceans straight to one tiny pebble stream among thousands.',
      'Experiments revealed two incredible tools: salmon sense Earth\'s magnetic pull to reach the right coastline, then follow the unique chemical smell of their home stream rocks and plants.'
    ],
    wordBank: [
      { en: 'currents', he: 'זרמים' },
      { en: 'fry', he: 'דגיגים צעירים' },
      { en: 'hatched', he: 'בקע' },
      { en: 'magnetic pull', he: 'משיכה מגנטית' }
    ],
    questions: [
      {
        id: 'q_285_1',
        promptEn: 'Where do young salmon go to grow strong after hatching in freshwater streams?',
        options: [
          'Deep mountain lakes.',
          'Out into the open ocean.',
          'Warm desert rivers.',
          'Shallow muddy ponds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהסלמונים הצעירים שוחים אל האוקיינוס הפתוח כדי לגדול.'
      },
      {
        id: 'q_285_2',
        promptEn: 'Which two natural tools guide adult salmon back to their exact birth stream?',
        options: [
          'Bright starlight and tall pine trees.',
          'Earth\'s magnetic pull and the unique smell of their home stream.',
          'Underwater whale songs and sea currents.',
          'Warm water temperatures and moon phases.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מוסבר שהסלמונים נעזרים בשדה המגנטי של כדור הארץ ובהרכב הריח הכימי הייחודי של נחל הבית.'
      },
      {
        id: 'q_285_3',
        promptEn: 'How many years do salmon typically spend out in the ocean before returning?',
        options: [
          'Six months.',
          'Three or four years.',
          'Ten years.',
          'Just one winter.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שאחרי שלוש או ארבע שנים כמעט כל סלמון חוזר לנחל המדויק שבו בקע.'
      }
    ]
  },
  {
    id: 'story_286',
    titleHe: 'סוד המפתחות במבוך הפרדס',
    instructionHe: 'קרא על יום המשפחה במושב וענה.',
    categoryHe: 'משפחה וטיולים',
    level: 'BASIC',
    sentences: [
      'During the winter citrus festival at Moshav Be\'erotayim, families wandered through rows of sweet-smelling orange and pomelo trees.',
      'Beside the wooden barn, organizers set up a friendly "Citrus Maze" marked with colored ribbons between sunny orchard rows.',
      'Every child received a stamped cardboard map showing three wooden stamp boxes hidden among the leafy branches.',
      'Little sister Lihi spotted the bright orange box tucked behind a blooming lemon tree before anyone else in her group.',
      'Pressing all three stamps onto her map earned Lihi a fresh glass of cold-pressed tangerine juice straight from the orchard.'
    ],
    wordBank: [
      { en: 'citrus', he: 'פירות הדר' },
      { en: 'pomelo', he: 'פומלה' },
      { en: 'blooming', he: 'פורח' },
      { en: 'tangerine', he: 'קלמנטינה / מנדרינה' }
    ],
    questions: [
      {
        id: 'q_286_1',
        promptEn: 'What marked the paths of the Citrus Maze in the orchard?',
        options: [
          'Tall brick walls.',
          'Colored ribbons between orchard rows.',
          'Wooden fences with locks.',
          'Piles of orange peels.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמבוך סומן בעזרת סרטים צבעוניים בין שורות הפרדס.'
      },
      {
        id: 'q_286_2',
        promptEn: 'How many hidden wooden stamp boxes did children look for?',
        options: [
          'Two boxes.',
          'Three boxes.',
          'Five boxes.',
          'Six boxes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 4],
        explanationHe: 'במשפטים 3 ו-5 מצוין שהילדים חיפשו שלוש תיבות חותמות.'
      },
      {
        id: 'q_286_3',
        promptEn: 'What prize did Lihi receive after collecting all three stamps?',
        options: [
          'A basket of yellow lemons.',
          'A fresh glass of cold-pressed tangerine juice.',
          'A cardboard sun hat.',
          'A small orange sapling.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שליהי קיבלה כוס מיץ קלמנטינות סחוט קר מהפרדס.'
      }
    ]
  },
  {
    id: 'story_287',
    titleHe: 'מדוע סרגלי קרטון מתכופפים פחות כשהם מקופלים?',
    instructionHe: 'קרא על כוח המבנה בגלי קרטון וענה.',
    categoryHe: 'מדע והנדסה',
    level: 'INTERMEDIATE',
    sentences: [
      'Hold a single flat sheet of thin cardboard out horizontally by one corner, and it immediately flops downward under its own light weight.',
      'Now fold that exact same sheet back and forth like a paper accordion—and suddenly it can hold a heavy porcelain coffee mug without bending!',
      'This simple stiffness trick, called corrugation, explains why delivery boxes stay light enough to carry while protecting heavy appliances.',
      'Look closely at the torn edge of any shipping box, and you will spy a wavy S-shaped middle paper sheet glued between two flat outer skins.',
      'Those repeating arches carry weight downward and sideways along every fold, making airy paper triangles remarkably strong.'
    ],
    wordBank: [
      { en: 'horizontally', he: 'באופן אופקי' },
      { en: 'flops', he: 'נשמט / נופל ברפיון' },
      { en: 'corrugation', he: 'קיפול גלי (קרטון גלי)' },
      { en: 'arches', he: 'קשתות' }
    ],
    questions: [
      {
        id: 'q_287_1',
        promptEn: 'What simple change lets a thin sheet of cardboard support a heavy mug?',
        options: [
          'Soaking it in cold glue.',
          'Folding it back and forth like a paper accordion.',
          'Cutting small circles along the middle.',
          'Painting both sides black.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שקיפול הדף הלוך ושוב כמו אקורדיון מאפשר לו להחזיק ספל כבד בלי להתכופף.'
      },
      {
        id: 'q_287_2',
        promptEn: 'What sits inside the edge of a regular cardboard delivery box?',
        options: [
          'Thin aluminum wires.',
          'A wavy S-shaped middle layer glued between two flat sheets.',
          'Tiny foam balls.',
          'Wood dust pressed tightly.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שיש שכבת נייר גלית בצורת S המודבקת בין שתי שכבות שטוחות.'
      },
      {
        id: 'q_287_3',
        promptEn: 'Why do engineers use corrugation for shipping boxes?',
        options: [
          'It keeps boxes waterproof during storms.',
          'It makes boxes both very light and strong enough for heavy items.',
          'It lets boxes fold into tiny envelopes.',
          'It keeps mice away from tape.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 4],
        explanationHe: 'במשפטים 3 ו-5 מוסבר שהקרטון הגלי קל מאוד לנשיאה אך חזק במיוחד הודות לקשתות הפנימיות.'
      }
    ]
  },
  {
    id: 'story_288',
    titleHe: 'סיפור החשמל הקטן של גלגל האופניים',
    instructionHe: 'קרא על פנס הדינמו הירוק וענה.',
    categoryHe: 'טכנולוגיה וקיימות',
    level: 'BASIC',
    sentences: [
      'When autumn brings early five-o\'clock darkness, riding a bicycle home from judo practice requires bright front and rear lights.',
      'Sixth grader Yuval got tired of batteries dying suddenly right in the middle of dark neighborhood streets.',
      'With help from her older brother, Yuval bolted a small silver bicycle dynamo beside her front wheel hub.',
      'As the rubber tire spins forward, it turns a tiny magnet inside copper wire—generating clean electrical energy straight from Yuval\'s own pedaling!',
      'The brighter Yuval pedals, the steadier her headlight shines—with zero dead batteries ever thrown into trash bins.'
    ],
    wordBank: [
      { en: 'bolted', he: 'חיבר בברגים' },
      { en: 'hub', he: 'ציר הגלגל' },
      { en: 'copper wire', he: 'חוט נחושת' },
      { en: 'pedaling', he: 'דיווש' }
    ],
    questions: [
      {
        id: 'q_288_1',
        promptEn: 'What problem did Yuval have with her old bicycle lights?',
        options: [
          'They fell off on bumpy sidewalks.',
          'Their batteries died suddenly on dark streets.',
          'They shone too brightly for cars.',
          'Rain melted the plastic switches.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהסוללות נגמרו פתאום באמצע רחובות חשוכים.'
      },
      {
        id: 'q_288_2',
        promptEn: 'What powers Yuval\'s new bicycle dynamo headlight?',
        options: [
          'Solar panels on her helmet.',
          'Her own pedaling spinning a tiny magnet inside copper wire.',
          'Rechargeable phone power banks.',
          'Wind blowing past the handlebars.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שסיבוב הגלגל מסובב מגנט קטן בתוך סליל נחושת ומייצר חשמל מהדיווש שלה.'
      },
      {
        id: 'q_288_3',
        promptEn: 'What is one environmental benefit of using a bicycle dynamo?',
        options: [
          'It recycles old rubber tires.',
          'Zero dead batteries are thrown into the trash.',
          'It slows traffic down near parks.',
          'It cleans copper coins.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שאין יותר סוללות מתות שנזרקות לפח.'
      }
    ]
  },
  {
    id: 'story_289',
    titleHe: 'מדוע לעטלפים, דולפינים ועופות ים יש שמות לפי צלילים?',
    instructionHe: 'קרא על הדרך שבה דולפינים מזהים זה את זה וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'ADVANCED',
    sentences: [
      'Humans greet friends across crowded rooms by calling out personal names like "Maya" or "Daniel."',
      'Surprisingly, wild bottlenose dolphins living along sunny ocean coasts invent their own personal acoustic names too!',
      'Within the first few months of life, every baby dolphin experiments with rising and falling squeaks until it picks a unique "signature whistle" unlike any pod mate.',
      'Marine scientists recording underwater microphones discovered that dolphins actually copy another dolphin\'s specific whistle when calling out to that individual friend across murky water.',
      'Even twenty years after two dolphins get separated in different aquariums or seas, each dolphin still recognizes the familiar signature whistle of its childhood companion!'
    ],
    wordBank: [
      { en: 'acoustic', he: 'קולי / אקוסטי' },
      { en: 'signature whistle', he: 'שריקת זיהוי אישית' },
      { en: 'pod', he: 'להקת דולפינים' },
      { en: 'murky', he: 'עכור' },
      { en: 'companion', he: 'חבר / בן לוויה' }
    ],
    questions: [
      {
        id: 'q_289_1',
        promptEn: 'When does a baby dolphin choose its unique signature whistle?',
        options: [
          'Right before its first winter migration.',
          'During its first few months of life.',
          'After turning five years old.',
          'Only after leaving its mother\'s pod.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שבחודשי החיים הראשונים כל גור דולפין ממציא לעצמו שריקת זיהוי ייחודית.'
      },
      {
        id: 'q_289_2',
        promptEn: 'How does one dolphin call a specific friend across murky water?',
        options: [
          'By slapping its tail three times.',
          'By copying that friend\'s unique signature whistle.',
          'By blowing silvery bubbles upward.',
          'By swimming in tight circles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שדולפינים מחקים את השריקה האישית של חברם כדי לקרוא לו.'
      },
      {
        id: 'q_289_3',
        promptEn: 'How long can dolphins remember a companion\'s signature whistle?',
        options: [
          'For several weeks.',
          'Up to one year.',
          'Even after twenty years apart.',
          'Only while swimming together.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שאפילו לאחר עשרים שנות פרידה דולפינים עדיין מזהים את השריקה של חבר ילדות.'
      }
    ]
  },
  {
    id: 'story_290',
    titleHe: 'פינת הפיקניק על הגג הירוק',
    instructionHe: 'קרא על הגינה המפתיעה מעל סופרמרקט וענה.',
    categoryHe: 'עיר וקיימות',
    level: 'INTERMEDIATE',
    sentences: [
      'Walk past flat gray concrete roofs in crowded cities, and most rooftops look hot, empty, and useless under summer sun.',
      'Above one busy neighborhood supermarket in Tel Aviv, however, wide raised wooden beds burst with green basil, cherry tomatoes, and bright sunflowers!',
      'Green roof gardens act like giant natural umbrellas: dark wet soil and leafy plants absorb blazing sunlight that normally bakes concrete ceilings below.',
      'As a result, supermarket refrigerators downstairs use noticeably less electricity staying cool during August heatwaves.',
      'At the same time, crisp lettuce harvested just upstairs travels only one short elevator ride straight down to shoppers\' baskets—with zero delivery trucks needed.'
    ],
    wordBank: [
      { en: 'concrete', he: 'בטון' },
      { en: 'blazing', he: 'לוהט / יוקד' },
      { en: 'heatwaves', he: 'גלי חום' },
      { en: 'harvested', he: 'נקצר / נקטף' }
    ],
    questions: [
      {
        id: 'q_290_1',
        promptEn: 'How do green roof gardens help keep buildings cooler downstairs?',
        options: [
          'Cold water pipes drip across ceilings.',
          'Soil and leafy plants absorb blazing sunlight instead of bare concrete.',
          'Tall walls block warm sea winds.',
          'Fans blow garden air through vents.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהאדמה והצמחים סופגים את השמש הלוהטת במקום גג הבטון, ולכן המבנה למטה מתקרר וחוסך חשמל.'
      },
      {
        id: 'q_290_2',
        promptEn: 'How does lettuce grown on the roof reach supermarket shelves?',
        options: [
          'By refrigerated delivery vans.',
          'By taking one short elevator ride straight downstairs.',
          'Via special conveyor belts outside.',
          'Shoppers climb stairs to pick it.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהחסה יורדת ישר למדפים בנסיעת מעלית קצרה ללא משאיות הובלה.'
      },
      {
        id: 'q_290_3',
        promptEn: 'What crops grow inside the supermarket\'s raised wooden roof beds?',
        options: [
          'Wheat and tall corn.',
          'Basil, cherry tomatoes, sunflowers, and lettuce.',
          'Apple and pear trees.',
          'Potatoes and onions.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 מוזכרים בזיליקום, עגבניות שרי, חמניות וחסה.'
      }
    ]
  },
  {
    id: 'story_291',
    titleHe: 'כרטיס הקולנוע המיוחד של השבת',
    instructionHe: 'קרא על מועדון הסרטים במתנ״ס וענה.',
    categoryHe: 'תרבות וחברה',
    level: 'BASIC',
    sentences: [
      'Every second Saturday morning, our community center auditorium turns into a cheerful "Subtitled Cinema" for kids learning English.',
      'Admission costs nothing—just bring a smile and a water bottle instead of noisy popcorn bags.',
      'We watch animated family adventures spoken in clear English while large yellow Hebrew subtitles appear neatly across the bottom of the screen.',
      'Hearing real actors speak fast English while reading familiar Hebrew phrases helps kids pick up dozens of everyday expressions effortlessly.',
      'After the credits roll, everyone votes with raised hands on next month\'s movie pick.'
    ],
    wordBank: [
      { en: 'auditorium', he: 'אולם' },
      { en: 'subtitled', he: 'עם כתוביות' },
      { en: 'admission', he: 'כניסה' },
      { en: 'effortlessly', he: 'ללא מאמץ' }
    ],
    questions: [
      {
        id: 'q_291_1',
        promptEn: 'What is the ticket price for the Saturday Subtitled Cinema?',
        options: [
          'Ten shekels.',
          'It costs nothing—it is free.',
          'Five shekels with a student card.',
          'One empty bottle for recycling.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהכניסה אינה עולה כסף כלל.'
      },
      {
        id: 'q_291_2',
        promptEn: 'How does watching English movies with Hebrew subtitles help students?',
        options: [
          'It teaches them how to write fast.',
          'Hearing spoken English alongside Hebrew subtitles helps them pick up everyday expressions.',
          'It prepares them to act on stage.',
          'It improves reading speed in music.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר ששמיעת הדיבור באנגלית לצד הכתוביות בעברית עוזרת לקלוט ביטויים יום-יומיים בקלות.'
      },
      {
        id: 'q_291_3',
        promptEn: 'How do kids choose the movie for the following month?',
        options: [
          'The teacher picks silently.',
          'Everyone votes by raising hands after the credits.',
          'They draw movie titles from a hat.',
          'They vote on a school website.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון כתוב שבסיום הסרט כולם מצביעים בהרמת יד על הסרט הבא.'
      }
    ]
  },
  {
    id: 'story_292',
    titleHe: 'מדוע לעטלפי פירות יש עיניים גדולות וברורות?',
    instructionHe: 'קרא על ההבדל בין שני סוגי עטלפים בטבע וענה.',
    categoryHe: 'בעלי חיים וטבע',
    level: 'INTERMEDIATE',
    sentences: [
      'If you picture every bat as tiny, nearly blind, and navigating solely by sound echoes, you have not met an Israeli Egyptian fruit bat!',
      'Unlike tiny insect-hunting microbats that chase fast moths in pitch darkness, large fruit bats feast on sweet figs, dates, and ripe mangoes.',
      'Because fig trees stay completely still without flying around, fruit bats do not need sharp sound sonar to hunt their dinner.',
      'Instead, fruit bats rely on huge glossy dark eyes and a keen dog-like sense of smell to spot fragrant orchard trees under faint starlight.',
      'By carrying soft fruit seeds away in flight and dropping them miles from the parent tree, fruit bats silently plant new wild trees across valleys.'
    ],
    wordBank: [
      { en: 'solely', he: 'בלבד' },
      { en: 'feast on', he: 'זוללים / ניזונים מ-' },
      { en: 'glossy', he: 'מבריק' },
      { en: 'fragrant', he: 'ריחני' }
    ],
    questions: [
      {
        id: 'q_292_1',
        promptEn: 'Why don\'t fruit bats need sharp sound sonar like insect-eating bats?',
        options: [
          'Fruit bats only fly at noon.',
          'Fruit trees stay still instead of flying around like moths.',
          'They follow bright streetlights.',
          'Their ears are too small for sound.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מוסבר שעצי תאנה נשארים במקום ואינם עפים כמו עשים, ולכן עטלפי הפירות אינם זקוקים לסונאר קול חד.'
      },
      {
        id: 'q_292_2',
        promptEn: 'Which two senses do fruit bats mainly use to find ripe figs and dates?',
        options: [
          'Touch and taste.',
          'Large dark eyes and a strong sense of smell.',
          'Hearing and magnetic compasses.',
          'Wing vibrations and whisker hairs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שעטלפי הפירות מסתמכים על עיניים גדולות ועל חוש ריח חד הדומה לשל כלב.'
      },
      {
        id: 'q_292_3',
        promptEn: 'How do fruit bats help wild valleys grow more trees?',
        options: [
          'They carry seeds away in flight and drop them far from parent trees.',
          'They water young roots with morning dew.',
          'They prune old dry branches.',
          'They chase tree-eating insects away.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שהם מפיצים זרעי פירות למרחקים ושותלים כך עצים חדשים.'
      }
    ]
  },
  {
    id: 'story_293',
    titleHe: 'מד-הצל של חצר הגן',
    instructionHe: 'קרא על הניסוי הפשוט עם גיר על המדרכה וענה.',
    categoryHe: 'מדע וגאוגרפיה',
    level: 'BASIC',
    sentences: [
      'On a bright sunny Monday morning, fourth-grade teacher Revital walked her class outside holding a wooden broomstick and white sidewalk chalk.',
      'Standing the broomstick upright inside a heavy bucket of sand, she asked Nadav to trace the exact tip of the stick\'s dark shadow at nine o\'clock.',
      'Two hours later at eleven, the class stepped outside again—and gasped because the shadow had grown noticeably shorter and shifted across the pavement!',
      'By two in the afternoon, the shadow stretched long once more, yet pointed toward the opposite side of the yard.',
      'Tracing chalk lines helped everyone see with their own eyes how Earth spins smoothly under the stationary Sun all day long.'
    ],
    wordBank: [
      { en: 'upright', he: 'זקוף / ישר' },
      { en: 'trace', he: 'לסמן קו מתאר' },
      { en: 'gasped', he: 'נשמו בהפתעה' },
      { en: 'stationary', he: 'ניצב במקום (לא זז)' }
    ],
    questions: [
      {
        id: 'q_293_1',
        promptEn: 'What happened to the broomstick\'s shadow between nine and eleven in the morning?',
        options: [
          'It disappeared completely.',
          'It became shorter and shifted across the pavement.',
          'It doubled in length.',
          'It turned bright blue.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שבשעה אחת-עשרה הצל התקצר בבירור וזז על המדרכה.'
      },
      {
        id: 'q_293_2',
        promptEn: 'How did the class keep the wooden broomstick standing upright?',
        options: [
          'They tied it to a fence.',
          'They stood it inside a heavy bucket of sand.',
          'Two students held turns holding it.',
          'They leaned it on a tree.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שהעמידו את המטאטא זקוף בתוך דלי כבד של חול.'
      },
      {
        id: 'q_293_3',
        promptEn: 'What scientific idea did the chalk shadow experiment show?',
        options: [
          'How clouds change afternoon heat.',
          'How Earth spins smoothly during the day relative to the Sun.',
          'Why chalk washes off during winter.',
          'How wind bends wooden sticks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שסימון הצל בגיר הראה לכיתה כיצד כדור הארץ מסתובב מול השמש לאורך היום.'
      }
    ]
  },
  {
    id: 'story_294',
    titleHe: 'מדוע ספינות חיל הים של קדמונים ניווטו לפי גלים?',
    instructionHe: 'קרא על מפות המקלות המופלאות באוקיינוס השקט וענה.',
    categoryHe: 'היסטוריה וניווט',
    level: 'ADVANCED',
    sentences: [
      'Long before magnetic compasses reached the South Pacific, Micronesian navigators sailed wooden outrigger canoes safely across thousands of miles of open ocean.',
      'Without paper maps or GPS screens, young apprentices studied fragile lattice charts woven from thin coconut leaf ribs and small white cowrie shells.',
      'Each white seashell marked a tiny green island, while curved bent coconut sticks showed not roads—but predictable ocean wave patterns!',
      'When steady ocean swells strike a distant coral island, waves bounce and bend around it like ripples hitting a rock in a calm pond.',
      'By lying flat in the wooden canoe hull to feel subtle wave rhythms rocking the boat, master navigators could sense unseen islands thirty miles away!'
    ],
    wordBank: [
      { en: 'apprentices', he: 'שוליות / מתלמדים' },
      { en: 'lattice', he: 'סריג / שתי וערב' },
      { en: 'swells', he: 'גלי ים ארוכים' },
      { en: 'subtle', he: 'עדין / שקשה להבחין בו' }
    ],
    questions: [
      {
        id: 'q_294_1',
        promptEn: 'What materials were Micronesian stick charts made from?',
        options: [
          'Carved whale bones and leather.',
          'Coconut leaf ribs and small white cowrie shells.',
          'Bamboo strips and red clay.',
          'Woven grass and tree bark.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שהמפות נשזרו מעורקי עלי קוקוס דקים ומקונכיות לבנות קטנות.'
      },
      {
        id: 'q_294_2',
        promptEn: 'What did the curved bent sticks on those charts represent?',
        options: [
          'Wind storms in winter.',
          'Ocean wave patterns bending around islands.',
          'Paths of migrating sea turtles.',
          'Deep underwater volcanoes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2, 3],
        explanationHe: 'במשפטים 3–4 מוסבר שהמקלות המעוגלים ייצגו דפוסי גלים קבועים שנשברים ומתעקמים סביב איים.'
      },
      {
        id: 'q_294_3',
        promptEn: 'How did navigators sense hidden islands thirty miles away during a voyage?',
        options: [
          'By watching seabirds fly straight east.',
          'By lying flat inside the canoe to feel subtle wave rhythms rocking the hull.',
          'By tasting seawater salt levels.',
          'By holding wet fingers in the air.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהנווטים שכבו בתחתית הקאנו והרגישו את תנודות הגלים העדינות על גוף הסירה.'
      }
    ]
  },
  {
    id: 'story_295',
    titleHe: 'מדוע כדורסלנים משפשפים סוליות על שטיח רטוב?',
    instructionHe: 'קרא על החיכוך באולם הכדורסל וענה.',
    categoryHe: 'ספורט ופיזיקה',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch any professional basketball game closely during a timeout, and you will see tall players stepping onto a sticky mat beside the coach\'s bench.',
      'Even inside gleaming clean indoor arenas, tiny unseen clouds of dust quickly settle onto polished maple wood floors.',
      'As rubber sneaker soles collect fine floor dust, they start sliding like icy skates instead of gripping sharply during sudden turns.',
      'Stepping onto that damp or sticky cleaning pad peels dust instantly off the rubber tread grooves.',
      'Restoring crisp shoe-to-floor friction lets players pivot, brake, and jump safely—preventing dangerous slips during fast plays.'
    ],
    wordBank: [
      { en: 'gleaming', he: 'מבריק' },
      { en: 'polished', he: 'ממורק / מצוחצח' },
      { en: 'friction', he: 'חיכוך' },
      { en: 'pivot', he: 'להסתובב על ציר (פיבוט)' }
    ],
    questions: [
      {
        id: 'q_295_1',
        promptEn: 'Why do basketball sneakers get slippery during an indoor game?',
        options: [
          'Polished floors melt rubber slightly.',
          'Fine floor dust sticks to the rubber soles.',
          'Sweat cools the basketball court.',
          'Socks stretch inside shoes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שאבק דק מצטבר על הפרקט ונדבק לסוליות הגומי, מה שהופך אותן לחלקלקות.'
      },
      {
        id: 'q_295_2',
        promptEn: 'What does stepping onto the sticky mat beside the bench do?',
        options: [
          'It polishes the sneaker laces.',
          'It peels dust off the soles to restore strong floor friction.',
          'It weighs each player automatically.',
          'It dries wet cotton socks.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3, 4],
        explanationHe: 'במשפטים 4–5 מוסבר שהמשטח הדביק מסיר את האבק ומחזיר את החיכוך הבטוח עם הרצפה.'
      },
      {
        id: 'q_295_3',
        promptEn: 'What kind of wood are indoor basketball floors typically made from?',
        options: [
          'Pine.',
          'Oak.',
          'Polished maple.',
          'Dark walnut.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שמגרשי האולמות עשויים מעץ מייפל (אדר) מלוטש.'
      }
    ]
  },
  {
    id: 'story_296',
    titleHe: 'כלי הנחושת של הדוד דוד',
    instructionHe: 'קרא על הביקור בסדנת הפיסול ביפו וענה.',
    categoryHe: 'אמנות ותרבות',
    level: 'BASIC',
    sentences: [
      'Inside a narrow stone alley in Old Jaffa, Uncle David shapes shiny bowls, lanterns, and little fish sculptures out of thin reddish copper sheets.',
      'Unlike clay that bends softly under wet fingers, copper must be tapped gently hundreds of times with rounded wooden hammers.',
      'During school vacation, eleven-year-old Ilai spent an afternoon wearing safety goggles beside David\'s wide oak workbench.',
      'David showed Ilai how tracing leaf veins slowly from the back raised crisp three-dimensional patterns onto the shiny front.',
      'Before heading home, Ilai proudly polished his very own tiny copper bookmark shaped like an olive leaf.'
    ],
    wordBank: [
      { en: 'copper', he: 'נחושת' },
      { en: 'goggles', he: 'משקפי מגן' },
      { en: 'three-dimensional', he: 'תלת-ממדי' },
      { en: 'bookmark', he: 'סימנייה' }
    ],
    questions: [
      {
        id: 'q_296_1',
        promptEn: 'Where is Uncle David\'s sculpture workshop located?',
        options: [
          'Inside a Jerusalem market.',
          'In a narrow stone alley in Old Jaffa.',
          'Near the Haifa port.',
          'In a northern kibbutz.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שהסדנה נמצאת בסמטת אבן צרה ביפו העתיקה.'
      },
      {
        id: 'q_296_2',
        promptEn: 'What tool did Uncle David use to shape thin copper sheets?',
        options: [
          'Electric saws.',
          'Rounded wooden hammers.',
          'Heavy iron tongs.',
          'Hot pottery ovens.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שמעצבים את הנחושת במאות נקישות עדינות בפטישי עץ מעוגלים.'
      },
      {
        id: 'q_296_3',
        promptEn: 'What copper object did Ilai make and take home?',
        options: [
          'A shiny lantern.',
          'A tiny bookmark shaped like an olive leaf.',
          'A small fish bowl.',
          'A keyring.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שעילי הכין סימנייה מנחושת בצורת עלה זית.'
      }
    ]
  },
  {
    id: 'story_297',
    titleHe: 'מדוע ליונקי הים יש שכבת שומן ולא פרווה עבה?',
    instructionHe: 'קרא על לווייתנים במים קפואים וענה.',
    categoryHe: 'ים ובעלי חיים',
    level: 'INTERMEDIATE',
    sentences: [
      'Polar bears and Arctic foxes survive freezing winter winds thanks to thick fluffy fur trapping warm air next to their skin.',
      'Dive deep into icy ocean waters around Antarctica, however, and you will notice giant whales and dolphins have smooth, completely hairless skin.',
      'Why would heavy fur fail underwater during deep ocean dives?',
      'At extreme underwater pressure, air trapped inside fluffy fur gets squeezed flat instantly—leaving icy seawater touching the skin directly.',
      'Instead, whales grow a thick blanket of dense oily blubber right beneath their smooth skin, blocking freezing cold at any depth while keeping their shape sleek and fast.'
    ],
    wordBank: [
      { en: 'trapping', he: 'לוכד' },
      { en: 'hairless', he: 'חסר שיער / חלק' },
      { en: 'pressure', he: 'לחץ (מים)' },
      { en: 'blubber', he: 'שכבת שומן (בלווייתנים)' },
      { en: 'sleek', he: 'חלקלק ואווירודינמי' }
    ],
    questions: [
      {
        id: 'q_297_1',
        promptEn: 'How does thick fur keep polar bears warm on dry land?',
        options: [
          'By absorbing sunlight into white hairs.',
          'By trapping warm air close to the skin.',
          'By blocking snow from falling.',
          'By creating heat when bears run.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שפרווה עבה לוכדת אוויר חם צמוד לעור.'
      },
      {
        id: 'q_297_2',
        promptEn: 'Why wouldn\'t thick fur keep a whale warm during a deep ocean dive?',
        options: [
          'Heavy underwater pressure squeezes all trapped air out of fur.',
          'Salt water dissolves animal hair quickly.',
          'Fur makes swimming slower near reefs.',
          'Sharks pull fur off baby whales.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שלחץ המים במעמקים מועך מיד את האוויר הכלוא בפרווה.'
      },
      {
        id: 'q_297_3',
        promptEn: 'What keeps whales warm at any ocean depth while keeping them fast?',
        options: [
          'Double layers of rough scales.',
          'A thick blanket of dense blubber beneath smooth skin.',
          'Fast tail swimming every second.',
          'Thick mud collected on the seabed.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין ששכבה עבה של שומן (blubber) מתחת לעור החלק מבודדת מהקור ושומרת על מבנה חלק ומהיר.'
      }
    ]
  },
  {
    id: 'story_298',
    titleHe: 'מד-הזמן של פסטיבל החול',
    instructionHe: 'קרא על תחרות פיסול החול בחוף פלמחים וענה.',
    categoryHe: 'ספורט ויצירה',
    level: 'BASIC',
    sentences: [
      'Early Friday morning at Palmachim Beach, twenty family teams drew large chalk squares on damp sand beside the gentle waves.',
      'Rule number one was strict and simple: sculptors could use only ocean sand, seawater, wooden spoons, and buckets—no plastic glue or hidden sticks.',
      'Brothers Guy and Amit quickly learned that dry beach sand crumbles immediately unless mixed with just the right splash of seawater.',
      'Packing wet sand tightly layer by layer inside an upside-down bucket let them carve crisp castle stairs and a sleeping stone dragon.',
      'Even when afternoon waves crept closer toward sunset, everyone cheered watching the ocean gently smooth the sandy sculptures back into a clean beach.'
    ],
    wordBank: [
      { en: 'sculptors', he: 'פסלים' },
      { en: 'crumbles', he: 'מתפורר' },
      { en: 'layer by layer', he: 'שכבה אחר שכבה' },
      { en: 'crept', he: 'התקרבו בזחילה' }
    ],
    questions: [
      {
        id: 'q_298_1',
        promptEn: 'What materials were strictly forbidden in the sand sculpting contest?',
        options: [
          'Buckets and wooden spoons.',
          'Plastic glue and hidden sticks.',
          'Cold seawater.',
          'Seashells found on the beach.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 כתוב שדבק פלסטי או מקלות מוסתרים היו אסורים לחלוטין.'
      },
      {
        id: 'q_298_2',
        promptEn: 'What happened when Guy and Amit tried shaping dry beach sand?',
        options: [
          'It turned hard like concrete.',
          'It crumbled right away without water.',
          'Wind blew it into the ocean.',
          'It stuck to their spoons.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 מצוין שחול יבש מתפורר מיד אם לא מערבבים אותו עם כמות מתאימה של מי ים.'
      },
      {
        id: 'q_298_3',
        promptEn: 'What did the brothers carve out of their packed wet sand?',
        options: [
          'A giant sea turtle.',
          'Castle stairs and a sleeping dragon.',
          'A sailboat with tall masts.',
          'A lighthouse.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 נאמר שהם גילפו מדרגות טירה ודרקון ישן.'
      }
    ]
  },
  {
    id: 'story_299',
    titleHe: 'מדוע סולמות הברזל בתחנות חלל מצופים בקשתות בד?',
    instructionHe: 'קרא על כוח המשיכה באורביט וכיצד מתאמנים אסטרונאוטים וענה.',
    categoryHe: 'חלל ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Floating effortlessly like superheroes inside the International Space Station looks amazing on television—yet zero gravity quietly weakens astronauts\' bodies.',
      'Down on Earth, simply walking to the kitchen or climbing school stairs forces leg bones and heart muscles to push against gravity all day long.',
      'In weightless orbit, astronauts float everywhere with one fingertip, so leg muscles and bones begin losing strength within just a few weeks.',
      'To stay healthy for months in space, crew members must exercise two full hours every single day using special machines strapped tightly to the floor.',
      'Running on a space treadmill requires wearing sturdy elastic shoulder harnesses that pull astronauts down against the moving belt so they don\'t float into the ceiling!'
    ],
    wordBank: [
      { en: 'effortlessly', he: 'ללא כל מאמץ' },
      { en: 'weightless', he: 'חסר משקל' },
      { en: 'treadmill', he: 'הליכון ריצה' },
      { en: 'harnesses', he: 'רתמות' }
    ],
    questions: [
      {
        id: 'q_299_1',
        promptEn: 'Why do astronauts\' leg muscles and bones grow weaker in space?',
        options: [
          'Space food contains fewer vitamins.',
          'In zero gravity they float everywhere instead of working against gravity.',
          'Cabin air is cooler than Earth air.',
          'Shoes feel too heavy in orbit.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1, 2],
        explanationHe: 'במשפטים 1–3 מוסבר שבחוסר משקל האסטרונאוטים מרחפים בקלות והשרירים והעצמות אינם מתאמצים מול כוח הכבידה.'
      },
      {
        id: 'q_299_2',
        promptEn: 'How long must space station crew members exercise each day?',
        options: [
          'Thirty minutes.',
          'One hour.',
          'Two full hours.',
          'Four hours.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שחברי הצוות מתאמנים שעתיים מלאות בכל יום.'
      },
      {
        id: 'q_299_3',
        promptEn: 'Why do astronauts wear elastic shoulder harnesses on the space treadmill?',
        options: [
          'To measure heartbeats accurately.',
          'To pull them down against the belt so they don\'t float away.',
          'To keep headphones from falling off.',
          'To warm their shoulders.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהרתמות מושכות אותם כלפי המסילה כדי שלא ירחפו לתקרה.'
      }
    ]
  },
  {
    id: 'story_300',
    titleHe: 'סיפור השלטים בשביל ישראל',
    instructionHe: 'קרא על סימון השבילים הלאומי בישראל וענה.',
    categoryHe: 'טיולים בישראל',
    level: 'BASIC',
    sentences: [
      'Stretching more than a thousand kilometers from snowy Mount Hermon in the north down to sunny Eilat by the Red Sea, the Israel National Trail crosses forests, canyons, and deserts.',
      'To make sure hikers never lose their way among rocky hills, volunteers paint neat three-striped trail blazes directly onto stones and tree trunks.',
      'Each Israel National Trail mark uses three specific colors stacked side by side: white, blue, and bright orange.',
      'Orange always points toward Eilat in the south, blue points toward the north, and white marks the clear path forward.',
      'Spotting those three familiar stripes after climbing a steep canyon always brings a huge smile to tired hikers\' faces.'
    ],
    wordBank: [
      { en: 'canyons', he: 'קניונים (נחלים עמוקים)' },
      { en: 'trail blazes', he: 'סימוני שביל' },
      { en: 'stacked', he: 'מסודרים בצמוד' },
      { en: 'steep', he: 'תלול' }
    ],
    questions: [
      {
        id: 'q_300_1',
        promptEn: 'How long is the Israel National Trail from north to south?',
        options: [
          'Three hundred kilometers.',
          'About five hundred kilometers.',
          'More than a thousand kilometers.',
          'Two hundred kilometers.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב ששביל ישראל משתרע לאורך יותר מאלף קילומטרים.'
      },
      {
        id: 'q_300_2',
        promptEn: 'Which three colors appear on the Israel National Trail blaze?',
        options: [
          'Red, yellow, and green.',
          'White, blue, and bright orange.',
          'Black, white, and purple.',
          'Green, blue, and brown.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהסימון מורכב מהצבעים לבן, כחול וכתום בוהק.'
      },
      {
        id: 'q_300_3',
        promptEn: 'Which direction does the orange stripe on the trail marker point toward?',
        options: [
          'Mount Hermon in the north.',
          'Eilat in the south.',
          'The Mediterranean coast in the west.',
          'The Dead Sea in the east.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהפס הכתום פונה תמיד לכיוון אילת שבדרום.'
      }
    ]
  },
  {
    id: 'story_301',
    titleHe: 'מדוע ספינות קדומות צוידו בעוגני אבן עם חורים?',
    instructionHe: 'קרא על עוגנים עתיקים בים התיכון וענה.',
    categoryHe: 'היסטוריה וים',
    level: 'INTERMEDIATE',
    sentences: [
      'Today, heavy steel ship anchors hook into sandy ocean floors with sharp curved flukes.',
      'Three thousand years ago along the coasts of Caesarea and Dor, however, Phoenician sailors dropped giant carved stone anchors tied onto thick hemp ropes.',
      'Each triangular limestone block weighed over a hundred kilograms and had one round top hole for the main ship rope.',
      'Many stone anchors also had two smaller bottom holes where sailors hammered sharp wooden stakes sticking outward to grip soft seafloor sand.',
      'Divers exploring Israel\'s shallow Mediterranean coast still discover dozens of those ancient stone anchors resting peacefully near sunken harbors.'
    ],
    wordBank: [
      { en: 'anchors', he: 'עוגנים' },
      { en: 'hemp ropes', he: 'חבלי קנבוס' },
      { en: 'triangular', he: 'משולש' },
      { en: 'stakes', he: 'יתדות' }
    ],
    questions: [
      {
        id: 'q_301_1',
        promptEn: 'What material did Phoenician sailors use to make ship anchors three thousand years ago?',
        options: [
          'Cast iron.',
          'Carved limestone.',
          'Thick bronze bars.',
          'Heavy oak logs.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 כתוב שהפניקים השתמשו בעוגני אבן גיר מסותתת.'
      },
      {
        id: 'q_301_2',
        promptEn: 'Why did many ancient stone anchors have two smaller holes at the bottom?',
        options: [
          'To let water drain faster.',
          'For wooden stakes that gripped soft seafloor sand.',
          'To tie glowing lanterns at night.',
          'To carry extra food nets.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מוסבר שבחורים התחתונים נעצו יתדות עץ כדי להיאחז בחול הקרקעית.'
      },
      {
        id: 'q_301_3',
        promptEn: 'Where do modern divers still find these ancient stone anchors?',
        options: [
          'Inside the Sea of Galilee.',
          'Along Israel\'s shallow Mediterranean coast near Caesarea and Dor.',
          'At the bottom of the Red Sea.',
          'Inside desert riverbeds.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 4],
        explanationHe: 'במשפטים 2 ו-5 כתוב שצוללנים עדיין מוצאים אותם לאורך חוף הים התיכון הרדוד של ישראל.'
      }
    ]
  },
  {
    id: 'story_302',
    titleHe: 'מד-הטוב של תיבת המחמאות',
    instructionHe: 'קרא על המסורת השבועית בכיתה ו׳ וענה.',
    categoryHe: 'ערכים ובית ספר',
    level: 'BASIC',
    sentences: [
      'Next to the whiteboard in Grade 6B sits a bright yellow shoebox wrapped in shiny star paper with a narrow mail slot cut across the lid.',
      'Teacher Hila calls it the "Kindness Box," and anyone in class may drop a small folded note inside anytime during the week.',
      'Instead of complaining about broken pencils, students write quick thank-you notes noticing helpful moments—like "Thanks Omer for sharing your eraser in math!"',
      'Every Friday during the final ten minutes before the bell, Hila shakes the box and reads five kind notes aloud to the whole room.',
      'Listening for your name—or watching a shy classmate grin brightly when their secret note is read—became the warmest part of Friday.'
    ],
    wordBank: [
      { en: 'mail slot', he: 'חריץ דואר' },
      { en: 'complaining', he: 'להתלונן' },
      { en: 'shook / shakes', he: 'מנערת' },
      { en: 'grin', he: 'חיוך רחב' }
    ],
    questions: [
      {
        id: 'q_302_1',
        promptEn: 'What kind of notes do students put inside the yellow Kindness Box?',
        options: [
          'Homework reminders.',
          'Thank-you notes noticing helpful moments from classmates.',
          'Questions about next week\'s English quiz.',
          'Suggestions for lunch menu changes.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: 'במשפט 3 כתוב שהתלמידים כותבים פתקי תודה קצרים המציינים רגעי עזרה של חברים.'
      },
      {
        id: 'q_302_2',
        promptEn: 'When does teacher Hila read five notes aloud to the class?',
        options: [
          'Every Sunday morning.',
          'Every Friday during the final ten minutes before the bell.',
          'Twice a month on Wednesdays.',
          'Right after every math test.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהילה קוראת חמישה פתקים בקול בכל יום שישי בעשר הדקות האחרונות.'
      },
      {
        id: 'q_302_3',
        promptEn: 'How did Hila make the Kindness Box?',
        options: [
          'From three old library books.',
          'From a yellow shoebox wrapped in star paper with a lid slot.',
          'Out of clear plastic bottles.',
          'From painted tin cans.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון מתוארת קופסת נעליים צהובה עטופה בנייר כוכבים עם חריץ במכסה.'
      }
    ]
  },
  {
    id: 'story_303',
    titleHe: 'מדוע לעטלפים, דבורים ונחשים יש לשון מיוחדת או חושים שונים?',
    instructionHe: 'קרא על הדרך שבה נחשים מריחים עם הלשון וענה.',
    categoryHe: 'בעלי חיים ומדע',
    level: 'INTERMEDIATE',
    sentences: [
      'Watch a wild garden snake glide quietly across dry summer grass, and you will see its thin pink forked tongue flick in and out every couple of seconds.',
      'Snakes do not stick out their tongues to make faces or taste dust; that rapid flicking is actually how they smell the world around them!',
      'Each quick flick gathers tiny invisible scent particles floating in the air and on warm stones.',
      'As the snake pulls its forked tongue back inside, both tips press against a special scent organ in the roof of its mouth.',
      'Having two separate tongue tips even acts like two nostrils—telling the snake right away whether a mouse ran left or right!'
    ],
    wordBank: [
      { en: 'forked', he: 'מפוצלת (לשניים)' },
      { en: 'flick', he: 'שליפה מהירה' },
      { en: 'particles', he: 'חלקיקים' },
      { en: 'nostrils', he: 'נחיריים' }
    ],
    questions: [
      {
        id: 'q_303_1',
        promptEn: 'Why does a snake flick its forked tongue in and out so often?',
        options: [
          'To cool down its hot mouth.',
          'To gather tiny scent particles and smell its surroundings.',
          'To scare large birds away.',
          'To brush sand off its nose.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: 'במשפטים 2–3 מוסבר ששליפת הלשון אוספת חלקיקי ריח זעירים וכך הנחש מריח את סביבתו.'
      },
      {
        id: 'q_303_2',
        promptEn: 'Where does the snake press its tongue tips after pulling them back inside?',
        options: [
          'Under its front teeth.',
          'Against a special scent organ in the roof of its mouth.',
          'Along its throat.',
          'Between its lips.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 מצוין שהקצוות נלחצים לאיבר ריח מיוחד בתקרת הפה.'
      },
      {
        id: 'q_303_3',
        promptEn: 'How does having a split, two-tipped tongue help the snake track prey?',
        options: [
          'It tells whether a scent is stronger to the left or the right.',
          'It grabs tiny beetles directly.',
          'It whistles softly in grass.',
          'It measures air wind speed.'
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר ששני הקצוות הנפרדים מגלים לנחש מיד אם עכבר רץ שמאלה או ימינה.'
      }
    ]
  },
  {
    id: 'story_304',
    titleHe: 'פינת המיחזור של המזרקים המשומשים לכלי נגינה',
    instructionHe: 'קרא על מקהלת הכנרים של הקהילה וענה.',
    categoryHe: 'מוזיקה והשראה',
    level: 'ADVANCED',
    sentences: [
      'Outside a dusty town in Paraguay, local trash collectors once unearthed crushed metal oil drums, wooden shipping crates, and bent silver forks from a huge landfill.',
      'Instead of seeing useless garbage, music teacher Favio Chavez imagined turning discarded neighborhood scrap into violins, cellos, and shining flutes!',
      'Working alongside a skilled carpenter, Favio crafted sturdy violins out of flattened oven baking trays, wooden salad bowls, and spare guitar strings.',
      'Soon dozens of local children formed the "Recycled Orchestra," practicing classical melodies every afternoon on homemade instruments.',
      'Today, the Recycled Orchestra performs inside famous concert halls worldwide—proving creativity and dedication can turn forgotten scrap into unforgettable music.'
    ],
    wordBank: [
      { en: 'landfill', he: 'מזבלה / אתר פסולת' },
      { en: 'discarded', he: 'זרוק / מושלך' },
      { en: 'crafted', he: 'יצר / עיצב' },
      { en: 'dedication', he: 'התמדה ומסירות' }
    ],
    questions: [
      {
        id: 'q_304_1',
        promptEn: 'Where did Favio Chavez and the carpenter find materials for their instruments?',
        options: [
          'In an old abandoned music store.',
          'From scrap items in a local landfill.',
          'Inside a city museum basement.',
          'From broken pianos at schools.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 1],
        explanationHe: 'במשפטים 1–2 כתוב שהם אספו גרוטאות ופסולת מאתר האשפה המקומי והפכו אותן לכלי נגינה.'
      },
      {
        id: 'q_304_2',
        promptEn: 'Which unexpected kitchen items helped make the violins?',
        options: [
          'Glass jars and rubber hoses.',
          'Flattened oven baking trays, wooden salad bowls, and bent forks.',
          'Plastic spoons and paper cups.',
          'Ceramic plates and copper kettles.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0, 2],
        explanationHe: 'במשפטים 1 ו-3 מוזכרים תבניות אפייה שטוחות, קערות סלט מעץ ומזלגות מכופפים.'
      },
      {
        id: 'q_304_3',
        promptEn: 'Where does the Recycled Orchestra perform today?',
        options: [
          'Only inside Favio\'s backyard.',
          'Inside famous concert halls all around the world.',
          'Exclusively on television studios.',
          'At small neighborhood train stations.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון מצוין שהתזמורת מופיעה כיום באולמות קונצרטים מפורסמים ברחבי העולם.'
      }
    ]
  },
  {
    id: 'story_305',
    titleHe: 'סיכום היום של מועדון הקריאה באנגלית',
    instructionHe: 'קרא על חגיגת סיום השנה בכיתה ו׳ וענה.',
    categoryHe: 'למידה וביטחון',
    level: 'BASIC',
    sentences: [
      'Back in September, reading even one short English paragraph made sixth grader Daniel nervous during class lessons.',
      'Instead of giving up, Daniel promised himself to read just one short five-sentence English story every evening before dinner.',
      'Whenever he met an unfamiliar word, he checked the helpful Hebrew translation beside the story and listened closely to how each word sounded.',
      'By June, Daniel had finished nearly three hundred short stories—building a rich vocabulary of everyday phrases without ever feeling overwhelmed.',
      'On the final day of school, Daniel volunteered proudly to read the opening English welcome speech on stage in front of every parent.'
    ],
    wordBank: [
      { en: 'paragraph', he: 'פסקה' },
      { en: 'unfamiliar', he: 'לא מוכר' },
      { en: 'vocabulary', he: 'אוצר מילים' },
      { en: 'overwhelmed', he: 'מוצף / מיואש' },
      { en: 'volunteered', he: 'התנדב' }
    ],
    questions: [
      {
        id: 'q_305_1',
        promptEn: 'How did Daniel feel about reading English back in September?',
        options: [
          'He found it far too easy.',
          'Even reading one short paragraph made him nervous.',
          'He only liked reading poetry.',
          'He preferred writing long essays.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: 'במשפט הראשון כתוב שבספטמבר אפילו קריאת פסקה קצרה באנגלית הלחיצה את דניאל.'
      },
      {
        id: 'q_305_2',
        promptEn: 'What daily habit did Daniel keep every evening before dinner?',
        options: [
          'Memorizing twenty dictionary pages.',
          'Reading one short five-sentence English story.',
          'Watching news broadcasts without subtitles.',
          'Copying English songs into a notebook.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: 'במשפט 2 מצוין שדניאל קרא סיפור קצר אחד בן חמישה משפטים בכל ערב לפני ארוחת הערב.'
      },
      {
        id: 'q_305_3',
        promptEn: 'What did Daniel volunteer to do on the final day of school?',
        options: [
          'Hand out diplomas.',
          'Read the opening English welcome speech on stage.',
          'Organize the library bookshelves.',
          'Lead the school choir.'
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [4],
        explanationHe: 'במשפט האחרון נאמר שדניאל התנדב בגאווה לקרוא את נאום הפתיחה באנגלית על הבמה.'
      },
      {
        id: 'q_305_4',
        promptEn: 'How many stories had Daniel finished by June?',
        options: [
          'About fifty stories.',
          'Roughly one hundred stories.',
          'Nearly three hundred short stories.',
          'Exactly thirty stories.'
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: 'במשפט 4 כתוב שעד יוני דניאל סיים כמעט שלוש מאות סיפורים קצרים.'
      }
    ]
  }
];
