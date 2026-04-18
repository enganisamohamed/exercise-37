const colorPicker = document.querySelector("#colorPicker");
        const preview = document.querySelector("#preview");
        const history = document.querySelector("#history");
        const clearBtn = document.querySelector("#clearBtn");

        colorPicker.addEventListener("input", function () {
            const selectedColor = colorPicker.value;

            preview.style.backgroundColor = selectedColor;

            const colorItem = document.createElement("div");
            colorItem.classList.add("color-item");

            const colorBox = document.createElement("div");
            colorBox.classList.add("color-box");
            colorBox.style.backgroundColor = selectedColor;

            const colorCode = document.createElement("div");
            colorCode.classList.add("color-code");
            colorCode.textContent = selectedColor;

            colorCode.style.color = selectedColor;

            colorItem.appendChild(colorBox);
            colorItem.appendChild(colorCode);
            history.appendChild(colorItem);
        });

        clearBtn.addEventListener("click", function () {
            history.innerHTML = "";
        });