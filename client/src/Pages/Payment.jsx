// import React, { useState, useEffect } from "react";
// import { useSearchParams } from "react-router-dom";
// import axios from "axios";
// import { ChevronDown, Shield } from "lucide-react";
// import Header from "../Components/Header";

// function Payment() {
//   const [searchParams] = useSearchParams();
//   const amount = searchParams.get("amount");
//   const requestId = searchParams.get("requestId");
//   const serviceId = searchParams.get("serviceId");
//   const conversationId = searchParams.get("conversationId");

//   const [price, setPrice] = useState(parseFloat(amount) || 149.99);
//   const [originalPrice, setOriginalPrice] = useState(
//     parseFloat(amount) || 149.99
//   );
//   const [showDiscount, setShowDiscount] = useState(false);
//   const [discountCode, setDiscountCode] = useState("");
//   const [discountApplied, setDiscountApplied] = useState(false);
//   const [paymentStatus, setPaymentStatus] = useState("idle");
//   const [fadeIn, setFadeIn] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setFadeIn(true);
//   }, []);

//   useEffect(() => {
//     const fetchRequestDetails = async () => {
//       if (conversationId) {
//         try {
//           const response = await axios.get(
//             `https://wasla-deploy.onrender.com/api/direct_chat/conversation/${conversationId}`,
//             { withCredentials: false }
//           );

//           const request = response.data;
//           if (!request || !request.budget) {
//             throw new Error("Invalid request data");
//           }

//           setPrice(request.budget);
//           setOriginalPrice(request.budget);
//         } catch (error) {
//           console.error("Error fetching request details:", error);
//           alert("Failed to fetch request details. Please try again.");
//         }
//       }
//     };

//     fetchRequestDetails();
//   }, [conversationId]);

//   const handleDiscountClick = () => {
//     setShowDiscount(!showDiscount);
//   };

//   const applyDiscount = async () => {
//     try {
//       if (!discountCode.trim()) {
//         alert("Please enter a discount code");
//         return;
//       }

//       const response = await axios.post(
//         "https://wasla-deploy.onrender.com/api/coupon/validate",
//         {
//           code: discountCode,
//           requestId,
//         },
//         { withCredentials: false }
//       );

//       if (response.data.valid) {
//         const discountedPrice =
//           originalPrice * (1 - response.data.discountPercentage / 100);
//         setPrice(discountedPrice);
//         setDiscountApplied(true);
//         alert(
//           `Discount of ${response.data.discountPercentage}% applied successfully!`
//         );
//       } else {
//         setDiscountApplied(false);
//         setPrice(originalPrice);
//         alert(response.data.message || "Invalid discount code");
//       }
//     } catch (error) {
//       console.error("Error validating coupon:", error);
//       setDiscountApplied(false);
//       setPrice(originalPrice);
//       alert(
//         error.response?.data?.message ||
//           "Failed to validate coupon. Please try again."
//       );
//     }
//   };

