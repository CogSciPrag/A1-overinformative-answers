<template>
  <!-- In debug mode, show the results table instead of submitting. -->
  <DebugResultsScreen v-if="$magpie.debug" />
  <Screen v-else>
    <Slide>
      <div v-if="status === 'saving'">
        <h2>Saving your responses</h2>
        <p>This will only take a moment. Please do not close this window.</p>
      </div>

      <div v-else-if="status === 'saved'">
        <h2>Thank you!</h2>
        <p>
          Thank you very much for taking part in this experiment. Your
          responses have been saved.
        </p>
        <template v-if="isProlific">
          <p>
            You will be taken back to Prolific in a few seconds. If nothing
            happens, please click the button below.
          </p>
          <button @click="goToProlific">Back to Prolific</button>
        </template>
        <p v-else>You can now close this window.</p>
      </div>

      <div v-else>
        <h2>Your responses could not be saved</h2>
        <p>
          Please check your internet connection and try again. Do not close
          this window yet.
        </p>
        <button @click="submit">Try again</button>
        <p>
          If this keeps happening, please contact
          <a :href="`mailto:${$magpie.contactEmail}`">{{
            $magpie.contactEmail
          }}</a
          >.
        </p>
      </div>
    </Slide>
  </Screen>
</template>

<script>
// How long the thank-you message is shown before returning to Prolific.
const REDIRECT_MS = 5000

export default {
  name: 'ThankYouScreen',
  data () {
    return {
      status: 'saving',
      redirectTimer: null
    }
  },
  computed: {
    isProlific () {
      return this.$magpie.mode === 'prolific' && !!this.$magpie.completionUrl
    }
  },
  mounted () {
    if (!this.$magpie.debug) this.submit()
  },
  beforeDestroy () {
    clearTimeout(this.redirectTimer)
  },
  methods: {
    async submit () {
      this.status = 'saving'
      try {
        await this.$magpie.submit()
        this.status = 'saved'
        if (this.isProlific) {
          this.redirectTimer = setTimeout(this.goToProlific, REDIRECT_MS)
        }
      } catch (error) {
        console.error(error)
        this.status = 'failed'
      }
    },
    goToProlific () {
      window.location = this.$magpie.completionUrl
    }
  }
}
</script>
