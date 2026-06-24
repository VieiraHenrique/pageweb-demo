document.querySelector("a").addEventListener("mouseenter", () => {
    let prenom = prompt("Quel est ton nom?");
    document.querySelector("h1").innerHTML = `Bonjour ${prenom}!`;
});
