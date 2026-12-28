// The sentence shown with the two boxes, for each version of the distractor.
const BOX_SENTENCES = {
  test: 'Here are two boxes! One has a BLORKO and the other has a BALL too.',
  baseline:
    'Here are two boxes! One has a blorko and the other has a blorko too.',
  control: 'Here are two boxes! One has a BLORKO and the other has a BALL.'
}

// The version shown to all participants: 'test', 'baseline' or 'control'.
const CONDITION = 'test'

export default {
  condition: CONDITION,
  boxSentence: BOX_SENTENCES[CONDITION],
  question:
    'Oh look, here come two giraffes! Can you point to the one with the BLORKO?'
}