//   const escrowButtonStyles = `
//     @import url(https://fonts.googleapis.com/css?family=Open+Sans:600);
//     .EscrowButtonSecondary.EscrowButtonSecondary {
//       background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAALCAMAAABGfiMeAAAAjVBMVEUAAAA8ul08ul48ul08ul08ul9CwGE/vGFHv2lT2Hs8ul08ul09ul09u188ul09ul09ul08ul09ul49ul49u149ul48ul4+u18+u2A9uV09ul49ul5Av2FCvWE8uV09ul49ul49u149u18+vGA/wGM8ul48ul48ul48ul49ul49u18/vWE8uV09ul88uV1RkItgAAAALnRSTlMA+/fz1m4RKwwF4cWUV+vbzLGBU0qlnj01rI16HRq6uGdNYDAV5tC/tYdEI5p0k6hGXAAAAi1JREFUOMuFktuSojAURXcCIheROypIt8hV2t7//3lzwjjVXc7Ysx5SVA45K8kO3ld2QFP6eog74BIp7Zdo34T7FoBbj1ZUnpEzBjBQfv6g5UHoksiPCwDhexSkLnAYSghuFOHfUO2FCQjkS7HDhbQ0bWxo0CKcSansG1cpB1tKDVfOgGgt+r6lgVRm94w9tFQ9TF298tlYaWi7QO9h5AI4W/HNbfbGQgxDBzfhDTFbsx32KPkJGM3VLAUs/wyvYIiQayUgvZ99Dsf1D0/tYRDfDuIakYkTOHBGxQoFY2bweYSQ0IHhzBLAkSmuZGSWkc4Lnx8KLjDSrs/Ga3/5xPWO7NHsbQ1w0CF350d8gcbDd4ex3HChxQMqGZsXvpUPyWIkRdF/+fxk1rx+8zlKHTnJjq6yjdVnPfs2rFh4ez/hx6vz5YILoast5t/OZ0jxzYeYicyMMta/ferZVzOM9YZ1we3P+T0cNbT15ztZbNO35QnAwgSoSB6wW0fD6ZFS/4g4Rcr2QqWaO4//8WWd5xa8IODV6bfLmt9WqyMa6hbnialRU3vIaOJbdg1q8xjdDhiso3nCGSoursUEOx5e5aeFAI5FRe576WawVx8ujFxUNCXfARxyMqcxd2szRbOn0lRASA6ak7d62s0WN+Zo6s/8L+tppYK7mfyoNCHnUxQFN+SnK4D0lEm3WSYcCFURAtiZ8RJ0wPkexHNl4i2DZOMBaWxaSDUW03LIn2/1F/O5RSAdFTG2AAAAAElFTkSuQmCC);
//       -moz-osx-font-smoothing: grayscale!important;
//       -webkit-font-smoothing: antialiased!important;
//       background-color: #f0f2f5!important;
//       background-repeat: no-repeat!important;
//       background-position: right 13px!important;
//       border-radius: 4px!important;
//       border: 1px solid rgba(0,0,0,.05)!important;
//       -webkit-box-shadow: 0 2px 4px 0 hsla(0,12%,54%,.1)!important;
//       box-shadow: 0 2px 4px 0 hsla(0,12%,54%,.1)!important;
//       -webkit-box-sizing: border-box!important;
//       box-sizing: border-box!important;
//       color: #555!important;
//       cursor: pointer!important;
//       display: inline-block!important;
//       font-family: Open Sans,sans-serif!important;
//       font-size: 14px!important;
//       font-weight: 600!important;
//       letter-spacing: .4px!important;
//       line-height: 1.2!important;
//       min-height: 40px!important;
//       padding: 8px 118px 8px 21px!important;
//       text-align: left!important;
//       text-decoration: none!important;
//       text-shadow: none!important;
//       text-transform: none!important;
//       -webkit-transition: all .1s linear!important;
//       transition: all .1s linear!important;
//       vertical-align: middle!important;
//       width: 100%!important;
//     }
//     .EscrowButtonSecondary.EscrowButtonSecondary:focus,
//     .EscrowButtonSecondary.EscrowButtonSecondary:hover {
//       color: #555!important;
//       font-size: 14px!important;
//       font-weight: 600!important;
//       outline: 0!important;
//       text-decoration: none!important;
//       -webkit-transform: none!important;
//       transform: none!important;
//     }
//     .EscrowButtonSecondary.EscrowButtonSecondary:hover {
//       background-color: #f4f5f8!important;
//       border-color: rgba(0,0,0,.05)!important;
//     }
//     .EscrowButtonSecondary.EscrowButtonSecondary:focus {
//       background-color: #e8e9ec!important;
//     }
//   `;

//   const validateEscrowForm = () => {
//     if (!price || price <= 0) {
//       setError("Invalid payment amount");
//       return false;
//     }
//     if (!requestId) {
//       setError("Missing request ID");
//       return false;
//     }
//     return true;
//   };

//   return (
//     <>
//       <Header />
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
//         <div
//           className={`w-full max-w-md bg-white rounded-lg shadow-md overflow-hidden transition-all duration-500 ${
//             fadeIn ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <div className="bg-blue-300 p-6">
//             <h2 className="text-2xl font-bold text-gray-800 mb-1">
//               Secure Payment via Escrow
//             </h2>
//             <p className="text-gray-700">Premium Financial Services Package</p>
//           </div>

