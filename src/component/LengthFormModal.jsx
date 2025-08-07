import React, { useState, useEffect } from "react";

const baseURL = import.meta.env.VITE_API_URL;

const LengthFormModal = ({
  initialValues,
  isEdit,
  onSave,
  onDelete,
  onClose,
  productId,
  multi = false
}) => {
  const emptyLength = { size: "", price: "", stock: "" };
  const [lengths, setLengths] = useState([emptyLength]);

  useEffect(() => {
    if (!multi && initialValues) {
      setLengths([{ ...initialValues }]);
    } else if (!multi) {
      setLengths([emptyLength]);
    }
  }, [initialValues, multi]);

  const handleChange = (index, field, value) => {
    const updated = [...lengths];
    updated[index][field] = value;
    setLengths(updated);
  };

  const handleAddField = () => {
    setLengths([...lengths, emptyLength]);
  };

  const handleSave = async () => {
    const valid = lengths.every(({ size, price, stock }) => size && price && stock);
    if (!valid) {
      alert("Please fill all fields.");
      return;
    }

    try {
      let response;

      if (isEdit && !multi && initialValues?.id) {
        // PUT for editing single length
        response = await fetch(`${baseURL}/products/lengths`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lengths[0])
        });
      } else {
        // POST for adding one or multiple lengths
        response = await fetch(`${baseURL}/products/${productId}/lengths`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lengths })
        });
      }

      const updated = await response.json();
      console.log(updated)
      onSave(updated);
      onClose();
    } catch (err) {
      alert("Failed to save lengths.");
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!initialValues?.id) return;
    console.log(initialValues)
    const confirm = window.confirm("Are you sure you want to delete this length?");
    if (!confirm) return;

    try {
      await fetch(`${baseURL}/products/lengths/${initialValues.id}`, {
        method: "DELETE"
      });
      onDelete(initialValues.id);
      onClose();
    } catch (err) {
      alert("Failed to delete length.");
      console.error(err);
    }
  };

  return (
    <div className="max-h-[65vh] overflow-y-auto pr-1">
      {lengths.map((length, idx) => (
        <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 border-b pb-2">
          <div>
            <label className="block font-medium mb-1">Size (in)</label>
            <input
              type="number"
              value={length.size}
              onChange={(e) => handleChange(idx, "size", e.target.value)}
              className="w-full border px-2 py-1 rounded"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Price</label>
            <input
              type="number"
              value={length.price}
              onChange={(e) => handleChange(idx, "price", e.target.value)}
              className="w-full border px-2 py-1 rounded"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Stock</label>
            <input
              type="number"
              value={length.stock}
              onChange={(e) => handleChange(idx, "stock", e.target.value)}
              className="w-full border px-2 py-1 rounded"
            />
          </div>
        </div>
      ))}

      {multi && (
        <button
          onClick={handleAddField}
          className="bg-gray-100 text-sm text-black px-3 py-2 rounded mb-4"
        >
          + Add another length
        </button>
      )}

      <div className="flex justify-between items-center mt-4">
        {isEdit && !multi && (
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        )}

        <div className="ml-auto flex gap-3">
          <button onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
          >
            {isEdit ? "Save" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LengthFormModal;
