// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import Sidebar from "../Components/Sidebar";
// import { FileText, Building, Users, Globe } from "lucide-react";
// import ObjTicket from "../Components/DashboardComponents/ObjectionTicket/ObjTicket";
// import AdminAccountingFirmsContainer from "../Components/DashboardComponents/AccountingFirm/AdminAccountingFirmsContainer";
// import ClientManagement from "../Components/DashboardComponents/Clients";

// export default function AdminPage() {
//   const { t, i18n } = useTranslation();
//   const [selected, setSelected] = useState("dashboard");
//   const [isVisible, setIsVisible] = useState(false);
//   const [stats] = useState({
//     totalTickets: 156,
//     pendingReview: 23,
//     activeFirms: 89,
//     totalClients: 1247,
//     resolvedToday: 12,
//     responseTime: "2.4h",
//   });

//   const isRTL = i18n.language === "ar";

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   // Language switcher
//   const changeLanguage = (lang) => {
//     i18n.changeLanguage(lang);
//     localStorage.setItem("language", lang);
//   };

//   // Simple menu items - only the 3 main tabs
//   const menuItems = [
//     {
//       title: t("adminPage.menu.objectionTickets"),
//       key: "objectionTickets",
//       icon: <FileText />,
//     },
//     {
//       title: t("adminPage.menu.accountingFirms"),
//       key: "accountingFirms",
//       icon: <Building />,
//     },
//     {
//       title: t("adminPage.menu.clientList"),
//       key: "clientList",
//       icon: <Users />,
//     },
//   ];

//   const renderContent = () => {
//     switch (selected) {
//       case "objectionTickets":
//         return <ObjTicket />;
//       case "accountingFirms":
//         return <AdminAccountingFirmsContainer />;
//       case "clientList":
//         return <ClientManagement />;
//       case "dashboard":
//       default:
//         return <DashboardOverview stats={stats} />;
//     }
//   };

//   const DashboardOverview = ({ stats }) => (
//     <div
//       className={`space-y-8 ${isRTL ? "rtl" : "ltr"}`}
//       dir={isRTL ? "rtl" : "ltr"}
//     >
//       {/* Header */}
//       <div className={`${isVisible ? "animate-fade-in" : "opacity-0"}`}>
//         <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 mb-4">
//           <span className="text-sm font-semibold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
//             {t("dashboard.adminDashboard")}
//           </span>
//         </div>
//         <h1 className="text-[clamp(2rem,4vw,3rem)] font-[800] leading-[1.2] bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent mb-4">
//           {t("adminPage.welcome")}
//         </h1>
//         <p className="text-[#64748b] text-lg max-w-2xl">
//           {t("adminPage.overview")}
//         </p>
//       </div>

//       {/* Stats Grid - Simplified */}
//       <div
//         className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
//           isVisible ? "animate-fade-in-up" : "opacity-0"
//         }`}
//         style={{ animationDelay: "0.2s" }}
//       >
//         {[
//           {
//             title: t("adminPage.stats.totalTickets"),
//             value: stats.totalTickets,
//             icon: <FileText className="w-6 h-6" />,
//             color: "text-blue-600",
//             bg: "bg-blue-100",
//           },
//           {
//             title: t("adminPage.stats.pendingReview"),
//             value: stats.pendingReview,
//             icon: <FileText className="w-6 h-6" />,
//             color: "text-orange-600",
//             bg: "bg-orange-100",
//           },
//           {
//             title: t("adminPage.stats.activeFirms"),
//             value: stats.activeFirms,
//             icon: <Building className="w-6 h-6" />,
//             color: "text-green-600",
//             bg: "bg-green-100",
//           },
//           {
//             title: t("adminPage.stats.totalClients"),
//             value: stats.totalClients,
//             icon: <Users className="w-6 h-6" />,
//             color: "text-purple-600",
//             bg: "bg-purple-100",
//           },
//           {
//             title: t("adminPage.stats.resolvedToday"),
//             value: stats.resolvedToday,
//             icon: <FileText className="w-6 h-6" />,
//             color: "text-teal-600",
//             bg: "bg-teal-100",
//           },
//           {
//             title: t("adminPage.stats.responseTime"),
//             value: stats.responseTime,
//             icon: <FileText className="w-6 h-6" />,
//             color: "text-indigo-600",
//             bg: "bg-indigo-100",
//           },
//         ].map((stat, index) => (
//           <div
//             key={index}
//             className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300"
//             style={{ animationDelay: `${0.3 + index * 0.1}s` }}
//           >
//             <div className="flex items-center justify-between mb-4">
//               <div
//                 className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center`}
//               >
//                 <div className={stat.color}>{stat.icon}</div>
//               </div>
//               <div className="text-2xl font-bold text-[#1e293b]">
//                 {stat.value}
//               </div>
//             </div>
//             <h3 className="text-[#1e293b] font-semibold text-sm">
//               {stat.title}
//             </h3>
//           </div>
//         ))}
//       </div>

