// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import strings from "../../../Languages/localization";
// import {
//   Star,
//   Users,
//   MapPin,
//   FileText,
//   CheckCircle,
//   XCircle,
//   Clock,
//   ArrowLeft,
//   Calendar,
//   Mail,
//   Phone,
//   Globe,
//   Award,
//   Briefcase,
// } from "lucide-react";

// const AccountingFirmDetails = ({ firmId, onBackToList }) => {
//   const [firmData, setFirmData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isRTL, setIsRTL] = useState(false);
//   const [language, setLanguage] = useState("en");

//   // Initialize language
//   useEffect(() => {
//     const storedLanguage = localStorage.getItem("language") || "en";
//     setLanguage(storedLanguage);
//     strings.setLanguage(storedLanguage);
//     setIsRTL(storedLanguage === "ar");

//     // Check HTML document direction and update if needed
//     if (storedLanguage === "ar" && document.documentElement.dir !== "rtl") {
//       document.documentElement.dir = "rtl";
//     } else if (
//       storedLanguage !== "ar" &&
//       document.documentElement.dir !== "ltr"
//     ) {
//       document.documentElement.dir = "ltr";
//     }
//   }, []);

//   // Listen for language changes
//   useEffect(() => {
//     const handleLanguageChange = () => {
//       const newLanguage = localStorage.getItem("language") || "en";

//       // Only update if language actually changed
//       if (newLanguage !== language) {
//         setLanguage(newLanguage);
//         strings.setLanguage(newLanguage);
//         const newIsRTL = newLanguage === "ar";
//         setIsRTL(newIsRTL);

//         // Force RTL/LTR at document level
//         document.documentElement.dir = newIsRTL ? "rtl" : "ltr";
//       }
//     };

//     window.addEventListener("languageChanged", handleLanguageChange);

//     return () => {
//       window.removeEventListener("languageChanged", handleLanguageChange);
//     };
//   }, [language]);

//   useEffect(() => {
//     const fetchFirmDetails = async () => {
//       try {
//         const response = await axios.get(
//           `https://wasla-deploy.onrender.com/api/admin/accounting-firms/${firmId}`
//         );
//         setFirmData(response.data.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching firm details:", error);
//         setLoading(false);
//       }
//     };

//     fetchFirmDetails();
//   }, [firmId]);

//   // Rating stars rendering function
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
//         stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
//       }
//     }

//     return stars;
//   };

//   // Status badge styles
//   const getStatusBadgeStyles = (status) => {
//     switch (status) {
//       case "verified":
//         return "bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200";
//       case "pending":
//         return "bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-800 border border-yellow-200";
//       case "rejected":
//         return "bg-gradient-to-r from-red-50 to-red-100 text-red-800 border border-red-200";
//       default:
//         return "bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 border border-gray-200";
//     }
//   };

//   // Status icon
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "verified":
//         return (
//           <CheckCircle
//             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-green-600`}
//           />
//         );
//       case "pending":
//         return (
//           <Clock
//             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-yellow-600`}
//           />
//         );
//       case "rejected":
//         return (
//           <XCircle
//             className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"} text-red-600`}
//           />
//         );
//       default:
//         return null;
//     }
//   };

//   // Get services based on the servicesOffered flag or array
//   const getServices = (servicesOffered) => {
//     if (!servicesOffered) return [];

//     // If servicesOffered is a number (1) but we don't have actual services data,
//     // we'll provide a placeholder
//     if (typeof servicesOffered === "number" && servicesOffered === 1) {
//       return ["Accounting Services"];
//     }

//     // If it's an array, return it
//     if (Array.isArray(servicesOffered)) {
//       return servicesOffered;
//     }

