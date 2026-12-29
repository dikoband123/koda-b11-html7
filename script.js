const calButton = document.querySelectorAll("button");
const result = document.querySelector(".screen");

result.textContent = "0";

calButton.forEach((btn) => {
    btn.addEventListener("click", function (button) {
        const press = button.target.textContent;

        if (result.textContent === "0" && !isNaN(press)) {
            result.textContent = press;
        } else {
            if (press === "C") {
                result.textContent = "0";
            } else if (press === "DEL") {
                if (result.textContent.length > 1) {
                    result.textContent = result.textContent.slice(0, -1);
                } else {
                    result.textContent = "0";
                }
            } else if (press === "=") {
                result.textContent = eval(result.textContent.replaceAll("x", "*"));
            } else {
                result.textContent += press;
            }
        }
    });
});
