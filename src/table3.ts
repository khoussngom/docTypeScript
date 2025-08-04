// Système de Gestion Coopérative Agricole Sénégalaise - Concepts TypeScript Avancés
// Contexte: Coopérative "Jappo" (Ensemble en wolof) dans la région de Kaolack

// 1. NUMBER - Type de base pour les nombres
let prixArachide: number = 250; // Prix par kg en FCFA
let quantiteRecolte: number = 1500.75; // Quantité en kg
let membresCooperative: number = 45;

// 2. LE TYPE FUNCTION
// Différentes façons de typer les fonctions
type CalculateurPrix = (quantite: number, prixUnitaire: number) => number;
type ValidateurRecolte = (quantite: number) => boolean;

// Interface pour une fonction
interface TraiteurCommande {
    (produit: string, quantite: number, client: string): string;
}

// Type fonction avec surcharge
interface ConvertisseurDevise {
    (montant: number): number; // FCFA vers Euro par défaut
    (montant: number, devise: "EUR" | "USD"): number; // Conversion spécifique
}

// 3. SURCHARGE DE MÉTHODE ET FONCTION
// Permet d'avoir plusieurs signatures pour une même fonction
class GestionnaireStock {
    // Surcharge de méthode - différentes signatures
    rechercher(id: number): Produit | undefined;
    rechercher(nom: string): Produit[];
    rechercher(critere: string | number): Produit | Produit[] | undefined {
        if (typeof critere  "number") {
            return this.produits.find(p => p.id  critere);
        } else {
            return this.produits.filter(p => p.nom.toLowerCase().includes(critere.toLowerCase()));
        }
    }

    private produits: Produit[] = [];

    ajouterProduit(produit: Produit): void {
        this.produits.push(produit);
    }
}

// 4. BOOLEAN
let recolteTerminee: boolean = false;
let certificationBio: boolean = true;
let ventesOuvertes: boolean = true;

// 5. ENUM - Énumération pour des valeurs constantes
enum TypeProduit {
    CEREALE = "céréale",
    LEGUMINEUSE = "légumineuse", 
    FRUIT = "fruit",
    LEGUME = "légume",
    TUBERCULE = "tubercule"
}

enum SaisonCulture {
    HIVERNAGE = "hivernage", // Saison des pluies (juin-octobre)
    SAISON_SECHE_FROIDE = "saison_sèche_froide", // Novembre-février
    SAISON_SECHE_CHAUDE = "saison_sèche_chaude" // Mars-mai
}

enum StatutMembre {
    ACTIF,
    INACTIF,
    SUSPENDU,
    FONDATEUR
}

// 6. STRING
let nomCooperative: string = "Coopérative Jappo";
let adresse: string = "Kaolack, Sénégal";
let slogan: string = "Yokkute ak jamm!" // 

// Template literals (chaînes de caractères avec interpolation)
let messageAccueil: string = `Bienvenue à la ${nomCooperative}`;

// 7. TYPE UNION
// Un type qui peut être l'un de plusieurs types
type IdentifiantProduit = string | number;
type PrixProduit = number | "À négocier" | "Prix du marché";
type QuantiteProduit = number | "Stock épuisé" | "En cours de récolte";

// 8. TYPE NEVER
// Type qui ne devrait jamais se produire
function gererErreurCritique(message: string): never {
    console.error(`ERREUR CRITIQUE: ${message}`);
    throw new Error(message);
}

function verifierTypeProduit(type: TypeProduit): string {
    switch (type) {
        case TypeProduit.CEREALE:
            return "Produit céréalier (mil, riz, maïs)";
        case TypeProduit.LEGUMINEUSE:
            return "Légumineuse (arachide, niébé)";
        case TypeProduit.FRUIT:
            return "Fruit tropical";
        case TypeProduit.LEGUME:
            return "Légume frais";
        case TypeProduit.TUBERCULE:
            return "Tubercule (patate douce, manioc)";
        default:
            // Type never - cette ligne ne devrait jamais être atteinte
            const exhaustiveCheck: never = type;
            return gererErreurCritique(`Type de produit non géré: ${exhaustiveCheck}`);
    }
}

// 9. EXTENDS - Héritage et contraintes génériques
// Classe de base
abstract class PersonneCooperative {
    constructor(
        public nom: string,
        public prenom: string,
        public telephone: string
    ) {}

