<template>
  <Experiment title="Overinformative Answers Experiment">
    <GeneralInstructions :key-allocation="keyAllocation" />

    <!-- Practice round: the same filler scenario for everyone, with feedback -->
    <PracticeIntroductionScreen :key-allocation="keyAllocation" />

    <ScenarioIntroductionScreen
      :scenario="sequence.practice"
      :scenario-position="0"
      practice
    />

    <DialogueResponseScreen
      v-for="(trial, trialIndex) in sequence.practice.trials"
      :key="`practice-${trialIndex}-${trial.itemNr}`"
      :trial="trial"
      :key-allocation="keyAllocation"
      :scenario-position="0"
      :trial-position="trialIndex + 1"
      :scenario-order="sequence.order"
      practice
    />

    <!-- Main experiment: order from data/orders.js, no feedback -->
    <MainIntroductionScreen :key-allocation="keyAllocation" />

    <template v-for="(scenario, scenarioIndex) in sequence.main">
      <ScenarioIntroductionScreen
        :key="`scenario-intro-${scenarioIndex}-${scenario.itemNr}`"
        :scenario="scenario"
        :scenario-position="scenarioIndex + 1"
      />

      <DialogueResponseScreen
        v-for="(trial, trialIndex) in scenario.trials"
        :key="`trial-${scenarioIndex}-${trialIndex}-${trial.itemNr}`"
        :trial="trial"
        :key-allocation="keyAllocation"
        :scenario-position="scenarioIndex + 1"
        :trial-position="trialIndex + 1"
        :scenario-order="sequence.order"
        :previous-type="scenario.previousType"
        :filler-role="scenario.fillerRole"
      />
    </template>

    <!-- Distractor task between the scenarios and the quiz -->
    <DistractorIntroductionScreen :distractor="distractor" />
    <DistractorChoiceScreen key="wug" :trial="distractor.wugTrial" />
    <DistractorBoxesScreen :sentence="distractor.boxSentence" />
    <DistractorChoiceScreen key="giraffes" :trial="distractor.giraffeTrial" />

    <!-- General knowledge quiz -->
    <QuizIntroductionScreen :key-allocation="keyAllocation" />

    <QuizQuestionScreen
      v-for="(question, questionIndex) in quiz"
      :key="`quiz-${question.quizNr}`"
      :question="question"
      :key-allocation="keyAllocation"
      :quiz-position="questionIndex + 1"
    />

    <!-- Magpie's questionnaire: age, gender, education, languages, comments -->
    <PostTestScreen />

    <!-- Saves the data and thanks the participant -->
    <ThankYouScreen />
  </Experiment>
</template>

<script>
import items from './data/items_new.csv'
import quizRows from './data/quiz.csv'
import { buildDistractor } from './data/distractor'
import GeneralInstructions from './components/GeneralInstructions.vue'
import ScenarioIntroductionScreen from './components/ScenarioIntroductionScreen.vue'
import PracticeIntroductionScreen from './components/PracticeIntroductionScreen.vue'
import MainIntroductionScreen from './components/MainIntroductionScreen.vue'
import DialogueResponseScreen from './components/DialogueResponseScreen.vue'
import DistractorIntroductionScreen from './components/DistractorIntroductionScreen.vue'
import DistractorBoxesScreen from './components/DistractorBoxesScreen.vue'
import DistractorChoiceScreen from './components/DistractorChoiceScreen.vue'
import QuizIntroductionScreen from './components/QuizIntroductionScreen.vue'
import QuizQuestionScreen from './components/QuizQuestionScreen.vue'
import ThankYouScreen from './components/ThankYouScreen.vue'
import { buildParticipantSequence } from './utils/randomization'
import { buildQuiz } from './utils/quiz'

const makeKeyAllocation = () => {
  // Randomise the Yes/No mapping once per participant, not on each trial.
  return Math.random() < 0.5
    ? { f: 'Yes', j: 'No' }
    : { f: 'No', j: 'Yes' }
}

export default {
  name: 'App',
  components: {
    GeneralInstructions,
    PracticeIntroductionScreen,
    MainIntroductionScreen,
    ScenarioIntroductionScreen,
    DialogueResponseScreen,
    DistractorIntroductionScreen,
    DistractorBoxesScreen,
    DistractorChoiceScreen,
    QuizIntroductionScreen,
    QuizQuestionScreen,
    ThankYouScreen
  },
  data () {
    const sequence = buildParticipantSequence(items)

    return {
      sequence,
      distractor: buildDistractor(),
      quiz: buildQuiz(quizRows, sequence.main),
      keyAllocation: makeKeyAllocation()
    }
  }
}
</script>
