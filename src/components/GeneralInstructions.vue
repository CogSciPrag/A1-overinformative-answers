<template>
  <InstructionScreen :title="'Instructions'">
    <p>
      Thank you for participating in this study. In this experiment, you will
      read eight short scenarios and answer questions about a series of
      conversations in each scenario.
    </p>
    <p>
      On each trial, the question you asked and the task question will appear
      in grey at the top. The other person's answer will appear below in
      darker text. Answer the task question based on what the person said.
    </p>
    <p>
      Press <strong>F</strong> for <strong>{{ keyAllocation.f }}</strong> and
      <strong>J</strong> for <strong>{{ keyAllocation.j }}</strong>. This key mapping
      will stay the same throughout the experiment.
    </p>
    <p>
      Please respond as quickly and accurately as possible. Try to keep your
      fingers on the F and J keys so that you can respond without using the
      mouse.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'GeneralInstructions',
  props: {
    keyAllocation: {
      type: Object,
      required: true
    }
  }
}
</script>
