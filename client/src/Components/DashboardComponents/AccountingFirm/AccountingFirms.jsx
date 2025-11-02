// // // export default AccountingFirms;
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import strings from "../../../Languages/localization"; // Import the localization strings
// // import LanguageSwitcher from "../LanguageSwitcher"; // Import the language switcher
// // import {
// //   Search,
// //   Star,
// //   FileText,
// //   Users,
// //   CheckCircle,
// //   XCircle,
// //   Clock,
// // } from "lucide-react";

// // // Modified to accept onViewDetails as a prop instead of using useNavigate
// // const AccountingFirms = ({ onViewDetails }) => {
// //   const [firms, setFirms] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [filter, setFilter] = useState("all");
// //   const [searchTerm, setSearchTerm] = useState(""); // For temporary search input
// //   const [activeSearch, setActiveSearch] = useState(""); // For active search query
// //   const [isRTL, setIsRTL] = useState(false);
// //   const [language, setLanguage] = useState("en");

// //   // Update search handlers
// //   const handleSearchChange = (e) => {
// //     setSearchTerm(e.target.value); // Only update temporary search term
// //   };

// //   const handleSearchSubmit = async (e) => {
// //     e.preventDefault();
// //     setActiveSearch(searchTerm); // Update active search only when form is submitted

// //     try {
// //       const response = await axios.get(
// //         `https://wasla-deploy.onrender.com/api/admin/accounting-firms?search=${searchTerm}`
// //       );
// //       setFirms(response.data.data);
// //     } catch (error) {
// //       console.error("Error searching firms:", error);
// //     }
// //   };

// //   // Initialize language on component mount
// //   useEffect(() => {
// //     const storedLanguage = localStorage.getItem("language") || "en";
// //     setLanguage(storedLanguage);
// //     strings.setLanguage(storedLanguage);
// //     setIsRTL(storedLanguage === "ar");

// //     // Check HTML document direction and update if needed
// //     if (storedLanguage === "ar" && document.documentElement.dir !== "rtl") {
// //       document.documentElement.dir = "rtl";
// //     } else if (
// //       storedLanguage !== "ar" &&
// //       document.documentElement.dir !== "ltr"
// //     ) {
// //       document.documentElement.dir = "ltr";
// //     }
// //   }, []);

// //   // Add a debugger function to help troubleshoot
// //   const debugLanguageState = () => {
// //     console.log({
// //       currentLanguage: strings.getLanguage(),
// //       localStorageLanguage: localStorage.getItem("language"),
// //       isRTL: isRTL,
// //       documentDir: document.documentElement.dir,
// //     });
// //   };

// //   // Listen for language changes
// //   useEffect(() => {
// //     const handleLanguageChange = () => {
// //       const newLanguage = localStorage.getItem("language") || "en";

// //       // Only update if language actually changed
// //       if (newLanguage !== language) {
// //         setLanguage(newLanguage);
// //         strings.setLanguage(newLanguage);
// //         const newIsRTL = newLanguage === "ar";
// //         setIsRTL(newIsRTL);

// //         // Force RTL/LTR at document level
// //         document.documentElement.dir = newIsRTL ? "rtl" : "ltr";

// //         // Debug to console
// //         debugLanguageState();
// //       }
// //     };

// //     window.addEventListener("languageChanged", handleLanguageChange);

// //     return () => {
// //       window.removeEventListener("languageChanged", handleLanguageChange);
// //     };
// //   }, [language]);

// //   // Fetch data
// //   useEffect(() => {
// //     fetchFirms();
// //   }, []);

// //   const fetchFirms = async () => {
// //     try {
// //       const response = await axios.get(
// //         "https://wasla-deploy.onrender.com/api/admin/accounting-firms"
// //       );
// //       setFirms(response.data.data);
// //     } catch (error) {
// //       console.error("Error fetching firms:", error);
// //       // Use sample data if API fails
// //       setFirms(sampleAccountingFirms);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleStatusUpdate = async (firmId, newStatus) => {
// //     try {
// //       await axios.patch(
// //         `https://wasla-deploy.onrender.com/api/admin/accounting-firms/${firmId}/status`,
// //         {
// //           status: newStatus,
// //         }
// //       );
// //       fetchFirms(); // Refresh the list
// //     } catch (error) {
// //       console.error("Error updating status:", error);
// //     }
// //   };

// //   const filteredFirms = firms.filter((firm) => {
// //     const matchesFilter = filter === "all" || firm.status === filter;
// //     const matchesSearch = activeSearch
// //       ? firm.firmName?.toLowerCase().includes(activeSearch.toLowerCase()) ||
// //         firm.industrySpecialization
// //           ?.toLowerCase()
// //           .includes(activeSearch.toLowerCase())
// //       : true;
// //     return matchesFilter && matchesSearch;
// //   });

// //   // Function to render stars based on rating
// //   const renderRatingStars = (rating) => {
// //     const stars = [];
// //     const fullStars = Math.floor(rating);
// //     const hasHalfStar = rating % 1 >= 0.5;

// //     for (let i = 0; i < 5; i++) {
// //       if (i < fullStars) {
// //         stars.push(
// //           <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
// //         );
// //       } else if (i === fullStars && hasHalfStar) {
// //         stars.push(<Star key={i} className="w-4 h-4 text-yellow-400" />);
// //       } else {
// //         stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
// //       }
// //     }

