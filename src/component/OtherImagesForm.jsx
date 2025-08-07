import React, { useState } from "react";

const baseURL = import.meta.env.VITE_API_URL;

const OtherImagesForm = ({
  productId,
  availableImages = [],
  selectedImages = [],
  setSelectedImages = () => {},
  onSaved = () => {},
}) => {
  const [saving, setSaving] = useState(false);

  if (!Array.isArray(availableImages)) {
    console.error("availableImages is not an array:", availableImages);
    return <p className="text-red-500">Invalid image list</p>;
  }

  const toggleSelect = (url) => {
    const already = selectedImages.includes(url);
    if (already) {
      setSelectedImages(selectedImages.filter((img) => img !== url));
    } else {
      setSelectedImages([...selectedImages, url]);
    }
  };

  const handleSave = async () => {
    console.log('saving')
    if (!productId || selectedImages.length === 0) return;

    setSaving(true);
    try {
      const response = await fetch(`${baseURL}/products/${productId}/images`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ images: selectedImages }),
      });

      const data = await response.json();

      if (data.success) {
        console.log(data)
        onSaved(data.images); // optional callback
        alert("Images saved successfully!");
      } else {
        throw new Error(data.message || "Failed to save images");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save images");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 max-h-[400px] overflow-y-auto mb-4">
        {availableImages.map((url, idx) => {
          const isSelected = selectedImages.includes(url);
          return (
            <div
              key={idx}
              onClick={() => toggleSelect(url)}
              className={`relative border rounded cursor-pointer overflow-hidden ${
                isSelected ? "ring-2 ring-black" : ""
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

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving || selectedImages.length === 0}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 disabled:opacity-50"
        >
          {saving ? "Saving..." : ""}
        </button>
      </div>
    </div>
  );
};

export default OtherImagesForm;
