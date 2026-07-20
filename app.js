const words = []
const form = document.querySelector("form");
const wordInput = document.querySelector("#word");
const meaningInput = document.querySelector("#meaning");
const ul = document.querySelector("#word-list");
const flashcard = document.querySelector("#flashcard");
let indexFlashcard = 0;
let isFront = true;
const nextWord = document.querySelector("#next-word");
let message = document.querySelector("#message");
const alertEmptyWord = document.querySelector("#alertEmptyWord")
function renderList() {    
    while(ul.firstChild) {ul.removeChild(ul.firstChild)}
    for (let i = 0; i < words.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${words[i].word} - ${words[i].meaning}`;
        li.dataset.index = i;
        ul.append(li);
        const button = document.createElement("button");
        button.textContent = "Xóa";
        li.append(button);
    }
}

function renderFlashcard() {
    if (words.length === 0) {
        flashcard.textContent = "Hãy thêm từ đầu tiên"
    }
    else {
        if (isFront){
            flashcard.textContent = words[indexFlashcard].word;
        }
        else {
             flashcard.textContent = words[indexFlashcard].meaning;
        }
    }
    if (indexFlashcard !== words.length-1) {
        message.textContent = ""
    }
}

ul.addEventListener("click", function (event) {
    if (event.target.tagName === "BUTTON") {
        const deleteIndex = Number(event.target.closest("li").dataset.index);
        if (deleteIndex < indexFlashcard ){
            indexFlashcard -= 1;
        }
        else if (deleteIndex === indexFlashcard) {
            if (deleteIndex === words.length-1){
                indexFlashcard -= 1;
            }
        }
        indexFlashcard = Math.max(0, indexFlashcard);
        words.splice(deleteIndex, 1);
        renderList();
        renderFlashcard();
    }
});


flashcard.addEventListener("click", function (event) {
    isFront = !isFront;
    renderFlashcard();
});
nextWord.addEventListener("click", function(event) {
    if (indexFlashcard === words.length-1) {
        message.textContent = "Bạn đã học xong tất cả các từ"}
    else {
        indexFlashcard += 1;}
    isFront = true;
    renderFlashcard();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const newWord = {word: wordInput.value.trim(),
        meaning: meaningInput.value.trim()
    };
    if (newWord.word === "" || newWord.meaning === "") {
        alertEmptyWord.textContent = "Vui lòng nhập đầy đủ"
        return
    }
    words.push(newWord);
    alertEmptyWord.textContent = "";
    renderList();
    renderFlashcard();
    wordInput.value = "";
    meaningInput.value = "";
});
