function lucky() {
    let query = document.querySelector("input").value;

    if(query !== "") {
        window.location.href = "https://www.google.com/search?q=" + query;
    }
}
const suggestions = ["C programming", "Java", "Python", "Web Development", "DSA", "AI"];

let input = document.querySelector("input");

input.addEventListener("input", function() {
    let value = input.value.toLowerCase();
    let box = document.getElementById("suggestions");
    box.innerHTML = "";

    if(value === "") return;

    suggestions.forEach(item => {
        if(item.toLowerCase().includes(value)) {
            let li = document.createElement("li");
            li.innerText = item;
            li.onclick = () => {
                input.value = item;
                box.innerHTML = "";
            };
            box.appendChild(li);
        }
    });
});
function voiceSearch() {
    let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.onresult = function(event) {
        document.querySelector("input").value = event.results[0][0].transcript;
    };

    recognition.start();
}
function toggleMode() {
    document.body.classList.toggle("light");
}
let form = document.querySelector("form");

form.addEventListener("submit", function() {
    let value = document.querySelector("input").value;
    localStorage.setItem("lastSearch", value);
});