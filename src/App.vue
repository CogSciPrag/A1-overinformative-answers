
<template>
  <Experiment title="Indirect Answers Experiment">
    <InstructionScreen :title="'Welcome'">
      This is a sample introduction screen.
    </InstructionScreen>

    <!-- Each item contributes two consecutive screens:
         1. Context
         2. Dialogue + comprehension question -->
    <template v-for="trial in trials">
      <CriticalContextScreen
        :key="'context-' + trial.item['item number']"
        :item="trial.item"
      />

      <CriticalResponseScreen
        :key="'response-' + trial.item['item number']"
        :item="trial.item"
        :answer-condition="trial.answerCondition"
        :trial-order="trial.trialOrder"
      />
    </template>

    <DebugResultsScreen />
    <SubmitResultsScreen />
  </Experiment>
</template>

<script>
import items from './data/items.csv';
import IntroductionScreen from './components/IntroductionScreen.vue';
import CriticalContextScreen from './components/CriticalContextScreen.vue';
import CriticalResponseScreen from './components/CriticalResponseScreen.vue';
import { assignAnswerConditions } from './utils/randomization';

export default {
  name: 'App',

  components: {
    IntroductionScreen,
    CriticalContextScreen,
    CriticalResponseScreen
  },

  data() {
    return {
      // The item order follows the CSV for now.
      // S, SA, or NS is assigned independently for each item.
      trials: assignAnswerConditions(items)
    };
  }
};
</script>