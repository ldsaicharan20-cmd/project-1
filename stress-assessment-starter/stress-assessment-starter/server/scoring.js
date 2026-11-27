import { assessment } from "./assessment.js";

export function scoreAssessment(responses) {
  const results = assessment.exercises.map(exercise => {
    const response = responses?.[exercise.id] ?? {};
    let score = 0;

    if (exercise.type === "life-events") {
      for (const event of exercise.events) {
        if (response[event.id] === true) score += event.points;
      }
    } else {
      for (const question of exercise.questions) {
        const answer = response[question.id];
        if (!["A","B","C","D"].includes(answer)) {
          throw new Error(`Missing or invalid answer for Exercise ${exercise.id}, question ${question.id}.`);
        }
        const key = exercise.scoring.overrides?.[question.id] ?? exercise.scoring.default;
        score += key[answer];
      }
    }

    const category = exercise.norm.find(range =>
      score >= range.min && (range.max === null || score <= range.max)
    )?.label ?? "Unclassified";

    return {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      score,
      category,
      interpretation: exercise.interpretation
    };
  });

  return { results, totalScore: results.reduce((sum, result) => sum + result.score, 0) };
}
