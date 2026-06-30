document.addEventListener("DOMContentLoaded", () => {

    const display = document.getElementById("display");
    const buttons = document.querySelectorAll("button");
    const splash = document.getElementById("splash");

    let expression = "";

    // Splash screen fix (smooth iPhone style)
    setTimeout(() => {
        if (splash) {
            splash.style.opacity = "0";
            setTimeout(() => splash.style.display = "none", 500);
        }
    }, 1000);

    // Button click handling
    buttons.forEach(button => {
        button.addEventListener("click", () => {

            let value = button.innerText;

            if (value === "AC") {
                expression = "";
                display.value = "";
                return;
            }

            if (value === "⌫") {
                expression = expression.slice(0, -1);
                display.value = expression;
                return;
            }

            if (value === "=") {
                calculate();
                return;
            }

            // Convert UI symbols → JS operators
            if (value === "×") value = "*";
            if (value === "÷") value = "/";

            expression += value;
            display.value = expression;
        });
    });

    // Keyboard support (fixed same system)
    document.addEventListener("keydown", (event) => {

        const key = event.key;

        if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
            expression += key;
            display.value = expression;
        }

        if (key === "Enter") {
            calculate();
        }

        if (key === "Backspace") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

        if (key === "Escape") {
            expression = "";
            display.value = "";
        }
    });

    // Safe calculator engine
    function calculate() {
        try {
            // prevent empty crash
            if (expression.trim() === "") return;

            expression = eval(expression).toString();
            display.value = expression;
        } catch {
            display.value = "Error";
            expression = "";
        }
    }

});