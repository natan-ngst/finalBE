import { useEffect, useState } from "react";
import api from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    const res = await api.get("/dashboard");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard</h1>

      {/* CARDS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <p>Total Produk</p>
          <h2 className="text-2xl font-bold">{data.totalProduct}</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p>Total Stok</p>
          <h2 className="text-2xl font-bold">{data.totalStock}</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p>Stok Rendah</p>
          <h2 className="text-2xl font-bold text-red-500">{data.lowStock}</h2>
        </div>
      </div>

      {/* CHART */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="mb-4 font-semibold">Stock per Product</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.chart}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="stock" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
