// // import React, { useState, useEffect } from "react";
// // import AccountingFirms from "./AccountingFirms";
// // import AccountingFirmDetails from "./AccountingFirmDetails";

// // const AdminAccountingFirmsContainer = () => {
// //   const [selectedFirmId, setSelectedFirmId] = useState(null);
// //   const [currentView, setCurrentView] = useState("list");
// //   const [previousScrollPosition, setPreviousScrollPosition] = useState(0);

// //   // Save scroll position when navigating to details
// //   useEffect(() => {
// //     if (currentView === "detail") {
// //       setPreviousScrollPosition(window.scrollY);
// //       window.scrollTo(0, 0);
// //     }
// //   }, [currentView]);

// //   const handleViewDetails = (firmId) => {
// //     setSelectedFirmId(firmId);
// //     setCurrentView("detail");
// //   };

// //   const handleBackToList = () => {
// //     setSelectedFirmId(null);
// //     setCurrentView("list");

// //     // Restore scroll position when returning to list
// //     setTimeout(() => {
// //       window.scrollTo(0, previousScrollPosition);
// //     }, 0);
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50">
// //       {currentView === "detail" ? (
// //         <AccountingFirmDetails
// //           firmId={selectedFirmId}
// //           onBackToList={handleBackToList}
// //         />
// //       ) : (
// //         <AccountingFirms onViewDetails={handleViewDetails} />
// //       )}
// //     </div>
// //   );
// // };

// // export default AdminAccountingFirmsContainer;
// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import AccountingFirms from "./AccountingFirms";
// import AccountingFirmDetails from "./AccountingFirmDetails";

// const AdminAccountingFirmsContainer = () => {
//   const { t, i18n } = useTranslation();
//   const [selectedFirmId, setSelectedFirmId] = useState(null);
//   const [currentView, setCurrentView] = useState("list");
//   const [previousScrollPosition, setPreviousScrollPosition] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);

//   const isRTL = i18n.language === "ar";

//   useEffect(() => {
//     setIsVisible(true);

//     if (currentView === "detail") {
//       setPreviousScrollPosition(window.scrollY);
//       window.scrollTo(0, 0);
//     }
//   }, [currentView]);

//   const handleViewDetails = (firmId) => {
//     setSelectedFirmId(firmId);
//     setCurrentView("detail");
//   };

//   const handleBackToList = () => {
//     setSelectedFirmId(null);
//     setCurrentView("list");

//     // Restore scroll position when returning to list
//     setTimeout(() => {
//       window.scrollTo(0, previousScrollPosition);
//     }, 0);
//   };

//   return (
//     <>
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-full blur-3xl animate-float"></div>
//         <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.05)] to-[rgba(102,126,234,0.05)] rounded-full blur-3xl animate-float-delayed"></div>
//       </div>

//       <div
//         className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative z-10 ${
//           isRTL ? "rtl" : "ltr"
//         }`}
//         dir={isRTL ? "rtl" : "ltr"}
//       >
//         {/* Page Transition Container */}
//         <div
//           className={`transition-all duration-500 ${
//             isVisible
//               ? "opacity-100 transform translate-y-0"
//               : "opacity-0 transform translate-y-4"
//           }`}
//         >
//           {currentView === "detail" ? (
//             <div className="animate-slide-in-right">
//               <AccountingFirmDetails
//                 firmId={selectedFirmId}
//                 onBackToList={handleBackToList}
//               />
//             </div>
//           ) : (
//             <div className="animate-slide-in-left">
//               <AccountingFirms onViewDetails={handleViewDetails} />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Custom Styles */}
//       <style jsx>{`
//         @keyframes float {
//           0%,
//           100% {
//             transform: translateY(0px) rotate(0deg);
//           }
//           33% {
//             transform: translateY(-15px) rotate(1deg);
//           }
//           66% {
//             transform: translateY(-8px) rotate(-1deg);
//           }
//         }

//         @keyframes float-delayed {
//           0%,
//           100% {
//             transform: translateY(0px) rotate(0deg);
//           }
//           33% {
//             transform: translateY(-12px) rotate(-1deg);
//           }
//           66% {
//             transform: translateY(-20px) rotate(1deg);
//           }
//         }

//         @keyframes slide-in-left {
//           from {
//             opacity: 0;
//             transform: translateX(-30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slide-in-right {
//           from {
//             opacity: 0;
//             transform: translateX(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         .animate-float {
//           animation: float 20s ease-in-out infinite;
//         }

//         .animate-float-delayed {
//           animation: float-delayed 25s ease-in-out infinite;
//           animation-delay: -12s;
//         }

//         .animate-slide-in-left {
//           animation: slide-in-left 0.6s ease-out forwards;
//         }

//         .animate-slide-in-right {
//           animation: slide-in-right 0.6s ease-out forwards;
//         }
//       `}</style>
//     </>
//   );
// };

// export default AdminAccountingFirmsContainer;
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import AccountingFirms from "./AccountingFirms";
import AccountingFirmDetails from "./AccountingFirmDetails";

