<template>
  <Screen>
    <Slide>
      <h2>
        {{ practice ? 'Practice scenario' : `Scenario ${scenarioPosition}` }}:
        {{ scenario.scenarioTitle }}
      </h2>
      <p>
        <strong>Read this description very carefully, since it is important for
        all the trials that follow.</strong>
      </p>
      <p>{{ scenario.scenarioText }}</p>

      <!-- Shown below the description after the first click on Continue. -->
      <template v-if="showTask">
        <p>
          On each of the next {{ scenario.trials.length }} slides, the question
          you need to answer is:<br />
          <strong>{{ scenario.taskQuestion }}</strong>
        </p>
        <p class="reminder">
          You will ask {{ scenario.trials.length }} people the same question:
          “{{ scenario.question }}” Focus on the other person's answer, and
          respond as quickly as possible.
        </p>
      </template>

      <button @click="handleContinue">Continue</button>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'ScenarioIntroductionScreen',
  props: {
    scenario: {
      type: Object,
      required: true
    },
    scenarioPosition: {
      type: Number,
      required: true
    },
    practice: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      showTask: false
    }
  },
  methods: {
    handleContinue () {
      if (this.showTask) {
        this.$magpie.nextScreen()
      } else {
        this.showTask = true
      }
    }
  }
}
</script>

<style scoped>
.reminder {
  color: rgba(0, 0, 0, 0.6);
}
</style>
