import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Inventory Management System
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/categories"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Categories</h2>
            <p>Manage product categories</p>
          </Link>
          <Link
            href="/items"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Items</h2>
            <p>Manage inventory items</p>
          </Link>
          <Link
            href="/incoming"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Incoming Goods</h2>
            <p>Record incoming stock</p>
          </Link>
          <Link
            href="/outgoing"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Outgoing Goods</h2>
            <p>Record outgoing stock</p>
          </Link>
          <Link
            href="/transactions"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Transactions (POS)</h2>
            <p>Point of Sale transactions</p>
          </Link>
          <Link
            href="/reports"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Reports</h2>
            <p>View stock opname and profit/loss reports</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