//     return [];
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-full p-4">
//         <div className="flex flex-col items-center">
//           <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mb-3"></div>
//           <p className="text-sm text-slate-500">{strings.loading}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!firmData) {
//     return (
//       <div
//         className="p-8 text-center"
//         dir={isRTL ? "rtl" : "ltr"}
//         style={{ textAlign: isRTL ? "right" : "left" }}
//       >
//         <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
//           <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
//           <h2 className="text-xl font-semibold text-slate-900 mb-2">
//             {strings.accountingFirms.noDetailsFound}
//           </h2>
//           <p className="text-slate-600 mb-4">
//             {strings.accountingFirms.detailsError}
//           </p>
//           <button
//             onClick={onBackToList}
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             {strings.actions.backToList}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Extract data from the new structure
//   const { firmDetails, certification, profile, timestamps } = firmData;
//   const firmName = firmDetails?.name || "Unknown";
//   const status = firmDetails?.status || "pending";
//   const industry = firmDetails?.industry || "Not specified";
//   const firmSize = firmDetails?.size || "Not specified";
//   const rating = firmDetails?.rating || 0;
//   const description = profile?.description || "";
//   const image = profile?.image || "";
//   const servicesOffered = profile?.servicesOffered || [];
//   const certificationDetails = certification?.details || "";
//   const commercialRegister = certification?.commercialRegister || "";
//   const createdDate = timestamps?.created
//     ? new Date(timestamps.created).toLocaleDateString()
//     : "";
//   const lastUpdated = timestamps?.lastUpdated
//     ? new Date(timestamps.lastUpdated).toLocaleDateString()
//     : "";

//   return (
//     <div
//       className="p-4 bg-slate-50 min-h-screen"
//       dir={isRTL ? "rtl" : "ltr"}
//       style={{ textAlign: isRTL ? "right" : "left" }}
//     >
//       {/* Back Button with improved styling */}
//       <div className="max-w-4xl mx-auto mb-6">
//         <button
//           onClick={onBackToList}
//           className={`flex items-center text-sm bg-white text-blue-600 px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all hover:bg-blue-50 ${
//             isRTL ? "flex-row-reverse" : ""
//           }`}
//         >
//           <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
//           {strings.actions.backToList}
//         </button>
//       </div>

//       <div className="max-w-4xl mx-auto">
//         {/* Header Card with Firm Overview */}
//         <div className="bg-white shadow-md rounded-lg p-6 mb-6 transition-all hover:shadow-lg">
//           <div
//             className={`flex flex-col md:flex-row ${
//               isRTL ? "md:flex-row-reverse" : ""
//             } justify-between items-start md:items-center gap-4 mb-6`}
//           >
//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">{firmName}</h1>
//               <div className="flex items-center mt-2">
//                 <span
//                   className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeStyles(
//                     status
//                   )}`}
//                 >
//                   {getStatusIcon(status)}
//                   {strings.status[status] || status}
//                 </span>
//                 {createdDate && (
//                   <span
//                     className={`ml-2 flex items-center text-xs text-slate-500 ${
//                       isRTL ? "mr-2 ml-0" : ""
//                     }`}
//                   >
//                     <Calendar className="w-3 h-3 mr-1" />
//                     {strings.accountingFirms.registered}: {createdDate}
//                   </span>
//                 )}
//               </div>
//             </div>
//             <div className="flex items-center">
//               <div className={`flex ${isRTL ? "ml-2" : "mr-2"}`}>
//                 {renderRatingStars(rating)}
//               </div>
//               <span className="text-sm font-medium text-slate-700 bg-slate-100 px-2 py-1 rounded">
//                 {rating}/5
//               </span>
//             </div>
//           </div>

//           {/* Image if available */}
//           {image &&
//             image !== "/uploads/profile-images/DefualtUserPicture.jpg" && (
//               <div className="flex justify-center mb-6">
//                 <img
//                   src={image}
//                   alt={firmName}
//                   className="h-40 w-auto object-contain rounded-md border border-slate-200"
//                 />
//               </div>
//             )}

