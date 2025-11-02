import Header from "../Components/Header";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";

export default function RequestDetails() {
  const { t } = useTranslation();
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 👇 New state to check if there’s only one accepted offer
  const [isSingleAccepted, setIsSingleAccepted] = useState(false);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://wasla-deploy.onrender.com/api/client/fetchOffersForCertainRequest",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ requestId: requestId }),
            credentials: "include",
          }
        );

        if (response.ok) {
          const data = await response.json();
          console.log(data);

          const result = data.data || [];
          setOffers(result);

          // ✅ update state: check if exactly one offer is accepted
          if (result.length === 1 && result[0].status === "accepted") {
            setIsSingleAccepted(true);
          } else {
            setIsSingleAccepted(false);
          }
        } else if (response.status === 404) {
          setOffers([]);
          setIsSingleAccepted(false);
        } else {
          throw new Error("Failed to fetch offers");
        }
      } catch (err) {
        setError(err.message);
        console.error("Error fetching offers:", err);
      } finally {
        setLoading(false);
      }
    };

    if (requestId) {
      fetchOffers();
    }
  }, [requestId]);

  const handleAcceptOffer = async (offerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to accept this offer?"
    );
    if (confirmed) {
      try {
        const response = await fetch(
          `https://wasla-deploy.onrender.com/api/client/acceptOffer`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ offerId: offerId }),
          }
        );
        if (response.ok) {
          // update offers in state without reloading
          const updated = offers.map((o) =>
            o._id === offerId ? { ...o, status: "accepted" } : o
          );
          setOffers(updated);

          // check if now only one accepted offer exists
          if (updated.length === 1 && updated[0].status === "accepted") {
            setIsSingleAccepted(true);
          }
        }
      } catch (err) {
        console.error("Error accepting offer:", err);
      }
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Loading request details...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-red-600 mb-2">
              Error Loading Offers
            </h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => navigate("/user-requests")}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Back to Requests
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20 animate-pulse"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            animation: "float 25s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute top-1/3 right-20 w-24 h-24 rounded-full opacity-15 animate-pulse"
          style={{
            background: "linear-gradient(135deg, #f093fb, #f5576c)",
            animation: "float 20s ease-in-out infinite reverse",
          }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-20 h-20 rounded-full opacity-10"
          style={{
            background: "linear-gradient(135deg, #4facfe, #00f2fe)",
            animation: "float 22s ease-in-out infinite",
          }}
        ></div>
      </div>

      <Header />

      {/* Background gradient overlay */}
      <div
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.02) 100%)",
        }}
      >
        <div className="container mx-auto px-6 pt-12 relative mt-20 pb-24">
          {/* Back button */}
          <div className="mb-6">
            <button
              onClick={() => navigate("/user-requests")}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>Back to Requests</span>
            </button>
          </div>

          {/* Page header */}
          <div className="text-center mb-8">
            <h1
              className="text-4xl font-bold mb-4"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "#667eea",
              }}
            >
              Offers for Request
            </h1>
            <p className="text-lg text-gray-600">
              Review and accept offers from firms
            </p>
          </div>

          {/* Offers Section */}
          <div className="mb-8">
            <h2
              className="text-3xl font-bold mb-6 text-center"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "#667eea",
              }}
            >
              Available Offers ({offers.length})
            </h2>

            {offers.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No Offers Yet
                </h3>
                <p className="text-gray-500">
                  Firms haven't submitted any offers for this request yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offers.map((offer) => (
                  <div
                    key={offer._id}
                    className="group relative transform transition-all duration-300 hover:scale-105 hover:-translate-y-2"
                    style={{
                      background: "rgba(255, 255, 255, 0.9)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "24px",
                      boxShadow: "0 10px 40px rgba(102, 126, 234, 0.1)",
                    }}
                  >
                    <div className="p-6">
                      {/* Firm Name and Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <div
                            className="w-10 h-10 rounded-full mr-3 flex items-center justify-center"
                            style={{
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            }}
                          >
                            <span className="text-white font-bold text-sm">
                              {offer.sender?.name
                                ? offer.sender.name.charAt(0).toUpperCase()
                                : "F"}
                            </span>
                          </div>
                          <div>
                            <h4
                              className="text-lg font-bold"
                              style={{ color: "#1e293b" }}
                            >
                              {offer.sender?.name || "Firm Name"}
                            </h4>
                            <p className="text-xs text-gray-500">
                              Submitted:{" "}
                              {new Date(
                                offer.createdAt || Date.now()
                              ).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Offer Details */}
                      <div className="space-y-4 mb-6">
                        {/* Price Section */}
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl text-center">
                          <span className="text-sm font-semibold text-gray-600 block mb-1">
                            Offered Price
                          </span>
                          <p
                            className="text-3xl font-bold"
                            style={{ color: "#667eea" }}
                          >
                            ${offer.askedPrice}
                          </p>
                        </div>

                        {/* Deadline */}
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center mb-2">
                            <div
                              className="w-2 h-2 rounded-full mr-2"
                              style={{
                                background:
                                  "linear-gradient(135deg, #4facfe, #00f2fe)",
                              }}
                            ></div>
                            <span className="text-sm font-semibold text-gray-600">
                              Completion Date
                            </span>
                          </div>
                          <p
                            className="text-sm font-medium pl-4"
                            style={{ color: "#1e293b" }}
                          >
                            {new Date(offer.deadline).toLocaleDateString()}
                          </p>
                        </div>

                        {/* Description */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex items-center mb-2">
                            <div
                              className="w-2 h-2 rounded-full mr-2"
                              style={{
                                background:
                                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              }}
                            ></div>
                            <span className="text-sm font-semibold text-gray-600">
                              Offer Details
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed pl-4">
                            {offer.description ||
                              "No additional details provided"}
                          </p>
                        </div>
                      </div>

                      {/* Accept Button */}
                      {!isSingleAccepted && offer.status !== "accepted" && (
                        <button
                          onClick={() => handleAcceptOffer(offer._id)}
                          className="w-full py-3 px-6 rounded-full font-semibold text-white transition-all duration-300 transform hover:scale-105"
                          style={{
                            background:
                              "linear-gradient(135deg, #22c55e 0%, #166534 100%)",
                            boxShadow: "0 4px 15px rgba(34, 197, 94, 0.3)",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform =
                              "translateY(-2px) scale(1.02)";
                            e.target.style.boxShadow =
                              "0 8px 25px rgba(34, 197, 94, 0.4)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0) scale(1)";
                            e.target.style.boxShadow =
                              "0 4px 15px rgba(34, 197, 94, 0.3)";
                          }}
                        >
                          ✅ Accept Offer
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(1deg);
          }
          66% {
            transform: translateY(-10px) rotate(-1deg);
          }
        }
      `}</style>
    </>
  );
}