//           <div className="p-6">
//             <div className="mb-6 border-b border-gray-200 pb-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-xl font-medium text-gray-700">
//                   Premium Financial Services
//                 </h3>
//                 <span className="font-bold text-blue-500 text-lg">
//                   ${price.toFixed(2)}
//                 </span>
//               </div>

//               <button
//                 onClick={handleDiscountClick}
//                 className="flex items-center text-blue-500 text-sm hover:text-blue-600"
//               >
//                 <svg
//                   className="w-4 h-4 mr-2"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
//                   ></path>
//                 </svg>
//                 <span>Have a discount code?</span>
//                 <ChevronDown
//                   size={16}
//                   className={`ml-1 transition-transform ${
//                     showDiscount ? "rotate-180" : ""
//                   }`}
//                 />
//               </button>

//               {showDiscount && (
//                 <div className="mt-4 flex animate-slideDown">
//                   <input
//                     type="text"
//                     placeholder="Enter code"
//                     className="flex-grow px-3 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-1 focus:ring-blue-300"
//                     value={discountCode}
//                     onChange={(e) => setDiscountCode(e.target.value)}
//                   />
//                   <button
//                     onClick={applyDiscount}
//                     className="px-4 py-2 bg-gray-700 text-white rounded-r hover:bg-gray-800"
//                   >
//                     Apply
//                   </button>
//                 </div>
//               )}
//             </div>

//             <div className="mb-6">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h4 className="font-medium mb-2 flex items-center">
//                   <Shield className="mr-2 text-green-600" size={20} />
//                   Secure Escrow Payment
//                 </h4>
//                 <p className="text-sm text-gray-600">
//                   Your payment will be held safely in escrow until you approve
//                   the service delivery. This ensures both parties are protected
//                   throughout the transaction.
//                 </p>
//               </div>
//             </div>

//             {error && (
//               <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
//                 <svg
//                   className="w-5 h-5 text-red-500 mt-0.5 mr-2"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                 </svg>
//                 <p className="text-red-600 text-sm">{error}</p>
//               </div>
//             )}

//             <style>{escrowButtonStyles}</style>
//             <form
//               action="https://www.escrow-sandbox.com/checkout"
//               method="post"
//               target="_blank"
//               onSubmit={() => validateEscrowForm()}
//             >
//               <input type="hidden" name="type" value="domain_name" />
//               <input
//                 type="hidden"
//                 name="non_initiator_email"
//                 value="ms115257@gmail.com"
//               />
//               <input type="hidden" name="non_initiator_id" value="1360724" />
//               <input type="hidden" name="non_initiator_role" value="seller" />
//               <input
//                 type="hidden"
//                 name="title"
//                 value={`Accounting Service - Request #${requestId}`}
//               />
//               <input type="hidden" name="currency" value="USD" />
//               <input type="hidden" name="domain" value="www.example.com" />
//               <input type="hidden" name="price" value={price} />
//               <input type="hidden" name="concierge" value="false" />
//               <input type="hidden" name="with_content" value="false" />
//               <input type="hidden" name="inspection_period" value="1" />
//               <input type="hidden" name="fee_payer" value="seller" />
//               <input
//                 type="hidden"
//                 name="return_url"
//                 value={window.location.origin}
//               />
//               <input type="hidden" name="button_types" value="buy_now" />
//               <input type="hidden" name="auto_accept" value="" />
//               <input type="hidden" name="auto_reject" value="" />
//               <input type="hidden" name="item_key" value={requestId} />

//               <button
//                 className="EscrowButtonSecondary"
//                 type="submit"
//                 disabled={paymentStatus === "processing"}
//               >
//                 {paymentStatus === "processing"
//                   ? "Processing..."
//                   : `Pay $${price.toFixed(2)} Securely`}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Payment;

import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import {
  ChevronDown,
  Shield,
  CreditCard,
  Lock,
  CheckCircle,
} from "lucide-react";
import Header from "../Components/Header";

