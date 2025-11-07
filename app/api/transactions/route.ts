import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const transactions = await prisma.transaction.findMany({
      include: {
        item: true,
      },
    });
    return NextResponse.json(transactions);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { itemId, quantity, price, type, date } = await request.json();

    const total = quantity * price;

    const transaction = await prisma.transaction.create({
      data: {
        itemId,
        quantity,
        price,
        total,
        type,
        date: date ? new Date(date) : new Date(),
      },
      include: {
        item: true,
      },
    });
    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}
