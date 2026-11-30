/**
 * Level 1 (very basic) words, added in bulk. Format per line:
 * [group, 'english|hebrew;english|hebrew;...']. Hebrew meaning must be unique in its group.
 */
import type { WordSpec } from './words';

export const LEVEL1_SPECS: WordSpec[] = [
  ['animals', 'ant|נמלה;bee|דבורה;bug|חרק;puppy|גור כלבים;kitten|גור חתולים;wolf|זאב;fox|שועל;donkey|חמור'],
  ['people', 'son|בן;daughter|בת;grandma|סבתא;grandpa|סבא;family|משפחה;people|אנשים;lady|גברת'],
  ['things', 'toy|צעצוע;doll|בובה;map|מפה;flag|דגל;bell|פעמון;rope|חבל;stick|מקל;stone|אבן;coin|מטבע;bottle|בקבוק;spoon|כף;fork|מזלג;knife|סכין;plate|צלחת;bowl|קערה;pot|סיר;basket|סל;sofa|ספה;towel|מגבת;soap|סבון;comb|מסרק;pencil|עיפרון;letter|מכתב;glasses|משקפיים;radio|רדיו;tv|טלוויזיה;camera|מצלמה;kite|עפיפון;balloon|בלון;gift|מתנה;money|כסף;watch|שעון יד'],
  ['food', 'meat|בשר;fruit|פרי;tea|תה;coffee|קפה;pizza|פיצה;sandwich|כריך;candy|ממתק;chocolate|שוקולד;ice cream|גלידה;cookie|עוגייה;jam|ריבה;pasta|פסטה;carrot|גזר;corn|תירס;strawberry|תות;watermelon|אבטיח;pear|אגס;dinner|ארוחת ערב;lunch|ארוחת צהריים;breakfast|ארוחת בוקר'],
  ['nature', 'leaf|עלה;rock|סלע;sand|חול;hill|גבעה;lake|אגם;field|שדה;garden|גינה;ground|קרקע;earth|כדור הארץ;air|אוויר;light|אור;dark|חושך'],
  ['numbers', 'six|שש;seven|שבע;eight|שמונה;nine|תשע;first|ראשון;last|אחרון'],
  ['describing', 'long|ארוך;short|קצר;low|נמוך;fat|שמן;thin|רזה;wide|רחב;deep|עמוק;easy|קל;hard|קשה;nice|נחמד;kind|אדיב;funny|מצחיק;pretty|יפה;ugly|מכוער;beautiful|יפהפה;loud|רועש;quiet|שקט;busy|עסוק;ready|מוכן;warm|חמים'],
  ['actions', 'come|לבוא;go|ללכת למקום;stop|לעצור;wake|להתעורר;fly|לעוף;cut|לחתוך;look|להסתכל;listen|להקשיב;talk|לדבר;say|להגיד;tell|לספר;call|להתקשר;help|לעזור;like|לאהוב;want|לרצות;need|להצטרך;make|לעשות;get|לקבל;take|לקחת;put|לשים;find|למצוא;try|לנסות;learn|ללמוד;teach|ללמד;kick|לבעוט;hold|להחזיק;count|לספור;visit|לבקר;live|לגור;work|לעבוד;rest|לנוח;smile|לחייך;hug|לחבק;fall|ליפול'],
  ['other', 'I|אני;you|אתה;he|הוא;she|היא;we|אנחנו;they|הם;it|זה;this|הזה;that|ההוא;here|כאן;there|שם;now|עכשיו;soon|בקרוב;then|אז;and|ו;or|או;but|אבל;very|מאוד;too|גם;please|בבקשה;thanks|תודה;sorry|סליחה;goodbye|להתראות;what|מה;who|מי;where|איפה;when|מתי;why|למה;how|איך'],
  ['body', 'head|ראש;hair|שיער;face|פנים;eye|עין;ear|אוזן;nose|אף;mouth|פה;tooth|שן;hand|יד;arm|זרוע;leg|רגל;foot|כף רגל;finger|אצבע;neck|צוואר;back|גב;belly|בטן;heart|לב;knee|ברך;skin|עור;tongue|לשון'],
  ['clothes', 'shirt|חולצה;pants|מכנסיים;dress|שמלה;socks|גרביים;coat|מעיל;skirt|חצאית;jacket|ז׳קט;scarf|צעיף;gloves|כפפות;shorts|מכנסיים קצרים;boots|מגפיים'],
  ['home', 'room|חדר;kitchen|מטבח;bathroom|חדר אמבטיה;bedroom|חדר שינה;roof|גג;wall|קיר;floor|רצפה;stairs|מדרגות;yard|חצר;shower|מקלחת;fridge|מקרר;oven|תנור'],
  ['places', 'school|בית ספר;park|פארק;shop|חנות;city|עיר;street|רחוב;road|כביש;farm|חווה;zoo|גן חיות;hospital|בית חולים;library|ספרייה;bank|בנק;restaurant|מסעדה'],
  ['school', 'class|כיתה;lesson|שיעור;homework|שיעורי בית;word|מילה;page|עמוד;story|סיפור;test|מבחן;question|שאלה;answer|תשובה'],
  ['feelings', 'angry|כועס;afraid|מפחד;hungry|רעב;thirsty|צמא;tired|עייף;sick|חולה'],
  ['jobs', 'driver|נהג;baker|אופה;police|משטרה;nurse|אחות;singer|זמר;worker|עובד;chef|שף'],
  ['transport', 'plane|מטוס;taxi|מונית;truck|משאית;ship|אונייה'],
  ['time', 'hour|שעה;minute|דקה;week|שבוע;month|חודש;year|שנה;Sunday|יום ראשון;Monday|יום שני;Tuesday|יום שלישי;Wednesday|יום רביעי;Thursday|יום חמישי;Friday|יום שישי;Saturday|שבת;winter|חורף;summer|קיץ;spring|אביב;autumn|סתיו'],
  ['weather', 'sunny|שמשי;rainy|גשום;cloudy|מעונן;snowy|מושלג;weather|מזג אוויר'],
  ['sports', 'football|כדורגל;basketball|כדורסל;tennis|טניס;game|משחק;team|קבוצה;race|מירוץ'],
];
