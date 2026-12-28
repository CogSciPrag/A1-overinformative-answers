<template>
  <InstructionScreen :title="'End of practice'">
    <p>
      Well done, you have finished the practice round. The real experiment is
      about to start.
    </p>
    <p>
      You will now read seven more scenarios. The question at the top can
      change from one scenario to the next, so check it at the start of each
      one. You will no longer see whether your response was correct.
    </p>
    <p>
      Please respond as quickly as you can and follow your intuition. Don't
      think about your answers for too long: your first impression is what we
      are interested in.
    </p>
    <p>
      Remember: press <strong>F</strong> for
      <strong>{{ keyAllocation.f }}</strong> and <strong>J</strong> for
      <strong>{{ keyAllocation.j }}</strong>.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'MainIntroductionScreen',
  props: {
    keyAllocation: {
      type: Object,
      required: true
    }
  }
}
</script>
