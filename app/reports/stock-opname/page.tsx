"use client";

import { useEffect, useState } from "react";

interface StockReport {
  id: number;
  name: string;
  category: string;
  currentStock: number;
  totalIncoming: number;
  totalOutgoing: number;
}

export default function StockOpnamePage() {
  const [report, setReport] = useState<StockReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await fetch("/api/reports/stock-opname");
      const data = await res.json();
      setReport(data);
    } catch (error) {
      console.error("Failed to fetch stock opname report:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Stock Opname Report</h1>

        <div className="bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Item Name</th>
                <th className="text-left p-4">Category</th>
                <th className="text-left p-4">Current Stock</th>
                <th className="text-left p-4">Total Incoming</th>
                <th className="text-left p-4">Total Outgoing</th>
              </tr>
            </thead>
            <tbody>
              {report.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-4">{item.name}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">{item.currentStock}</td>
                  <td className="p-4">{item.totalIncoming}</td>
                  <td className="p-4">{item.totalOutgoing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
