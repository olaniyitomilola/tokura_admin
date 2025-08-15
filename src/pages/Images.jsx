import React, { useEffect, useState } from "react";
import ImageCard from "../component/ImageCard";

const baseURL = import.meta.env.VITE_API_URL;

const Images = () => {
  const [images, setImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Fetch initial images from backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(`${baseURL}/images`);
        const data = await res.json();
        console.log(data)
        if (Array.isArray(data)) setImages(data);
      } catch (err) {
        console.error("Error fetching images:", err);
      }
    };

    fetchImages();
  }, []);

  // File selection handler
  const handleFileSelect = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  // Upload selected files
  const handleUploadSubmit = async () => {
    if (selectedFiles.length === 0) return;

    const formData = new FormData();
    selectedFiles.forEach((file) => formData.append("images", file));

    try {
      setUploading(true);
      const res = await fetch(`${baseURL}/images/upload-multiple`, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (result.success && Array.isArray(result.urls)) {
        setImages((prev) => [...result.urls, ...prev]);
        setSelectedFiles([]);
      } else {
        console.error("Upload failed:", result);
      }
    } catch (err) {
      console.error("Error uploading:", err);
    } finally {
      setUploading(false);
    }
  };

  // Cancel selection
  const handleCancel = () => {
    setSelectedFiles([]);
  };

  // Local delete (optional)
  const handleDelete = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-7xl mx-auto py-12 removeScroll">
      {/* Title */}
      <div className="text-center mb-10 py-5 text-white bg-black">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold">
Upload & Manage Images</h1>
        <p className="mt-2">Add new product images and manage your gallery below.</p>
      </div>

      {/* Upload Controls */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <label className="cursor-pointer bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition w-fit">
          Select Images
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
        </label>

        {selectedFiles.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full justify-between">
            <span className="text-gray-700">
              {selectedFiles.length} image{selectedFiles.length > 1 ? "s" : ""} selected
            </span>

            <div className="flex gap-3">
              <button
                onClick={handleUploadSubmit}
                disabled={uploading}
                className={`bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition ${
                  uploading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                Upload
              </button>

              <button
                onClick={handleCancel}
                disabled={uploading}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Uploading Indicator */}
      {uploading && (
        <div className="text-center text-blue-600 font-medium mb-6">
          Uploading images...
        </div>
      )}

      {/* Image Grid */}
      {images.length > 0 ? (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {images.map((src, idx) => (
            <ImageCard key={idx} src={src} onDelete={() => handleDelete(idx)} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No images uploaded yet.</p>
      )}
    </div>
  );
};

export default Images;
