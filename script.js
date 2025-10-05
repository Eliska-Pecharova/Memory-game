$(document).ready(function () {
  // Symbols sets by difficulty
  const symbolsEasy = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🥝", "🍍"];

  const symbolsMedium = [
    ...symbolsEasy,

    "🧅",
    "🥬",
    "🥦",
    "🍄",
    "🌶️",
    "🫑",
    "🥒",
    "🥗",
    "🍞",
    "🧀",
  ];

  const symbolsHard = [
    ...symbolsMedium,

    "🍗",
    "🍖",
    "🍔",
    "🍟",
    "🌭",
    "🍕",
    "🥪",
    "🥚",
    "🍳",
    "🥘",
    "🍲",
    "🥫",
  ];

  let flippedCards = [];
  let matchedCount = 0;
  let currentLevel = "easy";

  // Choose symbol set by level
  function getSymbolsByLevel(level) {
    if (level === "easy") return symbolsEasy;
    if (level === "medium") return symbolsMedium;
    return symbolsHard;
  }

  // Reset game board
  function resetGameBoard() {
    $("#game-board").empty();
    $("#status").text("");
    flippedCards = [];
    matchedCount = 0;
  }

  // Start game with selected level
  function startGame(level) {
    currentLevel = level;
    resetGameBoard();

    // Highlight active level button
    $(".level-btn").removeClass("active");
    $(`.level-btn[data-level="${level}"]`).addClass("active");

    const symbols = getSymbolsByLevel(level);
    let cards = [...symbols, ...symbols];
    cards.sort(() => 0.5 - Math.random());

    cards.forEach((symbol, index) => {
      $("#game-board").append(
        `<div class="card" data-symbol="${symbol}" data-index="${index}"></div>`
      );
    });

    $(".card").click(function () {
      const $card = $(this);
      const symbol = $card.data("symbol");

      if ($card.hasClass("flipped") || $card.hasClass("matched")) return;

      $card.text(symbol).addClass("flipped");
      flippedCards.push($card);
      if (flippedCards.length === 2) {
        const [card1, card2] = flippedCards;

        if (card1.data("symbol") === card2.data("symbol")) {
          card1.addClass("matched");
          card2.addClass("matched");
          matchedCount++;
          $("#status").text(`Matched pairs: ${matchedCount}`);
        } else {
          setTimeout(() => {
            card1.text("").removeClass("flipped");
            card2.text("").removeClass("flipped");
          }, 800);
        }

        flippedCards = [];
      }

      if (matchedCount === symbols.length) {
        $("#status").text("🎉 You matched all pairs!");
      }
    });
  }
  // Handle level button clicks
  $(".level-btn").click(function () {
    const selectedLevel = $(this).data("level");
    startGame(selectedLevel);
  });

  // Handle reset button click
  $("#reset-btn").click(function () {
    startGame(currentLevel);
  });

  // Default start
  startGame(currentLevel);
});
