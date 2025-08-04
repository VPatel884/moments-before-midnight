
const scenes = {
  start: {
    id: "start",
    text: "You receive a broadcast: war is imminent. You must reach your child in the city. Do you leave immediately or call your commander?",
    options: [
      { text: "Leave immediately", next: "stranger" },
      { text: "Call commander", next: "commander", impact: "survivalChance" },
    ],
  },
  commander: {
    id: "commander",
    text: "The commander says evacuation is possible from a nearby safe zone. Will you head there or continue to the city?",
    options: [
      { text: "Head to safe zone", next: "safe_zone", good: true },
      { text: "Continue to city", next: "stranger" },
    ],
  },
  stranger: {
    id: "stranger",
    text: "A stranded woman asks for help finding her child.",
    options: [
      { text: "Help her", next: "detour", good: true },
      { text: "Ignore her", next: "checkpoint", bad: true },
    ],
  },
  detour: {
    id: "detour",
    text: "She thanks you and warns of a checkpoint ahead. Do you take the forest path instead?",
    options: [
      { text: "Take forest path", next: "forest", good: true },
      { text: "Go to checkpoint", next: "checkpoint" },
    ],
  },
  forest: {
    id: "forest",
    text: "You see a crashed drone. Take its parts?",
    options: [
      { text: "Take parts", next: "checkpoint", hidden: true },
      { text: "Leave it", next: "checkpoint" },
    ],
  },
  checkpoint: {
    id: "checkpoint",
    text: "Soldiers stop you. With your choices so far, they...",
    options: [
      { text: "Try to convince them", next: "ending" },
    ],
  },
  safe_zone: {
    id: "safe_zone",
    text: "You're evacuated safely, but never reach your child.",
    options: [
      { text: "Continue", next: "ending_safe" },
    ],
  },
  ending: {
    id: "ending",
    isEnding: true,
  },
  ending_safe: {
    id: "ending_safe",
    isEnding: true,
  },
};

export default scenes;
