import { useState } from "react";

export default function Player({ name, symbol, isActive, changeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [PName, setPName] = useState(name);

  function handleEditing() {
    setIsEditing((editing) => !editing);
    if(isEditing){
    changeName(symbol, PName);}
  }
  function handleNameChange(e) {
    setPName(e.target.value);
  }

  let playerName = <span className="player-name">{PName}</span>;
  let btnCaption = "Edit";
  if (isEditing) {
    playerName = (
      <input type="text" required value={PName} onChange={handleNameChange} />
    );
    btnCaption = "Save";
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {playerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditing}>{btnCaption}</button>
    </li>
  );
}
