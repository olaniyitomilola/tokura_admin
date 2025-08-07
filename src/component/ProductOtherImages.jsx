// components/ProductOtherImages.jsx
import React from "react";
import { Plus, Trash2 } from "lucide-react";

const ProductOtherImages = ({
  product,
  setShowImagesModal,
  setOtherImagesDraft,
  fetchAvailableImages,
  setProduct,
  baseURL,
}) => {
  const handleDelete = async (id) => {
    const confirm = window.confirm("Delete this image?");
    if (!confirm) return;

    try {
      const res = await fetch(`${baseURL}/products/images/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete image");

      const updatedImages = product.otherImages.filter((img) => img.id !== id);
      setProduct({ ...product, otherImages: updatedImages });
    } catch (err) {
      console.error(err);
      alert("Failed to delete image.");
    }
  };

  return (
    <div className="bg-white border rounded-xl shadow px-6 py-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base md:text-lg font-medium">Other Images</h2>
        <button
          onClick={() => {
            setOtherImagesDraft([]);
            setShowImagesModal(true);
            fetchAvailableImages();
          }}
          className="whitespace-nowrap flex items-center gap-2 bg-black text-white px-3 py-2 rounded hover:bg-gray-900 text-sm md:text-base"
        >
          <Plus size={16} />
          Add More Images
        </button>
      </div>

      {product.otherImages?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {product.otherImages.map(({ id, image }) => (
            <div key={id} className="relative w-full aspect-[4/3]">
              <img
                src={image}
                alt={`product-img-${id}`}
                className="w-full h-full object-cover rounded border"
                onError={(e) => (e.target.src = "/fallback.jpg")}
              />
              <button
                onClick={() => handleDelete(id)}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-gray-100"
                title="Delete Image"
              >
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No other images available.</p>
      )}
    </div>
  );
};

export default ProductOtherImages;
