"use client";

import { useEffect, useState } from "react";

interface Item {
  id: number;
  name: string;
}

interface IncomingGood {
  id: number;
  itemId: number;
  item: Item;
  quantity: number;
  supplier: string | null;
  date: string;
  createdAt: string;
}

export default function IncomingPage() {
  const [incomingGoods, setIncomingGoods] = useState<IncomingGood[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    itemId: "",
    quantity: "",
    supplier: "",
    date: "",
  });

  const fetchIncomingGoods = async () => {
    try {
      const res = await fetch("/api/incoming");
      const data = await res.json();
      setIncomingGoods(data);
    } catch (error) {
      console.error("Failed to fetch incoming goods:", error);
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
    fetchIncomingGoods();
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const incomingData = {
      itemId: parseInt(form.itemId),
      quantity: parseInt(form.quantity),
      supplier: form.supplier || null,
      date: form.date || new Date().toISOString(),
    };

    await fetch("/api/incoming", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(incomingData),
    });

    setForm({ itemId: "", quantity: "", supplier: "", date: "" });
    fetchIncomingGoods();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Incoming Goods</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Record Incoming Goods</h2>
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
              <label className="block text-sm font-medium mb-2">Supplier</label>
              <input
                type="text"
                value={form.supplier}
                onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                className="w-full p-2 border rounded"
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
            Record Incoming Goods
          </button>
        </form>

        <div className="bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Item</th>
                <th className="text-left p-4">Quantity</th>
                <th className="text-left p-4">Supplier</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {incomingGoods.map((incoming) => (
                <tr key={incoming.id} className="border-b">
                  <td className="p-4">{incoming.item.name}</td>
                  <td className="p-4">{incoming.quantity}</td>
                  <td className="p-4">{incoming.supplier || "-"}</td>
                  <td className="p-4">
                    {new Date(incoming.date).toLocaleDateString()}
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
