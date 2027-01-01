# Asir Peaks Academy · أكاديمية قمم عسير

Static learning platform (no build step). Deployed on Vercel with root directory `academy/`.

| File | What it is |
|---|---|
| `index.html`, `styles.css`, `app.js` | The app: home (AR/EN), grade choice, sign-up/sign-in, lessons & practice, questions & solutions, exam, reports |
| `data-en4.js`, `data-en6.js` | Course content — Grade 4 and Grade 6 English (lessons, solved questions, exam in parts) |
| `data-fr.js` | Course content — Grade 4 and Grade 6 French (English explanations, pictures, French voice for French words) |
| `data.js` | Course content — Grade 4 and Grade 6 Mathematics (lessons, practice generators, exam questions, each with a short explanation and a detailed step-by-step solution in `sol`) |
| `logo.webp`, `icon.png` | Academy logo |

Accounts and progress are stored on the server (`api/apa.js`, Vercel Blob); each device keeps a copy.
