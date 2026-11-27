console.log("script.js ir pieslēgts");

const hobiji = [
    "Hokejs",
    "Videospēles",
    "Automašīnas",
    "Programmēšana",
    "Ēdienu gatavošana"
];

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const saraksts = document.getElementById("saraksts");
const zina = document.getElementById("zina");
const skaits = document.getElementById("skaits");
const jauktPoga = document.getElementById("jaukt");
const kartotPoga = document.getElementById("kartot");
const nejaušsPoga = document.getElementById("nejaušs");

console.log("Hobiju skaits:", hobiji.length);
console.log("Pirmais hobijs:", hobiji[0]);
console.log("Sestais hobijs:", hobiji[5]);

for (let i = 0; i < hobiji.length; i++) {
    console.log(i, hobiji[i]);
}

function zimetSarakstu() {
    saraksts.innerHTML = "";

    for (let i = 0; i < hobiji.length; i++) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const dzestPoga = document.createElement("button");

        span.textContent = hobiji[i];
        dzestPoga.textContent = "Dzēst";
        dzestPoga.classList.add("dzest");

        dzestPoga.addEventListener("click", function () {
            hobiji.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(span);
        li.appendChild(dzestPoga);
        saraksts.appendChild(li);
    }

    skaits.textContent = "Hobiji: " + hobiji.length;
}

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti hobiju!";
        return;
    }

    if (hobiji.some(function (h) {
        return h.toLowerCase() === teksts.toLowerCase();
    })) {
        zina.textContent = "Tāds jau ir!";
        return;
    }

    zina.textContent = "";
    hobiji.push(teksts);
    zimetSarakstu();

    console.log("Hobiji:", hobiji);

    ievade.value = "";
    ievade.focus();
});

ievade.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        poga.click();
    }
});

jauktPoga.addEventListener("click", function () {
    for (let i = hobiji.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const k = hobiji[i];

        hobiji[i] = hobiji[j];
        hobiji[j] = k;
    }

    zimetSarakstu();
});

kartotPoga.addEventListener("click", function () {
    hobiji.sort(function (a, b) {
        return a.localeCompare(b, "lv");
    });

    zimetSarakstu();
});

nejaušsPoga.addEventListener("click", function () {
    if (hobiji.length === 0) {
        zina.textContent = "Nav neviena hobija!";
        return;
    }

    const i = Math.floor(Math.random() * hobiji.length);
    zina.textContent = "Nejaušs hobijs: " + hobiji[i];
});

zimetSarakstu();