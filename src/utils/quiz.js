import { shuffle, normalise } from './randomization'

// Longest allowed run of questions with the same correct answer.
const MAX_SAME_ANSWER = 3

const toQuestion = (row) => ({
  quizNr: normalise(row['Quiz nr']),
  type: normalise(row.Type).toLowerCase(),
  itemNr: normalise(row['Item nr']),
  condition: normalise(row.Condition),
  testedWord: normalise(row['Tested word']),
  question: normalise(row.Question),
  correctAnswer: normalise(row['Correct answer (YES/NO)']).toUpperCase()
})

const longestRun = (questions) => {
  let longest = 0
  let run = 0
  questions.forEach((q, i) => {
    const same = i > 0 && q.correctAnswer === questions[i - 1].correctAnswer
    run = same ? run + 1 : 1
    longest = Math.max(longest, run)
  })
  return longest
}

const hasNeighboursFromSameItem = (questions) =>
  questions.some(
    (q, i) => i > 0 && q.itemNr !== '' && q.itemNr === questions[i - 1].itemNr
  )

// Every participant gets all questions in the quiz file. Facts are marked as
// SEEN if their item was one of this participant's scenarios, else UNSEEN.
export const buildQuiz = (rows, scenarios) => {
  const seenItems = scenarios
    .filter((s) => s.criticalOrFiller.toLowerCase() === 'critical')
    .map((s) => s.itemNr)

  const seenStatus = (q) => {
    if (q.type !== 'fact') return 'NA'
    return seenItems.includes(q.itemNr) ? 'SEEN' : 'UNSEEN'
  }

  const questions = rows
    .map(toQuestion)
    .map((q) => ({ ...q, itemSeen: seenStatus(q) }))

  // Reshuffle until no answer is correct too many times in a row, no two
  // facts from the same item follow each other, and the quiz starts with a
  // general question as a warm-up.
  let quiz
  do {
    quiz = shuffle(questions)
  } while (
    quiz[0].type !== 'general' ||
    longestRun(quiz) > MAX_SAME_ANSWER ||
    hasNeighboursFromSameItem(quiz)
  )

  return quiz
}