// //     return stars;
// //   };

// //   // Function to get status badge color
// //   const getStatusBadgeStyles = (status) => {
// //     switch (status) {
// //       case "verified":
// //         return "bg-green-100 text-green-800";
// //       case "pending":
// //         return "bg-yellow-100 text-yellow-800";
// //       case "rejected":
// //         return "bg-red-100 text-red-800";
// //       default:
// //         return "bg-gray-100 text-gray-800";
// //     }
// //   };

// //   // Function to get status icon
// //   const getStatusIcon = (status) => {
// //     switch (status) {
// //       case "verified":
// //         return (
// //           <CheckCircle
// //             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-green-600`}
// //           />
// //         );
// //       case "pending":
// //         return (
// //           <Clock
// //             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-yellow-600`}
// //           />
// //         );
// //       case "rejected":
// //         return (
// //           <XCircle
// //             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-red-600`}
// //           />
// //         );
// //       default:
// //         return null;
// //     }
// //   };

// //   return (
// //     <main
// //       className={`flex-1 overflow-y-auto h-full
// //         ${isRTL ? "text-right" : "text-left"}
// //         `}
// //       dir={isRTL ? "rtl" : "ltr"}
// //       style={{ direction: isRTL ? "rtl" : "ltr" }}
// //     >
// //       <div className="mx-auto max-w-4xl p-4 md:p-8 lg:p-10">
// //         {/* Language Switcher */}
// //         {/* <LanguageSwitcher /> */}

// //         <div className="mb-4">
// //           <span className="mb-2 inline-block rounded-full bg-apple-blueMedium px-3 py-1 text-xs font-medium text-apple-text">
// //             {strings.dashboard.adminDashboard}
// //           </span>
// //           <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-3xl">
// //             {strings.accountingFirms.title}
// //           </h1>
// //           <p className="mt-2 text-sm text-slate-600">
// //             {strings.accountingFirms.overview}
// //           </p>
// //         </div>

// //         {/* Search Section */}
// //         <div className="w-full">
// //           <form className="lg:block mb-8" onSubmit={handleSearchSubmit}>
// //             <div className="relative">
// //               <input
// //                 className={`w-full py-3 px-2 ${
// //                   isRTL ? "pr-10" : "pl-10"
// //                 } rounded-full border text-sm text-black`}
// //                 placeholder={strings.search.placeholder}
// //                 value={searchTerm}
// //                 onChange={handleSearchChange}
// //                 style={{ textAlign: isRTL ? "right" : "left" }}
// //               />
// //               <div
// //                 className={`absolute inset-y-0 ${
// //                   isRTL ? "right-0" : "left-0"
// //                 } flex items-center ${
// //                   isRTL ? "pr-3" : "pl-3"
// //                 } pointer-events-none`}
// //               ></div>
// //               <button
// //                 className={`absolute top-1.5 ${
// //                   isRTL ? "left-3" : "right-3"
// //                 } flex items-center rounded-full bg-[rgba(91,184,255,1)] py-2.5 px-4 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:bg-blue-600 focus:bg-blue-700`}
// //                 type="submit"
// //               >
// //                 <Search
// //                   className={`${isRTL ? "ml-2" : "mr-2"} w-4 h-4 text-white`}
// //                 />
// //                 {strings.search.button}
// //               </button>
// //             </div>
// //           </form>
// //         </div>

// //         {/* Filter chips */}
// //         <div
// //           className={`flex flex-wrap gap-2 mb-4 ${
// //             isRTL ? "justify-end" : "justify-start"
// //           }`}
// //         >
// //           <button
// //             className={`inline-flex items-center px-3 py-1 rounded-full ${
// //               filter === "all"
// //                 ? "bg-blue-500 text-white"
// //                 : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
// //             } text-xs font-medium`}
// //             onClick={() => setFilter("all")}
// //           >
// //             {strings.filter.all}
// //           </button>
// //           <button
// //             className={`inline-flex items-center px-3 py-1 rounded-full ${
// //               filter === "pending"
// //                 ? "bg-blue-500 text-white"
// //                 : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
// //             } text-xs font-medium`}
// //             onClick={() => setFilter("pending")}
// //           >
// //             {strings.filter.pending}
// //           </button>
// //           <button
// //             className={`inline-flex items-center px-3 py-1 rounded-full ${
// //               filter === "verified"
// //                 ? "bg-blue-500 text-white"
// //                 : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
// //             } text-xs font-medium`}
// //             onClick={() => setFilter("verified")}
// //           >
// //             {strings.filter.verified}
// //           </button>
// //           <button
// //             className={`inline-flex items-center px-3 py-1 rounded-full ${
// //               filter === "rejected"
// //                 ? "bg-blue-500 text-white"
// //                 : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
// //             } text-xs font-medium`}
// //             onClick={() => setFilter("rejected")}
// //           >
// //             {strings.filter.rejected}
// //           </button>
// //         </div>

// //         {/* Loading state */}
// //         {loading ? (
// //           <div className="flex justify-center items-center py-10">
// //             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
// //           </div>
// //         ) : (
// //           <>
// //             {filteredFirms.length === 0 && (
// //               <div className="text-center py-10">
// //                 <p className="text-gray-500">
// //                   {strings.accountingFirms.noFirmsFound}
// //                 </p>
// //               </div>
// //             )}

