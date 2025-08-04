// Système de Gestion d'une École Sénégalaise - Concepts TypeScript
// Contexte: École Cheikh Anta Diop à Dakar

// 1. INTERFACE ET TYPE
// Une interface définit la structure d'un objet
interface Personne {
    nom: string;
    prenom: string;
    age: number;
    adresse: string;
    telephone?: string; // Propriété optionnelle (peut être undefined)
}

// Un type peut faire la même chose qu'une interface
type RegionSenegal = "Dakar" | "Thiès" | "Saint-Louis" | "Kaolack" | "Ziguinchor" | "Diourbel" | "Louga" | "Fatick" | "Kolda" | "Matam" | "Kaffrine" | "Kédougou" | "Sédhiou" | "Tambacounda";

// 2. INTERSECTION DE TYPES
// Combine plusieurs types en un seul
type EtudiantInfo = Personne & {
    numeroEtudiant: string;
    classe: string;
    region: RegionSenegal;
};

type ProfesseurInfo = Personne & {
    matiere: string;
    salaire: number;
    anciennete: number;
};

// 3. PARAMÈTRE DE TYPE PAR DÉFAUT
// Les génériques avec valeurs par défaut
interface Bulletin<T = string> {
    etudiant: string;
    matiere: string;
    note: T;
    periode: "1er_trimestre" | "2eme_trimestre" | "3eme_trimestre";
}

// 4. HÉRITAGE
// Une classe peut hériter d'une autre
abstract class PersonneBase {
    constructor(
        public nom: string,
        public prenom: string,
        public age: number,
        protected _adresse: string // protected: accessible dans la classe et les sous-classes
    ) {}

    // Méthode abstraite: doit être implémentée par les sous-classes
    abstract sePresenter(): string;

    // Méthode concrète
    obtenirInfosBase(): string {
        return `${this.prenom} ${this.nom}, ${this.age} ans`;
    }
}

// 5. PROPRIÉTÉ DE DISCRIMINATION (Discriminated Union)
// Permet de différencier les types dans une union
type NotificationScolaire = 
    | { type: "absence"; etudiant: string; date: string; justifiee: boolean }
    | { type: "retard"; etudiant: string; duree: number }
    | { type: "excellence"; etudiant: string; matiere: string; note: number }
    | { type: "convocation"; parent: string; motif: string };

// 6. TYPE UNION
// Un type qui peut être l'un de plusieurs types
type NiveauScolaire = "CI" | "CP" | "CE1" | "CE2" | "CM1" | "CM2" | "6ème" | "5ème" | "4ème" | "3ème" | "2nde" | "1ère" | "Terminale";
type TypeNote = number | "Absent" | "Non évalué";

// 7. ATTRIBUTS ET MÉTHODES DE CLASSE
class Etudiant extends PersonneBase {
    private _notes: Map<string, TypeNote[]> = new Map(); // private: accessible uniquement dans cette classe
    public readonly numeroEtudiant: string; // readonly: ne peut être modifié après initialisation

    constructor(
        nom: string,
        prenom: string,
        age: number,
        adresse: string,
        public classe: string, // Raccourci pour créer une propriété publique
        public region: RegionSenegal,
        numeroEtudiant?: string
    ) {
        super(nom, prenom, age, adresse);
        this.numeroEtudiant = numeroEtudiant || this.genererNumeroEtudiant();
    }

    // Méthode privée
    private genererNumeroEtudiant(): string {
        const annee = new Date().getFullYear();
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `SEN${annee}${random}`;
    }

    // Implémentation de la méthode abstraite
    sePresenter(): string {
        return `Salam! Je suis ${this.obtenirInfosBase()}, étudiant en ${this.classe} de la région de ${this.region}.`;
    }

    // 8. PARAMÈTRES CALLBACK
    // Une fonction qui prend une autre fonction en paramètre
    ajouterNote(matiere: string, note: TypeNote, callback?: (message: string) => void): void {
        if (!this._notes.has(matiere)) {
            this._notes.set(matiere, []);
        }
        this._notes.get(matiere)!.push(note);
        
        if (callback) {
            callback(`Note ajoutée pour ${this.prenom} en ${matiere}: ${note}`);
        }
    }

    obtenirNotes(): Map<string, TypeNote[]> {
        return new Map(this._notes); // Retourne une copie pour préserver l'encapsulation
    }
}

