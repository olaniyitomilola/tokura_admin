// src/pages/Orders.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const baseURL = import.meta.env.VITE_API_URL;

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 20;
    const navigate = useNavigate();

    const getCurrencySymbol = (currency) => {
        switch (currency?.toLowerCase()) {
            case "usd":
                return "$";
            case "cad":
                return "C$";
            case "gbp":
                return "£";
            default:
                return currency + " ";
        }
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case "paid":
                return "bg-yellow-300 text-yellow-800";
            case "shipped":
                return "bg-green-300 text-green-800";
            case "delivered":
                return "bg-blue-300 text-blue-800";
            default:
                return "bg-gray-200 text-gray-800";
        }
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch(`${baseURL}/orders`);
                if (!res.ok) throw new Error("Failed to fetch orders");
                const data = await res.json();
                setOrders(data);
                setFilteredOrders(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    useEffect(() => {
        let filtered = orders;

        if (searchTerm) {
            filtered = filtered.filter(
                (order) =>
                    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    order.orderId.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (statusFilter) {
            filtered = filtered.filter(
                (order) => order.status.toLowerCase() === statusFilter.toLowerCase()
            );
        }

        setFilteredOrders(filtered);
        setCurrentPage(1); // reset page on search/filter change
    }, [searchTerm, statusFilter, orders]);

    // Pagination
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    if (loading) return <div className="p-6">Loading orders...</div>;
    if (error) return <div className="p-6 text-red-600">{error}</div>;
    if (orders.length === 0) return <div className="p-6">No orders found.</div>;

    return (
        <div className=" py-4 max-w-8xl mx-auto">
            <h1 className="text-2xl font-semibold mb-6">Orders</h1>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search by customer or order number"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border p-2 rounded w-full sm:w-1/2"
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border p-2 rounded w-full sm:w-1/4"
                >
                    <option value="">All Statuses</option>
                    <option value="paid">Paid</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                </select>
            </div>

            {/* Table / Mobile Cards */}
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    {/* Desktop header */}
                    <thead className="hidden sm:table-header-group bg-gray-50">
                        <tr>
                            <th className="p-2 text-left">Order</th>
                            <th className="p-2 text-center">Customer</th>
                            <th className="p-2 text-center">Amount</th>
                            <th className="p-2 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="flex flex-col sm:table-row-group gap-4">
                        {currentOrders.map((order) => (
                            <tr
                                key={order.orderId}
                                className="bg-white shadow-md rounded-lg p-4 cursor-pointer hover:shadow-lg flex flex-col sm:table-row"
                                onClick={() => navigate(`/orders/${order.orderId}`, { state: { order } })}
                            >
                                <td className="block sm:table-cell p-2 border-b sm:border-none font-semibold text-center sm:text-left text-center sm:text-left">
                                    {order.orderId}
                                </td>
                                <td className="block sm:table-cell p-2 border-b sm:border-none text-center sm:text-center">
                                    {order.customerName}
                                </td>
                                <td className="block sm:table-cell p-2 border-b sm:border-none text-center sm:text-center">
                                    {getCurrencySymbol(order.items[0]?.currency || "cad")}
                                    {order.totalAmount}
                                </td>
                                <td className="block sm:table-cell p-2 border-b sm:border-none text-center sm:text-right">
                                    <span
                                        className={`px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                            order.status
                                        )}`}
                                    >
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {currentOrders.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center p-4 text-gray-500">
                                    No orders match your search/filter.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center gap-2 mt-4 flex-wrap items-center">
                        <button
                            onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`px-3 py-1 rounded ${currentPage === 1
                                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                        >
                            Prev
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                onClick={() => paginate(i + 1)}
                                className={`px-3 py-1 rounded ${currentPage === i + 1
                                        ? "bg-blue-500 text-white"
                                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`px-3 py-1 rounded ${currentPage === totalPages
                                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                        >
                            Next
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
