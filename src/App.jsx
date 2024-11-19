import { useState } from "react";
import Card from "./Card";
import shuffleArray from "./useShuffledArray";

const CARDS_COUNT = 16;
let symbols = shuffleArray(CARDS_COUNT);

function App() {
  const [activeCard, setActiveCard] = useState(
    new Array(CARDS_COUNT).fill(false)
  );
  const [firstFlippedCard, setFirstFlippedCard] = useState(-1);
  const [secondFlippedCard, setSecondFlippedCard] = useState(-1);
  const [attempts, setAttempts] = useState(0);
  const [matchedCards, setMatchedCards] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function handleReset() {
    setActiveCard(new Array(CARDS_COUNT).fill(false));
    setTimeout(() => {
      setFirstFlippedCard(-1);
      setSecondFlippedCard(-1);
      setAttempts(0);
      setGameOver(false);
      setMatchedCards(0);
      symbols = shuffleArray(CARDS_COUNT);
    }, 600);
  }

  function handleClick(index) {
    if (
      activeCard[index] ||
      firstFlippedCard === index ||
      secondFlippedCard === index
    ) {
      return;
    }
    checkForGameOver(index);
    setAttempts((prev) => prev + 1);
    handleGameLogic(index);
  }

  function checkForGameOver(index) {
    if (
      matchedCards === CARDS_COUNT - 2 &&
      symbols[firstFlippedCard] === symbols[index]
    ) {
      setGameOver(true);
    }
  }

  function handleGameLogic(index) {
    const updatedActiveCard = [...activeCard];
    updatedActiveCard[index] = true;

    if (firstFlippedCard === -1) {
      setFirstFlippedCard(index);
    } else if (secondFlippedCard === -1) {
      setSecondFlippedCard(index);
      checkForMatch(index);
    } else {
      updatedActiveCard[firstFlippedCard] = false;
      updatedActiveCard[secondFlippedCard] = false;
      setFirstFlippedCard(index);
      setSecondFlippedCard(-1);
    }
    setActiveCard(updatedActiveCard);
  }

  function checkForMatch(index) {
    if (symbols[firstFlippedCard] === symbols[index]) {
      setMatchedCards((prev) => prev + 2);
      setFirstFlippedCard(-1);
      setSecondFlippedCard(-1);
    }
  }

  return (
    <div className="container">
      <h1>Match Pair</h1>
      <div className="cards-div">
        {Array.from({ length: CARDS_COUNT }, (_, index) => (
          <Card
            key={index}
            onClick={() => handleClick(index)}
            symbol={symbols[index]}
            isFlipped={activeCard[index]}
          />
        ))}
      </div>
      <button className="reset-button" onClick={handleReset}>
        Reset
      </button>
      <div className="attempts">Attempts: {attempts}</div>
      {gameOver && (
        <p>Congratulations! You completed the game in {attempts} attempts.</p>
      )}
    </div>
  );
}

export default App;
