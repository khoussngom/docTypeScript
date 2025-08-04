
let tab:Array<number>;
let tab1:number[];

let villes: string[] = ["Dakar", "Thiès", "Saint-Louis", "Kaolack"];
let prixPoisson: number[] = [2000, 1500, 2500, 1800];
let clients: string[] = ["Moussa", "Aminata", "Fatou", "Babacar"];

//push() nous permet d'ajouter à la fin
villes.push("Ziguinchor");
console.log(villes); // ["Dakar", "Thiès", "Saint-Louis", "Kaolack", "Ziguinchor"]

//pop() nous permet de retirer le dernier $
let villeRetiree = villes.pop(); // on sauvegarde le resultat dans un nouveau tableau
console.log(villeRetiree); // "Ziguinchor"
console.log(villes); // ["Dakar", "Thiès", "Saint-Louis", "Kaolack"]


//shift() nous permet de retirer le premier
let premier = villes.shift();
console.log(premier); // "Dakar"


//unshift() nous permet de retirer le premier
villes.unshift("Touba");
console.log(villes); // ["Touba", "Thiès", "Saint-Louis", "Kaolack"]

// concat() nous permet de Fusionner deux tableaux
let villesSud = ["Kolda", "Ziguinchor"];
let toutesVilles = villes.concat(villesSud);
console.log(toutesVilles);


//join() nous permet de convertir en chaîne
console.log(villes.join(" - ")); // "Touba - Thiès - Saint-Louis - Kaolack"


// indexOf() nous permet de trouver la position
console.log(villes.indexOf("Kaolack")); // 3

//includes() nous permet de vérifier la présence
console.log(villes.includes("Thiès")); // true


//reverse()  nous permet d'inverser l'ordre
villes.reverse();
console.log(villes); // ["Kaolack", "Saint-Louis", "Thiès", "Touba"]


//sort()  nous permet de trier (par défaut alphabétique)
villes.sort();
console.log(villes); // ["Kaolack", "Saint-Louis", "Thiès", "Touba"]

//splice() nous permet  d'ajouter/supprimer à un index
// Retirer 1 élément à l’index 2
villes.splice(2, 1);
console.log(villes); // ["Kaolack", "Saint-Louis", "Touba"]

// Ajouter à l’index 1
villes.splice(1, 0, "Fatick");
console.log(villes); // ["Kaolack", "Fatick", "Saint-Louis", "Touba"]


//slice() –nous permet d'extraire une partie
let nord = villes.slice(0, 2);
console.log(nord); // ["Kaolack", "Fatick"]


//forEach() nous permet de boucler avec action
clients.forEach((nom, i) => {
    console.log(`${i + 1}. Bonjour ${nom}, tay nga deih!`);
});


//map()  nous permet de transformer chaque élément
let prixAvecTVA = prixPoisson.map(prix => prix * 1.18);
console.log(prixAvecTVA); // [2360, 1770, 2950, 2124]

//filter() nous permet de garder ceux qui satisfait la condition 
let villesAvecK = villes.filter(v => v.startsWith("K"));
console.log(villesAvecK); // ["Kaolack"]


// find() nouus permet de trouver le premier qui répond à une condition
let villeLongue = villes.find(v => v.length > 7);
console.log(villeLongue); // "Saint-Louis"


// some() nou permet de savoir si au moins un vrai 
let aUnClientFatou = clients.some(n => n === "Fatou");
console.log(aUnClientFatou); // true

//every() – Tous les éléments vérifient la condition ?
let tousCommencentParMaj = clients.every(n => n[0] === n[0].toUpperCase());
console.log(tousCommencentParMaj); // true


//reduce() nous permet de réduire à une seule valeur
let totalPoisson = prixPoisson.reduce((total, prix) => total + prix, 0);
console.log(totalPoisson); // 7800

// Déroulement étape par étape :
// Départ : total = 0

// Ajoute 2000 → total = 0 + 2000 = 2000

// Ajoute 1500 → total = 2000 + 1500 = 3500

// Ajoute 2500 → total = 3500 + 2500 = 6000

// Ajoute 1800 → total = 6000 + 1800 = 7800

//autre exemple
const salaires = [300_000, 450_000, 250_000];
const totalSalaire = salaires.reduce((acc, val) => acc + val, 0);// Résultat : 1_000_000


// reduceRight() C'est comme reduce() mais de droite à gauche.
const mots = ["parfum", "de", "senteur"];
const phrase = mots.reduceRight((acc, mot) => acc + " " + mot);

console.log(phrase); // "senteur de parfum"


// flat() nous permet d'aplatir des tableaux imbriqués
let regions = [["Dakar", "Thiès"], ["Kolda", "Ziguinchor"]];
console.log(regions.flat()); // ["Dakar", "Thiès", "Kolda", "Ziguinchor"]

//fill() nous permet de remplir tout ou une partie d’un tableau avec une valeur.
// Liste des stands dans un marché à Dakar
let stands = new Array(5).fill("Disponible");

console.log(stands);
// ["Disponible", "Disponible", "Disponible", "Disponible", "Disponible"]