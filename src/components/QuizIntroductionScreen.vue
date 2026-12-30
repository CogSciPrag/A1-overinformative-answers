<template>
  <InstructionScreen :title="'General knowledge quiz'">
    <p>
      Thank you! The last part of the experiment is a short general knowledge
      quiz.
    </p>
    <p>
      You will see one question at a time. Answer each question with
      <strong>Yes</strong> or <strong>No</strong>, using the same keys as
      in the scenarios. You will not see whether your response was correct.
    </p>
    <p>
      Please respond as quickly as you can and follow your intuition.
      <strong>If you are unsure, press No rather than guessing.</strong>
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
  name: 'QuizIntroductionScreen',
  props: {
    keyAllocation: {
      type: Object,
      required: true
    }
  }
}
</script>
