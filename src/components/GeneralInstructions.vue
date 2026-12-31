<template>
  <InstructionScreen :title="'Instructions'">
    <p>
      Thank you for taking part in this study! In this experiment, you will
      read some short scenarios and will be asked to answer some questions
      about each of them.
    </p>
    <p>Each scenario works like this:</p>
    <ol>
      <li>
        You read a short description of your role and the situation.
      </li>
      <li>
        You ask eight people the <strong>same question</strong>, one at a time.
      </li>
      <li>
        After each reply, you answer the <strong>same yes/no question</strong>.
      </li>
    </ol>
    <p>
      <strong>Only the replies change</strong> (shown in dark text), so focus
      on those. <strong>Respond as quickly and accurately as possible.</strong>
    </p>
    <p>
      Press <strong>F</strong> for <strong>{{ keyAllocation.f }}</strong> and
      <strong>J</strong> for <strong>{{ keyAllocation.j }}</strong>. This key
      mapping will stay the same throughout the experiment.
    </p>
    <p>
      Try to keep your fingers on the F and J keys so that you can respond
      without using the mouse.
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
