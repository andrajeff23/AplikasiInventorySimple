import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const transactions = await prisma.transaction.findMany({
      include: {
        item: true,
      },
    });

    let totalRevenue = 0;
    let totalCost = 0;

    transactions.forEach(transaction => {
      if (transaction.type === 'sale') {
        totalRevenue += transaction.total;
        totalCost += transaction.quantity * transaction.item.costPrice;
      }
    });

    const profit = totalRevenue - totalCost;

    const report = {
      totalRevenue,
      totalCost,
      profit,
      transactions: transactions.map(t => ({
        id: t.id,
        item: t.item.name,
        quantity: t.quantity,
        price: t.price,
        total: t.total,
        type: t.type,
        date: t.date,
      })),
    };

    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate profit loss report' }, { status: 500 });
  }
}
