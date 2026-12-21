# TDEM

Teacher Data Examination Management: a small web app for teachers to create and manage student report cards for Pre-Nursery, Nursery 1 and Nursery 2.

![A report card with test and exam scores, totals and ratings for four subjects](docs/report-card.png)

## Features

- Create a report card from a class, teacher name and student name
- Enter a test score (out of 40) and an exam score (out of 60) for Maths, English, Handwriting and Coloring
- See each subject's total and rating, and the overall total, average and rating, update as you type
- Valid scores save automatically; scores over the limit are highlighted and not saved
- Print a report card or save it as a PDF
- Blocks a second report for the same student in the same class
- Search saved reports by student or teacher, filter them by class, and edit or delete them

| Total | Rating |
|---|---|
| 80 and above | A |
| 70 to 79 | B |
| 60 to 69 | C |
| 50 to 59 | D |
| Below 50 | E |

## Where the data is kept

Reports are stored in the browser's `localStorage`. There is no server or login, so reports stay on one device and are lost if the browser's site data is cleared.

## Status

In progress. TDEM started as a team practice project at Hooli Technology.

## Tech stack

Vue 3, Vue Router, Tailwind CSS and Vite.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

`npm run build` creates the production files in `dist/`.
