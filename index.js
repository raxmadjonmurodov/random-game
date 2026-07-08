const inp = document.getElementById('inp');
const result = document.getElementById('result');
const btn = document.getElementById('btn');

let rnumber = Math.floor(Math.random() * 10) + 1;

btn.onclick = function () {
    let guess = Number(inp.value);

    if (guess < 1 || guess > 10) {
        result.textContent = "Enter a number from 1 to 10!";
        document.body.style.background = "yellow";
        document.body.style.color = "black";
        result.style.color = "black";
        return;
    }

    if (guess === rnumber) {
        result.textContent = "SUCCESS!!!";
        document.body.style.background = "green";
        result.style.color = "black";
        rnumber = Math.floor(Math.random() * 10) + 1;
    } else {
        result.textContent = "FAIL!!!";
        document.body.style.background = "red";
    }

    inp.value = "";
}