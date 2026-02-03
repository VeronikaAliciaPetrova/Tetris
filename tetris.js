import {
    PLAYFIELD_COLUMNS, 
    PLAYFIELD_ROWS,
    TETROMINO_NAMES,
    TETROMINOES,
    getRondomElement 
} from "./utilites.js"

export class Tetris{
    constructor(){
        this.playfield;
        this.tetromino
        this.init();
    }
    init(){
        this.generatePlayfield();
        this.generateTetromino();
    }
    generatePlayfield(){
        this.playfield = new Array(PLAYFIELD_ROWS).fill()
        .map(() => new Array(PLAYFIELD_COLUMNS).fill(0));

        console.table(this.playfield);
    }
    generateTetromino(){
        const name = getRondomElement(TETROMINO_NAMES);
        const matrix = TETROMINOES[name];

        const column = PLAYFIELD_COLUMNS / 2 - Math.floor(matrix.length / 2);
    };
}