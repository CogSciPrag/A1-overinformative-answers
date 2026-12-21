const shuffle = (array) => {
  const result = array.slice()

  // Fisher-Yates shuffle: returns a shuffled copy and leaves the input intact.
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

const normalise = (value) => String(value == null ? '' : value).trim()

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

export const buildParticipantSequence = (rows) => {
  const scenarios = groupRowsIntoScenarios(rows)

  const criticalScenarios = scenarios.filter(
    (scenario) => scenario.criticalOrFiller.toLowerCase() === 'critical'
  )
  const fillerScenarios = scenarios.filter(
    (scenario) => scenario.criticalOrFiller.toLowerCase() === 'filler'
  )

  if (criticalScenarios.length < 2 || fillerScenarios.length < 1) {
    throw new Error(
      'The item file must contain at least two critical scenarios and one filler scenario.'
    )
  }

  const selectedCritical = shuffle(criticalScenarios).slice(0, 2)
  const selectedFiller = shuffle(fillerScenarios)[0]

  // Fixed category order: critical, filler, critical.
  return [selectedCritical[0], selectedFiller, selectedCritical[1]].map(
    (scenario) => ({
      ...scenario,
      // Every row/condition in a selected scenario is presented once,
      // in a newly randomised order for each participant.
      trials: shuffle(scenario.trials)
    })
  )
}
