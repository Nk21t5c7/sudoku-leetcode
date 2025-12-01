/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function (board) {
    const col = Array(9).fill(0);
    const row = Array(9).fill(0);
    const subBox = Array(9).fill(0);

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            if (board[i][j] === '.') continue

            // convert 1-9 to 0-8
            const num = board[i][j] - '1';

            // convert to bit
            const b = 1 << num

            // index for subbox
            const index = Math.floor(i / 3) * 3 + Math.floor(j / 3);

            // check if bit already exists 
            if ((row[i] & b) || (col[j] & b) || (subBox[index] & b)) {
                return false;
            }

            // add bit to row, col, subBox
            row[i] |= b;
            col[j] |= b;
            subBox[index] |= b;

        }
    }

    return true


    // const col = Array.from({ length: 9 }, () => new Set())
    // const row = Array.from({ length: 9 }, () => new Set())
    // const subBox = Array.from({ length: 9 }, () => new Set())

    // for (let i = 0; i < 9; i++) {
    //     // for loop -> check each num
    //     // if '.' continue
    //     // if num exists in set -> false
    //     // if not then ass the num to set 

    //     for (let j = 0; j < 9; j++) {
    //         const num = board[i][j];
    //         // only filled cells should be checked
    //         if (num === '.') continue

    //         //  index in sub box
    //         const index = Math.floor(i / 3) * 3 + Math.floor(j / 3);

    //         // check if each set has num
    //         if(row[i].has(num) || col[j].has(num) || subBox[index].has(num)){
    //             return false
    //         }

    //         row[i].add(num);
    //         col[j].add(num);
    //         subBox[index].add(num);

    //     }
    // }

    // return true;

};