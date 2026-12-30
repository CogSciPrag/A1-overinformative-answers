<template>
  <Screen>
    <Slide>
      <div class="options">
        <button
          v-for="option in trial.options"
          :key="option.response"
          type="button"
          class="option"
          @click="submitResponse(option.response)"
        >
          <img :src="option.image" :alt="option.alt" />
        </button>
      </div>
      <p>“{{ trial.text }}”</p>
      <p class="click-reminder">{{ trial.hint }}</p>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'DistractorChoiceScreen',
  props: {
    // One of the picture trials in data/distractor.js.
    trial: {
      type: Object,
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
    this.responseStartTime = Date.now()
  },
  methods: {
    submitResponse (response) {
      if (this.responseSubmitted) return
      this.responseSubmitted = true

      const responseEndTime = Date.now()

      // Columns shared with the other trials have the same names there.
      this.$magpie.addTrialData({
        phase: 'distractor',
        distractor_trial: this.trial.name,
        condition: this.trial.condition || 'NA',
        setup: this.trial.setup || 'NA',
        question: this.trial.text,
        correct_answer: this.trial.correctAnswer || 'NA',
        response: response,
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
.options {
  display: flex;
  justify-content: center;
  gap: 40px;
}

/* Undo magpie's default button style: the picture itself is the button. */
.option {
  margin: 0;
  padding: 10px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: none;
  cursor: pointer;
}

.option:hover,
.option:focus-visible {
  border-color: #5187ba;
  background: none;
}

.option img {
  display: block;
  height: 340px;
}

.click-reminder {
  color: rgba(0, 0, 0, 0.6);
}
</style>
