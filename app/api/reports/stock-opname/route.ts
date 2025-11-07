import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const items = await prisma.item.findMany({
      include: {
        category: true,
        incomingGoods: true,
        outgoingGoods: true,
      },
    });

    const report = items.map(item => ({
      id: item.id,
      name: item.name,
      category: item.category.name,
      currentStock: item.stock,
      totalIncoming: item.incomingGoods.reduce((sum, inc) => sum + inc.quantity, 0),
      totalOutgoing: item.outgoingGoods.reduce((sum, out) => sum + out.quantity, 0),
    }));

    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate stock opname report' }, { status: 500 });
  }
}
