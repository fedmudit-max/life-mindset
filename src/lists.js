export const STORAGE_KEY = "lifeMindset.v1";
export const THEME_KEY = "lifeMindset.theme";

export const TABS = [
  {
    name: "Vision",
    lists: [
      {
        key: "want",
        title: "What I want",
        color: "--accent",
      },
      {
        key: "dont",
        title: "What I don’t want",
        color: "--no",
      },
      {
        key: "vNeed",
        title: "What I need to do",
        color: "--accent",
        check: true,
      },
      {
        key: "vDoing",
        title: "What I am doing",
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
        color: "--accent",
      },
      {
        key: "be",
        title: "How I am supposed to be",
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
        color: "--accent",
      },
      {
        key: "work",
        title: "How I should be at work",
        color: "--accent",
      },
      {
        key: "partyBe",
        title: "How I should be at a party",
        color: "--accent",
      },
      {
        key: "partyLook",
        title: "How I should look at a party",
        color: "--accent",
      },
      {
        key: "outside",
        title: "How I should be when visiting outside",
        color: "--accent",
      },
    ],
  },
];
