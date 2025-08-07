import React from "react";
import fallback from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const {
    id,
    name,
    img,
    description,
    category,
    type
  } = product;

  const handleClick = () => {
    navigate(`/products/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="border rounded-lg p-4 shadow-md bg-white flex items-start gap-4 cursor-pointer hover:bg-gray-50 transition"
    >
      <img
        src={img !== "N/A" ? img : fallback}
        alt={name}
        className="w-24 h-28 object-cover rounded"
      />
      <div className="flex-1">
        <h2 className="text-lg font-semibold">{name}</h2>
        <p className="text-sm text-gray-700 mt-1">
          <strong>Category:</strong> {category}
        </p>
        <p className="text-sm text-gray-700">
          <strong>Type:</strong> {type || "N/A"}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
