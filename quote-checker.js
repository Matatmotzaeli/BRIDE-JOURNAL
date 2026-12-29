/* Bridehood offer checker. Reference: user-supplied 2026 rate list. Local UI-only estimates; no writes to user data. */
(function(){
"use strict";
const GROUPS=[{"group":"ספקים גדולים","items":[{"id":"hall","name":"אולם","unit":"למנה","variants":[{"id":"center-summer","label":"מרכז, קיץ","min":420,"max":550},{"id":"center-winter","label":"מרכז, חורף","min":340,"max":430},{"id":"periphery","label":"צפון / דרום","min":200,"max":330}],"includes":["הגברה ותאורה כלולות במנה","עיצוב בסיסי של האולם","בר אלכוהול כלול","טעימות לפני סגירה","דמי חליצה ומזיגה כלולים","שעת הארכה"],"checks":["מה בדיוק כלול במנה, ומה משלמים עליו בנפרד? תוספות לאורח מתכפלות מהר: דמי חליצה ומזיגה לבד הם כ־20 ₪ לאדם, וב־300 אורחים זה כבר 6,000 ₪.","טיפים: כ־1,500 ₪ לרב מלצרים מראש, או 50 ₪ למלצר ו־100 ₪ לברמן — סוגרים את זה מראש, לא בליל האירוע.","שעות נוספות: עד איזו שעה האולם שלכם, וכמה עולה שעת הארכה? באולמות זה נע בדרך כלל סביב 1,500–4,000 ₪ לשעה, וזה לא כולל את השעות הנוספות של הדי־ג׳יי והצלמים.","הגברה ותאורה: בדקו שלא משלמים פעמיים, גם במנה וגם בנפרד. ואם לאולם אין הגברה לחופה, מישהו אחר יצטרך להביא אותה."],"guests":true},{"id":"sound","name":"הגברה ותאורה","unit":"לאירוע","variants":[{"id":"std","label":"מטעם האולם","min":5000,"max":12000,"approx":false}],"includes":["הגברה לחופה (אם לאולם אין, או שהחופה רחוקה מהרחבה)","תאורת רחבה","מסכים / מקרן","טכנאי צמוד כל הערב","שעות נוספות כלולות / עד סוף האירוע"],"checks":["מה כבר כלול במנה של האולם? לא משלמים פעמיים על אותו דבר.","האם ההגברה מכסה גם חופה וגם רחבה, או שכל אזור בנפרד? הגברה נפרדת לחופה היא בדרך כלל תוספת של כ־500–1,500 ₪.","שעות נוספות: עד איזו שעה הטכנאי והציוד נשארים, וכמה עולה שעה נוספת אם מאריכים? סוגרים את זה מראש, לא באמצע הרחבה."]},{"id":"producer","name":"מפיק / מנהל אירוע","unit":"לאירוע","variants":[{"id":"day","label":"מנהל חיצוני ליום עצמו","min":1200,"max":3500,"approx":false},{"id":"partial","label":"הפקה חלקית","min":6000,"max":15000,"approx":false},{"id":"full","label":"הפקה מלאה","min":12000,"max":null,"approx":false}],"includes":["ניהול ספקים ביום האירוע","ליווי בפגישות עם ספקים","בניית תקציב ומעקב","צוות עוזרים ביום האירוע","שעות נוספות כלולות / עד סוף האירוע"],"checks":["מה בדיוק הוא עושה, ומה נשאר עליכם? שיהיה כתוב.","האם יש לו צוות ביום עצמו או שהוא לבד?","שעות נוספות: מאיזו שעה עד איזו שעה הוא שם, ומה קורה אם האירוע מתארך? אצל מנהל ליום עצמו זה חייב להיות כתוב מראש.","האם הוא מקבל עמלות מהספקים שהוא ממליץ עליהם?"]},{"id":"rsvp","name":"אישורי הגעה","unit":"לרשומה","variants":[{"id":"std","label":"עם הודעות ושיחות","min":1.8,"max":2.5,"approx":false}],"includes":["סבבי הודעות וואטסאפ","שיחות טלפון למי שלא ענה","הושבה במערכת","עדכונים בזמן אמת"],"checks":["רשומה היא מספר טלפון אחד, לא אורח אחד. זוג עם טלפון אחד = רשומה אחת.","כמה סבבי הודעות ושיחות כלולים במחיר?","האם ההושבה במערכת כלולה או בתוספת?"]},{"id":"seating","name":"דיילת הושבה","unit":"לדיילת","variants":[{"id":"std","label":"לדיילת אחת","min":400,"max":700,"approx":false}],"includes":["בניית ההושבה איתכם מראש","קבלת אורחים בכניסה","טיפול בשינויים בערב עצמו","שעות נוספות כלולות / עד סוף קבלת הפנים וההושבה"],"checks":["לא משתלם אם לא מבצעים איתכם את ההושבה מראש.","כמה דיילות צריך לכמות האורחים שלכם?","שעות נוספות: עד איזו שעה הדיילת נשארת, וכמה עולה אם צריך אותה יותר?"]},{"id":"dj","name":"די־ג׳יי","unit":"לאירוע","variants":[{"id":"std","label":"די־ג׳יי לאירוע","min":5000,"max":10000,"approx":false}],"includes":["זמר / זמרת לחופה","נגן חי (סקסופון / כינור / מתופף)","הגברה נפרדת לחופה (אם לאולם אין, או שהחופה רחוקה מהרחבה)","מוזיקה לקבלת פנים","עמדת אפטר ברחבה","שעה נוספת / ללא הגבלת זמן"],"checks":["זמר לחופה, נגן חי, הגברה לחופה ועמדת אפטר משנים את המחיר — מה מהם כלול אצלכם? עמדת אפטר לבד מתומחרת בדרך כלל בעוד 1,000–2,000 ₪.","הגברה לחופה: אם לאולם יש מערכת שמכסה את החופה, לא צריך לשלם על זה בנפרד. אם אין, או שהחופה רחוקה מהרחבה, זו תוספת של כ־500–1,500 ₪.","שעות נוספות: עד איזו שעה הוא נשאר, וכמה עולה שעה נוספת? בדרך כלל כ־400–1,000 ₪ לשעה, אז סוגרים מראש ולא כשהרחבה בשיאה.","מי בדיוק מגיע לנגן, הוא או מישהו מטעמו?"]},{"id":"rabbi","name":"רב לחופה","unit":"לחופה","variants":[{"id":"private","label":"רב פרטי","min":1500,"max":3500},{"id":"rabanut","label":"דרך הרבנות","min":0,"max":0,"freeNote":"כלול באגרת הרישום"},{"id":"tzohar","label":"רבני צהר","min":0,"max":0,"freeNote":"לא גובים על החופה"}],"includes":[],"checks":["קודם כול בודקים מאיפה הרב: דרך הרבנות זה כלול באגרת הרישום, רבני צהר לא גובים על החופה (בדקו תנאים), ורב פרטי זה 1,500–3,500 ₪. זה כל ההבדל במחיר.","אם משלמים לרב פרטי, ודאו שהוא מוסמך ושהנישואין יירשמו כמו שצריך."]},{"id":"photo-stills","name":"צלם סטילס","unit":"לחבילה","variants":[{"id":"std","label":"צלם סטילס ליום מלא","min":5000,"max":9000}],"includes":["צלם נוסף","אלבום מודפס מעוצב","אלבומי הורים","צילומי התארגנות מהבוקר","צילומי זוגיות / Save the Date","טראש דה דרס","גלריה דיגיטלית ערוכה לשיתוף","שעה נוספת / עד סוף הרחבה"],"checks":["צלם נוסף, אלבום, אלבומי הורים וצילומי זוגיות הם תוספות שמתומחרות בנפרד — מה מהם כבר בפנים, ומה יעלה עוד?","שעות נוספות: כמה שעות צילום כלולות, מאיזה שלב של היום, ומה עולה שעה נוספת? בדרך כלל כ־400–1,000 ₪ לשעה.","כמה תמונות ערוכות מקבלים, באיזו איכות, ותוך כמה זמן?","המחיר כולל מע״מ ונסיעות, או שזה יופיע אחר כך בהפתעה?"]},{"id":"photo-video","name":"צלם וידאו","unit":"לחבילה","variants":[{"id":"std","label":"צלם וידאו ליום מלא","min":4000,"max":8000}],"includes":["צלם וידאו נוסף","רחפן","סרט מלא, 30–60 דקות","סרט היילייטס / קליפ קצר","טיזר / ריל לרשתות","צילומי התארגנות מהבוקר","שעה נוספת / עד סוף הרחבה"],"checks":["צלם נוסף, רחפן, סרט מלא וטיזר הם תוספות שמתומחרות בנפרד — מה מהם כבר בפנים? היילייטס לבד זה לא סרט מלא.","שעות נוספות: כמה שעות צילום כלולות, ומה עולה שעה נוספת? בדרך כלל כ־400–800 ₪ לשעה.","מקבלים גם את חומרי הגלם? תוך כמה זמן מקבלים את הסרט?","רחפן: מותר להטיס אותו במקום האירוע שלכם? יש מקומות שאסור.","סטילס ווידאו יחד בחבילה אחת זה בדרך כלל 10,000–15,000 ₪. אם סוגרים בנפרד, תוודאו שהסכום הכולל לא בורח משם."]},{"id":"social","name":"צילום סושיאל","unit":"לאירוע","variants":[{"id":"std","label":"לפי שעות ליווי","min":1700,"max":6000,"approx":false}],"includes":["ליווי מההתארגנות","עריכת רילז תוך כדי","תוכן גם לאירועים נלווים","שעות נוספות כלולות / עד סוף הרחבה"],"checks":["כמה שעות ליווי בדיוק, ומאיזה שלב של היום?","שעות נוספות: החבילות כאן לפי שעות, אז סוגרים מראש כמה עולה שעת ליווי נוספת אם הערב מתארך.","מומלץ חבילה שכוללת גם אירועים נוספים מוזלים, כמו חינה או רווקות."]},{"id":"magnets","name":"מגנטים ומזכרות","unit":"לאירוע","variants":[{"id":"std","label":"לפי שעות ועמדות","min":1500,"max":3500,"approx":false}],"includes":["שתי עמדות","בלוקים / מסגרות","הדפסה ללא הגבלה","שעה נוספת / עד סוף הרחבה"],"checks":["שאלו עד מתי נשארים. מגנטים שנגמרים באמצע הרחבה זה מבאס.","שעות נוספות: בדרך כלל כ־200–500 ₪ לשעה נוספת, לפי מספר אנשי הצוות. סוגרים מראש.","כמה עמדות, ולכמה שעות?"]},{"id":"designer","name":"מעצבת אירוע","unit":"לאירוע","variants":[{"id":"std","label":"חופה ומרכזי שולחנות","min":8000,"max":18000,"approx":false}],"includes":["עיצוב חופה","מרכזי שולחנות","פרחים טריים","שילוט ומיתוג","הקמה ופירוק כלולים, גם אם האירוע מתארך"],"checks":["הטווח הזה לאירוע של כ־300 אורחים. יותר שולחנות = יותר כסף.","שעות נוספות: מתי מקימים, מתי מפרקים, והאם הארכת האירוע משנה את מחיר הפירוק?","מה קורה לפרחים בסוף הערב, נשארים אצלכם?"]},{"id":"fireworks","name":"זיקוקים ועשן","unit":"לאפקט","variants":[{"id":"std","label":"לסלואו או לחופה","min":1500,"max":1500,"approx":true}],"includes":["עשן כבד לסלואו","זיקוקים קרים לחופה"],"checks":["האולם מאשר את זה? יש אולמות שלא.","מי מפעיל, והאם זה מתואם עם הדי־ג׳יי והצלם?"]},{"id":"alcohol","name":"אלכוהול","unit":"לאירוע של 300","variants":[{"id":"std","label":"כמה סוגים, כולל שוטים","min":7000,"max":7000,"approx":true},{"id":"upgrade","label":"שדרוג בר (לאורח)","unit":"לאורח","min":25,"max":45,"approx":false}],"includes":["שוטים לרחבה","יין לשולחנות","בירות","בר קוקטיילים"],"checks":["המחיר לאירוע של כ־300 אורחים. פחות אורחים, פחות אלכוהול.","אם מביאים מבחוץ, בדקו דמי חליצה מול האולם, כ־20 ₪ לאדם."],"guests":true},{"id":"glow","name":"זוהרים לרחבה","unit":"לחבילה","variants":[{"id":"std","label":"חבילת זוהרים","min":1000,"max":2000,"approx":false}],"includes":["משקפיים זוהרים","מקלות אור","כובעים / אביזרים"],"checks":["עדיף להזמין מהאינטרנט. באמת, חצי מחיר.","כמה יחידות בחבילה, ומספיק לרחבה שלכם?"]},{"id":"gummies","name":"גומי לבר","unit":"לחבילה","variants":[{"id":"std","label":"גומי לבר","min":300,"max":500,"approx":false}],"includes":["כמה סוגי גומי","צנצנות ומלקחיים"],"checks":["כמה קילו, ולכמה אורחים זה מחושב?"]},{"id":"attractions","name":"אטרקציות חיצוניות","unit":"לאטרקציה","variants":[{"id":"std","label":"כל אטרקציה בנפרד","min":1500,"max":null,"approx":false}],"includes":["מפעיל צמוד","הקמה ופירוק","חומרים ללא הגבלה","שעות נוספות כלולות / עד סוף הרחבה"],"checks":["כל אטרקציה מינימום 1,500 ₪: עמדת קוקטיילים, קיר משקפיים ועוד.","כמה שעות היא פעילה, ומתי בדיוק בערב?","שעות נוספות: כמה עולה שעה נוספת של המפעיל אם הרחבה לא נגמרת?"]}]},{"group":"לבוש ונראות","items":[{"id":"dress","name":"שמלת כלה","unit":"לשמלה","variants":[{"id":"std","label":"השכרה / קנייה","min":5000,"max":20000,"approx":false}],"includes":["הינומה","תיקונים והתאמות","שמלה שנייה לריקודים","ניקוי אחרי האירוע"],"checks":["השכרה, קנייה, יד שנייה ומיקום בארץ משנים הכול.","הינומה לרוב כלולה בשמלה. תכשיטים תלוי אם אמיתיים או לא.","כמה מדידות ותיקונים כלולים במחיר?"]},{"id":"shoes","name":"נעלי כלה","unit":"לזוג","variants":[{"id":"std","label":"זוג נעליים","min":300,"max":300,"approx":true}],"includes":["זוג שני לריקודים"],"checks":["תמדדו עם השמלה, ותזכרו שתרקדו בהן כל הערב."]},{"id":"getting-ready-outfit","name":"בגד התארגנות","unit":"לפריט","variants":[{"id":"std","label":"חלוק / פיג׳מה / סט","min":300,"max":700,"approx":false}],"includes":["רקמה עם שם / תאריך","סט גם למלוות"],"checks":["תלוי מאיפה קונים. אותו חלוק בדיוק עולה כפול בחנות כלות."]},{"id":"makeup","name":"איפור כלה","unit":"לכלה","variants":[{"id":"std","label":"כולל ניסיון, בלי ליווי","min":1800,"max":5000,"approx":false},{"id":"escort","label":"עם ליווי לכל הערב","min":1800,"max":7000,"approx":false}],"includes":["איפור ניסיון","איפור למלוות / לאמא","ערכת טאץ׳־אפ","הגעה למקום ההתארגנות"],"checks":["איפור ושיער בנפרד. אל תתבלבלו בין ההצעות.","אם יש ליווי, עד איזו שעה היא נשארת?","כמה עולה לאפר מלווה או אמא בנוסף?"]},{"id":"hair","name":"שיער כלה","unit":"לכלה","variants":[{"id":"std","label":"כולל ניסיון, בלי ליווי","min":1400,"max":4000,"approx":false},{"id":"escort","label":"עם ליווי לכל הערב","min":1400,"max":6000,"approx":false}],"includes":["ניסיון שיער","תוספות שיער","שיער למלוות / לאמא","הגעה למקום ההתארגנות"],"checks":["אם יש ליווי, עד איזו שעה היא נשארת?","תוספות שיער כלולות או בתוספת תשלום?"]},{"id":"suit","name":"חליפת חתן","unit":"לחליפה","variants":[{"id":"std","label":"חליפה","min":2000,"max":4000,"approx":false}],"includes":["חולצה","נעליים","תיקוני חייט"],"checks":["חולצה כ־300 ₪, נעליים 400–800 ₪. תוודאו מה כבר בפנים."]},{"id":"bouquet","name":"זר כלה","unit":"לזר","variants":[{"id":"std","label":"זר טרי בהתאמה אישית","min":350,"max":700,"approx":false}],"includes":["זר לזריקה","בוטונייר לחתן"],"checks":["מי מביא את הזר למקום ההתארגנות, ובאיזו שעה?"]},{"id":"car","name":"קישוט רכב","unit":"לרכב","variants":[{"id":"std","label":"פרחים והתקנה","min":250,"max":600,"approx":false}],"includes":["התקנה בבוקר האירוע","סרטים / שלט"],"checks":["המחיר לפי פרחים והתקנה. מי מתקין ומתי?"]},{"id":"rings","name":"טבעות","unit":"לזוג","variants":[{"id":"std","label":"זוג טבעות","min":2500,"max":4000,"approx":false}],"includes":["חריטה פנימית","אחריות ושינוי מידה"],"checks":["איזה זהב, כמה קראט, ומה משקל הטבעת? שם מסתתר המחיר."]}]},{"group":"רבנות ועוד","items":[{"id":"fee","name":"אגרת רישום נישואין","unit":"לזוג","variants":[{"id":"full","label":"מחיר מלא 2026","min":844,"max":844,"approx":true},{"id":"discount","label":"עם הנחה 40%","min":506,"max":506,"approx":true}],"includes":["רב מטעם הרבנות לחופה"],"checks":["הנחה 40%, כ־506 ₪, לסטודנטים, חיילים, שירות לאומי ועולים חדשים, עם אישור.","זו אגרה קבועה. אם מישהו מבקש יותר, תשאלו על מה."]},{"id":"jewish-proof","name":"הוכחת יהדות","unit":"לאדם","variants":[{"id":"std","label":"לפי המועצה הדתית","min":800,"max":800,"approx":true}],"includes":["פתיחת תיק בבית הדין"],"checks":["לפי המועצה הדתית, כ־800 ₪. בדקו זכאות להנחה לפני שמשלמים."]},{"id":"tallit","name":"טלית לחתן","unit":"לטלית","variants":[{"id":"std","label":"לפי איכות","min":300,"max":1000,"approx":false}],"includes":["נרתיק לטלית","רקמה עם שם"],"checks":["המחיר תלוי באיכות. תרגישו את הבד לפני שמשלמים על שם."]},{"id":"kippot","name":"כיפות לגברים","unit":"לאחת","variants":[{"id":"std","label":"כיפה אחת","min":7,"max":15,"approx":false}],"includes":["הדפסת שמות ותאריך"],"checks":["כמה כיפות באמת צריך? לא כל אורח לוקח."]},{"id":"mikveh","name":"מקווה והפרשת חלה","unit":"לאירוע","variants":[{"id":"rabbanit","label":"רבנית בלבד","min":2500,"max":2500,"approx":true},{"id":"with-food","label":"רבנית + אוכל לאירוע","min":5500,"max":12500}],"includes":["אוכל לאירוע","קישוטים","הדרכת כלה"],"checks":["הרבנית לבד היא כ־2,500 ₪. כל דבר מעל זה הוא תוספת, לא חלק מהמחיר שלה.","אוכל לאירוע נע בין 3,000 ל־10,000 ₪, תלוי בכמות האורחות ובמה שמגישים. קישוטים תלוי בכן.","הדרכת כלה לא חייבים לשלם. אפשר דרך הרבנות או הרבנית של הפרשת החלה."]},{"id":"prep-place","name":"מקום התארגנות","unit":"ליום","variants":[{"id":"std","label":"דירה / מלון / וילה","min":2500,"max":7000,"approx":false}],"includes":["לינה לילה לפני","ארוחת בוקר","חניה לספקים"],"checks":["ממליצה על לינה, לא ממליצה לשלם יותר, וגם זה על הצד היקר.","כמה אנשים נכנסים בנוחות עם כל הספקים?"]},{"id":"baskets","name":"סלסלות התארגנות לשירותים","unit":"לחבילה","variants":[{"id":"std","label":"סלסלות לאורחים","min":200,"max":400,"approx":false}],"includes":["סלסלה לגברים ולנשים","שלטים מעוצבים"],"checks":["מי מניח אותן באולם ומי אוסף בסוף?"]},{"id":"prep-food","name":"אוכל להתארגנות","unit":"ליום","variants":[{"id":"std","label":"אוכל למלווים ולספקים","min":500,"max":1000,"approx":false}],"includes":["משלוח למקום ההתארגנות","שתייה קלה וקפה"],"checks":["תספרו כמה אנשים באמת אוכלים שם, כולל ספקים."]},{"id":"bachelorette","name":"מסיבת רווקות","unit":"לאירוע כולו","variants":[{"id":"std","label":"וילה + אוכל ושתייה + הפעלה","min":9000,"max":null}],"includes":["וילה","אוכל ושתייה","הפעלה"],"checks":["עם כל מה שכלול אין מצב שזה 2,000 ₪: וילה לבד מינימום 4,000 ₪, אוכל ושתייה כ־2,000 ₪, הפעלה כ־3,000 ₪ — ביחד מתחיל מ־9,000 ₪.","בנות, שימו כסף בצד כדי שהאירוע יהיה ברמה ולא תלוי רק בכסף של החברות, ששמות בדרך כלל 400 ₪ כל אחת.","בנים בדרך כלל לא משלמים. כן, ידוע."]}]}];
const EXTRA_PRICES={"hall":{"4":{"add":[20,20]},"5":{"total":[1500,4000]}},"sound":{"0":{"add":[500,1500]}},"dj":{"2":{"add":[500,1500]},"4":{"add":[1000,2000]},"5":{"add":[400,1000]}},"photo-stills":{"0":{"add":[1000,3500]},"1":{"add":[1200,3500]},"2":{"add":[600,1500]},"4":{"add":[1000,2500]},"5":{"add":[1500,3500]},"7":{"add":[400,1000]}},"photo-video":{"0":{"add":[2000,4000]},"1":{"add":[800,2500]},"2":{"add":[1500,4000]},"4":{"add":[900,1500]},"6":{"add":[400,800]}},"magnets":{"3":{"add":[200,500]}},"suit":{"0":{"add":[300,300]},"1":{"add":[400,800]}},"shoes":{"0":{"add":[300,300]}},"mikveh":{"0":{"add":[3000,10000],"onlyVariant":"rabbanit"}}};
const beautyServices=[
 ["attendant-makeup","מלווה — איפור בלבד",300,550,250,600],
 ["attendant-hair","מלווה — שיער בלבד",300,600,250,700],
 ["attendant-both","מלווה — איפור + שיער",600,1000,450,1200],
 ["mother-makeup","אמא של כלה/חתן — איפור בלבד",400,600,350,650],
 ["mother-hair","אמא של כלה/חתן — שיער בלבד",400,600,350,650],
 ["mother-both","אמא של כלה/חתן — איפור + שיער",800,1200,700,1500]
];
const beautyQuestions=[
 "המחיר הוא לאחת או לכולן יחד?",
 "ריסים כלולים?",
 "תוספות שיער כלולות או בתשלום נפרד?",
 "כולן מתארגנות באותו מקום, או יש תוספת נסיעה?",
 "כמה זמן מוקצה לכל אחת, ומי מגיעה אם הספקית מבריזה?",
 "יש מחיר קבוצה לכמה מלוות באותו מקום?"
];
const looks=GROUPS.find(g=>g.items.some(i=>i.id==="makeup")).items;
for(const i of looks)if(["makeup","hair"].includes(i.id))i.includes=i.includes.filter(x=>!x.includes("למלוות / לאמא"));
looks.splice(looks.findIndex(i=>i.id==="hair")+1,0,...beautyServices.map(([id,name,min,max,low,high])=>({
 id,name,beauty:true,mother:id.startsWith("mother-"),unit:"סך הכול",
 variants:[{id:"day",min,max,low,high}],
 includes:["ריסים","תוספות שיער","נסיעה נפרדת","שעה מוקדמת","ליווי לאולם"],checks:beautyQuestions
})));
let quantity="1",fees={};
function beautyRange(item,v){
 const n=Number(quantity),extrasList=[];
 let total=0;
 for(const name of state.includes){
  const raw=fees[name],amount=raw?Math.round(Number(raw)*100):null;
  if(amount!==null)total+=amount;
  extrasList.push({name,amount});
 }
 const add=total/100;
 return {...v,baseMin:v.min*n,baseMax:v.max*n,min:v.min*n+add,max:v.max*n+add,
  low:v.low*n+add,high:v.high*n+add,extrasList,n,add};
}
function beautyJudge(price,v){
 const pos=price<v.low ? 0.03:price>v.high ? 0.97:price<v.min ? 0.08+.22*(price-v.low)/(v.min-v.low):
  price<=v.max ? 0.3+.4*(price-v.min)/(v.max-v.min):.7+.2*(price-v.max)/(v.high-v.max);
 if(price<v.low)return {level:"good",label:"זול, לבדוק ניסיון, זמן, חומרים, ריסים והגעה",pos};
 if(price<v.min)return {level:"good",label:"מתחת לטווח המרכזי, בתוך טווח השוק הרחב",pos};
 if(price<=v.max)return {level:"ok",label:"סביר",pos};
 if(price<=v.high)return {level:"warn",label:"גבוה, לבדוק מה כלול",pos};
 return {level:"bad",label:"יקר ביחס לשוק שנבדק, אלא אם יש סיבה מפורטת",pos};
}
function beautyInputs(item){
 if(!item?.beauty)return ["hair","makeup"].includes(item?.id)?'<p class="bjq-note">לבדיקת מחיר למלווה או לאמא בחרו את השירות שלה בנפרד ברשימת הספקים.</p>':'';
 return '<p class="bjq-note">מלווה ואמא לא מתומחרות כמו כלה. אמא בדרך כלל קרובה למלווה, לפעמים קצת יותר בגלל איפור בוגר ויותר זמן. המחיר משתנה לפי אזור, ניסיון הספקית, שעה, ריסים, תוספות שיער ונסיעה. לפני שסוגרים בודקים מה בדיוק כלול לכל אחת.</p>'+
 '<p class="bjq-note">המחיר לאחת ביום החתונה, בדרך כלל במקום ההתארגנות של הכלה. אימהות ומלוות נבדקות בנפרד.</p>'+
 '<label class="bjq-field bjq-guests">'+(item.mother?'כמה אימהות?':'כמה מלוות?')+'<input id="bjq-guests" type="number" min="1" step="1" inputmode="numeric" value="'+esc(quantity)+'"></label>'+
 (item.mother?'':'<p class="bjq-note">יש כמה מלוות באותו מקום? שווה לבקש מחיר קבוצה, אבל זה לא מובטח.</p>');
}
function feeFields(){
 if(!state.includes.length)return "";
 return '<p class="bjq-note">אם צוין מחיר נפרד שכבר כלול בסכום ההצעה, הזינו את התוספת הכוללת לכל הקבוצה. נסיעה מזינים פעם אחת בלבד. בלי סכום התוספת תוצג בפירוט בלבד.</p>'+
 state.includes.map(name=>'<label class="bjq-field bjq-guests">'+esc(name)+' (₪, לא חובה)<input type="number" inputmode="decimal" min="0" step="0.01" data-fee="'+esc(name)+'" value="'+esc(fees[name])+'"></label>').join('');
}
function beautyResult(item,v,r){
 const span=(a,b)=>'<bdi dir="ltr">'+fmt(a)+'–'+fmt(b)+'</bdi> ₪';
 const extras=r.extrasList.map(x=>esc(x.name)+(x.amount===null?' (ללא מחיר נפרד)':' +'+fmt(x.amount/100)+' ₪'));
 if(state.extra.trim())extras.push(esc(state.extra.trim()));
 return '<section class="bjq-result" id="bjq-result" role="status" aria-live="polite" dir="rtl"><p class="bjq-result-kicker">פסק הדין</p><div class="bjq-verdict-head"><strong>'+state.verdict.label+'</strong><span>'+fmt(state.price)+' ₪</span></div>'+
 '<div class="bjq-track" role="img" aria-label="מיקום ההצעה בטווח המחירים"><div class="bjq-pin" style="right:'+Math.round(state.verdict.pos*100)+'%"></div></div><div class="bjq-track-legend"><span>זול</span><span>סביר</span><span>יקר</span></div>'+
 '<p class="bjq-price-range">טווח מרכזי להצעה: <b>'+span(r.min,r.max)+'</b></p><p class="bjq-note">טווח שוק רחב: '+span(r.low,r.high)+'</p>'+
 '<p class="bjq-note">'+esc(item.name)+' · '+span(v.min,v.max)+' לאחת × '+r.n+'</p>'+
 (extras.length?'<p class="bjq-note">תוספות: '+extras.join(' · ')+'</p>':'')+
 '<div class="bjq-check"><b>לפני שחותמים, בודקים</b>'+item.checks.map(q=>'<p>'+esc(q)+'</p>').join('')+'</div></section>';
}
const all=GROUPS.flatMap(g=>g.items);
const byId=id=>all.find(x=>x.id===id);
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Number(n).toLocaleString("he-IL",{maximumFractionDigits:2});
const unitRange=v=>v.max===0?"ללא תשלום":v.max===null?fmt(v.min)+" ₪ ומעלה":v.approx||v.min===v.max?"כ־"+fmt(v.min)+" ₪":fmt(v.min)+"–"+fmt(v.max)+" ₪";
const state={itemId:"",variantId:"",includes:[],extra:"",price:"",guests:"",thursday:false,verdict:null,compared:null};
function judge(price,v){
 const min=v.min,max=v.max;
 if(max===0)return price===0?{level:"good",label:"ללא תשלום — בדיוק לפי המחירון",pos:0.04}:{level:"bad",label:"בדקו מדוע מבקשים תשלום",pos:.96};
 if(max===null)return price<min?{level:"good",label:"מתחת למחיר ההתחלתי — בדקו מה כלול",pos:.12}:price<=min*1.6?{level:"ok",label:"בטווח ההתחלתי הסביר",pos:.45}:{level:"warn",label:"מחיר גבוה יחסית למחיר ההתחלתי",pos:.82};
 const span=max-min,lo=v.approx?min*.75:min*.85,hi=v.approx?max*1.25:max;
 const pos=Math.max(.03,Math.min(.97,.08+(span>0?(price-min)/span:(price-min)/(min*.5)+.5)*.84));
 if(price<lo)return {level:"good",label:"נמוך משמעותית מהמחירון — בדקו מה חסר",pos};
 if(price<min)return {level:"good",label:"הצעה מתחת לטווח",pos};
 if(price<=min+span*.5)return {level:"ok",label:"בתוך הטווח — בחצי הנמוך",pos};
 if(price<=hi)return {level:"ok",label:"בתוך הטווח — בחצי העליון",pos};
 if(price<=max*1.15)return {level:"warn",label:"מעל הטווח — כדאי להתמקח",pos};
 return {level:"bad",label:"גבוה משמעותית — כדאי להשוות",pos};
}

/* Match the uploaded Bridehood (3) calculator: selected priced inclusions expand the benchmark range. */
function effectiveRange(item,variant){
 if(item.beauty)return beautyRange(item,variant);
 const out={...variant,baseMin:variant.min,baseMax:variant.max,extrasMin:0,extrasMax:0,extrasList:[],uncountedExtra:false};
 if(item.id==="hall" && state.thursday && variant.id!=="periphery"){
  out.min+=40; if(out.max!==null)out.max+=70;
  out.baseMin=out.min;out.baseMax=out.max;
 }
 const mapped=EXTRA_PRICES[item.id]||{};
 const guestCount=Number(state.guests);
 item.includes.forEach((name,index)=>{
  if(!state.includes.includes(name))return;
  const spec=mapped[index];
  if(!spec || (spec.onlyVariant && spec.onlyVariant!==variant.id))return;
  let lo,hi;
  if(spec.total){
   if(!(guestCount>0)){out.uncountedExtra=true;return;}
   lo=spec.total[0]/guestCount;hi=spec.total[1]/guestCount;
  }else if(spec.add){
   lo=spec.add[0];hi=spec.add[1];
  }else return;
  out.extrasMin+=lo;out.extrasMax+=hi;
  out.extrasList.push({name,min:lo,max:hi,perGuest:!!spec.total});
 });
 out.extrasMin=Math.round(out.extrasMin*100)/100;
 out.extrasMax=Math.round(out.extrasMax*100)/100;
 out.min+=out.extrasMin;
 if(out.max!==null)out.max+=out.extrasMax;
 return out;
}
function extraSummary(variant,unit){
 return variant.extrasList.map(x=>x.name+" +"+fmt(x.min)+(x.min!==x.max?"–"+fmt(x.max):"")+" ₪"+(unit==="למנה"?" למנה":"")).join(" · ");
}
function render(){
 const item=byId(state.itemId); if(item && !item.variants.some(v=>v.id===state.variantId))state.variantId=item.variants[0].id; const v=item?(item.variants.find(x=>x.id===state.variantId)||item.variants[0]):null;
 const effective=item&&v?effectiveRange(item,v):null;
 const unit=v?.unit||item?.unit||"";
 const perGuest=unit==="לאורח";
 const options='<option value="">בחרו ספק מהרשימה</option>'+GROUPS.map(group=>'<optgroup label="'+esc(group.group)+'">'+group.items.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===state.itemId?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</optgroup>').join('');
 const variants=item&&item.variants.length>1
   ?'<div class="bjq-step bjq-variant-step"><div class="bjq-step-head"><span class="bjq-num">02</span><label for="bjq-variant">איזה סוג בדיוק?</label></div><select id="bjq-variant">'+item.variants.map(x=>'<option value="'+x.id+'" '+(x.id===state.variantId?'selected':'')+'>'+esc(x.label)+'</option>').join('')+'</select></div>'
   :'';
 const inc=item
   ?'<details class="bjq-includes"><summary><span class="bjq-num">0'+(variants?'3':'2')+'</span><span class="bjq-includes-label">מה כלול בהצעה?</span><span class="bjq-expand-hint">סמנו מה יש <span aria-hidden="true">⌄</span></span></summary><div class="bjq-chips">'+item.includes.map(x=>'<label><input type="checkbox" data-bjq-include="'+esc(x)+'" '+(state.includes.includes(x)?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'</div><p class="bjq-addons-info">'+(item.beauty?'סמנו רק את מה שכלול בהצעה.':perGuest?'סמנו מה שכלול בשדרוג. הזינו את מחיר השדרוג לאורח.':'סמנו מה שכלול במחיר הכולל שקיבלתם. תוספות מתומחרות מתווספות לטווח ההשוואה, כך שפסק הדין משווה את הסכום הכולל.')+'</p><input type="text" id="bjq-extra" placeholder="פירוט נוסף שלא מופיע ברשימה" value="'+esc(state.extra)+'"></details>'
   :'<div class="bjq-step bjq-includes bjq-disabled"><div class="bjq-step-head"><span class="bjq-num">02</span><span>מה כלול בהצעה?</span><small>לאחר בחירת ספק</small></div></div>';
 const verdict=state.verdict&&item?.beauty?beautyResult(item,v,effective):state.verdict&&item&&v&&effective
  ?'<section class="bjq-result" id="bjq-result" role="status" aria-live="polite"><p class="bjq-result-kicker">פסק הדין</p><div class="bjq-verdict-head"><strong>'+esc(state.verdict.label)+'</strong><span>'+fmt(Number(state.price))+' ₪'+(perGuest?' לאורח':'')+'</span></div><div class="bjq-track" role="img" aria-label="מיקום ההצעה בטווח המחירים"><div class="bjq-pin" style="right:'+Math.round(state.verdict.pos*100)+'%"></div></div><div class="bjq-track-legend"><span>זול</span><span>בתוך הטווח</span><span>יקר</span></div><p class="bjq-price-range">טווח להשוואה: <b>'+esc(unitRange(effective))+'</b> <small>· '+esc(unit)+(effective.approx?' · מחיר מקורב':'')+'</small></p>'
   +(effective.extrasList.length?'<p class="bjq-note">בסיס: '+esc(unitRange({...v,min:effective.baseMin,max:effective.baseMax}))+' · התוספות: '+esc(extraSummary(effective,unit))+'</p>':'')
   +(effective.uncountedExtra?'<p class="bjq-note">שימו לב: תוספת לאולם שמחולקת בין האורחים לא נכללה בחישוב, כי לא הוזן מספר אורחים.</p>':'')
   +'<p class="bjq-note">'+(perGuest?'משווים את מחיר השדרוג לאורח, לא את המחיר הכולל לאירוע.':'משווים את המחיר הכולל מול טווח שכולל את התוספות המתומחרות שסימנתם.')+' זהו מחירון ייחוס ולא מדד לאיכות.</p><div class="bjq-check"><b>לפני שחותמים, בודקים</b><p>'+esc((perGuest?['הטווח מתייחס למחיר השדרוג לאורח. אם קיבלתם מחיר כולל לשדרוג, חלקו אותו במספר האורחים לפני הבדיקה.',item.checks[1]]:item.checks.slice(0,2)).join(' '))+'</p></div></section>'
  :'';
 return '<section class="bjq-widget" aria-label="בודק הצעות מחיר"><header class="bjq-title"><div class="bjq-kicker">THE BRIDEHOOD COMMUNITY</div><h3>יצאתם <em>פראיירים?</em></h3><p>בודק הצעות המחיר של BRIDEHOOD</p><div class="bjq-title-note">ספק + מחיר = פסק דין</div></header><div class="bjq-form"><div class="bjq-step"><div class="bjq-step-head"><span class="bjq-num">01</span><label for="bjq-supplier">איזה ספק?</label></div><select id="bjq-supplier">'+options+'</select></div>'+variants+beautyInputs(item)+(item&&item.id==="hall"?'<label class="bjq-optional"><input type="checkbox" id="bjq-thursday" '+(state.thursday?'checked':'')+'>החתונה ביום חמישי (במרכז מוסיף 40–70 ₪ למנה)</label>':'')+inc+(item?.beauty?'<div id="bjq-fees">'+feeFields()+'</div>':'')+(item&&item.id==="hall"?'<label class="bjq-field bjq-guests">כמה אורחים בערך? (לא חובה)<input id="bjq-guests" type="number" min="1" step="1" inputmode="numeric" placeholder="מספר אורחים" value="'+esc(state.guests)+'"></label>':'')+'<div class="bjq-step"><div class="bjq-step-head"><span class="bjq-num">0'+(variants?'4':'3')+'</span><label for="bjq-price">'+(item?.beauty?'מה המחיר הכולל לכל מי שנבחרה?':'כמה ביקשו מכם?')+'</label><small>'+(item?esc(unit):'המחיר בהצעה')+'</small></div><div class="bjq-amount"><input id="bjq-price" type="number" min="0" step="any" inputmode="decimal" placeholder="הסכום שקיבלתם" value="'+esc(state.price)+'" '+(!item?'disabled':'')+'><span>₪</span></div></div><button class="bjq-judge" type="button" id="bjq-judge" '+(!item?'disabled':'')+'>תנו לי פסק דין</button><p class="bjq-error" id="bjq-error" hidden></p>'+verdict+'</div><p class="bjq-disclaimer">'+(item?.beauty?'טווח שוק שנבדק בדצמבר 2026. המחיר אינו מחייב ויכול להשתנות לפי אזור וספקית.':'טווחי ייחוס מתוך מחירון BRIDEHOOD לשנת 2026. אזור, ביקוש ותכולת ההצעה עשויים להשפיע על המחיר.')+'</p></section>';
}
function refresh(){let el=document.getElementById("bjq-root");if(el)el.innerHTML=render();}
document.addEventListener("change",e=>{
 if(!e.target.closest("#bjq-root"))return;
 if(e.target.id==="bjq-supplier"){quantity="1";fees={};state.itemId=e.target.value;state.variantId=byId(state.itemId)?.variants[0]?.id||"";state.includes=[];state.extra="";state.price="";state.guests="";state.thursday=false;state.verdict=null;refresh();}
 if(e.target.id==="bjq-variant"){const item=byId(state.itemId),previous=item?.variants.find(v=>v.id===state.variantId),next=item?.variants.find(v=>v.id===e.target.value);if((previous?.unit||item?.unit)!==(next?.unit||item?.unit))state.price="";state.variantId=e.target.value;state.verdict=null;refresh();}
 if(e.target.id==="bjq-thursday"){state.thursday=e.target.checked;state.verdict=null;let result=document.getElementById("bjq-result");if(result)result.remove();}
 if(e.target.hasAttribute("data-bjq-include")){let x=e.target.getAttribute("data-bjq-include");state.includes=e.target.checked?[...state.includes,x]:state.includes.filter(y=>y!==x);
 if(byId(state.itemId)?.beauty){if(!e.target.checked)delete fees[x];document.getElementById("bjq-fees").innerHTML=feeFields();}
 state.verdict=null;let result=document.getElementById("bjq-result");if(result)result.remove();}
});
document.addEventListener("input",e=>{
 if(!e.target.closest("#bjq-root"))return;
 if(byId(state.itemId)?.beauty){
  if(e.target.id==="bjq-guests")quantity=e.target.value;
  if(e.target.dataset.fee)fees[e.target.dataset.fee]=e.target.value;
  state.verdict=null;document.getElementById("bjq-result")?.remove();document.getElementById("bjq-error").hidden=true;
  if(e.target.id==="bjq-guests")return;
 }
 if(e.target.id==="bjq-price"){state.price=e.target.value;state.verdict=null;let result=document.getElementById("bjq-result");if(result)result.remove();}
 if(e.target.id==="bjq-extra")state.extra=e.target.value;
 if(e.target.id==="bjq-guests"){state.guests=e.target.value;state.verdict=null;let result=document.getElementById("bjq-result");if(result)result.remove();}
});
document.addEventListener("click",e=>{
 if(e.target.id!=="bjq-judge"||!e.target.closest("#bjq-root"))return;
 let item=byId(state.itemId),v=item?.variants.find(x=>x.id===state.variantId),price=Number(state.price);
 let error=document.getElementById("bjq-error");
 if(!item||!v||state.price===""||!Number.isFinite(price)||price<0){error.hidden=false;error.textContent="בחרו ספק והזינו מחיר תקין כדי לקבל פסק דין.";return;}
 if(item.beauty){
  if(!Number.isSafeInteger(Number(quantity))||Number(quantity)<1||!Number.isSafeInteger(Number(quantity)*v.high*100)){error.hidden=false;error.textContent="הזיני מספר שלם וחיובי.";return;}
  const range=effectiveRange(item,v);
  if([...document.querySelectorAll("#bjq-root [data-fee]")].some(el=>!el.validity.valid)||!Number.isFinite(range.add)||range.add>price){error.hidden=false;error.textContent="בדקי שסכומי התוספות תקינים ואינם עולים על המחיר הכולל.";return;}
  state.verdict=beautyJudge(price,range);
 }else state.verdict=judge(price,effectiveRange(item,v));
 // Preserve user's selected inclusions and any expanded section across the verdict refresh.
 let expanded=document.querySelector("#bjq-root .bjq-includes")?.open;
 refresh();
 let details=document.querySelector("#bjq-root .bjq-includes");if(details)details.open=!!expanded;
 document.getElementById("bjq-result")?.scrollIntoView({block:"nearest",behavior:"smooth"});
});
window.BJQuote={render};
})();
