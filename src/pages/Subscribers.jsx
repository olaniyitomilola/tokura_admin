import { useEffect, useState } from "react";

const baseURL = import.meta.env.VITE_API_URL;

export default function Subscribers() {
  const [subscribers, setSubscribers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const res = await fetch(`${baseURL}/subscribers`);
        if (!res.ok) throw new Error("Failed to fetch subscribers");
        const data = await res.json();

        const activeSubscribers = data.filter((s) => s.status === true);
        setSubscribers(activeSubscribers);
        setFiltered(activeSubscribers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscribers();
  }, []);

  // Update filtered list based on search
  useEffect(() => {
    const filteredList = subscribers.filter(
      (s) =>
        s.first_name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(filteredList);
  }, [search, subscribers]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (filtered.length === 0) return <div className="p-6">No matching subscribers found.</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Active Subscribers</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 mb-4 w-full"
      />

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-auto border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-right">Email</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50 ">
                <td className="px-4 py-2 text-left">{s.first_name}</td>
                <td className="px-4 py-2 text-right">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
