//============installation==========
// install
// npm i -g typescript


// ===========version============
// tsc --version

// ===========variable============

// ===========Variable type primitifs============

let prenom:string;

// prenom = 3; souligne une erreur car une variable de type string ne peut pas etre assigneer à un entier;
prenom = "khouss"; // prenom ok

let age:number;
// age = khouss;
// age = 14; souligne une erreur car une variable de type int ne peut pas etre assigneer à une chaine;

age = 14; // age ok


//=====================================================================================================================
//=====================================================================================================================
// ============================================Variable type nom primitifs=============================================
//=====================================================================================================================
//=====================================================================================================================
// array,object,function ;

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

//copyWithin() copie une portion du tableau dans une autre position du même tableau.
let client = ["Moussa", "Aminata", "Fatou", "Babacar"];
client.copyWithin(1, 2); // Copie à partir de l’index 2 → dans l’index 1

console.log(clients);
// ["Moussa", "Fatou", "Babacar", "Babacar"]



//  Spread Operator (...)
let personnes = ["Moussa", "Aminata"];
let nouveaux = ["Fatou", ...personnes];
console.log(nouveaux);
// ["Fatou", "Moussa", "Aminata"]


// Tuple:
// Un tuple est une liste ordonnée de types fixes. Contrairement à un tableau classique, les types de chaque position sont connus à l’avance.


let positionClient: [number, number] = [14.6928, -17.4467]; // Latitude et longitude de Dakar
// positionClient[0] =latitude

// positionClient[1]= longitude

// Si on fait :

// positionClient = [true, 'Dakar']; //  Erreur, types incorrects


// Literal Type
// Les types littéraux permettent de restreindre une variable à des valeurs précises au lieu d'un type générique comme string ou number.

type Role = 'admin' | 'client' | 'vendeur';

function afficherRole(role: Role) {
    console.log(`Rôle : ${role}`);
}

afficherRole('client'); 
// afficherRole('manager'); //  Erreur

//  Type primitif vs référence
let a = 5;
let b = a;
b = 10;
console.log(a); // 5

let arr1 = [1, 2];
let arr2 = arr1;
arr2.push(3);
console.log(arr1); // [1, 2, 3]


// Type primitif = pain acheté ,tu changes ton pain, ça ne touche pas celui de ton voisin.

// Référence = marmite, si tu y ajoutes du riz, tout le monde voit le changement.

//  Index Signature
type Clients = {
    [cle: string]: string;
};

let monClient: Clients = {
    nom: "Moussa",
    tel: "77 123 45 67"
};

//  let, var, const
let ages = 25;
const pays = "Sénégal";
var metier = "vendeur";
// let : changeable

// const : fixe (comme la devise nationale)

// var : ancien style, moins sûr

//  Copier un objet de type référence

let original = { nom: "Khouss" };
let copie = { ...original };
copie.nom = "Fallou";

console.log(original.nom); // Khouss


//  Nombre de paramètres variables (rest params)

function addition(...nombres: number[]) {
    return nombres.reduce((a, b) => a + b);
}
console.log(addition(1, 2, 3, 4)); // 10

//  Nullish coalescing (??)
let tour = null;
let nite = tour ?? "Client inconnu";
console.log(nite); // "Client inconnu"

// Destructuration
let dieundKat = { nom: "Fatou", ville: "Dakar" };
let { nom, ville } = dieundKat;


//  Décorateurs (Decorators)
function Log(target: any, key: string) {
    console.log(`Modification de ${key}`);
}
class Clien {
    @Log
    nom: string = "Khouss";
}



// Clés dans tsconfig.json
// - include:
// Inclure certains fichiers (src/**/*.ts)

// - file:
// Fichier(s) ciblé(s) (rarement utilisé seul)

// - rootDir:
// Répertoire racine du code TypeScript.

// - removeComments:
// Supprime les commentaires à la compilation.

// - noEmitOnError:
// Empêche la compilation si erreur → très utile dans les applications critiques (ex. : plateforme de paiement).


// Classes et Constructeurs Constructor, méthode, this : Le constructeur initialise les objets. this fait référence à l'instance.

class User {

    name: string;

    constructor(name: string) 
    {
        this.name = name;
    }
}

// Constructeur privé : Empêche la création d’instances en dehors de la classe.
class Singleton {
    private static instance: Singleton;
    private constructor() {}
    static getInstance()
    {
        if (!Singleton.instance) Singleton.instance = new Singleton();
        return Singleton.instance;
    }
}

// Private, public : Contrôle l’accessibilité des propriétés/méthodes.

// Initialisation courte dans le constructeur :
class Client {
    constructor(public nom: string, private age: number) {}
}


//  Interfaces et Classes
// Interface & classe concrète :


interface Animal {
    nom: string;
    crier(): void;
}

class Chien implements Animal {
    nom = "Rebecca";
    crier() {
        console.log("Wowow!");
    }
}
// Classe générique :


class Box<T> {
    constructor(public contenu: T) {}
}
const boite = new Box<number>(5);

// Interface & classe abstraite :

abstract class Forme {
    abstract aire(): number;
}

// Attribut en lecture seule (readonly) :


interface Utilisateur {
    readonly id: number;
    nom: string;
}

// Chainage optionnel (?.) :


const user = { profil: { nom: "Ali" } };
console.log(user.profil?.nom);

class Cercle extends Forme {
    constructor(public rayon: number) {
        super();
    }
    aire(): number {
        return Math.PI * this.rayon ** 2;
    }
}


//  Fonction Générique (Generic Function)
// Une fonction générique permet d’écrire une fonction réutilisable pour n’importe quel type de donnée.


function afficher<T>(valeur: T): void {
    console.log("Valeur reçue :", valeur);
}

afficher<string>("Dakar");
afficher<number>(221);
afficher<{ nom: string }>({ nom: "khouss" });


//  keyof
// keyof permet de récupérer les clés d’un objet en tant que type.


type Utilisateurs = {
    nom: string;
    email: string;
    age: number;
};

type CleUtilisateur = keyof Utilisateurs;
// Résultat : 'nom' | 'email' | 'age'

function lireCle(utilisateurs: Utilisateurs, cle: CleUtilisateur) {
    return utilisateurs[cle];
}

const use = { nom: "cheikh", email: "cheikh@odc.com", age: 25 };
console.log(lireCle(use, "email")); //  Affiche "cheikh@odc.com"
// Tu évites les erreurs en limitant les accès aux clés valides de l’objet.


// Map en TypeScript
// Map est une structure de données introduite avec ES6 qui permet d’associer des clés à des valeurs, un peu comme un objet, mais avec plus de puissance :

// Les clés peuvent être de n’importe quel type (string, number, object, etc.).

// L’ordre d’insertion est conservé.

// Tu peux utiliser des méthodes utiles comme .set(), .get(), .has(), etc.


const capitales = new Map<string, string>();

capitales.set("France", "Paris");
capitales.set("Sénégal", "Dakar");

console.log(capitales.get("France")); // Paris