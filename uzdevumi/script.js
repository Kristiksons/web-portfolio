console.log("script.js ir pieslēgts");

// Katrs uzdevums ir objekts ar tekstu un izpildes statusu.
let uzdevumi = [
    { teksts: "Izpildīt programmēšanas darbu", izdarits: false },
    { teksts: "Aiziet uz hokeja treniņu", izdarits: true },
    { teksts: "Pabeigt mājasdarbus", izdarits: false },
    { teksts: "Sakārtot datoru", izdarits: false }
];

// Ielādējam iepriekš saglabātos uzdevumus.
const saglabatie = localStorage.getItem("n13-uzdevumi");

if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

// HTML elementu iegūšana.
const ievade = document.getElementById("jauns");
const pievienotPoga = document.getElementById("pievienot");
const saraksts = document.getElementById("saraksts");
const zina = document.getElementById("zina");
const skaits = document.getElementById("skaits");
const dzestIzdaritosPoga = document.getElementById("dzestIzdaritos");

// Parādām uzdevumus lapā.
function zimetSarakstu() {
    saraksts.innerHTML = "";

    let izdaritoSkaits = 0;

    for (let i = 0; i < uzdevumi.length; i++) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const dzestPoga = document.createElement("button");

        span.textContent = uzdevumi[i].teksts;

        // Ja uzdevums ir izdarīts, pievienojam CSS klasi.
        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izdaritoSkaits++;
        }

        // Uzdevuma atzīmēšana ar klikšķi.
        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });

        // Dzēšanas poga.
        dzestPoga.textContent = "Dzēst";
        dzestPoga.classList.add("dzest");

        dzestPoga.addEventListener("click", function (event) {
            event.stopPropagation();

            uzdevumi.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(span);
        li.appendChild(dzestPoga);
        saraksts.appendChild(li);
    }

    // Atjaunojam uzdevumu skaitu.
    skaits.textContent =
        "Uzdevumi: " + uzdevumi.length +
        ", izdarīti: " + izdaritoSkaits;

    // Saglabājam masīvu pārlūkā.
    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));

    console.log("Uzdevumi:", uzdevumi);
}

// Pievienojam jaunu uzdevumu.
pievienotPoga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }

    uzdevumi.push({
        teksts: teksts,
        izdarits: false
    });

    zina.textContent = "";
    ievade.value = "";

    zimetSarakstu();
});

// Pievienošana ar Enter taustiņu.
ievade.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        pievienotPoga.click();
    }
});

// Dzēšam visus izdarītos uzdevumus.
dzestIzdaritosPoga.addEventListener("click", function () {
    for (let i = uzdevumi.length - 1; i >= 0; i--) {
        if (uzdevumi[i].izdarits) {
            uzdevumi.splice(i, 1);
        }
    }

    zimetSarakstu();
});

// Sākotnēji parādām saglabātos uzdevumus.
zimetSarakstu();