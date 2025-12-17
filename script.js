function insert(num) {
    const result = document.getElementById("result");
    result.value += num;
}

function clearDisplay() {
    document.getElementById("result").value = "";
}

function del() {
    const result = document.getElementById("result");
    result.value = result.value.slice(0, -1);
}

function calculate() {
    try {
        const result = document.getElementById("result");
        result.value = eval(result.value);
    } catch {
        alert("Expressão inválida!");
    }
}
