import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const baseURL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [data, setData] = useState(null);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch visitors
        const resVis = await fetch(`${baseURL}/vis`);
        const visJson = await resVis.json();

        // Fetch subscribers
        const resSub = await fetch(`${baseURL}/subscribers`);
        const subJson = await resSub.json();
        const activeSubscribers = subJson.filter((s) => s.status === true);

        setData(visJson);
        setSubscribersCount(activeSubscribers.length);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!data) return <div className="p-6 text-red-600">No data available.</div>;

  // helper to navigate with query params
  const goToVisitors = (filter) => navigate(`/visitors?date=${filter}`);
  const goToSubscribers = () => navigate("/subscribers");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Visitor Insights</h1>

      {/* Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div
          onClick={() => goToVisitors("today")}
          className="bg-white shadow p-4 rounded-lg border cursor-pointer hover:shadow-md transition"
        >
          <h2 className="text-gray-600 text-sm">Visitors Today</h2>
          <p className="text-2xl font-bold">{data.visitorsToday}</p>
        </div>
        <div
          onClick={() => goToVisitors("7")}
          className="bg-white shadow p-4 rounded-lg border cursor-pointer hover:shadow-md transition"
        >
          <h2 className="text-gray-600 text-sm">Last 7 Days</h2>
          <p className="text-2xl font-bold">{data.last7Days}</p>
        </div>
        <div
          onClick={() => goToVisitors("all")}
          className="bg-white shadow p-4 rounded-lg border cursor-pointer hover:shadow-md transition"
        >
          <h2 className="text-gray-600 text-sm">Total Visitors</h2>
          <p className="text-2xl font-bold">{data.totalVisitors}</p>
        </div>
        <div
          onClick={goToSubscribers}
          className="bg-white shadow p-4 rounded-lg border cursor-pointer hover:shadow-md transition"
        >
          <h2 className="text-gray-600 text-sm">Subscribers</h2>
          <p className="text-2xl font-bold">{subscribersCount}</p>
        </div>
      </div>
    </div>
  );
}
