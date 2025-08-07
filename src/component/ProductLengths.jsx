// components/ProductLengths.jsx
import React from "react";
import { Plus } from "lucide-react";

const ProductLengths = ({ product, setLengthData, setShowLengthModal, setMultiMode }) => {
  return (
    <div className="bg-white border rounded-xl shadow px-6 py-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base md:text-lg font-medium">Available Lengths</h2>
        <button
          onClick={() => {
            setLengthData([{}]);
            setShowLengthModal(true);
            setMultiMode(true);
          }}
          className="whitespace-nowrap flex items-center gap-2 bg-black text-white px-3 py-2 rounded hover:bg-gray-900 text-sm md:text-base"
        >
          <Plus size={16} />
          Add Length
        </button>
      </div>

      {product.lengths?.length > 0 ? (
        <table className="w-full text-sm border-t border-gray-200">
          <thead>
            <tr className="text-left bg-gray-50">
              <th className="py-2 px-2">Size</th>
              <th className="py-2 px-2">Price</th>
              <th className="py-2 px-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {product.lengths.map((length, idx) => (
              <tr
                key={idx}
                className="border-t hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  setShowLengthModal(true);
                  setMultiMode(false);
                  setLengthData([{ ...length, index: idx }]);
                }}
              >
                <td className="py-2 px-2">{length.size}"</td>
                <td className="py-2 px-2">${length.price}</td>
                <td className="py-2 px-2">{length.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500 mt-2">No lengths added yet.</p>
      )}
    </div>
  );
};

export default ProductLengths;
