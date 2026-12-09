/**
 * Personalize your birthday website here!
 * Just edit the text inside the quotes and save the file, then refresh index.html.
 */
window.BIRTHDAY_CONFIG = {
  // Name of your crush (displayed on the invitation seal, hero, and letter)
  recipientName: "Shreeparna",

  // Your name or a subtle sign-off (e.g., "Always rooting for you, Alex")
  senderName: "Amar Kunmar Gupta",

  // Edition label & date shown at the top of the page
  editionLabel: "THE BIRTHDAY EDITION · VOL. I",
  birthdayDate: "10 December 2026",

  // Invitation cover screen (shown before opening)
  cover: {
    eyebrow: "A Private Invitation",
    headline: "For your eyes only",
    subtext: "A quiet little corner of the internet, made just for your birthday.",
    buttonText: "Open Edition"
  },

  // Main hero section
  hero: {
    kicker: "Happy Birthday",
    titlePrefix: "To",
    subtitle:
      "Wishing a genuinely unforgettable year to the person who makes ordinary moments feel a little brighter."
  },

  // Heartfelt birthday letter
  letter: {
    sectionTitle: "A Note for You",
    salutation: "Dear",
    paragraphs: [
      "I wanted to do something a little more thoughtful than just sending a regular text today. You deserve a moment that pauses time, even just for a minute, to remind you how genuinely wonderful you are.",
      "There is an effortless warmth in the way you carry yourself, the way you laugh, and the small details you probably don't even realize people notice. Being around you—or even just talking to you—has a quiet way of making any day better because i don't have anyone to talk and know the harsh reality of how look i am and  also i want to tell you look very pretty on 24  of November but i am too shy to tell you about that .",
      "On your birthday, I hope this coming year brings you soft mornings, exciting adventures, and everything your heart has been quietly hoping for and stay always happy . Happy birthday."
    ],
    closing: "Warmly,",
    signature: "Amar Kunmar Gupta"
  },

  // Interactive flip cards ("Things I admire about you")
  admire: {
    eyebrow: "Little Details",
    title: "Four Things Worth Saying",
    hint: "Tap any card to reveal",
    cards: [
      {
        roman: "I.",
        frontTitle: "Your Presence",
        backText:
          "You have a rare, calming energy that makes every room feel lighter the moment you walk in."
      },
      {
        roman: "II.",
        frontTitle: "Your Smile and eyes",
        backText:
          "Honestly,  i your smile was rare but brighter and your i say about your eyes  in hindi mrignani ."
      },
      {
        roman: "III.",
        frontTitle: "Your Mind",
        backText:
          "The way you think, notice little things, and express yourself is endlessly captivating."
      },
      {
        roman: "IV.",
        frontTitle: "Just Being You",
        backText:
          "You never lie me about that you will say truth about my facial feature and also thank  just being you."
      }
    ]
  },

  // Curated photo gallery (optional: replace imageSrc with paths like "photos/photo1.jpg")
  // If imageSrc is empty "", a tasteful minimalist editorial placeholder card is shown instead.
  gallery: {
    eyebrow: "Snapshots & Moods",
    title: "Golden Moments",
    items: [
      {
        imageSrc: "photos/sukoon.png",
        caption: "The kind of smile that stays on someone's mind all day.",
        tag: "Moment 01"
      },
      {
        imageSrc: "photos/sukoon.png",
        caption: "A favorite memory—and hopefully the start of many more.",
        tag: "Moment 02"
      },
      {
        imageSrc: "photos/moment3.jpg",
        caption: "To the conversations that always end too soon.",
        tag: "Moment 03"
      }
    ]
  },

  // Music & Vibe section
  // Built-in "Happy Birthday to You" melody plays by default (and during candle blowing).
  // You can set audioSrc to a single local file, or add multiple songs in `tracks` below,
  // or tap 'Add Music' on the website to import 3+ audio files and play them one by one or in loop!
  music: {
    eyebrow: "Set the Mood",
    title: "A Song to Vibe To",
    subtitle:
      "Press play for the birthday melody—or import 3 or more songs to play one by one or in loop.",
    trackTitle: "Happy Birthday to You",
    artist: "Music Box Birthday Edition",
    audioSrc: "",
    // Optional preloaded playlist (e.g., [{ title: "Song 1", artist: "Artist", audioSrc: "music/song1.mp3" }])
    tracks: []
  },

  // Interactive birthday cake & wish reveal
  wish: {
    eyebrow: "Make a Wish",
    title: "Before the Day Ends",
    instruction: "Click the candle flame—or the button below—for a 3-second wish timer with the birthday song.",
    buttonText: "Blow Out the Candle",
    replayText: "Relight Candle",
    revealedTitle: "May every quiet wish come true.",
    revealedMessage:
      "Thank you for being you. Whenever you're ready to celebrate, coffee or dessert is on me."
  }
};