// //             {/* Firms Grid */}
// //             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
// //               {filteredFirms.map((firm) => (
// //                 <div
// //                   key={firm._id || firm.firmName}
// //                   className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
// //                 >
// //                   <div
// //                     className="p-4"
// //                     style={{ textAlign: isRTL ? "right" : "left" }}
// //                   >
// //                     {/* Header section with firm name and status */}
// //                     <div className="flex justify-between items-start mb-2">
// //                       <h3
// //                         className={`text-sm font-semibold text-slate-900 line-clamp-1 ${
// //                           isRTL ? "ml-2" : "mr-2"
// //                         }`}
// //                       >
// //                         {firm.firmName}
// //                       </h3>
// //                       <span
// //                         className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full ${getStatusBadgeStyles(
// //                           firm.status
// //                         )}`}
// //                       >
// //                         {getStatusIcon(firm.status)}
// //                         {strings.status[firm.status]}
// //                       </span>
// //                     </div>

// //                     {/* Rating and Size - combined in one row */}
// //                     <div className="flex justify-between items-center mb-2">
// //                       <div className="flex items-center">
// //                         <div className={`flex ${isRTL ? "ml-1" : "mr-1"}`}>
// //                           {renderRatingStars(firm.rating)}
// //                         </div>
// //                         <span className="text-xs text-slate-500">
// //                           ({firm.rating})
// //                         </span>
// //                       </div>

// //                       <div className="flex items-center text-xs text-slate-500">
// //                         <Users
// //                           className={`w-3 h-3 ${isRTL ? "ml-1" : "mr-1"}`}
// //                         />
// //                         <span>{firm.firmSize}</span>
// //                       </div>
// //                     </div>

// //                     {/* Specialization badge */}
// //                     <div className="mb-2">
// //                       <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded inline-block">
// //                         {firm.industrySpecialization}
// //                       </span>
// //                     </div>

// //                     {/* Description - shortened */}
// //                     <p className="text-xs text-slate-600 line-clamp-2 mb-2 leading-snug">
// //                       {firm.description}
// //                     </p>

// //                     {/* Certification + Register - simplified */}
// //                     <div className="bg-slate-50 p-1.5 rounded text-xs text-slate-500 mb-2">
// //                       <div className="flex justify-between">
// //                         <span className="font-medium">
// //                           {strings.accountingFirms.regLabel}:
// //                         </span>
// //                         <span className={`truncate ${isRTL ? "mr-1" : "ml-1"}`}>
// //                           {firm.commercialRegister}
// //                         </span>
// //                       </div>
// //                     </div>

// //                     {/* Action buttons */}
// //                     <div
// //                       className={`flex ${
// //                         isRTL ? "justify-start" : "justify-end"
// //                       } ${isRTL ? "space-x-reverse" : ""} space-x-2`}
// //                     >
// //                       <button
// //                         onClick={() => onViewDetails(firm._id)}
// //                         className={`inline-flex items-center justify-center rounded bg-white px-2.5 py-1 text-xs font-medium text-blue-600 border border-blue-600 hover:bg-blue-50`}
// //                       >
// //                         <FileText
// //                           className={`w-3 h-3 ${isRTL ? "ml-1" : "mr-1"}`}
// //                         />
// //                         {strings.actions.details}
// //                       </button>

// //                       {firm.status === "pending" && (
// //                         <button
// //                           onClick={() =>
// //                             handleStatusUpdate(firm._id, "verified")
// //                           }
// //                           className="inline-flex items-center justify-center rounded bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
// //                         >
// //                           <CheckCircle
// //                             className={`w-3 h-3 ${isRTL ? "ml-1" : "mr-1"}`}
// //                           />
// //                           {strings.actions.verify}
// //                         </button>
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </>
// //         )}
// //       </div>
// //     </main>
// //   );
// // };

// // export default AccountingFirms;
// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";
// import {
//   Search,
//   Star,
//   FileText,
//   Users,
//   CheckCircle,
//   XCircle,
//   Clock,
//   AlertTriangle,
//   Building2,
//   Award,
//   Eye,
//   Check,
//   Filter,
// } from "lucide-react";

// const AccountingFirms = ({ onViewDetails }) => {
//   const { t, i18n } = useTranslation();
//   const [firms, setFirms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [filter, setFilter] = useState("all");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [originalFirms, setOriginalFirms] = useState([]);

//   const isRTL = i18n.language === "ar";

//   useEffect(() => {
//     fetchFirms();
//   }, []);

//   const handleSearchChange = (e) => {
//     setSearchTerm(e.target.value);
//   };

//   const handleSearchSubmit = async (e) => {
//     e.preventDefault();
//     setActiveSearch(searchTerm);

//     if (!searchTerm.trim()) {
//       setFirms(originalFirms);
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `https://wasla-deploy.onrender.com/api/admin/accounting-firms?search=${searchTerm}`
//       );
//       setFirms(response.data.data);
//     } catch (error) {
//       console.error("Error searching firms:", error);
//       // Filter locally if API search fails
//       const filtered = originalFirms.filter(
//         (firm) =>
//           firm.firmName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           firm.industrySpecialization
//             ?.toLowerCase()
//             .includes(searchTerm.toLowerCase())
//       );
//       setFirms(filtered);
//     }
//   };

