/**
 * Level 3 (harder) words, added in bulk. Format per line:
 * [group, 'english|hebrew;english|hebrew;...']. Hebrew meaning must be unique in its group.
 */
import type { WordSpec } from './words';

export const LEVEL3_SPECS: WordSpec[] = [
  ['animals', 'hedgehog|קיפוד;cheetah|ברדלס;rhinoceros|קרנף;ostrich|בת יענה;peacock|טווס;swan|ברבור;stork|חסידה;octopus|תמנון;jellyfish|מדוזה;lobster|לובסטר;scorpion|עקרב;beetle|חיפושית;caterpillar|זחל;beaver|בונה;chimpanzee|שימפנזה'],
  ['people', 'citizen|אזרח;president|נשיא;prisoner|אסיר;refugee|פליט;volunteer|מתנדב;audience|קהל;colleague|עמית לעבודה;rival|יריב;genius|גאון;orphan|יתום'],
  ['things', 'anchor|עוגן;compass|מצפן;telescope|טלסקופ;microscope|מיקרוסקופ;thermometer|מדחום;calculator|מחשבון;flashlight|פנס;handle|ידית;screw|בורג;saw|מסור;drill|מקדחה;shovel|את חפירה;axe|גרזן;cable|כבל;bulb|נורה;statue|פסל;trophy|גביע;crown|כתר;sword|חרב;treasure|אוצר;cage|כלוב;jar|צנצנת'],
  ['food', 'dessert|קינוח;ingredient|מרכיב;recipe|מתכון;cinnamon|קינמון;mustard|חרדל;lentils|עדשים;beans|שעועית;cauliflower|כרובית;broccoli|ברוקולי;eggplant|חציל;zucchini|קישוא;apricot|משמש;pomegranate|רימון;coconut|קוקוס;almond|שקד;walnut|אגוז מלך;raisin|צימוק;wheat|חיטה;dough|בצק;yeast|שמרים'],
  ['nature', 'glacier|קרחון;canyon|קניון;continent|יבשת;horizon|אופק;tide|גאות;reef|שונית;swamp|ביצה;meadow|אחו;thorn|קוץ;fossil|מאובן;crystal|גביש;comet|שביט;galaxy|גלקסיה;eclipse|ליקוי;gravity|כוח המשיכה;pollution|זיהום;landscape|נוף'],
  ['colors', 'crimson|ארגמן;turquoise|טורקיז;navy|כחול כהה'],
  ['numbers', 'million|מיליון;billion|מיליארד;fraction|שבר;percent|אחוז;average|ממוצע;quarter|רבע;majority|רוב;amount|כמות'],
  ['describing', 'reliable|אמין;stubborn|עקשן;modest|צנוע;patient|סבלני;ambitious|שאפתן;cruel|אכזרי;selfish|אנוכי;loyal|נאמן;clumsy|מגושם;arrogant|יהיר;cheerful|עליז;gloomy|קודר;wise|נבון;foolish|שוטה;ordinary|רגיל;unusual|יוצא דופן;complicated|מסובך;simple|פשוט;similar|דומה;perfect|מושלם;terrible|נורא;wonderful|נפלא;flexible|גמיש;solid|מוצק;transparent|שקוף;invisible|בלתי נראה;urgent|דחוף;essential|חיוני;possible|אפשרי;impossible|בלתי אפשרי'],
  ['actions', 'achieve|להשיג;agree|להסכים;argue|להתווכח;apologize|להתנצל;complain|להתלונן;compare|להשוות;consider|לשקול;continue|להמשיך;create|ליצור;describe|לתאר;develop|לפתח;disappear|להיעלם;divide|לחלק;escape|לברוח;examine|לבדוק;exchange|להחליף;exist|להתקיים;expect|לצפות;fail|להיכשל;succeed|להצליח;guess|לנחש;hesitate|להסס;imagine|לדמיין;improve|לשפר;include|לכלול;increase|להגדיל;decrease|להקטין;join|להצטרף;mention|להזכיר;notice|לשים לב;obey|לציית;offer|להציע;organize|לארגן;persuade|לשכנע;prepare|להכין;prevent|למנוע;promise|להבטיח;provide|לספק;refuse|לסרב;reply|להשיב;rescue|להציל;respect|לכבד;reveal|לחשוף;solve|לפתור;suggest|להמליץ;support|לתמוך;survive|לשרוד;trust|לסמוך;understand|להבין;wonder|לתהות;worry|לדאוג'],
  ['other', 'although|למרות ש;meanwhile|בינתיים;otherwise|אחרת;therefore|לכן;probably|כנראה;certainly|בהחלט;exactly|בדיוק;especially|במיוחד;actually|למעשה;finally|לבסוף;immediately|מיד;recently|לאחרונה;forever|לנצח;everyone|כולם;someone|מישהו;nothing|שום דבר;against|נגד;despite|למרות;within|בתוך'],
  ['body', 'spine|עמוד השדרה;lung|ריאה;liver|כבד;kidney|כליה;nerve|עצב;skull|גולגולת;rib|צלע;palm|כף יד;fist|אגרוף;thigh|ירך;jaw|לסת;pulse|דופק;wound|פצע'],
  ['clothes', 'raincoat|מעיל גשם;sleeve|שרוול;collar|צווארון;zipper|רוכסן;apron|סינר;helmet|קסדה;wool|צמר;cotton|כותנה;silk|משי;fabric|בד'],
  ['home', 'staircase|גרם מדרגות;hallway|מסדרון;garage|מוסך;fireplace|אח;bookcase|כוננית;vase|אגרטל;bench|ספסל;lawn|מדשאה;brick|לבנה;pipe|צינור;electricity|חשמל'],
  ['places', 'embassy|שגרירות;prison|כלא;court|בית משפט;palace|ארמון;castle|טירה;tower|מגדל;temple|מקדש;monument|אנדרטה;cemetery|בית קברות;border|גבול;neighborhood|שכונה;intersection|צומת;tunnel|מנהרה;lighthouse|מגדלור;warehouse|מחסן;laboratory|מעבדה;exhibition|תערוכה'],
  ['school', 'assignment|מטלה;research|מחקר;experiment|ניסוי;theory|תיאוריה;lecture|הרצאה;scholarship|מלגה;vocabulary|אוצר מילים;grammar|דקדוק;translation|תרגום;definition|הגדרה;essay|חיבור;summary|סיכום;topic|נושא'],
  ['feelings', 'ashamed|מתבייש;disappointed|מאוכזב;confident|בטוח בעצמו;anxious|חרד;furious|זועם;miserable|אומלל;envy|קנאה;pride|גאווה;guilt|אשמה;despair|ייאוש;curiosity|סקרנות'],
  ['jobs', 'architect|אדריכל;accountant|רואה חשבון;journalist|עיתונאי;translator|מתרגם;photographer|צלם;pharmacist|רוקח;surgeon|מנתח;veterinarian|וטרינר;carpenter|נגר;tailor|חייט;butcher|קצב;barber|ספר;detective|בלש;programmer|מתכנת;designer|מעצב;astronaut|אסטרונאוט'],
  ['transport', 'vehicle|רכב;cargo|מטען;luggage|כבודה;departure|יציאה;arrival|הגעה;delay|עיכוב;journey|מסע;route|מסלול;speed|מהירות;brake|בלם;fuel|דלק;sail|מפרש'],
  ['weather', 'humid|לח;frost|כפור;hail|ברד;heatwave|גל חום;mist|אד;drizzle|טפטוף;climate|אקלים'],
  ['time', 'moment|רגע;era|עידן;period|תקופה;schedule|לוח זמנים;deadline|מועד אחרון;anniversary|יום נישואין;dawn|עלות השחר;dusk|דמדומים;tonight|הלילה;annual|שנתי'],
  ['sports', 'tournament|טורניר;athlete|ספורטאי;opponent|יריב ספורט;penalty|עונשין;injury|פציעה;training|אימון;wrestling|היאבקות;fencing|סיף;surfing|גלישה;cycling|רכיבת אופניים;skiing|סקי'],
  ['music', 'melody|מנגינה;rhythm|קצב;lyrics|מילות השיר;composer|מלחין;orchestra|תזמורת;choir|מקהלה;trumpet|חצוצרה;flute|חליל;harp|נבל;opera|אופרה;album|אלבום'],
  ['money', 'price|מחיר;salary|משכורת;tax|מס;loan|הלוואה;debt|חוב;profit|רווח;budget|תקציב;receipt|קבלה;discount|הנחה;bargain|מציאה;income|הכנסה;savings|חסכונות'],
  ['tech', 'internet|אינטרנט;website|אתר אינטרנט;password|סיסמה;email|דוא״ל;software|תוכנה;file|קובץ;download|הורדה;message|הודעה;laptop|מחשב נייד;app|אפליקציה;video|סרטון;photo|תצלום'],
  ['society', 'law|חוק;rule|כלל;crime|פשע;justice|צדק;freedom|חירות;peace|שלום;war|מלחמה;army|צבא;government|ממשלה;election|בחירות;duty|חובה;victory|ניצחון;defeat|תבוסה;culture|תרבות;tradition|מסורת;religion|דת;society|חברה'],
  ['health', 'medicine|תרופה;fever|חום מחלה;headache|כאב ראש;flu|שפעת;pain|כאב;vitamin|ויטמין;bandage|תחבושת;allergy|אלרגיה;symptom|סימפטום;clinic|מרפאה;recovery|החלמה;surgery|ניתוח;disease|מחלה;healthy|בריא'],
];
