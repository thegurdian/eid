function generateMessage() {
    const name = document.getElementById("nameInput").value;
    const messageBox = document.getElementById("messageBox");

    if (name.trim() === "") {
        messageBox.innerHTML = "⚠️ Please enter your name!";
        messageBox.style.opacity = 1;
        return;
    }

    // Save name
    localStorage.setItem("username", name);

    const message = `
        🌙 Eid Mubarak, ${name}! 🌙 <br><br>
        May Allah bless you with happiness, success, and peace 🤍<br>
        May your life be filled with نور (light) and بركة (blessings)
    `;

    messageBox.innerHTML = message;
    messageBox.style.opacity = 1;
}

function getSalami() {
    const salamiBox = document.getElementById("salamiBox");
    const sound = document.getElementById("sound");

    const salamiOptions = [
        "50৳ 💸",
        "100৳ 😄",
        "200৳ 😍",
        "500৳ 🤑",
        "1000৳ 👑 JACKPOT!",
        "Better luck next Eid 😂"
    ];

    const random = salamiOptions[Math.floor(Math.random() * salamiOptions.length)];

    salamiBox.innerHTML = `🎁 You received: ${random}`;
    salamiBox.style.opacity = 1;

    // Play sound
    sound.play();

    // Save last salami
    localStorage.setItem("lastSalami", random);
}

/* Show previous user data */
window.onload = function() {
    const name = localStorage.getItem("username");
    const lastSalami = localStorage.getItem("lastSalami");

    if (name) {
        document.getElementById("nameInput").value = name;
    }

    if (name && lastSalami) {
        document.getElementById("salamiBox").innerHTML =
            `Welcome back ${name}! Last time you got ${lastSalami} 🎁`;
        document.getElementById("salamiBox").style.opacity = 1;
    }
};