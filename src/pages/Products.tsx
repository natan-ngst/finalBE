import { useEffect, useState } from "react";
import api from "../services/api";
import type { Product } from "../types";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await api.get<Product[]>("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const [form, setForm] = useState<Product>({
    name: "",
    stock: 0,
    price: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        // 🔥 UPDATE
        await api.put(`/products/${editingId}`, form);
      } else {
        // 🔥 CREATE
        await api.post("/products", form);
      }

      setForm({ name: "", stock: 0, price: 0 });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Product>({
    name: "",
    stock: 0,
    price: 0,
  });

  const handleEdit = (p: Product) => {
    setForm({
      name: p.name,
      stock: p.stock,
      price: p.price,
    });

    setEditingId(p.id);
  };

  const handleUpdate = async () => {
    if (!editingId) return;

    try {
      await api.put(`/products/${editingId}`, editForm);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 flex gap-2"
      >
        <input
          className="border p-2 rounded w-full"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 rounded w-24"
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
        />
        <input
          className="border p-2 rounded w-24"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        />

        <button className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600">
          Add
        </button>
      </form>

      {/* LIST */}
      <div className="grid gap-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold text-lg">{p.name}</p>
              <p className="text-sm text-gray-500">
                Stock: {p.stock} | Price: Rp {p.price}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