//           {/* Quick Stats */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
//             <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
//               <Users className="w-5 h-5 text-blue-500 mb-2" />
//               <span className="text-sm font-semibold">{firmSize}</span>
//               <span className="text-xs text-slate-500">
//                 {strings.accountingFirms.firmSize}
//               </span>
//             </div>
//             <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
//               <Briefcase className="w-5 h-5 text-indigo-500 mb-2" />
//               <span className="text-sm font-semibold">{industry}</span>
//               <span className="text-xs text-slate-500">
//                 {strings.accountingFirms.industry}
//               </span>
//             </div>
//             <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
//               <FileText className="w-5 h-5 text-yellow-500 mb-2" />
//               <span className="text-sm font-semibold">
//                 {commercialRegister || "N/A"}
//               </span>
//               <span className="text-xs text-slate-500">
//                 {strings.accountingFirms.regLabel}
//               </span>
//             </div>
//             <div className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm">
//               <Clock className="w-5 h-5 text-orange-500 mb-2" />
//               <span className="text-sm font-semibold">
//                 {lastUpdated || "N/A"}
//               </span>
//               <span className="text-xs text-slate-500">
//                 {strings.accountingFirms.lastUpdated}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Left Column */}
//           <div className="space-y-6">
//             {/* Industry Information */}
//             <div className="bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-lg">
//               <h2 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">
//                 {strings.accountingFirms.specialization}
//               </h2>
//               <div className="space-y-3">
//                 <div>
//                   <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
//                     {industry}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Certification */}
//             <div className="bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-lg">
//               <h2 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">
//                 {strings.accountingFirms.certifications}
//               </h2>
//               {certificationDetails ? (
//                 <div className="p-3 bg-green-50 rounded-lg border border-green-100">
//                   <div className="flex items-start">
//                     <Award className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
//                     <p className="text-sm text-slate-700">
//                       {certificationDetails}
//                     </p>
//                   </div>
//                 </div>
//               ) : (
//                 <p className="text-sm text-slate-500 italic">
//                   {strings.accountingFirms.noCertifications}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="space-y-6">
//             {/* Description */}
//             <div className="bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-lg">
//               <h2 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">
//                 {strings.accountingFirms.description}
//               </h2>
//               <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
//                 {description || strings.accountingFirms.noDescription}
//               </p>
//             </div>

//             {/* Services Section */}
//             <div className="bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-lg">
//               <h2 className="text-lg font-semibold mb-4 text-slate-800 border-b pb-2">
//                 {strings.accountingFirms.services}
//               </h2>
//               {getServices(servicesOffered).length > 0 ? (
//                 <div className="grid grid-cols-1 gap-3">
//                   {getServices(servicesOffered).map((service, index) => (
//                     <div
//                       key={index}
//                       className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-4 py-3 rounded-lg text-sm border border-blue-100 transition-all hover:shadow-md"
//                     >
//                       <div className="font-medium">
//                         {typeof service === "string"
//                           ? service
//                           : service.name || "Unknown Service"}
//                       </div>
//                       {service.description && (
//                         <div className="text-xs text-slate-600 mt-1">
//                           {service.description}
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="text-center py-6">
//                   <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//                   <p className="text-sm text-slate-500">
//                     {strings.accountingFirms.noServices}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AccountingFirmDetails;
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Star,
  Users,
  MapPin,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  ArrowLeft,
  Calendar,
  Mail,
  Phone,
  Globe,
  Award,
  Briefcase,
  Building2,
  AlertTriangle,
  Hash,
  TrendingUp,
} from "lucide-react";

