# HUSH · demo site

A demo investor site for **HUSH**, a fictional deep-tech startup building a silent, magnetically levitating race car.
**HUSH is not a real company. Every number on the site is fictional.**

- Next.js 16 · Tailwind 4 · TypeScript · GSAP · Lenis
- Hebrew, RTL
- Image slots are placeholders until the final visuals are generated

## Run locally

```bash
npm install
npm run dev
```

## עבודה ממחשב אחר

הריפו מכיל את כל הפרויקט: האפיון (`1-אפיון`), המיתוג (`2-מיתוג`), הפריים של ההירו (`frame`) וקוד האתר.

1. להתקין [Node.js](https://nodejs.org) 22 ומעלה, [Git](https://git-scm.com) ו-[GitHub CLI](https://cli.github.com).
2. להתחבר לחשבון שיש לו גישה לריפו: `gh auth login`
3. להוריד את הפרויקט: `gh repo clone netanelbashan/hush`
4. בתוך התיקייה `hush`: ‏`npm install` ואז `npm run dev`, ולפתוח http://localhost:3000
5. עובדים עם Claude? פותחים בו את התיקייה `hush`. הוא קורא לבד את `CLAUDE.md`, ושם כתובים מצב הפרויקט וההחלטות.

בתחילת עבודה מריצים `git pull`, ובסוף מעלים עם commit ו-push, כדי ששני המחשבים יישארו מסונכרנים.
סקיל העיצוב (`web-design`) אינו חלק מהריפו ומתקינים אותו בנפרד. האתר עובד גם בלעדיו.

## Deploy

Every push to `main` builds a static export and publishes it to GitHub Pages (`.github/workflows/pages.yml`).
