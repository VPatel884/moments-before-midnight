import React, { useState, useEffect } from "react";
import scenes from "../Data/scenes";
import Scene from "./Scene";
import Ending from "./Ending";
import ClockTimer from "./ClockTimer";
import { unlockEnding } from "../Data/ending";

export default function Game() {
  const [currentSceneId, setCurrentSceneId] = useState("start");
  const [decisions, setDecisions] = useState(() =>
    JSON.parse(localStorage.getItem("decisions") || "[]")
  );
  const [timeUp, setTimeUp] = useState(false);


  useEffect(() => {
    localStorage.setItem("decisions", JSON.stringify(decisions));
  }, [decisions]);

  const scene = scenes[currentSceneId];

  const handleChoice = (option) => {
    if (option.good || option.bad || option.impact || option.hidden) {
      setDecisions((prev) => [...prev, option]);
    }
    setCurrentSceneId(option.next);
  };

  const onTimeUp = () => {
    setTimeUp(true);
    setCurrentSceneId("time_out");
  };

  useEffect(() => {
    if (scene?.isEnding) {
      const good = decisions.filter((d) => d.good).length;
      const bad = decisions.filter((d) => d.bad).length;
      const survival = decisions.some((d) => d.impact === "survivalChance");

      if (survival && good > 1) unlockEnding("Heroic Escape");
      else if (survival) unlockEnding("Lonely Survival");
      else if (bad > good) unlockEnding("Checkpoint Failure");
      else unlockEnding("Never Reached");
    }
  }, [scene]);

  if (scene?.isEnding || timeUp) {
    return <Ending decisions={decisions} timedOut={timeUp} />;
  }

  return (
    <>
      <ClockTimer duration={180} onTimeUp={onTimeUp} />
      <Scene scene={scene} onChoose={handleChoice} />
    </>
  );
}
