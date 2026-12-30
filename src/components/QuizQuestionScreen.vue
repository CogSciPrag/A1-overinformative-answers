<template>
  <Screen>
    <Slide>
      <h2>Quiz</h2>
      <p class="quiz-question">{{ question.question }}</p>
      <p class="key-reminder">
        Press F for {{ keyAllocation.f }} or J for {{ keyAllocation.j }}.
      </p>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'QuizQuestionScreen',
  props: {
    question: {
      type: Object,
      required: true
    },
    keyAllocation: {
      type: Object,
      required: true
    },
    quizPosition: {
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
    // Start timing when the question is mounted and displayed.
    this.responseStartTime = Date.now()
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeDestroy () {
    window.removeEventListener('keydown', this.handleKeydown)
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
      this.responseSubmitted = true

      const responseEndTime = Date.now()

      // Columns shared with the dialogue trials have the same names there.
      this.$magpie.addTrialData({
        phase: 'quiz',
        quiz_position: this.quizPosition,
        quiz_nr: this.question.quizNr,
        quiz_type: this.question.type,
        tested_word: this.question.testedWord,
        // For facts: the item and condition the fact comes from.
        item_nr: this.question.itemNr,
        // SEEN or UNSEEN for facts, NA for general questions.
        item_seen: this.question.itemSeen,
        condition: this.question.condition,
        question: this.question.question,
        correct_answer: this.question.correctAnswer,
        response: response,
        response_key: key.toUpperCase(),
        yes_key: this.keyFor('Yes'),
        no_key: this.keyFor('No'),
        response_start_time: this.responseStartTime,
        response_end_time: responseEndTime,
        response_time: responseEndTime - this.responseStartTime
      })

      this.$magpie.nextScreen()
    }
  }
}
</script>

<style scoped>
/* Fonts, heading style and base text size are inherited from magpie. */
.quiz-question {
  margin: 0;
  padding: 40px 0;
  border-top: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
}

.key-reminder {
  margin: 20px 0 0;
  color: rgba(0, 0, 0, 0.6);
}
</style>
