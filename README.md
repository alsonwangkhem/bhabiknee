# BhabiKnee

A cute, gamified study app about **knee osteoarthritis rehabilitation**: 10 bite-sized stages with interactive lessons, quizzes, stars, collectible photocards (Chinese term, pinyin and English) and a completion certificate.

Frontend only: React and Vite, no backend. Progress is saved in the browser (localStorage).

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project**, then import the repo.
3. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`). Click **Deploy**.

## Editing content
All lesson text, quizzes and photocards are in `src/content.js`. Each stage has `slides`, `quiz` and `card`.
A slide's text that starts with `Extra: ` is shown as a "Bonus fact, not in the PDF" note.

Slide types: `talk`, `knee` (interactive diagram), `pain` (0–100 slider), `abtest`, `flip`, `bars`, `pyramid`, `grid`, `split`, `memory` (mnemonic with tap-to-reveal letters), `cycle`, `pipeline`, `versus`, `fat`.
