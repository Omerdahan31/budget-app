# מחקר אונבורדינג אופטימלי באפליקציית תקציב

## תקציר מנהלים
בקטגוריית אפליקציות תקציב/Personal Finance Management (PFM), האתגר המרכזי באונבורדינג הוא לא “להסביר את המוצר” אלא להגיע מהר ל-*First Value* בלי לאבד אמון בדרך: חיבור חשבון פיננסי הוא רגע רגיש שמייצר נטישה אם הוא מוקדם מדי, ארוך מדי, או לא מוסבר מספיק. citeturn44view0turn42search3turn42search13  
נראה שיש שתי אסטרטגיות קצה: **Setup-first** (כמו YNAB) שמבקשת מהמשתמש להשקיע 20–30 דקות ולהגדיר קטגוריות/יעדים/חשבונות כדי להגיע ל-*Aha Moment* של “Give every dollar a job” citeturn7view0, לעומת **Connect-first** (כמו Rocket Money) שמנסה להביא ערך מיד אחרי חיבור החשבונות—זיהוי מנויים, קטגוריזציה ותקציב מומלץ—כאשר סנכרון ראשוני יכול לקחת עד ~15 דקות ולעיתים עד 24 שעות. citeturn45view0turn44view0turn43view0  
הגישה שמקטינה הכי טוב את *Time to Value (TTV)* בפועל היא לרוב **Progressive Disclosure** (חשיפה מדורגת): להתחיל מינימלי, להציג תועלת מהר, ורק אז להעמיק—עיקרון שמוכר גם במחקר UX קלאסי. citeturn6search2turn6search3  
ב”רגע חיבור החשבונות”, הראיות החזקות שמצאתי לגבי ביצועים מגיעות מעולמות Open Banking: מחקר מבוסס‑דאטה של ספק Open Banking (Frollo) מצא *End-to-end consent conversion* של 81% ב‑Open Banking מול 50% ב‑Screen scraping, וגם פערי אמינות חדים (0.5% כשלי סנכרון לעומת 22%). citeturn37view0turn36view0  
בתוך ישראל, “בנקאות פתוחה” מוסדרת ע"י בנק ישראל ונשענת על סטנדרט טכנולוגי מבוסס NextGenPSD2 עם התאמות לשוק המקומי—זה משנה את משחק האונבורדינג כי הוא מאפשר חיבור מבוסס‑הרשאות (Consent) ולא מסירת סיסמה. citeturn48view0  
לבסוף, ההבדל בין אונבורדינג שמייצר משתמש פעיל לבין אונבורדינג שמייצר נטישה נראה עקבי: **אונבורדינג מפעיל** נותן “הוכחת ערך” מוקדמת (גם באמצעות *demo/synthetic data*), בונה אמון לפני בקשות רגישות, ומפצל החלטות גדולות לסדרה של החלטות קטנות; **אונבורדינג נוטש** מבקש מחויבות/תשלום/הרשאות לפני שהמשתמש “מבין למה זה שווה”. citeturn19view0turn12view0turn42search0turn6search1  

## טבלת השוואת onboarding
הערות מתודולוגיות קצרות:  
הטבלה מבוססת על **desk research + product analysis** דרך תיעוד רשמי/Help Centers/דפי תמחור, ובמקומות מסוימים גם באמצעות מאגרי flow ציבוריים (למשל Mobbin). כשאין מקור ישיר לזמן/מספר מסכים, נתתי **טווח** וסימנתי וודאות.  
מקרא וודאות: **גבוהה** = מקור ראשון רשמי; **בינונית** = שילוב מקורות/flow repository; **נמוכה** = הערכה ללא מקור מדויק.

