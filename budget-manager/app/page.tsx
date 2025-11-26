'use client';

import { useEffect, useState } from 'react';
import Dashboard from '@/components/Dashboard';
import TransactionList from '@/components/TransactionList';
import TransactionForm from '@/components/TransactionForm';
import { Category, Summary, Transaction } from '@/types';

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary>({ income: 0, expense: 0, balance: 0 });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [transRes, sumRes, catsRes] = await Promise.all([
        fetch('/api/transactions'),
        fetch('/api/summary'),
        fetch('/api/categories'), // We need to implement this one!
      ]);

      if (transRes.ok) setTransactions(await transRes.json());
      if (sumRes.ok) setSummary(await sumRes.json());
      if (catsRes.ok) setCategories(await catsRes.json());
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddTransaction = async (data: any) => {
    const res = await fetch('/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      fetchData(); // Refresh data
    }
  };

  const handleDeleteTransaction = async (id: number) => {
    const res = await fetch(`/api/transactions/${id}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      fetchData(); // Refresh data
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Budget Manager</h1>
          <p className="text-gray-500 mt-1">Track your income and expenses</p>
        </header>

        <Dashboard summary={summary} />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
          </div>
          <div>
            <TransactionForm categories={categories} onAdd={handleAddTransaction} />
          </div>
        </div>
      </div>
    </main>
  );
}
