/**
 * Level 2 (everyday) words, added in bulk. Format per line:
 * [group, 'english|hebrew;english|hebrew;...']. Hebrew meaning must be unique in its group.
 */
import type { WordSpec } from './words';

export const LEVEL2_SPECS: WordSpec[] = [
  ['animals', 'goose|אווז;pigeon|יונה;parrot|תוכי;shark|כריש;crab|סרטן;bat|עטלף;seal|כלב ים;rooster|תרנגול;lamb|טלה;lizard|לטאה;penguin|פינגווין;panda|פנדה;zebra|זברה;deer|צבי;hippo|היפופוטם;kangaroo|קנגורו;gorilla|גורילה;worm|תולעת;snail|חילזון;mosquito|יתוש'],
  ['people', 'twin|תאום;customer|לקוח;visitor|מבקר;tourist|תייר;prince|נסיך;princess|נסיכה;queen|מלכה;boss|בוס;leader|מנהיג;hero|גיבור;enemy|אויב;teenager|נער;adult|מבוגר;owner|בעלים'],
  ['things', 'pillow|כרית;curtain|וילון;carpet|שטיח;broom|מטאטא;bucket|דלי;needle|מחט;thread|חוט;tape|סרט דביק;glue|דבק;paint|צבע;brush|מברשת;wheel|גלגל;engine|מנוע;battery|סוללה;screen|מסך;keyboard|מקלדת;magazine|מגזין;newspaper|עיתון;notebook|מחברת;ruler|סרגל;eraser|מחק;backpack|תרמיל;lock|מנעול;chain|שרשרת;trash|זבל'],
  ['food', 'sausage|נקניקייה;burger|המבורגר;noodles|אטריות;cereal|דגנים;yogurt|יוגורט;cream|שמנת;pie|פשטידה;pancake|פנקייק;popcorn|פופקורן;peanut|בוטן;nut|אגוז;olive|זית;mushroom|פטרייה;cabbage|כרוב;lettuce|חסה;spinach|תרד;cherry|דובדבן;mango|מנגו;pineapple|אננס;melon|מלון;fig|תאנה;oil|שמן;vinegar|חומץ;sauce|רוטב;toast|טוסט;menu|תפריט;meal|ארוחה;snack|חטיף'],
  ['nature', 'pond|בריכת מים;stream|נחל;bush|שיח;seed|זרע;root|שורש;branch|ענף;planet|כוכב לכת;space|חלל;ocean|אוקיינוס;wave|גל;cave|מערה;dust|אבק;mud|בוץ;ice|קרח;smoke|עשן;cliff|צוק;jungle|ג׳ונגל;sunrise|זריחה;sunset|שקיעה'],
  ['colors', 'gold|זהוב;silver|כסוף;beige|בז׳'],
  ['numbers', 'eleven|אחד עשר;twelve|שנים עשר;thirty|שלושים;forty|ארבעים;fifty|חמישים;third|שלישי;half|חצי;double|כפול;pair|זוג;dozen|תריסר'],
  ['describing', 'sharp|חד;smooth|חלק;rough|מחוספס;thick|עבה;bright|בהיר;shiny|מבריק;fresh|טרי;rotten|רקוב;salty|מלוח;sour|חמוץ;bitter|מר;spicy|חריף;crowded|צפוף;safe|בטוח;lucky|בר מזל;famous|מפורסם;special|מיוחד;strange|מוזר;different|שונה;same|אותו דבר;right|נכון;wrong|שגוי;true|אמיתי;free|חופשי;late|מאוחר;early|מוקדם;round|עגול;flat|שטוח;huge|ענקי;tiny|זעיר;polite|מנומס;rude|גס;shy|ביישן;smart|חכם;silly|טיפשי;crazy|מטורף;poor|עני'],
  ['actions', 'bring|להביא;send|לשלוח;show|להראות;share|לחלוק;choose|לבחור;win|לנצח;lose|להפסיד;stay|להישאר;leave|לעזוב;return|לחזור;enter|להיכנס;fill|למלא;pour|לשפוך;break|לשבור;plant|לשתול;grow|לגדול;pay|לשלם;save|לחסוך;spend|לבזבז;measure|למדוד;mix|לערבב;bake|לאפות;fry|לטגן;sew|לתפור;knit|לסרוג;shout|לצעוק;sneeze|להתעטש;cough|להשתעל;breathe|לנשום;hurry|למהר;follow|ללכת אחרי;lead|להוביל;hide|להסתתר;search|לחפש;pack|לארוז;travel|לנסוע;drive|לנהוג;ride|לרכוב;land|לנחות;hang|לתלות;lift|להרים;drop|להפיל;close|לסגור;turn|להסתובב;wear|ללבוש;touch|לגעת;taste|לטעום;smell|להריח;hear|לשמוע'],
  ['other', 'again|שוב;once|פעם אחת;twice|פעמיים;often|לעיתים קרובות;sometimes|לפעמים;later|מאוחר יותר;before|לפני;after|אחרי;near|קרוב;far|רחוק;inside|בפנים;outside|בחוץ;behind|מאחורי;above|מעל;below|מתחת;beside|ליד;around|מסביב;across|מעבר;each|כל אחד;every|כל;some|כמה;any|כלשהו;all|הכל;both|שניהם;other|אחר;another|עוד אחד;only|רק;even|אפילו;still|עדיין;if|אם;than|מאשר;about|בערך;with|עם'],
  ['body', 'shoulder|כתף;elbow|מרפק;wrist|פרק כף יד;ankle|קרסול;chest|חזה;lip|שפה;chin|סנטר;cheek|לחי;forehead|מצח;eyebrow|גבה;beard|זקן;toe|אצבע רגל;thumb|אגודל;nail|ציפורן;bone|עצם;blood|דם;brain|מוח;muscle|שריר;stomach|קיבה;throat|גרון'],
  ['clothes', 'sweater|סוודר;jeans|ג׳ינס;pajamas|פיג׳מה;tie|עניבה;belt|חגורה;pocket|כיס;sandals|סנדלים;slippers|נעלי בית;uniform|מדים;costume|תחפושת;suit|חליפה;bracelet|צמיד;earring|עגיל'],
  ['home', 'attic|עליית גג;basement|מרתף;balcony|מרפסת;chimney|ארובה;fence|גדר;gate|שער;mattress|מזרן;shelf|מדף;drawer|מגירה;cupboard|ארון מטבח;wardrobe|ארון בגדים;doorbell|פעמון דלת;ceiling|תקרה;corner|פינה;toilet|שירותים;sink|כיור;faucet|ברז;heater|תנור חימום'],
  ['places', 'airport|שדה תעופה;station|תחנה;market|שוק;museum|מוזיאון;cinema|קולנוע;theater|תיאטרון;church|כנסייה;mosque|מסגד;synagogue|בית כנסת;bakery|מאפייה;pharmacy|בית מרקחת;hotel|מלון;bridge|גשר;village|כפר;country|מדינה;capital|בירה;harbor|נמל;stadium|אצטדיון;playground|גן שעשועים;supermarket|סופרמרקט;office|משרד;factory|מפעל'],
  ['school', 'subject|מקצוע;math|חשבון;science|מדעים;history|היסטוריה;geography|גאוגרפיה;grade|ציון;diploma|תעודה;dictionary|מילון;sentence|משפט;paragraph|פסקה;chapter|פרק;title|כותרת;idea|רעיון;example|דוגמה;mistake|טעות;university|אוניברסיטה;college|מכללה'],
  ['feelings', 'excited|נרגש;proud|גאה;lonely|בודד;worried|מודאג;surprised|מופתע;bored|משועמם;jealous|קנאי;embarrassed|נבוך;calm|רגוע;hope|תקווה;fear|פחד;joy|שמחה;anger|כעס'],
  ['jobs', 'dentist|רופא שיניים;lawyer|עורך דין;waiter|מלצר;fireman|כבאי;mechanic|מכונאי;electrician|חשמלאי;plumber|שרברב;scientist|מדען;writer|סופר;actor|שחקן;painter|צייר;builder|בנאי;cleaner|מנקה;guard|שומר;manager|מנהל;secretary|מזכיר'],
  ['transport', 'motorcycle|אופנוע;helicopter|מסוק;subway|רכבת תחתית;tram|חשמלית;ambulance|אמבולנס;traffic|פקק;seat|מושב;passenger|נוסע'],
  ['weather', 'foggy|ערפילי;stormy|סוער;temperature|טמפרטורה;degree|מעלה;fog|ערפל;thunder|רעם;breeze|משב רוח;flood|שיטפון;drought|בצורת;forecast|תחזית'],
  ['time', 'noon|צהריים;midnight|חצות;second|שנייה;century|מאה שנה;decade|עשור;daily|יומי;weekend|סוף שבוע;birthday|יום הולדת;holiday|חג;calendar|לוח שנה;January|ינואר;February|פברואר;March|מרץ;April|אפריל;May|מאי;June|יוני;July|יולי;August|אוגוסט;September|ספטמבר;October|אוקטובר;November|נובמבר;December|דצמבר'],
  ['sports', 'running|ריצה;goal|שער גול;score|תוצאה;player|שחקן כדורגל;coach|מאמן;referee|שופט משחק;racket|מחבט;net|רשת;gym|חדר כושר;champion|אלוף;medal|מדליה;prize|פרס;yoga|יוגה;marathon|מרתון'],
  ['music', 'song|שיר;music|מוזיקה;piano|פסנתר;guitar|גיטרה;drum|תוף;violin|כינור;band|להקה;concert|קונצרט;voice|קול;microphone|מיקרופון'],
];
