import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const baseURL = import.meta.env.VITE_API_URL;

const ImagePickerModal = ({ isOpen, onClose, onSelect }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const fetchImages = async () => {
      try {
        const res = await fetch(`${baseURL}/images`);
        const data = await res.json();
        if (Array.isArray(data)) setImages(data);
      } catch (err) {
        console.error("Failed to fetch images", err);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-md w-full max-w-3xl max-h-[80vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
        >
          <X />
        </button>

        <h2 className="text-lg font-bold mb-4">Select Image</h2>

        {loading ? (
          <p>Loading images...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((url, idx) => (
              <img
                key={idx}
                src={url}
                alt={`img-${idx}`}
                className="cursor-pointer object-cover h-32 w-full border rounded hover:scale-105 transition"
                onClick={() => {
                  onSelect(url);
                  onClose();
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImagePickerModal;
