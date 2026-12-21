<template>
  <Screen>
    <Slide>
      <div class="response-page">
        <div class="dialogue-page">
          <h2 class="dialogue-title">Dialogue</h2>

          <div class="dialogue-content">
            <p class="speaker-line">
              <strong>You:</strong> {{ trial.question }}
            </p>
            <p class="speaker-line">
              <strong>{{ trial.name }}:</strong> {{ trial.answer }}
            </p>
          </div>
        </div>

        <div class="probe-area">
          <p class="probe-question">{{ trial.probe }}</p>
          <div class="response-buttons">
            <button type="button" class="response-button" @click="submitResponse('Yes')">
              Yes
            </button>
            <button type="button" class="response-button" @click="submitResponse('No')">
              No
            </button>
          </div>
        </div>
      </div>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'DialogueResponseScreen',
  props: {
    trial: {
      type: Object,
      required: true
    },
    scenarioPosition: {
      type: Number,
      required: true
    },
    trialPosition: {
      type: Number,
      required: true
    }
  },
  data () {
    return {
      responseStartTime: null,
      responseSubmitted: false
    }
  },
  mounted () {
    // Start timing when the trial screen is mounted and displayed.
    this.responseStartTime = Date.now()
  },
  methods: {
    submitResponse (response) {
      // Guard against accidental double-clicks or duplicate submissions.
      if (this.responseSubmitted) return
      this.responseSubmitted = true

      // Capture the end timestamp immediately on the participant's click.
      const responseEndTime = Date.now()
      const responseStartTime = this.responseStartTime
      const responseTime = responseEndTime - responseStartTime

      this.$magpie.addTrialData({
        scenario_position: this.scenarioPosition,
        trial_position_in_scenario: this.trialPosition,
        item_nr: this.trial.itemNr,
        critical_or_filler: this.trial.criticalOrFiller,
        condition: this.trial.condition,
        scenario_title: this.trial.scenarioTitle,
        scenario_text: this.trial.scenarioText,
        name: this.trial.name,
        setup: this.trial.setup,
        question: this.trial.question,
        answer: this.trial.answer,
        probe: this.trial.probe,
        correct_answer: this.trial.correctAnswer,
        response: response,
        response_start_time: responseStartTime,
        response_end_time: responseEndTime,
        response_time: responseTime
      })

      this.$magpie.nextScreen()
    }
  }
}
</script>

<style scoped>
.response-page {
  width: 100%;
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 1.5rem 1rem;
  text-align: center;
}

.dialogue-page {
  width: 100%;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  padding: 0.5rem 1rem 1rem;
  box-sizing: border-box;
}

.dialogue-title {
  margin: 0 0 2rem;
  font-size: 1.6rem;
  font-weight: 600;
}

.dialogue-content {
  font-size: 1.2rem;
  line-height: 1.8;
}

.speaker-line {
  margin: 0 0 1.1rem;
}

.speaker-line:last-child {
  margin-bottom: 0;
}

.probe-area {
  margin-top: 1.5rem;
  width: 100%;
}

.probe-question {
  margin: 0 0 1rem;
  font-size: 1.15rem;
  line-height: 1.5;
}

.response-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.response-button {
  min-width: 90px;
  margin: 0;
  padding: 0.7rem 1.25rem;
  font-size: 1rem;
  cursor: pointer;
}
</style>
