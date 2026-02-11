import React from "react";

function Button({
  name,
  btnName,
  setCurrent,
  setCurrentEmoji,
  setCount,
  count,
}) {
  function change() {
    setCurrent(btnName);
    setCurrentEmoji(name);
    setCount({ ...count, [btnName]: (count[btnName] += 1) });
  }
  return (
    <button onClick={change}>{`${name} ${btnName} ${count[btnName]}`}</button>
  );
}

export default Button;
