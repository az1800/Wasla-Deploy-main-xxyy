// import { Link,useLocation } from "react-router-dom";
// import Header from "../Components/Header";
// import logo from "../Assets/logo.png";
// import RequestForm from "../Components/RequestForm";
// import "../ComopnentsCss/submitRequestPage.css";
// import { useNavigate } from "react-router-dom";

// function SubmitRequestPage() {
//   const location = useLocation();
//   const { serviceID } = location.state || {};

//   return (
//     <>
//       <Header className={"ResponsiveHeader"} />
//       <div className="grid-container">
//         <div className="left2">
//           <RequestForm  serviceID={serviceID}/>
//         </div>

//         <div className="right2">
//           <Link to="/">
//             <img src={logo} />
//           </Link>
//         </div>
//       </div>
//     </>
//   );
// }

// export default SubmitRequestPage;
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import logo from "../Assets/logo.png";
import RequestForm from "../Components/RequestForm";
import { useNavigate } from "react-router-dom";

function SubmitRequestPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const { serviceID } = location.state || {};

  return (
    <>
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-20 w-40 h-40 rounded-full opacity-15 animate-pulse"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            animation: "float 25s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute top-1/4 right-10 w-32 h-32 rounded-full opacity-10 animate-pulse"
          style={{
            background: "linear-gradient(135deg, #f093fb, #f5576c)",
            animation: "float 20s ease-in-out infinite reverse",
          }}
        ></div>
        <div
          className="absolute bottom-32 left-1/3 w-24 h-24 rounded-full opacity-8"
          style={{
            background: "linear-gradient(135deg, #4facfe, #00f2fe)",
            animation: "float 22s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute top-2/3 right-1/3 w-28 h-28 rounded-full opacity-12"
          style={{
            background: "linear-gradient(135deg, #91b8ff, #667eea)",
            animation: "float 18s ease-in-out infinite reverse",
          }}
        ></div>
      </div>

      <Header className={"ResponsiveHeader"} />

      {/* Background gradient overlay */}
      <div
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)",
        }}
      >
        {/* Main container */}
        <div className="container mx-auto px-6 py-8 relative m-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Request Form */}
            <div className="order-2 lg:order-1">
              <div className="mb-8">
                <h1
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
                  {t("submitRequest.title")}
                </h1>
                <p className="text-lg" style={{ color: "#64748b" }}>
                  {t("submitRequest.subtitle")}
                </p>
              </div>

              {/* Form container with glass morphism */}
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
                  className="relative"
                  style={{
                    background: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    borderRadius: "24px",
                    boxShadow: "0 20px 60px rgba(102, 126, 234, 0.15)",
                    padding: "2rem",
                  }}
                >
                  <RequestForm serviceID={serviceID} />
                </div>
              </div>

              {/* Trust indicators */}
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div
                    className="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(34, 197, 94, 0.1)",
                      border: "2px solid rgba(34, 197, 94, 0.2)",
                    }}
                  >
                    <svg
                      className="w-6 h-6"
                      style={{ color: "#22c55e" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#22c55e" }}
                  >
                    {t("submitRequest.trustIndicators.secure")}
                  </p>
                </div>

                <div className="text-center">
                  <div
                    className="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(102, 126, 234, 0.1)",
                      border: "2px solid rgba(102, 126, 234, 0.2)",
                    }}
                  >
                    <svg
                      className="w-6 h-6"
                      style={{ color: "#667eea" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#667eea" }}
                  >
                    {t("submitRequest.trustIndicators.fast")}
                  </p>
                </div>

                <div className="text-center">
                  <div
                    className="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(251, 191, 36, 0.1)",
                      border: "2px solid rgba(251, 191, 36, 0.2)",
                    }}
                  >
                    <svg
                      className="w-6 h-6"
                      style={{ color: "#f59e0b" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                      />
                    </svg>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#f59e0b" }}
                  >
                    {t("submitRequest.trustIndicators.quality")}
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Logo and Info */}
            <div className="order-1 lg:order-2 flex flex-col justify-center items-center lg:sticky lg:top-8">
              {/* Logo container */}
              <div className="mb-8">
                <Link
                  to="/"
                  className="block transform transition-all duration-300 hover:scale-105"
                >
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-3xl"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                        filter: "blur(15px)",
                        transform: "scale(1.1)",
                      }}
                    ></div>

                    <div
                      className="relative p-8 rounded-3xl"
                      style={{
                        background: "rgba(255, 255, 255, 0.9)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        boxShadow: "0 20px 60px rgba(102, 126, 234, 0.1)",
                      }}
                    >
                      <img
                        src={logo}
                        alt="Logo"
                        className="w-32 h-auto mx-auto"
                        style={{ maxWidth: "200px" }}
                      />
                    </div>
                  </div>
                </Link>
              </div>

              {/* Info cards */}
              <div className="space-y-6 w-full max-w-sm">
                {/* Process steps */}
                <div className="text-center mb-8">
                  <h3
                    className="text-2xl font-bold mb-6"
                    style={{ color: "#1e293b" }}
                  >
                    {t("submitRequest.process.title")}
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center mr-4"
                        style={{
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          color: "white",
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        1
                      </div>
                      <div className="text-left">
                        <p
                          className="font-semibold text-sm"
                          style={{ color: "#1e293b" }}
                        >
                          {t("submitRequest.process.step1.title")}
                        </p>
                        <p className="text-xs" style={{ color: "#64748b" }}>
                          {t("submitRequest.process.step1.desc")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center mr-4"
                        style={{
                          background:
                            "linear-gradient(135deg, #f093fb, #f5576c)",
                          color: "white",
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        2
                      </div>
                      <div className="text-left">
                        <p
                          className="font-semibold text-sm"
                          style={{ color: "#1e293b" }}
                        >
                          {t("submitRequest.process.step2.title")}
                        </p>
                        <p className="text-xs" style={{ color: "#64748b" }}>
                          {t("submitRequest.process.step2.desc")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center mr-4"
                        style={{
                          background:
                            "linear-gradient(135deg, #4facfe, #00f2fe)",
                          color: "white",
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        3
                      </div>
                      <div className="text-left">
                        <p
                          className="font-semibold text-sm"
                          style={{ color: "#1e293b" }}
                        >
                          {t("submitRequest.process.step3.title")}
                        </p>
                        <p className="text-xs" style={{ color: "#64748b" }}>
                          {t("submitRequest.process.step3.desc")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Support card */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: "0 10px 40px rgba(102, 126, 234, 0.1)",
                  }}
                >
                  <div className="text-center mb-4">
                    <div
                      className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      }}
                    >
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V18.75A.75.75 0 0112 18z"
                        />
                      </svg>
                    </div>

                    <h4
                      className="font-bold text-lg mb-2"
                      style={{ color: "#1e293b" }}
                    >
                      {t("submitRequest.support.title")}
                    </h4>
                    <p className="text-sm mb-4" style={{ color: "#64748b" }}>
                      {t("submitRequest.support.description")}
                    </p>

                    <div
                      className="flex items-center justify-center space-x-4 text-xs"
                      style={{ color: "#94a3b8" }}
                    >
                      <span>📞 {t("submitRequest.support.phone")}</span>
                      <span>💬 {t("submitRequest.support.chat")}</span>
                    </div>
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
      `}</style>
    </>
  );
}

export default SubmitRequestPage;
