# Design Brief — "ברור" (Barur)
### Financial Wellness App for Israeli Households

**מוכן עבור:** Antigravity Design Studio  
**תאריך:** אפריל 2026  
**מוצר:** אפליקציית PWA (Mobile-first, iOS & Android)  
**שפה:** עברית (RTL), ללא צורך בתמיכה באנגלית  
**סטטוס:** Rebrand + עיצוב מחדש של אפליקציה קיימת

---

## תוכן עניינים

1. [הרקע והשליחות](#1-הרקע-והשליחות)
2. [Brand Identity](#2-brand-identity)
3. [Design Principles](#3-design-principles)
4. [Design System — מה קיים ומה משתנה](#4-design-system)
5. [Information Architecture](#5-information-architecture)
6. [מפת מסכים מפורטת](#6-מפת-מסכים)
7. [קומפוננטות חדשות](#7-קומפוננטות-חדשות)
8. [Micro-interactions & Motion](#8-micro-interactions--motion)
9. [Emotional UX Guidelines](#9-emotional-ux-guidelines)
10. [Deliverables](#10-deliverables)
11. [נספחים](#11-נספחים)

---

## 1. הרקע והשליחות

### מה זה "ברור"?

ברור הוא Financial Wellness Copilot — אפליקציה שעוזרת למשפחות ישראליות לנהל את הכסף שלהן **ביחד**, **בבהירות**, **ובלי חרדה**.

זו לא "אפליקציית תקציב". אנחנו לא בונים אקסל חכם. אנחנו בונים שותף שנותן תשובה לשאלה הכי בסיסית: **"מה המצב שלנו?"**

### למה Rebrand?

האפליקציה קיימת כ-"ניהול תקציב" — שם גנרי שלא מבדל, מרגיש כמו שיעורי בית, ולא מכיל הבטחה רגשית. "ברור" מבטיח: **Clarity + Confidence**. "סוף סוף ברור לאן הולך הכסף."

### הקהל שלנו

**Primary — "נועה ויותם":** זוג בשנות ה-30, 1-2 ילדים, הכנסה משולבת 22-35K ש"ח, חשבון משותף + אישיים, משכנתא, רוצים לדעת "כמה נשאר" ולהפסיק לריב על כסף.

**Secondary — "שי":** בן/בת 24-30, תחילת קריירה, רווק/ה, חי מהמשכורת למשכורת, רוצה לבנות כרית ביטחון, מצפה לממשק מודרני וטון לא-פטרנליסטי.

### הנתון הכי חשוב שצריך לזכור

> **73% מהמשתמשים חווים לחץ כשהם רואים נתונים כלכליים. משתמשים עם חרדה גבוהה נוטים פי 2.75 להימנע מלבדוק את המצב הפיננסי שלהם.**

כל החלטת עיצוב חייבת לעבור דרך העדשה הזו: **האם המסך הזה מרגיע או מלחיץ?**

---

## 2. Brand Identity

### שם

**ברור** (Barur)

- Tagline: **"סוף סוף ברור לאן הולך הכסף"**
- Tagline קצר (למיקומים צפופים): **"ברור. ביחד."**

### Tone of Voice

| כן (ככה אנחנו מדברים) | לא (ככה אנחנו לא מדברים) |
|------------------------|--------------------------|
| "שווה לשים לב — הוצאת על אוכל בחוץ יותר מהרגיל" | "חרגת מהתקציב! צריך לצמצם" |
| "הצלחת לסגור את השבוע עם ₪340 — יפה" | "עמדת ביעד" |
| "המספרים האלה יכולים להרגיש לא נעימים — זה נורמלי" | "!WOW תראה כמה נתונים" |
| "השבוע כדאי לנסות לבשל יותר בבית" | "בחודש שעבר הוצאת יותר מדי" |

**בקצרה:** חבר חכם שמבין בכסף, לא מורה. מעצים, לא שיפוטי. קדימה, לא אחורה.

### Brand Personality Keywords
`בהיר` · `שקט` · `ביחד` · `ישראלי` · `ישיר` · `אמין` · `חם`

### Logo Direction

מבקשים מ-Antigravity **3 כיוונים**:

**כיוון א': Wordmark מינימלי**
- המילה "ברור" בטיפוגרפיה נקייה
- אולי עם נקודה/דגש ויזואלי על האות ר' או ב'
- מרגיש: מודרני, confident, fintech

**כיוון ב': סימן + Wordmark**
- סימן מופשט שמסמל Clarity — אולי זכוכית מגדלת, טיפת מים, עין, חלון
- בשילוב עם המילה "ברור"
- מרגיש: ישראלי, חם, נגיש

**כיוון ג': Couples-oriented**
- שתי צורות שמתחברות (Venn diagram, שני עיגולים, שני profiles)
- מסמל "ביחד" — הליבה של המוצר
- מרגיש: משפחתי, מזמין, ייחודי

**דרישות טכניות ללוגו:**
- עובד ב-32x32 (favicon), 192x192, 512x512
- עובד על רקע לבן, על gradient Indigo→Violet, ועל רקע כהה
- Maskable icon version ל-PWA
- עובד כ-monochrome (לטובת notifications ו-splash)

---

## 3. Design Principles

### 6 עקרונות מנחים לכל החלטת עיצוב

---

**1. "מראה בטוחה" — Safe Mirror**

> מספרים על מסך = רגשות של אנשים. לעולם אל תציג נתון שלילי בלי context, פעולה אפשרית, או נורמליזציה.

**מה זה אומר בפרקטיקה:**
- ❌ מסך אדום גדול שאומר "חרגת!"
- ✅ כרטיס כתום רך שאומר "הוצאות האוכל בחוץ חצו את ה-₪800, נשארו 12 ימים — מה עושים?"
- ✅ כשמשתמש פותח את האפליקציה בפעם הראשונה: המספר הראשון שהוא רואה הוא **חיובי** ("נשאר לך..."), לא שלילי ("הוצאת...")

---

**2. "קדימה, לא אחורה" — Forward Framing**

> לעולם אל תפתח בביקורת על העבר. תמיד תתחיל עם מה לעשות עכשיו.

**דוגמאות:**
- במקום: "הוצאת ₪960 מתוך ₪800 על אוכל בחוץ" (עבר, ביקורתי)
- כתוב: "נשארו ₪0 לאוכל בחוץ החודש — השבוע שווה לבשל בבית?" (עתיד, פרקטי)

---

**3. "ביחד, לא מעליך" — Together, Not Over You**

> האפליקציה היא כלי שיחה בין בני זוג, לא כלי אכיפה של אחד על השני.

**מה זה אומר:**
- אין "אישור הוצאה" (מרגיש כמו שליטה)
- כן "הודעה על חריגה" (מרגיש כמו שיתוף)
- שפה: "ההוצאות שלנו" ולא "ההוצאה שלך"
- "כיס אישי" = מרחב לגיטימי, לא סודיות

---

**4. "פשוט ≠ רדוד" — Simple, Not Shallow**

> הסתר מורכבות, אל תמחק אותה. כל מסך מראה שכבה אחת — מי שרוצה עומק, לוחץ.

**Pattern — Progressive Disclosure:**
```
Layer 1 (default):  ₪6,139 נשאר  🟢
Layer 2 (tap):      פירוט לפי קטגוריות
Layer 3 (explore):  כל העסקאות, גרפים, מגמות
```

---

**5. "ישראלי, לא מתורגם" — Israeli, Not Translated**

> אנחנו לא מתרגמים Mint. אנחנו בונים מוצר שמבין תשלומים, משכנתאות, קצבאות, ו"מה אתה אומר, 12 תשלומים בלי ריבית".

**דרישות:**
- תשלומים (Tashlumim) = UI pattern ייעודי (לא שורה בטבלה)
- מספרים בעברית = תמיד `dir="ltr"` בתוך RTL
- ₪ (שקל חדש) = תמיד בצד שמאל של המספר
- שפת הכפתורים: עברית יומיומית, לא טכנית ("הוסף הוצאה" ולא "הוסף טרנזקציה")

---

**6. "הרגש קודם, הנתון אחריו" — Emotion First, Data Second**

> כל מסך צריך קודם כל לגרום להרגשה ("אני בסדר" / "צריך לשים לב") ורק אחר כך להציג את המספרים.

**Hierarchy on every screen:**
1. **אמוציה** — צבע, אייקון, משפט קצר ("במסלול 🟢")
2. **מספר ראשי** — Hero number ("₪6,139 נשאר")
3. **הקשר** — מה זה אומר ("₪204/יום, 12 ימים")
4. **פעולה** — מה לעשות עכשיו ("ראה פירוט", "בדוק מנוי")
5. **פירוט** — רק למי שרוצה

---

## 4. Design System

### מה קיים היום (לשמר)

האפליקציה הנוכחית נבנתה עם Design System בסיסי שעובד טוב. הבסיס **נשאר** — אנחנו מרחיבים, לא מחליפים.

#### Color Palette — שומרים

| Token | Hex | שימוש |
|-------|-----|-------|
| `--accent` | `#6366F1` (Indigo) | Brand primary, active states, CTAs |
| `--accent2` | `#8B5CF6` (Violet) | Brand secondary, gradients |
| `--success` | `#10B981` (Emerald) | חיובי, "במסלול", "נשאר" |
| `--warning` | `#F59E0B` (Amber) | "שים לב", 70-90% budget |
| `--danger` | `#EF4444` (Red) | חריגה חמורה בלבד — **שימוש מינימלי** |
| `--bg` | `#F8FAFC` | רקע ראשי |
| `--card` | `rgba(255,255,255,0.85)` | Glass cards |
| `--text` | `#0F172A` | טקסט ראשי |
| `--text2` | `#475569` | טקסט משני |
| `--text3` | `#94A3B8` | טקסט שלישוני |

#### Glassmorphism — שומרים ומרחיבים

הנוכחי:
```css
.glass-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 4px 24px -4px rgba(0,0,0,0.03);
}
```

**להוסיף variants:**
- `.glass-card-elevated` — שימוש ב-Hero cards (Safe-to-Spend, Net Worth) — blur(16px), shadow חזק יותר
- `.glass-card-subtle` — שימוש ב-list items, secondary info — blur(8px), ללא shadow

#### Typography — שומרים

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Hero number | Heebo | 900 (Black) | 48px |
| Section title | Heebo | 700 (Bold) | 18px |
| Card title | Heebo | 600 (SemiBold) | 15px |
| Body text | Heebo | 400 (Regular) | 14px |
| Caption | Heebo | 400 (Regular) | 12px |
| Micro | Heebo | 500 (Medium) | 10px |

**כלל חשוב:** מספרים תמיד עם `font-feature-settings: 'tnum' 1` (tabular numbers) — כדי שהם לא "קופצים" כשמשתנים.

#### Icons — שומרים

Phosphor Icons, weight `duotone`, size `20` default. לא לערבב עם ספריות אחרות.

#### Spacing & Radius — שומרים

| Token | Value | שימוש |
|-------|-------|-------|
| Card radius | 1.5rem (24px) | Cards רגילים |
| Hero radius | 2rem (32px) | Header card, modals |
| Button radius | 1.25rem (20px) | כפתורים, FAB |
| Tab bar radius | 0 (flat) | Bottom tab bar |
| Base padding | 1.25rem (20px) | Card internal padding |
| Page padding | 1rem (16px) | Page margins |

### מה משתנה

#### 1. Navigation — Drawer → Bottom Tab Bar

**הנוכחי:** Hamburger button (top-right) → Drawer slides from right

**החדש:** Bottom Tab Bar קבוע

```
┌─────────┬──────────┬──────────┬──────────┬──────────┐
│   🏠    │   📊     │    ➕    │    👥    │    💰    │
│  בית    │  הוצאות  │  הוספה   │  ביחד   │  עושר    │
└─────────┴──────────┴──────────┴──────────┴──────────┘
```

**Specs:**
- Height: 56px + safe-area-inset-bottom
- Background: glass effect (blur 20px, white 90% opacity)
- Border top: 1px solid rgba(226, 232, 240, 0.4)
- Active tab: Indigo icon + Indigo label + subtle scale(1.05)
- Inactive tab: `--text3` color
- Center "Add" tab: 44x44 circle, Indigo gradient, elevated shadow, white "+" icon
- Touch targets: minimum 44x44px per tab
- Labels: 10px Heebo Medium

**RTL Note:** Tab order in code is reversed visually (rightmost = first in DOM for RTL). This is already handled by flexbox `direction: rtl`.

#### 2. Header Evolution

**הנוכחי:** Hero card with "בטוח להוציא" + daily budget + days left + streak

**החדש:** Same concept, refined

**שינויים:**
- שם אפליקציה "ברור" מופיע ב-top bar (לא בתוך Hero card)
- Hero card: שומר את ה-gradient (`from-accent to-accent2`) — מושלם
- **הוספת greeting:** "שלום נועה ויותם 👋" (אם Household) או "שלום [שם]" (אם יחיד)
- **הוספת progress bar:** bar דק מתחת ל-Hero number שמראה % מהחודש שעבר
- **Streak badge:** נשאר — אבל מעוגל יותר, bubble style

**Layout:**
```
┌─────────────────────────────────────┐
│  ברור                     [⚙️] [👤]│  ← Top bar (flat, transparent)
│                                     │
│  ┌─ Hero Card ────────────────────┐ │
│  │  שלום נועה ויותם 👋           │ │
│  │                                │ │
│  │      ₪6,139                    │ │  ← Hero number (Heebo Black 48px)
│  │      נשאר עד סוף החודש        │ │  ← Subtext (white/80)
│  │                                │ │
│  │  ██████████████░░░░ 68%        │ │  ← Month progress (thin, white/30)
│  │                                │ │
│  │  [₪204/יום] [12 ימים] [🔥7]  │ │  ← Stat pills (existing style)
│  └────────────────────────────────┘ │
└─────────────────────────────────────┘
```

#### 3. New Color: Owner Tags

צריך 3 צבעים ל-Mine/Yours/Ours שעובדים על Glass cards:

| Owner | Badge Color | Icon | שימוש |
|-------|-------------|------|-------|
| **שלנו** (Ours) | `#6366F1` (Indigo) + light bg | 🏠 House | הוצאות משותפות |
| **שלי** (Mine) | `#8B5CF6` (Violet) + light bg | 👤 Person | הוצאות אישיות |
| **כיס אישי** (Pocket) | `#94A3B8` (Gray) + light bg | 🔒 Lock | מוסתר מבן/בת זוג |

Badge design:
```
┌──────┐
│ 🏠  │  ← 24x24, rounded-full, bg-indigo/10, icon centered
└──────┘
```

---

## 5. Information Architecture

### Tab Structure

```
ברור
├── 🏠 בית (Home)
│   ├── Hero: "כמה נשאר" + daily + days + streak
│   ├── Insight Cards (swipeable, max 2)
│   ├── Recent Transactions (last 5)
│   ├── Budget Bars (categories)
│   └── Fixed Expenses (collapsible)
│
├── 📊 הוצאות (Spending)
│   ├── [Tab: חודשי] Monthly summary + SpendingRing
│   ├── [Tab: עסקאות] All transactions + filters + search
│   └── [Tab: מנויים] Subscriptions tracker (NEW)
│
├── ➕ הוספה (Add)
│   ├── Quick Add Grid (presets)
│   ├── Manual Entry Form
│   ├── Category Picker
│   └── Owner Picker (Mine/Ours) — if Household
│
├── 👥 ביחד (Together) — NEW
│   ├── Household Hero: combined "כמה נשאר"
│   ├── View Switcher: [שלנו] [שלי] [של ___]
│   ├── Personal Pocket widget
│   ├── Weekly Check-in CTA
│   ├── Partner Activity feed
│   └── Settings: invite, pocket amount, privacy
│
├── 💰 עושר (Wealth) — MERGED (Debts + Savings)
│   ├── Net Worth Hero (animated number)
│   ├── Assets: Savings accounts + Stocks
│   ├── Liabilities: Debts + Mortgage
│   ├── Milestones (existing debt milestones)
│   └── Growth Chart (existing)
│
└── ⚙️ Settings (via profile icon, not tab)
    ├── Profile & account
    ├── Salary configuration
    ├── Notifications preferences
    ├── WhatsApp integration
    ├── API Keys (Apple Shortcuts)
    ├── Privacy & security
    └── About & help
```

### Screen Count

| Category | Screens | Priority |
|----------|---------|----------|
| Onboarding | 6 | P0 — must design |
| Home | 1 + 2 states | P0 |
| Spending (3 tabs) | 3 | P0 |
| Add Expense | 1 + modal | P0 (evolution) |
| Together | 3-4 | P0 — brand new |
| Wealth | 1 + modals | P1 (merge existing) |
| Settings | 1 + sub-screens | P2 (evolve existing) |
| WhatsApp Messages | 4-5 templates | P1 |
| **Total** | **~20-25 unique screens** | |

---

## 6. מפת מסכים מפורטת

### Screen 1: Onboarding — Welcome

```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│            [Logo]                   │
│                                     │
│           ברור.                     │
│                                     │
│    לראות את הכסף בבהירות.           │
│    ביחד.                            │
│                                     │
│                                     │
│                                     │
│                                     │
│       ┌───────────────────┐         │
│       │   בואו נתחיל →    │         │  ← Primary CTA (Indigo, full-width)
│       └───────────────────┘         │
│                                     │
│      כבר יש חשבון? התחברות          │  ← Text link
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- מרכזי, הרבה white space, לא צפוף
- Logo אנימציה עדינה בכניסה (fade + subtle scale)
- Background: same soft gradient as app
- אין carousel, אין tutorial, אין הסבר ארוך

### Screen 2: Onboarding — Intent

```
┌─────────────────────────────────────┐
│  ← חזרה                            │
│                                     │
│                                     │
│   מה הדבר הכי חשוב לך עכשיו?       │
│                                     │
│   ┌─────────────────────────────┐   │
│   │  💰  לדעת לאן הולך הכסף    │   │  ← Option cards (glass-card)
│   └─────────────────────────────┘   │
│   ┌─────────────────────────────┐   │
│   │  🎯  לחסוך ליעד ספציפי     │   │
│   └─────────────────────────────┘   │
│   ┌─────────────────────────────┐   │
│   │  👥  לנהל את הכסף ביחד     │   │
│   └─────────────────────────────┘   │
│   ┌─────────────────────────────┐   │
│   │  🔍  סתם סקרן/ית           │   │
│   └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- שאלה אחת בלבד — לא טופס
- כל option = glass-card עם icon + text
- Selected state: Indigo border + subtle glow
- Tap = auto-advance (no "next" button needed)

### Screen 3: Onboarding — Quick Setup

```
┌─────────────────────────────────────┐
│  ← חזרה              שלב 2 מתוך 3  │
│                                     │
│  בואו נגדיר בגדול:                  │
│                                     │
│  ┌─────────────────────────────────┐│
│  │  משכורת נטו (חודשית)           ││
│  │  ┌──────────────────────────┐  ││
│  │  │  ₪ 18,150               │  ││  ← Input with ₪ prefix
│  │  └──────────────────────────┘  ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  יש בן/בת זוג?                 ││
│  │  ┌────────┐   ┌────────┐       ││
│  │  │  כן   │   │  לא   │       ││  ← Toggle pills
│  │  └────────┘   └────────┘       ││
│  └─────────────────────────────────┘│
│                                     │
│  (if כן:)                           │
│  ┌─────────────────────────────────┐│
│  │  המשכורת שלו/ה?                ││
│  │  ┌──────────────────────────┐  ││
│  │  │  ₪                      │  ││
│  │  └──────────────────────────┘  ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  כמה ילדים?                     ││
│  │  [0]  [1]  [2]  [3+]           ││  ← Chip selector
│  └─────────────────────────────────┘│
│                                     │
│       ┌───────────────────┐         │
│       │     המשך →        │         │
│       └───────────────────┘         │
│                                     │
│  ℹ️ אפשר לשנות הכל אחר כך         │
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- Step indicator minimal — "שלב 2 מתוך 3", לא dots/progress bar
- Input fields: glass-card style, large touch targets (48px height)
- "אפשר לשנות הכל אחר כך" = anxiety reducer — **חייב להיות שם**
- Number keyboard opens automatically for salary inputs

### Screen 4: Onboarding — Connect or Demo

```
┌─────────────────────────────────────┐
│  ← חזרה              שלב 3 מתוך 3  │
│                                     │
│  איך נתחיל?                         │
│                                     │
│  ┌─────────────────────────────────┐│
│  │  🏦                              ││
│  │  חיבור חשבון בנק                ││
│  │  נראה לך את התמונה המלאה        ││
│  │  מהרגע הראשון                   ││
│  │                                  ││
│  │  אוטומטי · 2 דקות               ││  ← Caption text
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  👀                              ││
│  │  קודם תראו לי מה יש            ││
│  │  אני רוצה להבין את האפליקציה   ││
│  │  לפני שאחבר חשבון               ││
│  │                                  ││
│  │  30 שניות · נתוני דוגמא        ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  ✍️                              ││
│  │  ידני                            ││
│  │  אוסיף הוצאות בעצמי             ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─ Trust Box ─────────────────────┐│
│  │  🔒 הנתונים שלך מוצפנים        ││
│  │  ונשמרים רק אצלך.              ││
│  │  אנחנו לא מוכרים ולא משתפים   ││
│  │  מידע. לעולם.                   ││
│  └─────────────────────────────────┘│
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- 3 options, visual hierarchy: Bank connection = largest card, Demo = medium, Manual = smallest
- Trust box at bottom — subtle background, lock icon, short text
- Bank connection option should feel safe and inviting, not scary
- Icon for each option should be large (32px) and centered above text

### Screen 5: Onboarding — First Value (Aha Moment)

```
┌─────────────────────────────────────┐
│                                     │
│            ✨                        │
│                                     │
│      הנה מה שגילינו:                │
│                                     │
│  ┌─ Hero Card ─────────────────────┐│
│  │                                  ││
│  │   💰 נשאר לכם ₪6,139           ││
│  │      עד סוף החודש               ││
│  │                                  ││
│  └──────────────────────────────────┘│
│                                     │
│  ┌─ Insight 1 ─────────────────────┐│
│  │  🔍 מצאנו 4 מנויים חוזרים      ││
│  │     ₪487 בחודש · ₪5,844 בשנה  ││
│  └──────────────────────────────────┘│
│                                     │
│  ┌─ Insight 2 ─────────────────────┐│
│  │  📊 הקטגוריה הגדולה ביותר:     ││
│  │     אוכל בחוץ — ₪2,400/חודש   ││
│  └──────────────────────────────────┘│
│                                     │
│  ┌─ Partner Invite ────────────────┐│
│  │  👥 רוצה לראות את זה ביחד      ││
│  │     עם בן/בת הזוג?              ││
│  │                                  ││
│  │  ┌─────────────────────────┐    ││
│  │  │  הזמנה ב-WhatsApp 💬   │    ││
│  │  └─────────────────────────┘    ││
│  │                                  ││
│  │  אולי אחר כך                    ││
│  └──────────────────────────────────┘│
│                                     │
│       ┌───────────────────┐         │
│       │  קחו אותי הביתה → │         │
│       └───────────────────┘         │
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- **זה המסך הכי חשוב באונבורדינג.** כאן המשתמש מחליט אם להישאר.
- Entry animation: stagger (cards appear one by one, 100ms delay)
- Hero card = Success green gradient (not Indigo — this is a "good news" moment)
- Insights appear with subtle "reveal" animation
- Partner invite = most prominent CTA after "קחו אותי הביתה"
- "אולי אחר כך" = text link, no guilt

### Screen 6: Home (Main Dashboard)

```
┌─────────────────────────────────────┐
│  ברור                     [⚙️] [👤]│
│                                     │
│  ┌─ Hero Card (Indigo gradient) ──┐ │
│  │  שלום נועה ויותם 👋            │ │
│  │                                 │ │
│  │       ₪6,139                    │ │
│  │       נשאר עד סוף החודש        │ │
│  │                                 │ │
│  │  ████████████████░░░░░ 68%      │ │
│  │                                 │ │
│  │  [₪204/יום] [12 ימים] [🔥 7]  │ │
│  └─────────────────────────────────┘ │
│                                     │
│  ── תובנות ──                       │
│                                     │
│  ← [Insight Card 1] [Insight Card 2] → │ ← Horizontal scroll
│                                     │
│  ── הוצאות אחרונות ──              │
│                                     │
│  רמי לוי  · מזון   · ₪187  🏠    │
│  ארומה    · בחוץ   · ₪28   👤    │
│  פז      · דלק    · ₪250  🏠    │
│  זארה    · אישי   · ₪340  👤    │
│                             עוד ← │
│                                     │
│  ── מצב הקטגוריות ──               │
│                                     │
│  🍎 מזון      ████████░░  ₪680/1K │
│  🍽️ אוכל בחוץ ████████████ ₪960/800│
│  🎮 בילויים   ████░░░░░░  ₪380/1.2K│
│  📺 מנויים    █████████░  ₪212/235│
│  ⚡ אנרגיה    ████░░░░░░  ₪45/85  │
│                                     │
│  ── הוצאות קבועות ── (collapsed)    │
│  ₪10,011/חודש                ▼     │
│                                     │
│          (safe area padding)        │
│                                     │
├─────────┬──────────┬──────────┬──────────┬──────────┤
│  🏠     │  📊      │   ➕     │  👥      │  💰      │
│  בית    │ הוצאות   │  הוספה   │  ביחד    │  עושר    │
└─────────┴──────────┴──────────┴──────────┴──────────┘
```

**Design notes:**
- Scrollable content — Tab bar stays fixed at bottom
- Hero card sticky behavior: shrinks on scroll (optional, nice-to-have)
- Insight cards: horizontal scroll, peek effect (show edge of next card)
- Transaction list: 5 items max, "עוד" link to Spending tab
- Budget bars: existing 4-tier color system preserved exactly
- Fixed expenses: collapsed by default (tap to expand) — saves vertical space
- Owner tags (🏠/👤) only visible if Household is active

### Screen 7: Together (Household)

```
┌─────────────────────────────────────┐
│  ביחד                              │
│                                     │
│  ┌─ Household Hero ───────────────┐ │
│  │                                 │ │
│  │  נועה ←  ברור  → יותם          │ │  ← Two avatars/initials + app logo
│  │                                 │ │
│  │       ₪6,139                    │ │
│  │       נשאר לנו ביחד             │ │
│  │                                 │ │
│  └─────────────────────────────────┘ │
│                                     │
│  ┌────────┐┌─────────┐┌───────────┐ │
│  │ שלנו  ││  שלי    ││ של יותם  │ │  ← Segment control
│  │ (active)│         ││           │ │
│  └────────┘└─────────┘└───────────┘ │
│                                     │
│  ── הוצאות משותפות החודש ──        │
│                                     │
│  🏠 דיור         ₪4,100           │
│  🛒 סופר         ₪1,240           │
│  👶 ילדים        ₪680              │
│  🚗 רכב          ₪520              │
│  📺 מנויים       ₪235              │
│                                     │
│  ── כיס אישי ──                    │
│  ┌─────────────────────────────────┐│
│  │  🔒  ₪500 / חודש              ││
│  │  הוצאת ₪180 · נשאר ₪320       ││
│  │  ללא שאלות · רק אתה רואה      ││
│  └─────────────────────────────────┘│
│                                     │
│  ── צ'ק-אין שבועי ──              │
│  ┌─────────────────────────────────┐│
│  │  📅 "5 דקות ביחד על הכסף"     ││
│  │                                 ││
│  │  יום שישי בבוקר                 ││
│  │                                 ││
│  │  ┌──────────────────────┐      ││
│  │  │   להתחיל צ'ק-אין     │      ││
│  │  └──────────────────────┘      ││
│  └─────────────────────────────────┘│
│                                     │
│  ── פעילות אחרונה ──               │
│                                     │
│  נועה הוסיפה: זארה ₪340      👤  │
│  יותם תייג: חשמל → אנרגיה   🏠  │
│  נועה: "שווה לבטל את Netflix?"     │
│                                     │
├─────────┬──────────┬──────────┬──────────┬──────────┤
│  🏠     │  📊      │   ➕     │  👥      │  💰      │
│  בית    │ הוצאות   │  הוספה   │  ביחד    │  עושר    │
└─────────┴──────────┴──────────┴──────────┴──────────┘
```

**Design notes:**
- Household Hero: **different gradient** from Home — use a warmer tone (Indigo → softer Violet, or custom warm gradient) to feel "together"
- Avatar circles: 36x36, initials or uploaded photo, connected by a subtle line through the logo
- Segment control (שלנו/שלי/של___): pill-style, Indigo active, subtle animation on switch
- "כיס אישי" card: muted style (gray background, lock icon) — should feel private but not secretive
- Check-in CTA: should feel inviting, like a date invitation ("5 דקות ביחד")
- Activity feed: timeline-style, with avatar + action + timestamp

**Empty state (before partner joins):**
```
┌─────────────────────────────────────┐
│                                     │
│        👥                           │
│                                     │
│   ברור עובד הכי טוב ביחד          │
│                                     │
│   הזמינו את בן/בת הזוג            │
│   ותראו את הכסף בבהירות, ביחד     │
│                                     │
│   ┌──────────────────────┐         │
│   │  הזמנה ב-WhatsApp 💬 │         │
│   └──────────────────────┘         │
│                                     │
│   או שיתוף לינק 🔗                 │
│                                     │
└─────────────────────────────────────┘
```

### Screen 8: Spending — Subscriptions Tab

```
┌─────────────────────────────────────┐
│  הוצאות — אפריל 2026              │
│                                     │
│  ┌────────┐┌──────────┐┌──────────┐│
│  │ חודשי ││ עסקאות  ││ מנויים  ││  ← Tab bar (within page)
│  │        ││          ││(active)  ││
│  └────────┘└──────────┘└──────────┘│
│                                     │
│  ┌─ Summary ───────────────────────┐│
│  │  12 מנויים פעילים               ││
│  │  ₪487/חודש · ₪5,844/שנה       ││
│  │                                  ││
│  │  💡 חיסכון פוטנציאלי:           ││
│  │     ₪840/שנה                    ││
│  └──────────────────────────────────┘│
│                                     │
│  ── פעילים ──                       │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  [N]  Netflix        ₪55/חודש│   │
│  │       חודשי · פעיל           │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  [S]  Spotify       ₪35/חודש│   │  ← Warning badge
│  │       ⚠️ לא השתמשת 3 חודשים  │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  [💪] חדר כושר     ₪189/חודש│   │
│  │       חודשי · פעיל           │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  [🍎] iCloud        ₪10/חודש│   │
│  │       חודשי · פעיל           │   │
│  └──────────────────────────────┘   │
│                                     │
│  ...                                │
│                                     │
├─────────┬──────────┬──────────┬──────────┬──────────┤
│  🏠     │  📊      │   ➕     │  👥      │  💰      │
│  בית    │ הוצאות   │  הוספה   │  ביחד    │  עושר    │
└─────────┴──────────┴──────────┴──────────┴──────────┘
```

**Design notes:**
- Each subscription = glass-card with brand color square (or first letter)
- Warning state: amber border-left + ⚠️ badge + "לא השתמשת X חודשים"
- Summary card at top: savings potential = green text, slightly larger
- Swipe action on subscription card: swipe left = "סמן כמבוטל"

### Screen 9: Wealth (merged Debts + Savings)

```
┌─────────────────────────────────────┐
│  עושר                              │
│                                     │
│  ┌─ Net Worth Hero ────────────────┐│
│  │                                  ││
│  │  שווי נקי                       ││
│  │  ₪142,350                       ││  ← Large, animated number
│  │  ▲ ₪3,200 מחודש שעבר           ││  ← Green if positive
│  │                                  ││
│  │  [Chart: 6-month sparkline]     ││
│  │                                  ││
│  └──────────────────────────────────┘│
│                                     │
│  ── נכסים (₪287,400) ──           │
│                                     │
│  🏦 חיסכון                         │
│  ┌──────────────────────────────┐   │
│  │  פנסיה (מיטב)    ₪145,000  │   │
│  │  השתלמות (הראל)  ₪52,000   │   │
│  │  קרן חינוך       ₪18,000   │   │
│  └──────────────────────────────┘   │
│                                     │
│  📈 השקעות                         │
│  ┌──────────────────────────────┐   │
│  │  AAPL  ×12     ₪28,400      │   │
│  │  VOO   ×5      ₪32,000      │   │
│  │  MSFT  ×8      ₪12,000      │   │
│  └──────────────────────────────┘   │
│                                     │
│  ── התחייבויות (₪145,050) ──      │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  🏠 משכנתא      ₪95,000     │   │
│  │  💳 אשראי       ₪28,050     │   │
│  │  🏦 הלוואת בנק  ₪22,000     │   │
│  └──────────────────────────────┘   │
│                                     │
│  ── אבני דרך ──                    │
│  ┌──────────────────────────────┐   │
│  │  🎯 הלוואת אבא: 75% ███▓░  │   │  ← Existing milestones
│  └──────────────────────────────┘   │
│                                     │
├─────────┬──────────┬──────────┬──────────┬──────────┤
│  🏠     │  📊      │   ➕     │  👥      │  💰      │
│  בית    │ הוצאות   │  הוספה   │  ביחד    │  עושר    │
└─────────┴──────────┴──────────┴──────────┴──────────┘
```

### Screen 10: Add Expense (evolved)

```
┌─────────────────────────────────────┐
│  ✕ סגור                הוצאה חדשה  │
│                                     │
│  ┌─────────────────────────────────┐│
│  │          ₪ |                    ││  ← Large input, auto-focus
│  │          הקלד סכום              ││
│  └─────────────────────────────────┘│
│                                     │
│  ┌─────────────────────────────────┐│
│  │  תיאור (אופציונלי)             ││
│  │  ┌──────────────────────────┐  ││
│  │  │                          │  ││
│  │  └──────────────────────────┘  ││
│  └─────────────────────────────────┘│
│                                     │
│  ── קטגוריה ──                     │
│  ┌────┐┌────┐┌────┐┌────┐┌────┐   │
│  │ 🍎 ││ 🍽️ ││ 🎮 ││ 📺 ││ ⚡ │   │
│  │מזון││בחוץ││כיף ││מנוי││חשמל│   │
│  └────┘└────┘└────┘└────┘└────┘   │
│  ┌────┐┌────┐┌────┐               │
│  │ 🚗 ││ 👶 ││ ··· │              │
│  │נסיע││ילדי││אחר │              │
│  └────┘└────┘└────┘               │
│                                     │
│  ── למי? ── (if Household)         │
│  ┌──────────┐ ┌──────────┐         │
│  │ 🏠 שלנו │ │ 👤 שלי   │         │  ← Owner toggle
│  └──────────┘ └──────────┘         │
│                                     │
│  ── מהיר ──                        │
│  ┌──────┐┌──────┐┌──────┐┌──────┐ │
│  │☕ קפה││🥪 צהר││⛽ דלק││🛒 סופ│ │  ← Quick presets
│  │ ₪15  ││ ₪45  ││₪250 ││₪200 │ │
│  └──────┘└──────┘└──────┘└──────┘ │
│  ┌──────┐┌──────┐┌──────┐┌──────┐ │
│  │🍕 פיצ││🎬 סרט││💊 בית││🅿️ חני│ │
│  │ ₪60  ││ ₪50  ││₪30  ││₪20  │ │
│  └──────┘└──────┘└──────┘└──────┘ │
│                                     │
│       ┌───────────────────┐         │
│       │     הוסף הוצאה    │         │  ← Primary CTA
│       └───────────────────┘         │
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- Full-screen (not in tab layout — opens as overlay/modal from "+" tab)
- Amount input = hero size, centered, auto-focus with number keyboard
- Quick presets = tap to auto-fill amount + category + description (existing feature, keep)
- **New: Owner toggle** — only visible if user is in a Household. Default = "שלנו"
- Category grid: each category = circle icon + label underneath

---

## 7. קומפוננטות חדשות

### Component: Insight Card

```
┌─ Insight Card ──────────────────┐
│  [Icon]  [Title]                │
│                                 │
│  [Body text - 1-2 lines]       │
│                                 │
│  [Dismiss]         [Action →]  │
└─────────────────────────────────┘
```

**Variants:**

| Type | Icon | Border color | Example |
|------|------|-------------|---------|
| Discovery | 🔍 MagnifyingGlass | `#8B5CF6` (Violet) | "מצאנו מנוי של ₪35 שלא השתמשת בו" |
| Warning | ⚡ Lightning | `#F59E0B` (Amber) | "הוצאות אוכל בחוץ חצו את התקציב" |
| Win | ✨ Sparkle | `#10B981` (Emerald) | "חסכתם ₪400 יותר מחודש שעבר!" |
| Tip | 💡 Lightbulb | `#6366F1` (Indigo) | "השבוע שווה לבשל בבית" |

**Specs:**
- Width: 280px (in horizontal scroll) or full-width (in vertical layout)
- Height: auto (content-driven), min 120px
- Background: glass-card
- Left border (RTL = right border): 3px solid [type color]
- Dismiss: "X" button top-left (top-right in RTL) — subtle, `--text3`
- Action button: text link in [type color]
- Swipe behavior (horizontal scroll): swipe-to-dismiss

### Component: Owner Badge

```
Single user:      (no badge shown)
Household:
  🏠  = shared     → Indigo circle, house icon
  👤  = personal   → Violet circle, person icon
  🔒  = pocket     → Gray circle, lock icon
```

**Specs:**
- Size: 24x24px circle
- Background: color/10 (10% opacity)
- Icon: 14px Phosphor icon, matching color at 80% opacity
- Position: trailing (left side in RTL) of transaction row
- Tap: tooltip explaining what it means ("הוצאה משותפת" / "הוצאה אישית")

### Component: Tashlum Card (Installments)

```
┌─────────────────────────────────────┐
│  [Merchant Logo/Initial]            │
│  📦 IKEA — ספה                      │
│                                     │
│  סה"כ: ₪3,600  ·  12 תשלומים      │
│  תשלום חודשי: ₪300                 │
│                                     │
│  ████████░░░░  7/12 תשלומים        │  ← Progress bar
│  שולם ₪2,100  ·  נשאר ₪1,500      │
│  עד: אוגוסט 2026                   │
│                                     │
└─────────────────────────────────────┘
```

**Specs:**
- glass-card, standard padding
- Progress bar: same component as budget bars but with Indigo color
- Shows in Spending → Transactions, grouped under "תשלומים פעילים"
- Collapse/expand: tap to toggle between summary (1 line) and full card

### Component: Weekly Check-in Flow

Modal/overlay flow — 3 steps, feels like a mini ritual:

**Step 1:**
```
┌─────────────────────────────────────┐
│                                     │
│   📅 צ'ק-אין שבועי                 │
│                                     │
│   השבוע הוצאתם ₪3,240              │
│   (₪460/יום)                        │
│                                     │
│   [גרף עמודות: 7 ימים]            │
│                                     │
│   משהו מפתיע:                       │
│   "₪380 על קפה ☕ (₪1,520/חודש)"   │
│                                     │
│           [הבא →]                   │
│                                     │
└─────────────────────────────────────┘
```

**Step 2:**
```
┌─────────────────────────────────────┐
│                                     │
│   איך הרגשתם השבוע לגבי הכסף?      │
│                                     │
│   😌       😐       😟              │
│   בשליטה   סבבה    לחוץ            │
│                                     │
│   (תשובה אופציונלית, לא חובה)     │
│                                     │
│           [הבא →]                   │
│                                     │
└─────────────────────────────────────┘
```

**Step 3:**
```
┌─────────────────────────────────────┐
│                                     │
│   מה המטרה לשבוע הבא?              │
│                                     │
│   ┌────────────────────────┐        │
│   │ 🍳 לבשל 3 פעמים בבית  │        │
│   └────────────────────────┘        │
│   ┌────────────────────────┐        │
│   │ 🚫 לבטל מנוי אחד      │        │
│   └────────────────────────┘        │
│   ┌────────────────────────┐        │
│   │ 💰 לחסוך ₪200 נוספים  │        │
│   └────────────────────────┘        │
│   ┌────────────────────────┐        │
│   │ 🤷 בלי יעד, הכל טוב    │        │
│   └────────────────────────┘        │
│                                     │
│         [סיימנו 🎉]                 │
│                                     │
└─────────────────────────────────────┘
```

**Design notes:**
- Modal overlay (blur background)
- Each step = slide transition (right to left in RTL)
- Step indicator: 3 dots at bottom
- Feel: light, quick, fun — not a form to fill

### Component: Segment Control (Mine/Yours/Ours)

```
┌────────────────────────────────────┐
│  ┌──────────┐┌────────┐┌────────┐ │
│  │  שלנו   ││  שלי  ││של יותם│ │
│  │ (active) ││        ││        │ │
│  └──────────┘└────────┘└────────┘ │
└────────────────────────────────────┘
```

**Specs:**
- Container: glass-card background, rounded-2xl, padding 4px
- Active pill: white background, shadow-sm, rounded-xl
- Inactive: transparent, text `--text2`
- Animation: pill slides smoothly between options (spring animation)
- Width: evenly divided (33.3% each)

---

## 8. Micro-interactions & Motion

### Animation Language

| Action | Animation | Duration | Easing |
|--------|-----------|----------|--------|
| Page transition | Fade + slide up 6px | 200ms | ease |
| Card appear | Fade + slide up, staggered 60ms | 200ms | ease |
| Number change | Counter animation (tween) | 400ms | ease-out |
| Tab switch | Cross-fade content | 150ms | ease |
| Insight card enter | Slide in from right (RTL: left) | 250ms | spring |
| Modal open | Fade bg + slide up content | 250ms | ease |
| Celebration | Scale 0.5→1.08→1.0 + confetti | 500ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Button press | Scale 0.95 | 100ms | ease |
| Streak flame | Subtle pulse/glow | continuous | ease-in-out |
| Progress bar fill | Width transition | 600ms | ease-out |
| Check-in steps | Slide horizontal | 250ms | ease |

### Haptic Feedback (iOS/Android)

| Action | Haptic |
|--------|--------|
| Add expense confirmed | Success (light) |
| Quick preset tapped | Impact (light) |
| Milestone reached | Success (medium) + confetti |
| Delete transaction | Warning (light) |
| Swipe to dismiss insight | Impact (light) |
| Tab switch | Selection (light) |

### Reduced Motion

כל האנימציות חייבות לכבד `prefers-reduced-motion`. קוד קיים:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. Emotional UX Guidelines

### צבעים כשפה רגשית

**כלל הברזל: ירוק ≫ כתום ≫ אדום**

| State | Color | Usage | Frequency |
|-------|-------|-------|-----------|
| **Safe / Good** | `#10B981` (Emerald) | "במסלול", "נשאר", "חסכת" | **הכי נפוץ** |
| **Info / Neutral** | `#6366F1` (Indigo) | תובנות, מידע, ניטרלי | נפוץ |
| **Attention** | `#F59E0B` (Amber) | "שווה לשים לב", "מתקרבים" | מתון |
| **Alert** | `#EF4444` (Red) | חריגה חמורה בלבד | **נדיר** |

> אדום = חרדה = נטישה. להשתמש **רק** כשבאמת צריך: חריגה של 20%+ מתקציב, או שגיאת מערכת.

### Empty States

כל מסך צריך empty state מעוצב — לא מסך ריק. Empty states הם **הזדמנות**, לא כשל.

**דוגמאות:**

| Screen | Empty State |
|--------|-------------|
| Home — אין עסקאות | "חודש חדש, דף נקי! 🌱 הוסיפו את ההוצאה הראשונה" |
| Together — אין שותף | "ברור עובד הכי טוב ביחד. הזמינו את בן/בת הזוג" |
| Subscriptions — אין נתונים | "חברו חשבון בנק כדי שנמצא את המנויים שלכם" |
| Wealth — אין חסכונות | "הכסף שלכם לא רק בחשבון העובר ושב. הוסיפו פנסיה, קרן השתלמות, או מניות" |

### Error States

**כלל: לעולם אל תציג הודעת שגיאה טכנית. תמיד תסביר מה קרה ומה לעשות.**

| Error | ❌ גרוע | ✅ טוב |
|-------|---------|--------|
| Sync failed | "Error: connection timeout" | "לא הצלחנו לסנכרן — ננסה שוב בעוד כמה דקות. הנתונים מהפעם הקודמת עדיין כאן" |
| Bank connection failed | "Authentication failed" | "הבנק לא הגיב. זה קורה לפעמים. ננסה שוב?" |
| No internet | "Network error" | "אין חיבור לאינטרנט. הנתונים האחרונים שנטענו עדיין זמינים" |

### Celebration Moments

המערכת הנוכחית כבר תומכת ב-CelebrationOverlay (confetti + pop animation). נשמור ונרחיב:

| Trigger | Animation | Message Example |
|---------|-----------|-----------------|
| First expense logged | Subtle pop | "ההוצאה הראשונה! אתם בדרך 🎯" |
| 7-day streak | Confetti | "שבוע ברצף! ההרגל מתחיל להתגבש 🔥" |
| Under budget month-end | Full celebration | "סגרתם חודש מתחת לתקציב! 🎉" |
| Debt milestone (25/50/75%) | Milestone pop | "75% מהלוואת אבא — סולקו! 💪" |
| Partner joined | Warm animation | "יותם הצטרף! עכשיו רואים ביחד 👥" |
| Subscription cancelled | Money animation | "ביטלתם Spotify — חסכתם ₪420/שנה 💰" |

---

## 10. Deliverables

### מה מצופה מ-Antigravity

#### Brand Identity

| Deliverable | Format | Notes |
|-------------|--------|-------|
| **Logo** — 3 directions | Figma + SVG + PNG | כל כיוון עם 2-3 variations |
| **Selected logo** — final | SVG (vector), PNG (192/512/1024), Favicon (32x32, SVG), Maskable (512x512 with padding) | אחרי alignment |
| **Color refinement** | Figma tokens | If any tweaks to existing palette |
| **Brand guidelines** | PDF / Figma page | Logo usage, spacing, don'ts |

#### UI/UX Design

| Deliverable | Format | Notes |
|-------------|--------|-------|
| **Onboarding flow** — 6 screens | Figma frames + prototype | Interactive prototype with transitions |
| **Home screen** | Figma frame | Including Hero card, Insights, Budget bars |
| **Together screen** | Figma frame | Including all 3 view states + empty state |
| **Spending screen** — 3 tabs | Figma frames | Monthly, Transactions, Subscriptions |
| **Wealth screen** | Figma frame | Net Worth + Assets + Liabilities |
| **Add Expense** | Figma frame | Including Household owner toggle |
| **Settings** | Figma frame | Evolved, including new preferences |
| **Tab Bar** | Figma component | All states: default, active, with notifications |
| **WhatsApp message templates** | Figma frames (4-5) | Weekly summary, alert, insight, partner invite |
| **Empty states** | Figma frames (5-6) | One per main feature |
| **Error states** | Figma frames (3-4) | Connection, sync, generic |

#### Component Library

| Deliverable | Format | Notes |
|-------------|--------|-------|
| **Design System** — Figma components | Figma library | All reusable components |
| **Glass Card** — 3 variants | Component | Standard, Elevated, Subtle |
| **Insight Card** — 4 types | Component | Discovery, Warning, Win, Tip |
| **Owner Badge** — 3 types | Component | Shared, Personal, Pocket |
| **Tashlum Card** | Component | Collapsed + expanded |
| **Segment Control** | Component | With animation spec |
| **Bottom Tab Bar** | Component | All states |
| **Button** variants | Component | Primary, Secondary, Ghost, Danger |
| **Input** variants | Component | Text, Number, Select |
| **Modal** | Component | Standard layout |
| **Toast** — 4 types | Component | Success, Error, Info, Celebration |
| **Transaction Row** | Component | With owner badge variant |
| **Budget Bar** | Component | 4 tiers (ok/warn/caution/over) |

#### Interactive Prototype

| Deliverable | Format | Notes |
|-------------|--------|-------|
| **Full onboarding flow** | Figma prototype | Clickable, all paths |
| **Core loop prototype** | Figma prototype | Home → Add → see result → Insight |
| **Together invite flow** | Figma prototype | Send WhatsApp → partner joins → sees data |
| **Weekly check-in** | Figma prototype | 3-step modal flow |

### Technical Handoff Notes

- **Platform:** PWA (web-based, mobile-first). Not native iOS/Android
- **Framework:** React + Tailwind CSS. Components will be coded in TSX with Tailwind classes
- **Design tokens should map to CSS custom properties** (existing `--color-accent`, `--color-bg`, etc.)
- **Icons:** Phosphor Icons library only. Please reference by name (e.g., `House`, `CurrencyCircleDollar`)
- **Animations:** CSS animations preferred (existing pattern). For complex interactions, we'll use Framer Motion
- **RTL:** Everything must work in RTL. Please design in RTL (right-to-left)
- **Font:** Heebo (Google Fonts) — already loaded, no change needed
- **Breakpoint:** Mobile-only for now. Max-width: 672px (max-w-2xl). Center on larger screens with shadow

---

## 11. נספחים

### נספח א': מפת מסכים (Screen Map)

```
ONBOARDING
  [Welcome] → [Intent] → [Quick Setup] → [Connect/Demo] → [First Value] → [Invite Partner]
                                                                                    │
                                                                          ┌─────────┘
                                                                          ▼
MAIN APP ─── Tab Bar ─────────────────────────────────────────────────────────
  │
  ├── 🏠 Home
  │     ├── Hero Card
  │     ├── Insight Cards (→ tap → detail / dismiss)
  │     ├── Recent Transactions (→ tap → Spending tab)
  │     ├── Budget Bars (→ tap → Edit Budgets modal)
  │     └── Fixed Expenses (→ tap → expand/collapse)
  │
  ├── 📊 Spending
  │     ├── [Monthly] → Summary + SpendingRing
  │     ├── [Transactions] → List + Filter + Search
  │     │     └── Transaction Row → tap → detail/edit
  │     └── [Subscriptions] → List + Summary
  │           └── Subscription → tap → detail / cancel prompt
  │
  ├── ➕ Add (overlay)
  │     ├── Amount input
  │     ├── Category picker
  │     ├── Owner picker (if Household)
  │     ├── Quick presets
  │     └── → Success toast → return to previous screen
  │
  ├── 👥 Together
  │     ├── Household Hero
  │     ├── Segment: [Ours] [Mine] [Partner's]
  │     ├── Category breakdown (per view)
  │     ├── Personal Pocket widget
  │     ├── Check-in CTA → [Check-in modal: 3 steps]
  │     ├── Activity feed
  │     └── Empty state → Invite flow → WhatsApp deep link
  │
  ├── 💰 Wealth
  │     ├── Net Worth Hero + sparkline
  │     ├── Assets: Savings + Stocks
  │     │     ├── → Add Saving modal
  │     │     ├── → Add Stock modal
  │     │     └── → Update Balance modal
  │     ├── Liabilities: Debts
  │     │     └── → Debt detail + milestones
  │     └── Growth Chart
  │
  └── ⚙️ Settings (via header icon)
        ├── Profile
        ├── Salary
        ├── Notifications
        ├── WhatsApp
        ├── API Keys
        ├── Privacy
        └── Sign Out

MODALS (overlay on any screen)
  ├── Edit Budgets
  ├── Add Saving Account
  ├── Add Stock
  ├── Update Balance
  ├── Payslip Upload (Claude Vision)
  ├── Weekly Check-in (3 steps)
  └── Celebration Overlay
```

### נספח ב': References & Inspiration

**אפליקציות לבחון (UX reference, not copy):**

| App | מה ללמוד ממנו |
|-----|---------------|
| **Monarch Money** | Couples view, Net Worth screen, clean UI |
| **Copilot (finance)** | Dashboard hierarchy, "To Review" concept |
| **Cleo** | Conversational tone, insight cards, Gen Z appeal |
| **Riseup** | WhatsApp integration, Israeli context, "כמה נשאר" |
| **Linear** | Glass morphism, animation quality, minimalism |
| **Arc Browser** | Modern UI craft, spatial design, attention to detail |
| **Apple Health** | Progressive disclosure, data visualization, "rings" |

**Israeli fintech design references:**
- Riseup (WhatsApp-first, community)
- Bit (simplicity, Israeli UX patterns)
- Bank Leumi / Pepper (modern banking UX)

### נספח ג': נתוני מחקר מרכזיים שמשפיעים על עיצוב

| נתון | מקור | השפעה על עיצוב |
|------|------|---------------|
| 73% חווים לחץ מנתונים כלכליים | מחקר נטישה | Safe Mirror principle — צבע ירוק > אדום |
| פי 2.75 הימנעות עם חרדה | מחקר שימור | Progressive Disclosure — לא לזרוק מספרים |
| 65% מהזוגות בחשבון משותף | מחקר משפחתי | Together tab = core feature, לא add-on |
| 41% הודו בסודות פיננסיים | מחקר משפחתי | "כיס אישי" = safety valve |
| Progressive Disclosure: 42%→76% | מחקר אונבורדינג | Onboarding flow design |
| 61% הסירו אפליקציות בגלל notifications | מחקר שימור | Notification opt-in, user control |
| TTV ≤24h = critical for D30 retention | מחקר אונבורדינג | Aha moment in onboarding screen 5 |
| שימור x3 עם קהילה/שותף | מחקר שימור (Riseup) | Partner invite = P0, not P2 |

### נספח ד': Q&A צפויות

**ש: למה Bottom Tab ולא Hamburger?**
ת: מחקר UX מראה ש-Hamburger menu מוריד discoverability ב-40-50%. ב-mobile-first app עם 5 sections, Tab Bar הוא ה-standard.

**ש: למה לא Bottom Sheet במקום Tab?**
ת: Bottom Sheet מתאים ל-secondary actions. ה-5 sections שלנו הן primary — המשתמש צריך גישה מיידית ל-Home, Spending, Add, Together, Wealth.

**ש: למה "ביחד" ב-Tab ולא בתוך Settings?**
ת: כי זה ה-core differentiator שלנו. Couples-first = בנוי כ-primary experience, לא כ-add-on שמוסתר בהגדרות.

**ש: למה לא Dark Mode?**
ת: לא ב-V1. Light theme עובד טוב עם Financial Wellness positioning (מרגיש נקי, בטוח, אור). Dark mode = V2 nice-to-have.

**ש: מה לגבי Landscape / Tablet?**
ת: לא ב-V1. Mobile portrait only. Max-width 672px, centered on larger screens.

---

*מסמך זה מהווה את ה-source of truth לעבודת העיצוב. כל שאלה או סתירה — לפנות לעומר.*