//   const fetchFirms = async () => {
//     try {
//       const response = await axios.get(
//         "https://wasla-deploy.onrender.com/api/admin/accounting-firms"
//       );
//       const firmData = response.data.data || [];
//       setFirms(firmData);
//       setOriginalFirms(firmData);
//     } catch (error) {
//       console.error("Error fetching firms:", error);
//       setError(t("accountingFirms.fetchError"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusUpdate = async (firmId, newStatus) => {
//     try {
//       await axios.patch(
//         `https://wasla-deploy.onrender.com/api/admin/accounting-firms/${firmId}/status`,
//         { status: newStatus }
//       );
//       await fetchFirms(); // Refresh the list
//     } catch (error) {
//       console.error("Error updating status:", error);
//     }
//   };

//   const filteredFirms = firms.filter((firm) => {
//     const matchesFilter = filter === "all" || firm.status === filter;
//     const matchesSearch = activeSearch
//       ? firm.firmName?.toLowerCase().includes(activeSearch.toLowerCase()) ||
//         firm.industrySpecialization
//           ?.toLowerCase()
//           .includes(activeSearch.toLowerCase())
//       : true;
//     return matchesFilter && matchesSearch;
//   });

//   // Helper functions
//   const renderRatingStars = (rating = 0) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 >= 0.5;

//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(<Star key={i} className="w-4 h-4 text-yellow-400" />);
//       } else {
//         stars.push(<Star key={i} className="w-4 h-4 text-slate-300" />);
//       }
//     }
//     return stars;
//   };

//   const getStatusInfo = (status) => {
//     switch (status) {
//       case "verified":
//         return {
//           icon: <CheckCircle className="w-4 h-4" />,
//           bgColor: "bg-green-50",
//           textColor: "text-green-700",
//           borderColor: "border-green-200",
//           label: t("status.verified"),
//         };
//       case "pending":
//         return {
//           icon: <Clock className="w-4 h-4" />,
//           bgColor: "bg-yellow-50",
//           textColor: "text-yellow-700",
//           borderColor: "border-yellow-200",
//           label: t("status.pending"),
//         };
//       case "rejected":
//         return {
//           icon: <XCircle className="w-4 h-4" />,
//           bgColor: "bg-red-50",
//           textColor: "text-red-700",
//           borderColor: "border-red-200",
//           label: t("status.rejected"),
//         };
//       default:
//         return {
//           icon: <Clock className="w-4 h-4" />,
//           bgColor: "bg-slate-50",
//           textColor: "text-slate-700",
//           borderColor: "border-slate-200",
//           label: status || "Unknown",
//         };
//     }
//   };

//   // Animation variants
//   const pageVariants = {
//     initial: { opacity: 0, y: 20 },
//     animate: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: "easeOut" },
//     },
//     exit: { opacity: 0, y: -20 },
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   if (loading) {
//     return (
//       <div className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
//         <motion.div
//           className="flex flex-col items-center"
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//         >
//           <motion.div
//             className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center mb-4"
//             animate={{
//               boxShadow: [
//                 "0 8px 25px rgba(102,126,234,0.3)",
//                 "0 12px 35px rgba(102,126,234,0.4)",
//                 "0 8px 25px rgba(102,126,234,0.3)",
//               ],
//             }}
//             transition={{ duration: 2, repeat: Infinity }}
//           >
//             <motion.div
//               className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
//               animate={{ rotate: 360 }}
//               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//             />
//           </motion.div>
//           <motion.span
//             className="text-slate-600 font-medium"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             {t("common.loading")}
//           </motion.span>
//         </motion.div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <motion.div
//         className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-red-50"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//       >
//         <motion.div
//           className="flex flex-col items-center text-center"
//           initial={{ scale: 0.9, y: 20 }}
//           animate={{ scale: 1, y: 0 }}
//           transition={{ type: "spring", stiffness: 300, damping: 30 }}
//         >
//           <motion.div
//             className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mb-4"
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 500, delay: 0.2 }}
//           >
//             <AlertTriangle className="w-8 h-8 text-white" />
//           </motion.div>
//           <motion.h3
//             className="text-lg font-semibold text-red-600 mb-2"
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//           >
//             {t("common.error")}
//           </motion.h3>
//           <motion.p
//             className="text-red-500"
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//           >
//             {error}
//           </motion.p>
//         </motion.div>
//       </motion.div>
//     );
//   }

//   return (
//     <motion.main
//       className={`flex-1 overflow-y-auto min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 ${
//         isRTL ? "rtl" : "ltr"
//       }`}
//       initial="initial"
//       animate="animate"
//       exit="exit"
//       variants={pageVariants}
//     >
//       <div className="mx-auto max-w-7xl p-6 md:p-8 lg:p-10">
//         {/* Header Section */}
//         <motion.div
//           className="mb-8"
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//         >
//           <motion.div
//             className="mb-4"
//             whileHover={{ scale: 1.02 }}
//             transition={{ type: "spring", stiffness: 400, damping: 25 }}
//           >
//             <motion.span
//               className="inline-flex items-center gap-2 rounded-2xl bg-white/60 backdrop-blur-sm px-4 py-2 text-sm font-medium text-[#667eea] shadow-[0_4px_15px_rgba(102,126,234,0.1)] border border-white/20"
//               whileHover={{
//                 backgroundColor: "rgba(255,255,255,0.8)",
//                 boxShadow: "0 8px 25px rgba(102,126,234,0.15)",
//               }}
//             >
//               <Building2 className="w-4 h-4" />
//               {t("dashboard.adminDashboard")}
//             </motion.span>
//           </motion.div>

