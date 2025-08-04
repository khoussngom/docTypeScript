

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