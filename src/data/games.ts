export type GameInfo = {
  path: string;
  name: string;
  players: string;
  about: string;
  howToPlay: string[];
  controls: { label: string; value: string }[];
  tips: string[];
  builtWith: string;
};

export const GAMES: GameInfo[] = [
  {
    path: "/projects/pong/",
    name: "Paddle Battle",
    players: "1–2 players",
    about:
      "Paddle Battle is my take on Pong, the 1972 arcade classic. Play one player against a computer-controlled paddle, or two players on the same keyboard or phone. First to five points wins.",
    howToPlay: [
      "Choose 1 Player to face the computer, or 2 Players to play a friend on the same device.",
      "Move your paddle up and down to return the ball. Miss it and your opponent scores.",
      "The first player to reach five points wins the match.",
    ],
    controls: [
      { label: "Player 1 (left)", value: "W / S" },
      { label: "Player 2 (right)", value: "Arrow Up / Down" },
      { label: "Pause", value: "Esc" },
      { label: "Mobile", value: "Drag on your half of the screen" },
    ],
    tips: [
      "Hitting the ball near the edge of your paddle sends it off at a sharper angle.",
      "Get back to the middle after each hit so you can reach either side.",
    ],
    builtWith: "React, TypeScript and the HTML Canvas API",
  },
  {
    path: "/projects/2048/",
    name: "2048",
    players: "1 player",
    about:
      "2048 is a sliding-number puzzle on a 4×4 grid. Every move slides all the tiles; two tiles with the same number merge into one with their total. Keep merging to build the 2048 tile — and keep going for a higher score.",
    howToPlay: [
      "Slide the tiles up, down, left or right. Every tile moves as far as it can.",
      "When two tiles with the same number touch, they merge into one (2 + 2 = 4, 4 + 4 = 8 …).",
      "A new tile appears after every move. The game ends when the grid is full and no merges are left.",
      "Your best score is saved in your browser, and you can submit it to the global leaderboard.",
    ],
    controls: [
      { label: "Desktop", value: "Arrow keys or WASD" },
      { label: "Mobile", value: "Swipe" },
    ],
    tips: [
      "Pick a corner and keep your biggest tile in it.",
      "Avoid the one direction that would pull your big tile out of its corner.",
    ],
    builtWith: "React and TypeScript, with a FastAPI + Redis leaderboard",
  },
  {
    path: "/projects/pacman/",
    name: "Dot Chomper",
    players: "1 player",
    about:
      "Dot Chomper is a Pac-Man-style maze game. Clear every dot from the maze while four ghosts — each with its own personality — try to corner you. Power pellets turn the tables and let you chase them instead.",
    howToPlay: [
      "Eat every dot in the maze to clear the level. The ghosts speed up as the levels go on.",
      "Avoid the ghosts. Touching one costs a life.",
      "Eat a power pellet to make the ghosts frightened for a short time, then eat them for bonus points.",
      "Submit your final score to the global leaderboard.",
    ],
    controls: [
      { label: "Desktop", value: "Arrow keys or WASD" },
      { label: "Mobile", value: "Swipe or on-screen controls" },
    ],
    tips: [
      "Each ghost hunts differently — one chases you directly, others try to cut you off.",
      "Save power pellets until ghosts are close, so you can eat several in a row.",
    ],
    builtWith:
      "React, TypeScript and the HTML Canvas API, with a FastAPI + Redis leaderboard",
  },
  {
    path: "/projects/battleships/",
    name: "Battleships",
    players: "1–2 players",
    about:
      "Battleships is the classic naval strategy game on a 10×10 grid. Place your fleet of five ships, then take turns firing at your opponent's grid. Sink all five enemy ships before they sink yours.",
    howToPlay: [
      "Place your five ships: Carrier (5), Battleship (4), Cruiser (3), Submarine (3) and Destroyer (2).",
      "Take turns firing at a square on the enemy grid. You'll see a hit or a miss.",
      "Sink every square of every enemy ship to win.",
      "In 2-player mode, a cover screen hides each fleet while you pass the device over.",
    ],
    controls: [
      { label: "Fire", value: "Click or tap a square" },
      { label: "Modes", value: "1 player vs AI, or pass-and-play" },
    ],
    tips: [
      "Ships can't be placed diagonally, so after a hit, try the squares next to it.",
      "Firing in a checkerboard pattern finds ships with fewer shots.",
    ],
    builtWith: "React and TypeScript",
  },
  {
    path: "/projects/dots-and-boxes/",
    name: "Dots & Boxes",
    players: "1–2 players",
    about:
      "Dots & Boxes is the classic pen-and-paper strategy game. Take turns drawing lines between dots; whoever draws the fourth side of a box claims it. The player with the most boxes when the 5×5 grid is full wins.",
    howToPlay: [
      "On your turn, draw one line between two neighbouring dots.",
      "Complete the fourth side of a box to claim it — and take another turn.",
      "When every line is drawn, the player with the most boxes wins.",
    ],
    controls: [
      { label: "Draw a line", value: "Click or tap between two dots" },
      { label: "Modes", value: "1 player vs AI, or 2 players on one screen" },
    ],
    tips: [
      "Avoid drawing the third side of a box — it hands your opponent a free box.",
      "Late in the game, giving away a small chain can win you a bigger one.",
    ],
    builtWith: "React, TypeScript and SVG",
  },
  {
    path: "/projects/block-dash/",
    name: "Block Dash",
    players: "1 player",
    about:
      "Block Dash is an endless arcade dodger. Steer a glowing neon block through a corridor of obstacles that gets faster and tighter the longer you survive. In later stages, laser bolts add an extra hazard.",
    howToPlay: [
      "Click, tap or press Space to start.",
      "Move your block to avoid the obstacles and lasers. One hit ends the run.",
      "The longer you survive, the higher your score.",
      "Submit your score to the global leaderboard.",
    ],
    controls: [
      { label: "Desktop", value: "Arrow keys or WASD" },
      { label: "Start", value: "Click or Space" },
      { label: "Mobile", value: "On-screen D-pad" },
    ],
    tips: [
      "Stay near the middle so you can dodge either way.",
      "Laser bolts start appearing later in a run — keep an eye out for them.",
    ],
    builtWith:
      "React, TypeScript and the HTML Canvas API, with a FastAPI + Redis leaderboard",
  },
];

export function findGame(pathname: string): GameInfo | undefined {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return GAMES.find((g) => g.path === p);
}
