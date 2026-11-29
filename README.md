# מימ״ד באנגלית — Meimad English Reader

אפליקציה לתרגול הבנת הנקרא באנגלית בפורמט מבחני מימ״ד, מותאמת לילדים ולמתחילים:
סיפורים קצרים באנגלית בשלוש רמות קושי, שאלות אמריקאיות עם הסבר בעברית, הקראה
קולית של הטקסט ושל מילים בודדות, מחסן מילים, טיימר, ניקוד, רצפי הצלחה ורשימת
שאלות לחזרה.

## איך האפליקציה בנויה

- **React + TypeScript + Vite** — אפליקציית ווב רגילה (הקוד ב־`src/`).
- **Tailwind CSS 4** — עיצוב. כל המסך בעברית RTL, והטקסטים האנגליים מסומנים
  `dir="ltr"`.
- **Capacitor** — עוטף את הווב ויוצר ממנה אפליקציית אנדרויד
  (`capacitor.config.ts`). ההקראה באנדרויד עובדת דרך פלאגין ה־TTS של המכשיר,
  בלי צורך בשרת.
- **`server.ts`** — שרת Express קטן שמשמש רק להרצה בתוך Google AI Studio
  (כולל פרוקסי ל־TTS). באפליקציית האנדרויד הוא לא נחוץ.
- **`src/data/stories/`** — כל התוכן: 305 סיפורים ב־6 קבצים. כל סיפור כולל
  משפטים, מחסן מילים ושאלות עם `correctIndex`, `evidenceSentenceIndices`
  (המשפטים שמוכיחים את התשובה) והסבר בעברית.
- **שמירת התקדמות** — `localStorage` בלבד (ניקוד, רצף, טעויות, הגדרות). אין
  חשבון משתמש ואין שליחת מידע החוצה.

## הרצה בפיתוח

```bash
npm install --legacy-peer-deps
npm run dev        # שרת הפיתוח של AI Studio (Express + Vite)
npm run lint       # בדיקת טיפוסים (tsc)
npm run build      # בניית production לתיקיית dist/
```

## בניית APK לאנדרויד

כל push לענף `main` מריץ את ה־workflow ב־
`.github/workflows/build-android.yml`:

1. בונה את הווב (`npm run build`).
2. יוצר/מסנכרן פרויקט אנדרויד עם Capacitor ומייצר אייקונים ומסכי splash.
3. אם מוגדרים הסודות `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`,
   `KEY_PASSWORD` — בונה **APK חתום** ומפרסם אותו כ־GitHub Release
   (כולל Release מתגלגל בשם `latest` לקישור התקנה יציב).
4. בלי הסודות — בונה APK במצב debug בלבד (מתאים לבדיקות, לא להפצה).

## הוספת סיפורים חדשים

מוסיפים אובייקט חדש לאחד הקבצים ב־`src/data/stories/` לפי הטיפוס `Story` ב־
`src/types/story.ts`. שימו לב:

- `id` ייחודי לסיפור ולכל שאלה.
- `correctIndex` בתוך טווח מערך ה־`options` (התשובות מעורבבות אוטומטית
  בכל הצגה).
- `evidenceSentenceIndices` מצביע על מספרי המשפטים (מ־0) שמוכיחים את התשובה.
- מילי מחסן המילים צריכות להופיע בטקסט עצמו.

## Data validation

`npm run validate` checks every story (unique ids, option/answer/evidence indices in range, non-empty Hebrew explanations, level names, STARTER stories shorter than BASIC). Run it after adding stories.

Story levels: `STARTER` (very short and easy, 4 sentences), `BASIC`, `INTERMEDIATE`, `ADVANCED`. New stories go in a new `src/data/stories/partN.ts` file registered in `index.ts`.

## Signing

CI signs release APKs with the keystore stored in the repo secrets KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS and KEY_PASSWORD. Keep that keystore safe: if it is lost, the app cannot be updated in place again.
