<template>
  <Screen>
    <Slide>
      <img src="../data/images/boxes_2.png" alt="Two closed boxes" />
      <p>“{{ distractor.boxSentence }}”</p>
      <button @click="$magpie.nextScreen()">Next</button>
    </Slide>
  </Screen>
</template>

<script>
import giraffeUmbrella from '../data/images/giraffe_umbrella.png'
import giraffeBall from '../data/images/giraffe_ball.png'

export default {
  name: 'DistractorBoxesScreen',
  props: {
    distractor: {
      type: Object,
      required: true
    }
  },
  mounted () {
    // Load the next screen's images now, so that loading time does not count
    // towards the response time there.
    this.preloaded = [giraffeUmbrella, giraffeBall].map((src) => {
      const image = new Image()
      image.src = src
      return image
    })
  }
}
</script>
