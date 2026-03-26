// ═══════════════════════════════════════════════════════════════
//  PAC-MAN  —  vanilla JS, no dependencies
// ═══════════════════════════════════════════════════════════════

// ─── Cell-type constants ─────────────────────────────────────
const WALL = 1, PELLET = 0, POWER = 2, EMPTY = 3, DOOR = 4;

// ─── Board dimensions ────────────────────────────────────────
const COLS = 28, ROWS = 31, CELL = 20;

// ─── Direction vectors ───────────────────────────────────────
const DIRS = {
  UP:    { dr: -1, dc:  0 },
  DOWN:  { dr:  1, dc:  0 },
  LEFT:  { dr:  0, dc: -1 },
  RIGHT: { dr:  0, dc:  1 },
};
const REVERSE = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' };

// ─── Original maze layout (28 cols × 31 rows) ────────────────
//   0 = pellet, 1 = wall, 2 = power-pellet, 3 = empty, 4 = ghost-door
const ORIGINAL_MAZE = [
  /* 0 */ [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  /* 1 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
  /* 2 */ [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  /* 3 */ [1,2,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,2,1],
  /* 4 */ [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  /* 5 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  /* 6 */ [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
  /* 7 */ [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
  /* 8 */ [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
  /* 9 */ [1,1,1,1,1,1,0,1,1,1,1,1,3,1,1,3,1,1,1,1,1,0,1,1,1,1,1,1],
  /*10 */ [1,1,1,1,1,1,0,1,1,3,3,3,3,3,3,3,3,3,3,1,1,0,1,1,1,1,1,1],
  /*11 */ [1,1,1,1,1,1,0,1,1,3,1,1,1,4,4,1,1,1,3,1,1,0,1,1,1,1,1,1],
  /*12 */ [1,1,1,1,1,1,0,1,1,3,1,3,3,3,3,3,3,1,3,1,1,0,1,1,1,1,1,1],
  /*13 */ [3,3,3,3,3,3,0,3,3,3,1,3,3,3,3,3,3,1,3,3,3,0,3,3,3,3,3,3],
  /*14 */ [1,1,1,1,1,1,0,1,1,3,1,3,3,3,3,3,3,1,3,1,1,0,1,1,1,1,1,1],
  /*15 */ [1,1,1,1,1,1,0,1,1,3,1,1,1,1,1,1,1,1,3,1,1,0,1,1,1,1,1,1],
  /*16 */ [1,1,1,1,1,1,0,1,1,3,3,3,3,3,3,3,3,3,3,1,1,0,1,1,1,1,1,1],
  /*17 */ [1,1,1,1,1,1,0,1,1,3,1,1,1,1,1,1,1,1,3,1,1,0,1,1,1,1,1,1],
  /*18 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
  /*19 */ [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  /*20 */ [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  /*21 */ [1,2,0,0,1,1,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,1,1,0,0,2,1],
  /*22 */ [1,1,1,0,1,1,0,1,1,0,1,1,1,3,3,1,1,1,0,1,1,0,1,1,0,1,1,1],
  /*23 */ [1,1,1,0,1,1,0,1,1,0,1,1,1,3,3,1,1,1,0,1,1,0,1,1,0,1,1,1],
  /*24 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  /*25 */ [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
  /*26 */ [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
  /*27 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,1],
  /*28 */ [1,0,1,1,1,1,0,1,1,1,1,1,1,3,3,1,1,1,1,1,1,0,1,1,1,1,0,1],
  /*29 */ [1,0,1,1,1,1,0,1,1,1,1,1,1,3,3,1,1,1,1,1,1,0,1,1,1,1,0,1],
  /*30 */ [1,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,1],
];

// ─── Game state ──────────────────────────────────────────────
let maze = [];          // live copy (pellets removed as eaten)
let score = 0;
let highScore = 0;
let lives = 3;
let pelletsLeft = 0;
let gameRunning = false;
let gameOver = false;   // true after all lives lost or win

// Interval / timeout handles
let pacmanTimer   = null;
let ghostTimer    = null;
let frightenTimer = null;
let flashTimer    = null;
let releaseTimers = [];  // setTimeout handles for ghost releases

// Mouth-animation toggle
let mouthOpen = true;

// ─── Pac-Man state ───────────────────────────────────────────
const pacman = {
  row:     23,
  col:     13,
  dir:     'LEFT',
  nextDir: 'LEFT',
  el:      null,
};

// ─── Ghost definitions (start positions & scatter targets) ───
const GHOST_DEFS = [
  { id: 'blinky', color: '#FF0000', startRow: 11, startCol: 13, scatterRow:  0, scatterCol: 27 },
  { id: 'pinky',  color: '#FFB8FF', startRow: 13, startCol: 11, scatterRow:  0, scatterCol:  0 },
  { id: 'inky',   color: '#00FFFF', startRow: 13, startCol: 13, scatterRow: 30, scatterCol: 27 },
  { id: 'clyde',  color: '#FFB852', startRow: 13, startCol: 15, scatterRow: 30, scatterCol:  0 },
];

// Release delays (ms after game start)
const RELEASE_DELAYS = { blinky: 0, pinky: 5000, inky: 10000, clyde: 15000 };

// Live ghost objects (populated by initGame)
let ghosts = [];

// 2-D array of cell DOM elements for fast lookup
let cellEls = [];

// ─── DOM references (set in DOMContentLoaded) ────────────────
let boardEl, overlayEl, overlayTitleEl, overlayMsgEl, startBtnEl;
let scoreValueEl, highScoreValueEl, livesDisplayEl;


// ════════════════════════════════════════════════════════════════
//  MAZE / BOARD
// ════════════════════════════════════════════════════════════════

/** Deep-copy ORIGINAL_MAZE into the live maze array */
function deepCopyMaze() {
  maze = ORIGINAL_MAZE.map(row => row.slice());
}

/**
 * Build the CSS-grid board from maze[][].
 * Creates one <div class="cell …"> per cell and stores references.
 */
function renderBoard() {
  boardEl.innerHTML = '';
  cellEls = [];

  for (let r = 0; r < ROWS; r++) {
    cellEls[r] = [];
    for (let c = 0; c < COLS; c++) {
      const div = document.createElement('div');
      div.className = 'cell ' + cellClass(maze[r][c]);
      div.id = `c-${r}-${c}`;
      boardEl.appendChild(div);
      cellEls[r][c] = div;
    }
  }
}

/** Return CSS class for a maze cell value */
function cellClass(val) {
  switch (val) {
    case WALL:   return 'wall';
    case PELLET: return 'pellet';
    case POWER:  return 'power-pellet';
    case DOOR:   return 'door';
    default:     return 'empty';  // EMPTY or 3
  }
}

/** Update a single cell's class after it changes (e.g. pellet eaten) */
function updateCell(r, c) {
  if (cellEls[r] && cellEls[r][c]) {
    cellEls[r][c].className = 'cell ' + cellClass(maze[r][c]);
  }
}


// ════════════════════════════════════════════════════════════════
//  POSITIONING
// ════════════════════════════════════════════════════════════════

/** Position an absolutely-placed element at grid cell (row, col) */
function positionEl(el, row, col) {
  el.style.left = (col * CELL + 1) + 'px';  // +1 for 1px centering offset
  el.style.top  = (row * CELL + 1) + 'px';
}


// ════════════════════════════════════════════════════════════════
//  MOVEMENT HELPERS
// ════════════════════════════════════════════════════════════════

/**
 * Wrap column for the tunnel row (row 13).
 * Returns { row, col } with wrap applied.
 */
function applyTunnel(row, col) {
  if (row === 13) {
    if (col < 0)    col = COLS - 1;
    if (col >= COLS) col = 0;
  }
  return { row, col };
}

/**
 * Can the entity at (row,col) move in dir?
 * isGhost=true allows passing DOOR cells.
 * ghostExiting=true also allows DOOR.
 */
function canMove(row, col, dir, isGhost, ghostExiting) {
  const d = DIRS[dir];
  let nr = row + d.dr;
  let nc = col + d.dc;

  // Tunnel wrap on row 13
  const wrapped = applyTunnel(nr, nc);
  nr = wrapped.row; nc = wrapped.col;

  // Out-of-bounds (non-tunnel)
  if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return false;

  const cell = maze[nr][nc];
  if (cell === WALL) return false;

  // Pac-Man cannot pass through door; ghosts in exiting/eaten mode can
  if (cell === DOOR) {
    if (!isGhost && !ghostExiting) return false;
    if (isGhost && !ghostExiting)  return false; // normal ghost travel can't use door
  }

  return true;
}

/**
 * Compute the next (row, col) for entity at (row,col) moving in dir.
 * Applies tunnel wrap automatically.
 */
function nextPos(row, col, dir) {
  const d = DIRS[dir];
  const wrapped = applyTunnel(row + d.dr, col + d.dc);
  return wrapped;
}


// ════════════════════════════════════════════════════════════════
//  PAC-MAN
// ════════════════════════════════════════════════════════════════

/** One tick of Pac-Man movement */
function movePacman() {
  if (!gameRunning) return;

  // Try to turn in the queued direction
  if (pacman.nextDir !== pacman.dir && canMove(pacman.row, pacman.col, pacman.nextDir, false, false)) {
    pacman.dir = pacman.nextDir;
  }

  // Try to move in current direction
  if (canMove(pacman.row, pacman.col, pacman.dir, false, false)) {
    const pos = nextPos(pacman.row, pacman.col, pacman.dir);
    pacman.row = pos.row;
    pacman.col = pos.col;
  }

  // Handle picking up items
  const cell = maze[pacman.row][pacman.col];
  if (cell === PELLET) {
    maze[pacman.row][pacman.col] = EMPTY;
    updateCell(pacman.row, pacman.col);
    score += 10;
    pelletsLeft--;
    updateScoreDisplay();
  } else if (cell === POWER) {
    maze[pacman.row][pacman.col] = EMPTY;
    updateCell(pacman.row, pacman.col);
    score += 50;
    pelletsLeft--;
    updateScoreDisplay();
    startFrightened();
  }

  // Update visual position
  positionEl(pacman.el, pacman.row, pacman.col);

  // Mouth animation + direction — rebuild className every tick
  mouthOpen = !mouthOpen;
  const mouthCls = mouthOpen ? 'mouth-open' : 'mouth-closed';
  const dirCls   = 'dir-' + pacman.dir.toLowerCase();
  pacman.el.id        = 'pacman';
  pacman.el.className = `${mouthCls} ${dirCls}`;

  // Win condition
  if (pelletsLeft <= 0) {
    triggerWin();
    return;
  }

  checkGhostCollisions();
}


// ════════════════════════════════════════════════════════════════
//  FRIGHTENED MODE
// ════════════════════════════════════════════════════════════════

/** Activate frightened mode on all non-house / non-eaten ghosts */
function startFrightened() {
  // Clear previous timers
  if (frightenTimer) clearTimeout(frightenTimer);
  if (flashTimer)    clearTimeout(flashTimer);

  ghosts.forEach(g => {
    if (g.mode !== 'house' && g.mode !== 'exiting' && g.mode !== 'eaten') {
      g.mode = 'frightened';
      g.el.classList.add('frightened');
      g.el.classList.remove('frightened-flash', 'eaten');
    }
  });

  // Flash warning starts 2 s before end (4 s into 6 s timer)
  flashTimer = setTimeout(() => {
    ghosts.forEach(g => {
      if (g.mode === 'frightened') g.el.classList.add('frightened-flash');
    });
  }, 4000);

  // End frightened after 6 s
  frightenTimer = setTimeout(endFrightened, 6000);
}

/** Restore ghosts from frightened back to chase mode */
function endFrightened() {
  ghosts.forEach(g => {
    if (g.mode === 'frightened') {
      g.mode = 'chase';
      g.el.classList.remove('frightened', 'frightened-flash');
    }
  });
}


// ════════════════════════════════════════════════════════════════
//  GHOST AI
// ════════════════════════════════════════════════════════════════

/**
 * Calculate the chase/scatter target cell for a ghost.
 * In 'eaten' mode returns the house entrance so the ghost navigates home.
 */
function getTarget(ghost) {
  if (ghost.mode === 'eaten') {
    return { row: 11, col: 13 };   // ghost-house entrance
  }
  if (ghost.mode === 'scatter') {
    return { row: ghost.scatterRow, col: ghost.scatterCol };
  }
  // Chase targets
  switch (ghost.id) {
    case 'blinky':
      return { row: pacman.row, col: pacman.col };

    case 'pinky': {
      const d = DIRS[pacman.dir];
      return { row: pacman.row + d.dr * 4, col: pacman.col + d.dc * 4 };
    }

    case 'inky': {
      const d = DIRS[pacman.dir];
      const ahead = { row: pacman.row + d.dr * 2, col: pacman.col + d.dc * 2 };
      const blinky = ghosts.find(g => g.id === 'blinky');
      return {
        row: 2 * ahead.row - blinky.row,
        col: 2 * ahead.col - blinky.col,
      };
    }

    case 'clyde': {
      const dist = Math.abs(ghost.row - pacman.row) + Math.abs(ghost.col - pacman.col);
      return dist > 8
        ? { row: pacman.row, col: pacman.col }
        : { row: ghost.scatterRow, col: ghost.scatterCol };
    }
  }
  return { row: pacman.row, col: pacman.col };
}

/**
 * Move a ghost one step according to its current mode.
 */
function moveGhost(ghost) {
  // ── Waiting in house ──────────────────────────────────────
  if (ghost.mode === 'house') {
    // Bounce vertically between rows 12 and 14 for visual effect
    if (ghost.row <= 12) ghost.houseDir = 'DOWN';
    if (ghost.row >= 14) ghost.houseDir = 'UP';
    const nd = ghost.houseDir === 'DOWN' ? { row: ghost.row + 1, col: ghost.col }
                                         : { row: ghost.row - 1, col: ghost.col };
    // Stay within house interior (rows 12-14, cols 11-16)
    if (nd.row >= 12 && nd.row <= 14 && maze[nd.row][nd.col] !== WALL) {
      ghost.row = nd.row;
    }
    return;
  }

  // ── Exiting ghost house ───────────────────────────────────
  // Navigate toward a cell above the house; DOOR cells are passable.
  // Target is (5, 13) — above the house centre, in open maze.
  // Row 9 col 13 is a wall, so the ghost goes via col 12 naturally.
  if (ghost.mode === 'exiting') {
    // Once the ghost has cleared the house (row <= 9), switch to chase
    if (ghost.row <= 9) {
      ghost.mode = 'chase';
      ghost.dir  = 'LEFT';
      return;
    }
    // Use Manhattan-minimising navigation with door access allowed
    ghostNavigateTo(ghost, { row: 5, col: 13 }, true);
    return;
  }

  // ── Eaten — navigate back to house entrance ───────────────
  if (ghost.mode === 'eaten') {
    const target = { row: 11, col: 13 };

    // Arrived at house entrance
    if (ghost.row === target.row && ghost.col === target.col) {
      ghost.mode = 'house';
      ghost.row  = 13;
      ghost.col  = 13;
      ghost.houseDir = 'UP';
      ghost.el.classList.remove('eaten', 'frightened', 'frightened-flash');
      // Re-release after 2 s
      releaseTimers.push(setTimeout(() => {
        if (ghost.mode === 'house') {
          ghost.mode = 'exiting';
        }
      }, 2000));
      return;
    }

    // Navigate toward target using Manhattan-minimising move (can pass DOOR)
    ghostNavigateTo(ghost, target, true);
    return;
  }

  // ── Frightened — random valid direction ───────────────────
  if (ghost.mode === 'frightened') {
    const dirs = validGhostDirs(ghost, false);
    if (dirs.length > 0) {
      const chosen = dirs[Math.floor(Math.random() * dirs.length)];
      const pos = nextPos(ghost.row, ghost.col, chosen);
      ghost.row = pos.row; ghost.col = pos.col;
      ghost.dir = chosen;
    }
    return;
  }

  // ── Chase / Scatter — move toward target ─────────────────
  const target = getTarget(ghost);
  ghostNavigateTo(ghost, target, false);
}

/**
 * Get valid directions for a ghost, excluding its reverse direction
 * and walls/doors (unless doorOk).
 */
function validGhostDirs(ghost, doorOk) {
  const rev = REVERSE[ghost.dir];
  return Object.keys(DIRS).filter(dir => {
    if (dir === rev) return false;
    const d = DIRS[dir];
    let nr = ghost.row + d.dr;
    let nc = ghost.col + d.dc;
    const wrapped = applyTunnel(nr, nc);
    nr = wrapped.row; nc = wrapped.col;

    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return false;
    const cell = maze[nr][nc];
    if (cell === WALL) return false;
    if (cell === DOOR && !doorOk) return false;
    return true;
  });
}

/**
 * Move ghost one step toward target using Manhattan distance minimisation.
 * doorOk=true lets the ghost pass through DOOR cells.
 */
function ghostNavigateTo(ghost, target, doorOk) {
  const dirs = validGhostDirs(ghost, doorOk);

  if (dirs.length === 0) {
    // No forward moves — allow reversing as fallback
    const rev = REVERSE[ghost.dir];
    const d = DIRS[rev];
    let nr = ghost.row + d.dr;
    let nc = ghost.col + d.dc;
    const wrapped = applyTunnel(nr, nc);
    nr = wrapped.row; nc = wrapped.col;
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && maze[nr][nc] !== WALL) {
      ghost.row = nr; ghost.col = nc; ghost.dir = rev;
    }
    return;
  }

  // Pick direction that minimises Manhattan distance to target
  let best = null, bestDist = Infinity;
  dirs.forEach(dir => {
    const pos = nextPos(ghost.row, ghost.col, dir);
    const dist = Math.abs(pos.row - target.row) + Math.abs(pos.col - target.col);
    if (dist < bestDist) {
      bestDist = dist;
      best = { dir, pos };
    }
  });

  if (best) {
    ghost.row = best.pos.row;
    ghost.col = best.pos.col;
    ghost.dir = best.dir;
  }
}

/** Move all ghosts then check collisions */
function moveAllGhosts() {
  if (!gameRunning) return;
  ghosts.forEach(g => {
    moveGhost(g);
    positionEl(g.el, g.row, g.col);
  });
  checkGhostCollisions();
}


// ════════════════════════════════════════════════════════════════
//  COLLISIONS
// ════════════════════════════════════════════════════════════════

/** Check whether any ghost occupies the same cell as Pac-Man */
function checkGhostCollisions() {
  if (!gameRunning) return;
  ghosts.forEach(g => {
    if (g.row === pacman.row && g.col === pacman.col) {
      if (g.mode === 'frightened') {
        eatGhost(g);
      } else if (g.mode !== 'eaten' && g.mode !== 'house') {
        loseLife();
      }
    }
  });
}

/** Pac-Man eats a frightened ghost */
function eatGhost(ghost) {
  score += 200;
  updateScoreDisplay();
  ghost.mode = 'eaten';
  ghost.el.classList.add('eaten');
  ghost.el.classList.remove('frightened', 'frightened-flash');
}

/** Pac-Man caught by a ghost — lose a life */
function loseLife() {
  if (!gameRunning) return;
  gameRunning = false;   // pause ticks

  // Flash pac-man, then resolve
  pacman.el.classList.add('dying');

  setTimeout(() => {
    lives--;
    updateLivesDisplay();
    pacman.el.classList.remove('dying');

    if (lives <= 0) {
      triggerGameOver();
    } else {
      resetAfterDeath();
    }
  }, 1200);
}

/** Reset positions after losing a life (not game over) */
function resetAfterDeath() {
  // Reset Pac-Man
  pacman.row = 23; pacman.col = 13;
  pacman.dir = 'LEFT'; pacman.nextDir = 'LEFT';
  positionEl(pacman.el, pacman.row, pacman.col);
  pacman.el.className = 'mouth-open dir-left';
  pacman.el.id = 'pacman';

  // Cancel frightened timers
  if (frightenTimer) clearTimeout(frightenTimer);
  if (flashTimer)    clearTimeout(flashTimer);

  // Reset all ghosts to their start positions
  ghosts.forEach((g, i) => {
    const def = GHOST_DEFS[i];
    g.row = def.startRow; g.col = def.startCol;
    g.dir = 'UP';
    g.mode = 'house';
    g.houseDir = 'UP';
    positionEl(g.el, g.row, g.col);
    g.el.className = `ghost`;
    g.el.id = `ghost-${def.id}`;

    // Re-release with staggered delays (shorter than initial)
    releaseTimers.push(setTimeout(() => {
      if (g.mode === 'house') g.mode = 'exiting';
    }, RELEASE_DELAYS[def.id] === 0 ? 500 : RELEASE_DELAYS[def.id] / 2));
  });

  gameRunning = true;
}


// ════════════════════════════════════════════════════════════════
//  WIN / LOSE
// ════════════════════════════════════════════════════════════════

/** All pellets eaten — player wins */
function triggerWin() {
  gameRunning = false;
  gameOver    = true;
  clearAllTimers();
  if (score > highScore) {
    highScore = score;
    highScoreValueEl.textContent = highScore;
  }
  overlayTitleEl.textContent = 'YOU WIN! 🎉';
  overlayMsgEl.innerHTML = `Score: ${score}<br>Congratulations!`;
  startBtnEl.textContent = 'PLAY AGAIN';
  overlayEl.classList.remove('hidden');
}

/** All lives gone */
function triggerGameOver() {
  gameRunning = false;
  gameOver    = true;
  clearAllTimers();
  if (score > highScore) {
    highScore = score;
    highScoreValueEl.textContent = highScore;
  }
  overlayTitleEl.textContent = 'GAME OVER';
  overlayMsgEl.innerHTML = `Score: ${score}`;
  startBtnEl.textContent = 'PLAY AGAIN';
  overlayEl.classList.remove('hidden');
}

/** Stop all running timers */
function clearAllTimers() {
  clearInterval(pacmanTimer);
  clearInterval(ghostTimer);
  clearTimeout(frightenTimer);
  clearTimeout(flashTimer);
  releaseTimers.forEach(t => clearTimeout(t));
  releaseTimers = [];
  pacmanTimer = ghostTimer = frightenTimer = flashTimer = null;
}


// ════════════════════════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════════════════════════

/** Set up a fresh game state without starting timers */
function initGame() {
  deepCopyMaze();

  // Count total pellets (cells = 0 or 2)
  pelletsLeft = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (maze[r][c] === PELLET || maze[r][c] === POWER) pelletsLeft++;

  score = 0;
  lives = 3;
  mouthOpen = true;
  gameOver  = false;

  // Render grid cells
  renderBoard();

  // ── Pac-Man element ──────────────────────────────────────
  let pEl = document.getElementById('pacman');
  if (!pEl) {
    pEl = document.createElement('div');
    pEl.id = 'pacman';
    boardEl.parentElement.appendChild(pEl);
  }
  pacman.el = pEl;
  pacman.row = 23; pacman.col = 13;
  pacman.dir = 'LEFT'; pacman.nextDir = 'LEFT';
  pEl.className = 'mouth-open dir-left';
  pEl.id = 'pacman';
  positionEl(pEl, pacman.row, pacman.col);

  // ── Ghost elements ───────────────────────────────────────
  ghosts = GHOST_DEFS.map((def, i) => {
    let el = document.getElementById(`ghost-${def.id}`);
    if (!el) {
      el = document.createElement('div');
      el.id = `ghost-${def.id}`;
      boardEl.parentElement.appendChild(el);
    }
    el.className = 'ghost';
    el.id = `ghost-${def.id}`;

    const g = {
      id:          def.id,
      row:         def.startRow,
      col:         def.startCol,
      dir:         'UP',
      mode:        'house',
      houseDir:    'UP',
      scatterRow:  def.scatterRow,
      scatterCol:  def.scatterCol,
      el,
    };
    positionEl(el, g.row, g.col);
    return g;
  });

  // Blinky starts outside the house immediately
  ghosts[0].mode = 'exiting';

  updateScoreDisplay();
  updateLivesDisplay();
}

/** Start the game timers after initGame() */
function startGame() {
  clearAllTimers();
  initGame();

  overlayEl.classList.add('hidden');
  gameRunning = true;

  // Pac-Man ticks every 180 ms
  pacmanTimer = setInterval(movePacman, 180);

  // Ghost ticks every 220 ms
  ghostTimer = setInterval(moveAllGhosts, 220);

  // Schedule ghost releases from house
  GHOST_DEFS.forEach((def, i) => {
    if (def.id === 'blinky') return; // already exiting
    const t = setTimeout(() => {
      const g = ghosts.find(gh => gh.id === def.id);
      if (g && g.mode === 'house') g.mode = 'exiting';
    }, RELEASE_DELAYS[def.id]);
    releaseTimers.push(t);
  });
}

/** Restart after a game over / win */
function restartGame() {
  clearAllTimers();
  startGame();
}


// ════════════════════════════════════════════════════════════════
//  UI UPDATES
// ════════════════════════════════════════════════════════════════

function updateScoreDisplay() {
  scoreValueEl.textContent = score;
  if (score > highScore) {
    highScore = score;
    highScoreValueEl.textContent = highScore;
  }
}

function updateLivesDisplay() {
  livesDisplayEl.innerHTML = '';
  for (let i = 0; i < lives; i++) {
    const icon = document.createElement('span');
    icon.className = 'life-icon';
    livesDisplayEl.appendChild(icon);
  }
}


// ════════════════════════════════════════════════════════════════
//  INPUT
// ════════════════════════════════════════════════════════════════

document.addEventListener('keydown', e => {
  const map = {
    ArrowUp:    'UP',
    ArrowDown:  'DOWN',
    ArrowLeft:  'LEFT',
    ArrowRight: 'RIGHT',
  };
  if (map[e.key]) {
    e.preventDefault();
    pacman.nextDir = map[e.key];
  }
});


// ════════════════════════════════════════════════════════════════
//  BOOTSTRAP
// ════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Grab DOM references
  boardEl          = document.getElementById('board');
  overlayEl        = document.getElementById('overlay');
  overlayTitleEl   = document.getElementById('overlay-title');
  overlayMsgEl     = document.getElementById('overlay-msg');
  startBtnEl       = document.getElementById('start-btn');
  scoreValueEl     = document.getElementById('score-value');
  highScoreValueEl = document.getElementById('high-score-value');
  livesDisplayEl   = document.getElementById('lives-display');

  // Start button
  startBtnEl.addEventListener('click', () => {
    if (gameOver || !gameRunning) {
      startGame();
    }
  });

  // Render static board on load so maze is visible before pressing START
  deepCopyMaze();
  renderBoard();

  // Show start overlay
  overlayTitleEl.textContent = 'PAC-MAN';
  overlayMsgEl.textContent   = '';
  startBtnEl.textContent     = 'START';
  overlayEl.classList.remove('hidden');
});
