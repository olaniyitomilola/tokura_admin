import React, { useState } from "react";
import ImagePickerModal from "./ImagePickerModal";

const baseURL = import.meta.env.VITE_API_URL;

const AddProductForm = ({ onClose, onAdd }) => {
    const [form, setForm] = useState({
        name: "",
        category: "",
        type: "",
        description: "",
        img: "",
    });

    const [loading, setLoading] = useState(false);
    const [showImagePicker, setShowImagePicker] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const res = await fetch(`${baseURL}/products`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                throw new Error("Failed to add product");
            }

            const newProduct = await res.json();
            onAdd(newProduct);
            onClose();
        } catch (err) {
            console.error("Error adding product:", err);
            alert("Failed to add product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-40 z-40 flex justify-center items-center">
                <div className="bg-white p-6 rounded-md w-full max-w-lg relative">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 text-gray-600 hover:text-black"
                    >
                        ✕
                    </button>

                    <h2 className="text-2xl font-bold mb-4">Add New Product</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            name="name"
                            placeholder="Product Name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded"
                            required
                        />
                        <input
                            name="category"
                            placeholder="Category"
                            value={form.category}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded"
                        />
                        <select
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded"
                            required
                        >
                            <option value="">Select Type</option>
                            <option value="wig">Wig</option>
                            <option value="bundle">Bundle</option>
                        </select>
                        <textarea
                            name="description"
                            placeholder="Description"
                            value={form.description}
                            onChange={handleChange}
                            className="w-full border px-4 py-2 rounded"
                        />

                        {/* Image Selection */}
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setShowImagePicker(true)}
                                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-black"
                            >
                                {form.img ? "Change Image" : "Select Image"}
                            </button>
                            {form.img && (
                                <img
                                    src={form.img}
                                    alt="Selected"
                                    className="h-12 w-12 object-cover rounded border"
                                />
                            )}
                        </div>

                        <button
                            type="submit"
                            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-900"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Product"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Image Picker Modal */}
            <ImagePickerModal
                isOpen={showImagePicker}
                onClose={() => setShowImagePicker(false)}
                onSelect={(url) => setForm((prev) => ({ ...prev, img: url }))}
            />
        </>
    );
};

export default AddProductForm;
