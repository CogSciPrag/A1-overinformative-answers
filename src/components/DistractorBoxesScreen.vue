<template>
  <Screen>
    <Slide>
      <img src="../data/images/boxes_2.png" alt="Two closed boxes" />
      <p>“{{ sentence }}”</p>
      <button @click="$magpie.nextScreen()">Next</button>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'DistractorBoxesScreen',
  props: {
    sentence: {
      type: String,
      required: true
    }
  }
}
</script>
