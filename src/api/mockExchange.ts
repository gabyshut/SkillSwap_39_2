const STORAGE_KEY = 'mock_exchanges';
const ID_KEY = 'mock_exchanges_id';

export const ExchangeStatus = {
    DECLINED: 'DECLINED',
    ACCEPTED: 'ACCEPTED',
    PENDING: 'PENDING',
    DONE: 'DONE',
} as const satisfies Record<string, string>;

export type ExchangeStatus =
    (typeof ExchangeStatus)[keyof typeof ExchangeStatus];

export interface ExchangeRequest {
    proposerId: number;
    recipientId: number;
    offerSkillId: number;
    requestSkillId: number;
}

export interface Exchange extends ExchangeRequest {
    id: number;
    status: ExchangeStatus;
    createdAt: number;
}

export interface ExchangeUpdate {
    id: number;
    status?: ExchangeStatus;
    offerSkillId?: number;
    requestSkillId?: number;
}

let db: Exchange[] = loadDB();
let id = loadId();

function loadDB(): Exchange[] {
    try {
        const json = localStorage.getItem(STORAGE_KEY);
        return json ? JSON.parse(json) : [];
    } catch {
        return [];
    }
}

function saveDB() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function loadId(): number {
    const stored = localStorage.getItem(ID_KEY);
    return stored ? parseInt(stored, 10) : 1;
}

function saveId() {
    localStorage.setItem(ID_KEY, String(id));
}

/** Utility to simulate network delay */
const simulateDelay = <T>(result: T, delay = 300): Promise<T> =>
    new Promise(resolve => setTimeout(() => resolve(result), delay));

export const mockExchange = {
    async post(exchange: ExchangeRequest): Promise<Exchange> {
        const newExchange: Exchange = {
            ...exchange,
            id: id++,
            status: ExchangeStatus.PENDING,
            createdAt: Date.now(),
        };
        db.push(newExchange);
        saveDB();
        saveId();
        return simulateDelay(newExchange);
    },

    async update(partial: ExchangeUpdate): Promise<Exchange | null> {
        let updated: Exchange | null = null;
        db = db.map(el => {
            if (el.id === partial.id) {
                updated = { ...el, ...partial };
                return updated;
            }
            return el;
        });
        if (updated) saveDB();
        return simulateDelay(updated);
    },

    async getAll(): Promise<readonly Exchange[]> {
        return simulateDelay([...db]);
    },

    async getById(id: number): Promise<Exchange | null> {
        const found = db.find(el => el.id === id) ?? null;
        return simulateDelay(found);
    },

    async reset(): Promise<void> {
        db = [];
        id = 1;
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(ID_KEY);
        return simulateDelay(undefined);
    },
};
