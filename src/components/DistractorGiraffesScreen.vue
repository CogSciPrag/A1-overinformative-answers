<template>
  <Screen>
    <Slide>
      <div class="giraffes">
        <button
          v-for="giraffe in giraffes"
          :key="giraffe.object"
          type="button"
          class="giraffe"
          @click="submitResponse(giraffe)"
        >
          <img :src="giraffe.image" :alt="giraffe.alt" />
        </button>
      </div>
      <p>“{{ distractor.question }}”</p>
      <p class="click-reminder">Click on one of the giraffes.</p>
    </Slide>
  </Screen>
</template>

<script>
import giraffeUmbrella from '../data/images/giraffe_umbrella.png'
import giraffeBall from '../data/images/giraffe_ball.png'

export default {
  name: 'DistractorGiraffesScreen',
  props: {
    distractor: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      giraffes: [
        {
          object: 'umbrella',
          image: giraffeUmbrella,
          alt: 'Giraffe with an umbrella'
        },
        { object: 'ball', image: giraffeBall, alt: 'Giraffe with a ball' }
      ],
      responseStartTime: null,
      responseSubmitted: false
    }
  },
  mounted () {
    this.responseStartTime = Date.now()
  },
  methods: {
    submitResponse (giraffe) {
      if (this.responseSubmitted) return
      this.responseSubmitted = true

      const responseEndTime = Date.now()

      // Columns shared with the other trials have the same names there.
      this.$magpie.addTrialData({
        phase: 'distractor',
        condition: this.distractor.condition,
        setup: this.distractor.boxSentence,
        question: this.distractor.question,
        response: giraffe.object,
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
.giraffes {
  display: flex;
  justify-content: center;
  gap: 40px;
}

/* Undo magpie's default button style: the picture itself is the button. */
.giraffe {
  margin: 0;
  padding: 10px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: none;
  cursor: pointer;
}

.giraffe:hover,
.giraffe:focus-visible {
  border-color: #5187ba;
  background: none;
}

.giraffe img {
  display: block;
  height: 340px;
}

.click-reminder {
  color: rgba(0, 0, 0, 0.6);
}
</style>
