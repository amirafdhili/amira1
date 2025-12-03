// ============================================
// SECTION 1: SYNTAXE JAVASCRIPT DE BASE
// ============================================

// Exercice 1 - Variables et types de données
function exercice1() {
    console.log("=== EXERCICE 1: Variables et types de données ===");
    
    // Déclaration des variables
    let age = 25;
    let name = "Alice";
    let isStudent = true;
    
    // Affichage dans la console
    console.log("Âge :", age, "(type:", typeof age + ")");
    console.log("Nom :", name, "(type:", typeof name + ")");
    console.log("Est étudiant :", isStudent, "(type:", typeof isStudent + ")");
    
    // Affichage sur la page
    const output = document.getElementById('ex1-output');
    output.innerHTML = `
        <strong>Résultats :</strong><br>
        age = ${age} (type: ${typeof age})<br>
        name = "${name}" (type: ${typeof name})<br>
        isStudent = ${isStudent} (type: ${typeof isStudent})
    `;
}

// Exercice 2 - Opérateurs
function exercice2() {
    console.log("\n=== EXERCICE 2: Opérateurs ===");
    
    // Variables
    let x = 5;
    let y = 10;
    
    // Opérations arithmétiques
    let addition = x + y;
    let soustraction = x - y;
    let multiplication = x * y;
    let division = x / y;
    let modulo = y % x;
    
    // Opérations de comparaison
    let egalite = x == y;          // false
    let egaliteStricte = x === y;  // false
    let superieur = x > y;         // false
    let inferieur = x < y;         // true
    let superieurEgal = x >= y;    // false
    let inferieurEgal = x <= y;    // true
    
    // Affichage dans la console
    console.log(`x = ${x}, y = ${y}`);
    console.log(`x + y = ${addition}`);
    console.log(`x - y = ${soustraction}`);
    console.log(`x * y = ${multiplication}`);
    console.log(`x / y = ${division}`);
    console.log(`y % x = ${modulo}`);
    
    console.log(`x == y ? ${egalite}`);
    console.log(`x === y ? ${egaliteStricte}`);
    console.log(`x > y ? ${superieur}`);
    console.log(`x < y ? ${inferieur}`);
    console.log(`x >= y ? ${superieurEgal}`);
    console.log(`x <= y ? ${inferieurEgal}`);
    
    // Affichage sur la page
    const output = document.getElementById('ex2-output');
    output.innerHTML = `
        <strong>Opérations arithmétiques :</strong><br>
        x + y = ${addition}<br>
        x - y = ${soustraction}<br>
        x * y = ${multiplication}<br>
        x / y = ${division}<br>
        y % x = ${modulo}<br><br>
        
        <strong>Comparaisons :</strong><br>
        x == y ? ${egalite}<br>
        x === y ? ${egaliteStricte}<br>
        x > y ? ${superieur}<br>
        x < y ? ${inferieur}<br>
        x >= y ? ${superieurEgal}<br>
        x <= y ? ${inferieurEgal}
    `;
}

// Exercice 3 - Structures de contrôle
function exercice3() {
    console.log("\n=== EXERCICE 3: Structures de contrôle ===");
    
    // Condition if/else
    let age = 20;
    let statut = "";
    
    if (age >= 18) {
        statut = "Majeur";
    } else {
        statut = "Mineur";
    }
    
    // Boucle for
    let nombres = "";
    for (let i = 1; i <= 10; i++) {
        nombres += i + " ";
        console.log(`Nombre ${i}`);
    }
    
    // Boucle while avec tableau
    let fruits = ["pomme", "banane", "orange"];
    let index = 0;
    let fruitsListe = "";
    
    while (index < fruits.length) {
        fruitsListe += fruits[index] + " ";
        console.log(`Fruit ${index + 1}: ${fruits[index]}`);
        index++;
    }
    
    // Affichage sur la page
    const output = document.getElementById('ex3-output');
    output.innerHTML = `
        <strong>Condition if/else :</strong><br>
        Âge = ${age} → ${statut}<br><br>
        
        <strong>Boucle for (1 à 10) :</strong><br>
        ${nombres}<br><br>
        
        <strong>Boucle while (fruits) :</strong><br>
        ${fruitsListe}
    `;
}

