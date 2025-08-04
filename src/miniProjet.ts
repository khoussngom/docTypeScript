//Interface de base utilisateur

interface IUser {
    id: number;
    nom: string;
    email: string;
    role: 'admin' | 'user';
    readonly createdAt: Date;
    updatedAt?: Date;
}

// Classe User concrète

class Users implements IUser {
    constructor(
        public id: number,
        public nom: string,
        public email: string,
        public role: 'admin' | 'user',
        public readonly createdAt: Date = new Date(),
        public updatedAt?: Date
    ) {}
}

//  Décorateur @IsRole('admin')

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


// Interface de service utilisateur

interface IUserService {
    ajouter(user: Users): void;
    lister(): Users[];
    supprimer(id: number): void;
    modifier(id: number, data: Partial<IUser>): void;
}

// Classe UserService avec implémentation et décorateur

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


const admin = new Users(1, 'Admin', 'admin@odc.com', 'admin');
const users = new Users(2, 'Utilisateur', 'user@odc.com', 'user');

const serviceAdmin = new UserService(admin);
serviceAdmin.ajouter(new Users(3, 'Fallou Senghor', 'fallou@odc.com', 'user'));
console.log(serviceAdmin.lister());

const serviceUser = new UserService(users);
try {
    serviceUser.ajouter(new Users(4, 'Hacker', 'Bamba@odc.com', 'user'));
} catch (e) {
  console.error(e.message); // Accès interdit. Rôle requis: admin
}
