let hammer;
let requestId;
let timeoutId;
const tetris = new Tetris();
const cells = document.querySelectorAll('.grid>div');

initKeydown();
initTouch();
moveDown();

/**
 * @function initKeydown
 * @description Инициализирует обработку нажатий клавиш, добавляя слушателя события 'keydown' к документу.
 *              При возникновении события 'keydown' вызывается функция `onKeydown` для обработки нажатой клавиши.
 *              Предполагается, что функция `onKeydown` определена в другом месте и отвечает за управление игрой.
 * @returns {void}
 */
 function initKeydown() {
  document.addEventListener('keydown', onKeydown);
}

/**
 * @function onKeydown
 * @description Обрабатывает нажатия клавиш для управления тетромино в игре.
 *              В зависимости от нажатой клавиши, вызывает соответствующие функции для вращения,
 *              перемещения вниз, влево, вправо или мгновенного опускания тетромино.
 *              Функции `rotate()`, `moveDown()`, `moveLeft()`, `moveRight()` и `dropDown()`
 *              предполагаются определенными в другом месте и выполняют соответствующие действия.
 * @param {KeyboardEvent} event Объект события клавиатуры, содержащий информацию о нажатой клавише.
 * @returns {void}
 */
 function onKeydown(event) {
  switch (event.key) {
    case 'ArrowUp':
      rotate();
      break;
    case 'ArrowDown':
      moveDown()
      break;
    case 'ArrowLeft':
      moveLeft()
      break;
    case 'ArrowRight':
      moveRight();
      break;
    case ' ':
      dropDown();
      break;
    default:
      return;
  }
}

/**
 * @function initTouch
 * @description Инициализирует обработку касаний для навигации и взаимодействия с элементами на странице с использованием библиотеки Hammer.js.
 *              Отключает стандартное поведение двойного клика на странице, настраивает распознавание жестов pan и swipe
 *              для перемещения влево, вправо и вниз, а также распознает жесты tap для выполнения других действий.
 *              Предполагается, что функции `moveLeft`, `moveRight`, `moveDown`, `dropDown` и `rotate` определены в другом месте.
 * @returns {void}
 */
 function initTouch() {
  document.addEventListener('dblclick', (event) => {
    event.preventDefault();
  });

  hammer = new Hammer(document.querySelector('body'));
  hammer.get('pan').set({ direction: Hammer.DIRECTION_ALL });
  hammer.get('swipe').set({ direction: Hammer.DIRECTION_ALL });

  const threshold = 30;
  let deltaX = 0;
  let deltaY = 0;

  hammer.on('panstart', () => {
    deltaX = 0;
    deltaY = 0;
  });

  hammer.on('panleft', (event) => {
    if (Math.abs(event.deltaX - deltaX) > threshold) {
      moveLeft()
      deltaX = event.deltaX;
      deltaY = event.deltaY;
    }
  });

  hammer.on('panright', (event) => {
    if (Math.abs(event.deltaX - deltaX) > threshold) {
      moveRight();
      deltaX = event.deltaX;
      deltaY = event.deltaY;
    }
  });

  hammer.on('pandown', (event) => {
    if (Math.abs(event.deltaY - deltaY) > threshold) {
      moveDown();
      deltaX = event.deltaX;
      deltaY = event.deltaY;
    }
  });

  hammer.on('swipedown', (event) => {
    dropDown();
  });

  hammer.on('tap', () => {
    rotate();
  });
};

/**
 * @function moveDown
 * @description Перемещает текущий тетромино на одну позицию вниз, перерисовывает игровое поле,
 *              перезапускает игровой цикл и проверяет, не закончилась ли игра.
 *              Функции `tetris.moveTetrominoDown()`, `draw()`, `stopLoop()`, `startLoop()` и `gameOver()`
 *              предполагаются определенными в другом месте и выполняют соответствующие действия.
 * @returns {void}
 */
 function moveDown() {
  tetris.moveTetrominoDown();
  draw();
  stopLoop();
  startLoop();

  if (tetris.isGameOver) {
    gameOver();
  }
}

/**
 * @function moveLeft
 * @description Перемещает текущий тетромино на одну позицию влево и перерисовывает игровое поле.
 *              Предполагается, что функция `tetris.moveTetrominoLeft()` выполняет логику перемещения,
 *              а функция `draw()` отвечает за отображение обновленного состояния игры.
 * @returns {void}
 */
 function moveLeft() {
  tetris.moveTetrominoLeft();
  draw();
}

/**
 * @function moveRight
 * @description Перемещает текущий тетромино на одну позицию вправо и перерисовывает игровое поле.
 *              Предполагается, что функция `tetris.moveTetrominoRight()` выполняет логику перемещения,
 *              а функция `draw()` отвечает за отображение обновленного состояния игры.
 * @returns {void}
 */
 function moveRight() {
  tetris.moveTetrominoRight();
  draw();
}
/**
 * @function rotate
 * @description Вращает текущий тетромино в игре тетрис и перерисовывает игровое поле.
 *              Предполагается, что функция `tetris.rotateTetromino()` выполняет логику вращения,
 *              а функция `draw()` отвечает за отображение обновленного состояния игры.
 * @returns {void}
 */
 function rotate() {
  tetris.rotateTetromino();
  draw();
}

