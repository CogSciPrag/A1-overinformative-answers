<template>
  <Experiment title="magpie demo">
    <InstructionScreen :title="'Welcome'">
      This is a sample introduction screen.
    </InstructionScreen>

    <!-- SCREEN 1: Scenario -->
    <Screen :title="'Scenario'">

      <p>
        Returning from vacation, Sue reads the following sign at the airport:
        “Due to newly introduced protocols by the Department of Homeland
        Security, travelers returning from different European countries
        will be subjected to different custom and security screenings.
        Be prepared to disclose your recent itinerary at the Customs and
        Border Protection desk.”
      </p>

      <p>
        Sue continues to border security, where you are the strict
        Customs and Border Protection agent greeting her.
        As she hands you her passport, you ask:
        <i>Which countries did you visit?</i>
      </p>

      <button @click="$magpie.nextScreen()">
        Next
      </button>

    </Screen>

     <!-- SCREEN 2: Sue's Answer -->
    <Screen :title="'Sue’s Answer'">

      <p>
        {{ sueAnswer }}
      </p>

      <button @click="$magpie.nextScreen()">
        Next
      </button>

    </Screen>


    <!-- SCREEN 3: Comprehension Probe -->
    <ForcedChoiceScreen
      :options="['Yes', 'No']"
      question="Did Sue answer your question?"
    />

    <!-- SCREENS 5-12: Speeded Knowledge Quiz -->
    <template v-for="(item, index) in quizQuestions">

      <Screen :key="item.id" :title="'Knowledge Quiz'">

        <Slide>

          <h2>{{ item.question }}</h2>

          <Wait :time="0" @done="startQuizTimer" />

          <button @click="submitQuizAnswer(item, 'Yes')">
            Yes
          </button>

          <button @click="submitQuizAnswer(item, 'No')">
            No
          </button>

        </Slide>

      </Screen>

      </template>


    <!-- RESULTS -->
    <DebugResultsScreen />

    <SubmitResultsScreen />

  </Experiment>
</template>

<script>
import _ from 'lodash';

export default {
  name: 'App',
  data() {

  const answers = [
      'I visited Spain and France.',
      'I visited Madrid and Paris.',
      'I visited Granada and Nantes.',
      'I visited Mark and Ann.'
    ];

    // Randomly select one answer
    const randomIndex = Math.floor(Math.random() * answers.length);

    const quizQuestions = [
      {
        id: 'madrid_spain',
        question: 'Is Madrid in Spain?',
        correctAnswer: 'Yes'
      },
      {
        id: 'madrid_france',
        question: 'Is Madrid in France?',
        correctAnswer: 'No'
      },
      {
        id: 'granada_spain',
        question: 'Is Granada in Spain?',
        correctAnswer: 'Yes'
      },
      {
        id: 'granada_france',
        question: 'Is Granada in France?',
        correctAnswer: 'No'
      },
      {
        id: 'paris_france',
        question: 'Is Paris in France?',
        correctAnswer: 'Yes'
      },
      {
        id: 'paris_spain',
        question: 'Is Paris in Spain?',
        correctAnswer: 'No'
      },
      {
        id: 'nantes_france',
        question: 'Is Nantes in France?',
        correctAnswer: 'Yes'
      },
      {
        id: 'nantes_spain',
        question: 'Is Nantes in Spain?',
        correctAnswer: 'No'
      }
    ];

    return {
      sueAnswer: answers[randomIndex],
      answerCondition: randomIndex + 1,

      // Randomize quiz question order
      quizQuestions: _.shuffle(quizQuestions),

      // Timer for response time measurement
      quizStartTime: null
    };
  },

  methods: {

    // Start timer when question is presented
    startQuizTimer() {
      this.quizStartTime = Date.now();
    },

    // Record answer, accuracy and response time
    submitQuizAnswer(item, response) {

      const responseTime = Date.now() - this.quizStartTime;

      this.$magpie.addTrialData({

        answer_condition: this.answerCondition,

        quiz_item: item.id,
        quiz_question: item.question,

        quiz_response: response,
        correct_answer: item.correctAnswer,

        accuracy: response === item.correctAnswer,

        response_time: responseTime

      });

      this.$magpie.nextScreen();
    }

  },

  computed: {
    _() {
      return _;
    }
  }
};
</script>