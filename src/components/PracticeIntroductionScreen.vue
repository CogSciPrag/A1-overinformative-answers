<template>
  <InstructionScreen :title="'Practice round'">
    <p>
      You will start with a short practice round, so that you can get used to
      responding with the F and J keys.
    </p>
    <p>
      On each slide, answer the yes/no question below the conversation, based on
      what the other person says. After each response, you will see whether it
      was correct.
    </p>
    <p>
      Place your left index finger on F and your right index finger on J.
      Press <strong>F</strong> for <strong>{{ keyAllocation.f }}</strong> and
      <strong>J</strong> for <strong>{{ keyAllocation.j }}</strong>.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'PracticeIntroductionScreen',
  props: {
    keyAllocation: {
      type: Object,
      required: true
    }
  }
}
</script>