/**
 * @function dropDown
 * @description Мгновенно опускает текущий тетромино вниз до упора, перерисовывает игровое поле,
 *              перезапускает игровой цикл и проверяет, не закончилась ли игра.
 *              Предполагается, что функции `tetris.dropTetrominoDown()`, `draw()`, `stopLoop()`, `startLoop()` и `gameOver()`
 *              определены в другом месте и выполняют соответствующие действия.
 * @returns {void}
 */
 function dropDown() {
  tetris.dropTetrominoDown();
  draw();
  stopLoop();
  startLoop();

  if (tetris.isGameOver) {
    gameOver();
  }
}

/**
 * @function startLoop
 * @description Запускает основной игровой цикл, устанавливая таймер, который вызывает функцию `moveDown`
 *              через 700 миллисекунд, используя `requestAnimationFrame` для плавной анимации.
 *              Предполагается, что переменные `timeoutId` и `requestId` используются для управления таймером и анимацией,
 *              а функция `moveDown()` определена в другом месте и отвечает за перемещение тетромино вниз.
 * @returns {void}
 */
 function startLoop() {
  timeoutId = setTimeout(() => requestId = requestAnimationFrame(moveDown), 700);
}

/**
 * @function stopLoop
 * @description Останавливает основной игровой цикл, отменяя анимацию, запрошенную через `requestAnimationFrame`,
 *              и очищая таймер, установленный с помощью `setTimeout`.
 *              Предполагается, что переменные `requestId` и `timeoutId` содержат идентификаторы анимации и таймера,
 *              которые необходимо остановить.
 * @returns {void}
 */
 function stopLoop() {
  cancelAnimationFrame(requestId);
  clearTimeout(timeoutId);
}

/**
 * @function draw
 * @description Очищает игровое поле и перерисовывает его, отображая текущий тетромино и его "тень" (ghost tetromino).
 *              Функция сначала удаляет все классы CSS у каждой ячейки игрового поля,
 *              затем вызывает функции `drawPlayfield()`, `drawTetromino()` и `drawGhostTetromino()`
 *              для отображения игрового поля, тетромино и его тени соответственно.
 *              Предполагается, что переменная `cells` содержит массив ячеек игрового поля,
 *              а функции `drawPlayfield()`, `drawTetromino()` и `drawGhostTetromino()` определены в другом месте.
 * @returns {void}
 */
 function draw() {
  cells.forEach(cell => cell.removeAttribute('class'));
  drawPlayfield();
  drawTetromino();
  drawGhostTetromino();
}

/**
 * @function drawPlayfield
 * @description Отрисовывает игровое поле, добавляя CSS-классы к ячейкам, соответствующим занятым позициям в игровом поле.
 *              Функция перебирает все строки и столбцы игрового поля, и если ячейка не пустая,
 *              то добавляет CSS-класс, соответствующий названию тетромино, занимающего эту ячейку.
 *              Предполагается, что переменные `PLAYFIELD_ROWS`, `PLAYFIELD_COLUMNS` определяют размеры игрового поля,
 *              `tetris.playfield` содержит двумерный массив, представляющий игровое поле,
 *              `cells` содержит массив ячеек игрового поля,
 *              а функция `convertPositionToIndex()` преобразует координаты строки и столбца в индекс ячейки.
 * @returns {void}
 */
 function drawPlayfield() {
  for (let row = 0; row < PLAYFIELD_ROWS; row++) {
    for (let column = 0; column < PLAYFIELD_COLUMNS; column++) {
      if (!tetris.playfield[row][column]) continue;
      const name = tetris.playfield[row][column];
      const cellIndex = convertPositionToIndex(row, column);
      cells[cellIndex].classList.add(name);
    }
  }
}

/**
 * @function drawTetromino
 * @description Отрисовывает текущий тетромино на игровом поле, добавляя CSS-классы к соответствующим ячейкам.
 *              Функция перебирает матрицу тетромино и, если ячейка матрицы не пустая,
 *              добавляет CSS-класс, соответствующий названию тетромино, к ячейке игрового поля.
 *              Предполагается, что `tetris.tetromino.name` содержит название текущего тетромино,
 *              `tetris.tetromino.matrix` содержит матрицу, представляющую форму тетромино,
 *              `tetris.tetromino.row` и `tetris.tetromino.column` содержат координаты верхнего левого угла тетромино,
 *              `cells` содержит массив ячеек игрового поля,
 *              а функция `convertPositionToIndex()` преобразует координаты строки и столбца в индекс ячейки.
 * @returns {void}
 */
 function drawTetromino() {
  const name = tetris.tetromino.name;
  const tetrominoMatrixSize = tetris.tetromino.matrix.length;
  for (let row = 0; row < tetrominoMatrixSize; row++) {
    for (let column = 0; column < tetrominoMatrixSize; column++) {
      if (!tetris.tetromino.matrix[row][column]) continue;
      if (tetris.tetromino.row + row < 0) continue;
      const cellIndex = convertPositionToIndex(tetris.tetromino.row + row, tetris.tetromino.column + column);
      cells[cellIndex].classList.add(name);
    }
  }
}

