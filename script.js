let jatekosNeve = "";
let jatekAktiv = false;

let userPoint = 0;
let computerPoint = 0;

let felhasznalok = [
        {fnev: "superadmin", femail: "superadmin@admin.hu", nyeresSzam: 0}
    ];

function jatek(playerChoice) {
    if (jatekAktiv === false) {
        return;
    }

    

    let valasztasok = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);

    const resigomb = document.getElementById("resigomb");
    const koImg = document.getElementById("koImg");
    const papirImg = document.getElementById("papirImg");
    const olloImg = document.getElementById("olloImg");
    
    const eredmenykep = document.getElementById("eredmenykep");
    const eredmenyKiir = document.getElementById("eredmenyKiir");
    const gepPontja = document.getElementById("gepPontja");
    const tePontod = document.getElementById("tePontod");

    resigomb.style.visibility = "";

    koImg.style.borderWidth = "0px";
    papirImg.style.borderWidth = "0px";
    olloImg.style.borderWidth = "0px";

    if (playerChoice == "ko") {
        koImg.style.borderWidth = "2px";
    }
    else if (playerChoice == "papir") {
        papirImg.style.borderWidth = "2px";
    }
    else {
        olloImg.style.borderWidth = "2px";
    }

    let computerChoice = valasztasok[random];

    eredmenykep.src = `img/${computerChoice}.png`

    console.log(computerChoice)

    if ((playerChoice == "ko" && computerChoice == "papir")
        || (playerChoice == "papir" && computerChoice == "ollo")
        || (playerChoice == "ollo" && computerChoice == "ko")) {
        computerPoint++;
        console.log("comp:" + computerPoint);
        eredmenyKiir.innerHTML = "A gép nyert. haha";
        gepPontja.innerHTML = computerPoint;
    }
    else if ((playerChoice == "ko" && computerChoice == "ollo")
        || (playerChoice == "papir" && computerChoice == "ko")
        || (playerChoice == "ollo" && computerChoice == "papir")) {
        userPoint++;
        console.log("user:" + userPoint)
        eredmenyKiir.innerHTML = jatekosNeve + " nyert, gratulalok.";
        tePontod.innerHTML = userPoint;
    }
    else {
        console.log("döntetlen......")
        eredmenyKiir.innerHTML = "Döntetlen...."
    }

    if (userPoint == "10") {
        eredmenyKiir.innerHTML = "Végleg nyertél, 10 pontot szereztél. Kattints az újrakezdés gombra, ha szeretnél még játszani."
        jatekAktiv = false;

    }
    else if (computerPoint == "10") {
        eredmenyKiir.innerHTML = "Nyert a gép, 10 pontot szerzett. Kattints az újrakezdés gombra, ha szeretnél még játszani.";
        jatekAktiv = false;
    }
}

function Ujrainditas() {
    const koImg = document.getElementById("koImg");
    const papirImg = document.getElementById("papirImg");
    const olloImg = document.getElementById("olloImg");

    const eredmenyKiir = document.getElementById("eredmenyKiir");
    const gepPontja = document.getElementById("gepPontja");
    const tePontod = document.getElementById("tePontod");

    userPoint = 0;
    computerPoint = 0;
    tePontod.innerHTML = userPoint;
    gepPontja.innerHTML = computerPoint;
    koImg.style.borderWidth = "0px";
    papirImg.style.borderWidth = "0px";
    olloImg.style.borderWidth = "0px";
    eredmenyKiir.innerHTML = "";
    
    if (jatekosNeve !== "") {
    jatekAktiv = true;
}
}

function Ellenorzes() {
    const nevRegex = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const jatekosNevLabel = document.getElementById("jatekosNevLabel");
    const regHiba = document.getElementById("regHiba");

    if (!username.value.trim().match(nevRegex)) {
        regHiba.textContent = "A név csak betűket tartalmazhat és 8-20 karakter hosszú lehet!";
        regHiba.style.color = "red";
    } 
    else if (!email.value.trim().match(emailRegex)) {
        regHiba.textContent = "Hibás e-mail formátum!";
        regHiba.style.color = "red";
    } 
    else {
        jatekosNeve = username.value.trim();
        jatekAktiv = true;
        jatekosNevLabel.innerHTML = jatekosNeve + " pontja";
        regHiba.textContent = "Sikeres regisztráció! Válassz egy képet a játékhoz!";
        regHiba.style.color = "green";
    }
}

function Regisztracio() {
    const username = document.getElementById("username");
    const email = document.getElementById("email");

    
}