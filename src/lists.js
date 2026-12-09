export const STORAGE_KEY = "lifeMindset.v1";
export const THEME_KEY = "lifeMindset.theme";

export const TABS = [
  {
    name: "Vision",
    lists: [
      {
        key: "want",
        title: "What I want",
        hint: "Goals, feelings and a life you’d be proud of.",
        color: "--accent",
      },
      {
        key: "dont",
        title: "What I don’t want",
        hint: "Habits, people, moods and outcomes to stay away from.",
        color: "--no",
      },
      {
        key: "vNeed",
        title: "What I need to do",
        hint: "The steps that move me toward what I want. Tick them off.",
        color: "--accent",
        check: true,
      },
      {
        key: "vDoing",
        title: "What I am doing",
        hint: "What I’m actually doing right now, honestly.",
        color: "--real",
      },
    ],
  },
  {
    name: "Who I am",
    lists: [
      {
        key: "look",
        title: "How I should look",
        hint: "Grooming, clothes, posture, energy.",
        color: "--accent",
      },
      {
        key: "be",
        title: "How I am supposed to be",
        hint: "Character, values and the way I treat people.",
        color: "--accent",
      },
    ],
  },
  {
    name: "Mindset",
    lists: [
      {
        key: "room",
        title: "How I should be at my room",
        hint: "Rest, routine, privacy, how I treat my space.",
        color: "--accent",
      },
      {
        key: "work",
        title: "How I should be at work",
        hint: "Focus, attitude, how I speak and show up.",
        color: "--accent",
      },
      {
        key: "partyBe",
        title: "How I should be at a party",
        hint: "Behaviour, conversation, limits.",
        color: "--accent",
      },
      {
        key: "partyLook",
        title: "How I should look at a party",
        hint: "Outfit, grooming, presence.",
        color: "--accent",
      },
      {
        key: "outside",
        title: "How I should be when visiting outside",
        hint: "Manners and mindset when I’m a guest or travelling.",
        color: "--accent",
      },
    ],
  },
];