//           <motion.h1
//             className="text-4xl font-bold tracking-tight text-slate-900 mb-3"
//             initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//           >
//             {t("accountingFirms.title")}
//           </motion.h1>

//           <motion.p
//             className="text-lg text-slate-600"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3, duration: 0.6 }}
//           >
//             {t("accountingFirms.overview")}
//           </motion.p>
//         </motion.div>

//         {/* Search Section */}
//         <motion.div
//           className="mb-8"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4, duration: 0.6 }}
//         >
//           <form onSubmit={handleSearchSubmit}>
//             <div className="relative max-w-2xl">
//               <input
//                 className={`w-full h-14 ${
//                   isRTL ? "pr-6 pl-16" : "pl-6 pr-16"
//                 } rounded-2xl border-0 bg-white/80 backdrop-blur-sm text-slate-900 placeholder-slate-500 shadow-[0_8px_25px_rgba(102,126,234,0.1)] focus:bg-white focus:shadow-[0_12px_35px_rgba(102,126,234,0.15)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 transition-all duration-300`}
//                 placeholder={t("search.placeholder")}
//                 value={searchTerm}
//                 onChange={handleSearchChange}
//               />
//               <motion.button
//                 className={`absolute top-2 ${
//                   isRTL ? "left-2" : "right-2"
//                 } h-10 px-6 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/50 transition-all duration-300`}
//                 type="submit"
//                 whileHover={{ scale: 1.05, y: -1 }}
//                 whileTap={{ scale: 0.95 }}
//                 transition={{ type: "spring", stiffness: 400, damping: 17 }}
//               >
//                 <div className="flex items-center gap-2">
//                   <Search className="w-4 h-4" />
//                   <span className="hidden sm:inline">{t("search.button")}</span>
//                 </div>
//               </motion.button>
//             </div>
//           </form>
//         </motion.div>

//         {/* Filter Section */}
//         <motion.div
//           className="mb-8"
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 0.6 }}
//         >
//           <div className="flex items-center gap-3 mb-4">
//             <div className="flex items-center gap-2 text-slate-600">
//               <Filter className="w-4 h-4" />
//               <span className="text-sm font-medium">
//                 {t("filter.filterBy")}:
//               </span>
//             </div>
//           </div>

//           <div
//             className={`flex flex-wrap gap-3 ${
//               isRTL ? "justify-end" : "justify-start"
//             }`}
//           >
//             {[
//               { key: "all", label: t("filter.all"), count: firms.length },
//               {
//                 key: "pending",
//                 label: t("filter.pending"),
//                 count: firms.filter((f) => f.status === "pending").length,
//               },
//               {
//                 key: "verified",
//                 label: t("filter.verified"),
//                 count: firms.filter((f) => f.status === "verified").length,
//               },
//               {
//                 key: "rejected",
//                 label: t("filter.rejected"),
//                 count: firms.filter((f) => f.status === "rejected").length,
//               },
//             ].map((filterOption) => (
//               <motion.button
//                 key={filterOption.key}
//                 className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
//                   filter === filterOption.key
//                     ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-[0_4px_15px_rgba(102,126,234,0.3)]"
//                     : "bg-white/80 backdrop-blur-sm border border-white/20 text-slate-700 hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)]"
//                 }`}
//                 onClick={() => setFilter(filterOption.key)}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <span>{filterOption.label}</span>
//                 <span
//                   className={`px-2 py-0.5 rounded-full text-xs ${
//                     filter === filterOption.key
//                       ? "bg-white/20 text-white"
//                       : "bg-slate-100 text-slate-600"
//                   }`}
//                 >
//                   {filterOption.count}
//                 </span>
//               </motion.button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Firms Grid */}
//         <AnimatePresence mode="wait">
//           {filteredFirms.length === 0 ? (
//             <motion.div
//               key="no-firms"
//               className="text-center py-16"
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.5 }}
//             >
//               <motion.div
//                 className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center mx-auto mb-4"
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
//               >
//                 <Building2 className="w-8 h-8 text-slate-500" />
//               </motion.div>
//               <motion.p
//                 className="text-slate-600 text-lg"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.3 }}
//               >
//                 {t("accountingFirms.noFirmsFound")}
//               </motion.p>
//             </motion.div>
//           ) : (
//             <motion.div
//               key="firms-grid"
//               className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
//               variants={containerVariants}
//               initial="hidden"
//               animate="show"
//             >
//               {filteredFirms.map((firm, index) => (
//                 <FirmCard
//                   key={firm._id || firm.firmName || index}
//                   firm={firm}
//                   onViewDetails={onViewDetails}
//                   onStatusUpdate={handleStatusUpdate}
//                   getStatusInfo={getStatusInfo}
//                   renderRatingStars={renderRatingStars}
//                   isRTL={isRTL}
//                   index={index}
//                 />
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </motion.main>
//   );
// };

// // Firm Card Component
// const FirmCard = ({
//   firm,
//   onViewDetails,
//   onStatusUpdate,
//   getStatusInfo,
//   renderRatingStars,
//   isRTL,
//   index,
// }) => {
//   const { t } = useTranslation();

