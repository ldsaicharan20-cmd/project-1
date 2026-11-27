# Stress Assessment Starter

A configurable React + Express starter for a seven-exercise assessment. The included questions/events are demo content based on the sample you shared; replace them in `server/assessment.js` later without changing the UI or scoring API.

## Requirements
- Node.js 20+

## Run
Open two terminals:

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the client terminal (usually http://localhost:5173).

## Where to customize
- `server/assessment.js`: exercise names, instructions, questions, response labels, scoring keys, norms, interpretations, and life-event points.
- `server/scoring.js`: generic scoring and norm comparison. Only change this if your scoring method changes.

The API currently keeps responses in the browser and calculates scores on the server. It does not persist personal answers. Add authentication, consent, secure storage, and a privacy policy before deploying.

This is a wellness self-assessment demo, not a diagnostic or medical tool. Confirm the validity and permitted use of the final assessment and scoring norms before publishing.
