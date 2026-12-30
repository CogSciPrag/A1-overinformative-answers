<template>
  <InstructionScreen :title="'A different task'">
    <p>
      You have finished the scenarios. Next is a short, different task with
      pictures.
    </p>
    <p>
      You will see pictures together with a short text. Some of the words may
      be new to you. Here is an example:
    </p>
    <img
      class="example-image"
      src="../data/images/training_2.jpg"
      alt="A car on the left and an unfamiliar object on the right"
    />
    <p class="example-text">“Look, there’s a CAR and there’s a DAX!”</p>
    <p>
      Read each text carefully. When you are asked to choose a picture, click
      on it with your mouse.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'DistractorIntroductionScreen',
  props: {
    distractor: {
      type: Object,
      required: true
    }
  },
  mounted () {
    // Load the pictures of the choice screens now, so that loading time does
    // not count towards the response times there.
    this.preloaded = [this.distractor.wugTrial, this.distractor.giraffeTrial]
      .flatMap((trial) => trial.options)
      .map((option) => {
        const image = new Image()
        image.src = option.image
        return image
      })
  }
}
</script>

<style scoped>
.example-image {
  display: block;
  margin: 0 auto;
}

.example-text {
  text-align: center;
}
</style>