    abstract obtenirRole(): string;
}

// Héritage avec extends
class MembreCooperative extends PersonneCooperative {
    constructor(
        nom: string,
        prenom: string,
        telephone: string,
        public numeroMembre: string,
        public dateAdhesion: Date,
        public statut: StatutMembre = StatutMembre.ACTIF
    ) {
        super(nom, prenom, telephone);
    }

    obtenirRole(): string {
        return "Membre de la coopérative";
    }

    sePresenter(): string {
        return `Salam! Man la ${this.prenom} ${this.nom}, membre n°${this.numeroMembre}`;
    }
}

// 10. FONCTION GÉNÉRIQUE avec contraintes extends
// T extends PersonneCooperative signifie que T doit être un sous-type de PersonneCooperative
function enregistrerPersonne<T extends PersonneCooperative>(personne: T): T {
    console.log(`Enregistrement de ${personne.prenom} ${personne.nom} - ${personne.obtenirRole()}`);
    return personne;
}

// Contrainte générique pour les objets avec propriété 'nom'
function obtenirNom<T extends { nom: string }>(element: T): string {
    return element.nom;
}

// 11. TYPE OBJECT
// Type pour tout objet (non-primitif)
function sauvegarderDonnees(donnees: object): void {
    console.log("Sauvegarde des données:", JSON.stringify(donnees, null, 2));
}

// Type object plus spécifique
type InfosCooperative = {
    nom: string;
    adresse: string;
    membres: number;
    dateCreation: Date;
};

// 12. ALIAS OU TYPE PERSONNALISÉ
// Créer des noms plus descriptifs pour des types complexes
type CodeProduit = string;
type PrixFCFA = number;
type QuantiteKG = number;

type FonctionCalculPrix = (quantite: QuantiteKG, prixUnitaire: PrixFCFA) => PrixFCFA;
type CallbackVente = (produit: string, montant: PrixFCFA) => void;

// Alias pour des types union complexes
type EtatStock = "disponible" | "rupture" | "commande_en_cours" | "saisonnier";
type ModePayement = "espèces" | "orange_money" | "wave" | "crédit";

// 13. TYPE OBJET ANONYME
// Objet sans nom de type défini
function traiterVente(vente: { 
    produit: string; 
    quantite: number; 
    prix: number; 
    acheteur: { nom: string; telephone?: string } 
}): string {
    const total = vente.quantite * vente.prix;
    return `Vente: ${vente.quantite}kg de ${vente.produit} à ${vente.acheteur.nom} pour ${total} FCFA`;
}

// 14. TYPE DE RETOUR DE FONCTION
// Spécifier explicitement ce qu'une fonction retourne
function calculerRevenuTotal(ventes: Array<{quantite: number, prix: number}>): PrixFCFA {
    return ventes.reduce((total, vente) => total + (vente.quantite * vente.prix), 0);
}

function obtenirInfosMembre(numeroMembre: string): MembreCooperative | null {
    // Simulation de recherche
    return null;
}

function genererRapport(): { totalVentes: number; produitsVendus: string[]; benefices: number } {
    return {
        totalVentes: 150000,
        produitsVendus: ["Arachide", "Mil", "Niébé"],
        benefices: 25000
    };
}

// 15. FIND - Méthode de recherche dans les tableaux
class RegistreProduits {
    private produits: Produit[] = [];

    ajouterProduit(produit: Produit): void {
        this.produits.push(produit);
    }

    // Utilisation de find()
    trouverProduitParNom(nom: string): Produit | undefined {
        return this.produits.find(produit => produit.nom  nom);
    }

    trouverProduitParType(type: TypeProduit): Produit | undefined {
        return this.produits.find(produit => produit.type  type);
    }

    // Utilisation de findIndex()
    obtenirIndexProduit(id: number): number {
        return this.produits.findIndex(produit => produit.id  id);
    }
}

// 16. TYPE OBJET IMBRIQUÉ
// Types avec structures complexes imbriquées
type AdresseComplete = {
    quartier: string;
    commune: string;
    departement: string;
    region: string;
    codePostal?: string;
};

