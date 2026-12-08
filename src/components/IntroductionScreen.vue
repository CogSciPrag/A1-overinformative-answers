<template>
  <InstructionScreen :title="'Welcome'">
    <p>
      In this experiment, you will read a series of short scenarios and
      conversations.
    </p>
    <p>
      After each conversation, you will be asked whether the respondent
      answered the speaker's question. Please read each scenario and
      conversation carefully and answer the question.
    </p>
  </InstructionScreen>
</template>

<script>
export default {
  name: 'IntroductionScreen'
};
</script>
