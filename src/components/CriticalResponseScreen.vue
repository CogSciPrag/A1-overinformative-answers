<template>
  <ForcedChoiceScreen
    :options="['Yes', 'No']"
    :question="comprehensionQuestion"
  >
    <!-- The dialogue is displayed in the stimulus area of the
         forced-choice screen, together with the response buttons. -->
    <template #stimulus>
      <h2>Dialogue</h2>
      <p>
        <strong>{{ item['speaker name'] }}:</strong>
        {{ item.question }}
      </p>

      <p>
        <strong>{{ item['respondent name'] }}:</strong>
        {{ item[answerCondition] }}
      </p>

      <!-- Attach trial-level metadata to the response row. -->
      <Record :data="recordData" />
    </template>
  </ForcedChoiceScreen>
</template>

<script>
export default {
  name: 'CriticalResponseScreen',

  props: {
    item: {
      type: Object,
      required: true
    },
    answerCondition: {
      type: String,
      required: true
    },
    trialOrder: {
      type: Number,
      required: true
    }
  },

  computed: {
    comprehensionQuestion() {
      return `Did ${this.item['respondent name']} answer your question?`;
    },

    recordData() {
      return {
        trial_order: this.trialOrder,
        item_number: this.item['item number'],
        item_name: this.item['item name'],
        context_sentence: this.item['context sentence'],
        for_one_group: this.item['for one group'],
        speaker_name: this.item['speaker name'],
        question: this.item.question,
        respondent_name: this.item['respondent name'],
        answer_condition: this.answerCondition,
        answer_text: this.item[this.answerCondition]
      };
    }
  }
};
</script>