| אפליקציה | מספר שלבים עד first value | זמן כולל (דקות) | מה שואלים? | מה מציגים לפני שמבקשים? | חיבור חשבון בנק | ה-"Aha Moment" הראשון | מודל תמחור (free/paid/trial) | Personalization level |
|---|---:|---:|---|---|---|---|---|---|
| **YNAB** | ~4–6 (גבוהה) | **20–30** (גבוהה) citeturn7view0 | התאמת קטגוריות/יעדים, הוספת חשבונות, הקצאת כסף לקטגוריות citeturn7view0 | מדריך Setup מפורק לפרקים + תבניות מתחילים citeturn7view0 | כן/אופציונלי (link או manual balance) citeturn7view0 | “Give every dollar a job” (רגע ההקצאה עד 0) citeturn7view0 | Paid + **34‑day free trial**, ללא כרטיס אשראי citeturn9search0turn9search4 | גבוה אבל בעיקר *user-driven* (קטגוריות/יעדים), פחות “AI” (בינונית) |
| **Monarch Money** | ~3–5 (גבוהה) | ~5–15 + זמן סנכרון (בינונית) | בעת login ראשון: “connect an account”; אחרי חיבור: checklist למשימות (קטגוריות/תקציב/יעדים וכו’) citeturn13view0 | CTA ברור ל‑trial (“Your first week is on us”) + דגש על חיבור חשבונות citeturn12view0turn13view0 | כן (מומלץ), כולל fallback ל‑manual account; וגם אפשר לבחור data provider (Plaid/MX/Finicity) citeturn13view0 | “complete overview” לאחר חיבור חשבונות + התחלת Budget/Goals/Net worth citeturn13view0 | Paid בלבד; שבוע ראשון חינם; $99.99/שנה או $14.99/חודש citeturn12view0turn11view0 | גבוה (משקי‑בית, תגים, Shared Views) אך תלוי חיבור דאטה (גבוהה) citeturn13view0 |
| **Cleo** | ~4–7 (בינונית) | ~3–10 + תלוי חיבור (נמוכה) | בעת sign‑up/קישור בנק; שיחות/יעדים (משתנה לפי מוצר) (בינונית) citeturn17view0turn22search12 | Positioning של “chat עם Cleo” + ערך של אימון/חיסכון; גם הסבר אבטחה (Plaid + read-only) citeturn22search3turn47view0 | כן מאוד מרכזי (כדי להיות “personalized”); תקלות חיבור מתוארות כתלויות‑בנק ולעיתים דורשות retry later citeturn17view0 | לקבל תשובה קונקרטית בצ’אט על ההוצאות שלך/לחץ פיננסי (“מה הוצאתי על X?”) (בינונית) citeturn22search3turn22search12 | Freemium + tiers בתשלום (Plus/Pro/Builder) citeturn46view0 | גבוה (AI coaching + “remembers your goals”; read-only transaction data) citeturn46view0turn47view0 |
| **Copilot Money** | ~3–6 (גבוהה) | ~3–15 + טעינת היסטוריה (בינונית) | בחיבור: קישור חשבונות דרך aggregator; בהמשך: review טרנזקציות, budget, recurrings citeturn18view0 | מאפשר “Test drive” לפני חיבור חשבון citeturn19view0 | כן (במהלך onboarding); יש fallback “Not on Plaid?” citeturn18view0 | קטגוריות/תקציב ראשוני מבוסס היסטוריה + Dashboard/To Review citeturn18view0 | Paid; מציג תמחור באתר + free trial אחרי “test drive” citeturn19view0turn18view0 | גבוה לאורך זמן (“suggest categories”, “Copilot Intelligence” אחרי review) citeturn18view0 |
| **Rocket Money/Truebill** | ~3–5 (גבוהה) | **~5–20** (בינונית) | יצירת חשבון + “כמה שאלות על המטרות שלך”; ואז חיבור חשבונות citeturn43view0 | Promise מיידי: “find subscriptions”, “track spending” citeturn45view0turn20search1 | כן מרכזי (Plaid). סנכרון ראשון: עד 15 דק׳, לעיתים עד 24 שעות citeturn44view0 | רשימת מנויים חוזרים שנמצאו אחרי חיבור + קטגוריזציה בסיסית citeturn45view0 | Free + Premium “pay what you think is fair” (טווח $7–$14/חודש) + 7‑day trial citeturn43view0turn45view0 | בינוני‑גבוה (קטגוריזציה אוטומטית, budgets על בסיס טרנזקציות) citeturn45view0turn20search2 |
| **כספיון** (ישראל) | ~3–6 (גבוהה) | **~5–15** התקנה+הגדרה; import עצמו <1 דק׳ (גבוהה) citeturn21view0 | פרטי כניסה לבנק/אשראי + יעד ייצוא (Sheets/Excel/YNAB) (גבוהה) citeturn21view0 | מיצוב: “ריצה מקומית, ללא צד שלישי” + הסבר אבטחה וסיכוני סיסמא citeturn21view0 | כן, אבל בפועל **screen scraping** דרך דפדפן (Chrome) (גבוהה) citeturn21view0 | קבלת פירוט תנועות מרוכז + יכולת לייצא ל‑YNAB/Sheets (גבוהה) citeturn21view0 | קוד פתוח/חינמי (נמוכה‑בינונית; לא מצוין מחיר מפורש בדף) citeturn21view0 | נמוך (זה כלי Data extraction) (גבוהה) citeturn21view0 |
| **בנק הפועלים – UP לניהול תקציב** | ~1–3 (בינונית) | ~1–5 (נמוכה) | (לא מפורט פומבית) כנראה opt‑in/הצטרפות בתוך אזור לקוח citeturn4view0 | מציג promise ברור: תמונת מצב הוצאות/הכנסות, קטגוריזציה, השוואה לאחרים citeturn4view0 | “אין חיבור”—הדאטה כבר בבנק (יתרון onboarding) (בינונית) | “שיקוף תמונת מצב בלחיצת כפתור” + קטגוריזציה + drag לתיקון קטגוריות + Benchmarks מול דומים citeturn4view0 | כלול בבנקאות (עלות לא מצוינת בדף) (נמוכה) citeturn4view0 | בינוני‑גבוה (קטגוריזציה + השוואה להכנסה דומה) citeturn4view0 |

## גוף המחקר
### ניתוח השוואתי מעמיק כ‑UX Audit
להלן מיפוי “שלבי אונבורדינג” ברמת *macro-steps* לכל אפליקציה: **מה הפעולה**, **העומס על המשתמש (user load)**, **הערך שמתקבל**, ו-*רמת וודאות*.

**YNAB (envelope/zero-based budgeting, Setup-first)**  
שלב פתיחה: התחלת trial (אימייל; ללא כרטיס אשראי) → *עומס נמוך*, *ערך*: כניסה מיידית בלי מחסום תשלום מוקדם. (וודאות: גבוהה) citeturn9search0  
שלב בניית “תבנית תקציב”: התאמת קטגוריות + הוספת יעדים/targets → *עומס בינוני‑גבוה* (ריבוי החלטות), *ערך*: “מפת תקציב” מותאמת. YNAB אפילו אומר במפורש שצריך “רגע של תשומת לב” ומעריך 20–30 דקות לתחילת עבודה. (וודאות: גבוהה) citeturn7view0  
שלב איסוף דאטה: הוספת חשבונות באמצעות **bank link** או הזנת יתרות ידנית → *עומס בינוני* (חיבור/הזנה), *ערך*: מספרים אמיתיים. (וודאות: גבוהה) citeturn7view0  
שלב ה‑Aha: הקצאת הכסף לקטגוריות עד “אפס” (“Give Every Dollar a Job”) → *עומס גבוה* אך *ערך רגשי/תפקודי* גבוה (“הכסף מסתדר בראש”). (וודאות: גבוהה) citeturn7view0  
תצפית UX קריטית: זה אונבורדינג שמייצר **commitment**—המשתמש מרגיש “השקעה”, מה שיכול להעלות stickiness אצל קהל high‑intent, אבל עלול לייצר נטישה אצל low‑intent בגלל עומס החלטות מוקדם. (וודאות: בינונית; זה inference מהמבנה ומהספרות על עומס/Progressive Disclosure) citeturn6search2turn7view0  

**Monarch Money (premium, design‑focused, Connect-first עם checklist)**  
שלב פתיחה: דף תמחור מבטיח “Your first week is on us” ומוביל ל‑sign up → *עומס נמוך*, *ערך*: חסם תשלום נדחה לשבוע. (וודאות: גבוהה) citeturn12view0  
שלב ראשון בתוך המוצר: “כשתיכנס לראשונה תתבקש לחבר חשבון כדי להתחיל לחקור” → *עומס בינוני* (בקשת מידע רגיש מוקדם), *ערך*: מאפשר data-driven dashboard. (וודאות: גבוהה) citeturn13view0  
שלב אחרי חיבור חשבון ראשון: מופיעה **checklist משימות** (קטגוריות/תקציב/יעד/דאשבורד וכו’) → *עומס נמוך‑בינוני* (מסגור דרך משימות), *ערך*: תחושת התקדמות/כוונון. (וודאות: גבוהה) citeturn13view0  
חיבור חשבונות: Monarch מציין שימוש ב‑third‑party data providers ומאפשר לבחור בין Plaid/MX/Finicity ואף לנסות ספק אחר או להוסיף manual account כשיש כשל חיבור → זה **Best practice** להקטנת נטישה טכנית. (וודאות: גבוהה) citeturn13view0  
תצפית UX: זה flow שמנסה לפתור *blank slate* ע"י forcing function (“חבר חשבון כדי להתחיל”), אבל עושה זאת עם “רשת ביטחון” של checklist ו‑fallback. (וודאות: בינונית) citeturn13view0turn6search1  