//   const statusInfo = getStatusInfo(firm.status);

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30, scale: 0.95 },
//     show: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         delay: index * 0.1,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <motion.div
//       className="overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-[0_8px_25px_rgba(102,126,234,0.1)] hover:shadow-[0_12px_35px_rgba(102,126,234,0.15)] transition-all duration-300"
//       variants={cardVariants}
//       whileHover={{ y: -8, scale: 1.02 }}
//       transition={{ type: "spring", stiffness: 300, damping: 30 }}
//     >
//       {/* Header */}
//       <motion.div
//         className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-6"
//         whileHover={{
//           background: "linear-gradient(to right, #5a67d8, #6b4bab)",
//         }}
//       >
//         <div className="flex justify-between items-start mb-3">
//           <motion.h3
//             className="text-white font-semibold text-lg leading-tight flex-1 mr-4"
//             initial={{ x: -10, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             {firm.firmName}
//           </motion.h3>

//           <motion.div
//             className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 ${statusInfo.bgColor} ${statusInfo.borderColor} ${statusInfo.textColor} bg-white/90`}
//             initial={{ x: 10, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             {statusInfo.icon}
//             <span className="text-xs font-semibold">{statusInfo.label}</span>
//           </motion.div>
//         </div>

//         {/* Rating */}
//         <motion.div
//           className="flex items-center gap-2"
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//         >
//           <div className="flex">{renderRatingStars(firm.rating)}</div>
//           <span className="text-white/80 text-sm">({firm.rating || 0})</span>
//         </motion.div>
//       </motion.div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Firm Info */}
//         <motion.div
//           className="space-y-3 mb-6"
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//         >
//           <DetailRow
//             icon={<Users className="w-4 h-4" />}
//             label={t("accountingFirms.firmSize")}
//             value={firm.firmSize || "N/A"}
//           />

//           <DetailRow
//             icon={<Award className="w-4 h-4" />}
//             label={t("accountingFirms.specialization")}
//             value={firm.industrySpecialization || "N/A"}
//           />

//           {firm.commercialRegister && (
//             <DetailRow
//               icon={<FileText className="w-4 h-4" />}
//               label={t("accountingFirms.regLabel")}
//               value={firm.commercialRegister}
//             />
//           )}
//         </motion.div>

//         {/* Description */}
//         {firm.description && (
//           <motion.div
//             className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.6 }}
//           >
//             <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
//               {firm.description}
//             </p>
//           </motion.div>
//         )}

//         {/* Actions */}
//         <motion.div
//           className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.7 }}
//         >
//           <motion.button
//             onClick={() => onViewDetails(firm._id)}
//             className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#667eea] text-[#667eea] rounded-xl font-medium hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
//             whileHover={{ scale: 1.02, y: -1 }}
//             whileTap={{ scale: 0.98 }}
//           >
//             <Eye className="w-4 h-4" />
//             <span className="hidden sm:inline">{t("actions.details")}</span>
//           </motion.button>

//           {firm.status === "pending" && (
//             <motion.button
//               onClick={() => onStatusUpdate(firm._id, "verified")}
//               className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] transition-all duration-200"
//               whileHover={{ scale: 1.02, y: -1 }}
//               whileTap={{ scale: 0.98 }}
//             >
//               <Check className="w-4 h-4" />
//               <span className="hidden sm:inline">{t("actions.verify")}</span>
//             </motion.button>
//           )}
//         </motion.div>
//       </div>
//     </motion.div>
//   );
// };

// // Detail Row Component
// const DetailRow = ({ icon, label, value }) => (
//   <div className="flex items-center gap-3 text-sm">
//     <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
//       {icon}
//     </div>
//     <div className="flex-1">
//       <span className="text-slate-500">{label}:</span>
//       <span className="text-slate-900 font-medium ml-1 truncate block">
//         {value}
//       </span>
//     </div>
//   </div>
// );

// export default AccountingFirms;

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Search,
  Star,
  FileText,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Building2,
  Award,
  Eye,
  Check,
  Filter,
} from "lucide-react";

