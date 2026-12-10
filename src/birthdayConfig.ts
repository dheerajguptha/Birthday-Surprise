/**
 * ============================================================================
 *  BIRTHDAY WEBSITE CONFIGURATION
 * ============================================================================
 *  Edit this single file to personalize names, password, messages,
 *  balloon texts, bouquet notes, letter, and final card links.
 */

export interface BirthdayConfig {
  recipientName: string;
  senderName: string;
  password: string;
  passwordSubtitle: string;
  passwordHint: string;

  welcome: {
    headingPrefix: string;
    question: string;
    yesLabel: string;
    noLabel: string;
    noReaction: string;
  };

  balloons: {
    heading: string;
    messages: [string, string, string, string];
    revealWords: string[];
  };

  candle: {
    headingPrefix: string;
    micButtonLabel: string;
    fallbackButtonLabel: string;
    wishLineOne: string;
    wishLineTwo: string;
  };

  bouquet: {
    heading: string;
    messages: string[];
  };

  letter: {
    heading: string;
    tapPrompt: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
  };

  gift: {
    heading: string;
    subtitle: string;
    revealTitle: string;
    revealMessage: string;
  };

  finalCard: {
    heading: string;
    message: string;
    replayLabel: string;
    loveLetterLabel: string;
    thankYouLabel: string;
    loveLetterUrl: string;
    thankYouUrl: string;
  };

  audio: {
    enabledByDefault: boolean;
    musicSrc: string;
  };
}

export const birthdayConfig: BirthdayConfig = {
  recipientName: 'Cutie',
  senderName: 'Yours Forever',
  password: '1206',
  passwordSubtitle: 'Enter our special 4-digit code to unlock your surprise',
  passwordHint: 'Hint: 1206',

  welcome: {
    headingPrefix: 'Happy Birthday,',
    question: "Are you excited for what's next?",
    yesLabel: 'YES',
    noLabel: 'NO',
    noReaction: 'Nice try! You know you want to click YES 💕',
  },

  balloons: {
    heading: 'Pop all 4 balloons',
    messages: ['Sweet', 'Kind', 'Amazing', 'Loved'],
    revealWords: ['You', 'are', 'so', 'special'],
  },

  candle: {
    headingPrefix: 'Blow the candle,',
    micButtonLabel: 'BLOW INTO THE MIC',
    fallbackButtonLabel: 'Tap to Blow Out',
    wishLineOne: 'Close your eyes',
    wishLineTwo: '& make a wish',
  },

  bouquet: {
    heading: 'Your Rose Bouquet',
    messages: [
      'A rose for your smile',
      'Always cheering for you',
      'You make every day brighter',
      'Forever grateful for you',
    ],
  },

  letter: {
    heading: 'A Message From My Heart',
    tapPrompt: 'Tap the envelope to open',
    salutation: 'My Dearest,',
    paragraphs: [
      'Happy Birthday! Today is all about celebrating the wonderful person you are and the joy you bring into every single day.',
      'Thank you for every laugh, every warm moment, and every memory we have shared together. You deserve all the happiness, love, and magic this world has to offer.',
      'May this new year of your life be filled with bright mornings, peaceful nights, and dreams coming true one by one.',
    ],
    closing: 'With all my love,',
  },

  gift: {
    heading: 'One Last Thing...',
    subtitle: 'Tap the gift',
    revealTitle: 'A Big Hug & Endless Love!',
    revealMessage: 'Your real-life birthday surprise is waiting for you next!',
  },

  finalCard: {
    heading: 'Lots of love for you ❤️',
    message:
      'Wishing you the sweetest, happiest birthday ever. Never forget how deeply you are loved today and always.',
    replayLabel: 'Replay Surprise',
    loveLetterLabel: 'Write a heartfelt Love Letter via HeartCraft App',
    thankYouLabel: 'Write a Thank You Card',
    loveLetterUrl: '',
    thankYouUrl: '',
  },

  audio: {
    enabledByDefault: false,
    musicSrc: '',
  },
};
