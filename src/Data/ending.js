const ALL_ENDINGS = [
  "Heroic Escape",
  "Lonely Survival",
  "Checkpoint Failure",
  "Never Reached",
];

export function getUnlockedEndings() {
  return JSON.parse(localStorage.getItem("unlocked_endings") || "[]");
}

export function unlockEnding(name) {
  const existing = getUnlockedEndings();
  if (!existing.includes(name)) {
    const updated = [...existing, name];
    localStorage.setItem("unlocked_endings", JSON.stringify(updated));
  }
}