// Exercice 4 - Fonctions
function exercice4() {
    console.log("\n=== EXERCICE 4: Fonctions ===");
    
    // Fonction normale
    function addition(a, b) {
        return a + b;
    }
    
    // Fonction fléchée
    const multiply = (a, b) => a * b;
    
    // Tests
    let resultatAddition = addition(5, 3);
    let resultatMultiplication = multiply(5, 3);
    
    console.log(`addition(5, 3) = ${resultatAddition}`);
    console.log(`multiply(5, 3) = ${resultatMultiplication}`);
    
    // Affichage sur la page
    const output = document.getElementById('ex4-output');
    output.innerHTML = `
        <strong>Fonction addition(a, b) :</strong><br>
        function addition(a, b) {<br>
        &nbsp;&nbsp;return a + b;<br>
        }<br><br>
        
        <strong>Fonction fléchée multiply(a, b) :</strong><br>
        const multiply = (a, b) => a * b;<br><br>
        
        <strong>Résultats :</strong><br>
        addition(5, 3) = ${resultatAddition}<br>
        multiply(5, 3) = ${resultatMultiplication}
    `;
}

// Fonctions pour tester l'addition et la multiplication avec les inputs
function testAddition() {
    const num1 = parseFloat(document.getElementById('num1').value) || 0;
    const num2 = parseFloat(document.getElementById('num2').value) || 0;
    
    function addition(a, b) {
        return a + b;
    }
    
    const result = addition(num1, num2);
    alert(`addition(${num1}, ${num2}) = ${result}`);
}

function testMultiply() {
    const num1 = parseFloat(document.getElementById('num1').value) || 0;
    const num2 = parseFloat(document.getElementById('num2').value) || 0;
    
    const multiply = (a, b) => a * b;
    
    const result = multiply(num1, num2);
    alert(`multiply(${num1}, ${num2}) = ${result}`);
}

// ============================================
// SECTION 2: MANIPULATION DU DOM
// ============================================

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    console.log("=== TP JAVASCRIPT - DOM ===");
    console.log("La page est chargée, prête pour les exercices !");
    
    // Exercice 1: Manipuler le contenu du DOM
    const bouton = document.getElementById('monBouton');
    const maDiv = document.getElementById('maDiv');
    
    bouton.addEventListener('click', function() {
        maDiv.textContent = "Le texte a changé grâce à addEventListener() !";
        maDiv.style.backgroundColor = "#d4edda";
        maDiv.style.color = "#155724";
        maDiv.style.border = "2px solid #c3e6cb";
        
        console.log("Bouton cliqué - Texte modifié");
    });
});

// Exercice 2: Ajouter des éléments au DOM
function ajouterParagraphe() {
    const container = document.getElementById('ex2-container');
    
    const nouveauParagraphe = document.createElement('p');
    nouveauParagraphe.textContent = `Nouveau paragraphe ajouté à ${new Date().toLocaleTimeString()}`;
    nouveauParagraphe.style.backgroundColor = "#d1ecf1";
    nouveauParagraphe.style.padding = "10px";
    nouveauParagraphe.style.borderRadius = "5px";
    nouveauParagraphe.style.margin = "5px 0";
    
    container.appendChild(nouveauParagraphe);
    console.log("Paragraphe ajouté");
}

function ajouterBouton() {
    const container = document.getElementById('ex2-container');
    
    const nouveauBouton = document.createElement('button');
    nouveauBouton.textContent = "Bouton dynamique";
    nouveauBouton.className = "success";
    
    // Ajout d'un événement au nouveau bouton
    nouveauBouton.addEventListener('click', function() {
        alert("Ce bouton a été créé dynamiquement avec JavaScript !");
        console.log("Bouton dynamique cliqué");
    });
    
    container.appendChild(nouveauBouton);
    console.log("Bouton ajouté");
}

function ajouterListe() {
    const container = document.getElementById('ex2-container');
    
    const liste = document.createElement('ul');
    liste.style.backgroundColor = "#f8d7da";
    liste.style.padding = "15px";
    liste.style.borderRadius = "5px";
    
    const elements = ["Premier élément", "Deuxième élément", "Troisième élément"];
    
    elements.forEach(element => {
        const item = document.createElement('li');
        item.textContent = element;
        item.style.margin = "5px 0";
        liste.appendChild(item);
    });
    
    container.appendChild(liste);
    console.log("Liste ajoutée");
}

