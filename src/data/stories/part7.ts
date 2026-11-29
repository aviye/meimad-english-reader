import { Story } from '../../types/story';

/**
* STARTER level: very short, very easy stories (4 short sentences, 3 questions each).
*/
export const STORIES_PART_7: Story[] = [
  {
    id: 'story_306',
    titleHe: "החתול של דני",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חיות",
    level: 'STARTER',
    sentences: [
      'I have a cat.',
      'Her name is Mimi.',
      'Mimi is white and small.',
      'She likes milk.'
    ],
    wordBank: [
      { en: "cat", he: "חתול" },
      { en: "small", he: "קטן" },
      { en: "milk", he: "חלב" },
      { en: "likes", he: "אוהבת" }
    ],
    questions: [
      {
        id: 'q_306_1',
        promptEn: "What is the cat's name?",
        options: [
          "Dina",
          "Mimi",
          "Lili",
          "Momo"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהשם של החתולה הוא Mimi."
      },
      {
        id: 'q_306_2',
        promptEn: "What color is Mimi?",
        options: [
          "Black",
          "Brown",
          "White",
          "Green"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב ש-Mimi לבנה (white) וקטנה."
      },
      {
        id: 'q_306_3',
        promptEn: "What does Mimi like?",
        options: [
          "Fish",
          "Milk",
          "Bread",
          "Water"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שהיא אוהבת חלב (milk)."
      }
    ]
  },
  {
    id: 'story_307',
    titleHe: "המשפחה שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "משפחה",
    level: 'STARTER',
    sentences: [
      'I have a big family.',
      'I have a mom and a dad.',
      'I have two sisters.',
      'We eat dinner together.'
    ],
    wordBank: [
      { en: "family", he: "משפחה" },
      { en: "sisters", he: "אחיות" },
      { en: "dinner", he: "ארוחת ערב" },
      { en: "together", he: "ביחד" }
    ],
    questions: [
      {
        id: 'q_307_1',
        promptEn: "Who is in the family?",
        options: [
          "Only a dog",
          "Mom, dad and two sisters",
          "Only two brothers",
          "A teacher"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1, 2],
        explanationHe: "במשפטים 2–3 כתוב שיש אמא, אבא ושתי אחיות."
      },
      {
        id: 'q_307_2',
        promptEn: "How many sisters are there?",
        options: [
          "One",
          "Two",
          "Three",
          "Four"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב two sisters, כלומר שתי אחיות."
      },
      {
        id: 'q_307_3',
        promptEn: "What does the family do together?",
        options: [
          "Play soccer",
          "Go to school",
          "Eat dinner",
          "Sleep"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שהם אוכלים ארוחת ערב ביחד."
      }
    ]
  },
  {
    id: 'story_308',
    titleHe: "בבית הספר",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "בית ספר",
    level: 'STARTER',
    sentences: [
      'I go to school.',
      'My teacher is Dana.',
      'She reads a book.',
      'I like my class.'
    ],
    wordBank: [
      { en: "school", he: "בית ספר" },
      { en: "teacher", he: "מורה" },
      { en: "reads", he: "קוראת" },
      { en: "class", he: "כיתה" }
    ],
    questions: [
      {
        id: 'q_308_1',
        promptEn: "Where do I go?",
        options: [
          "To the park",
          "To school",
          "To the beach",
          "To the shop"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב I go to school, כלומר אני הולך לבית הספר."
      },
      {
        id: 'q_308_2',
        promptEn: "Who is Dana?",
        options: [
          "A doctor",
          "A friend",
          "The teacher",
          "A mom"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהמורה היא Dana."
      },
      {
        id: 'q_308_3',
        promptEn: "What does Dana read?",
        options: [
          "A book",
          "A letter",
          "A menu",
          "A map"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שהיא קוראת ספר (a book)."
      }
    ]
  },
  {
    id: 'story_309',
    titleHe: "הכדור האדום",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "משחקים",
    level: 'STARTER',
    sentences: [
      'I have a red ball.',
      'I play in the yard.',
      'I kick the ball to Tom.',
      'Tom laughs.'
    ],
    wordBank: [
      { en: "ball", he: "כדור" },
      { en: "yard", he: "חצר" },
      { en: "kick", he: "בועט" },
      { en: "laughs", he: "צוחק" }
    ],
    questions: [
      {
        id: 'q_309_1',
        promptEn: "What color is the ball?",
        options: [
          "Blue",
          "Yellow",
          "Red",
          "Green"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שהכדור אדום (red)."
      },
      {
        id: 'q_309_2',
        promptEn: "Where do I play?",
        options: [
          "In the yard",
          "In the kitchen",
          "At school",
          "On the bus"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני משחק בחצר (yard)."
      },
      {
        id: 'q_309_3',
        promptEn: "Who gets the ball?",
        options: [
          "Dana",
          "Mimi",
          "Tom",
          "Dad"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני בועט את הכדור אל Tom."
      }
    ]
  },
  {
    id: 'story_310',
    titleHe: "ארוחת הבוקר שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "אוכל",
    level: 'STARTER',
    sentences: [
      'I eat breakfast at seven.',
      'I eat bread and eggs.',
      'I drink orange juice.',
      'Then I go to school.'
    ],
    wordBank: [
      { en: "breakfast", he: "ארוחת בוקר" },
      { en: "eggs", he: "ביצים" },
      { en: "juice", he: "מיץ" },
      { en: "then", he: "אחר כך" }
    ],
    questions: [
      {
        id: 'q_310_1',
        promptEn: "When do I eat breakfast?",
        options: [
          "At six",
          "At seven",
          "At eight",
          "At nine"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאני אוכל ארוחת בוקר בשבע (seven)."
      },
      {
        id: 'q_310_2',
        promptEn: "What do I eat?",
        options: [
          "Bread and eggs",
          "Rice and fish",
          "Cake and ice cream",
          "Soup"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני אוכל לחם וביצים."
      },
      {
        id: 'q_310_3',
        promptEn: "What do I do after breakfast?",
        options: [
          "Sleep",
          "Go to school",
          "Play a game",
          "Watch TV"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שאחר כך אני הולך לבית הספר."
      }
    ]
  },
  {
    id: 'story_311',
    titleHe: "יום שמשי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "מזג אוויר",
    level: 'STARTER',
    sentences: [
      'Today is sunny.',
      'The sky is blue.',
      'I wear a hat.',
      'We go to the park.'
    ],
    wordBank: [
      { en: "sunny", he: "שמשי" },
      { en: "sky", he: "שמיים" },
      { en: "wear", he: "לובש" },
      { en: "hat", he: "כובע" }
    ],
    questions: [
      {
        id: 'q_311_1',
        promptEn: "How is the weather today?",
        options: [
          "Rainy",
          "Sunny",
          "Cold",
          "Snowy"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב Today is sunny, כלומר היום שמשי."
      },
      {
        id: 'q_311_2',
        promptEn: "What color is the sky?",
        options: [
          "Blue",
          "Grey",
          "Pink",
          "Red"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהשמיים כחולים (blue)."
      },
      {
        id: 'q_311_3',
        promptEn: "What do I wear?",
        options: [
          "A coat",
          "Boots",
          "A hat",
          "A scarf"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני לובש כובע (hat)."
      }
    ]
  },
  {
    id: 'story_312',
    titleHe: "הכלב בפארק",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חיות",
    level: 'STARTER',
    sentences: [
      'Max is a big dog.',
      'He runs in the park.',
      'He likes to jump.',
      'He is very happy.'
    ],
    wordBank: [
      { en: "dog", he: "כלב" },
      { en: "runs", he: "רץ" },
      { en: "jump", he: "לקפוץ" },
      { en: "happy", he: "שמח" }
    ],
    questions: [
      {
        id: 'q_312_1',
        promptEn: "Who is Max?",
        options: [
          "A cat",
          "A bird",
          "A dog",
          "A boy"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב ש-Max הוא כלב גדול."
      },
      {
        id: 'q_312_2',
        promptEn: "Where does Max run?",
        options: [
          "At school",
          "In the park",
          "In the house",
          "In the sea"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהוא רץ בפארק (park)."
      },
      {
        id: 'q_312_3',
        promptEn: "How is Max?",
        options: [
          "Sad",
          "Sleepy",
          "Angry",
          "Happy"
        ],
        correctIndex: 3,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שהוא שמח מאוד (very happy)."
      }
    ]
  },
  {
    id: 'story_313',
    titleHe: "החדר שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "בית",
    level: 'STARTER',
    sentences: [
      'This is my room.',
      'I have a small bed.',
      'I have a blue desk.',
      'I read on my bed.'
    ],
    wordBank: [
      { en: "room", he: "חדר" },
      { en: "bed", he: "מיטה" },
      { en: "desk", he: "שולחן כתיבה" },
      { en: "read", he: "לקרוא" }
    ],
    questions: [
      {
        id: 'q_313_1',
        promptEn: "What is small?",
        options: [
          "The bed",
          "The school",
          "The desk",
          "The door"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שיש לי מיטה קטנה (small bed)."
      },
      {
        id: 'q_313_2',
        promptEn: "What color is the desk?",
        options: [
          "Red",
          "Blue",
          "Brown",
          "White"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שהשולחן כחול (blue)."
      },
      {
        id: 'q_313_3',
        promptEn: "Where do I read?",
        options: [
          "At the table",
          "In the car",
          "On my bed",
          "In the yard"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שאני קורא על המיטה."
      }
    ]
  },
  {
    id: 'story_314',
    titleHe: "פירות בשוק",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "אוכל",
    level: 'STARTER',
    sentences: [
      'We go to the market.',
      'Mom buys apples.',
      'Dad buys a melon.',
      'I eat a banana.'
    ],
    wordBank: [
      { en: "market", he: "שוק" },
      { en: "buys", he: "קונה" },
      { en: "apples", he: "תפוחים" },
      { en: "banana", he: "בננה" }
    ],
    questions: [
      {
        id: 'q_314_1',
        promptEn: "Where do we go?",
        options: [
          "To the market",
          "To the zoo",
          "To the beach",
          "To school"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאנחנו הולכים לשוק (market)."
      },
      {
        id: 'q_314_2',
        promptEn: "Who buys apples?",
        options: [
          "Dad",
          "Mom",
          "I",
          "A teacher"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאמא קונה תפוחים."
      },
      {
        id: 'q_314_3',
        promptEn: "What do I eat?",
        options: [
          "A melon",
          "An apple",
          "A banana",
          "A pear"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שאני אוכל בננה (banana)."
      }
    ]
  },
  {
    id: 'story_315',
    titleHe: "האוטובוס",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "תחבורה",
    level: 'STARTER',
    sentences: [
      'The bus is yellow.',
      'It comes at eight.',
      'I sit by the window.',
      'I see many cars.'
    ],
    wordBank: [
      { en: "bus", he: "אוטובוס" },
      { en: "window", he: "חלון" },
      { en: "sit", he: "יושב" },
      { en: "cars", he: "מכוניות" }
    ],
    questions: [
      {
        id: 'q_315_1',
        promptEn: "What color is the bus?",
        options: [
          "Green",
          "Red",
          "Blue",
          "Yellow"
        ],
        correctIndex: 3,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שהאוטובוס צהוב (yellow)."
      },
      {
        id: 'q_315_2',
        promptEn: "When does the bus come?",
        options: [
          "At seven",
          "At eight",
          "At nine",
          "At ten"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהוא מגיע בשמונה (eight)."
      },
      {
        id: 'q_315_3',
        promptEn: "Where do I sit?",
        options: [
          "By the window",
          "By the door",
          "On the floor",
          "Next to the driver"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני יושב ליד החלון (window)."
      }
    ]
  },
  {
    id: 'story_316',
    titleHe: "יום ההולדת שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חגים ואירועים",
    level: 'STARTER',
    sentences: [
      'Today is my birthday.',
      'I am eight years old.',
      'I have a big cake.',
      'My friends sing a song.'
    ],
    wordBank: [
      { en: "birthday", he: "יום הולדת" },
      { en: "years old", he: "בן/בת (שנים)" },
      { en: "cake", he: "עוגה" },
      { en: "sing", he: "שרים" }
    ],
    questions: [
      {
        id: 'q_316_1',
        promptEn: "What day is it today?",
        options: [
          "My birthday",
          "A school day",
          "A rainy day",
          "A holiday"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב Today is my birthday, כלומר היום יום ההולדת שלי."
      },
      {
        id: 'q_316_2',
        promptEn: "How old am I?",
        options: [
          "Six",
          "Seven",
          "Eight",
          "Nine"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני בן שמונה (eight)."
      },
      {
        id: 'q_316_3',
        promptEn: "What do my friends do?",
        options: [
          "Sleep",
          "Sing a song",
          "Read a book",
          "Go home"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שהחברים שרים שיר (sing a song)."
      }
    ]
  },
  {
    id: 'story_317',
    titleHe: "יום גשום",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "מזג אוויר",
    level: 'STARTER',
    sentences: [
      'It is rainy today.',
      'I take an umbrella.',
      'I wear my boots.',
      'I jump in the water.'
    ],
    wordBank: [
      { en: "rainy", he: "גשום" },
      { en: "umbrella", he: "מטרייה" },
      { en: "boots", he: "מגפיים" },
      { en: "water", he: "מים" }
    ],
    questions: [
      {
        id: 'q_317_1',
        promptEn: "How is the weather?",
        options: [
          "Sunny",
          "Hot",
          "Rainy",
          "Windy"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב It is rainy, כלומר יורד גשם."
      },
      {
        id: 'q_317_2',
        promptEn: "What do I take?",
        options: [
          "A hat",
          "An umbrella",
          "A ball",
          "A bag"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני לוקח מטרייה (umbrella)."
      },
      {
        id: 'q_317_3',
        promptEn: "What do I wear?",
        options: [
          "Boots",
          "Sandals",
          "Gloves",
          "A T-shirt"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני נועל מגפיים (boots)."
      }
    ]
  },
  {
    id: 'story_318',
    titleHe: "בים",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "טבע",
    level: 'STARTER',
    sentences: [
      'We go to the beach.',
      'The sea is warm.',
      'I make a sand castle.',
      'Dad swims with me.'
    ],
    wordBank: [
      { en: "beach", he: "חוף" },
      { en: "sea", he: "ים" },
      { en: "warm", he: "חם (נעים)" },
      { en: "swims", he: "שוחה" }
    ],
    questions: [
      {
        id: 'q_318_1',
        promptEn: "Where do we go?",
        options: [
          "To the beach",
          "To the park",
          "To the shop",
          "To the farm"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאנחנו הולכים לחוף (beach)."
      },
      {
        id: 'q_318_2',
        promptEn: "How is the sea?",
        options: [
          "Cold",
          "Warm",
          "Dirty",
          "Empty"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהים חם (warm)."
      },
      {
        id: 'q_318_3',
        promptEn: "What do I make?",
        options: [
          "A boat",
          "A kite",
          "A sand castle",
          "A cake"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני בונה טירת חול (sand castle)."
      }
    ]
  },
  {
    id: 'story_319',
    titleHe: "החבר הכי טוב שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חברים",
    level: 'STARTER',
    sentences: [
      'My best friend is Noa.',
      'She has long hair.',
      'We sit together in class.',
      'We share our lunch.'
    ],
    wordBank: [
      { en: "friend", he: "חברה" },
      { en: "hair", he: "שיער" },
      { en: "share", he: "חולקים" },
      { en: "lunch", he: "ארוחת צהריים" }
    ],
    questions: [
      {
        id: 'q_319_1',
        promptEn: "Who is my best friend?",
        options: [
          "Dana",
          "Mimi",
          "Noa",
          "Tali"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שהחברה הכי טובה שלי היא Noa."
      },
      {
        id: 'q_319_2',
        promptEn: "What is true about Noa?",
        options: [
          "She has long hair",
          "She has a dog",
          "She is a teacher",
          "She is very tall"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שיש לה שיער ארוך (long hair)."
      },
      {
        id: 'q_319_3',
        promptEn: "What do we share?",
        options: [
          "Our books",
          "Our lunch",
          "Our bikes",
          "Our room"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שאנחנו חולקים את ארוחת הצהריים (lunch)."
      }
    ]
  },
  {
    id: 'story_320',
    titleHe: "הציפור הקטנה",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חיות",
    level: 'STARTER',
    sentences: [
      'I see a little bird.',
      'It is on a tree.',
      'The bird is yellow.',
      'It sings a song.'
    ],
    wordBank: [
      { en: "bird", he: "ציפור" },
      { en: "tree", he: "עץ" },
      { en: "yellow", he: "צהוב" },
      { en: "sings", he: "שרה" }
    ],
    questions: [
      {
        id: 'q_320_1',
        promptEn: "What do I see?",
        options: [
          "A cat",
          "A little bird",
          "A big dog",
          "A fish"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאני רואה ציפור קטנה (little bird)."
      },
      {
        id: 'q_320_2',
        promptEn: "Where is the bird?",
        options: [
          "On a house",
          "On a car",
          "On a tree",
          "On a table"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהציפור על עץ (tree)."
      },
      {
        id: 'q_320_3',
        promptEn: "What does the bird do?",
        options: [
          "It sings a song",
          "It eats bread",
          "It sleeps",
          "It runs"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שהציפור שרה שיר (sings a song)."
      }
    ]
  },
  {
    id: 'story_321',
    titleHe: "ערב פיצה",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "אוכל",
    level: 'STARTER',
    sentences: [
      'Friday is pizza night.',
      'Dad makes the pizza.',
      'I put cheese on it.',
      'We eat it all.'
    ],
    wordBank: [
      { en: "pizza", he: "פיצה" },
      { en: "cheese", he: "גבינה" },
      { en: "put", he: "שם" },
      { en: "all", he: "הכול" }
    ],
    questions: [
      {
        id: 'q_321_1',
        promptEn: "When is pizza night?",
        options: [
          "Monday",
          "Wednesday",
          "Friday",
          "Sunday"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב Friday is pizza night, כלומר ערב הפיצה הוא ביום שישי."
      },
      {
        id: 'q_321_2',
        promptEn: "Who makes the pizza?",
        options: [
          "Mom",
          "Dad",
          "Grandma",
          "A cook"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאבא מכין את הפיצה."
      },
      {
        id: 'q_321_3',
        promptEn: "What do I put on the pizza?",
        options: [
          "Cheese",
          "Eggs",
          "Apples",
          "Rice"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאני שם גבינה (cheese)."
      }
    ]
  },
  {
    id: 'story_322',
    titleHe: "האופניים שלי",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "משחקים",
    level: 'STARTER',
    sentences: [
      'I have a new bike.',
      'It is green.',
      'I ride it every day.',
      'I wear a helmet.'
    ],
    wordBank: [
      { en: "bike", he: "אופניים" },
      { en: "new", he: "חדש" },
      { en: "ride", he: "רוכב" },
      { en: "helmet", he: "קסדה" }
    ],
    questions: [
      {
        id: 'q_322_1',
        promptEn: "What is new?",
        options: [
          "My bike",
          "My bag",
          "My hat",
          "My shoes"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שיש לי אופניים חדשים (new bike)."
      },
      {
        id: 'q_322_2',
        promptEn: "What color is the bike?",
        options: [
          "Red",
          "Green",
          "Blue",
          "Black"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהאופניים ירוקים (green)."
      },
      {
        id: 'q_322_3',
        promptEn: "What do I wear when I ride?",
        options: [
          "A hat",
          "Glasses",
          "A scarf",
          "A helmet"
        ],
        correctIndex: 3,
        evidenceSentenceIndices: [3],
        explanationHe: "במשפט 4 כתוב שאני חובש קסדה (helmet)."
      }
    ]
  },
  {
    id: 'story_323',
    titleHe: "בגן החיות",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "חיות",
    level: 'STARTER',
    sentences: [
      'We visit the zoo.',
      'I see a tall giraffe.',
      'The monkey eats a banana.',
      'I like the zoo.'
    ],
    wordBank: [
      { en: "zoo", he: "גן חיות" },
      { en: "tall", he: "גבוה" },
      { en: "giraffe", he: "ג׳ירפה" },
      { en: "monkey", he: "קוף" }
    ],
    questions: [
      {
        id: 'q_323_1',
        promptEn: "Where do we go?",
        options: [
          "To the zoo",
          "To school",
          "To the beach",
          "To the market"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאנחנו מבקרים בגן החיות (zoo)."
      },
      {
        id: 'q_323_2',
        promptEn: "Which animal is tall?",
        options: [
          "The monkey",
          "The cat",
          "The giraffe",
          "The bird"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני רואה ג׳ירפה גבוהה (tall giraffe)."
      },
      {
        id: 'q_323_3',
        promptEn: "What does the monkey eat?",
        options: [
          "An apple",
          "A banana",
          "Bread",
          "A melon"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שהקוף אוכל בננה (banana)."
      }
    ]
  },
  {
    id: 'story_324',
    titleHe: "הבית של סבתא",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "משפחה",
    level: 'STARTER',
    sentences: [
      'I visit Grandma on Saturday.',
      'Her house is near the sea.',
      'She makes soup for me.',
      'I love Grandma.'
    ],
    wordBank: [
      { en: "Grandma", he: "סבתא" },
      { en: "visit", he: "מבקר" },
      { en: "near", he: "ליד" },
      { en: "soup", he: "מרק" }
    ],
    questions: [
      {
        id: 'q_324_1',
        promptEn: "When do I visit Grandma?",
        options: [
          "On Sunday",
          "On Friday",
          "On Monday",
          "On Saturday"
        ],
        correctIndex: 3,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שאני מבקר את סבתא בשבת (Saturday)."
      },
      {
        id: 'q_324_2',
        promptEn: "Where is Grandma's house?",
        options: [
          "Near the sea",
          "Near the school",
          "Near the zoo",
          "Near a farm"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שהבית שלה ליד הים (near the sea)."
      },
      {
        id: 'q_324_3',
        promptEn: "What does Grandma make?",
        options: [
          "Cake",
          "Soup",
          "Pizza",
          "Eggs"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שסבתא מכינה לי מרק (soup)."
      }
    ]
  },
  {
    id: 'story_325',
    titleHe: "לפני השינה",
    instructionHe: 'קרא את הסיפור הקצר וענה על השאלות.',
    categoryHe: "בית",
    level: 'STARTER',
    sentences: [
      'It is nine o\'clock.',
      'I brush my teeth.',
      'Mom reads me a story.',
      'I close my eyes.'
    ],
    wordBank: [
      { en: "teeth", he: "שיניים" },
      { en: "brush", he: "מצחצח" },
      { en: "story", he: "סיפור" },
      { en: "eyes", he: "עיניים" }
    ],
    questions: [
      {
        id: 'q_325_1',
        promptEn: "What time is it?",
        options: [
          "Seven o'clock",
          "Eight o'clock",
          "Nine o'clock",
          "Ten o'clock"
        ],
        correctIndex: 2,
        evidenceSentenceIndices: [0],
        explanationHe: "במשפט 1 כתוב שהשעה תשע (nine o'clock)."
      },
      {
        id: 'q_325_2',
        promptEn: "What do I brush?",
        options: [
          "My hair",
          "My teeth",
          "My shoes",
          "My bag"
        ],
        correctIndex: 1,
        evidenceSentenceIndices: [1],
        explanationHe: "במשפט 2 כתוב שאני מצחצח שיניים (teeth)."
      },
      {
        id: 'q_325_3',
        promptEn: "Who reads me a story?",
        options: [
          "Mom",
          "Dad",
          "My teacher",
          "My sister"
        ],
        correctIndex: 0,
        evidenceSentenceIndices: [2],
        explanationHe: "במשפט 3 כתוב שאמא קוראת לי סיפור."
      }
    ]
  }
];
