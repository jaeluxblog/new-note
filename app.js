function scrollToSection() {
    document.getElementById("health").scrollIntoView({ behavior: "smooth" });
}

// PRODUCTIVITY TIPS
function showTips() {
    const tips = [
        "Plan your day the night before",
        "Avoid distractions",
        "Use time-blocking technique",
        "Take short breaks",
        "Stay consistent"
    ];

    const list = document.getElementById("tips");
    list.innerHTML = "";

    tips.forEach(tip => {
        let li = document.createElement("li");
        li.textContent = tip;
        list.appendChild(li);
    });
}

// SUBSCRIBE FUNCTION
function subscribe() {
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    if (email === "") {
        message.textContent = "Please enter a valid email!";
        message.style.color = "red";
    } else {
        message.textContent = "Subscribed successfully!";
        message.style.color = "green";
    }
}