import React from 'react';
import { X } from 'lucide-react';

const ImageCard = ({ src, onDelete }) => (
  <div className="relative rounded overflow-hidden shadow hover:shadow-lg transition duration-300 border aspect-[3/4]"> {/* 3:4 aspect ratio */}

    {/* Delete Button */}
    <button
      className="absolute top-2 right-2 bg-black text-white rounded-full p-1 hover:bg-red-600 transition"
      onClick={onDelete}
      aria-label="Delete Image"
    >
      <X size={16} />
    </button>

    {/* Image */}
    <img
      src={src}
      alt="Uploaded"
      className="w-full h-full object-cover"
    />
  </div>
);

export default ImageCard;
