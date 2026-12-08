let italKod = "";
let meret = "S";
let egyenleg = 0;
let ar = 0;

const kijelzoItal = document.getElementById("kijelzo-ital");
const kijelzoMeret = document.getElementById("kijelzo-meret");
const kijelzoAr = document.getElementById("kijelzo-ar");
const kijelzoStatusz = document.getElementById("kijelzo-statusz");
const egyenlegInput = document.getElementById("egyenleg-input");

document.getElementById("btn-k1").addEventListener("click", () => italKivalaszt("K1"));
document.getElementById("btn-k2").addEventListener("click", () => italKivalaszt("K2"));
document.getElementById("btn-t1").addEventListener("click", () => italKivalaszt("T1"));

document.getElementById("btn-s").addEventListener("click", () => meretKivalaszt("S"));
document.getElementById("btn-m").addEventListener("click", () => meretKivalaszt("M"));
document.getElementById("btn-l").addEventListener("click", () => meretKivalaszt("L"));

document.getElementById("btn-fizetes").addEventListener("click", fizetesEllenorzes);

function italKivalaszt(kod) {
    italKod = kod;
    elsoFeladatInfo(italKod);
    szamolas();
}

function meretKivalaszt(valasztottMeret) {
    meret = valasztottMeret;
    szamolas();
}

function szamolas() {
    ar = 0;
    let italNev = "-";

    switch (italKod) {
        case "K1":
            console.log("Választott ital: Espresso");
            italNev = "Espresso";
            ar = 450;
            break;

        case "K2":
            console.log("Választott ital: Cappuccino");
            italNev = "Cappuccino";
            ar = 650;
            break;

        case "T1":
            console.log("Választott ital: Zöld tea");
            italNev = "Zöld tea";
            ar = 400;
            break;

        default:
            console.log("Érvénytelen italkód!");
            break;
    }

    if (ar > 0) {
        switch (meret) {
            case "S":
            case "kicsi":
                break;

            case "M":
            case "kozepes":
                ar += 150;
                break;

            case "L":
            case "nagy":
                ar += 300;
                break;

            default:
                console.log("Ismeretlen méret, alapértelmezett (S) mérettel számolunk.");
                break;
        }
    }

    kijelzoItal.textContent = italNev;
    kijelzoMeret.textContent = meret;
    kijelzoAr.textContent = ar;
    kijelzoStatusz.textContent = "Add meg az összeget és kattints a fizetésre!";
}

function fizetesEllenorzes() {
    if (ar === 0) {
        kijelzoStatusz.textContent = "Először válassz italt!";
        return;
    }

    egyenleg = Number(egyenlegInput.value);
    console.log("Fizetendő összeg: " + ar + " Ft");

    if (egyenleg >= ar) {
        egyenleg -= ar;
        console.log("Sikeres fizetés! Megmaradt egyenleg: " + egyenleg + " Ft");
        kijelzoStatusz.textContent = "Sikeres fizetés! Visszajáró: " + egyenleg + " Ft";
    } else {
        let hianyzoOsszeg = ar - egyenleg;
        console.log("Nincs elég egyenleged! Hiányzó összeg: " + hianyzoOsszeg + " Ft");
        kijelzoStatusz.textContent = "Nincs elég pénz! Hiányzik: " + hianyzoOsszeg + " Ft";
    }
}