const AdminAccountingFirmsContainer = () => {
  const { t, i18n } = useTranslation();
  const [selectedFirmId, setSelectedFirmId] = useState(null);
  const [currentView, setCurrentView] = useState("list");
  const [previousScrollPosition, setPreviousScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    setIsVisible(true);

    if (currentView === "detail") {
      setPreviousScrollPosition(window.scrollY);
      window.scrollTo(0, 0);
    }
  }, [currentView]);

  const handleViewDetails = (firmId) => {
    setSelectedFirmId(firmId);
    setCurrentView("detail");
  };

  const handleBackToList = () => {
    setSelectedFirmId(null);
    setCurrentView("list");

    // Restore scroll position when returning to list
    setTimeout(() => {
      window.scrollTo(0, previousScrollPosition);
    }, 0);
  };

  return (
    <>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-full blur-3xl"
          animate={{
            y: [0, -15, -8, 0],
            rotate: [0, 1, -1, 0],
          }}
          transition={{
            duration: 20,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.05)] to-[rgba(102,126,234,0.05)] rounded-full blur-3xl"
          animate={{
            y: [0, -12, -20, 0],
            rotate: [0, -1, 1, 0],
          }}
          transition={{
            duration: 25,
            ease: "easeInOut",
            repeat: Infinity,
            delay: -12,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-br from-[rgba(102,126,234,0.03)] to-[rgba(118,75,162,0.03)] rounded-full blur-2xl"
          animate={{
            scale: [1, 1.1, 0.9, 1],
            opacity: [0.3, 0.5, 0.2, 0.3],
          }}
          transition={{
            duration: 15,
            ease: "easeInOut",
            repeat: Infinity,
            delay: -5,
          }}
        />
      </div>

      <motion.div
        className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative z-10 ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Transition Container */}
        <AnimatePresence mode="wait">
          {currentView === "detail" ? (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? 30 : -30 }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
            >
              <AccountingFirmDetails
                firmId={selectedFirmId}
                onBackToList={handleBackToList}
              />
            </motion.div>
          ) : (
            <motion.div
              key="list-view"
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
            >
              <AccountingFirms onViewDetails={handleViewDetails} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Action Indicator */}
        <motion.div
          className={`fixed bottom-8 ${
            isRTL ? "left-8" : "right-8"
          } z-20 pointer-events-none`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: currentView === "detail" ? 1 : 0,
            scale: currentView === "detail" ? 1 : 0,
          }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <div className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2 shadow-[0_8px_25px_rgba(102,126,234,0.1)]">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <div className="w-2 h-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full animate-pulse" />
              <span>{t("accountingFirms.viewingDetails")}</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] z-50 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </motion.div>

      {/* Global Styles for enhanced animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideInFromBottom {
          from {
            opacity: 0;
            transform: translateY(100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseGlow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(102, 126, 234, 0.5);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fadeInLeft 0.6s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fadeInRight 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-slide-in-bottom {
          animation: slideInFromBottom 0.8s ease-out forwards;
        }

        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }

        /* Enhanced scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(241, 245, 249, 0.5);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #5a67d8, #6b4bab);
          box-shadow: 0 0 10px rgba(102, 126, 234, 0.3);
        }

        /* Smooth transitions for route changes */
        .page-transition-enter {
          opacity: 0;
          transform: translateX(30px);
        }

        .page-transition-enter-active {
          opacity: 1;
          transform: translateX(0);
          transition: opacity 600ms ease-out, transform 600ms ease-out;
        }

        .page-transition-exit {
          opacity: 1;
          transform: translateX(0);
        }

        .page-transition-exit-active {
          opacity: 0;
          transform: translateX(-30px);
          transition: opacity 600ms ease-out, transform 600ms ease-out;
        }

        /* RTL specific animations */
        [dir="rtl"] .page-transition-enter {
          transform: translateX(-30px);
        }

        [dir="rtl"] .page-transition-exit-active {
          transform: translateX(30px);
        }

        /* Loading skeleton animations */
        @keyframes skeleton-loading {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: calc(200px + 100%) 0;
          }
        }

        .skeleton {
          background: linear-gradient(
            90deg,
            #f0f0f0 25%,
            #e0e0e0 50%,
            #f0f0f0 75%
          );
          background-size: 200px 100%;
          animation: skeleton-loading 1.5s infinite;
        }

        /* Custom focus styles for accessibility */
        .focus-visible:focus {
          outline: 2px solid #667eea;
          outline-offset: 2px;
          border-radius: 8px;
        }

        /* Enhanced button hover effects */
        .btn-primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .btn-primary:hover {
          background: linear-gradient(135deg, #5a67d8, #6b4bab);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .btn-primary:active {
          transform: translateY(0);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        /* Responsive typography */
        @media (max-width: 640px) {
          .text-responsive-xl {
            font-size: 1.875rem;
            line-height: 2.25rem;
          }
        }

        @media (min-width: 641px) {
          .text-responsive-xl {
            font-size: 2.25rem;
            line-height: 2.5rem;
          }
        }

        @media (min-width: 1024px) {
          .text-responsive-xl {
            font-size: 3rem;
            line-height: 1;
          }
        }

        /* Card hover effects */
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
        }

        /* Backdrop filter fallback */
        @supports not (backdrop-filter: blur(10px)) {
          .backdrop-blur-sm {
            background-color: rgba(255, 255, 255, 0.9);
          }
        }

        /* Print styles */
        @media print {
          .no-print {
            display: none !important;
          }

          .print-break {
            page-break-before: always;
          }
        }

        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .bg-gradient-to-br {
            background: white;
          }

          .text-slate-600 {
            color: black;
          }

          .border-white\/20 {
            border-color: black;
          }
        }

        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
};

export default AdminAccountingFirmsContainer;
