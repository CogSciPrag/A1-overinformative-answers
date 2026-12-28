<template>
  <Screen>
    <Slide>
      <div class="dialogue-page">
        <div class="task-area">
          <h2>Dialogue</h2>
          <p class="task-line">{{ trial.probe }}</p>
        </div>

        <div class="exchange-area">
          <p class="question-label">You:</p>
          <p class="question-text">{{ trial.question }}</p>
          <p class="answer-label">{{ trial.name }}:</p>
          <p class="answer-text">{{ trial.answer }}</p>
        </div>

        <!-- Feedback replaces the key reminder, so the layout never shifts. -->
        <p
          v-if="feedback"
          class="feedback"
          :class="feedback.correct ? 'is-correct' : 'is-incorrect'"
        >
          {{ feedback.text }}
        </p>
        <p v-else class="key-reminder">
          Press F for {{ keyAllocation.f }} or J for {{ keyAllocation.j }}.
        </p>
      </div>
    </Slide>
  </Screen>
</template>

<script>
// How long practice feedback stays on screen, in milliseconds.
const FEEDBACK_CORRECT_MS = 1000
const FEEDBACK_INCORRECT_MS = 2000

export default {
  name: 'DialogueResponseScreen',
  props: {
    trial: {
      type: Object,
      required: true
    },
    keyAllocation: {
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
    },
    // Practice trials show feedback after each response.
    practice: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      responseStartTime: null,
      responseSubmitted: false,
      feedback: null,
      feedbackTimer: null
    }
  },
  mounted () {
    // Start timing when the trial is mounted and displayed.
    this.responseStartTime = Date.now()
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeDestroy () {
    window.removeEventListener('keydown', this.handleKeydown)
    clearTimeout(this.feedbackTimer)
  },
  methods: {
    keyFor (response) {
      return this.keyAllocation.f === response ? 'F' : 'J'
    },
    handleKeydown (event) {
      if (this.responseSubmitted || event.repeat) return

      const key = String(event.key || '').toLowerCase()
      if (key !== 'f' && key !== 'j') return

      event.preventDefault()
      this.submitResponse(this.keyAllocation[key], key)
    },
    submitResponse (response, key) {
      if (this.responseSubmitted) return
      this.responseSubmitted = true

      const responseEndTime = Date.now()
      const responseStartTime = this.responseStartTime
      const responseTime = responseEndTime - responseStartTime

      this.$magpie.addTrialData({
        phase: this.practice ? 'practice' : 'main',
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
        response_key: key.toUpperCase(),
        yes_key: this.keyFor('Yes'),
        no_key: this.keyFor('No'),
        response_start_time: responseStartTime,
        response_end_time: responseEndTime,
        response_time: responseTime
      })

      if (this.practice) {
        this.showFeedback(response)
      } else {
        this.$magpie.nextScreen()
      }
    },
    showFeedback (response) {
      const correct = response.toUpperCase() === this.trial.correctAnswer
      const correctLabel = this.trial.correctAnswer === 'YES' ? 'Yes' : 'No'

      this.feedback = {
        correct,
        text: correct
          ? 'Correct!'
          : `Incorrect. The right answer is ${correctLabel}.`
      }
      this.feedbackTimer = setTimeout(
        () => this.$magpie.nextScreen(),
        correct ? FEEDBACK_CORRECT_MS : FEEDBACK_INCORRECT_MS
      )
    }
  }
}
</script>

<style scoped>
/* Fonts, heading style and base text size are inherited from magpie. */
.task-area,
.question-label,
.question-text,
.key-reminder {
  color: rgba(0, 0, 0, 0.6);
}

.task-area {
  padding-bottom: 20px;
}

.task-line {
  margin: 0;
}

.exchange-area {
  padding: 20px 0;
  border-top: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
}

.question-label,
.answer-label {
  margin: 0;
  font-weight: 700;
}

.question-text {
  margin: 0 0 20px;
}

.answer-text {
  margin: 0;
}

.key-reminder,
.feedback {
  margin: 20px 0 0;
}

.feedback {
  font-weight: 700;
}

.is-correct {
  color: #2e7d32;
}

.is-incorrect {
  color: #c62828;
}
</style>
