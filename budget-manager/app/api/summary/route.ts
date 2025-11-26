import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const income = await prisma.transaction.aggregate({
            _sum: { amount: true },
            where: { category: { type: 'income' } },
        });

        const expense = await prisma.transaction.aggregate({
            _sum: { amount: true },
            where: { category: { type: 'expense' } },
        });

        return NextResponse.json({
            income: income._sum.amount || 0,
            expense: expense._sum.amount || 0,
            balance: (income._sum.amount || 0) - (expense._sum.amount || 0),
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch summary' }, { status: 500 });
    }
}