**Cleo (AI-first, Gen Z, conversational onboarding)**  
שלב פתיחה: הערך מוצג כ”שיחה” שמפרקת הוצאות ועוזרת להישאר בתקציב (“Just message Cleo…”) → *עומס נמוך*, *ערך*: הבטחה ל‑low-friction interaction. (וודאות: גבוהה) citeturn22search3  
שלב אונבורדינג בפועל (על בסיס flow repository): רצף welcome → יצירת חשבון → חיבור בנק → הגדרת notifications לשימוש מלא. (וודאות: בינונית; מקור צד ג’) citeturn22search12  
שלב אמון: Cleo מדגישה 256-bit encryption, שימוש ב‑Plaid, ו‑read‑only transaction data (כלומר “רק קריאה”). זה כלי אמון מרכזי לפני/בזמן חיבור חשבון. (וודאות: גבוהה) citeturn47view0  
כשלי חיבור: ב‑Help Center מתואר שכשל חיבור לעיתים נובע מהבנק “איטי”, והפתרון הראשוני הוא retry later; זו הודעת כשל שמורידה אשמה מהמשתמש, אבל לא בהכרח מקצרת דרך חלופית. (וודאות: גבוהה) citeturn17view0  
תצפית UX: שיחה (chat UI) היא דרך להפחית עומס קוגניטיבי (לא “עוד טבלה”), אבל היא *תלויה* חזק בנתונים—כלומר אם אין חיבור בנק, ה‑Aha חלש יותר. (וודאות: בינונית) citeturn22search3turn47view0  

**Copilot Money (premium, iOS, demo-first + data-driven setup)**  
שלב להפחתת blank slate: האתר מציע במפורש “Take Copilot for a spin before you connect a single account” → *עומס נמוך*, *ערך*: חוויה לפני אמון/הרשאות. (וודאות: גבוהה) citeturn19view0  
במהלך onboarding: בשלב מוקדם מחברים חשבונות דרך data aggregator; צוין שהיסטוריית דאטה מאפשרת להציע קטגוריות, ליצור תקציב ראשוני, ולזהות הכנסה. (וודאות: גבוהה) citeturn18view0  
“כשל חיבור”: אם לא מצליח דרך Plaid יש אופציה “Not on Plaid?” בתוך ה‑flow—כלומר fallback בתוך רגע הקריטי. (וודאות: גבוהה) citeturn18view0  
מחסום תשלום: כדי להתחיל free trial צריך לבחור מסלול (שנתי/חודשי) במהלך onboarding. זה יכול להעלות נטישה אצל משתמשים מתלבטים—למרות ש‑demo לפני חיבור מנסה לפצות. (וודאות: גבוהה לגבי הדרישה; בינונית לגבי השפעת נטישה) citeturn18view0turn19view0  
תצפית UX: Copilot מייצר “ערך נוכחי” (Dashboard/קטגוריות) ואז בונה personalization לאורך זמן—למשל “Copilot Intelligence” מתחיל להציע קטגוריה/סיווג אחרי review של ≥30 טרנזקציות. (וודאות: גבוהה) citeturn18view0  

**Rocket Money (subscription focus, Connect-first + quick wins)**  
שלב פתיחה: ההבטחה הראשית היא זיהוי/מעקב מנויים וחיסכון (“instantly finds and tracks your subscriptions”). (וודאות: גבוהה) citeturn20search1turn45view0  
אונבורדינג: Rocket Money מתאר “create account → answer a few questions about your goals → link your bank accounts”, ואז “analyzes … for subscriptions and savings opportunities.” (וודאות: גבוהה) citeturn43view0  
סנכרון ראשוני: אחרי linking דרך Plaid, “typically up to 15 minutes” ולעיתים “up to 24 hours”. זה KPI תפעולי חשוב כי הוא קובע TTV בפועל. (וודאות: גבוהה) citeturn44view0  
Aha מוקדם: אחרי חיבור חשבונות, Rocket Money “spots recurring charges and lists them in one place” (מנויים) ו”automatically categorizes each purchase” (הוצאות). (וודאות: גבוהה) citeturn45view0  
תמחור: Premium “pay what you think is fair” (טווח $7–$14) עם 7‑day trial; זה מודל שמנסה להפחית חיכוך/התנגדות למחיר קשיח. (וודאות: גבוהה) citeturn43view0  
תצפית UX: Rocket Money “מנצח” את ה‑blank slate באמצעות quick wins שנראים כמו “המערכת עבדה בשבילי” (מנויים/קטגוריות) – וזה דפוס שמקצר TTV, במיוחד אם הסנכרון מהיר. (וודאות: בינונית) citeturn45view0turn6search3  

**כספיון (ישראלית, screen-scraping + local-first trust)**  
שלב אמון: כספיון מגדירה “ריצה מקומית” ומסבירה שהסיסמאות “לא נשלחות לאף אחד”, ומדגישה שהכל מבוסס על `israeli-bank-scrapers` ומדמה גישה לאתר הבנק דרך Chrome. (וודאות: גבוהה) citeturn21view0  
שלב פעולה: המשתמש עדיין צריך למסור סיסמה/פרטי כניסה (גם אם מקומית) + לבחור יעד ייצוא (Sheets/Excel/YNAB). (וודאות: גבוהה) citeturn21view0  
זמן לתוצאה: זמן import “לא יותר מדקה (מלבד הפעם הראשונה)”. (וודאות: גבוהה) citeturn21view0  
הודעת סיכון שקופה: כספיון אומרת במפורש שסיסמאות “לא נוצרו כדי שנמסור אותם לצד שלישי”, וממליצה לפתוח משתמש נוסף עם הרשאות קריאה בלבד. זו שקיפות שמחזקת אמון, אבל גם עלולה להרתיע ולהגדיל drop‑off. (וודאות: גבוהה לגבי ההצהרה; בינונית לגבי ההשפעה) citeturn21view0  

