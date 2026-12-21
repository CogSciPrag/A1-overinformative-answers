<template>
  <Experiment title="Overinformative Answers Experiment">
    <GeneralInstructions />

    <template v-for="(scenario, scenarioIndex) in selectedScenarios">
      <ScenarioIntroductionScreen
        :key="`scenario-intro-${scenarioIndex}-${scenario.itemNr}`"
        :scenario="scenario"
        :scenario-position="scenarioIndex + 1"
      />

      <DialogueResponseScreen
        v-for="(trial, trialIndex) in scenario.trials"
        :key="`trial-${scenarioIndex}-${trialIndex}-${trial.itemNr}`"
        :trial="trial"
        :scenario-position="scenarioIndex + 1"
        :trial-position="trialIndex + 1"
      />
    </template>

    <DebugResultsScreen />
    <SubmitResultsScreen />
  </Experiment>
</template>

<script>
import items from './data/items_new.csv'
import GeneralInstructions from './components/GeneralInstructions.vue'
import ScenarioIntroductionScreen from './components/ScenarioIntroductionScreen.vue'
import DialogueResponseScreen from './components/DialogueResponseScreen.vue'
import { buildParticipantSequence } from './utils/randomization'

export default {
  name: 'App',
  components: {
    GeneralInstructions,
    ScenarioIntroductionScreen,
    DialogueResponseScreen
  },
  data () {
    return {
      selectedScenarios: buildParticipantSequence(items)
    }
  }
}
</script>