const AccountingFirms = ({ onViewDetails }) => {
  const { t, i18n } = useTranslation();
  const [firms, setFirms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [originalFirms, setOriginalFirms] = useState([]);

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    fetchFirms();
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setActiveSearch(searchTerm);

    if (!searchTerm.trim()) {
      setFirms(originalFirms);
      return;
    }

    try {
      const response = await axios.get(
        `https://wasla-deploy.onrender.com/api/admin/accounting-firms?search=${searchTerm}`
      );
      setFirms(response.data.data);
    } catch (error) {
      console.error("Error searching firms:", error);
      // Filter locally if API search fails
      const filtered = originalFirms.filter(
        (firm) =>
          firm.firmName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          firm.industrySpecialization
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
      setFirms(filtered);
    }
  };

  const fetchFirms = async () => {
    try {
      const response = await axios.get(
        "https://wasla-deploy.onrender.com/api/admin/accounting-firms"
      );
      const firmData = response.data.data || [];
      setFirms(firmData);
      setOriginalFirms(firmData);
    } catch (error) {
      console.error("Error fetching firms:", error);
      setError(t("accountingFirms.fetchError"));
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (firmId, newStatus) => {
    try {
      await axios.patch(
        `https://wasla-deploy.onrender.com/api/admin/accounting-firms/${firmId}/status`,
        { status: newStatus }
      );
      await fetchFirms(); // Refresh the list
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredFirms = firms.filter((firm) => {
    const matchesFilter = filter === "all" || firm.status === filter;
    const matchesSearch = activeSearch
      ? firm.firmName?.toLowerCase().includes(activeSearch.toLowerCase()) ||
        firm.industrySpecialization
          ?.toLowerCase()
          .includes(activeSearch.toLowerCase())
      : true;
    return matchesFilter && matchesSearch;
  });

  // Helper functions
  const renderRatingStars = (rating = 0) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} className="w-4 h-4 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-slate-300" />);
      }
    }
    return stars;
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case "verified":
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          bgColor: "bg-green-50",
          textColor: "text-green-700",
          borderColor: "border-green-200",
          label: t("status.verified"),
        };
      case "pending":
        return {
          icon: <Clock className="w-4 h-4" />,
          bgColor: "bg-yellow-50",
          textColor: "text-yellow-700",
          borderColor: "border-yellow-200",
          label: t("status.pending"),
        };
      case "rejected":
        return {
          icon: <XCircle className="w-4 h-4" />,
          bgColor: "bg-red-50",
          textColor: "text-red-700",
          borderColor: "border-red-200",
          label: t("status.rejected"),
        };
      default:
        return {
          icon: <Clock className="w-4 h-4" />,
          bgColor: "bg-slate-50",
          textColor: "text-slate-700",
          borderColor: "border-slate-200",
          label: status || "Unknown",
        };
    }
  };

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -20 },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center mb-4"
            animate={{
              boxShadow: [
                "0 8px 25px rgba(102,126,234,0.3)",
                "0 12px 35px rgba(102,126,234,0.4)",
                "0 8px 25px rgba(102,126,234,0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <motion.span
            className="text-slate-600 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {t("common.loading")}
          </motion.span>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <motion.div
        className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-red-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <motion.div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, delay: 0.2 }}
          >
            <AlertTriangle className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h3
            className="text-lg font-semibold text-red-600 mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t("common.error")}
          </motion.h3>
          <motion.p
            className="text-red-500"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {error}
          </motion.p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.main
      className={`flex-1 overflow-y-auto min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 ${
        isRTL ? "rtl" : "ltr"
      }`}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <div className="mx-auto max-w-7xl p-6 md:p-8 lg:p-10">
        {/* Header Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            className="mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <motion.span
              className="inline-flex items-center gap-2 rounded-2xl bg-white/60 backdrop-blur-sm px-4 py-2 text-sm font-medium text-[#667eea] shadow-[0_4px_15px_rgba(102,126,234,0.1)] border border-white/20"
              whileHover={{
                backgroundColor: "rgba(255,255,255,0.8)",
                boxShadow: "0 8px 25px rgba(102,126,234,0.15)",
              }}
            >
              <Building2 className="w-4 h-4" />
              {t("dashboard.adminDashboard")}
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-4xl font-bold tracking-tight text-slate-900 mb-3"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t("accountingFirms.title")}
          </motion.h1>

          <motion.p
            className="text-lg text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t("accountingFirms.overview")}
          </motion.p>
        </motion.div>

        {/* Search Section
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <form onSubmit={handleSearchSubmit}>
            <div className="relative max-w-2xl">
              <input
                className={`w-full h-14 ${
                  isRTL ? "pr-6 pl-16" : "pl-6 pr-16"
                } rounded-2xl border-0 bg-white/80 backdrop-blur-sm text-slate-900 placeholder-slate-500 shadow-[0_8px_25px_rgba(102,126,234,0.1)] focus:bg-white focus:shadow-[0_12px_35px_rgba(102,126,234,0.15)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 transition-all duration-300`}
                placeholder={t("search.placeholder")}
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <motion.button
                className={`absolute top-2 ${
                  isRTL ? "left-2" : "right-2"
                } h-10 px-6 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/50 transition-all duration-300`}
                type="submit"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">{t("search.button")}</span>
                </div>
              </motion.button>
            </div>
          </form>
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div
              className={`flex flex-wrap gap-3 ${
                isRTL ? "justify-end" : "justify-start"
              }`}
            >
              {[
                { key: "all", label: t("filter.all"), count: firms.length },
                {
                  key: "pending",
                  label: t("filter.pending"),
                  count: firms.filter((f) => f.status === "pending").length,
                },
                {
                  key: "verified",
                  label: t("filter.verified"),
                  count: firms.filter((f) => f.status === "verified").length,
                },
                {
                  key: "rejected",
                  label: t("filter.rejected"),
                  count: firms.filter((f) => f.status === "rejected").length,
                },
              ].map((filterOption) => (
                <motion.button
                  key={filterOption.key}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    filter === filterOption.key
                      ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-[0_4px_15px_rgba(102,126,234,0.3)]"
                      : "bg-white/80 backdrop-blur-sm border border-white/20 text-slate-700 hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)]"
                  }`}
                  onClick={() => setFilter(filterOption.key)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{filterOption.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      filter === filterOption.key
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {filterOption.count}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div> */}
        {/* Search and Filter Section - Side by Side */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row gap-6 lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="flex-1 lg:max-w-2xl">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <input
                    className={`w-full h-14 ${
                      isRTL ? "pr-6 pl-16" : "pl-6 pr-16"
                    } rounded-2xl border-0 bg-white/80 backdrop-blur-sm text-slate-900 placeholder-slate-500 shadow-[0_8px_25px_rgba(102,126,234,0.1)] focus:bg-white focus:shadow-[0_12px_35px_rgba(102,126,234,0.15)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 transition-all duration-300`}
                    placeholder={t("search.placeholder")}
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                  <motion.button
                    className={`absolute top-2 ${
                      isRTL ? "left-2" : "right-2"
                    } h-10 px-6 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/50 transition-all duration-300`}
                    type="submit"
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4" />
                      <span className="hidden sm:inline">
                        {t("search.button")}
                      </span>
                    </div>
                  </motion.button>
                </div>
              </form>
            </div>

            {/* Filter Buttons */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div
                className={`flex flex-wrap gap-3 ${
                  isRTL ? "justify-end" : "justify-start"
                } lg:justify-end`}
              >
                {[
                  { key: "all", label: t("filter.all"), count: firms.length },
                  {
                    key: "pending",
                    label: t("filter.pending"),
                    count: firms.filter((f) => f.status === "pending").length,
                  },
                  {
                    key: "verified",
                    label: t("filter.verified"),
                    count: firms.filter((f) => f.status === "verified").length,
                  },
                  {
                    key: "rejected",
                    label: t("filter.rejected"),
                    count: firms.filter((f) => f.status === "rejected").length,
                  },
                ].map((filterOption) => (
                  <motion.button
                    key={filterOption.key}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      filter === filterOption.key
                        ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-[0_4px_15px_rgba(102,126,234,0.3)]"
                        : "bg-white/80 backdrop-blur-sm border border-white/20 text-slate-700 hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)]"
                    }`}
                    onClick={() => setFilter(filterOption.key)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>{filterOption.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        filter === filterOption.key
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {filterOption.count}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Firms Grid */}
        <AnimatePresence mode="wait">
          {filteredFirms.length === 0 ? (
            <motion.div
              key="no-firms"
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center mx-auto mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
              >
                <Building2 className="w-8 h-8 text-slate-500" />
              </motion.div>
              <motion.p
                className="text-slate-600 text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {t("accountingFirms.noFirmsFound")}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="firms-grid"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredFirms.map((firm, index) => (
                <FirmCard
                  key={firm._id || firm.firmName || index}
                  firm={firm}
                  onViewDetails={onViewDetails}
                  onStatusUpdate={handleStatusUpdate}
                  getStatusInfo={getStatusInfo}
                  renderRatingStars={renderRatingStars}
                  isRTL={isRTL}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
};

// Firm Card Component
const FirmCard = ({
  firm,
  onViewDetails,
  onStatusUpdate,
  getStatusInfo,
  renderRatingStars,
  isRTL,
  index,
}) => {
  const { t } = useTranslation();

  const statusInfo = getStatusInfo(firm.status);

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      className="overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 shadow-[0_8px_25px_rgba(102,126,234,0.1)] hover:shadow-[0_12px_35px_rgba(102,126,234,0.15)] transition-all duration-300"
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <motion.div
        className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-6"
        whileHover={{
          background: "linear-gradient(to right, #5a67d8, #6b4bab)",
        }}
      >
        <div className="flex justify-between items-start mb-3">
          <motion.h3
            className="text-white font-semibold text-lg leading-tight flex-1 mr-4"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {firm.firmName}
          </motion.h3>

          <motion.div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 ${statusInfo.bgColor} ${statusInfo.borderColor} ${statusInfo.textColor} bg-white/90`}
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {statusInfo.icon}
            <span className="text-xs font-semibold">{statusInfo.label}</span>
          </motion.div>
        </div>

        {/* Rating */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex">{renderRatingStars(firm.rating)}</div>
          <span className="text-white/80 text-sm">({firm.rating || 0})</span>
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="p-6">
        {/* Firm Info */}
        <motion.div
          className="space-y-3 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <DetailRow
            icon={<Users className="w-4 h-4" />}
            label={t("accountingFirms.firmSize")}
            value={firm.firmSize || "N/A"}
          />

          <DetailRow
            icon={<Award className="w-4 h-4" />}
            label={t("accountingFirms.specialization")}
            value={firm.industrySpecialization || "N/A"}
          />

          {firm.commercialRegister && (
            <DetailRow
              icon={<FileText className="w-4 h-4" />}
              label={t("accountingFirms.regLabel")}
              value={firm.commercialRegister}
            />
          )}
        </motion.div>

        {/* Description */}
        {firm.description && (
          <motion.div
            className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
              {firm.description}
            </p>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            onClick={() => onViewDetails(firm._id)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#667eea] text-[#667eea] rounded-xl font-medium hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">{t("actions.details")}</span>
          </motion.button>

          {firm.status === "pending" && (
            <motion.button
              onClick={() => onStatusUpdate(firm._id, "verified")}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] transition-all duration-200"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline">{t("actions.verify")}</span>
            </motion.button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

// Detail Row Component
const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 text-sm">
    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
      {icon}
    </div>
    <div className="flex-1">
      <span className="text-slate-500">{label}:</span>
      <span className="text-slate-900 font-medium ml-1 truncate block">
        {value}
      </span>
    </div>
  </div>
);

export default AccountingFirms;