const AccountingFirmDetails = ({ firmId, onBackToList }) => {
  const { t, i18n } = useTranslation();
  const [firmData, setFirmData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    const fetchFirmDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://wasla-deploy.onrender.com/api/admin/accounting-firms/${firmId}`
        );
        setFirmData(response.data.data);
      } catch (error) {
        console.error("Error fetching firm details:", error);
        setError(t("accountingFirms.detailsError"));
      } finally {
        setLoading(false);
      }
    };

    if (firmId) {
      fetchFirmDetails();
    }
  }, [firmId, t]);

  const renderRatingStars = (rating = 0) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} className="w-5 h-5 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} className="w-5 h-5 text-slate-300" />);
      }
    }
    return stars;
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case "verified":
        return {
          icon: <CheckCircle className="w-6 h-6" />,
          bgColor: "bg-green-50",
          textColor: "text-green-700",
          borderColor: "border-green-200",
          label: t("status.verified"),
        };
      case "pending":
        return {
          icon: <Clock className="w-6 h-6" />,
          bgColor: "bg-yellow-50",
          textColor: "text-yellow-700",
          borderColor: "border-yellow-200",
          label: t("status.pending"),
        };
      case "rejected":
        return {
          icon: <XCircle className="w-6 h-6" />,
          bgColor: "bg-red-50",
          textColor: "text-red-700",
          borderColor: "border-red-200",
          label: t("status.rejected"),
        };
      default:
        return {
          icon: <Clock className="w-6 h-6" />,
          bgColor: "bg-slate-50",
          textColor: "text-slate-700",
          borderColor: "border-slate-200",
          label: status || "Unknown",
        };
    }
  };

  const getServices = (servicesOffered) => {
    if (!servicesOffered) return [];
    if (typeof servicesOffered === "number" && servicesOffered === 1) {
      return ["Accounting Services"];
    }
    if (Array.isArray(servicesOffered)) {
      return servicesOffered;
    }
    return [];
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

  if (error || !firmData) {
    return (
      <motion.div
        className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-red-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="flex flex-col items-center text-center max-w-md"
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
            {t("accountingFirms.noDetailsFound")}
          </motion.h3>
          <motion.p
            className="text-red-500 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {error || t("accountingFirms.detailsError")}
          </motion.p>
          <motion.button
            onClick={onBackToList}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors duration-200 font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            {t("actions.backToList")}
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  // Extract data from the structure
  const { firmDetails, certification, profile, timestamps } = firmData;
  const firmName = firmDetails?.name || "Unknown";
  const status = firmDetails?.status || "pending";
  const industry = firmDetails?.industry || "Not specified";
  const firmSize = firmDetails?.size || "Not specified";
  const rating = firmDetails?.rating || 0;
  const description = profile?.description || "";
  const image = profile?.image || "";
  const servicesOffered = profile?.servicesOffered || [];
  const certificationDetails = certification?.details || "";
  const commercialRegister = certification?.commercialRegister || "";
  const createdDate = timestamps?.created
    ? new Date(timestamps.created).toLocaleDateString()
    : "";
  const lastUpdated = timestamps?.lastUpdated
    ? new Date(timestamps.lastUpdated).toLocaleDateString()
    : "";

  const statusInfo = getStatusInfo(status);

  return (
    <motion.div
      className={`min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 ${
        isRTL ? "rtl" : "ltr"
      }`}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <div className="mx-auto max-w-6xl p-6 md:p-8 lg:p-10">
        {/* Back Button */}
        <motion.button
          onClick={onBackToList}
          className={`flex items-center gap-2 mb-8 px-4 py-2 bg-white/80 backdrop-blur-sm border border-white/20 text-[#667eea] rounded-xl hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)] transition-all duration-300 font-medium ${
            isRTL ? "flex-row-reverse" : ""
          }`}
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("actions.backToList")}</span>
        </motion.button>

        {/* Header Card */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-[0_8px_25px_rgba(102,126,234,0.1)] border border-white/20 overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Header with gradient background */}
          <motion.div
            className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div
              className={`flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 ${
                isRTL ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1">
                <motion.h1
                  className="text-3xl lg:text-4xl font-bold text-white mb-4"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {firmName}
                </motion.h1>

                <motion.div
                  className="flex flex-wrap items-center gap-4 mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 ${statusInfo.bgColor} ${statusInfo.borderColor} ${statusInfo.textColor} bg-white/90`}
                  >
                    {statusInfo.icon}
                    <span className="font-semibold">{statusInfo.label}</span>
                  </div>

                  {createdDate && (
                    <div className="flex items-center gap-2 text-white/80">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {t("accountingFirms.registered")}: {createdDate}
                      </span>
                    </div>
                  )}
                </motion.div>

                {/* Rating */}
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex">{renderRatingStars(rating)}</div>
                  <span className="text-white font-medium bg-white/20 px-3 py-1 rounded-full">
                    {rating}/5
                  </span>
                </motion.div>
              </div>

              {/* Firm Image */}
              {image &&
                image !== "/uploads/profile-images/DefualtUserPicture.jpg" && (
                  <motion.div
                    className="flex-shrink-0"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <img
                      src={image}
                      alt={firmName}
                      className="h-32 w-auto object-contain rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm p-2"
                    />
                  </motion.div>
                )}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <StatCard
                icon={<Users className="w-6 h-6 text-blue-500" />}
                title={t("accountingFirms.firmSize")}
                value={firmSize}
                delay={0.9}
              />
              <StatCard
                icon={<Briefcase className="w-6 h-6 text-indigo-500" />}
                title={t("accountingFirms.industry")}
                value={industry}
                delay={1.0}
              />
              <StatCard
                icon={<FileText className="w-6 h-6 text-yellow-500" />}
                title={t("accountingFirms.regLabel")}
                value={commercialRegister || "N/A"}
                delay={1.1}
              />
              <StatCard
                icon={<Clock className="w-6 h-6 text-orange-500" />}
                title={t("accountingFirms.lastUpdated")}
                value={lastUpdated || "N/A"}
                delay={1.2}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Industry Information */}
            <ContentSection
              title={t("accountingFirms.specialization")}
              icon={<Award className="w-5 h-5" />}
              delay={0.5}
            >
              <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-[0_4px_15px_rgba(59,130,246,0.3)]">
                  {industry}
                </span>
              </div>
            </ContentSection>

            {/* Certification */}
            <ContentSection
              title={t("accountingFirms.certifications")}
              icon={<Award className="w-5 h-5" />}
              delay={0.6}
            >
              {certificationDetails ? (
                <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-green-700 font-medium leading-relaxed">
                        {certificationDetails}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 italic">
                    {t("accountingFirms.noCertifications")}
                  </p>
                </div>
              )}
            </ContentSection>
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            {/* Description */}
            <ContentSection
              title={t("accountingFirms.description")}
              icon={<FileText className="w-5 h-5" />}
              delay={0.7}
            >
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                {description ? (
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                    {description}
                  </p>
                ) : (
                  <div className="text-center py-4">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 italic">
                      {t("accountingFirms.noDescription")}
                    </p>
                  </div>
                )}
              </div>
            </ContentSection>

            {/* Services Section */}
            <ContentSection
              title={t("accountingFirms.services")}
              icon={<Briefcase className="w-5 h-5" />}
              delay={0.8}
            >
              {getServices(servicesOffered).length > 0 ? (
                <div className="space-y-3">
                  {getServices(servicesOffered).map((service, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl hover:shadow-md transition-all duration-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                          <Briefcase className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-blue-700">
                            {typeof service === "string"
                              ? service
                              : service.name || "Unknown Service"}
                          </div>
                          {service.description && (
                            <div className="text-sm text-blue-600 mt-1">
                              {service.description}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">
                    {t("accountingFirms.noServices")}
                  </p>
                </div>
              )}
            </ContentSection>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Content Section Component
const ContentSection = ({ title, icon, children, delay }) => (
  <motion.div
    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-[0_8px_25px_rgba(102,126,234,0.1)] border border-white/20 overflow-hidden"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ shadow: "0 12px 35px rgba(102,126,234,0.15)" }}
  >
    <motion.div
      className="p-6 border-b border-slate-200"
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#667eea]/10 flex items-center justify-center text-[#667eea]">
          {icon}
        </div>
        {title}
      </h2>
    </motion.div>
    <div className="p-6">{children}</div>
  </motion.div>
);

// Stat Card Component
const StatCard = ({ icon, title, value, delay }) => (
  <motion.div
    className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -2, scale: 1.02 }}
  >
    <div className="mb-3">{icon}</div>
    <span className="text-sm font-semibold text-slate-900 text-center mb-1">
      {value}
    </span>
    <span className="text-xs text-slate-500 text-center">{title}</span>
  </motion.div>
);

export default AccountingFirmDetails;
