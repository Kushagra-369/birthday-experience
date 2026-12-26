export interface LetterMessage {
  paragraphs: string[];
  closing: string;
}

export const messages: Record<string, LetterMessage> = {
  "Urvish Khanchi": {
    paragraphs: [
      "Some people make ordinary days a little more memorable, simply by being part of them. I hope you keep finding reasons to smile, laugh and enjoy the little things.",
      "May this year bring you exciting opportunities, good people, unexpected adventures and the confidence to make the most of every one of them.",
      "Keep being your own kind of wonderful. There is so much more waiting for you.",
    ],
    closing: "Here's to another year of good memories and better stories.",
  },
  "Raghav Gupta": {
    paragraphs: [
      "A new year of life means new stories, new possibilities and plenty of moments that are still waiting to happen.",
      "I hope you get more reasons to laugh, more chances to do what you love and enough little surprises to make even ordinary days special.",
      "Take your time, enjoy the journey and never stop looking forward to what's next.",
    ],
    closing: "Wishing you a year that feels as good as it sounds.",
  },
  "Prananjay Aggarwal": {
    paragraphs: [
      "Not every good memory needs a grand occasion. Sometimes, it is the smallest moments that stay with us the longest.",
      "I hope the coming year gives you plenty of those moments: genuine smiles, peaceful days, exciting plans and people who make life brighter.",
      "Keep exploring, keep growing and keep making things happen in your own way.",
    ],
    closing: "May the next chapter be a lovely one.",
  },
  "Vinay Dhiman": {
    paragraphs: [
      "Here's a little reminder that you deserve all the good things life has to offer.",
      "May your days be full of laughter, your plans turn into wonderful experiences and your efforts lead you somewhere you are proud to be.",
      "Whatever this year brings, I hope you meet it with confidence, curiosity and a smile.",
    ],
    closing: "Wishing you a genuinely wonderful birthday.",
  },
  "Cherag Gupta": {
    paragraphs: [
      "Another birthday, another chapter and so many possibilities still ahead.",
      "I hope you collect moments that make you laugh until your cheeks hurt, discover things that excite you and find happiness in places you didn't expect.",
      "Keep being curious about life. There is always something beautiful around the corner.",
    ],
    closing: "Here's to all the good things yet to come.",
  },
  Ansh: {
    paragraphs: [
      "Some wishes are simple: more happiness, more laughter and more days that feel worth remembering.",
      "I hope this year brings you closer to the things you want, gives you the courage to try new things and surrounds you with plenty of positive moments.",
      "Enjoy your day, celebrate yourself and make room for new memories.",
    ],
    closing: "Have a birthday as lovely as the memories ahead.",
  },
  "Vinay Singh": {
    paragraphs: [
      "Life keeps giving us new pages to fill, and today is a lovely reminder that another one is beginning.",
      "May yours be filled with unexpected happiness, meaningful experiences, little victories and people who make the journey worthwhile.",
      "Keep moving forward at your own pace. Your story is still unfolding.",
    ],
    closing: "Wishing you smiles today and throughout the year.",
  },
  "Sawan Gund": {
    paragraphs: [
      "I hope you never run out of things to look forward to, places to explore and reasons to smile.",
      "May this year be kinder, brighter and full of moments that remind you how wonderful life can be.",
      "Keep making memories, chasing what matters and enjoying the little things along the way.",
    ],
    closing: "Sending lots of good wishes your way.",
  },
  Arun: {
    paragraphs: [
      "A birthday is a good excuse to pause for a moment and appreciate how far you've come.",
      "May the next year bring fresh opportunities, great experiences, peaceful moments and plenty of reasons to feel proud of yourself.",
      "Keep learning, keep laughing and never underestimate the good things still ahead.",
    ],
    closing: "Here's to a bright new chapter.",
  },
  Shruti: {
    paragraphs: [
      "Some moments deserve to be kept a little closer, and some wishes deserve to be written down instead of simply said.",
      "I hope this year brings you gentle days, happy surprises, beautiful experiences and people who make you feel appreciated.",
      "May you always find reasons to smile, confidence in your choices and happiness in the little details of life.",
    ],
    closing: "Keep shining in your own lovely way.",
  },
  Dhriti: {
    paragraphs: [
      "There are some moments in life that feel like little postcards from the past. You look at them and suddenly remember the mood, the laughter and all the tiny details you thought you'd forgotten.",
      "I hope this year gives you many more such moments. Moments that feel light, spontaneous and worth holding on to.",
      "May you find happiness in the things you love, confidence in the choices you make and excitement in all the possibilities that lie ahead.",
      "Never feel that you have to rush through life. You're allowed to take your time, change your mind, explore different paths and figure things out along the way.",
    ],
    closing: "May your story keep getting more beautiful with every chapter.",
  },
};

export function getBirthdayName(name?: string): string {
  return (
    name ||
    new URLSearchParams(window.location.search).get("name") ||
    "Someone Special"
  );
}

export function getLetterMessage(name: string): LetterMessage {
  return (
    messages[name] || {
      paragraphs: [
        "Some moments deserve to be remembered, and some wishes deserve a little space of their own.",
        "May this year bring you happiness in unexpected places, exciting opportunities and plenty of reasons to smile.",
        "Keep growing, keep exploring and enjoy every little chapter along the way.",
      ],
      closing: "Wishing you a beautiful year ahead.",
    }
  );
}