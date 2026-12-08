const ANSWER_CONDITIONS = ['S', 'SA', 'NS'];

/**
 * Assign one answer condition independently to each item.
 *
 * Item order is kept as it appears in the CSV.
 * This is simple random assignment, not counterbalancing:
 * the number of S, SA, and NS assignments may differ.
 */
export function assignAnswerConditions(items) {
  return items.map((item, index) => {
    const randomIndex = Math.floor(
      Math.random() * ANSWER_CONDITIONS.length
    );

    return {
      item,
      answerCondition: ANSWER_CONDITIONS[randomIndex],
      trialOrder: index + 1
    };
  });
}
