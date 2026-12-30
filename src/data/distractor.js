import apple from './images/apple.png'
import wug from './images/wug.png'
import giraffeUmbrella from './images/giraffe_umbrella.png'
import giraffeBall from './images/giraffe_ball.png'

// The sentence shown with the two boxes, for each condition.
const BOX_SENTENCES = {
  test: 'Here are two boxes! One has a blorko and the other has a ball too.',
  baseline:
    'Here are two boxes! One has a blorko and the other has a blorko too.',
  control: 'Here are two boxes! One has a blorko and the other has a ball.'
}

// Each participant is randomly assigned to one of the three conditions.
export const buildDistractor = () => {
  const conditions = Object.keys(BOX_SENTENCES)
  const condition = conditions[Math.floor(Math.random() * conditions.length)]

  return {
    boxSentence: BOX_SENTENCES[condition],

    // Warm-up: practise clicking, and check that "wug" is not taken to mean the
    // apple.
    wugTrial: {
      name: 'apple_wug',
      text: 'Look, here is an apple and a wug. Can you press on the wug?',
      hint: 'Click on one of the two pictures.',
      correctAnswer: 'wug',
      options: [
        { response: 'apple', image: apple, alt: 'An apple' },
        { response: 'wug', image: wug, alt: 'A spiky fruit' }
      ]
    },

    giraffeTrial: {
      name: 'giraffes',
      condition,
      setup: BOX_SENTENCES[condition],
      text: 'Oh look, here come two giraffes! Can you point to the one with the blorko?',
      hint: 'Click on one of the giraffes.',
      options: [
        {
          response: 'umbrella',
          image: giraffeUmbrella,
          alt: 'Giraffe with an umbrella'
        },
        { response: 'ball', image: giraffeBall, alt: 'Giraffe with a ball' }
      ]
    }
  }
}