**בנק הפועלים – UP לניהול תקציב (budgeting בתוך הבנק)**  
היתרון המבני: אין “חיבור בנק”—הדאטה כבר בפנים. לכן TTV יכול להיות מהיר במיוחד. (וודאות: בינונית; נובע מאופי מוצר בנקאי) citeturn4view0  
הערך שמובטח: בלחיצת כפתור מקבלים שיקוף פעילות חשבון+אשראי (גרף/טבלה), קטגוריזציה אוטומטית, אפשרות “לגרור” הוצאה לקטגוריה אחרת, והשוואה מול אנשים עם הכנסה דומה. (וודאות: גבוהה) citeturn4view0  
תצפית UX: “budget בתוך הבנק” פותר trust barrier כי המשתמש כבר נתן אמון בבנק; אבל הוא מוגבל לרוב לנתוני הבנק עצמו (ולא תמיד מאחד את כל המוסדות), ולכן הערך תלוי כמה multi‑bank / multi‑card יש למשתמש. (וודאות: נמוכה; דורש בדיקה מוצרית/מחקר שוק)  

### Trade-off מרכזי: פשטות מול עומק
כדי לענות על שאלת המחקר (“מה ההבדל בין onboarding שמייצר משתמש פעיל לבין onboarding שמייצר נטישה”), כדאי למסגר את זה כ‑**friction budget**: כמה החלטות/צעדים “אפשר” לבקש לפני שהמשתמש מקבל ערך.

**גישת MVP / Connect-first (Rocket Money, במידה רבה גם Monarch/Copilot/Cleo)**  
הנחת יסוד: המשתמש רוצה קודם לראות “מה קורה לי בכסף” ורק אחר כך להגדיר “מה אני רוצה שיקרה”. Rocket Money, למשל, מתאר סיקוונס של חיבור חשבונות ואז זיהוי מנויים/קטגוריזציה ותקציב. citeturn43view0turn45view0turn20search2  
הסיכון: אם החיבור נכשל/איטי, אין value → נוצרת חוויית *blank slate* פונקציונלית (“התחבר כדי לראות”) והמשתמש נושר. העובדה ש‑sync יכול לקחת עד 24 שעות ממחישה למה TTV לא נגמר בסיום ה‑flow אלא בסיום קליטת הנתונים. citeturn44view0turn6search3  

