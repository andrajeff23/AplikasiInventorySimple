"use client";

import { useEffect, useState } from "react";

interface ProfitLossReport {
  totalRevenue: number;
  totalCost: number;
  profit: number;
  transactions: {
    id: number;
    item: string;
    quantity: number;
    price: number;
    total: number;
    type: string;
    date: string;
  }[];
}

export default function ProfitLossPage() {
  const [report, setReport] = useState<ProfitLossReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await fetch("/api/reports/profit-loss");
      const data = await res.json();
      setReport(data);
    } catch (error) {
      console.error("Failed to fetch profit loss report:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  if (!report) return <div>No data available</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Profit & Loss Report</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
            <p className="text-2xl font-bold text-green-600">
              ${report.totalRevenue.toFixed(2)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Total Cost</h3>
            <p className="text-2xl font-bold text-red-600">
              ${report.totalCost.toFixed(2)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Profit</h3>
            <p
              className={`text-2xl font-bold ${
                report.profit >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              ${report.profit.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold p-6 border-b">
            Transaction Details
          </h2>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Item</th>
                <th className="text-left p-4">Quantity</th>
                <th className="text-left p-4">Price</th>
                <th className="text-left p-4">Total</th>
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {report.transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b">
                  <td className="p-4">{transaction.item}</td>
                  <td className="p-4">{transaction.quantity}</td>
                  <td className="p-4">${transaction.price.toFixed(2)}</td>
                  <td className="p-4">${transaction.total.toFixed(2)}</td>
                  <td className="p-4">{transaction.type}</td>
                  <td className="p-4">
                    {new Date(transaction.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