/**
 * @function drawGhostTetromino
 * @description Отрисовывает "тень" (ghost tetromino) текущего тетромино на игровом поле, добавляя CSS-класс 'ghost' к соответствующим ячейкам.
 *              Тень показывает, куда упадет тетромино, если его мгновенно опустить вниз.
 *              Функция перебирает матрицу тетромино и, если ячейка матрицы не пустая,
 *              добавляет CSS-класс 'ghost' к ячейке игрового поля, соответствующей позиции тени.
 *              Предполагается, что `tetris.tetromino.matrix` содержит матрицу, представляющую форму тетромино,
 *              `tetris.tetromino.ghostRow` и `tetris.tetromino.ghostColumn` содержат координаты верхнего левого угла тени,
 *              `cells` содержит массив ячеек игрового поля,
 *              а функция `convertPositionToIndex()` преобразует координаты строки и столбца в индекс ячейки.
 * @returns {void}
 */
 function drawGhostTetromino() {
  const tetrominoMatrixSize = tetris.tetromino.matrix.length;
  for (let row = 0; row < tetrominoMatrixSize; row++) {
    for (let column = 0; column < tetrominoMatrixSize; column++) {
      if (!tetris.tetromino.matrix[row][column]) continue;
      if (tetris.tetromino.ghostRow + row < 0) continue;
      const cellIndex = convertPositionToIndex(tetris.tetromino.ghostRow + row, tetris.tetromino.ghostColumn + column);
      cells[cellIndex].classList.add('ghost');
    }
  }
}
/**
 * @function gameOver
 * @description Завершает игру, останавливая игровой цикл, отключая обработку нажатий клавиш и жестов,
 *              и запуская анимацию окончания игры.
 *              Функция вызывает `stopLoop()` для остановки игрового цикла,
 *              удаляет слушателя события 'keydown' (`onKeydown`) с документа,
 *              отключает все обработчики жестов Hammer.js,
 *              и вызывает `gameOverAnimation()` для запуска анимации окончания игры.
 *              Предполагается, что переменная `hammer` содержит экземпляр Hammer.js,
 *              а функции `stopLoop()`, `onKeydown()` и `gameOverAnimation()` определены в другом месте.
 * @returns {void}
 */
 function gameOver() {
  stopLoop();
  document.removeEventListener('keydown', onKeydown);
  hammer.off('panstart panleft panright pandown swipedown tap');
  gameOverAnimation();
}

/**
 * @function gameOverAnimation
 * @description Запускает анимацию окончания игры, скрывая и затем очищая все заполненные ячейки игрового поля,
 *              и после завершения анимации отображая грустный смайлик.
 *              Функция сначала фильтрует массив `cells`, чтобы получить только заполненные ячейки (имеющие CSS-классы).
 *              Затем для каждой заполненной ячейки устанавливаются два таймера:
 *              - Первый таймер добавляет CSS-класс 'hide', чтобы скрыть ячейку.
 *              - Второй таймер удаляет все CSS-классы с ячейки, чтобы очистить ее.
 *              После завершения анимации скрытия и очистки всех ячеек вызывается функция `drawSad()` для отображения грустного смайлика.
 *              Предполагается, что переменная `cells` содержит массив ячеек игрового поля,
 *              а функция `drawSad()` определена в другом месте.
 * @returns {void}
 */
 function gameOverAnimation() {
  const filledCells = [...cells].filter(cell => cell.classList.length > 0);
  filledCells.forEach((cell, i) => {
    setTimeout(() => cell.classList.add('hide'), i * 10);
    setTimeout(() => cell.removeAttribute('class'), i * 10 + 500);
  });

  setTimeout(drawSad, filledCells.length * 10 + 1000);
}

/**
 * @function drawSad
 * @description Отрисовывает грустный смайлик на игровом поле, добавляя CSS-класс 'sad' к соответствующим ячейкам.
 *              Функция перебирает матрицу, представляющую грустный смайлик (`SAD`),
 *              и если ячейка матрицы не пустая, добавляет CSS-класс 'sad' к ячейке игрового поля.
 *              Смайлик отрисовывается со смещением `TOP_OFFSET` от верхнего края игрового поля.
 *              Предполагается, что переменная `SAD` содержит двумерный массив, представляющий форму грустного смайлика,
 *              `TOP_OFFSET` определяет смещение смайлика от верхнего края,
 *              `cells` содержит массив ячеек игрового поля,
 *              а функция `convertPositionToIndex()` преобразует координаты строки и столбца в индекс ячейки.
 * @returns {void}
 */
 function drawSad() {
  const TOP_OFFSET = 5;
  for (let row = 0; row < SAD.length; row++) {
    for (let column = 0; column < SAD[0].length; column++) {
      if (!SAD[row][column]) continue;
      const cellIndex = convertPositionToIndex(TOP_OFFSET + row, column);
      cells[cellIndex].classList.add('sad');
    }
  }
}