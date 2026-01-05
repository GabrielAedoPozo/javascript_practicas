const title = document.createElement("h1")
title.innerText = "Hello, DOM!"

const button = document.createElement("button")
button.innerText = "click"

button.addEventListener("click", function () {
    title.innerText = "You clicked the button!"
    alert("Button clicked!")
})

document.body.append(title)
document.body.append(button)
