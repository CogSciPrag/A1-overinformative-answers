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
        trials: []
      })
    }

    groups.get(key).trials.push(trial)
  })

  return Array.from(groups.values())
}

// Number of scenarios in the main experiment (excluding practice).
const CRITICAL_COUNT = 4
const FILLER_COUNT = 3

export const buildParticipantSequence = (rows) => {
  const scenarios = groupRowsIntoScenarios(rows)

  const criticalScenarios = scenarios.filter(
    (scenario) => scenario.criticalOrFiller.toLowerCase() === 'critical'
  )
  const fillerScenarios = scenarios.filter(
    (scenario) => scenario.criticalOrFiller.toLowerCase() === 'filler'
  )

  // One additional filler scenario is used for the practice round.
  if (
    criticalScenarios.length < CRITICAL_COUNT ||
    fillerScenarios.length < FILLER_COUNT + 1
  ) {
    throw new Error(
      `The item file must contain at least ${CRITICAL_COUNT} critical and ${
        FILLER_COUNT + 1
      } filler scenarios.`
    )
  }

  // Every row/condition in a selected scenario is presented once,
  // in a newly randomised order for each participant.
  const withShuffledTrials = (scenario) => ({
    ...scenario,
    trials: shuffle(scenario.trials)
  })

  // Shuffling randomises which scenarios are used and in which position.
  const critical = shuffle(criticalScenarios).slice(0, CRITICAL_COUNT)
  const [practice, ...fillers] = shuffle(fillerScenarios).slice(
    0,
    FILLER_COUNT + 1
  )

  // Strict alternation (C F C F C F C), so that critical scenarios are
  // never adjacent.
  const main = critical.flatMap((scenario, i) =>
    i < fillers.length ? [scenario, fillers[i]] : [scenario]
  )

  return {
    practice: withShuffledTrials(practice),
    main: main.map(withShuffledTrials)
  }
}
