<template>
  <Screen>
    <Slide>
      <h2>Scenario {{ scenarioPosition }}: {{ scenario.scenarioTitle }}</h2>
      <p>{{ scenario.scenarioText }}</p>
      <button @click="$magpie.nextScreen()">Continue</button>
    </Slide>
  </Screen>
</template>

<script>
export default {
  name: 'ScenarioIntroductionScreen',
  props: {
    scenario: {
      type: Object,
      required: true
    },
    scenarioPosition: {
      type: Number,
      required: true
    }
  }
}
</script>
