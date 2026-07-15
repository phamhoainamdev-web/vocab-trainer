const words=[]
const form=document.querySelector("form");
const wordInput=document.querySelector("#word");
const meaningInput=document.querySelector("#meaning");
const ul = document.querySelector("#word-list");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const newWord = {word: wordInput.value,
        meaning: meaningInput.value
    };
    words.push(newWord);
    renderList();
    wordInput.value=""
    meaningInput.value=""
});

function renderList() {    
    while(ul.firstChild) {ul.removeChild(ul.firstChild)}
    for (let i = 0; i < words.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${words[i].word} - ${words[i].meaning}`;
        li.dataset.index = i;
        ul.append(li);
        const button = document.createElement("button")
        button.textContent="Xóa"
        li.append(button)
    }
}
ul.addEventListener("click", function (event) {
    if (event.target.tagName === "BUTTON") {
        const index=Number(event.target.closest("li").dataset.index)
        words.splice(index, 1)
        renderList()
    }
});
