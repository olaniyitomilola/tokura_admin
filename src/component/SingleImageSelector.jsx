import React, { useEffect, useState } from "react";

const baseURL = import.meta.env.VITE_API_URL;

const SingleImageSelector = ({ productId, onSaved = () => { }, onClose }) => {
    const [availableImages, setAvailableImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const res = await fetch(`${baseURL}/images`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setAvailableImages(data);
                } else {
                    throw new Error("Invalid images list");
                }
            } catch (err) {
                console.error("Failed to fetch images", err);
                alert("Error loading available images.");
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

   const handleSave = async () => {
  if (!productId || !selectedImage) return;
  setSaving(true);

  try {
    const res = await fetch(`${baseURL}/products/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ img: selectedImage }),
    });

    if (!res.ok) {
      const text = await res.text();
      let message = "Failed to update product image";

      try {
        const json = JSON.parse(text);
        message = json?.message || message;
      } catch {
        message = text || message;
      }

      throw new Error(message);
    }

    // If it succeeded, call the callbacks
    onSaved(selectedImage);
    onClose();
  } catch (err) {
    console.error("Save failed:", err);
    alert(`Failed to save image: ${err.message}`);
  } finally {
    setSaving(false);
  }
};


    if (loading) return <p className="text-gray-500">Loading images...</p>;

    return (
        <div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 max-h-[400px] overflow-y-auto mb-4">
                {availableImages.map((url, idx) => {
                    const isSelected = selectedImage === url;
                    return (
                        <div
                            key={idx}
                            onClick={() => setSelectedImage(url)}
                            className={`relative border rounded cursor-pointer overflow-hidden ${isSelected ? "ring-2 ring-black" : ""
                                }`}
                        >
                            <img
                                src={url}
                                alt={`select-${idx}`}
                                className="w-full h-32 object-cover"
                                onError={(e) => (e.target.src = "/fallback.jpg")}
                            />
                            {isSelected && (
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white font-semibold text-xs">
                                    Selected
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="flex justify-end gap-3">
                <button
                    onClick={onClose}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    disabled={!selectedImage || saving}
                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Save"}
                </button>
            </div>
        </div>
    );
};

export default SingleImageSelector;
