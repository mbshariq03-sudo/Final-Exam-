function validateForm(event) {
    event.preventDefault();

    let name = document.forms["contactForm"]["fname"].value;
    let email = document.forms["contactForm"]["femail"].value;
    let message = document.forms["contactForm"]["fmessage"].value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill out all fields before submitting.");
        return false;
    }

    let alertBox = document.getElementById("conf-alert");
    alertBox.style.display = "block";
    alertBox.innerHTML = "Thank you, " + name + "! Your message has been sent.";
    document.forms["contactForm"].reset();
    return true;
}

function filterProjects(category) {
    let cards = document.getElementsByClassName("card-item");

    for (let i = 0; i < cards.length; i++) {
        if (category === "all") {
            cards[i].style.display = "block";
        } else if (cards[i].classList.contains(category)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}