dataset = dataset.nodes_to_use;

let difficulties = {};

const  getDifficulty = (key) => {
    if (difficulties[key] !== undefined) return difficulties[key];
    if (!dataset[key].neighbors || dataset[key].neighbors.length === 0) {
        difficulties[key] = 1;
        return 1;
    }
    let maxDiff = 0;
    for (let neighbor of dataset[key].neighbors) {
        let d = getDifficulty(neighbor);
        if (d > maxDiff) maxDiff = d;
    }
    difficulties[key] = maxDiff + 1;
    return maxDiff + 1;
}

let dataset2 = [];

for(let key in dataset){
    let pieces = dataset[key].rep.length;
    let rawDiff = getDifficulty(key);
    let adjustedDiff = rawDiff - (pieces / 100);
    dataset2.push({
        key: key,
        data: dataset[key].data,
        rep: dataset[key].rep,
        difficulty: Math.max(0.75, Math.min(25, adjustedDiff))
    })
}

let minDiff = 1, maxDiff = 2, filtered = [];

const updateFiltered = () => {
    filtered = dataset2.filter(item => item.difficulty >= minDiff && item.difficulty <= maxDiff);
}

const render = (data) => {
    console.log(data);
    let board = [
        null, null, null, null, null, null, null,
        null, null, null, null, null, null, null,
        null, null, null, null, null, null, null,
        null, null, null, null, null, null, null,
        null, null, null, null, null, null, null,
        null, null, null, null, null, null, null,
    ];

    for(let i in data.rep.split("")){
        let piece = (data.rep.split("")[i])-1;

        for(let j=5;j>=0;j--){
            if(board[parseInt(piece)+7*j] === null){
                board[parseInt(piece)+7*j] = (i%2)*2 - 1;
                break;
            }
        }
    }

    // Clear the board
    for(let i=0;i<6;i++)
        for(let j=0;j<7;j++)
            document.querySelectorAll("tr")[i].querySelectorAll("td")[j].style.backgroundColor = "";

    for(let i=0;i<6;i++)
        for(let j=0;j<7;j++)
            if(board[i*7 + j]) document.querySelectorAll("tr")[i].querySelectorAll("td")[j].style.backgroundColor = board[i*7 + j] == 1 ? "#4c86e3" : "#ba3535";

    document.getElementById("difficultyDisplay").innerText = "Difficulty: " + data.difficulty.toFixed(2);

    return board;
}

const reroll = () => {
    if (filtered.length === 0) return;
    render(filtered[Math.floor(Math.random() * filtered.length)]);
}

updateFiltered();
reroll();

document.getElementById('minDiff').addEventListener('change', () => {
    minDiff = parseInt(document.getElementById('minDiff').value);
    updateFiltered();
});
document.getElementById('maxDiff').addEventListener('change', () => {
    maxDiff = parseInt(document.getElementById('maxDiff').value);
    updateFiltered();
});

document.getElementById('reroll').addEventListener('click', reroll);

document.getElementById('loadPuzzle').addEventListener('click', () => {
    let num = parseInt(document.getElementById('puzzleNum').value);

    if (num >= 1 && num <= dataset2.length) render(dataset2[num - 1]);
});