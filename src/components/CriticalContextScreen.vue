<template>
  <Screen>
    <Slide>
      <h2>Scenario</h2>
      <p>{{ item['context sentence'] }}</p>

      <button @click="$magpie.nextScreen()">
        Next
      </button>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'CriticalContextScreen',

  props: {
    item: {
      type: Object,
      required: true
    }
  }
};
</script>
