let jatekosNeve = "";
let jatekAktiv = false;

let userPoint = 0;
let computerPoint = 0;

function jatek(playerChoice) {
    if (jatekAktiv === false) {
        return;
    }

    let valasztasok = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);

    document.getElementById("resigomb").style.visibility = "";

    document.getElementById("koImg").style.borderWidth = "0px";
    document.getElementById("papirImg").style.borderWidth = "0px";
    document.getElementById("olloImg").style.borderWidth = "0px";

    if (playerChoice == "ko") {
        document.getElementById("koImg").style.borderWidth = "2px";
    }
    else if (playerChoice == "papir") {
        document.getElementById("papirImg").style.borderWidth = "2px";
    }
    else {
        document.getElementById("olloImg").style.borderWidth = "2px";
    }

    let computerChoice = valasztasok[random];

    document.getElementById("eredmenykep").src = `img/${computerChoice}.png`

    console.log(computerChoice)

    if ((playerChoice == "ko" && computerChoice == "papir")
        || (playerChoice == "papir" && computerChoice == "ollo")
        || (playerChoice == "ollo" && computerChoice == "ko")) {
        computerPoint++;
        console.log("comp:" + computerPoint);
        document.getElementById("eredmenyKiir").innerHTML = "A gép nyert. haha";
        document.getElementById("gepPontja").innerHTML = computerPoint;
    }
    else if ((playerChoice == "ko" && computerChoice == "ollo")
        || (playerChoice == "papir" && computerChoice == "ko")
        || (playerChoice == "ollo" && computerChoice == "papir")) {
        userPoint++;
        console.log("user:" + userPoint)
        document.getElementById("eredmenyKiir").innerHTML = jatekosNeve + " nyert, gratulalok.";
        document.getElementById("tePontod").innerHTML = userPoint;
    }
    else {
        console.log("döntetlen......")
        document.getElementById("eredmenyKiir").innerHTML = "Döntetlen...."
    }

    if (userPoint == "10") {
        document.getElementById("eredmenyKiir").innerHTML = "Végleg nyertél, 10 pontot szereztél. Kattints az újrakezdés gombra, ha szeretnél még játszani."
        jatekAktiv = false;

    }
    else if (computerPoint == "10") {
        document.getElementById("eredmenyKiir").innerHTML = "Nyert a gép, 10 pontot szerzett. Kattints az újrakezdés gombra, ha szeretnél még játszani.";
        jatekAktiv = false;
    }
}

function Ujrainditas() {
    userPoint = 0;
    computerPoint = 0;
    document.getElementById("tePontod").innerHTML = userPoint;
    document.getElementById("gepPontja").innerHTML = computerPoint;
    document.getElementById("koImg").style.borderWidth = "0px";
    document.getElementById("papirImg").style.borderWidth = "0px";
    document.getElementById("olloImg").style.borderWidth = "0px";
    document.getElementById("eredmenyKiir").innerHTML = "";
    
    if (jatekosNeve !== "") {
    jatekAktiv = true;
}
}

function Regisztracio() {
    const nevRegex = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!document.getElementById("username").value.trim().match(nevRegex)) {
        document.getElementById("regHiba").textContent = "A név csak betűket tartalmazhat és 8-20 karakter hosszú lehet!";
        document.getElementById("regHiba").style.color = "red";
    } 
    else if (!document.getElementById("email").value.trim().match(emailRegex)) {
        document.getElementById("regHiba").textContent = "Hibás e-mail formátum!";
        document.getElementById("regHiba").style.color = "red";
    } 
    else {
        jatekosNeve = document.getElementById("username").value.trim();
        jatekAktiv = true;
        document.getElementById("jatekosNevLabel").innerHTML = jatekosNeve + " pontja";
        document.getElementById("regHiba").textContent = "Sikeres regisztráció! Válassz egy képet a játékhoz!";
        document.getElementById("regHiba").style.color = "green";
    }
}