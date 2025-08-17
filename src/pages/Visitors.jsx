import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const baseURL = import.meta.env.VITE_API_URL;

export default function Visitors() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(20); // ✅ limit

  const location = useLocation();
  const navigate = useNavigate();

  // Read query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const dateParam = params.get("date");
    const countryParam = params.get("country");

    if (dateParam) setDateFilter(dateParam);
    if (countryParam) setCountryFilter(countryParam);
  }, [location.search]);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    if (dateFilter) params.set("date", dateFilter);
    else params.delete("date");

    if (countryFilter && countryFilter !== "All") params.set("country", countryFilter);
    else params.delete("country");

    const newSearch = `?${params.toString()}`;
    if (newSearch !== location.search) {
      navigate(newSearch, { replace: true });
    }
  }, [dateFilter, countryFilter, location.search, navigate]);

  // Fetch visitors
  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const res = await fetch(`${baseURL}/vis`);
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Failed to fetch visitor data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVisitors();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!data) return <div className="p-6 text-red-600">No data available.</div>;

  // Get unique countries
  const uniqueCountries = [...new Set(data.visitors.map(v => v.country).filter(Boolean))];

  // Filter visitors
  const filteredVisitors = data.visitors.filter(v => {
    const matchesSearch = [v.ip_address, v.country, v.city].some(field =>
      field?.toLowerCase().includes(search.toLowerCase())
    );

    const matchesCountry = countryFilter === "All" || v.country === countryFilter;

    const visitDate = new Date(v.visit_date);
    const now = new Date();
    const daysAgo = (d) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - d);

    const isSameDay = (d1, d2) =>
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();

    const matchesDate =
      dateFilter === "All" ||
      dateFilter === "all" ||
      (dateFilter === "today" && isSameDay(visitDate, now)) ||
      (dateFilter === "7" && visitDate >= daysAgo(7)) ||
      (dateFilter === "30" && visitDate >= daysAgo(30));

    return matchesSearch && matchesCountry && matchesDate;
  });

  // ✅ Paginate
  const visibleVisitors = filteredVisitors.slice(0, visibleCount);
  const hasMore = visibleVisitors.length < filteredVisitors.length;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Visitors</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by IP, Country or City"
          className="border p-2 rounded w-full sm:w-1/3"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleCount(20); // reset pagination when searching
          }}
        />
        <select
          className="border p-2 rounded w-full sm:w-1/4"
          value={countryFilter}
          onChange={(e) => {
            setCountryFilter(e.target.value);
            setVisibleCount(20); // reset
          }}
        >
          <option value="All">All Countries</option>
          {uniqueCountries.map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
        <select
          className="border p-2 rounded w-full sm:w-1/4"
          value={dateFilter}
          onChange={(e) => {
            setDateFilter(e.target.value);
            setVisibleCount(20); // reset
          }}
        >
          <option value="All">All Time</option>
          <option value="today">Today</option>
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
        </select>
      </div>

      {/* Visitor Table */}
      <div className="bg-white shadow rounded-lg overflow-auto border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">IP</th>
              <th className="px-4 py-2 text-left">Country</th>
              <th className="px-4 py-2 text-left">City</th>
            </tr>
          </thead>
          <tbody>
            {visibleVisitors.map((v) => (
              <tr key={v.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{new Date(v.visit_date).toLocaleDateString()}</td>
                <td className="px-4 py-2">{v.ip_address}</td>
                <td className="px-4 py-2">{v.country}</td>
                <td className="px-4 py-2">{v.city || "—"}</td>
              </tr>
            ))}
            {visibleVisitors.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                  No matching visitors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ See More */}
      {hasMore && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => setVisibleCount(visibleCount + 20)}
            className="px-4 py-2 text-sm bg-white text-black rounded hover:bg-black hover:text-white transition shadow"
          >
            See More
          </button>
        </div>
      )}
    </div>
  );
}
