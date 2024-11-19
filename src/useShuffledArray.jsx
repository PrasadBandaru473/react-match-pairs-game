function shuffleArray(CARDS_COUNT) {
  const shuffleFunc = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
  };
    const symbols = [
      "🍇",
      "🍉",
      "🚗",
      "🍌",
      "🏠",
      "🥭",
      "🍎",
      "🐯",
      "🍒",
      "🍓",
      "🐵",
      "🥝",
      "🍿",
      "🏀",
      "🎱",
      "🐻",
      "🍜",
      "🍢",
      "🎓",
      "🍤",
      "🦀",
      "🍦",
      "🍩",
      "🎂",
      "🍫",
      "🍭",
      "🍼",
      "🪔",
      "🍺",
      "🐱",
      "🐶",
    ];
    shuffleFunc(symbols);
    const pairs = symbols.slice(0, CARDS_COUNT / 2);
    const result = [...pairs, ...pairs];
    shuffleFunc(result);
    return result;
}

export default shuffleArray;
