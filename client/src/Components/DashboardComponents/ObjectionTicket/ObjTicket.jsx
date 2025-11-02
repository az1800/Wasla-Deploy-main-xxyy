// // import { Search } from "lucide-react";
// // import { useState, useEffect } from "react";
// // import axios from "axios";

// // // Configure axios with base URL
// // axios.defaults.baseURL = "https://wasla-deploy.onrender.com";

// // function ObjTicket() {
// //   const [tickets, setTickets] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [searchQuery, setSearchQuery] = useState("");

// //   useEffect(() => {
// //     fetchTickets();
// //   }, []);

// //   const fetchTickets = async () => {
// //     try {
// //       const response = await axios.get("/api/admin/objection-tickets", {
// //         withCredentials: true,
// //       });
// //       setTickets(response.data.data || []);
// //       setLoading(false);
// //     } catch (err) {
// //       console.error("Error fetching tickets:", err);
// //       setError("Failed to fetch tickets");
// //       setLoading(false);
// //     }
// //   };

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     const filtered = tickets.filter(
// //       (ticket) =>
// //         ticket.issueTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //         ticket.issueDescription
// //           .toLowerCase()
// //           .includes(searchQuery.toLowerCase())
// //     );
// //     setTickets(filtered);
// //   };

// //   if (loading)
// //     return (
// //       <div className="flex-1 flex items-center justify-center">
// //         <div className="text-slate-600">Loading tickets...</div>
// //       </div>
// //     );

// //   if (error)
// //     return (
// //       <div className="flex-1 flex items-center justify-center">
// //         <div className="text-red-600">{error}</div>
// //       </div>
// //     );

// //   return (
// //     <main className="flex-1 overflow-y-auto h-full ">
// //       <div className="mx-auto max-w-4xl p-6 md:p-8 lg:p-10">
// //         <div className="mb-4">
// //           <span className="mb-2 inline-block rounded-full bg-apple-blueMedium px-3 py-1 text-xs font-medium text-apple-text">
// //             Tickets Dashboard
// //           </span>
// //           <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-3xl">
// //             Current Tickets
// //           </h1>
// //           <p className="mt-2 text-slate-600">
// //             Overview of reported issues and service-related tickets
// //           </p>
// //         </div>
// //         {/* </div> */}

// //         <div className="w-full">
// //           <form className="lg:block mb-[2rem]" onSubmit={handleSearch}>
// //             <div className="relative">
// //               <input
// //                 className="w-[99%] py-3 px-2 pl-10 rounded-full border text-sm text-black"
// //                 placeholder="Search for a ticket"
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //               />
// //               <button
// //                 className="absolute top-1.5 right-3 flex items-center rounded-full bg-[rgba(91,184,255,1)] py-2.5 px-4 border border-transparent text-center text-sm text-white shadow-sm hover:shadow focus:bg-slate-700"
// //                 type="submit"
// //               >
// //                 <Search className="mr-2 w-4 h-4 text-white" />
// //                 Search
// //               </button>
// //             </div>
// //           </form>
// //         </div>

// //         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
// //           {tickets.map((ticket) => (
// //             <div
// //               key={ticket.id}
// //               className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
// //             >
// //               <div className="p-6">
// //                 <div className="flex justify-between items-center mb-2">
// //                   <h3 className="text-sm font-semibold text-slate-900">
// //                     {ticket.ticketDetails.issueTitle}
// //                   </h3>
// //                   <span className="text-xs text-slate-500">
// //                     {new Date(
// //                       ticket.timestamps.submittedAt
// //                     ).toLocaleDateString()}
// //                   </span>
// //                 </div>

// //                 <div className="mb-3">
// //                   <span
// //                     className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${
// //                       ticket.ticketDetails.status === "pending"
// //                         ? "bg-orange-100 text-orange-800"
// //                         : ticket.ticketDetails.status === "under-review"
// //                         ? "bg-yellow-100 text-yellow-800"
// //                         : "bg-green-100 text-green-800"
// //                     }`}
// //                   >
// //                     {ticket.ticketDetails.status}
// //                   </span>
// //                 </div>

// //                 <p className="text-sm text-slate-600 line-clamp-3 mb-3 leading-relaxed">
// //                   {ticket.issue.description}
// //                 </p>

// //                 <div className="text-xs text-slate-500 mb-2">
// //                   <div>
// //                     From:{" "}
// //                     <span className="font-medium text-slate-700">
// //                       {ticket.ticketDetails.sender?.name || "N/A"}
// //                     </span>
// //                   </div>
// //                   <div>
// //                     To:{" "}
// //                     <span className="font-medium text-slate-700">
// //                       {ticket.ticketDetails.receiver?.name || "N/A"}
// //                     </span>
// //                   </div>
// //                 </div>

// //                 <div className="text-xs text-slate-500 mb-3">
// //                   {ticket.ticketDetails.service && (
// //                     <div>
// //                       Service:{" "}
// //                       <span className="text-slate-700">
// //                         {ticket.ticketDetails.service.serviceName}
// //                       </span>
// //                     </div>
// //                   )}
// //                   {ticket.ticketDetails.service?.price && (
// //                     <div>
// //                       Budget:{" "}
// //                       <span className="text-slate-700">
// //                         ${ticket.ticketDetails.service.price}
// //                       </span>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {ticket.issue.attachments?.length > 0 && (
// //                   <div className="text-xs text-blue-600 underline mb-3">
// //                     {ticket.issue.attachments.length} Attachment
// //                     {ticket.issue.attachments.length > 1 ? "s" : ""}
// //                   </div>
// //                 )}

// //                 {ticket.issue.resolution && (
// //                   <div className="bg-green-50 text-green-800 text-xs p-2 rounded-md mb-3">
// //                     <strong>Resolution:</strong> {ticket.issue.resolution}
// //                   </div>
// //                 )}

// //                 <div className="mt-4 flex justify-end space-x-3">
// //                   <button className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-apple-blue border border-apple-blue shadow-sm hover:bg-gray-50">
// //                     Respond
// //                   </button>
// //                   <button className="inline-flex items-center justify-center rounded-md bg-apple-blue px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-apple-blue/90">
// //                     View Details
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </main>
// //   );
// // }

// // export default ObjTicket;

// import { Search } from "lucide-react";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import strings from "../../../Languages/localization";
// import LanguageSwitcher from "../LanguageSwitcher";

// // Configure axios with base URL
// axios.defaults.baseURL = "https://wasla-deploy.onrender.com";

// function ObjTicket() {
//   const navigate = useNavigate();
//   const [tickets, setTickets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [originalTickets, setOriginalTickets] = useState([]);
//   const [currentLanguage, setCurrentLanguage] = useState("en");

//   useEffect(() => {
//     fetchTickets();

//     // Set initial language
//     const storedLanguage = localStorage.getItem("language") || "en";
//     setCurrentLanguage(storedLanguage);
//     strings.setLanguage(storedLanguage);

//     // Listen for language change events
//     const handleLanguageChange = () => {
//       setCurrentLanguage(localStorage.getItem("language") || "en");
//     };

//     window.addEventListener("languageChanged", handleLanguageChange);

//     // Cleanup listener on component unmount
//     return () => {
//       window.removeEventListener("languageChanged", handleLanguageChange);
//     };
//   }, []);

//   const fetchTickets = async () => {
//     try {
//       const response = await axios.get("/api/admin/objection-tickets", {
//         withCredentials: true,
//       });
//       const fetchedTickets = response.data.data || [];
//       console.log("Fetched tickets:", fetchedTickets); // Debug line to see ticket structure
//       setTickets(fetchedTickets);
//       setOriginalTickets(fetchedTickets);
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching tickets:", err);
//       setError(strings.tickets?.fetchError || "Failed to fetch tickets");
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (!searchQuery.trim()) {
//       // If search is empty, reset to original tickets
//       setTickets(originalTickets);
//       return;
//     }

//     const filtered = originalTickets.filter(
//       (ticket) =>
//         ticket.issueTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         ticket.ticketDetails?.issueTitle
//           ?.toLowerCase()
//           .includes(searchQuery.toLowerCase()) ||
//         ticket.issueDescription
//           ?.toLowerCase()
//           .includes(searchQuery.toLowerCase()) ||
//         ticket.issue?.description
//           ?.toLowerCase()
//           .includes(searchQuery.toLowerCase())
//     );
//     setTickets(filtered);
//   };

//   // Navigate to ticket details page with the correct ID
//   const navigateToDetails = (ticket) => {
//     console.log("Navigating to ticket:", ticket);

//     // Get the ID from the appropriate location in the data structure
//     const ticketId = ticket.id || ticket._id;

//     // Make sure to use the correct route path - adjust this to match your router configuration
//     // If your component is nested under /admin, use:
//     navigate(`/admin/objection-tickets/${ticketId}`);

//     // If it's at the root level, use:
//     // navigate(`/objection-tickets/${ticketId}`);
//   };

//   // Helper to get status class
//   const getStatusClass = (status) => {
//     switch (status) {
//       case "pending":
//         return "bg-orange-100 text-orange-800";
//       case "under-review":
//         return "bg-yellow-100 text-yellow-800";
//       case "resolved":
//         return "bg-green-100 text-green-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   if (loading)
//     return (
//       <div className="flex-1 flex items-center justify-center">
//         <div className="text-slate-600">
//           {strings.tickets?.loading || "Loading tickets..."}
//         </div>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="flex-1 flex items-center justify-center">
//         <div className="text-red-600">{error}</div>
//       </div>
//     );

//   // Determine text direction based on language
//   const isRTL = currentLanguage === "ar";
//   const directionClass = isRTL ? "rtl" : "ltr";

//   return (
//     <main className={`flex-1 overflow-y-auto h-full ${directionClass}`}>
//       <div className="mx-auto max-w-4xl p-6 md:p-8 lg:p-10">
//         {/* Language Switcher */}
//         {/* <LanguageSwitcher /> */}

//         <div className="mb-4">
//           <span className="mb-2 inline-block rounded-full bg-apple-blueMedium px-3 py-1 text-xs font-medium text-apple-text">
//             {strings.tickets?.dashboard || "Tickets Dashboard"}
//           </span>
//           <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-3xl">
//             {strings.tickets?.current || "Current Tickets"}
//           </h1>
//           <p className="mt-2 text-slate-600">
//             {strings.tickets?.overview ||
//               "Overview of reported issues and service-related tickets"}
//           </p>
//         </div>

//         <div className="w-full">
//           <form className="lg:block mb-[2rem]" onSubmit={handleSearch}>
//             <div className="relative">
//               <input
//                 className={`w-[99%] py-3 px-2 ${
//                   isRTL ? "pr-10" : "pl-10"
//                 } rounded-full border text-sm text-black`}
//                 placeholder={
//                   strings.search?.placeholder || "Search for a ticket"
//                 }
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//               <button
//                 className={`absolute top-1.5 ${
//                   isRTL ? "left-3" : "right-3"
//                 } flex items-center rounded-full bg-[rgba(91,184,255,1)] py-2.5 px-4 border border-transparent text-center text-sm text-white shadow-sm hover:shadow focus:bg-slate-700`}
//                 type="submit"
//               >
//                 <Search
//                   className={`${isRTL ? "ml-2" : "mr-2"} w-4 h-4 text-white`}
//                 />
//                 {strings.search?.button || "Search"}
//               </button>
//             </div>
//           </form>
//         </div>

//         {tickets.length === 0 ? (
//           <div className="text-center p-8 text-slate-600">
//             {strings.tickets?.noTicketsFound || "No tickets found"}
//           </div>
//         ) : (
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
//             {tickets.map((ticket, index) => (
//               <div
//                 key={ticket.id || ticket._id || index}
//                 className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
//               >
//                 <div className="p-6">
//                   <div className="flex justify-between items-center mb-2">
//                     <h3 className="text-sm font-semibold text-slate-900">
//                       {ticket.issueTitle ||
//                         ticket.ticketDetails?.issueTitle ||
//                         "Unknown Issue"}
//                     </h3>
//                     <span className="text-xs text-slate-500">
//                       {new Date(
//                         ticket.timestamp ||
//                           ticket.timestamps?.submittedAt ||
//                           new Date()
//                       ).toLocaleDateString(currentLanguage)}
//                     </span>
//                   </div>
//                   <div className="mb-3">
//                     <span
//                       className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusClass(
//                         ticket.status || ticket.ticketDetails?.status
//                       )}`}
//                     >
//                       {strings.status?.[
//                         ticket.status || ticket.ticketDetails?.status
//                       ] ||
//                         ticket.status ||
//                         ticket.ticketDetails?.status ||
//                         "Unknown Status"}
//                     </span>
//                   </div>
//                   <p className="text-sm text-slate-600 line-clamp-3 mb-3 leading-relaxed">
//                     {ticket.issueDescription ||
//                       ticket.issue?.description ||
//                       "No description available"}
//                   </p>
//                   <div className="text-xs text-slate-500 mb-2">
//                     <div>
//                       {strings.tickets?.from || "From"}
//                       {": "}
//                       <span className="font-medium text-slate-700">
//                         {ticket.sender?.name ||
//                           ticket.ticketDetails?.sender?.name ||
//                           "N/A"}
//                       </span>
//                     </div>
//                     <div>
//                       {strings.tickets?.to || "To"}
//                       {": "}
//                       <span className="font-medium text-slate-700">
//                         {ticket.receiver?.name ||
//                           ticket.ticketDetails?.receiver?.name ||
//                           "N/A"}
//                       </span>
//                     </div>
//                   </div>
//                   <div className="text-xs text-slate-500 mb-3">
//                     {(ticket.service || ticket.ticketDetails?.service) && (
//                       <div>
//                         {strings.tickets?.service || "Service"}
//                         {": "}
//                         <span className="text-slate-700">
//                           {(ticket.service && ticket.service.serviceName) ||
//                             (ticket.ticketDetails?.service &&
//                               ticket.ticketDetails.service.serviceName) ||
//                             "N/A"}
//                         </span>
//                       </div>
//                     )}
//                     {(ticket.budget ||
//                       ticket.ticketDetails?.service?.price) && (
//                       <div>
//                         {strings.tickets?.budget || "Budget"}
//                         {": "}
//                         <span className="text-slate-700">
//                           $
//                           {ticket.budget ||
//                             ticket.ticketDetails?.service?.price}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                   {(ticket.attachments?.length > 0 ||
//                     ticket.issue?.attachments?.length > 0) && (
//                     <div className="text-xs text-blue-600 underline mb-3">
//                       {ticket.attachments?.length ||
//                         ticket.issue?.attachments?.length}{" "}
//                       {strings.tickets?.attachment || "Attachment"}
//                       {ticket.attachments?.length > 1 ||
//                       ticket.issue?.attachments?.length > 1
//                         ? strings.tickets?.attachmentPlural || "s"
//                         : ""}
//                     </div>
//                   )}
//                   {(ticket.resolution || ticket.issue?.resolution) && (
//                     <div className="bg-green-50 text-green-800 text-xs p-2 rounded-md mb-3">
//                       <strong>
//                         {strings.tickets?.resolution || "Resolution"}:
//                       </strong>{" "}
//                       {ticket.resolution || ticket.issue?.resolution}
//                     </div>
//                   )}
//                   <div className="mt-4 flex justify-end space-x-3">
//                     <button className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-apple-blue border border-apple-blue shadow-sm hover:bg-gray-50">
//                       {strings.actions?.respond || "Respond"}
//                     </button>
//                     <button
//                       onClick={() => navigateToDetails(ticket)}
//                       className="inline-flex items-center justify-center rounded-md bg-apple-blue px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-apple-blue/90"
//                     >
//                       {strings.actions?.viewDetails || "View Details"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }

// export default ObjTicket;
import {
  Search,
  FileText,
  AlertTriangle,
  Clock,
  Check,
  User,
  Calendar,
  DollarSign,
  ArrowRight,
  Eye,
  MessageSquare,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

// Configure axios with base URL
axios.defaults.baseURL = "https://wasla-deploy.onrender.com";

function ObjTicket() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [originalTickets, setOriginalTickets] = useState([]);

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await axios.get("/api/admin/objection-tickets", {
        withCredentials: true,
      });
      const fetchedTickets = response.data.data || [];
      console.log("Fetched tickets:", fetchedTickets);
      setTickets(fetchedTickets);
      setOriginalTickets(fetchedTickets);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching tickets:", err);
      setError(t("tickets.fetchError"));
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setTickets(originalTickets);
      return;
    }

    const filtered = originalTickets.filter(
      (ticket) =>
        ticket.issueTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.ticketDetails?.issueTitle
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        ticket.issueDescription
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        ticket.issue?.description
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase())
    );
    setTickets(filtered);
  };

  const navigateToDetails = (ticket) => {
    console.log("Navigating to ticket:", ticket);
    const ticketId = ticket.id || ticket._id;
    navigate(`/admin/objection-tickets/${ticketId}`);
  };

  // Helper to get status info with icons and colors
  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          bgColor: "bg-orange-50",
          textColor: "text-orange-700",
          borderColor: "border-orange-200",
          label: t("status.pending"),
        };
      case "under-review":
        return {
          icon: <Clock className="w-4 h-4" />,
          bgColor: "bg-yellow-50",
          textColor: "text-yellow-700",
          borderColor: "border-yellow-200",
          label: t("status.under-review"),
        };
      case "resolved":
        return {
          icon: <Check className="w-4 h-4" />,
          bgColor: "bg-green-50",
          textColor: "text-green-700",
          borderColor: "border-green-200",
          label: t("status.resolved"),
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
            {t("tickets.loading")}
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
              <FileText className="w-4 h-4" />
              {t("tickets.dashboard")}
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-4xl font-bold tracking-tight text-slate-900 mb-3"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t("tickets.current")}
          </motion.h1>

          <motion.p
            className="text-lg text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t("tickets.overview")}
          </motion.p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <form onSubmit={handleSearch}>
            <div className="relative w-full">
              <input
                className={`w-full h-14 ${
                  isRTL ? "pr-6 pl-16" : "pl-6 pr-16"
                } rounded-2xl border-0 bg-white/80 backdrop-blur-sm text-slate-900 placeholder-slate-500 shadow-[0_8px_25px_rgba(102,126,234,0.1)] focus:bg-white focus:shadow-[0_12px_35px_rgba(102,126,234,0.15)] focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 transition-all duration-300`}
                placeholder={t("search.placeholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
        </motion.div>

        {/* Tickets Grid */}
        <AnimatePresence mode="wait">
          {tickets.length === 0 ? (
            <motion.div
              key="no-tickets"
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
                <FileText className="w-8 h-8 text-slate-500" />
              </motion.div>
              <motion.p
                className="text-slate-600 text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {t("tickets.noTicketsFound")}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="tickets-grid"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {tickets.map((ticket, index) => (
                <TicketCard
                  key={ticket.id || ticket._id || index}
                  ticket={ticket}
                  onViewDetails={() => navigateToDetails(ticket)}
                  getStatusInfo={getStatusInfo}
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
}

// Ticket Card Component
const TicketCard = ({ ticket, onViewDetails, getStatusInfo, isRTL, index }) => {
  const { t } = useTranslation();

  const status = ticket.status || ticket.ticketDetails?.status;
  const statusInfo = getStatusInfo(status);

  const title =
    ticket.issueTitle || ticket.ticketDetails?.issueTitle || "Unknown Issue";
  const description =
    ticket.issueDescription ||
    ticket.issue?.description ||
    "No description available";
  const timestamp =
    ticket.timestamp || ticket.timestamps?.submittedAt || new Date();
  const senderName =
    ticket.sender?.name || ticket.ticketDetails?.sender?.name || "N/A";
  const receiverName =
    ticket.receiver?.name || ticket.ticketDetails?.receiver?.name || "N/A";
  const serviceName =
    (ticket.service && ticket.service.serviceName) ||
    (ticket.ticketDetails?.service &&
      ticket.ticketDetails.service.serviceName) ||
    null;
  const budget = ticket.budget || ticket.ticketDetails?.service?.price || null;
  const attachmentsCount =
    ticket.attachments?.length || ticket.issue?.attachments?.length || 0;
  const resolution = ticket.resolution || ticket.issue?.resolution;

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
        <div className="flex justify-between items-start">
          <motion.h3
            className="text-white font-semibold text-lg leading-tight flex-1 mr-4"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {title}
          </motion.h3>
          <motion.div
            className="flex items-center gap-2 text-white/80 text-sm"
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Calendar className="w-4 h-4" />
            <span>{new Date(timestamp).toLocaleDateString()}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="p-6">
        {/* Status Badge */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium border ${statusInfo.bgColor} ${statusInfo.textColor} ${statusInfo.borderColor}`}
          >
            {statusInfo.icon}
            {statusInfo.label}
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {description}
        </motion.p>

        {/* Details Grid */}
        <motion.div
          className="space-y-3 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <DetailRow
            icon={<User className="w-4 h-4" />}
            label={t("tickets.from")}
            value={senderName}
          />
          <DetailRow
            icon={<ArrowRight className="w-4 h-4" />}
            label={t("tickets.to")}
            value={receiverName}
          />

          {serviceName && (
            <DetailRow
              icon={<FileText className="w-4 h-4" />}
              label={t("tickets.service")}
              value={serviceName}
            />
          )}

          {budget && (
            <DetailRow
              icon={<DollarSign className="w-4 h-4" />}
              label={t("tickets.budget")}
              value={`$${budget}`}
            />
          )}
        </motion.div>

        {/* Attachments */}
        {attachmentsCount > 0 && (
          <motion.div
            className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-200"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center gap-2 text-blue-700 text-sm">
              <FileText className="w-4 h-4" />
              <span>
                {attachmentsCount} {t("tickets.attachment")}
                {attachmentsCount > 1 ? "s" : ""}
              </span>
            </div>
          </motion.div>
        )}

        {/* Resolution */}
        {resolution && (
          <motion.div
            className="mb-4 p-3 bg-green-50 rounded-xl border border-green-200"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="text-green-700 text-sm">
              <div className="flex items-center gap-2 font-medium mb-1">
                <Check className="w-4 h-4" />
                {t("tickets.resolution")}:
              </div>
              <p className="text-green-600 line-clamp-2">{resolution}</p>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#667eea] text-[#667eea] rounded-xl font-medium hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">{t("actions.respond")}</span>
          </motion.button>

          <motion.button
            onClick={onViewDetails}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] transition-all duration-200"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">{t("actions.viewDetails")}</span>
          </motion.button>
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
      <span className="text-slate-900 font-medium ml-1">{value}</span>
    </div>
  </div>
);

export default ObjTicket;
