import { getUnlockedEndings } from "../Data/ending";

export default function Ending({ decisions, timedOut }) {
  const good = decisions.filter((d) => d.good).length;
  const bad = decisions.filter((d) => d.bad).length;
  const survival = decisions.some((d) => d.impact === "survivalChance");

  const unlocked = getUnlockedEndings();

  let outcome = "You reached your child, but the war consumed the city.";
  let title = "Never Reached";

  if (timedOut) {
    outcome = "You ran out of time. Midnight struck.";
    title = "Never Reached";
  } else if (survival && good > 1) {
    outcome = "You and your child escape to the safe zone.";
    title = "Heroic Escape";
  } else if (survival) {
    outcome = "You survive alone, haunted by silence.";
    title = "Lonely Survival";
  } else if (bad > good) {
    outcome = "You were caught at the checkpoint.";
    title = "Checkpoint Failure";
  }

  return (
    <div className="ending">
      <h2>Ending: {title}</h2>
      <p>{outcome}</p>
      <p>Good: {good} | Bad: {bad}</p>
      <hr />
      <h3>Unlocked Endings</h3>
      <ul>
        {["Heroic Escape", "Lonely Survival", "Checkpoint Failure", "Never Reached"].map((e) => (
          <li key={e}>
            {e} {unlocked.includes(e) ? "✅" : "🔒"}
          </li>
        ))}
      </ul>
      <button onClick={() => window.location.reload()}>Restart</button>
    </div>
  );
}