function viderContainer() {
    const container = document.getElementById('ex2-container');
    container.innerHTML = "<p>Conteneur vidé !</p>";
    console.log("Conteneur vidé");
}

// Exercice 3: Modifier le style d'un élément
function changerCouleur(couleur) {
    const box = document.getElementById('colorBox');
    box.style.backgroundColor = couleur;
    console.log(`Couleur changée en: ${couleur}`);
}

function changerTaille(taille) {
    const box = document.getElementById('colorBox');
    box.style.fontSize = taille;
    console.log(`Taille de police changée en: ${taille}`);
}

function changerBordure(bordure) {
    const box = document.getElementById('colorBox');
    box.style.border = bordure;
    console.log(`Bordure changée en: ${bordure}`);
}

function resetStyles() {
    const box = document.getElementById('colorBox');
    box.style.backgroundColor = "#3498db";
    box.style.fontSize = "16px";
    box.style.border = "2px solid #333";
    console.log("Styles réinitialisés");
}

function resetDiv() {
    const maDiv = document.getElementById('maDiv');
    maDiv.textContent = "Contenu initial de la div";
    maDiv.style.backgroundColor = "";
    maDiv.style.color = "";
    maDiv.style.border = "";
    console.log("Div réinitialisée");
}

// ============================================
// SECTION SUPPLÉMENTAIRE: GESTION DES ÉVÉNEMENTS
// ============================================

let eventListeners = [];

function demoEvenements() {
    const eventDiv = document.getElementById('eventDiv');
    const eventOutput = document.getElementById('eventOutput');
    
    // Fonction pour afficher les événements
    function logEvent(eventName) {
        const timestamp = new Date().toLocaleTimeString();
        const message = `${timestamp} - ${eventName}`;
        
        eventOutput.innerHTML = message + "<br>" + eventOutput.innerHTML;
        console.log(message);
    }
    
    // Nettoyer les anciens écouteurs
    arreterEvenements();
    
    // Ajouter différents écouteurs d'événements
    const clickHandler = () => logEvent("CLIC sur la div");
    const dblClickHandler = () => logEvent("DOUBLE-CLIC sur la div");
    const mouseoverHandler = () => logEvent("SOURIS SUR la div");
    const mouseoutHandler = () => logEvent("SOURIS HORS de la div");
    const mousemoveHandler = (e) => {
        const x = e.clientX;
        const y = e.clientY;
        logEvent(`SOURIS BOUGE (x:${x}, y:${y})`);
    };
    
    eventDiv.addEventListener('click', clickHandler);
    eventDiv.addEventListener('dblclick', dblClickHandler);
    eventDiv.addEventListener('mouseover', mouseoverHandler);
    eventDiv.addEventListener('mouseout', mouseoutHandler);
    eventDiv.addEventListener('mousemove', mousemoveHandler);
    
    // Stocker les références pour pouvoir les retirer plus tard
    eventListeners = [
        { element: eventDiv, type: 'click', handler: clickHandler },
        { element: eventDiv, type: 'dblclick', handler: dblClickHandler },
        { element: eventDiv, type: 'mouseover', handler: mouseoverHandler },
        { element: eventDiv, type: 'mouseout', handler: mouseoutHandler },
        { element: eventDiv, type: 'mousemove', handler: mousemoveHandler }
    ];
    
    eventOutput.innerHTML = "Démo événements démarrée. Interagissez avec la div jaune...<br>";
    console.log("Démo événements démarrée");
}

function arreterEvenements() {
    // Retirer tous les écouteurs d'événements
    eventListeners.forEach(listener => {
        listener.element.removeEventListener(listener.type, listener.handler);
    });
    
    eventListeners = [];
    
    const eventOutput = document.getElementById('eventOutput');
    eventOutput.innerHTML = "Événements arrêtés<br>" + eventOutput.innerHTML;
    console.log("Événements arrêtés");
}

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

function clearConsole() {
    console.clear();
    console.log("Console effacée");
    
    // Effacer aussi les outputs sur la page
    const outputs = document.querySelectorAll('.output');
    outputs.forEach(output => {
        output.textContent = "// Résultats effacés";
    });
}