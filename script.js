
function enterSystem() {
    document.querySelector(".hero").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
}

function openResearch(name) {
    const details = document.getElementById("details");

    const research = {
        "ASTRONOMY": "Kara delikler, ötegezegenler, elektromanyetik spektrum ve uzay araştırmaları.",
        "NEUROSCIENCE": "İnsan beyninin hafıza, uyku, öğrenme ve sinir ağı mekanizmaları.",
        "ARTIFICIAL INTELLIGENCE": "Makine öğrenmesi, veri sınıflandırma ve tahmin algoritmaları.",
        "PSYCHOLOGY": "Algı, dikkat, karar verme ve bilişsel davranışlar."
    };

    details.innerHTML = `
        <p class="eyebrow">RESEARCH DATABASE / ACCESS GRANTED</p>
        <h2>${name}</h2>
        <p>${research[name]}</p>
        <br>
        <button onclick="closeDetails()">CLOSE FILE</button>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({ behavior: "smooth" });
}

function closeDetails() {
    document.getElementById("details").classList.add("hidden");
}

function startMission() {
    const details = document.getElementById("details");

    details.innerHTML = `
        <p class="eyebrow">MISSION TL-001 / CLASSIFIED</p>
        <h2>THE SILENT SIGNAL</h2>
        <p>Antarktika araştırma istasyonundan gelen sinyalin
        frekansı 1420 MHz olarak kaydedilmiştir.</p>
        <br>
        <p>Bu frekansın astronomide neden önemli olduğunu araştır.</p>
        <br>
        <p><strong>QUESTION:</strong> 1420 MHz hangi atomun
        hidrojen geçişiyle ilişkilidir?</p>
        <br>
        <input id="answer" placeholder="ENTER YOUR ANSWER">
        <button onclick="checkAnswer()">SUBMIT</button>
        <p id="result"></p>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({ behavior: "smooth" });
}

function checkAnswer() {
    const answer = document.getElementById("answer").value.trim().toLowerCase();
    const result = document.getElementById("result");

    if (answer === "hidrojen" || answer === "hydrogen") {
        result.innerHTML = "ACCESS GRANTED. MISSION COMPLETED.";
        result.style.color = "#8bba9b";
    } else {
        result.innerHTML = "ACCESS DENIED. TRY AGAIN.";
        result.style.color = "#bd4550";
    }
}

function enterSystem() {
    document.querySelector(".hero").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
}

function openResearch(name) {
    const details = document.getElementById("details");

    const research = {
        "ASTRONOMY": "Kara delikler, ötegezegenler, elektromanyetik spektrum ve uzay araştırmaları.",
        "NEUROSCIENCE": "İnsan beyninin hafıza, uyku, öğrenme ve sinir ağı mekanizmaları.",
        "ARTIFICIAL INTELLIGENCE": "Makine öğrenmesi, veri sınıflandırma ve tahmin algoritmaları.",
        "PSYCHOLOGY": "Algı, dikkat, karar verme ve bilişsel davranışlar."
    };

    details.innerHTML = `
        <p class="eyebrow">RESEARCH DATABASE / ACCESS GRANTED</p>
        <h2>${name}</h2>
        <p>${research[name]}</p>
        <br>
        <button onclick="closeDetails()">CLOSE FILE</button>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({ behavior: "smooth" });
}

function closeDetails() {
    document.getElementById("details").classList.add("hidden");
}

function startMission() {
    const details = document.getElementById("details");

    details.innerHTML = `
        <p class="eyebrow">MISSION TL-001 / CLASSIFIED</p>
        <h2>THE SILENT SIGNAL</h2>
        <p>Antarktika araştırma istasyonundan gelen sinyalin
        frekansı 1420 MHz olarak kaydedilmiştir.</p>
        <br>
        <p>Bu frekansın astronomide neden önemli olduğunu araştır.</p>
        <br>
        <p><strong>QUESTION:</strong> 1420 MHz hangi atomun
        hidrojen geçişiyle ilişkilidir?</p>
        <br>
        <input id="answer" placeholder="ENTER YOUR ANSWER">
        <button onclick="checkAnswer()">SUBMIT</button>
        <p id="result"></p>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({ behavior: "smooth" });
}


function checkAnswer() {
    const answer = document.getElementById("answer").value.trim().toLowerCase();
    const result = document.getElementById("result");

    let credits = Number(localStorage.getItem("credits") || 0);

    if (answer === "hidrojen" || answer === "hydrogen") {

        if (localStorage.getItem("mission001") !== "completed") {
            credits += 100;
            localStorage.setItem("credits", credits);
            localStorage.setItem("mission001", "completed");
        }

        result.innerHTML = "ACCESS GRANTED. MISSION COMPLETED.";
        result.style.color = "#8bba9b";

        updateCredits();

    } else {
        result.innerHTML = "ACCESS DENIED. TRY AGAIN.";
        result.style.color = "#bd4550";
    }
}

function updateCredits() {
    const credits = localStorage.getItem("credits") || 0;
    const display = document.getElementById("credits");

    if (display) {
        display.innerText = String(credits).padStart(3, "0");
    }
}

document.addEventListener("DOMContentLoaded", updateCredits);


