import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Player from "./components/Player";
import Log from "./components/Log";

function App() {
  const [activePlayer, setActivePlayer] = useState('X')
  function handleSquareSelect(){
    setActivePlayer(currPlayer=> currPlayer==='X'?'O':'X')
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={activePlayer==='X'}/>
          <Player name="Player2" symbol="O" isActive={activePlayer==='O'}/>
        </ol>
        <GameBoard activePlayerSymbol={activePlayer} onSelectSquare={handleSquareSelect}/>
      </div>
      <Log/>
    </main>
  );
}

export default App;
