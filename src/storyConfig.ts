/**
 * ============================================================================
 *  STORY & CUSTOMIZATION CONFIGURATION
 * ============================================================================
 *  Update this single file later to customize:
 *   1. The birthday wishes inside Scene 3 (`letter`)
 *   2. The background music track (`music`)
 *   3. The login welcome text or password (`login`)
 */

export interface StoryConfig {
  login: {
    badge: string;
    title: string;
    subtitle: string;
    password: string;
    passwordLabel: string;
    inputPlaceholder: string;
    enterButtonLabel: string;
    errorMessage: string;
  };
  roomStory: {
    narration: readonly [string, string, string, string, string];
    openLetterPrompt: string;
  };
  letter: {
    envelopeBadge: string;
    envelopeTitle: string;
    envelopeHint: string;
    openButtonLabel: string;
    /**
     * PLACEHOLDER FOR BIRTHDAY WISHES:
     * Replace `salutation`, `placeholderNotice`, `wishesParagraphs`, and `signature`
     * with your actual birthday message whenever you are ready.
     */
    isPlaceholder: boolean;
    placeholderNotice: string;
    letterHeading: string;
    salutation: string;
    wishesParagraphs: string[];
    toLabel: string;
    recipientName: string;
    closing: string;
    signature: string;
    replayLabel: string;
  };
  music: {
    /**
     * PLACEHOLDER FOR BACKGROUND MUSIC:
     * Add your audio file inside `public/audio/your-song.mp3` and set:
     *   src: './audio/your-song.mp3'
     *   title: 'Your Song Title'
     * Leave `src` empty until you choose your song (nothing will autoplay).
     */
    src: string;
    title: string;
    placeholderLabel: string;
    placeholderHint: string;
    loop: boolean;
    volume: number;
  };
}

export const storyConfig: StoryConfig = {
  login: {
    badge: 'Royal Birthday Invitation',
    title: 'A Special Birthday Story',
    subtitle: 'Some stories begin with a little secret...',
    password: '2008',
    passwordLabel: 'Royal Key: 2008',
    inputPlaceholder: 'Enter secret code 2008...',
    enterButtonLabel: 'Enter',
    errorMessage: 'That is not the secret key — try 2008.',
  },

  roomStory: {
    narration: [
      'It was a beautiful, peaceful day...',
      'She noticed something outside her window.',
      'With curiosity, she slowly opened the window...',
      'A little messenger had arrived with something special!',
      'A birthday letter, delivered just for her.',
    ],
    openLetterPrompt: 'Open the Royal Letter',
  },

  letter: {
    envelopeBadge: 'Special Delivery',
    envelopeTitle: 'A Birthday Letter For You',
    envelopeHint: 'Tap the wax seal or press the button to open your letter',
    openButtonLabel: 'Open Envelope',
    isPlaceholder: false,
    placeholderNotice: '',
    letterHeading: 'A Little Birthday Wish for You',
    salutation: 'To, Kushi',
    wishesParagraphs: [
      'Hey, Happy Birthday! ❤️',
      "I don't really know how to make this message sound special, but I genuinely wanted to wish you today.",
      'I hope you have a really beautiful day, filled with smiles, laughter and all the little things that make you happy.',
      "I hope the coming year brings you good experiences, new opportunities and plenty of reasons to be happy. Keep doing what you love, keep growing and don't ever lose that smile.",
      'Enjoy your day to the fullest. Eat lots of cake, take beautiful pictures and make some lovely memories.',
      'Take care of yourself, and once again, Happy Birthday! ❤️',
    ],
    toLabel: 'To,',
    recipientName: 'Kushi',
    closing: 'With warm wishes,',
    signature: 'Dheeraj',
    replayLabel: 'Watch the Story Again',
  },

  music: {
    src: './audio/love-story-golden-brown.mp3',
    title: 'Love Story × Golden Brown',
    placeholderLabel: 'Love Story × Golden Brown',
    placeholderHint:
      'Audio could not be played automatically. Tap Play to listen to Love Story × Golden Brown.',
    loop: true,
    volume: 0.4,
  },
};
