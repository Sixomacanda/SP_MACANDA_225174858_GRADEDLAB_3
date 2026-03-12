let sentenceInput = document.getElementById("sentence");
let countInput = document.getElementById("sent-count");
let executeBtn = document.getElementById("Execute");
let wordsDiv = document.getElementById("words");
let countDiv = document.getElementById("count");

executeBtn.onclick = function () {
    let sentence = sentenceInput.value;
    let cleanedSentence = sentence.replace(/[^\w\s]/g, "");
    let words = cleanedSentence.trim().split(" ");
    wordsDiv.innerHTML = "";
    let count = 0;

    words.forEach(word => {
        if (word !== "") {
            let span = document.createElement("span");
            span.textContent = word;
            wordsDiv.appendChild(span);
            count++;
        }
    });

    countInput.value = count;
    countDiv.textContent = "Number of words: " + count;
};