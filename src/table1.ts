// Interface de base utilisateur
interface IUser {
    id: number;
    nom: string;
    email: string;
    role: 'admin' | 'user';
    readonly createdAt: Date;
    updatedAt?: Date;
}

// Héritage entre interfaces
interface IPersonne {
    nom: string;
    email: string;
}

interface IAdmin extends IPersonne {
    permissions: string[];
}

// Interface avec méthode fonctionnelle
interface Operation {
    (a: number, b: number): number;
}

// Interface comme type de fonction
const addition: Operation = (x, y) => x + y;

// Décorateur de rôle
function IsRole(roleRequis: 'admin' | 'user') {
    return function (target: any, key: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args: any[]) {
            if (this.currentUser?.role !== roleRequis) {
                throw new Error(`Accès interdit. Rôle requis: ${roleRequis}`);
            }
            return originalMethod.apply(this, args);
        };
        return descriptor;
    };
}

// Classe concrète User
class Users implements IUser {
    constructor(
        public id: number,
        public nom: string,
        public email: string,
        public role: 'admin' | 'user',
        public readonly createdAt: Date = new Date(),
        public updatedAt?: Date
    ) {}

    // Getters et setters
    get emailDomain(): string {
        return this.email.split('@')[1];
    }

    set updateNom(nouveauNom: string) {
        this.nom = nouveauNom.toUpperCase();
    }
}

// Interface de service utilisateur
interface IUserService {
    ajouter(user: Users): void;
    lister(): Users[];
    supprimer(id: number): void;
    modifier(id: number, data: Partial<IUser>): void;
}

// Classe UserService avec décorateurs, méthodes et attributs privés
class UserService implements IUserService {
    private utilisateurs: Users[] = [];

    constructor(private _currentUser: Users) {}

    get currentUser(): Users {
        return this._currentUser;
    }

    @IsRole('admin')
    ajouter(user: Users): void {
        this.utilisateurs.push(user);
    }

    lister(): Users[] {
        return this.utilisateurs;
    }

    @IsRole('admin')
    supprimer(id: number): void {
        this.utilisateurs = this.utilisateurs.filter(u => u.id !== id);
    }

    @IsRole('admin')
    modifier(id: number, data: Partial<IUser>): void {
        const index = this.utilisateurs.findIndex(u => u.id === id);
        if (index !== -1) {
            const user = this.utilisateurs[index];
            this.utilisateurs[index] = { ...user, ...data, updatedAt: new Date() };
        }
    }
}

// Classe générique
class Store<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return this.items;
    }
}

// Classe abstraite avec override
abstract class Logger {
    abstract log(message: string): void;

    timestamp(): string {
        return new Date().toISOString();
    }
}

class ConsoleLogger extends Logger {
    override log(message: string): void {
        console.log(`[${this.timestamp()}] ${message}`);
    }
}

// Fonction générique avec keyof
function getPropriete<T, K extends keyof T>(obj: T, cle: K): T[K] {
    return obj[cle];
}

// --- Tests / Exécution ---

const admin = new Users(1, 'Admin', 'admin@odc.com', 'admin');
const users = new Users(2, 'Utilisateur', 'user@odc.com', 'user');

const serviceAdmin = new UserService(admin);
serviceAdmin.ajouter(new Users(3, 'Fallou Senghor', 'fallou@odc.com', 'user'));
console.log(serviceAdmin.lister());

const serviceUser = new UserService(users);
try {
    serviceUser.ajouter(new Users(4, 'Hacker', 'Bamba@odc.com', 'user'));
} catch (e) {
    console.error((e as Error).message);
}

// Tuple
const coordonnees: [number, number] = [14.6928, -17.4467];

// fill()
const defaultUsers = Array(2).fill(new Users(0, 'Test', 'test@test.com', 'user'));
console.log(defaultUsers);

// keyof
console.log(getPropriete(admin, 'email')); // admin@odc.com

// Setter
admin.updateNom = "khouss";
console.log(admin.nom); // "KHOUSS"

// Logger
const logger = new ConsoleLogger();
logger.log("Système démarré");

// Store générique
const userStore = new Store<Users>();
userStore.add(admin);
userStore.add(users);
console.log(userStore.getAll());