// 9. FONCTION GÉNÉRIQUE
// Une fonction qui peut travailler avec différents types
function creerListe<T>(elements: T[]): T[] {
    return [...elements]; // Crée une copie du tableau
}

function filtrerParCritere<T>(liste: T[], critere: (item: T) => boolean): T[] {
    return liste.filter(critere);
}

// 10. DÉCORATEURS DE PROPRIÉTÉ (simulé avec des fonctions)
// TypeScript supporte les décorateurs, mais voici une simulation
function Obligatoire(target: any, propertyKey: string) {
    // En pratique, un décorateur ajouterait des métadonnées ou modifierait le comportement
    console.log(`Propriété ${propertyKey} marquée comme obligatoire`);
}

// 11. TYPE UNKNOWN
// Plus sûr que 'any', nécessite une vérification de type
function traiterDonneesInconnues(donnees: unknown): string {
    if (typeof donnees  "string") {
        return donnees.toUpperCase();
    } else if (typeof donnees  "number") {
        return donnees.toString();
    } else if (donnees && typeof donnees  "object" && "nom" in donnees) {
        return `Objet avec nom: ${(donnees as any).nom}`;
    }
    return "Type non reconnu";
}

// 12. TABLEAU EN LECTURE SEULE
// Un tableau qui ne peut pas être modifié
const REGIONS_SENEGAL: readonly RegionSenegal[] = [
    "Dakar", "Thiès", "Saint-Louis", "Kaolack", "Ziguinchor", 
    "Diourbel", "Louga", "Fatick", "Kolda", "Matam", 
    "Kaffrine", "Kédougou", "Sédhiou", "Tambacounda"
] as const;

// 13. TYPE OBJECT
// Type pour n'importe quel objet (non-primitif)
function afficherObjet(obj: object): void {
    console.log("Objet reçu:", JSON.stringify(obj, null, 2));
}

// 14. ARROW FUNCTION (Fonction fléchée)
// Syntaxe moderne pour les fonctions
const calculerMoyenne = (notes: number[]): number => {
    return notes.length > 0 ? notes.reduce((sum, note) => sum + note, 0) / notes.length : 0;
};

const obtenirMention = (moyenne: number): string => {
    if (moyenne >= 16) return "Très Bien - Fekk na lool!";
    if (moyenne >= 14) return "Bien - Baax na!";
    if (moyenne >= 12) return "Assez Bien";
    if (moyenne >= 10) return "Passable";
    return "Insuffisant - Dafa soxla!";
};

// 15. ATTRIBUT EN LECTURE SEULE
class Ecole {
    public readonly nom: string = "École Cheikh Anta Diop";
    private readonly _etabli: Date = new Date("1960-04-04"); // Date d'indépendance du Sénégal
    private _etudiants: Etudiant[] = [];

    ajouterEtudiant(etudiant: Etudiant): void {
        this._etudiants.push(etudiant);
        console.log(`${etudiant.prenom} ${etudiant.nom} ajouté(e) à l'école ${this.nom}`);
    }

    obtenirEtudiants(): readonly Etudiant[] {
        return this._etudiants;
    }
}

// 16. TYPEOF
// Obtient le type d'une variable
const etudiantExemple = {
    nom: "Diop",
    prenom: "Aminata",
    age: 15,
    classe: "3ème",
    region: "Dakar" as RegionSenegal
};

type TypeEtudiantExemple = typeof etudiantExemple;

// 17. TEST TYPE UNION et IN
// Vérification de type avec 'in'
function traiterNotification(notification: NotificationScolaire): string {
    switch (notification.type) {
        case "absence":
            return `${notification.etudiant} était absent le ${notification.date}. Justifiée: ${notification.justifiee ? "Waaw" : "Déedéet"}`;
        
        case "retard":
            return `${notification.etudiant} est arrivé avec ${notification.duree} minutes de retard`;
        
        case "excellence":
            return `Félicitations! ${notification.etudiant} a obtenu ${notification.note}/20 en ${notification.matiere}`;
        
        case "convocation":
            return `Convocation pour ${notification.parent}: ${notification.motif}`;
        
        default:
            // Type never - cette ligne ne devrait jamais être atteinte
            const exhaustiveCheck: never = notification;
            return exhaustiveCheck;
    }
}

