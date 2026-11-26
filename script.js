
let personen = [];

const personenBereich = document.getElementById("personen");
const addPersonButton = document.getElementById("addPersonButton");

function personHinzufuegen() {

    if (personen.length >= 8) {
        alert("Du kannst maximal 8 Personen hinzufügen!");
        return;
    }

    const neuePerson = {
        name: "Person " + (personen.length + 1),
        anzahl: 0
    };

    personen.push(neuePerson);

    personenAnzeigen();
    gesamtBerechnen();
}

addPersonButton.addEventListener("click", personHinzufuegen);


function personenAnzeigen() {

    personenBereich.innerHTML = "";

    personen.forEach((person, index) => {

        let durchschnitt = 0;

        if (vergangeneSekunden > 0) {
            durchschnitt = person.anzahl / (vergangeneSekunden / 60);
        }

        const personElement = document.createElement("div");

        personElement.className = "person";

        personElement.innerHTML = `
            <h2>${person.name}</h2>

            <p>Anzahl: ${person.anzahl}</p>

            <p>Durchschnitt: ${durchschnitt.toFixed(2)} pro Minute</p>

            <button onclick="zaehlerAendern(${index}, 1)">+</button>

            <button onclick="zaehlerAendern(${index}, -1)">-</button>

            <button onclick="nameAendern(${index})">Namen ändern</button>

            <button onclick="personLoeschen(${index})">Person löschen</button>
        `;

        personenBereich.appendChild(personElement);
    });
}


function zaehlerAendern(index, wert) {

    personen[index].anzahl += wert;

    if (personen[index].anzahl < 0) {
        personen[index].anzahl = 0;
    }

    personenAnzeigen();
    gesamtBerechnen();
}


function nameAendern(index) {

    let neuerName = prompt("Wie soll die Person heißen?");

    if (neuerName !== null && neuerName.trim() !== "") {

        personen[index].name = neuerName.trim();

        personenAnzeigen();
    }
}


function personLoeschen(index) {

    personen.splice(index, 1);

    personenAnzeigen();
    gesamtBerechnen();
}


let vergangeneSekunden = 0;
let timerIntervall = null;


function timerAnzeigen() {

    let minuten = Math.floor(vergangeneSekunden / 60);
    let sekunden = vergangeneSekunden % 60;

    document.getElementById("timerAnzeige").textContent =
        String(minuten).padStart(2, "0") + ":" +
        String(sekunden).padStart(2, "0");
}


function timerStarten() {

    if (timerIntervall !== null) {
        return;
    }

    timerIntervall = setInterval(() => {

        vergangeneSekunden++;

        timerAnzeigen();
        personenAnzeigen();
        gesamtBerechnen();

    }, 1000);
}


function timerStoppen() {

    clearInterval(timerIntervall);
    timerIntervall = null;
}


function timerZuruecksetzen() {

    timerStoppen();

    vergangeneSekunden = 0;

    timerAnzeigen();
    personenAnzeigen();
    gesamtBerechnen();
}


document.getElementById("startButton")
    .addEventListener("click", timerStarten);

document.getElementById("stopButton")
    .addEventListener("click", timerStoppen);

document.getElementById("resetButton")
    .addEventListener("click", timerZuruecksetzen);


function gesamtBerechnen() {

    let gesamtAnzahl = 0;

    personen.forEach((person) => {
        gesamtAnzahl += person.anzahl;
    });

    let durchschnitt = 0;

    if (vergangeneSekunden > 0) {
        durchschnitt = gesamtAnzahl / (vergangeneSekunden / 60);
    }

    document.getElementById("gesamtAnzahl").textContent =
        gesamtAnzahl;

    document.getElementById("gesamtDurchschnitt").textContent =
        durchschnitt.toFixed(2);
}


timerAnzeigen();
personenAnzeigen();
gesamtBerechnen();
