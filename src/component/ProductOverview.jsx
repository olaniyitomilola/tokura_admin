import { useState } from "react";
import { Pencil, ImagePlus, Trash2 } from "lucide-react";
import Modal from "./Modal";
import SingleImageSelector from "./SingleImageSelector";
const baseURL = import.meta.env.VITE_API_URL

const ProductOverview = ({ product, activeImage, setProduct, setActiveImage }) => {
    const [showEditModal, setShowEditModal] = useState(false);
    const [formState, setFormState] = useState({
        name: product.name,
        type: product.type,
        category: product.category,
        description: product.description,
        widget_link: product.widget_link || "",
        specifications: product.specifications || {},
    });


    const [showImageModal, setShowImageModal] = useState(false);
    const [newImage, setNewImage] = useState("");

    const handleSaveInfo = async () => {
        const { name, type, category, description, widget_link, specifications } = formState;

        if (!name.trim()) return alert("Product name is required.");
        if (!type || !["wig", "bundle"].includes(type)) {
            return alert("Please select a valid product type (wig or bundle).");
        }
        if (!category.trim()) return alert("Category is required.");

        // Convert [["length", "18"], ["color", "black"]] to { length: "18", color: "black" }
        const cleanedSpecs = {};
        Object.entries(formState.specifications || {}).forEach(([key, value]) => {
            if (key.trim() && value.trim()) {
                cleanedSpecs[key.trim()] = value.trim();
            }
        });

        const payload = {
            name,
            type,
            category,
            description,
            widget_link: widget_link?.trim() || null,
            specifications: cleanedSpecs,
        };

        try {
            const res = await fetch(`${baseURL}/products/${product.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Update failed");

            setProduct({ ...product, ...payload });
            setShowEditModal(false);
        } catch (err) {
            alert(err.message);
        }
    };


    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            const res = await fetch(`${baseURL}/products/${product.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ is_deleted: true }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Delete failed");

            alert("Product deleted.");
            window.history.back(); // or use navigate(-1) if using react-router
        } catch (err) {
            alert(err.message);
        }
    };




    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Image + Change button */}
            <div className="relative w-full md:w-1/2">
                <img
                    src={activeImage}
                    alt={product.name}
                    className="w-full h-[400px] object-cover rounded-xl border shadow"
                />
                <button
                    onClick={() => {
                        setNewImage(product.img);
                        setShowImageModal(true);
                    }}
                    className="absolute top-2 right-2 bg-white text-black px-3 py-1 text-xs rounded shadow flex items-center gap-1"
                >
                    <ImagePlus size={14} />
                    Change Image
                </button>
            </div>

            {/* Info + Edit button */}
            <div className="w-full md:w-1/2 relative ">
                {/* Edit & Delete Buttons */}
                <div className=" flex gap-2 w-full justify-end mb-4 gap-2">
                    <button
                        onClick={() => setShowEditModal(true)}
                        className="bg-white border px-2 py-1 rounded text-sm flex items-center gap-1 hover:bg-gray-100"
                    >
                        <Pencil size={14} />
                        Edit
                    </button>
                    <button
                        onClick={handleDelete}
                        className="bg-red-100 border border-red-300 text-red-600 px-2 py-1 rounded text-sm flex items-center gap-1 hover:bg-red-200"
                    >
                        <Trash2 size={14} />
                        Delete
                    </button>
                </div>

                {/* Product Info */}
                <h1 className="text-3xl font-semibold mb-4">{product.name}</h1>
                <p className="text-gray-700 leading-relaxed text-justify break-words">{product.description || "No description."}</p>
                <p className="text-sm text-gray-800 mt-2 text-justify">Category: {product.category}</p>
                <p className="text-sm text-gray-800 text-justify">Type: {product.type}</p>

                {/* Specifications */}
                <div className="mt-4 text-justify">
                    <h3 className="text-lg font-semibold mb-2">Specifications</h3>
                    {product.specifications && Object.keys(product.specifications).length > 0 ? (
                        <ul className="list-disc list-inside text-sm text-gray-700">
                            {Object.entries(product.specifications).map(([key, value], i) => (
                                <li key={i}>
                                    <span className="font-medium">{key}:</span> {value}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500">N/A</p>
                    )}
                </div>
                <div className="mb-4 py-2">
                    <p className="text-sm font-medium text-gray-600 text-justify">Widget Link:</p>
                    {product.widget_link ? (
                        <a
                            href={product.widget_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline break-all text-sm hover:text-blue-800 text-justify"
                        >
                            {product.widget_link}
                        </a>
                    ) : (
                        <p className="text-sm text-gray-500 text-justify">N/A</p>
                    )}
                </div>
            </div>

            {/* Edit Info Modal */}
            <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
                <h2 className="text-lg font-semibold mb-4">Edit Product Info</h2>
                <div className="space-y-3 overflow-y-auto max-h-[70vh] pr-1">
                    <input
                        className="border px-3 py-2 rounded w-full"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Name"
                    />

                    {/* Type Selector */}
                    <select
                        className="border px-3 py-2 rounded w-full"
                        value={formState.type}
                        onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                    >
                        <option value="">Select Type</option>
                        <option value="wig">Wig</option>
                        <option value="bundle">Bundle</option>
                    </select>

                    {/* Category */}
                    <input
                        className="border px-3 py-2 rounded w-full"
                        value={formState.category}
                        onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                        placeholder="Category"
                    />

                    {/* Description */}
                    <textarea
                        className="border px-3 py-2 rounded w-full"
                        rows={3}
                        value={formState.description}
                        onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                        placeholder="Description"
                    />

                    {/* Widget Link */}
                    <input
                        className="border px-3 py-2 rounded w-full"
                        value={formState.widget_link || ""}
                        onChange={(e) => setFormState({ ...formState, widget_link: e.target.value })}
                        placeholder="Widget Link"
                    />

                    {/* Specifications */}
                    <div>
                        <label className="font-medium block mb-2">Specifications:</label>
                        {Object.entries(formState.specifications || {}).map(([key, value], idx) => (
                            <div key={idx} className="flex gap-2 mb-2 items-center">
                                <input
                                    type="text"
                                    className="border px-2 py-1 rounded w-1/2"
                                    placeholder="Key"
                                    value={key}
                                    onChange={(e) => {
                                        const updated = { ...formState.specifications };
                                        const newKey = e.target.value;
                                        delete updated[key]; // remove old key
                                        updated[newKey] = value;
                                        setFormState({ ...formState, specifications: updated });
                                    }}
                                />
                                <input
                                    type="text"
                                    className="border px-2 py-1 rounded w-1/2"
                                    placeholder="Value"
                                    value={value}
                                    onChange={(e) => {
                                        setFormState({
                                            ...formState,
                                            specifications: {
                                                ...formState.specifications,
                                                [key]: e.target.value,
                                            },
                                        });
                                    }}
                                />
                                <button
                                    type="button"
                                    className="text-red-500 hover:text-red-700 text-sm"
                                    onClick={() => {
                                        const updated = { ...formState.specifications };
                                        delete updated[key];
                                        setFormState({ ...formState, specifications: updated });
                                    }}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}


                        <button
                            type="button"
                            className="text-sm text-blue-600 hover:underline mt-1"
                            onClick={() => {
                                const updated = { ...formState.specifications };
                                let newKey = "";
                                let count = 1;
                                while (updated[newKey]) {
                                    newKey = `new_key_${count++}`;
                                }
                                updated[newKey] = "";
                                setFormState({ ...formState, specifications: updated });
                            }}
                        >
                            + Add Specification
                        </button>

                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-2 mt-4">
                    <button
                        onClick={() => setShowEditModal(false)}
                        className="text-sm px-3 py-1 bg-gray-300 rounded"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSaveInfo}
                        className="text-sm px-3 py-1 bg-black text-white rounded"
                    >
                        Save
                    </button>
                </div>
            </Modal>


            {/* Change Image Modal */}
            <Modal isOpen={showImageModal} onClose={() => setShowImageModal(false)}>
                <h2 className="text-lg font-semibold mb-4">Change Product Image</h2>
                <SingleImageSelector
                    productId={product.id}
                    availableImages={product.otherImages.map((img) => img.image)} // flatten to image URLs
                    onSaved={(newImageUrl) => {
                        setProduct({ ...product, img: newImageUrl });
                        setShowImageModal(false);
                        setActiveImage(newImageUrl)
                    }}
                    onClose={() => setShowImageModal(false)}
                />
            </Modal>
        </div>
    );
};

export default ProductOverview;