**גישת Setup / Method-first (YNAB)**  
YNAB מצהירה שהסט-אפ דורש 20–30 דקות, כולל התאמת קטגוריות, targets והוספת חשבונות—לפני שמגיעים ל‑Aha (“Give every dollar a job”). citeturn7view0  
היתרון: משתמש שמסיים סט‑אפ כזה “מבין את השיטה” ומחזיק מודל מנטלי—מה שיכול לבנות הרגל. החיסרון: עומס קוגניטיבי מוקדם (הרבה החלטות) מגדיל סיכון נטישה אצל קהל שאיננו high‑intent. (וודאות: בינונית; supported ע"י Progressive Disclosure כעיקרון להפחתת עומס) citeturn6search2  

**Progressive Disclosure (המלצה תכנונית ל‑PFM)**  
NN/g מתאר Progressive disclosure כעיקרון שמאזן בין הצורך בפשטות לבין עושר תכונות: מציגים קודם את מעט האפשרויות החשובות, ואת השאר “לפי דרישה”. citeturn6search2  
ב‑PFM זה מתרגם ל: להתחיל מ‑**ערך מיידי אחד** (למשל “הוצאות החודש לפי קטגוריה” או “מנויים חוזרים”), ואז להציע “צעד הבא” אחד (למשל “קבע תקציב לקטגוריה הכי גדולה”). **Checklists** (Monarch) ו‑**To Review** (Copilot) הן וריאציות של אותו רעיון: לא להעמיס הכל, אבל כן לייצר מסלול. citeturn13view0turn18view0  

**Blank slate problem (“המסך הריק”)**  
NN/g מזכיר ש‑Empty states יכולים להיות כלי: להסביר סטטוס, להעלות learnability, ולתת “נתיבי פעולה ישירים” למשימות מפתח—במקום מסך ריק שמעלה חרדה. citeturn6search1  
Copilot הוא דוגמה פרקטית לפתרון: “test drive” לפני חיבור חשבון מייצר חוויית מוצר ללא דאטה אמיתי. citeturn19view0  
YNAB מפחית “ריק” דרך קטגוריות מובנות ותבניות למתחילים, שמאפשרות להתחיל עם מבנה לפני דאטה מושלם. citeturn7view0  

### Time to Value: מה ה‑TTV בקטגוריה ומה “activation metric” נכון?
**הגדרה שימושית**: Amplitude מגדירה *Time to Value (TTV)* כזמן בין sign‑up לרגע שבו המשתמש חווה תועלת משמעותית (“meaningful benefit”), ומבדילה בין “time to activation” (השלמת פעולה) לבין TTV (השגת תוצאה). citeturn6search3  

**Benchmarks שממקמים את החשיבות של השבוע הראשון**  
בדוח Mixpanel Benchmarks 2024, שבוע‑1 Retention ירד חזק בין 2022 ל‑2023; ב‑Financial Services הירידה דווחה מ‑51% ל‑27%. citeturn30view0  
בפוסט Benchmarks של Amplitude (ל‑financial services), מודגש ש‑value בתוך השבוע הראשון הוא קריטי, ושיש מתאם בין activation מוקדם לבין retention: הם מציינים ש‑69% מהמוצרים עם early activation חזקה היו גם חזקים ב‑3‑month retention, ושב‑3 חודשים top finserv retain 19.5% לעומת 4.6% במידיאן. citeturn33view0  
מסקנה לקטגוריית תקציב: **“סיום אונבורדינג” לא מספיק**. האקטיבציה חייבת להיות קשורה לרגע שבו המשתמש *מבין* ו*מרגיש* ערך (למשל: “יש לי שליטה/תכנית/תובנה”). (וודאות: גבוהה לתזה הכללית; יישום ספציפי דורש מדידה אצלכם) citeturn6search3turn33view0  

**איזה activation metric נכון באפליקציית תקציב?**  
ב‑Connect-first apps, “חיבור חשבון בנק” הוא milestone הכרחי—אבל לא תמיד מספיק, כי משתמש יכול לחבר חשבון ולא לחזור אם לא קיבל תובנה/פעולה. Rocket Money מייצר Aha מיד אחרי חיבור (מנויים/קטגוריזציה), ולכן activation אפשר להגדיר כ: “connected + viewed subscriptions list/first spend breakdown”. citeturn45view0turn44view0  
ב‑Setup-first (YNAB), activation יותר נכון להגדיר כ: “completed first budget assignment (‘Give every dollar a job’)” ולא רק “created account”. citeturn7view0  
המלצה כללית (וודאות: בינונית): להגדיר activation כמדד *תוצאתי* שמוכיח ערך:  
“המשתמש ראה תמונת הוצאות אישית **וגם** ביצע החלטה אחת שמייצרת שליטה (כמו תקציב ראשון / יעד ראשון / ביטול מנוי / תיוג עסקה) בתוך 24 שעות.”  
זו רוח ההבחנה של Amplitude בין activation לבין value. citeturn6search3turn33view0  

**איך מקצרים TTV בפועל? טכניקות פרקטיות שמצאתי אצל המתחרים**  
Demo / synthetic data: Copilot “test drive” לפני חיבור חשבון הוא קיצור TTV אמיתי עבור משתמשים חששנים. citeturn19view0  
Auto-suggestions מבוססי היסטוריה: Copilot מסביר שחיבור חשבונות והיסטוריה מאפשרים הצעת קטגוריות ותקציב ראשוני. Rocket Money בונה budgets “estimated” על בסיס טרנזקציות. citeturn18view0turn20search2  
Checklists/Next steps: Monarch מציג checklist אחרי חיבור חשבון ראשון כדי לתת מסלול קצר לפונקציות מפתח. citeturn13view0  
Empty state design: ב‑UX, מסך ריק צריך להפוך ל”נקודת שיגור” עם הכוונה לפעולה העיקרית. citeturn6search1  

### חיבור חשבונות: הרגע הקריטי והדאטה שמצאתי על נטישה
כאן משתנה המשחק: בעולם “איסוף מידע פיננסי”, יש מתח בין **הצלחה טכנית**, **אבטחה/רגולציה**, ו‑**UX**.

**Open Banking API מול Screen scraping: נתונים (לא דעה)**
מחקר Frollo (אוסטרליה) מציג השוואה מבוססת נתוני פלטפורמה על מיליוני טרנזקציות/consents:  
ב‑Consent conversion הם מדווחים: App-side 93% מול 84%, Bank-side 88% מול 59%, ו‑End-to-end 81% ב‑Open Banking מול 50% ב‑Screen scraping. citeturn37view0turn36view0  
ברמת אמינות אחרי consent: Screen scraping כושל ב‑22% מניסיונות הסנכרון, לעומת 0.5% ב‑Open Banking. citeturn36view0  
לכן, אם יש לכם את הבחירה—יש אינדיקציה חזקה ש‑Open Banking מנצח גם ב‑conversion וגם ב‑reliability (וודאות: בינונית‑גבוהה; זה מחקר ספק, אך עם מספרים וחשיפה מתודולוגית בסיסית). citeturn36view0turn37view0  

**שיפור conversion בתוך flow של חיבור (OAuth / redirect)**
ב‑Plaid (תיעוד רשמי) מצוין ש‑Link conversion עבור OAuth institutions “typically up to 15 percentage points higher” כשמשתמשים ב‑SDKs לעומת iFrames. זה reframe חשוב: חלק מהdrop‑off הוא פרטי הטמעה UX‑טכנית, לא רק “המשתמש פחד”. citeturn35search0  

**מה עושים כשחיבור נכשל? דפוסי UX “נכונים” שעולים מהמתחרים**
Rocket Money: אם אחרי 24 שעות עדיין אין טרנזקציות, ההמלצה היא unlink/relink; המאמר גם מפרט את הצעדים ומזכיר שמדובר בחיבור דרך ספק צד ג’. (וודאות: גבוהה) citeturn44view0  
Monarch: ממליצים לנסות data provider אחר (Plaid/MX/Finicity), או להשתמש ב‑manual account, או לבדוק known issues. זה “multi-path recovery” שמקטין נטישה. (וודאות: גבוהה) citeturn13view0  
Copilot: “Not on Plaid?” כחלק מה‑flow. (וודאות: גבוהה) citeturn18view0  
Cleo: framing של “זה כנראה בגלל שהבנק איטי, נסו שוב מאוחר יותר” (שומר אמון) אבל פחות “פתרון מיידי”. (וודאות: גבוהה) citeturn17view0  

**האם אפשר לתת ערך בלי חיבור בנק?**
כן—וזה נראה כמו מנגנון שמפחית נטישה אצל חששנים: Copilot מציע “spin/test drive” לפני חיבור חשבון. citeturn19view0  
בישראל, כספיון בחרה בפתרון מקומי שמדמה משתמש בדפדפן (screen scraping) ומציגה שקיפות לגבי סיכוני סיסמה—שזה מייצר אמון מסוג אחר (“הכל אצלך”). citeturn21view0  
מסקנה (וודאות: בינונית): מתן “ערך ראשוני” ללא חיבור (למשל demo, תבניות, או manual mode) הוא כלי משמעותי להורדת חרדת אמון ולהקטנת drop‑off בשלב הרגיש. citeturn6search1turn19view0turn42search13  

**מה המצב בישראל? (בנקאות פתוחה)**
בנק ישראל מתאר שבנקאות פתוחה מאפשרת ללקוחות לשתף צדדים שלישיים במידע פיננסי בהסכמתם, ושנבנה סטנדרט אחיד שמסדיר גם הגנת מידע וניהול סיכונים. בנוסף מצוין שהסטנדרט הטכנולוגי מבוסס NextGenPSD2 עם התאמות לישראל. citeturn48view0  
כיוון מוצרי: זה תומך אונבורדינג מבוסס **Consent** במקום “תן סיסמה”—מה שמיישר קו עם data‑backed עדיפות של Open Banking על screen scraping במדדים של conversion ואמינות (בהינתן זמינות מספקת של APIs). citeturn48view0turn36view0  

### Onboarding personas: למה One size does not fit all ומה עובד בפועל
כמעט כל המתחרים שלכם מייצרים בפועל “מספר מוצרים בתוך מוצר” (תקציב, חיסכון, חובות, מנויים, יעדים). לכן flow יחיד מייצר עומס ותחושת “לא בשבילי”.

**Intent-based routing (“מה מביא אותך לכאן?”) — האם זה עובד?**  
מצאתי Case study טוב (לא פיננסי, אבל מתודולוגית חזק) של Rows: הם הוסיפו question ב‑set-up moment כדי ללמוד intent (“what do you envision using Rows for”). הם מדווחים שהשפעת ההארכה על completion rate הייתה קטנה (91% לעומת 93%, כ‑2% ירידה) ואפילו הגדירו KPI מפורש לאפשרות שהשאלה תפגע completion. citeturn26view0  
הלקח הישיר ל‑PFM: אפשר לשאול שאלה אחת של intent בלי “לשבור” completion, כל עוד העיצוב מפחית דיסטרקציות והערך ברור (וודאות: בינונית—הקשר שונה, אבל הדפוס של set-up question + KPI ברור). citeturn26view0  

**הצעה לפרסונות וניתוב (יישומי במיוחד לתקציב)**
לפי מוטיבציה: “בחובות” צריך quick win של שליטה בהתחייבויות קבועות/מינימום תשלומים; “לחסוך” צריך מטרה+אוטומציה; “סקרן” צריך demo/insights בלי מחויבות; “בן/בת זוג ביקש/ה” צריך Household/שיתוף. (וודאות: בינונית; מיפוי מוצרי, דורש אימות)  
לפי יכולת טכנית: power user ירצה import/export, rules, קטגוריות מתקדמות; first-time PFM user צריך 1–2 החלטות בלבד בהתחלה ותמיכה הקשרית במקום tutorial ארוך. (וודאות: בינונית; נתמך ע"י NN/g על בעיית tutorials והיתרון של contextual help) citeturn42search0turn6search2  
לפי מבנה משפחתי: זוג/משפחה צריכים שיתוף והרשאות; Monarch למשל מאפשר household members, אבל גם מציין שאין אפשרות להסתיר חשבונות/עסקאות בין בני הבית—דבר שיכול לייצר חיכוך אמיתי בשיתוף. (וודאות: גבוהה לגבי המגבלה) citeturn13view0  

### Anti-patterns: מה לא לעשות באונבורדינג של אפליקציית תקציב
להלן 7 טעויות קלאסיות (עם “מי עושה”, “מה הבעיה”, ומה האלטרנטיבה). היכן שאין ראיית‑מסך, מדובר בהסקה מתוך התיעוד והמודל (מסומן).

**Tutorial hell (סיור ארוך בתחילת הדרך)**  
בעיה: NN/g מציין ש‑tutorials נוטים להפריע, לא בהכרח משפרים ביצועים, ונשכחים מהר; עדיף contextual help שמופעל בעת צורך. citeturn42search0  
מי נופל בזה בקטגוריה: לא מצאתי מקור פומבי שמראה tutorial ספציפי ארוך לאחת מה‑7, לכן **לא טוען**.  
אלטרנטיבה: checklist קצר (כמו Monarch) + “Just‑in‑time tips” אחרי שהמשתמש כבר רואה דאטה. citeturn13view0turn42search0  

**Permission overload (בקשות הרשאה מוקדם מדי, למשל notifications)**  
בעיה: Apple HIG ממליץ לא לבקש הרשאה בהשקה אלא כשהיא באמת נדרשת, ולהסביר למה; NN/g מדגיש timing/content/יכולת לשנות החלטה. citeturn42search13turn42search3  
מי: לפי Mobbin, Cleo כולל notification setup כחלק מה‑onboarding (בינונית; מקור צד ג’). citeturn22search12  
אלטרנטיבה: לבקש notifications רק אחרי שהמשתמש קיבל “תובנה ראשונה”, ולהציג pre‑prompt: “רוצה התראה כשחרגת ב‑Groceries?”. (וודאות: בינונית) citeturn42search13  

**Information overload (שאלות רבות לפני value)**  
בעיה: כל שאלה היא “החלטה” שמגדילה עומס. NN/g מציע progressive disclosure כדי לאזן בין פשטות לעומק. citeturn6search2  
מי: YNAB הוא דוגמה מוצהרת ל‑setup שיכול לקחת 20–30 דקות לפני תחושת “מוכן”. זה לא בהכרח “רע” — אבל זה anti‑pattern אם קהל היעד שלכם רחב/low intent. citeturn7view0  
אלטרנטיבה: להתחיל עם 1–2 קטגוריות בלבד או יעד אחד, ולפתוח את שאר הקטגוריות בהמשך. (וודאות: בינונית) citeturn6search2  

**Blank slate (מסך ריק או “חבר בנק כדי לראות משהו”)**  
בעיה: Empty state לא אמור להיות “כלום”; הוא אמור לתת נתיב פעולה ותיאור מצב. citeturn6search1  
מי: Monarch מתאר שמיד ב-login ראשון מתבקשים לחבר חשבון. אם אין demo/preview, זה עלול להרגיש “ריק עד שתיתן לי בנק”. (וודאות: בינונית) citeturn13view0turn6search1  
אלטרנטיבה: demo mode כמו Copilot (“spin before you connect”), או תבנית מוכנה כמו YNAB. citeturn19view0turn7view0  

**False promises (הבטחות ערך בלי יכולת לממש אם החיבור איטי/נכשל)**  
בעיה: אם promise הוא “מיידי” אבל sync יכול לקחת שעות, המשתמש מרגיש מרומה. Rocket Money מודה שיכול לקחת עד 24 שעות. citeturn44view0  
אלטרנטיבה: להפוך את זמן הסנכרון ל‑UX: progress ברור, what’s happening, ותועלת ביניים (למשל “בינתיים: הנה איך נסווג הוצאות”). (וודאות: בינונית) citeturn6search1turn6search3  

**Single point of failure בחיבור חשבונות (אין plan B)**  
בעיה: אם bank linking נכשל ואין חלופה, TTV מתאפס.  
מי (לטובה): Monarch מציג חלופות (provider אחר, manual account), Copilot מציג fallback “Not on Plaid?”. citeturn13view0turn18view0  
אלטרנטיבה: multi-provider + manual/CSV + “continue without linking”. (וודאות: גבוהה לעיקרון; יעילות מספרית תלויה) citeturn13view0turn18view0turn21view0  

**חוסר שקיפות באמון (security/privacy) לפני בקשת בנק**  
בעיה: מסירת גישה פיננסית היא רגע חשדני (כמו הרשאות מובייל). Apple HIG ממליץ להסביר למה צריך, ולהימנע מבקשה ב‑launch אם לא הכרחי. citeturn42search13  
מי (לטובה): Cleo מפרטת encryption + Plaid + read-only; כספיון מפרט “ריצה מקומית” ומזהיר על סיכוני סיסמא. citeturn47view0turn21view0  
אלטרנטיבה: Trust screen קצר לפני “Connect”, עם 3–4 נקודות (“read‑only”, “you control”, “certified provider”, “revoke anytime”). (וודאות: בינונית) citeturn42search3turn35search0turn47view0  

## Ideal onboarding flow
להלן הצעה ראשונית ל‑onboarding אופטימלי באפליקציית תקציב (PFM) שמנסה למקסם Activation ולהקטין נטישה. בכל שלב: **Action**, **User load**, **Value**, ו‑וודאות.

**שלב פתיחה: Welcome קצר שמתחייב לערך אחד**
Action: מסך פתיחה עם הבטחה אחת ברורה (לדוגמה: “תראה איפה הכסף שלך נעלם החודש, ואז נגדיר יחד 1‑2 צעדים לשליטה”).  
User load: נמוך.  
Value: מכוון ציפיות ומגדיר תוצאה.  
וודאות: בינונית (עקרון כללי; נתמך ע"י TTV כמדד ותפקיד ה‑first week) citeturn6search3turn33view0  

**שאלת Intent אחת**
Action: “מה מביא אותך לכאן?” (בחירה אחת: חובות / חיסכון / שליטה בהוצאות / סקרנות / ניהול זוגי).  
User load: נמוך.  
Value: מאפשר התאמת מסרים ו‑next steps.  
וודאות: בינונית (נתמך ע"י Case study של Rows שמראה ששאלה נוספת לא בהכרח פוגעת completion משמעותית) citeturn26view0  

**בחירה בין שני מסלולי התחלה**
Action: בחירה:  
A) **Connect accounts (מומלץ)**  
B) **Try demo / Manual mode (בלי חיבור)**  
User load: נמוך (בחירה).  
Value: מוריד חרדת אמון ומקטין blank slate.  
וודאות: גבוהה שיש ערך ל‑demo (Copilot עושה זאת במפורש). citeturn19view0turn6search1  

**Trust & consent screen לפני חיבור**
Action: pre‑prompt שמסביר: “קריאה בלבד”, “ביטול הרשאה בכל רגע”, “ספק מאושר/מאובטח”, “מה נקבל מזה בשלב הבא”.  
User load: נמוך.  
Value: בניית אמון רגע לפני הפעולה הרגישה.  
וודאות: גבוהה לעיקרון timing/explain (Apple HIG + NN/g על permissions). citeturn42search13turn42search3  

**חיבור חשבונות עם Multi-path recovery**
Action: חיבור Open Banking (אם זמין) / Aggregator; ואם נכשל: “נסה ספק אחר / CSV / הוסף ידנית / המשך בלי חיבור”.  
User load: בינוני (תהליך חיצוני + MFA).  
Value: מונע “סוף דרך”.  
וודאות: גבוהה ש‑fallbackים קיימים אצל מתחרים (Monarch/Copilot), וש‑Open Banking מציג conversion/אמינות עדיפים מול screen scraping לפי Frollo. citeturn13view0turn18view0turn37view0turn36view0  

**זמן סנכרון כ‑UX ולא כ‑loading**
Action: בזמן עיבוד נתונים: הצג progress אמיתי + “בינתיים” (דוגמה: 3 תובנות דמו/כללים להסבר קטגוריות).  
User load: נמוך.  
Value: מונע נטישה בזמן המתנה; מקצר TTV נתפס.  
וודאות: בינונית (מבוסס empty state guidelines + העובדה שסנכרון יכול לקחת זמן בפועל). citeturn6search1turn44view0  

**First Value screen אחד, חד, תוצאתי**
Action: מסך אחד שמציג “תמונת מצב” *אחת*: Top 3 קטגוריות + “Left to spend”/“Net this month”/“Recurring subscriptions found”.  
User load: נמוך.  
Value: Aha ראשוני.  
וודאות: גבוהה שהמודלים האלה עובדים כ‑first value אצל Rocket Money/Copilot/Poalim UP (רשימת מנויים / overview / שיקוף תמונת מצב). citeturn45view0turn18view0turn4view0  

**Micro‑commitment אחד**
Action: “בחר קטגוריה אחת לשיפור” ואז “קבע תקרת תקציב אחת” (עם המלצה אוטומטית על בסיס היסטוריה).  
User load: נמוך‑בינוני (החלטה אחת).  
Value: הופך insight לפעולה → מגדיל סיכוי להמשך שימוש.  
וודאות: גבוהה שקיים מנגנון המלצות תקציב על בסיס היסטוריה אצל Rocket Money/Copilot. citeturn20search2turn18view0  

**Checklist קצר (progressive) במקום tutorial**
Action: checklist של 3 צעדים בלבד (“אשר 10 טרנזקציות”, “קבע תקציב נוסף”, “הפעל התראת חריגה”).  
User load: נמוך.  
Value: מסלול ברור בלי עומס.  
וודאות: גבוהה ש‑checklist עובד כ‑pattern (Monarch). citeturn13view0  

**רק אחרי value: בקשת notifications “בזמן אמת”**
Action: בקש הרשאת notifications רק כאשר יש טריגר ברור (“רוצה התראה כשחרגת?”).  
User load: נמוך.  
Value: grant rate גבוה יותר/יותר אמון.  
וודאות: גבוהה (Apple HIG: להמתין עד שימוש בפיצ’ר שדורש הרשאה; NN/g: timing/content). citeturn42search13turn42search3  

## פערים במידע
לא מצאתי מחקר פומבי שמשווה *ישירות* completion rates בין **Setup-first (YNAB-like)** לבין **Connect-first (Rocket-like)** בתוך עולם אפליקציות תקציב צרכניות, באותה מתודולוגיה ועל אותם קהלים. מה שיש הוא בעיקר benchmark כללי על Activation/Retention לפי תעשייה (Amplitude/Mixpanel) ולא השוואה בין ארכיטקטורות אונבורדינג ספציפיות. citeturn33view0turn30view0  
בכמה אפליקציות (במיוחד Cleo) אין תיעוד רשמי פומבי שמפרט את כל מסכי האונבורדינג, ולכן חלק מהאפיון נשען על flow repositories (כמו Mobbin) או אינדיקציות מ‑Help Center—מה שמוריד וודאות לגבי זמן/מספר מסכים מדויק. citeturn22search12turn17view0  
לישראל: דף gov.il הרלוונטי ל”שירות מידע פיננסי” לא היה נגיש בכלי בזמן המחקר (שגיאת 502), ולכן הסתמכתי על מקורות בנק ישראל והדגמות של בנקים (למשל פועלים) כדי למסגר את ההיבט הרגולטורי והפרקטי. citeturn48view0turn4view0turn5search4  
אין לי נתונים פומביים מהימנים על conversion rate של **Manual entry** או **CSV upload** לעומת חיבור אוטומטי, ולכן לא נתתי מספרים.  
גם ל‑“בנקאות בתוך הבנק” חסרים פרטי אונבורדינג in‑app (מסכי opt‑in/הסכמה/הדרכה). בניתוח הסתמכתי על תיאור פיצ’רים בדפי הבנק. citeturn4view0  

## המלצות
להלן 7 המלצות מדורגות לפי Impact × Effort (הערכה). כל המלצה מנוסחת כך שתהיה “מבחן A/B” ולא רק עיקרון.

**dual-path onboarding: Connect עכשיו או Demo/Manual**  
Impact: גבוה | Effort: בינוני  
למה: מאפשר לכם לתת ערך גם לחששנים/low‑intent ולהקטין blank slate; זה דפוס שעולה במפורש ב‑Copilot (“test drive”). citeturn19view0turn6search1  

**Trust-first screen לפני חיבור + הסבר read-only + revoke anytime**  
Impact: גבוה | Effort: נמוך  
למה: חיבור בנק הוא “permission request” אקסטרה‑רגיש; Apple HIG ו‑NN/g ממליצים על timing נכון והסבר ברור. citeturn42search13turn42search3  

**Multi-path recovery בחיבור חשבונות (provider נוסף / CSV / manual)**
Impact: גבוה | Effort: גבוה  
למה: Monarch ו‑Copilot מראים ש‑fallback בתוך ה‑flow מצמצם “dead end”. בנוסף, בעולם Open Banking יש עדויות ש‑Open Banking עדיף ב‑conversion/אמינות לעומת screen scraping. citeturn13view0turn18view0turn37view0turn36view0  

**למדוד TTV אמיתי ולהפריד אותו מ‑completion**
Impact: גבוה | Effort: נמוך  
למה: Amplitude מבדיל בין activation לבין TTV (ערך אמיתי). בלי ההפרדה אתם עלולים “לשפר completion” ולהחמיר retention. citeturn6search3turn33view0  

**First Value screen אחד וחד + micro-commitment אחד**
Impact: גבוה | Effort: בינוני  
למה: Rocket Money מראה Aha מוקדם (מנויים/קטגוריזציה) שיכול לבוא מיד אחרי connect. Copilot מראה ערך של קטגוריות/ביקורת טרנזקציות. הפכו את זה למסך אחד + פעולה אחת. citeturn45view0turn18view0  

**Progressive disclosure דרך checklist קצר (3 צעדים) במקום tutorial**
Impact: בינוני‑גבוה | Effort: בינוני  
למה: Monarch משתמש ב‑checklist; NN/g מזהיר מ‑tutorials ומעדיף contextual help. citeturn13view0turn42search0  

**Intent question אחת בתחילת הדרך ושימוש בה רק למסרים/ברירת‑מחדל**
Impact: בינוני | Effort: נמוך  
למה: Rows מראים שניתן להוסיף set‑up question בלי פגיעה גדולה ב‑completion (לפחות במקרה שלהם). השתמשו בזה לבחירת “מסך ערך ראשון” ותבנית התחלתית. citeturn26view0  

## מקורות
YNAB: The Ultimate Get Started Guide (כולל הערכת 20–30 דקות, שלבי קטגוריות/חשבונות/הקצאה) citeturn7view0  
YNAB: 34‑day free trial + “no credit card required” (דף trial + pricing) citeturn9search0turn9search4  
Monarch: Pricing (“Your first week is on us”, $99.99/year) citeturn12view0  
Monarch: Getting Started (prompt ל‑connect + checklist; data providers; fallback/Manual) citeturn13view0  
Copilot: אתר רשמי (“test drive … before you connect”) + תמחור citeturn19view0  
Copilot: Quick Start Guide (חיבור חשבונות, Not on Plaid?, trial דורש בחירת subscription) citeturn18view0  
Cleo: Plans & pricing (Plus/Pro/Builder) citeturn46view0  
Cleo: Save page (Plaid, 256-bit encryption, read-only) citeturn47view0  
Cleo: Help Center (שגיאות חיבור בנק, retry later) citeturn17view0  
Cleo: Mobbin onboarding flow summary (welcome → account creation → bank linking → notifications) citeturn22search12  
Rocket Money: תמחור (Free + Premium pay‑what‑you‑think‑is‑fair + 7‑day trial; תיאור baseline onboarding) citeturn43view0  
Rocket Money: FAQ (Aha: recurring charges list; budgeting auto categorization) citeturn45view0  
Rocket Money: Help Center (time to first sync: עד 15 דקות, לפעמים עד 24 שעות) citeturn44view0  
Rocket Money: Creating a Budget (המלצות תקציב מבוסס טרנזקציות) citeturn20search2  
כספיון: דף רשמי (ריצה מקומית, screen scraping, זמן import, שקיפות סיכונים) citeturn21view0  
בנק הפועלים: UP לניהול תקציב (שיקוף תמונת מצב, קטגוריזציה, drag לתיקון, השוואה לאחרים) citeturn4view0  
בנק ישראל: בנקאות פתוחה (סטנדרט NextGenPSD2 מותאם לישראל; שיתוף מידע בהסכמה) citeturn48view0  
Frollo: Open Banking vs Screen Scraping (consent conversion + reliability metrics) citeturn36view0turn37view0  
Plaid: OAuth guide (שיפור conversion עד 15pp עם SDKs לעומת iFrames) citeturn35search0  
Amplitude: Time to Value definition והבחנה מ‑activation citeturn6search3  
Amplitude: Financial services benchmarks (early activation ↔ retention, נתוני 3‑month) citeturn33view0  
Mixpanel Benchmarks Report 2024 (week‑one retention ירד; finserv 51%→27%) citeturn30view0turn30view1  
NN/g: Progressive Disclosure citeturn6search2  
NN/g: Empty states guidelines citeturn6search1  
NN/g: Onboarding tutorials vs contextual help citeturn42search0  
NN/g: Mobile permission requests citeturn42search3  
Apple HIG: Privacy permission timing (“wait to request permission…”) citeturn42search13