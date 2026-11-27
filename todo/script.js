console.log("script.js ir pieslēgts");

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const saraksts = document.getElementById("saraksts");
const zina = document.getElementById("zina");
const skaits = document.getElementById("skaits");
const dzestIzdaritos = document.getElementById("dzestIzdaritos");

function atjaunotSkaitu() {
    skaits.textContent = saraksts.children.length;
}

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }

    zina.textContent = "";

    const li = document.createElement("li");
    const span = document.createElement("span");
    const dzestPoga = document.createElement("button");

    span.textContent = teksts;
    dzestPoga.textContent = "Dzēst";
    dzestPoga.classList.add("dzest-rinda");

    li.appendChild(span);
    li.appendChild(dzestPoga);

    li.addEventListener("click", function () {
        li.classList.toggle("izdarits");
    });

    dzestPoga.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
        atjaunotSkaitu();
    });

    saraksts.appendChild(li);

    ievade.value = "";
    ievade.focus();

    atjaunotSkaitu();
});

ievade.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        poga.click();
    }
});

dzestIzdaritos.addEventListener("click", function () {
    const izdaritie = saraksts.querySelectorAll("li.izdarits");

    izdaritie.forEach(function (li) {
        li.remove();
    });

    atjaunotSkaitu();
});