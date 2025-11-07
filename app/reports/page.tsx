"use client";

import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Reports</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/reports/stock-opname"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Stock Opname Report</h2>
            <p>View current stock levels and movement history</p>
          </Link>
          <Link
            href="/reports/profit-loss"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">
              Profit & Loss Report
            </h2>
            <p>View revenue, costs, and profit calculations</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
