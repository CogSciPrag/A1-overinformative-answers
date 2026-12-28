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
      src="../data/images/training_1.png"
      alt="An apple on the left and a spiky fruit on the right"
    />
    <p class="example-text">“Look, there’s an APPLE and there’s a WUG!”</p>
    <p>
      Read each text carefully. At the end, you will be asked to choose one of
      the pictures by clicking on it with your mouse.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'DistractorIntroductionScreen'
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