function Payment() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get("amount");
  const requestId = searchParams.get("requestId");
  const serviceId = searchParams.get("serviceId");
  const conversationId = searchParams.get("conversationId");

  const [price, setPrice] = useState(parseFloat(amount) || 149.99);
  const [originalPrice, setOriginalPrice] = useState(
    parseFloat(amount) || 149.99
  );
  const [showDiscount, setShowDiscount] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [fadeIn, setFadeIn] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  useEffect(() => {
    const fetchRequestDetails = async () => {
      if (conversationId) {
        try {
          const response = await axios.get(
            `https://wasla-deploy.onrender.com/api/direct_chat/conversation/${conversationId}`,
            { withCredentials: false }
          );

          const request = response.data;
          if (!request || !request.budget) {
            throw new Error("Invalid request data");
          }

          setPrice(request.budget);
          setOriginalPrice(request.budget);
        } catch (error) {
          console.error("Error fetching request details:", error);
          alert(
            t("payment.errors.fetchFailed") ||
              "Failed to fetch request details. Please try again."
          );
        }
      }
    };

    fetchRequestDetails();
  }, [conversationId, t]);

  const handleDiscountClick = () => {
    setShowDiscount(!showDiscount);
  };

  const applyDiscount = async () => {
    try {
      if (!discountCode.trim()) {
        alert(
          t("payment.discount.enterCode") || "Please enter a discount code"
        );
        return;
      }

      const response = await axios.post(
        "https://wasla-deploy.onrender.com/api/coupon/validate",
        {
          code: discountCode,
          requestId,
        },
        { withCredentials: false }
      );

      if (response.data.valid) {
        const discountedPrice =
          originalPrice * (1 - response.data.discountPercentage / 100);
        setPrice(discountedPrice);
        setDiscountApplied(true);
        alert(
          t("payment.discount.applied", {
            percentage: response.data.discountPercentage,
          }) ||
            `Discount of ${response.data.discountPercentage}% applied successfully!`
        );
      } else {
        setDiscountApplied(false);
        setPrice(originalPrice);
        alert(
          response.data.message ||
            t("payment.discount.invalid") ||
            "Invalid discount code"
        );
      }
    } catch (error) {
      console.error("Error validating coupon:", error);
      setDiscountApplied(false);
      setPrice(originalPrice);
      alert(
        error.response?.data?.message ||
          t("payment.discount.validationFailed") ||
          "Failed to validate coupon. Please try again."
      );
    }
  };

  const escrowButtonStyles = `
    @import url(https://fonts.googleapis.com/css?family=Open+Sans:600);
    .EscrowButtonSecondary.EscrowButtonSecondary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)!important;
      border-radius: 50px!important;
      border: none!important;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3)!important;
      box-sizing: border-box!important;
      color: white!important;
      cursor: pointer!important;
      display: inline-block!important;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif!important;
      font-size: 16px!important;
      font-weight: 600!important;
      letter-spacing: 0.5px!important;
      line-height: 1.2!important;
      min-height: 56px!important;
      padding: 16px 32px!important;
      text-align: center!important;
      text-decoration: none!important;
      text-shadow: none!important;
      text-transform: none!important;
      transition: all 0.3s ease!important;
      vertical-align: middle!important;
      width: 100%!important;
    }
    .EscrowButtonSecondary.EscrowButtonSecondary:focus,
    .EscrowButtonSecondary.EscrowButtonSecondary:hover {
      background: linear-gradient(135deg, #5a6fd8 0%, #6b4190 100%)!important;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4)!important;
      transform: translateY(-2px) scale(1.02)!important;
      color: white!important;
      font-size: 16px!important;
      font-weight: 600!important;
      outline: 0!important;
      text-decoration: none!important;
    }
    .EscrowButtonSecondary.EscrowButtonSecondary:disabled {
      background: #94a3b8!important;
      box-shadow: none!important;
      transform: none!important;
      cursor: not-allowed!important;
    }
  `;

  const validateEscrowForm = () => {
    if (!price || price <= 0) {
      setError(t("payment.errors.invalidAmount") || "Invalid payment amount");
      return false;
    }
    if (!requestId) {
      setError(t("payment.errors.missingRequestId") || "Missing request ID");
      return false;
    }
    return true;
  };

  return (
    <>
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-20 w-32 h-32 rounded-full opacity-20 animate-pulse"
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

      <div
        className="flex flex-col items-center justify-center min-h-screen py-12 px-4 mt-20"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)",
        }}
      >
        <div
          className={`w-full max-w-lg transition-all duration-500 ${
            fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Payment Card */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                filter: "blur(20px)",
                transform: "scale(1.02)",
              }}
            ></div>

            <div
              className="relative overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "24px",
                boxShadow: "0 20px 60px rgba(102, 126, 234, 0.15)",
              }}
            >
              {/* Header */}
              <div
                className="p-8 pb-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                }}
              >
                <div className="flex items-center mb-4">
                  <div
                    className="w-12 h-12 rounded-full mr-4 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    }}
                  >
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2
                      className="text-2xl font-bold mb-1"
                      style={{ color: "#1e293b" }}
                    >
                      {t("payment.title") || "Secure Payment via Escrow"}
                    </h2>
                    <p style={{ color: "#64748b" }}>
                      {t("payment.subtitle") ||
                        "Premium Financial Services Package"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Service Details */}
                <div
                  className="mb-8 p-6 rounded-2xl"
                  style={{
                    background: "rgba(255, 255, 255, 0.7)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3
                      className="text-xl font-semibold"
                      style={{ color: "#1e293b" }}
                    >
                      {t("payment.service.name") ||
                        "Premium Financial Services"}
                    </h3>
                    <div className="text-right">
                      {discountApplied && (
                        <div
                          className="text-sm line-through"
                          style={{ color: "#94a3b8" }}
                        >
                          ${originalPrice.toFixed(2)}
                        </div>
                      )}
                      <span
                        className="text-2xl font-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          color: "#667eea",
                        }}
                      >
                        ${price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Discount Section */}
                  <div>
                    <button
                      onClick={handleDiscountClick}
                      className="flex items-center text-sm font-medium transition-colors duration-200 hover:opacity-80"
                      style={{ color: "#667eea" }}
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                        ></path>
                      </svg>
                      <span>
                        {t("payment.discount.haveCode") ||
                          "Have a discount code?"}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`ml-2 transition-transform duration-300 ${
                          showDiscount ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {showDiscount && (
                      <div className="mt-4 flex space-x-2 animate-slideDown">
                        <input
                          type="text"
                          placeholder={
                            t("payment.discount.enterCodePlaceholder") ||
                            "Enter code"
                          }
                          className="flex-grow px-4 py-3 rounded-2xl focus:outline-none focus:ring-0 transition-all duration-300"
                          style={{
                            background: "rgba(255, 255, 255, 0.7)",
                            border: "2px solid rgba(102, 126, 234, 0.1)",
                            color: "#1e293b",
                          }}
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          onFocus={(e) => {
                            e.target.style.border =
                              "2px solid rgba(102, 126, 234, 0.3)";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(102, 126, 234, 0.1)";
                          }}
                          onBlur={(e) => {
                            e.target.style.border =
                              "2px solid rgba(102, 126, 234, 0.1)";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                        <button
                          onClick={applyDiscount}
                          className="px-6 py-3 rounded-2xl font-semibold text-white transition-all duration-300 transform hover:scale-105"
                          style={{
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.boxShadow =
                              "0 8px 25px rgba(102, 126, 234, 0.4)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.boxShadow =
                              "0 4px 15px rgba(102, 126, 234, 0.3)";
                          }}
                        >
                          {t("payment.discount.apply") || "Apply"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Security Info */}
                <div
                  className="mb-8 p-6 rounded-2xl"
                  style={{
                    background: "rgba(34, 197, 94, 0.05)",
                    border: "2px solid rgba(34, 197, 94, 0.1)",
                  }}
                >
                  <div className="flex items-start">
                    <div
                      className="w-12 h-12 rounded-full mr-4 flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(34, 197, 94, 0.1)" }}
                    >
                      <Shield
                        className="w-6 h-6"
                        style={{ color: "#22c55e" }}
                      />
                    </div>
                    <div>
                      <h4
                        className="font-bold text-lg mb-2 flex items-center"
                        style={{ color: "#1e293b" }}
                      >
                        <Lock
                          className="w-5 h-5 mr-2"
                          style={{ color: "#22c55e" }}
                        />
                        {t("payment.security.title") || "Secure Escrow Payment"}
                      </h4>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#64748b" }}
                      >
                        {t("payment.security.description") ||
                          "Your payment will be held safely in escrow until you approve the service delivery. This ensures both parties are protected throughout the transaction."}
                      </p>

                      {/* Security Features */}
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="flex items-center">
                          <CheckCircle
                            className="w-4 h-4 mr-2"
                            style={{ color: "#22c55e" }}
                          />
                          <span
                            className="text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("payment.security.feature1") ||
                              "Bank-level Security"}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle
                            className="w-4 h-4 mr-2"
                            style={{ color: "#22c55e" }}
                          />
                          <span
                            className="text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("payment.security.feature2") ||
                              "Buyer Protection"}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle
                            className="w-4 h-4 mr-2"
                            style={{ color: "#22c55e" }}
                          />
                          <span
                            className="text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("payment.security.feature3") ||
                              "Money Back Guarantee"}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle
                            className="w-4 h-4 mr-2"
                            style={{ color: "#22c55e" }}
                          />
                          <span
                            className="text-sm"
                            style={{ color: "#64748b" }}
                          >
                            {t("payment.security.feature4") ||
                              "Dispute Resolution"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    className="mb-6 p-4 rounded-2xl flex items-start"
                    style={{
                      background: "rgba(239, 68, 68, 0.05)",
                      border: "2px solid rgba(239, 68, 68, 0.1)",
                    }}
                  >
                    <svg
                      className="w-5 h-5 mt-0.5 mr-3 flex-shrink-0"
                      style={{ color: "#ef4444" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-sm" style={{ color: "#ef4444" }}>
                      {error}
                    </p>
                  </div>
                )}

                {/* Payment Button */}
                <style>{escrowButtonStyles}</style>
                <form
                  action="https://www.escrow-sandbox.com/checkout"
                  method="post"
                  target="_blank"
                  onSubmit={() => validateEscrowForm()}
                >
                  <input type="hidden" name="type" value="domain_name" />
                  <input
                    type="hidden"
                    name="non_initiator_email"
                    value="ms115257@gmail.com"
                  />
                  <input
                    type="hidden"
                    name="non_initiator_id"
                    value="1360724"
                  />
                  <input
                    type="hidden"
                    name="non_initiator_role"
                    value="seller"
                  />
                  <input
                    type="hidden"
                    name="title"
                    value={`${
                      t("payment.service.accountingService") ||
                      "Accounting Service"
                    } - ${
                      t("payment.service.request") || "Request"
                    } #${requestId}`}
                  />
                  <input type="hidden" name="currency" value="USD" />
                  <input type="hidden" name="domain" value="www.example.com" />
                  <input type="hidden" name="price" value={price} />
                  <input type="hidden" name="concierge" value="false" />
                  <input type="hidden" name="with_content" value="false" />
                  <input type="hidden" name="inspection_period" value="1" />
                  <input type="hidden" name="fee_payer" value="seller" />
                  <input
                    type="hidden"
                    name="return_url"
                    value={window.location.origin}
                  />
                  <input type="hidden" name="button_types" value="buy_now" />
                  <input type="hidden" name="auto_accept" value="" />
                  <input type="hidden" name="auto_reject" value="" />
                  <input type="hidden" name="item_key" value={requestId} />

                  <button
                    className="EscrowButtonSecondary"
                    type="submit"
                    disabled={paymentStatus === "processing"}
                  >
                    {paymentStatus === "processing"
                      ? t("payment.button.processing") || "Processing..."
                      : `${
                          t("payment.button.paySecurely") || "Pay"
                        } $${price.toFixed(2)} ${
                          t("payment.button.securely") || "Securely"
                        }`}
                  </button>
                </form>

                {/* Trust Indicators */}
                <div
                  className="mt-6 flex items-center justify-center space-x-6 text-xs"
                  style={{ color: "#94a3b8" }}
                >
                  <div className="flex items-center">
                    <Lock className="w-3 h-3 mr-1" />
                    {t("payment.trust.ssl") || "SSL Secured"}
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-3 h-3 mr-1" />
                    {t("payment.trust.encrypted") || "256-bit Encrypted"}
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {t("payment.trust.secure") || "100% Secure"}
                  </div>
                </div>
              </div>
            </div>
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

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
}

export default Payment;
