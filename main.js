const colorArray = ["red", "green", "blue", "pink", "cyan", "orange", "yellow", "purple", "brown", "lightgreen"];

const tableArea = document.querySelector("#tableArea");

GenerateTable();

function GenerateTable() {

    tableArea.replaceChildren();

    for (let row = 1; row <= 10; row++) {

        for (let col = 1; col <= 10; col++) {

            let box = document.createElement("div");

            box.className = "box";

            let answer = row * col;

            box.innerHTML = answer;

            box.style.background =
                colorArray[(answer - 1) % colorArray.length];

            box.dataset.row = row;
            box.dataset.col = col;

            box.addEventListener("click", ShowEquation);

            tableArea.appendChild(box);

        }

    }

}

const regenBtn = document.querySelector("#regenBtn");

regenBtn.addEventListener("click", GenerateTable);

function ShowEquation(evt) {

    let box = evt.target;

    let row = box.dataset.row;
    let col = box.dataset.col;

    box.innerHTML = row + " x " + col + " = " + (row * col);

    box.style.background = "lightgray";

}