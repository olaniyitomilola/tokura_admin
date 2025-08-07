import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Modal from "../component/Modal";
import LengthFormModal from "../component/LengthFormModal";
import OtherImagesForm from "../component/OtherImagesForm";
import ProductOverview from "../component/ProductOverview";
import ProductLengths from "../component/ProductLengths";
import ProductOtherImages from "../component/ProductOtherImages";


const baseURL = import.meta.env.VITE_API_URL;

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [multiMode, setMultiMode] = useState(false);

  const [activeImage, setActiveImage] = useState("");
  const [lengthData, setLengthData] = useState([]);
  const [otherImagesDraft, setOtherImagesDraft] = useState([]);

  const [showLengthModal, setShowLengthModal] = useState(false);
  const [showImagesModal, setShowImagesModal] = useState(false);

  const [availableImages, setAvailableImages] = useState([]);
  

  const fetchAvailableImages = async () => {
    try {
      const res = await fetch(`${baseURL}/images`);
      const data = await res.json();
      setAvailableImages(data); // Assuming array of image URLs
    } catch (err) {
      console.error("Failed to fetch images", err);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${baseURL}/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
        const images = data?.otherImages?.length
          ? [data.img, ...data.otherImages]
          : [data.img];
        setActiveImage(images[0]);
        console.log(data)
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading product...</p>;

  if (error || !product) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-500 mb-4">{error || "Product not found."}</p>
        <button onClick={() => navigate(-1)} className="text-black underline">
          Go back
        </button>
      </div>
    );
  }

  return (

    <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col gap-12">
      <button
        onClick={() => navigate(-1)}
        className=" inline-flex items-center  text-sm text-gray-600 hover:text-black"
      >
        ← Go Back
      </button>

      {/* Section 1: Image + Description */}
      <ProductOverview setProduct={setProduct} product={product} activeImage={activeImage} setActiveImage={setActiveImage} />


      {/* Section 2: Lengths */}
      <ProductLengths
        product={product}
        setLengthData={setLengthData}
        setShowLengthModal={setShowLengthModal}
        setMultiMode={setMultiMode}
      />

      {/* Section 3: Other Images */}
      <ProductOtherImages
        product={product}
        setShowImagesModal={setShowImagesModal}
        setOtherImagesDraft={setOtherImagesDraft}
        fetchAvailableImages={fetchAvailableImages}
        setProduct={setProduct}
        baseURL={baseURL}
      />

      {/* Modals */}
      <Modal isOpen={showLengthModal} onClose={() => setShowLengthModal(false)}>
        <h2 className="text-xl font-semibold mb-4">Add / Edit Length</h2>
        <LengthFormModal
          productId={product.id}
          initialValues={lengthData[0]}
          multi={multiMode}
          isEdit={!multiMode}
          onSave={(newData) => {
            const updated = [...(product.lengths || [])];
            console.log(newData)
            if (multiMode) {
              setProduct({ ...product, lengths: [...updated, ...newData] });
            } else if (lengthData[0]?.index !== undefined) {
              updated[lengthData[0].index] = newData;
              setProduct({ ...product, lengths: updated });
            }
            setShowLengthModal(false);
          }}
          onDelete={() => {
            if (!multiMode && lengthData[0]?.index !== undefined) {
              const updated = [...product.lengths];
              updated.splice(lengthData[0].index, 1);
              setProduct({ ...product, lengths: updated });
            }
            setShowLengthModal(false);
          }}
          onClose={() => setShowLengthModal(false)}
        />


      </Modal>

      <Modal isOpen={showImagesModal} onClose={() => setShowImagesModal(false)}>
        <h2 className="text-xl font-semibold mb-4">Add Product Images</h2>

        <OtherImagesForm
          availableImages={availableImages}
          selectedImages={otherImagesDraft}
          setSelectedImages={setOtherImagesDraft}
        />

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => setShowImagesModal(false)}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              console.log('saving')
              if (!otherImagesDraft.length) return;
              try {
                const res = await fetch(`${baseURL}/products/${id}/images`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ images: otherImagesDraft }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Failed to save images");

                // Merge new images with existing product images
                const updatedImages = [...(product.otherImages || []), ...data.images];
                console.log(updatedImages)

                setProduct({ ...product, otherImages: updatedImages });

                // Optionally clear draft state
                setOtherImagesDraft([]);
                setShowImagesModal(false);
              } catch (err) {
                alert(err.message || "Error saving images");
              }
            }}
            className="px-4 py-2 rounded bg-black text-white hover:bg-gray-900"
          >
            Save
          </button>

        </div>
      </Modal>
    </div>
  );
};

export default ProductDetails;
