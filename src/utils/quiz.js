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

// Selects the facts from the critical scenarios this participant saw, plus
// general knowledge questions, so that Yes and No are equally frequent.
export const buildQuiz = (rows, scenarios) => {
  const questions = rows.map(toQuestion)
  const seenItems = scenarios
    .filter((s) => s.criticalOrFiller.toLowerCase() === 'critical')
    .map((s) => s.itemNr)

  const general = (answer) =>
    shuffle(
      questions.filter(
        (q) => q.type === 'general' && q.correctAnswer === answer
      )
    )

  const facts = questions.filter(
    (q) => q.type === 'fact' && seenItems.includes(q.itemNr)
  )
  const yes = [...facts, ...general('YES')]
  const no = general('NO').slice(0, yes.length)

  if (no.length < yes.length) {
    throw new Error(
      `The quiz file needs at least ${yes.length} general questions with the answer NO.`
    )
  }

  // Reshuffle until no answer is correct too many times in a row, and the
  // quiz starts with a general question as a warm-up.
  let quiz
  do {
    quiz = shuffle([...yes, ...no])
  } while (longestRun(quiz) > MAX_SAME_ANSWER || quiz[0].type !== 'general')

  return quiz
}
