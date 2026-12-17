"use strict";
const koeficientyAktivity = {
    sedavá: 1.2,
    lehká: 1.375,
    střední: 1.55,
    vysoká: 1.725
};
const zaznamy = [];
function vypocitejBMR(hmotnost, vyskaCm, vek, pohlavi) {
    const zaklad = 10 * hmotnost + 6.25 * vyskaCm - 5 * vek;
    return zaklad + (pohlavi === "muž" ? 5 : -161);
}
function popisAktivity(aktivita) {
    const popisy = {
        sedavá: "Sedavý režim",
        lehká: "Lehká aktivita",
        střední: "Střední aktivita",
        vysoká: "Vysoká aktivita"
    };
    return popisy[aktivita];
}
const formular = document.querySelector("#metabolismus-form");
const jmenoInput = document.querySelector("#jmeno");
const vekInput = document.querySelector("#vek");
const pohlaviInput = document.querySelector("#pohlavi");
const hmotnostInput = document.querySelector("#hmotnost");
const vyskaInput = document.querySelector("#vyska");
const aktivitaInput = document.querySelector("#aktivita");
const razeniInput = document.querySelector("#razeni");
const radky = document.querySelector("#radky");
const tabulka = document.querySelector("#tabulka");
const tableHint = document.querySelector("#table-hint");
const prazdne = document.querySelector("#prazdne");
const pocet = document.querySelector("#pocet");
const stav = document.querySelector("#stav");
const vymazat = document.querySelector("#vymazat");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
if (!formular || !jmenoInput || !vekInput || !pohlaviInput || !hmotnostInput ||
    !vyskaInput || !aktivitaInput || !razeniInput || !radky || !tabulka ||
    !tableHint ||
    !prazdne || !pocet || !stav || !vymazat || !themeToggle || !themeToggleLabel) {
    throw new Error("V HTML chybí některý požadovaný prvek.");
}
function nastavTmavyRezim(tmavy) {
    document.body.dataset.theme = tmavy ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(tmavy));
    themeToggle.setAttribute("aria-label", tmavy ? "Zapnout světlý režim" : "Zapnout tmavý režim");
    themeToggleLabel.textContent = tmavy ? "Zapnout světlý režim" : "Zapnout tmavý režim";
}
nastavTmavyRezim(true);
themeToggle.addEventListener("click", () => {
    nastavTmavyRezim(document.body.dataset.theme !== "dark");
});
function seradZaznamy() {
    const zpusob = razeniInput.value;
    zaznamy.sort((a, b) => {
        if (zpusob === "bmr-vzestupne") {
            return a.bazalniMetabolismus - b.bazalniMetabolismus;
        }
        if (zpusob === "bmr-sestupne") {
            return b.bazalniMetabolismus - a.bazalniMetabolismus;
        }
        return a.jmeno.localeCompare(b.jmeno, "cs");
    });
}
function vykresliTabulku() {
    seradZaznamy();
    radky.replaceChildren();
    zaznamy.forEach((zaznam, index) => {
        const tr = document.createElement("tr");
        const hodnoty = [
            String(index + 1),
            zaznam.jmeno,
            String(zaznam.vek),
            zaznam.pohlavi === "žena" ? "Žena" : "Muž",
            `${zaznam.hmotnost.toLocaleString("cs-CZ")} kg`,
            `${zaznam.vyska.toLocaleString("cs-CZ")} cm`,
            `${Math.round(zaznam.bazalniMetabolismus).toLocaleString("cs-CZ")} kcal`,
            popisAktivity(zaznam.aktivita),
            `${Math.round(zaznam.denniVydej).toLocaleString("cs-CZ")} kcal`
        ];
        hodnoty.forEach((hodnota) => {
            const td = document.createElement("td");
            td.textContent = hodnota;
            tr.appendChild(td);
        });
        const akce = document.createElement("td");
        const tlacitkoSmazat = document.createElement("button");
        tlacitkoSmazat.type = "button";
        tlacitkoSmazat.className = "button delete-button";
        tlacitkoSmazat.textContent = "Smazat";
        tlacitkoSmazat.setAttribute("aria-label", `Smazat záznam: ${zaznam.jmeno}`);
        tlacitkoSmazat.addEventListener("click", () => {
            const index = zaznamy.indexOf(zaznam);
            if (index === -1) {
                return;
            }
            zaznamy.splice(index, 1);
            vykresliTabulku();
            stav.textContent = `Záznam pro ${zaznam.jmeno} byl smazán.`;
        });
        akce.appendChild(tlacitkoSmazat);
        tr.appendChild(akce);
        radky.appendChild(tr);
    });
    const n = zaznamy.length;
    pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
    tabulka.hidden = n === 0;
    tableHint.hidden = n === 0;
    prazdne.hidden = n !== 0;
}
formular.addEventListener("submit", (udalost) => {
    udalost.preventDefault();
    const jmeno = jmenoInput.value.trim();
    const vek = Number(vekInput.value);
    const pohlavi = pohlaviInput.value;
    const hmotnost = Number(hmotnostInput.value);
    const vyska = Number(vyskaInput.value);
    const aktivita = aktivitaInput.value;
    if (!jmeno || !formular.reportValidity()) {
        stav.textContent = "Zkontrolujte prosím vyplněné údaje.";
        return;
    }
    const bazalniMetabolismus = vypocitejBMR(hmotnost, vyska, vek, pohlavi);
    const denniVydej = bazalniMetabolismus * koeficientyAktivity[aktivita];
    zaznamy.push({
        jmeno,
        vek,
        pohlavi,
        hmotnost,
        vyska,
        aktivita,
        bazalniMetabolismus,
        denniVydej
    });
    vykresliTabulku();
    formular.reset();
    stav.textContent = `Výpočet pro ${jmeno} byl přidán do tabulky.`;
});
razeniInput.addEventListener("change", vykresliTabulku);
vymazat.addEventListener("click", () => {
    zaznamy.length = 0;
    vykresliTabulku();
    stav.textContent = "Všechny záznamy byly vymazány.";
});
