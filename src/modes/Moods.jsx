/* eslint-disable no-unused-vars */
import React from "react";
import { useState } from "react";
import Button from "../button/button";
function Moods() {
  const moods = ["Happy", "Sad", "Angry"];
  const emoji = { Happy: "😀", Sad: "😢", Angry: "😡" };

  const [current, setCurrent] = useState("natural");
  const [currentEmoji, setCurrentEmoji] = useState("😐");
  const [count, setCount] = useState({ Happy: 0, Sad: 0, Angry: 0 });

  function restart() {
    setCurrent("natural");
    setCurrentEmoji("😐");
    setCount({ Happy: 0, Sad: 0, Angry: 0 });
  }

  function random() {
    const number = Math.floor(Math.random() * moods.length);
    const nweMoods = moods[number];
    setCurrent(nweMoods);
    setCurrentEmoji(emoji[nweMoods]);
    setCount({ ...count, [nweMoods]: (count[nweMoods] += 1) });
  }

  return (
    <>
      <div>
        {current} {currentEmoji}
      </div>
      {moods.map((name) => {
        return (
          <Button
            name={emoji[name]}
            btnName={name}
            setCurrent={setCurrent}
            setCurrentEmoji={setCurrentEmoji}
            setCount={setCount}
            count={count}
          ></Button>
        );
      })}
      <div>
        <button onClick={restart}>Restart</button>
      </div>
      <div>
        <button onClick={random}>Random</button>
      </div>
    </>
  );
}

export default Moods;
