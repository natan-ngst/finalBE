import { useEffect, useState } from "react";
import api from "../services/api";
import type { Product } from "../types";

export default function Transactions() {
  const [products, setProducts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  const [form, setForm] = useState({
    productId: 0,
    quantity: 0,
    type: "OUT",
    date: "",
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error ambil produk", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await api.get("/transactions");
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/transactions", form);

      alert("Transaction success!");

      // 🔥 update history TANPA reload
      fetchTransactions();

      // reset form
      setForm({
        productId: "",
        quantity: 0,
        type: "OUT",
        date: "",
      });
    } catch (err: any) {
      console.error(err);

      if (err.response?.data) {
        alert("Error: " + err.response.data);
      } else {
        alert("Transaction gagal!");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow flex flex-wrap gap-2"
      >
        <select
          className="border p-2 rounded"
          value={form.productId}
          onChange={(e) =>
            setForm({ ...form, productId: Number(e.target.value) })
          }
        >
          <option value="">Pilih Produk</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          className="border p-2 rounded w-24"
          type="number"
          placeholder="Qty"
          onChange={(e) =>
            setForm({ ...form, quantity: Number(e.target.value) })
          }
        />

        <select
          className="border p-2 rounded"
          value={form.type}
          onChange={(e) =>
            setForm({
              ...form,
              type: e.target.value as "IN" | "OUT",
            })
          }
        >
          <option value="IN">IN</option>
          <option value="OUT">OUT</option>
        </select>

        <input
          className="border p-2 rounded"
          type="date"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button className="bg-green-500 text-white px-4 rounded hover:bg-green-600">
          Submit
        </button>
      </form>

      <h2 className="text-xl font-bold mt-6 mb-3">📜 History Transaksi</h2>

      <div className="bg-white rounded-xl shadow p-4">
        {transactions.length === 0 ? (
          <p className="text-gray-400 text-center">Belum ada transaksi</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Produk</th>
                <th>Qty</th>
                <th>Tipe</th>
                <th>Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td>
                    {products.find((p) => p.id === t.productId)?.name || "-"}
                  </td>
                  <td>{t.quantity}</td>
                  <td
                    className={
                      t.type === "OUT"
                        ? "text-red-500 font-semibold"
                        : "text-green-500 font-semibold"
                    }
                  >
                    {t.type}
                  </td>
                  <td>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
