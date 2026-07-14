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
        ul.append(li);

    }
}