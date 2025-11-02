import Header from "../Components/Header";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  diplayUserRequests2,
  deleteRequest,
} from "../helperFunctions/DisplayUserRequest";
import { Link, useNavigate } from "react-router-dom";

export default function UserRequests() {
  const { t } = useTranslation();
  const [requests, setRequests] = useState();
  let empty;

  useEffect(() => {
    const display = async () => {
      const data = await diplayUserRequests2();
      if (data)
        if (data !== "error") {
          setRequests(data.data);
        } else {
          console.log("something went wrong!!!");
        }
    };
    display();
  }, []);

  const nav = useNavigate();

  const handleAccept = async (id) => {
    const confirmed = window.confirm(t("userRequests.confirmAccept"));
    if (confirmed) {
      const res = await acceptRequest(id);
      if (res === 200) location.reload();
    }
  };

  const handleReject = async (id) => {
    const res = await deleteRequest(id);
    if (res === 200) location.reload();
  };

  const handleCardClick = (requestId) => {
    nav(`/request-details/${requestId}`);
  };

  const handleRequestService = () => {
    nav('/SubmitRequest', {
      state: {
        serviceID: '4455',
      }
    });
  };

  if (requests && requests.length < 1) empty = t("userRequests.noRequests");

  function handleRate(ReqId, firmID) {
    nav(`/rating?requestId=${ReqId}&firmId=${firmID}`);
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

      {/* Floating Request Service Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={handleRequestService}
          className="group relative py-4 px-6 rounded-full font-bold text-white shadow-lg transform transition-all duration-300 hover:scale-110 hover:-translate-y-1"
          style={{
            background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
            boxShadow: "0 8px 32px rgba(34, 197, 94, 0.4)",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-4px) scale(1.1)";
            e.target.style.boxShadow = "0 12px 40px rgba(34, 197, 94, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0) scale(1)";
            e.target.style.boxShadow = "0 8px 32px rgba(34, 197, 94, 0.4)";
          }}
        >
          <div className="flex items-center space-x-2">
            <span className="text-xl">🛎️</span>
            <span>Request Service</span>
          </div>
          
          {/* Pulse animation ring */}
          <div 
            className="absolute inset-0 rounded-full animate-ping opacity-30"
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
            }}
          ></div>
        </button>
      </div>

      {/* Background gradient overlay */}
      <div
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.02) 100%)",
        }}
      >
        {empty && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <svg
                  className="w-8 h-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h1
                className="text-2xl font-bold mb-2"
                style={{ color: "#ef4444" }}
              >
                {empty}
              </h1>
              <p className="text-gray-500">
                {t("userRequests.noRequestsDesc")}
              </p>
            </div>
          </div>
        )}

        {requests && requests.length > 0 && (
          <div className="container mx-auto px-6 pt-12 relative mt-20 pb-24">
            {/* Page header */}
            <div className="text-center mb-6">
              <h2
                className="text-4xl font-bold mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "#667eea",
                }}
              >
                {t("userRequests.title")}
              </h2>
              <p className="text-lg" style={{ color: "#64748b" }}>
                {t("userRequests.subtitle")}
              </p>
            </div>

            {/* Requests grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {requests.map((request) => (
                <div
                  key={request._id}
                  className="group relative transform transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer"
                  style={{
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "24px",
                    boxShadow: "0 10px 40px rgba(102, 126, 234, 0.1)",
                  }}
                  onClick={() => handleCardClick(request._id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 20px 60px rgba(102, 126, 234, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 10px 40px rgba(102, 126, 234, 0.1)";
                  }}
                >
                  {/* Click indicator overlay */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent to-blue-50 opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none"></div>
                  
                  <div className="p-8 relative z-10">
                    {/* Service name */}
                    <div className="flex items-center justify-between mb-6">
                      <h3
                        className="text-xl font-bold"
                        style={{ color: "#1e293b" }}
                      >
                        {request.service && request.service.name
                          ? request.service.name
                          : t("common.notAvailable")}
                      </h3>

                      {/* Status badge */}
                      <span
                        className="px-4 py-2 text-sm font-semibold rounded-full"
                        style={{
                          backgroundColor:
                            request.status === "accepted"
                              ? "rgba(34, 197, 94, 0.1)"
                              : request.status === "rejected"
                              ? "rgba(239, 68, 68, 0.1)"
                              : "rgba(251, 191, 36, 0.1)",
                          border: `2px solid ${
                            request.status === "accepted"
                              ? "rgba(34, 197, 94, 0.2)"
                              : request.status === "rejected"
                              ? "rgba(239, 68, 68, 0.2)"
                              : "rgba(251, 191, 36, 0.2)"
                          }`,
                          color:
                            request.status === "accepted"
                              ? "#22c55e"
                              : request.status === "rejected"
                              ? "#ef4444"
                              : "#f59e0b",
                        }}
                      >
                        {t(`userRequests.status.${request.status}`)}
                      </span>
                    </div>

                    {/* Request details */}
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center">
                        <div
                          className="w-2 h-2 rounded-full mr-3"
                          style={{
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          }}
                        ></div>
                        <span
                          className="font-semibold text-sm"
                          style={{ color: "#64748b" }}
                        >
                          {t("userRequests.fields.firmName")}
                        </span>
                      </div>
                      <p
                        className="text-base font-medium pl-5"
                        style={{ color: "#1e293b" }}
                      >
                        {request.receiver && request.receiver.name
                          ? request.receiver.name
                          : t("common.notAvailable")}
                      </p>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div>
                          <div className="flex items-center mb-2">
                            <div
                              className="w-2 h-2 rounded-full mr-3"
                              style={{
                                background:
                                  "linear-gradient(135deg, #f093fb, #f5576c)",
                              }}
                            ></div>
                            <span
                              className="font-semibold text-sm"
                              style={{ color: "#64748b" }}
                            >
                              {t("userRequests.fields.budget")}
                            </span>
                          </div>
                          <p
                            className="text-base font-bold pl-5"
                            style={{ color: "#667eea" }}
                          >
                            ${request.budget}
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center mb-2">
                            <div
                              className="w-2 h-2 rounded-full mr-3"
                              style={{
                                background:
                                  "linear-gradient(135deg, #4facfe, #00f2fe)",
                              }}
                            ></div>
                            <span
                              className="font-semibold text-sm"
                              style={{ color: "#64748b" }}
                            >
                              {t("userRequests.fields.actualPrice")}
                            </span>
                          </div>
                          <p
                            className="text-base font-bold pl-5"
                            style={{ color: "#764ba2" }}
                          >
                            $
                            {request.service && request.service.price
                              ? request.service.price
                              : t("common.notAvailable")}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <div className="flex items-center mb-2">
                          <div
                            className="w-2 h-2 rounded-full mr-3"
                            style={{
                              background:
                                "linear-gradient(135deg, #91b8ff, #667eea)",
                            }}
                          ></div>
                          <span
                            className="font-semibold text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("userRequests.fields.deadline")}
                          </span>
                        </div>
                        <p
                          className="text-base pl-5"
                          style={{ color: "#1e293b" }}
                        >
                          {request.deadline}
                        </p>
                      </div>

                      <div className="pt-2">
                        <div className="flex items-center mb-2">
                          <div
                            className="w-2 h-2 rounded-full mr-3"
                            style={{
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            }}
                          ></div>
                          <span
                            className="font-semibold text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("userRequests.fields.description")}
                          </span>
                        </div>
                        <p
                          className="text-sm pl-5 leading-relaxed"
                          style={{ color: "#64748b" }}
                        >
                          {request.description}
                        </p>
                      </div>

                      {request.status === "rejected" && (
                        <div className="pt-2">
                          <div className="flex items-center mb-2">
                            <div className="w-2 h-2 rounded-full mr-3 bg-red-400"></div>
                            <span className="font-semibold text-sm text-red-600">
                              {t("userRequests.fields.reason")}
                            </span>
                          </div>
                          <p className="text-sm pl-5 leading-relaxed text-red-500">
                            {request.rejectionMessage}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                      {request.status === "accepted" && (
                        <div className="space-y-3">
                          <Link to="/ChatPage/client">
                            <button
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
                                e.target.style.transform =
                                  "translateY(0) scale(1)";
                                e.target.style.boxShadow =
                                  "0 4px 15px rgba(34, 197, 94, 0.3)";
                              }}
                            >
                              💬 {t("userRequests.buttons.messages")}
                            </button>
                          </Link>

                          <button
                            onClick={() =>
                              handleRate(request._id, request.receiver._id)
                            }
                            className="w-full py-3 px-6 rounded-full font-semibold text-white transition-all duration-300 transform hover:scale-105"
                            style={{
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform =
                                "translateY(-2px) scale(1.02)";
                              e.target.style.boxShadow =
                                "0 8px 25px rgba(102, 126, 234, 0.4)";
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform =
                                "translateY(0) scale(1)";
                              e.target.style.boxShadow =
                                "0 4px 15px rgba(102, 126, 234, 0.3)";
                            }}
                          >
                            ⭐ {t("userRequests.buttons.rateFirm")}
                          </button>
                        </div>
                      )}

                      {request.status === "rejected" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReject(request._id);
                          }}
                          className="w-full py-3 px-6 rounded-full font-semibold text-white transition-all duration-300 transform hover:scale-105"
                          style={{
                            background:
                              "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                            boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform =
                              "translateY(-2px) scale(1.02)";
                            e.target.style.boxShadow =
                              "0 8px 25px rgba(239, 68, 68, 0.4)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0) scale(1)";
                            e.target.style.boxShadow =
                              "0 4px 15px rgba(239, 68, 68, 0.3)";
                          }}
                        >
                          🗑️ {t("userRequests.buttons.delete")}
                        </button>
                      )}

                      {request.status === "pending" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReject(request._id);
                          }}
                          className="w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
                          style={{
                            background: "rgba(255, 255, 255, 0.9)",
                            color: "#ef4444",
                            border: "2px solid rgba(239, 68, 68, 0.2)",
                            boxShadow: "0 4px 15px rgba(239, 68, 68, 0.1)",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform =
                              "translateY(-2px) scale(1.02)";
                            e.target.style.background = "#ef4444";
                            e.target.style.color = "white";
                            e.target.style.boxShadow =
                              "0 8px 25px rgba(239, 68, 68, 0.3)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0) scale(1)";
                            e.target.style.background =
                              "rgba(255, 255, 255, 0.9)";
                            e.target.style.color = "#ef4444";
                            e.target.style.boxShadow =
                              "0 4px 15px rgba(239, 68, 68, 0.1)";
                          }}
                        >
                          ❌ {t("userRequests.buttons.cancel")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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