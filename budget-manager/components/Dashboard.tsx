'use client';

import { Summary } from '@/types';
import { ArrowDownIcon, ArrowUpIcon, WalletIcon } from 'lucide-react';

export default function Dashboard({ summary }: { summary: Summary }) {
    return (
        <div className="grid gap-4 md:grid-cols-3 mb-8">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Balance</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">
                            ${summary.balance.toFixed(2)}
                        </h3>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-full">
                        <WalletIcon className="w-6 h-6 text-blue-600" />
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Income</p>
                        <h3 className="text-2xl font-bold text-green-600 mt-1">
                            +${summary.income.toFixed(2)}
                        </h3>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full">
                        <ArrowUpIcon className="w-6 h-6 text-green-600" />
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Expenses</p>
                        <h3 className="text-2xl font-bold text-red-600 mt-1">
                            -${summary.expense.toFixed(2)}
                        </h3>
                    </div>
                    <div className="p-3 bg-red-50 rounded-full">
                        <ArrowDownIcon className="w-6 h-6 text-red-600" />
                    </div>
                </div>
            </div>
        </div>
    );
}
