document.addEventListener("DOMContentLoaded", () => {
    const mainContain = document.getElementById("main-contain");
    const first = document.getElementById("first");
    const second = document.getElementById("second");
    const therd = document.getElementById("therd");

    first.style.display = "none";
    second.style.display = "none";
    therd.style.display = "none";

    document.getElementById("cheleng1").addEventListener("click", () => {
        mainContain.style.display = "none";
        first.style.display = "flex";
    });
    document.getElementById("cheleng2").addEventListener("click", () => {
        mainContain.style.display = "none";
        second.style.display = "flex";
    });
    document.getElementById("cheleng3").addEventListener("click", () => {
        mainContain.style.display = "none";
        therd.style.display = "flex";
    });

    document.querySelectorAll(".goback").forEach(btn => {
        btn.addEventListener("click", () => {
            first.style.display = "none";
            second.style.display = "none";
            therd.style.display = "none";
            mainContain.style.display = "flex";
        });
    });

    const tests = {
        first: {
            funcName: "flip",
            textareaId: "codeinput1",
            cases: [
                { input: "hello", expected: "olleh" },
                { input: "CodeLoop", expected: "pooLedoC" }
            ],
            hint: "Reverse a string!"
        },
        second: {
            funcName: "findSecondLargest",
            textareaId: "codeinput2",
            cases: [
                { input: [3, 7, 2, 9, 5], expected: 7 },
                { input: [1, 2, 2, 3], expected: 2 }
            ],
            hint: "Return the second largest number!"
        },
        therd: {
            funcName: "cipher",
            textareaId: "codeinput3",
            cases: [
                { input: "abc", expected: "def" },
                { input: "xyz", expected: "abc" }
            ],
            hint: "Shift every letter +3 in the alphabet."
        }
    };

    first.querySelector("button").addEventListener("click", () => checkAnswer("first"));
    second.querySelector("button").addEventListener("click", () => checkAnswer("second"));
    therd.querySelector("button").addEventListener("click", () => checkAnswer("therd"));

    function checkAnswer(id) {
        const container = document.getElementById(id);
        const code = container.querySelector("textarea").value;
        let resultMsg = container.querySelector(".result-msg");

        if (!resultMsg) {
            resultMsg = document.createElement("p");
            resultMsg.className = "result-msg";
            container.querySelector(".rightside").appendChild(resultMsg);
        }

        try {
            const testSet = tests[id];

            // Wrap user code to return the function
            const userFunc = new Function(`${code}; return ${testSet.funcName};`)();

            if (typeof userFunc !== "function") throw new Error(`Function ${testSet.funcName} is not defined`);

            let passedAll = true;
            for (const t of testSet.cases) {
                if (userFunc(t.input) !== t.expected) {
                    passedAll = false;
                    break;
                }
            }

            if (passedAll) {
                resultMsg.textContent = "✅ Correct!";
                resultMsg.style.color = "#00ff88";
            } else {
                resultMsg.textContent = "❌ Try again! " + testSet.hint;
                resultMsg.style.color = "#ff3366";
            }
        } catch (err) {
            resultMsg.textContent = "⚠️ Error in your code: " + err.message;
            resultMsg.style.color = "#ffaa00";
        }
    }

});