// 18. INSTANCEOF
// Vérification d'instance de classe
function traiterPersonne(personne: PersonneBase): string {
    if (personne instanceof Etudiant) {
        return `C'est un étudiant: ${personne.sePresenter()}`;
    }
    return `Personne inconnue: ${personne.obtenirInfosBase()}`;
}

//  DÉMONSTRATION DU SYSTÈME 
console.log(" SYSTÈME DE GESTION ÉCOLE SÉNÉGALAISE \n");

// Création d'une école
const ecole = new Ecole();
console.log(`Bienvenue à l'${ecole.nom}!\n`);

// Création d'étudiants
const aminata = new Etudiant("Diop", "Aminata", 15, "Médina, Dakar", "3ème", "Dakar");
const moussa = new Etudiant("Fall", "Moussa", 17, "Pikine, Dakar", "1ère S", "Dakar");
const fatou = new Etudiant("Ndiaye", "Fatou", 14, "Thiès Ville", "2nde", "Thiès");

// Ajout à l'école
ecole.ajouterEtudiant(aminata);
ecole.ajouterEtudiant(moussa);
ecole.ajouterEtudiant(fatou);

console.log("\n PRÉSENTATIONS ");
console.log(aminata.sePresenter());
console.log(moussa.sePresenter());
console.log(fatou.sePresenter());

// Ajout de notes avec callback
console.log("\n AJOUT DE NOTES ");
const logNote = (message: string) => console.log(` ${message}`);

aminata.ajouterNote("Mathématiques", 16, logNote);
aminata.ajouterNote("Français", 14, logNote);
aminata.ajouterNote("Histoire-Géographie", 15, logNote);

moussa.ajouterNote("Physique", 18, logNote);
moussa.ajouterNote("Mathématiques", 17, logNote);
moussa.ajouterNote("Philosophie", 13, logNote);

// Calcul de moyennes
console.log("\n CALCUL DES MOYENNES ");
const notesAminata = Array.from(aminata.obtenirNotes().values()).flat().filter(note => typeof note  'number') as number[];
const moyenneAminata = calculerMoyenne(notesAminata);
console.log(`Moyenne d'Aminata: ${moyenneAminata.toFixed(2)}/20 - ${obtenirMention(moyenneAminata)}`);

const notesMoussa = Array.from(moussa.obtenirNotes().values()).flat().filter(note => typeof note  'number') as number[];
const moyenneMoussa = calculerMoyenne(notesMoussa);
console.log(`Moyenne de Moussa: ${moyenneMoussa.toFixed(2)}/20 - ${obtenirMention(moyenneMoussa)}`);

// Traitement des notifications
console.log("\n NOTIFICATIONS SCOLAIRES ");
const notifications: NotificationScolaire[] = [
    { type: "absence", etudiant: "Fatou Ndiaye", date: "2024-03-15", justifiee: true },
    { type: "retard", etudiant: "Moussa Fall", duree: 10 },
    { type: "excellence", etudiant: "Aminata Diop", matiere: "Mathématiques", note: 18 },
    { type: "convocation", parent: "Mme Diop", motif: "Réunion parents-professeurs" }
];

notifications.forEach(notif => {
    console.log(`${traiterNotification(notif)}`);
});

// Filtrage avec fonction générique
console.log("\n ÉTUDIANTS DE DAKAR ");
const etudiantsDakar = filtrerParCritere(ecole.obtenirEtudiants(), etudiant => etudiant.region  "Dakar");
etudiantsDakar.forEach(etudiant => {
    console.log(`- ${etudiant.prenom} ${etudiant.nom} (${etudiant.classe})`);
});

// Test avec type unknown
console.log("\n TRAITEMENT DONNÉES INCONNUES ");
const donneesVariees: unknown[] = ["Dakar", 42, { nom: "École" }, null];
donneesVariees.forEach((donnee, index) => {
    console.log(`Donnée ${index + 1}: ${traiterDonneesInconnues(donnee)}`);
});

// Affichage des régions (tableau readonly)
console.log("\n RÉGIONS DU SÉNÉGAL ");
console.log(`Nombre de régions: ${REGIONS_SENEGAL.length}`);
console.log(`Régions: ${REGIONS_SENEGAL.join(", ")}`);

// Test instanceof
console.log("\n TEST INSTANCEOF ");
console.log(traiterPersonne(aminata));

console.log("\n FIN DU PROGRAMME ");