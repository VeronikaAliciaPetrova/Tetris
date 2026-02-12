const PLAYFIELD_COLUMNS = 10;
const PLAYFIELD_ROWS = 20;
const TETROMINO_NAMES = ['I', 'J', 'L', 'O', 'S', 'Z', 'T'];
const TETROMINOES = {
  'I': [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
  ],
  'J': [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  'L': [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
  'O': [
    [1, 1],
    [1, 1],
  ],
  'S': [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  'Z': [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
  'T': [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ]
};

 /**
 * @function getRandomElement
 * @description Возвращает случайный элемент из переданного массива.
 *              Используется для выбора случайного тетромино из списка доступных тетромино.
 * @param {Array<any>} array Массив, из которого необходимо выбрать случайный элемент.
 * @returns {any} Случайный элемент из массива.
 */
function getRandomElement(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

 /**
 * @function rotateMatrix
 * @description Поворачивает квадратную матрицу на 90 градусов по часовой стрелке.
 *              Используется для вращения тетромино.
 * @param {Array<Array<any>>} matrix Квадратная матрица, которую необходимо повернуть.
 * @returns {Array<Array<any>>} Новая квадратная матрица, повернутая на 90 градусов по часовой стрелке.
 */
function rotateMatrix(matrix) {
  const N = matrix.length;
  const rotatedMatrix = [];
  for (let i = 0; i < N; i++) {
    rotatedMatrix[i] = [];
    for (let j = 0; j < N; j++) {
      rotatedMatrix[i][j] = matrix[N - j - 1][i];
    }
  }
  return rotatedMatrix;
}

 /**
 * @function convertPositionToIndex
 * @description Преобразует координаты строки и столбца в индекс одномерного массива, представляющего игровое поле.
 *              Используется для доступа к ячейкам игрового поля по их координатам.
 * @param {number} row Индекс строки.
 * @param {number} column Индекс столбца.
 * @returns {number} Индекс ячейки в одномерном массиве.
 */
function convertPositionToIndex(row, column) {
  return row * PLAYFIELD_COLUMNS + column;
}

  const SAD = [
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
  [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
];