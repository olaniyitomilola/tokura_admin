import { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

export default function OrderDetails() {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Local state
  const [order, setOrder] = useState(location.state?.order || null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [customStatus, setCustomStatus] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingUrl, setTrackingUrl] = useState("");

  // Initialize tracking info when order loads
  useEffect(() => {
    if (order) {
      setTrackingNumber(order.tracking_number || "");
      setTrackingUrl(order.tracking_url || "");
    }
  }, [order]);

  const statuses = ["Paid", "Shipped", "Delivered", "Other"];

  const getCurrencySymbol = (currency) => {
    switch ((currency || "").toLowerCase()) {
      case "usd": return "$";
      case "cad": return "C$";
      case "gbp": return "£";
      default: return currency + " ";
    }
  };

  const getStatusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "paid": return "bg-yellow-300 text-yellow-800";
      case "shipped": return "bg-green-300 text-green-800";
      case "delivered": return "bg-blue-300 text-blue-800";
      default: return "bg-gray-200 text-gray-800";
    }
  };

  if (!order) return <div className="p-4 text-red-600">Order not found.</div>;

  // PATCH status update
  const handleStatusUpdate = async () => {
    let newStatus = selectedStatus;
    if (selectedStatus === "Other") newStatus = customStatus.trim();
    if (!newStatus) return alert("Please enter a status");

    if (selectedStatus === "Shipped" && (!trackingNumber || !trackingUrl)) {
      const proceed = window.confirm(
        "You have not entered tracking number or URL. Do you want to continue?"
      );
      if (!proceed) return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.orderId,
          status: newStatus,
          tracking_number: trackingNumber || null,
          tracking_url: trackingUrl || null,
          name: order.customerName,
          email: order.customerEmail,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert("Error updating status: " + data.error);
        return;
      }

      const updated = await res.json();

      // Update local order state instantly
      setOrder(prev => ({
        ...prev,
        status: updated.status,
        tracking_number: updated.tracking_number,
        tracking_url: updated.tracking_url,
      }));

      setTrackingNumber(updated.tracking_number || "");
      setTrackingUrl(updated.tracking_url || "");
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Server error while updating order status");
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="mb-4 text-blue-600 hover:underline">
        &larr; Back
      </button>

      {/* Customer Details */}
      <section className="space-y-1 text-left">
        <h2 className="text-xl font-semibold text-center">Customer Details</h2>
        <p><strong>Name:</strong> {order.customerName}</p>
        <p><strong>Email:</strong> {order.customerEmail}</p>
        {order.phone && <p><strong>Phone:</strong> {order.phone}</p>}
      </section>

      {/* Order Details */}
      <section className="space-y-1 text-left">
        <h2 className="text-xl font-semibold text-center">Order Details</h2>
        <p><strong>Number:</strong> {order.orderId}</p>
        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        <p className="flex items-center gap-2">
          <strong>Status:</strong>
          <span className={`px-2 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 bg-black text-white px-3 py-1 rounded hover:bg-gray-800"
          >
            Change Status
          </button>
        </p>

        {(order.tracking_number || order.tracking_url) && (
          <p>
            <strong>Tracking:</strong>{" "}
            {order.tracking_number ? (
              order.tracking_url ? (
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {order.tracking_number}
                </a>
              ) : (
                <span>{order.tracking_number}</span>
              )
            ) : (
              <a
                href={order.tracking_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {order.tracking_url}
              </a>
            )}
          </p>
        )}
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-80 space-y-4">
            <h3 className="text-lg font-semibold">Change Order Status</h3>

            <select
              className="w-full border p-2 rounded"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            {selectedStatus === "Shipped" && (
              <div className="space-y-2">
                <input
                  placeholder="Tracking Number"
                  className="w-full border p-2 rounded"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                />
                <input
                  placeholder="Tracking URL"
                  className="w-full border p-2 rounded"
                  value={trackingUrl}
                  onChange={(e) => setTrackingUrl(e.target.value)}
                />
              </div>
            )}

            {selectedStatus === "Other" && (
              <input
                placeholder="Enter status"
                className="w-full border p-2 rounded"
                value={customStatus}
                onChange={(e) => setCustomStatus(e.target.value)}
              />
            )}

            <button
              onClick={handleStatusUpdate}
              className="w-full py-2 px-4 bg-black text-white rounded hover:bg-gray-800"
            >
              Update Status
            </button>
            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full py-2 px-4 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Items */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Items</h2>
        <div className="hidden sm:grid sm:grid-cols-6 gap-4 font-semibold border-b pb-2">
          <div className="col-span-2 text-left">Product</div>
          <div className="text-center">Size</div>
          <div className="text-center">Quantity</div>
          <div className="text-center">Price</div>
          <div className="text-right">Total</div>
        </div>
        <div className="space-y-4 mt-2">
          {order.items.map((item, i) => {
            const unitPrice = item.quantity ? (item.price / item.quantity).toFixed(2) : item.price;
            return (
              <div
                key={i}
                className="flex flex-col items-center sm:grid sm:grid-cols-6 sm:gap-4 p-2 sm:p-0 bg-gray-50 rounded-sm"
              >
                <img
                  src={item.image || "https://michaelbaseet.com/uploads/1755376448625-logo.png"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded mb-2 sm:mb-0 sm:col-span-1"
                />
                <div className="sm:col-span-1 w-full text-center sm:text-left">
                  <span className="sm:hidden font-semibold">Name: </span>{item.name}
                </div>
                <div className="sm:col-span-1 w-full text-center">
                  <span className="sm:hidden font-semibold">Size: </span>{item.size}
                </div>
                <div className="sm:col-span-1 w-full text-center">
                  <span className="sm:hidden font-semibold">Qty: </span>{item.quantity}
                </div>
                <div className="sm:col-span-1 w-full text-center">
                  <span className="sm:hidden font-semibold">Unit Price: </span>
                  {getCurrencySymbol(item.currency || "cad")}{unitPrice}
                </div>
                <div className="sm:col-span-1 w-full text-center sm:text-right">
                  <span className="sm:hidden font-semibold">Total: </span>
                  {getCurrencySymbol(item.currency || "cad")}{item.price}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Total Amount */}
      <section>
        <p className="text-lg font-semibold text-right">
          Total Amount: {getCurrencySymbol(order.items[0]?.currency || "cad")}
          {order.totalAmount}
        </p>
      </section>

      {/* Shipping Address */}
      {order.shipping_address && (
        <section className="space-y-1 text-left">
          <h2 className="text-xl font-semibold text-center">Shipping Address</h2>
          <p>{order.shipping_address.line1}</p>
          {order.shipping_address.line2 && <p>{order.shipping_address.line2}</p>}
          {order.shipping_address.city && <p>{order.shipping_address.city}</p>}
          {order.shipping_address.state && <p>{order.shipping_address.state}</p>}
          {order.shipping_address.postal_code && <p>{order.shipping_address.postal_code}</p>}
          {order.shipping_address.country && <p>{order.shipping_address.country}</p>}
        </section>
      )}
    </div>
  );
}
