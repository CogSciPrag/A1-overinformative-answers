import orders from '../data/orders'

export const shuffle = (array) => {
  const result = array.slice()

  // Fisher-Yates shuffle: returns a shuffled copy and leaves the input intact.
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

export const normalise = (value) => String(value == null ? '' : value).trim()

const toTrial = (row) => ({
  itemNr: normalise(row['Item nr']),
  criticalOrFiller: normalise(row['Critical/Filler']),
  condition: normalise(row.Condition),
  scenarioTitle: normalise(row['Scenario title']),
  scenarioText: normalise(row.Scenario),
  name: normalise(row.Name),
  setup: normalise(row.Setup),
  question: normalise(row.Question),
  answer: normalise(row.Answer),
  probe: normalise(row.Probe),
  correctAnswer: normalise(row['Correct answer (YES/NO)']).toUpperCase()
})

// The task question without a name, for the scenario description, e.g.
// "Is Anna carrying fruit?" becomes "Is the person carrying fruit?".
const toTaskQuestion = (trial) => trial.probe.replace(trial.name, 'the person')

const groupRowsIntoScenarios = (rows) => {
  const groups = new Map()

  rows.forEach((row) => {
    const trial = toTrial(row)
    const key = `${trial.criticalOrFiller}::${trial.itemNr}`

    if (!groups.has(key)) {
      groups.set(key, {
        itemNr: trial.itemNr,
        criticalOrFiller: trial.criticalOrFiller,
        scenarioTitle: trial.scenarioTitle,
        scenarioText: trial.scenarioText,
        question: trial.question,
        taskQuestion: toTaskQuestion(trial),
        trials: []
      })
    }

    groups.get(key).trials.push(trial)
  })

  return Array.from(groups.values())
}

// The filler scenario used as the practice round for every participant.
const PRACTICE_ITEM = 'F5'

const sample = (array) => shuffle(array)[0]

// Picks a pair of fillers with the same task question, plus one filler from
// another pair, so that every participant sees exactly one question twice.
const pickFillers = (fillerScenarios) => {
  const byQuestion = new Map()
  fillerScenarios.forEach((scenario) => {
    const group = byQuestion.get(scenario.taskQuestion) || []
    byQuestion.set(scenario.taskQuestion, [...group, scenario])
  })

  const [first, second] = shuffle(
    Array.from(byQuestion.values()).filter((group) => group.length === 2)
  )
  if (!first || !second) {
    throw new Error(
      'The item file needs at least two pairs of fillers that share a question.'
    )
  }
  const [pairFirst, pairSecond] = shuffle(first)
  return {
    pair: [
      { ...pairFirst, fillerRole: 'pair_first' },
      { ...pairSecond, fillerRole: 'pair_second' }
    ],
    single: { ...sample(second), fillerRole: 'single' }
  }
}

// Puts the pair in the two neighbouring filler slots that are closest
// together (back to back if the order allows it) and the single in the third.
const arrangeFillers = ({ pair, single }, mainOrder) => {
  const slots = [...mainOrder].flatMap((type, i) => (type === 'F' ? [i] : []))
  const firstGap = slots[1] - slots[0]
  const secondGap = slots[2] - slots[1]
  const pairFirst =
    firstGap === secondGap ? Math.random() < 0.5 : firstGap < secondGap

  return pairFirst ? [...pair, single] : [single, ...pair]
}

export const buildParticipantSequence = (rows) => {
  const scenarios = groupRowsIntoScenarios(rows)
  const ofType = (type) =>
    scenarios.filter((s) => s.criticalOrFiller.toLowerCase() === type)

  const practice = scenarios.find((s) => s.itemNr === PRACTICE_ITEM)
  if (!practice) {
    throw new Error(`Practice scenario ${PRACTICE_ITEM} is not in the item file.`)
  }

  const order = sample(orders)
  const mainOrder = order.slice(1)

  const critical = shuffle(ofType('critical'))
  const fillers = arrangeFillers(
    pickFillers(ofType('filler').filter((s) => s !== practice)),
    mainOrder
  )

  const main = [...mainOrder].map((type) => {
    const scenario = type === 'C' ? critical.shift() : fillers.shift()
    // Every row/condition in a scenario is presented once, in a newly
    // randomised order for each participant.
    return { ...scenario, trials: shuffle(scenario.trials) }
  })

  return {
    order,
    // The practice trials keep the order of the item file.
    practice,
    main: main.map((scenario, i) => ({
      ...scenario,
      previousType: (i === 0 ? practice : main[i - 1]).criticalOrFiller
    }))
  }
}