//       {/* Quick Actions - Only 3 main tabs */}
//       <div
//         className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
//         style={{ animationDelay: "0.8s" }}
//       >
//         <h2 className="text-xl font-bold text-[#1e293b] mb-6">Quick Actions</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {menuItems.map((item, index) => (
//             <button
//               key={item.key}
//               onClick={() => setSelected(item.key)}
//               className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 text-left hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300 group"
//             >
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-2xl flex items-center justify-center text-[#667eea] group-hover:scale-110 transition-transform duration-300">
//                   {item.icon}
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-[#1e293b] group-hover:text-[#667eea] transition-colors duration-300">
//                     {item.title}
//                   </h3>
//                   <p className="text-sm text-[#64748b]">
//                     Manage {item.title.toLowerCase()}
//                   </p>
//                 </div>
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       {/* Simple Background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.08)] to-[rgba(102,126,234,0.08)] rounded-full blur-3xl"></div>
//       </div>

//       <div
//         className={`flex h-screen w-full overflow-hidden bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative z-10 ${
//           isRTL ? "rtl" : "ltr"
//         }`}
//         dir={isRTL ? "rtl" : "ltr"}
//       >
//         {/* Language Switcher - Fixed Position */}
//         <div
//           className={`fixed top-4 ${
//             isRTL ? "left-4" : "right-4"
//           } z-50 flex gap-2`}
//         >
//           <button
//             onClick={() => changeLanguage("en")}
//             className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
//               i18n.language === "en"
//                 ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-lg"
//                 : "bg-white/80 text-[#64748b] hover:bg-white"
//             }`}
//           >
//             EN
//           </button>
//           <button
//             onClick={() => changeLanguage("ar")}
//             className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
//               i18n.language === "ar"
//                 ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-lg"
//                 : "bg-white/80 text-[#64748b] hover:bg-white"
//             }`}
//           >
//             ع
//           </button>
//         </div>

//         <Sidebar
//           menuItems={menuItems}
//           selected={selected}
//           setSelected={setSelected}
//         />

//         <div
//           className={`flex-1 overflow-y-auto p-8 ${isRTL ? "pr-24" : "pl-24"}`}
//         >
//           {renderContent()}
//         </div>
//       </div>

//       {/* Simple Animations */}
//       <style jsx>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fade-in-up {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 0.8s ease-out forwards;
//         }

//         .animate-fade-in-up {
//           animation: fade-in-up 0.8s ease-out forwards;
//           opacity: 0;
//         }
//       `}</style>
//     </>
//   );
// }
import React, { useState, useEffect, useContext } from "react";

import Sidebar from "../Components/Sidebar";
import { FileText, Building, Users, Globe } from "lucide-react";
import ObjTicket from "../Components/DashboardComponents/ObjectionTicket/ObjTicket";
import AdminAccountingFirmsContainer from "../Components/DashboardComponents/AccountingFirm/AdminAccountingFirmsContainer";
import ClientManagement from "../Components/DashboardComponents/Clients";
import { LanguageContext } from "../Contexts/LanguageContext";
import { useTranslation } from "react-i18next";

export default function AdminPage() {
  const { t, i18n } = useTranslation();
  const { language, toggleLanguage } = useContext(LanguageContext);
  const [selected, setSelected] = useState("dashboard");
  const [isVisible, setIsVisible] = useState(false);
  const [stats] = useState({
    totalTickets: 156,
    pendingReview: 23,
    activeFirms: 89,
    totalClients: 1247,
    resolvedToday: 12,
    responseTime: "2.4h",
  });

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Create a changeLanguage function that works with your context
  const changeLanguage = (lang) => {
    const targetLang = lang === "ar" ? "Ar" : "En";
    if (language !== targetLang) {
      toggleLanguage();
    }
  };

  // Simple menu items - only the 3 main tabs
  const menuItems = [
    {
      title: t("adminPage.menu.objectionTickets"),
      key: "objectionTickets",
      icon: <FileText />,
    },
    {
      title: t("adminPage.menu.accountingFirms"),
      key: "accountingFirms",
      icon: <Building />,
    },
    {
      title: t("adminPage.menu.clientList"),
      key: "clientList",
      icon: <Users />,
    },
  ];

  const renderContent = () => {
    switch (selected) {
      case "objectionTickets":
        return <ObjTicket />;
      case "accountingFirms":
        return <AdminAccountingFirmsContainer />;
      case "clientList":
        return <ClientManagement />;
      case "dashboard":
      default:
        return <DashboardOverview stats={stats} />;
    }
  };

  const DashboardOverview = ({ stats }) => (
    <div
      className={`space-y-8 ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className={`${isVisible ? "animate-fade-in" : "opacity-0"}`}>
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 mb-4">
          <span className="text-sm font-semibold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            {t("dashboard.adminDashboard")}
          </span>
        </div>
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-[800] leading-[1.2] bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent mb-4">
          {t("adminPage.welcome")}
        </h1>
        <p className="text-[#64748b] text-lg max-w-2xl">
          {t("adminPage.overview")}
        </p>
      </div>

      {/* Stats Grid - Simplified */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
        style={{ animationDelay: "0.2s" }}
      >
        {[
          {
            title: t("adminPage.stats.totalTickets"),
            value: stats.totalTickets,
            icon: <FileText className="w-6 h-6" />,
            color: "text-blue-600",
            bg: "bg-blue-100",
          },
          {
            title: t("adminPage.stats.pendingReview"),
            value: stats.pendingReview,
            icon: <FileText className="w-6 h-6" />,
            color: "text-orange-600",
            bg: "bg-orange-100",
          },
          {
            title: t("adminPage.stats.activeFirms"),
            value: stats.activeFirms,
            icon: <Building className="w-6 h-6" />,
            color: "text-green-600",
            bg: "bg-green-100",
          },
          {
            title: t("adminPage.stats.totalClients"),
            value: stats.totalClients,
            icon: <Users className="w-6 h-6" />,
            color: "text-purple-600",
            bg: "bg-purple-100",
          },
          {
            title: t("adminPage.stats.resolvedToday"),
            value: stats.resolvedToday,
            icon: <FileText className="w-6 h-6" />,
            color: "text-teal-600",
            bg: "bg-teal-100",
          },
          {
            title: t("adminPage.stats.responseTime"),
            value: stats.responseTime,
            icon: <FileText className="w-6 h-6" />,
            color: "text-indigo-600",
            bg: "bg-indigo-100",
          },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300"
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center`}
              >
                <div className={stat.color}>{stat.icon}</div>
              </div>
              <div className="text-2xl font-bold text-[#1e293b]">
                {stat.value}
              </div>
            </div>
            <h3 className="text-[#1e293b] font-semibold text-sm">
              {stat.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Quick Actions - Only 3 main tabs */}
      <div
        className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        style={{ animationDelay: "0.8s" }}
      >
        <h2 className="text-xl font-bold text-[#1e293b] mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <button
              key={item.key}
              onClick={() => setSelected(item.key)}
              className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 text-left hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-2xl flex items-center justify-center text-[#667eea] group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[#1e293b] group-hover:text-[#667eea] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748b]">
                    Manage {item.title.toLowerCase()}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Simple Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.08)] to-[rgba(102,126,234,0.08)] rounded-full blur-3xl"></div>
      </div>

      <div
        className={`flex h-screen w-full overflow-hidden bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative z-10 ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Language Switcher - Fixed Position */}
        <div
          className={`fixed top-4 ${
            isRTL ? "left-4" : "right-4"
          } z-50 flex gap-2`}
        >
          <button
            onClick={() => changeLanguage("en")}
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
              language === "En"
                ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-lg"
                : "bg-white/80 text-[#64748b] hover:bg-white"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => changeLanguage("ar")}
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
              language === "Ar"
                ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-lg"
                : "bg-white/80 text-[#64748b] hover:bg-white"
            }`}
          >
            ع
          </button>
        </div>

        <Sidebar
          menuItems={menuItems}
          selected={selected}
          setSelected={setSelected}
        />

        <div
          className={`flex-1 overflow-y-auto p-8 ${isRTL ? "pr-24" : "pl-24"}`}
        >
          {renderContent()}
        </div>
      </div>

      {/* Simple Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </>
  );
}
