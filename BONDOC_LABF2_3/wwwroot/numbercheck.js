const form = document.getElementById("numForm");
const input = document.getElementById("numInput");
const echoEl = document.getElementById("echo");
const resultEl = document.getElementById("result");
const errorsEl = document.getElementById("errors");

// classify input
function classify(raw) {
    const s = String(raw ?? "").trim();
    if (!s) return null;                         // empty/spaces treated as error (not a result)
    if (!/^[+-]?\d+$/.test(s)) return "Jollibee"; // letters/symbols: invalid = Jollibee (result)
    const n = Number(s);
    if (!Number.isFinite(n) || !Number.isInteger(n)) return "Jollibee";
    return (Math.abs(n) % 2 === 1) ? "Bee" : "Jolly";
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // clear old state
    errorsEl.innerHTML = "";
    errorsEl.hidden = true;
    resultEl.textContent = "";
    resultEl.hidden = true;

    // echo exactly like the sample
    echoEl.textContent = `Enter the number you want to check: ${input.value}\n`;

    const verdict = classify(input.value);

    if (verdict === null) {
        // empty or spaces only will show error only, not results
        const li = document.createElement("li");
        li.textContent = "Input cannot be empty or spaces only.";
        errorsEl.appendChild(li);
        errorsEl.hidden = false;

        input.focus();
        return;
    }

    // valid or non-integer (letters/symbols) will show result
    resultEl.textContent = `Result:\n\n${input.value} -> ${verdict}`;
    resultEl.hidden = false;

    input.focus();
    input.select();
});

// reset
form.addEventListener("reset", () => {
    setTimeout(() => {
        echoEl.textContent = "";
        resultEl.textContent = "";
        resultEl.hidden = true;
        errorsEl.innerHTML = "";
        errorsEl.hidden = true;
        input.value = "";
        input.focus();
    }, 0);
});
