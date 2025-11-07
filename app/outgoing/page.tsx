"use client";

import { useEffect, useState } from "react";

interface Item {
  id: number;
  name: string;
}

interface OutgoingGood {
  id: number;
  itemId: number;
  item: Item;
  quantity: number;
  reason: string | null;
  date: string;
  createdAt: string;
}

export default function OutgoingPage() {
  const [outgoingGoods, setOutgoingGoods] = useState<OutgoingGood[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    itemId: "",
    quantity: "",
    reason: "",
    date: "",
  });

  const fetchOutgoingGoods = async () => {
    try {
      const res = await fetch("/api/outgoing");
      const data = await res.json();
      setOutgoingGoods(data);
    } catch (error) {
      console.error("Failed to fetch outgoing goods:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/items");
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    }
  };

  useEffect(() => {
    fetchOutgoingGoods();
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const outgoingData = {
      itemId: parseInt(form.itemId),
      quantity: parseInt(form.quantity),
      reason: form.reason || null,
      date: form.date || new Date().toISOString(),
    };

    await fetch("/api/outgoing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(outgoingData),
    });

    setForm({ itemId: "", quantity: "", reason: "", date: "" });
    fetchOutgoingGoods();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Outgoing Goods</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Record Outgoing Goods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Item</label>
              <select
                value={form.itemId}
                onChange={(e) => setForm({ ...form, itemId: e.target.value })}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Select Item</option>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <input
                type="number"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="w-full p-2 border rounded"
                required
                min="1"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Reason</label>
              <input
                type="text"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                className="w-full p-2 border rounded"
                placeholder="e.g., Sale, Damage"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Record Outgoing Goods
          </button>
        </form>

        <div className="bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Item</th>
                <th className="text-left p-4">Quantity</th>
                <th className="text-left p-4">Reason</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {outgoingGoods.map((outgoing) => (
                <tr key={outgoing.id} className="border-b">
                  <td className="p-4">{outgoing.item.name}</td>
                  <td className="p-4">{outgoing.quantity}</td>
                  <td className="p-4">{outgoing.reason || "-"}</td>
                  <td className="p-4">
                    {new Date(outgoing.date).toLocaleDateString()}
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
