export interface Category {
    id: number;
    name: string;
    type: 'income' | 'expense';
}

export interface Transaction {
    id: number;
    amount: number;
    description: string;
    date: string;
    categoryId: number;
    category?: Category;
}

export interface Summary {
    income: number;
    expense: number;
    balance: number;
}