function openFile(id) {

    const files = {
        1: {
            title: "THE ANTARCTIC SIGNAL",
            department: "ASTROPHYSICS",
            content: "A fictional research station has recorded a signal at 1420 MHz. This frequency is associated with the neutral hydrogen 21 cm spectral line. Researchers must investigate its astronomical significance."
        },

        2: {
            title: "HUMAN MEMORY",
            department: "NEUROSCIENCE",
            content: "This fictional experiment investigates how sleep, attention and memory consolidation interact. Examine the research variables and identify possible explanations."
        },

        3: {
            title: "THE PREDICTION",
            department: "ARTIFICIAL INTELLIGENCE",
            content: "An experimental machine learning model has generated an unusual prediction. Your task is to investigate its training data, accuracy and possible sources of bias."
        }
    };

    const file = files[id];

    const details = document.getElementById("details");

    details.innerHTML = `
        <p class="eyebrow">CLASSIFIED DOCUMENT / ${file.department}</p>
        <h2>${file.title}</h2>
        <p>${file.content}</p>
        <br>
        <p style="color:#bd4550">DOCUMENT STATUS: RESTRICTED</p>
        <br>
        <button onclick="closeDetails()">CLOSE FILE</button>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({behavior:"smooth"});
}

window.openFile = function(id) {

    const files = {
        1: {
            title: "THE ANTARCTIC SIGNAL",
            department: "ASTROPHYSICS",
            content: "A fictional research station has recorded a signal at 1420 MHz. This frequency is associated with the neutral hydrogen 21 cm spectral line."
        },
        2: {
            title: "HUMAN MEMORY",
            department: "NEUROSCIENCE",
            content: "This research investigates sleep, attention and memory consolidation."
        },
        3: {
            title: "THE PREDICTION",
            department: "ARTIFICIAL INTELLIGENCE",
            content: "An experimental machine learning model has generated an unusual prediction. Investigate its training data and accuracy."
        }
    };

    const file = files[id];
    const details = document.getElementById("details");

    if (!file || !details) {
        alert("FILE NOT FOUND");
        return;
    }

    details.innerHTML = `
        <p class="eyebrow">CLASSIFIED DOCUMENT</p>
        <h2>${file.title}</h2>
        <p>DEPARTMENT: ${file.department}</p>
        <br>
        <p>${file.content}</p>
        <br>
        <p style="color:#bd4550">DOCUMENT STATUS: RESTRICTED</p>
        <br>
        <button onclick="closeDetails()">CLOSE FILE</button>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({behavior:"smooth"});
};

window.showStation = function(location) {

    const stations = {
        antarctica: {
            name: "ANTARCTICA STATION",
            code: "STATION 001",
            status: "ACTIVE",
            description: "A mysterious 1420 MHz signal is under investigation."
        },

        atlantic: {
            name: "NORTH ATLANTIC",
            code: "STATION 002",
            status: "MONITORING",
            description: "Atmospheric and oceanic observation operations."
        },

        pacific: {
            name: "PACIFIC RESEARCH CENTER",
            code: "STATION 003",
            status: "ACTIVE",
            description: "Artificial intelligence research and data analysis."
        }
    };

    const station = stations[location];
    const details = document.getElementById("details");

    details.innerHTML = `
        <p class="eyebrow">${station.code}</p>
        <h2>${station.name}</h2>
        <p>STATUS: ${station.status}</p>
        <br>
        <p>${station.description}</p>
        <br>
        <button onclick="closeDetails()">CLOSE STATION</button>
    `;

    details.classList.remove("hidden");
    details.scrollIntoView({behavior:"smooth"});
};

window.solveCipher = function() {

    const answer = document
        .getElementById("cipherAnswer")
        .value.trim().toUpperCase()
        .replace(/\s+/g, " ");

    const result = document.getElementById("cipherResult");

    if (answer === "THEY ARE WATCHING") {

        if (localStorage.getItem("cipher001") !== "completed") {
            let credits = Number(localStorage.getItem("credits") || 0);
            credits += 150;

            localStorage.setItem("credits", credits);
            localStorage.setItem("cipher001", "completed");

            updateCredits();
        }

        result.innerHTML = "MESSAGE DECRYPTED. +150 CREDITS.";
        result.style.color = "#8bba9b";

    } else {
        result.innerHTML = "DECRYPTION FAILED. TRY AGAIN.";
        result.style.color = "#bd4550";
    }
};

window.solveCipher = function() {
    const answer = document.getElementById("cipherAnswer")
        .value.trim().toUpperCase().replace(/\s+/g, " ");

    const result = document.getElementById("cipherResult");

    if (answer === "THEY ARE WATCHING") {

        if (localStorage.getItem("cipher001") !== "completed") {
            let credits = Number(localStorage.getItem("credits") || 0);
            credits += 150;
            localStorage.setItem("credits", credits);
            localStorage.setItem("cipher001", "completed");
            updateCredits();
        }

        result.innerHTML = "MESSAGE DECRYPTED. +150 CREDITS.";
        result.style.color = "#8bba9b";

    } else {
        result.innerHTML = "DECRYPTION FAILED. TRY AGAIN.";
        result.style.color = "#bd4550";
    }
};
window.solveCipher = function() {

    const answer = document.getElementById("cipherAnswer")
        .value.trim().toUpperCase().replace(/\s+/g, " ");

    const result = document.getElementById("cipherResult");

    if (answer === "THEY ARE WATCHING") {

        if (localStorage.getItem("cipher001") !== "completed") {

            let credits = Number(localStorage.getItem("credits") || 0);

            credits += 150;

            localStorage.setItem("credits", credits);
            localStorage.setItem("cipher001", "completed");

            updateCredits();
        }

        result.innerHTML = "MESSAGE DECRYPTED. +150 CREDITS.";
        result.style.color = "#8bba9b";

    } else {

        result.innerHTML = "DECRYPTION FAILED. TRY AGAIN.";
        result.style.color = "#bd4550";

    }
};
