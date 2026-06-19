class Tetris {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");

        this.rows = 20;
        this.cols = 10;
        this.blockSize = 30;

        this.score = 0;

        this.board = Array.from(
            { length: this.rows },
            () => Array(this.cols).fill(0)
        );

        this.shapes = [
            [[1,1],[1,1]],

            [[1,1,1,1]],

            [
                [1,1,1],
                [0,1,0]
            ],

            [
                [1,0],
                [1,0],
                [1,1]
            ],

            [
                [0,1],
                [0,1],
                [1,1]
            ]
        ];

        this.colors = [
            "red",
            "blue",
            "green",
            "yellow",
            "purple",
            "cyan",
            "orange"
        ];

        this.spawnPiece();

        document
            .getElementById("startBtn")
            .addEventListener("click", () => {
                this.startGame();
            });

        document.addEventListener(
            "keydown",
            (e) => this.handleKey(e)
        );

        this.render();
    }

    startGame() {

        if (this.gameLoop) return;

        this.gameLoop = setInterval(() => {

            this.update();
            this.render();

        }, 500);

    }

    spawnPiece() {

        const shape =
            this.shapes[
                Math.floor(
                    Math.random() *
                    this.shapes.length
                )
            ];

        const color =
            this.colors[
                Math.floor(
                    Math.random() *
                    this.colors.length
                )
            ];

        this.currentPiece = {
            x: 4,
            y: 0,
            shape,
            color
        };

        if (!this.canSpawn()) {

            clearInterval(this.gameLoop);

            alert(
                `Game Over!\nScore: ${this.score}`
            );
        }
    }

    canSpawn() {

        for (
            let row = 0;
            row < this.currentPiece.shape.length;
            row++
        ) {

            for (
                let col = 0;
                col < this.currentPiece.shape[row].length;
                col++
            ) {

                if (
                    this.currentPiece.shape[row][col]
                ) {

                    const boardY =
                        this.currentPiece.y +
                        row;

                    const boardX =
                        this.currentPiece.x +
                        col;

                    if (
                        this.board[boardY][boardX]
                    ) {
                        return false;
                    }

                }

            }

        }

        return true;
    }

    handleKey(e) {

        if (e.key === "ArrowLeft") {

            if (this.canMoveLeft()) {
                this.currentPiece.x--;
            }

        }

        if (e.key === "ArrowRight") {

            if (this.canMoveRight()) {
                this.currentPiece.x++;
            }

        }

        if (e.key === "ArrowDown") {

            if (this.canMoveDown()) {
                this.currentPiece.y++;
            }

        }

        if (e.key === "ArrowUp") {

            this.rotatePiece();

        }

        this.render();
    }

    update() {

        if (this.canMoveDown()) {

            this.currentPiece.y++;

        } else {

            this.lockPiece();

            this.checkLines();

            this.spawnPiece();

        }

    }

    rotatePiece() {

        const shape =
            this.currentPiece.shape;

        const rotated =
            shape[0].map(
                (_, col) =>
                    shape
                        .map(row => row[col])
                        .reverse()
            );

        this.currentPiece.shape =
            rotated;
    }

    canMoveDown() {

        for (
            let row = 0;
            row < this.currentPiece.shape.length;
            row++
        ) {

            for (
                let col = 0;
                col < this.currentPiece.shape[row].length;
                col++
            ) {

                if (
                    this.currentPiece.shape[row][col]
                ) {

                    const nextY =
                        this.currentPiece.y +
                        row +
                        1;

                    const nextX =
                        this.currentPiece.x +
                        col;

                    if (
                        nextY >= this.rows
                    ) {
                        return false;
                    }

                    if (
                        this.board[nextY][nextX]
                    ) {
                        return false;
                    }

                }

            }

        }

        return true;
    }

    canMoveLeft() {

        for (
            let row = 0;
            row < this.currentPiece.shape.length;
            row++
        ) {

            for (
                let col = 0;
                col < this.currentPiece.shape[row].length;
                col++
            ) {

                if (
                    this.currentPiece.shape[row][col]
                ) {

                    const nextX =
                        this.currentPiece.x +
                        col -
                        1;

                    if (
                        nextX < 0
                    ) {
                        return false;
                    }

                }

            }

        }

        return true;
    }

    canMoveRight() {

        for (
            let row = 0;
            row < this.currentPiece.shape.length;
            row++
        ) {

            for (
                let col = 0;
                col < this.currentPiece.shape[row].length;
                col++
            ) {

                if (
                    this.currentPiece.shape[row][col]
                ) {

                    const nextX =
                        this.currentPiece.x +
                        col +
                        1;

                    if (
                        nextX >= this.cols
                    ) {
                        return false;
                    }

                }

            }

        }

        return true;
    }

    lockPiece() {

        this.currentPiece.shape.forEach(
            (row, rowIndex) => {

                row.forEach(
                    (cell, colIndex) => {

                        if (cell) {

                            const y =
                                this.currentPiece.y +
                                rowIndex;

                            const x =
                                this.currentPiece.x +
                                colIndex;

                            this.board[y][x] =
                                this.currentPiece.color;

                        }

                    }
                );

            }
        );

    }

    checkLines() {

        let linesCleared = 0;

        for (
            let row =
                this.board.length - 1;
            row >= 0;
            row--
        ) {

            const fullRow =
                this.board[row].every(
                    cell => cell
                );

            if (fullRow) {

                this.board.splice(row, 1);

                this.board.unshift(
                    Array(this.cols).fill(0)
                );

                linesCleared++;

                row++;
            }
        }

        if (linesCleared > 0) {

            this.score +=
                linesCleared * 100;

            document.getElementById(
                "score"
            ).textContent =
                this.score;
        }
    }

    render() {

        this.ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

        this.renderBoard();

        this.renderPiece();
    }

    renderBoard() {

        this.board.forEach(
            (row, rowIndex) => {

                row.forEach(
                    (cell, colIndex) => {

                        if (cell) {

                            this.ctx.fillStyle =
                                cell;

                            this.ctx.fillRect(
                                colIndex *
                                this.blockSize,

                                rowIndex *
                                this.blockSize,

                                this.blockSize,

                                this.blockSize
                            );

                        }

                    }
                );

            }
        );

    }

    renderPiece() {

        this.ctx.fillStyle =
            this.currentPiece.color;

        this.currentPiece.shape.forEach(
            (row, rowIndex) => {

                row.forEach(
                    (cell, colIndex) => {

                        if (cell) {

                            this.ctx.fillRect(
                                (
                                    this.currentPiece.x +
                                    colIndex
                                ) *
                                this.blockSize,

                                (
                                    this.currentPiece.y +
                                    rowIndex
                                ) *
                                this.blockSize,

                                this.blockSize,

                                this.blockSize
                            );

                        }

                    }
                );

            }
        );

    }
}

new Tetris();