

import { useState, useEffect } from "react";
import Button from "../Common/Button";

const BikeCard = ({
  image,
  name,
  category,
  company,
  model,
  engine,
  topSpeed,
  mileage,
  price,
}) => {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [showDetails, setShowDetails] =
    useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setZoomed(false);
        setShowDetails(false);
      }
    };

    const handlePopState = () => {
      setOpen(false);
      setZoomed(false);
      setShowDetails(false);
    };

    window.addEventListener(
      "keydown",
      handleEsc
    );
    window.addEventListener(
      "popstate",
      handlePopState
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEsc
      );
      window.removeEventListener(
        "popstate",
        handlePopState
      );
    };
  }, []);

  const openImage = () => {
    setOpen(true);
  };

  const handleImageClick = (e) => {
    e.stopPropagation();

    if (!zoomed) {
      setZoomed(true);
    } else {
      setOpen(false);
      setZoomed(false);
    }
  };

  const closeModal = () => {
    setOpen(false);
    setZoomed(false);
  };

  return (
    <>
      {/* Bike Card */}

      <div className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        <div className="overflow-hidden">
          <img
            src={image}
            alt={name}
            onClick={openImage}
            className="h-64 w-full object-cover cursor-pointer group-hover:scale-110 transition duration-500"
          />
        </div>

        <div className="p-6">
          <span className="text-orange-500 font-medium">
            {category}
          </span>

          <h3 className="text-2xl font-bold mt-2">
            {name}
          </h3>

          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Starting From
          </p>

          <h4 className="text-xl font-bold mt-1">
            {price}
          </h4>

          <Button
            onClick={() =>
              setShowDetails(true)
            }
            className="mt-5 bg-orange-500 text-white hover:bg-orange-600"
          >
            View Details
          </Button>
        </div>
      </div>

      {/* Image Modal */}

      {open && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        >
          <img
            src={image}
            alt={name}
            onClick={handleImageClick}
            className={`rounded-2xl shadow-2xl transition-all duration-500 cursor-pointer
            ${
              zoomed
                ? "max-w-none w-[1400px] scale-125"
                : "max-h-[90vh] max-w-[90vw] scale-100"
            }`}
          />
        </div>
      )}

      {/* Bike Details Modal */}

      {showDetails && (
        <div
          onClick={() =>
            setShowDetails(false)
          }
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
          >
            <img
              src={image}
              alt={name}
              className="w-full h-72 object-cover"
            />

            <div className="p-8">
              <h2 className="text-4xl font-bold mb-6">
                {name}
              </h2>

              <div className="grid md:grid-cols-2 gap-4 text-lg">
                <p>
                  <strong>Company:</strong>{" "}
                  {company}
                </p>

                <p>
                  <strong>Model:</strong>{" "}
                  {model}
                </p>

                <p>
                  <strong>Category:</strong>{" "}
                  {category}
                </p>

                <p>
                  <strong>Engine:</strong>{" "}
                  {engine}
                </p>

                <p>
                  <strong>Top Speed:</strong>{" "}
                  {topSpeed}
                </p>

                <p>
                  <strong>Mileage:</strong>{" "}
                  {mileage}
                </p>

                <p className="text-orange-500 font-bold text-2xl">
                  {price}
                </p>
              </div>

              <button
                onClick={() =>
                  setShowDetails(false)
                }
                className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BikeCard;