type MembreComplet = {
    informationsPersonnelles: {
        nom: string;
        prenom: string;
        dateNaissance: Date;
        lieuNaissance: string;
    };
    contact: {
        telephone: string;
        email?: string;
        adresse: AdresseComplete;
    };
    cooperative: {
        numeroMembre: string;
        dateAdhesion: Date;
        cotisations: {
            montant: number;
            frequence: "mensuelle" | "trimestrielle" | "annuelle";
            dernierPayement: Date;
        };
        activites: string[];
    };
};

// 17. FN SANS RETOUR: VOID - UNDEFINED
// void: fonction qui ne retourne rien intentionnellement
function afficherMessage(message: string): void {
    console.log(`${message}`);
    // Pas de return ou return sans valeur
}

function envoyerNotification(destinataire: string, message: string): void {
    console.log(`SMS envoyé à ${destinataire}: ${message}`);
}

// undefined: peut retourner undefined explicitement
function rechercherMembre(critere: string): MembreCooperative | undefined {
    // Simulation de recherche qui peut ne rien trouver
    return undefined;
}

// 18. ARRAY - Tableaux typés
// Différentes façons de déclarer des tableaux
let produitsDisponibles: string[] = ["Arachide", "Mil", "Maïs", "Niébé"];
let prixProduits: Array<number> = [250, 300, 200, 400];
let membresActifs: MembreCooperative[] = [];

// Tableau avec type union
let stockInfo: (string | number)[] = ["Arachide", 1500, "Mil", 800, "Maïs", 1200];

// Tuple - tableau avec types et longueur fixes
let venteDuJour: [string, number, number] = ["Arachide", 500, 250]; // [produit, quantité, prix]

// 19. FN AVEC RETOUR
// Fonctions qui retournent des valeurs typées
function calculerTotalVente(quantite: QuantiteKG, prixUnitaire: PrixFCFA): PrixFCFA {
    return quantite * prixUnitaire;
}

function obtenirMeilleurPrix(produit: string): { prix: number; fournisseur: string } {
    // Simulation de recherche du meilleur prix
    return {
        prix: 280,
        fournisseur: "Marché Sandaga"
    };
}

function genererCodeProduit(): CodeProduit {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `PROD-${timestamp}-${random}`;
}

//  CLASSES ET INTERFACES PRINCIPALES 

interface Produit {
    id: number;
    nom: string;
    type: TypeProduit;
    prix: PrixFCFA;
    quantiteStock: QuantiteKG;
    origine: string;
    saisonOptimale: SaisonCulture;
}

class CooperativeJappo {
    private membres: MembreCooperative[] = [];
    private produits: Produit[] = [];
    private readonly dateCreation: Date = new Date("2015-06-15");

    constructor(public nom: string = "Coopérative Jappo") {}

    // Méthode avec fonction callback
    ajouterMembre(
        membre: MembreCooperative, 
        callback?: (message: string) => void
    ): void {
        this.membres.push(membre);
        const message = `${membre.prenom} ${membre.nom} a rejoint la coopérative!`;
        
        if (callback) {
            callback(message);
        } else {
            console.log(message);
        }
    }

    // Méthode utilisant find()
    rechercherMembre(numeroMembre: string): MembreCooperative | undefined {
        return this.membres.find(membre => membre.numeroMembre  numeroMembre);
    }

    // Méthode avec type de retour complexe
    obtenirStatistiques(): {
        totalMembres: number;
        membresActifs: number;
        produitsDisponibles: number;
        chiffreAffaires: PrixFCFA;
    } {
        const membresActifs = this.membres.filter(m => m.statut  StatutMembre.ACTIF).length;
        const produitsDisponibles = this.produits.filter(p => p.quantiteStock > 0).length;
        
        return {
            totalMembres: this.membres.length,
            membresActifs,
            produitsDisponibles,
            chiffreAffaires: 2500000 // Simulation
        };
    }

    // Méthode générique avec extends
    filtrerElements<T extends { nom: string }>(elements: T[], critere: string): T[] {
        return elements.filter(element => 
            element.nom.toLowerCase().includes(critere.toLowerCase())
        );
    }
}

//  DÉMONSTRATION DU SYSTÈME 

console.log(" COOPÉRATIVE AGRICOLE JAPPO - KAOLACK \n");

// Création de la coopérative
const cooperative = new CooperativeJappo();

// Affichage du message d'accueil
console.log(messageAccueil);
console.log(`Adresse: ${adresse}`);
console.log(`Slogan: ${slogan}\n`);

// Création de membres
const aminata = new MembreCooperative(
    "Diop", "Aminata", "77 123 45 67", "JAPPO001", 
    new Date("2020-03-15"), StatutMembre.ACTIF
);

const moussa = new MembreCooperative(
    "Fall", "Moussa", "76 987 65 43", "JAPPO002", 
    new Date("2018-01-10"), StatutMembre.FONDATEUR
);

// Ajout des membres avec callback
console.log(" AJOUT DE MEMBRES ");
cooperative.ajouterMembre(aminata, (message) => console.log(` ${message}`));
cooperative.ajouterMembre(moussa, (message) => console.log(` ${message}`));

// Présentations
console.log("\n PRÉSENTATIONS ");
console.log(aminata.sePresenter());
console.log(moussa.sePresenter());

// Gestion des produits
console.log("\n GESTION DES PRODUITS ");
const gestionnaire = new GestionnaireStock();

const produits: Produit[] = [
    {
        id: 1,
        nom: "Arachide",
        type: TypeProduit.LEGUMINEUSE,
        prix: 250,
        quantiteStock: 1500,
        origine: "Kaolack",
        saisonOptimale: SaisonCulture.HIVERNAGE
    },
    {
        id: 2,
        nom: "Mil",
        type: TypeProduit.CEREALE,
        prix: 300,
        quantiteStock: 800,
        origine: "Diourbel",
        saisonOptimale: SaisonCulture.HIVERNAGE
    }
];

produits.forEach(produit => {
    gestionnaire.ajouterProduit(produit);
    console.log(`${produit.nom} ajouté - ${verifierTypeProduit(produit.type)}`);
});

// Test des surcharges de méthode
console.log("\n RECHERCHE DE PRODUITS ");
const produitParId = gestionnaire.rechercher(1);
console.log(`Recherche par ID 1:`, produitParId?.nom);

const produitsParNom = gestionnaire.rechercher("ara");
console.log(`Recherche par nom "ara":`, (produitsParNom as Produit[]).map(p => p.nom));

// Traitement d'une vente avec type objet anonyme
console.log("\n TRAITEMENT DES VENTES ");
const venteDuJour = {
    produit: "Arachide",
    quantite: 50,
    prix: 250,
    acheteur: { nom: "Marché Central", telephone: "33 123 45 67" }
};

console.log(traiterVente(venteDuJour));

// Calculs avec les fonctions typées
const calculPrix: CalculateurPrix = (quantite, prix) => quantite * prix;
const totalVente = calculPrix(50, 250);
console.log(`Total de la vente: ${totalVente} FCFA`);

// Statistiques de la coopérative
console.log("\n STATISTIQUES ");
const stats = cooperative.obtenirStatistiques();
console.log(`Membres totaux: ${stats.totalMembres}`);
console.log(`Membres actifs: ${stats.membresActifs}`);
console.log(`Produits disponibles: ${stats.produitsDisponibles}`);
console.log(`Chiffre d'affaires: ${stats.chiffreAffaires.toLocaleString()} FCFA`);

// Test avec des arrays
console.log("\n PRODUITS DISPONIBLES ");
produitsDisponibles.forEach((produit, index) => {
    console.log(`${index + 1}. ${produit} - ${prixProduits[index]} FCFA/kg`);
});

// Génération de rapport
console.log("\n RAPPORT MENSUEL ");
const rapport = genererRapport();
console.log(`Total des ventes: ${rapport.totalVentes.toLocaleString()} FCFA`);
console.log(`Produits vendus: ${rapport.produitsVendus.join(", ")}`);
console.log(`Bénéfices: ${rapport.benefices.toLocaleString()} FCFA`);

// Messages de notification (fonctions void)
console.log("\n NOTIFICATIONS ");
afficherMessage("Réunion mensuelle prévue demain à 14h");
envoyerNotification("77 123 45 67", "Votre cotisation est due");

// Test des énumérations
console.log("\n SAISONS DE CULTURE ");
Object.values(SaisonCulture).forEach(saison => {
    console.log(`- ${saison}`);
});

console.log("\n FIN DU PROGRAMME ");
