// import { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import strings from "../../../Languages/localization";
// import LanguageSwitcher from "../LanguageSwitcher";
// import {
//   ArrowLeft,
//   FileText,
//   Check,
//   Clock,
//   AlertTriangle,
//   User,
//   ChevronDown,
// } from "lucide-react";

// // Configure axios with base URL
// axios.defaults.baseURL = "https://wasla-deploy.onrender.com";

// function ObjectionTicketDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [ticket, setTicket] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentLanguage, setCurrentLanguage] = useState("en");
//   const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
//   const [updatingStatus, setUpdatingStatus] = useState(false);
//   const [statusUpdateSuccess, setStatusUpdateSuccess] = useState(false);
//   const [statusUpdateError, setStatusUpdateError] = useState(null);

//   // Reference to the dropdown for outside click handling
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     fetchTicketDetails();

//     // Set initial language
//     const storedLanguage = localStorage.getItem("language") || "en";
//     setCurrentLanguage(storedLanguage);
//     strings.setLanguage(storedLanguage);

//     // Listen for language change events
//     const handleLanguageChange = () => {
//       setCurrentLanguage(localStorage.getItem("language") || "en");
//     };

//     // Listen for clicks outside the dropdown to close it
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setStatusDropdownOpen(false);
//       }
//     };

//     window.addEventListener("languageChanged", handleLanguageChange);
//     document.addEventListener("mousedown", handleClickOutside);

//     // Cleanup listeners on component unmount
//     return () => {
//       window.removeEventListener("languageChanged", handleLanguageChange);
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [id]);

//   const fetchTicketDetails = async () => {
//     try {
//       setLoading(true);
//       console.log("Fetching ticket with ID:", id); // Debug log

//       const response = await axios.get(`/api/admin/objection-tickets/${id}`, {
//         withCredentials: true, // Fixed: was "Credentials: true"
//       });

//       console.log("Response:", response.data); // Debug log
//       setTicket(response.data.data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching ticket details:", err);

//       // Fallback to getting all tickets
//       try {
//         const allTicketsResponse = await axios.get(
//           "/api/admin/objection-tickets",
//           {
//             withCredentials: true,
//           }
//         );

//         const tickets = allTicketsResponse.data.data || [];
//         const foundTicket = tickets.find(
//           (ticket) => ticket.id === id || ticket._id === id
//         );

//         if (foundTicket) {
//           setTicket(foundTicket);
//         } else {
//           setError(strings.tickets?.notFound || "Ticket not found");
//         }
//       } catch (fallbackErr) {
//         setError(
//           strings.tickets?.fetchDetailError || "Failed to fetch ticket details"
//         );
//       }
//       setLoading(false);
//     }
//   };
//   // Handler for updating ticket status
//   const updateTicketStatus = async (event) => {
//     const newStatus = event.target.value;
//     if (newStatus === ticketData.status) return;

//     try {
//       setUpdatingStatus(true);
//       setStatusUpdateError(null);
//       setStatusUpdateSuccess(false);

//       const response = await axios.patch(
//         `/api/admin/objection-tickets/${id}/status`,
//         { status: newStatus },
//         { withCredentials: true }
//       );

//       // Update the local ticket data with new status
//       setTicket((prevTicket) => {
//         if (prevTicket.ticketDetails) {
//           return {
//             ...prevTicket,
//             ticketDetails: {
//               ...prevTicket.ticketDetails,
//               status: newStatus,
//             },
//           };
//         } else {
//           return {
//             ...prevTicket,
//             status: newStatus,
//           };
//         }
//       });

//       setStatusUpdateSuccess(true);

//       // Clear success message after 3 seconds
//       setTimeout(() => {
//         setStatusUpdateSuccess(false);
//       }, 3000);
//     } catch (error) {
//       console.error("Error updating ticket status:", error);
//       setStatusUpdateError(
//         strings.tickets?.updateStatusError || "Failed to update ticket status"
//       );
//     } finally {
//       setUpdatingStatus(false);
//     }
//   };

//   // Helper to get status icon and color
//   const getStatusInfo = (status) => {
//     switch (status) {
//       case "pending":
//         return {
//           icon: <AlertTriangle className="w-5 h-5" />,
//           color: "text-orange-500",
//           bgColor: "bg-orange-100",
//           label: strings.status?.pending || "Pending",
//         };
//       case "under-review":
//         return {
//           icon: <Clock className="w-5 h-5" />,
//           color: "text-yellow-500",
//           bgColor: "bg-yellow-100",
//           label: strings.status?.["under-review"] || "Under Review",
//         };
//       case "resolved":
//         return {
//           icon: <Check className="w-5 h-5" />,
//           color: "text-green-500",
//           bgColor: "bg-green-100",
//           label: strings.status?.resolved || "Resolved",
//         };
//       default:
//         return {
//           icon: <Clock className="w-5 h-5" />,
//           color: "text-gray-500",
//           bgColor: "bg-gray-100",
//           label: status,
//         };
//     }
//   };

//   // Handler for back navigation
//   const handleBackNavigation = () => {
//     // Adjust the path based on your application's route structure
//     navigate("/AdminPage");
//   };

//   if (loading) {
//     return (
//       <div className="flex-1 flex items-center justify-center h-screen">
//         <div className="text-slate-600">
//           {strings.tickets?.loading || "Loading ticket details..."}
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex-1 flex flex-col items-center justify-center h-screen">
//         <div className="text-red-600 mb-4">{error}</div>
//         <button
//           onClick={handleBackNavigation}
//           className="flex items-center text-apple-blue hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" />
//           {strings.actions?.backToTickets || "Back to tickets"}
//         </button>
//       </div>
//     );
//   }

//   // Determine text direction based on language
//   const isRTL = currentLanguage === "ar";
//   const directionClass = isRTL ? "rtl" : "ltr";

//   if (!ticket) {
//     return (
//       <div className="flex-1 flex flex-col items-center justify-center h-screen">
//         <div className="text-slate-600 mb-4">
//           {strings.tickets?.notFound || "Ticket not found"}
//         </div>
//         <button
//           onClick={handleBackNavigation}
//           className="flex items-center text-apple-blue hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4 mr-1" />
//           {strings.actions?.backToTickets || "Back to tickets"}
//         </button>
//       </div>
//     );
//   }

//   // Extract the status info
//   const statusInfo = getStatusInfo(
//     ticket.status || ticket.ticketDetails?.status
//   );

//   // Determine structure based on API response shape
//   const ticketData = {
//     id: ticket._id || ticket.id,
//     title: ticket.issueTitle || ticket.ticketDetails?.issueTitle,
//     customTitle: ticket.customIssueTitle,
//     status: ticket.status || ticket.ticketDetails?.status,
//     timestamp: ticket.timestamp || ticket.timestamps?.submittedAt || new Date(),
//     description: ticket.issueDescription || ticket.issue?.description,
//     originalDescription: ticket.originalDescription,
//     resolution: ticket.resolution || ticket.issue?.resolution,
//     attachments: ticket.attachments || ticket.issue?.attachments || [],
//     client: ticket.clientID || ticket.client,
//     sender: ticket.sender || ticket.ticketDetails?.sender,
//     receiver: ticket.receiver || ticket.ticketDetails?.receiver,
//     service: ticket.service || ticket.ticketDetails?.service,
//     budget: ticket.budget || ticket.ticketDetails?.service?.price,
//   };

//   return (
//     <main className={`flex-1 overflow-y-auto h-full ${directionClass}`}>
//       <div className="mx-auto max-w-4xl p-6 md:p-8 lg:p-10">
//         {/* Language Switcher */}
//         {/* <LanguageSwitcher /> */}

//         {/* Back button */}
//         <button
//           onClick={handleBackNavigation}
//           className={`flex items-center text-apple-blue hover:underline mb-6 ${
//             isRTL ? "flex-row-reverse" : ""
//           }`}
//         >
//           <ArrowLeft className={`w-4 h-4 ${isRTL ? "ml-1" : "mr-1"}`} />
//           {strings.actions?.backToTickets || "Back to tickets"}
//         </button>

//         {/* Ticket title and metadata */}
//         <div className="bg-white rounded-lg shadow-md overflow-hidden">
//           <div className="border-b border-gray-200 p-6">
//             <div className="flex justify-between items-start flex-wrap gap-4">
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-900">
//                   {ticketData.title}
//                   {ticketData.customTitle && `: ${ticketData.customTitle}`}
//                 </h1>
//                 <div className="mt-2 flex items-center">
//                   <span
//                     className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${statusInfo.bgColor} ${statusInfo.color}`}
//                   >
//                     {statusInfo.icon}
//                     <span className="ml-1">{statusInfo.label}</span>
//                   </span>
//                   <span className="mx-2 text-slate-400">•</span>
//                   <span className="text-sm text-slate-500">
//                     {strings.tickets?.ticketId || "Ticket ID"}: #
//                     {String(ticketData.id)?.substring(0, 8) || "Unknown"}
//                   </span>
//                 </div>
//               </div>
//               <div className="text-sm text-slate-500">
//                 {strings.tickets?.submitted || "Submitted"}:{" "}
//                 {new Date(ticketData.timestamp).toLocaleDateString(
//                   currentLanguage,
//                   {
//                     year: "numeric",
//                     month: "long",
//                     day: "numeric",
//                     hour: "2-digit",
//                     minute: "2-digit",
//                   }
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Status update success message */}
//           {statusUpdateSuccess && (
//             <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4 mx-6 mt-6">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <Check className="h-5 w-5 text-green-500" />
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-green-700">
//                     {strings.tickets?.statusUpdateSuccess ||
//                       "Ticket status updated successfully!"}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Status update error message */}
//           {statusUpdateError && (
//             <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 mx-6 mt-6">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <AlertTriangle className="h-5 w-5 text-red-500" />
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-red-700">{statusUpdateError}</p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Ticket details */}
//           <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="col-span-2">
//               {/* Issue description */}
//               <div className="mb-8">
//                 <h2 className="text-lg font-semibold mb-2 text-slate-900">
//                   {strings.tickets?.issueDescription || "Issue Description"}
//                 </h2>
//                 <div className="p-4 bg-gray-50 rounded-lg text-slate-700">
//                   {ticketData.description || (
//                     <span className="text-slate-400 italic">
//                       {strings.tickets?.noDescription ||
//                         "No description provided"}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* Original service description */}
//               {ticketData.originalDescription && (
//                 <div className="mb-8">
//                   <h2 className="text-lg font-semibold mb-2 text-slate-900">
//                     {strings.tickets?.originalRequest ||
//                       "Original Request Description"}
//                   </h2>
//                   <div className="p-4 bg-gray-50 rounded-lg text-slate-700">
//                     {ticketData.originalDescription}
//                   </div>
//                 </div>
//               )}

//               {/* Resolution */}
//               <div className="mb-8">
//                 <h2 className="text-lg font-semibold mb-2 text-slate-900">
//                   {strings.tickets?.resolution || "Resolution"}
//                 </h2>
//                 <div className="p-4 bg-gray-50 rounded-lg text-slate-700">
//                   {ticketData.resolution ? (
//                     ticketData.resolution
//                   ) : (
//                     <span className="text-slate-400 italic">
//                       {strings.tickets?.noResolution || "No resolution yet"}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* Attachments */}
//               {ticketData.attachments && ticketData.attachments.length > 0 && (
//                 <div className="mb-8">
//                   <h2 className="text-lg font-semibold mb-2 text-slate-900">
//                     {strings.tickets?.attachments || "Attachments"}
//                   </h2>
//                   <ul className="space-y-2">
//                     {ticketData.attachments.map((attachment, index) => (
//                       <li key={index}>
//                         <a
//                           href={attachment}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex items-center p-2 border rounded-md hover:bg-gray-50 text-apple-blue"
//                         >
//                           <FileText className="w-4 h-4 mr-2" />
//                           {typeof attachment === "string"
//                             ? attachment.split("/").pop()
//                             : `Attachment ${index + 1}`}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>

//             {/* Sidebar with metadata */}
//             <div className="col-span-1">
//               <div className="bg-gray-50 p-4 rounded-lg">
//                 <h2 className="text-lg font-semibold mb-4 text-slate-900">
//                   {strings.tickets?.details || "Ticket Details"}
//                 </h2>

//                 {/* Client */}
//                 <div className="mb-4">
//                   <h3 className="text-sm font-medium text-slate-500 mb-1">
//                     {strings.tickets?.client || "Client"}
//                   </h3>
//                   <div className="flex items-center text-slate-900">
//                     <User className="w-4 h-4 mr-1 text-slate-400" />
//                     <span>{ticketData.client?.name || "N/A"}</span>
//                   </div>
//                 </div>

//                 {/* From/To (Sender/Receiver) */}
//                 <div className="mb-4">
//                   <h3 className="text-sm font-medium text-slate-500 mb-1">
//                     {strings.tickets?.from || "From"}
//                   </h3>
//                   <div className="text-slate-900">
//                     {ticketData.sender?.name || "N/A"}
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <h3 className="text-sm font-medium text-slate-500 mb-1">
//                     {strings.tickets?.to || "To"}
//                   </h3>
//                   <div className="text-slate-900">
//                     {ticketData.receiver?.name || "N/A"}
//                   </div>
//                 </div>

//                 {/* Service */}
//                 {ticketData.service && (
//                   <div className="mb-4">
//                     <h3 className="text-sm font-medium text-slate-500 mb-1">
//                       {strings.tickets?.service || "Service"}
//                     </h3>
//                     <div className="text-slate-900">
//                       {ticketData.service.serviceName || "N/A"}
//                     </div>
//                   </div>
//                 )}

//                 {/* Budget */}
//                 {ticketData.budget && (
//                   <div className="mb-4">
//                     <h3 className="text-sm font-medium text-slate-500 mb-1">
//                       {strings.tickets?.budget || "Budget"}
//                     </h3>
//                     <div className="text-slate-900">${ticketData.budget}</div>
//                   </div>
//                 )}
//               </div>

//               {/* Action buttons */}
//               <div className="mt-6 space-y-2">
//                 {/* Status update with enhanced styling */}
//                 <div className="relative">
//                   <div className="relative">
//                     <select
//                       value={ticketData.status}
//                       onChange={updateTicketStatus}
//                       disabled={updatingStatus}
//                       className="w-full rounded-md py-2.5 px-4 font-medium shadow-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200 bg-blue-500 text-white"
//                       style={{
//                         backgroundImage:
//                           "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
//                         backgroundRepeat: "no-repeat",
//                         backgroundPosition: "right 1rem center",
//                         backgroundSize: "1em 1em",
//                         paddingRight: "3rem",
//                       }}
//                     >
//                       <option value="" disabled>
//                         {updatingStatus ? "Updating..." : "Update Status"}
//                       </option>
//                       <option value="pending">Pending</option>
//                       <option value="under-review">Under Review</option>
//                       <option value="resolved">Resolved</option>
//                     </select>
//                     <div className="absolute inset-y-0 right-0 flex items-center pr-8 pointer-events-none">
//                       {updatingStatus && (
//                         <svg
//                           className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
//                           xmlns="http://www.w3.org/2000/svg"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                         >
//                           <circle
//                             className="opacity-25"
//                             cx="12"
//                             cy="12"
//                             r="10"
//                             stroke="currentColor"
//                             strokeWidth="4"
//                           ></circle>
//                           <path
//                             className="opacity-75"
//                             fill="currentColor"
//                             d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                           ></path>
//                         </svg>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Respond Button with enhanced styling */}
//                 <button
//                   className="w-full bg-white text-blue-500 border border-blue-500 rounded-md py-2.5 px-4 font-medium hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200 shadow-sm"
//                   type="button"
//                 >
//                   {strings.actions?.respond || "Respond"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default ObjectionTicketDetails;
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  ArrowLeft,
  FileText,
  Check,
  Clock,
  AlertTriangle,
  User,
  ChevronDown,
  Hash,
  Calendar,
  Building,
  DollarSign,
  MessageSquare,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
} from "lucide-react";

// Configure axios with base URL
axios.defaults.baseURL = "https://wasla-deploy.onrender.com";

function ObjectionTicketDetails() {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState(false);
  const [statusUpdateError, setStatusUpdateError] = useState(null);

  const isRTL = i18n.language === "ar";
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchTicketDetails();

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // Handle outside clicks if needed
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [id]);

  const fetchTicketDetails = async () => {
    try {
      setLoading(true);
      console.log("Fetching ticket with ID:", id);

      const response = await axios.get(`/api/admin/objection-tickets/${id}`, {
        withCredentials: true,
      });

      console.log("Response:", response.data);
      setTicket(response.data.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching ticket details:", err);

      try {
        const allTicketsResponse = await axios.get(
          "/api/admin/objection-tickets",
          {
            withCredentials: true,
          }
        );

        const tickets = allTicketsResponse.data.data || [];
        const foundTicket = tickets.find(
          (ticket) => ticket.id === id || ticket._id === id
        );

        if (foundTicket) {
          setTicket(foundTicket);
        } else {
          setError(t("tickets.notFound"));
        }
      } catch (fallbackErr) {
        setError(t("tickets.fetchDetailError"));
      }
      setLoading(false);
    }
  };

  const updateTicketStatus = async (event) => {
    const newStatus = event.target.value;
    if (newStatus === ticketData.status) return;

    try {
      setUpdatingStatus(true);
      setStatusUpdateError(null);
      setStatusUpdateSuccess(false);

      const response = await axios.patch(
        `/api/admin/objection-tickets/${id}/status`,
        { status: newStatus },
        { withCredentials: true }
      );

      setTicket((prevTicket) => {
        if (prevTicket.ticketDetails) {
          return {
            ...prevTicket,
            ticketDetails: {
              ...prevTicket.ticketDetails,
              status: newStatus,
            },
          };
        } else {
          return {
            ...prevTicket,
            status: newStatus,
          };
        }
      });

      setStatusUpdateSuccess(true);

      setTimeout(() => {
        setStatusUpdateSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Error updating ticket status:", error);
      setStatusUpdateError(t("tickets.updateStatusError"));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":
        return {
          icon: <AlertTriangle className="w-5 h-5" />,
          color: "text-orange-600",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200",
          label: t("status.pending"),
        };
      case "under-review":
        return {
          icon: <Clock className="w-5 h-5" />,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          label: t("status.under-review"),
        };
      case "resolved":
        return {
          icon: <Check className="w-5 h-5" />,
          color: "text-green-600",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          label: t("status.resolved"),
        };
      default:
        return {
          icon: <Clock className="w-5 h-5" />,
          color: "text-slate-600",
          bgColor: "bg-slate-50",
          borderColor: "border-slate-200",
          label: status || "Unknown",
        };
    }
  };

  const handleBackNavigation = () => {
    navigate("/AdminPage");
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
            className="text-red-500 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {error}
          </motion.p>
          <motion.button
            onClick={handleBackNavigation}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            {t("actions.backToTickets")}
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (!ticket) {
    return (
      <motion.div
        className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-gray-50"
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
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, delay: 0.2 }}
          >
            <FileText className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h3
            className="text-lg font-semibold text-slate-600 mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t("tickets.notFound")}
          </motion.h3>
          <motion.button
            onClick={handleBackNavigation}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            {t("actions.backToTickets")}
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  const statusInfo = getStatusInfo(
    ticket.status || ticket.ticketDetails?.status
  );

  const ticketData = {
    id: ticket._id || ticket.id,
    title: ticket.issueTitle || ticket.ticketDetails?.issueTitle,
    customTitle: ticket.customIssueTitle,
    status: ticket.status || ticket.ticketDetails?.status,
    timestamp: ticket.timestamp || ticket.timestamps?.submittedAt || new Date(),
    description: ticket.issueDescription || ticket.issue?.description,
    originalDescription: ticket.originalDescription,
    resolution: ticket.resolution || ticket.issue?.resolution,
    attachments: ticket.attachments || ticket.issue?.attachments || [],
    client: ticket.clientID || ticket.client,
    sender: ticket.sender || ticket.ticketDetails?.sender,
    receiver: ticket.receiver || ticket.ticketDetails?.receiver,
    service: ticket.service || ticket.ticketDetails?.service,
    budget: ticket.budget || ticket.ticketDetails?.service?.price,
  };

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
      <div className="mx-auto max-w-6xl p-6 md:p-8 lg:p-10">
        {/* Back Button */}
        <motion.button
          onClick={handleBackNavigation}
          className={`flex items-center gap-2 mb-8 px-4 py-2 bg-white/80 backdrop-blur-sm border border-white/20 text-[#667eea] rounded-xl hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)] transition-all duration-300 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-medium">{t("actions.backToTickets")}</span>
        </motion.button>

        {/* Main Content */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-[0_8px_25px_rgba(102,126,234,0.1)] border border-white/20 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Header */}
          <motion.div
            className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
              <div className="flex-1">
                <motion.h1
                  className="text-2xl lg:text-3xl font-bold text-white mb-3"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {ticketData.title}
                  {ticketData.customTitle && (
                    <span className="text-white/80 font-normal">
                      : {ticketData.customTitle}
                    </span>
                  )}
                </motion.h1>

                <motion.div
                  className="flex flex-wrap items-center gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 ${statusInfo.bgColor} ${statusInfo.borderColor} ${statusInfo.color} bg-white/90`}
                  >
                    {statusInfo.icon}
                    <span className="font-semibold">{statusInfo.label}</span>
                  </div>

                  <div className="flex items-center gap-2 text-white/80">
                    <Hash className="w-4 h-4" />
                    <span className="text-sm">
                      {t("tickets.ticketId")}: #
                      {String(ticketData.id)?.substring(0, 8) || "Unknown"}
                    </span>
                  </div>
                </motion.div>
              </div>

              <motion.div
                className="flex items-center gap-2 text-white/80 text-sm lg:text-base"
                initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Calendar className="w-5 h-5" />
                <div>
                  <div className="font-medium text-white">
                    {t("tickets.submitted")}
                  </div>
                  <div>
                    {new Date(ticketData.timestamp).toLocaleDateString(
                      isRTL ? "ar" : "en",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Status Update Messages */}
          <AnimatePresence>
            {statusUpdateSuccess && (
              <motion.div
                className="mx-8 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-green-700 font-medium">
                    {t("tickets.statusUpdateSuccess")}
                  </p>
                </div>
              </motion.div>
            )}

            {statusUpdateError && (
              <motion.div
                className="mx-8 mt-6 p-4 bg-red-50 border border-red-200 rounded-xl"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-red-700 font-medium">
                    {statusUpdateError}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Content Grid */}
          <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {/* Issue Description */}
              <ContentSection
                title={t("tickets.issueDescription")}
                icon={<FileText className="w-5 h-5" />}
                delay={0.5}
              >
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                  {ticketData.description ? (
                    <p className="text-slate-700 leading-relaxed">
                      {ticketData.description}
                    </p>
                  ) : (
                    <p className="text-slate-400 italic">
                      {t("tickets.noDescription")}
                    </p>
                  )}
                </div>
              </ContentSection>

              {/* Original Service Description */}
              {ticketData.originalDescription && (
                <ContentSection
                  title={t("tickets.originalRequest")}
                  icon={<FileText className="w-5 h-5" />}
                  delay={0.6}
                >
                  <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                    <p className="text-blue-700 leading-relaxed">
                      {ticketData.originalDescription}
                    </p>
                  </div>
                </ContentSection>
              )}

              {/* Resolution */}
              <ContentSection
                title={t("tickets.resolution")}
                icon={<Check className="w-5 h-5" />}
                delay={0.7}
              >
                <div
                  className={`p-6 rounded-xl border ${
                    ticketData.resolution
                      ? "bg-green-50 border-green-200"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  {ticketData.resolution ? (
                    <p className="text-green-700 leading-relaxed">
                      {ticketData.resolution}
                    </p>
                  ) : (
                    <p className="text-slate-400 italic">
                      {t("tickets.noResolution")}
                    </p>
                  )}
                </div>
              </ContentSection>

              {/* Attachments */}
              {ticketData.attachments && ticketData.attachments.length > 0 && (
                <ContentSection
                  title={t("tickets.attachments")}
                  icon={<FileText className="w-5 h-5" />}
                  delay={0.8}
                >
                  <div className="space-y-3">
                    {ticketData.attachments.map((attachment, index) => (
                      <motion.a
                        key={index}
                        href={attachment}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-[#667eea] transition-all duration-200 group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-slate-900 group-hover:text-[#667eea] transition-colors duration-200">
                            {typeof attachment === "string"
                              ? attachment.split("/").pop()
                              : `Attachment ${index + 1}`}
                          </p>
                        </div>
                        <Download className="w-5 h-5 text-slate-400 group-hover:text-[#667eea] transition-colors duration-200" />
                      </motion.a>
                    ))}
                  </div>
                </ContentSection>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-6">
                <motion.h2
                  className="text-lg font-bold text-slate-900 flex items-center gap-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <FileText className="w-5 h-5 text-[#667eea]" />
                  {t("tickets.details")}
                </motion.h2>

                {/* Details Grid */}
                <div className="space-y-4">
                  <DetailItem
                    icon={<User className="w-4 h-4" />}
                    label={t("tickets.client")}
                    value={ticketData.client?.name || "N/A"}
                    delay={0.7}
                  />

                  <DetailItem
                    icon={<User className="w-4 h-4" />}
                    label={t("tickets.from")}
                    value={ticketData.sender?.name || "N/A"}
                    delay={0.8}
                  />

                  <DetailItem
                    icon={<User className="w-4 h-4" />}
                    label={t("tickets.to")}
                    value={ticketData.receiver?.name || "N/A"}
                    delay={0.9}
                  />

                  {ticketData.service && (
                    <DetailItem
                      icon={<Building className="w-4 h-4" />}
                      label={t("tickets.service")}
                      value={ticketData.service.serviceName || "N/A"}
                      delay={1.0}
                    />
                  )}

                  {ticketData.budget && (
                    <DetailItem
                      icon={<DollarSign className="w-4 h-4" />}
                      label={t("tickets.budget")}
                      value={`${ticketData.budget}`}
                      delay={1.1}
                    />
                  )}
                </div>

                {/* Actions */}
                <motion.div
                  className="pt-6 border-t border-slate-200 space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  {/* Status Update */}
                  <div className="relative">
                    <select
                      value={ticketData.status}
                      onChange={updateTicketStatus}
                      disabled={updatingStatus}
                      className="w-full p-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-medium appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#667eea]/50 transition-all duration-200 shadow-[0_4px_15px_rgba(102,126,234,0.3)]"
                      style={{
                        backgroundImage: updatingStatus
                          ? "none"
                          : "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                        backgroundSize: "1em 1em",
                        paddingRight: "3rem",
                      }}
                    >
                      <option value="" disabled>
                        {updatingStatus
                          ? t("common.updating")
                          : t("tickets.updateStatus")}
                      </option>
                      <option value="pending">{t("status.pending")}</option>
                      <option value="under-review">
                        {t("status.under-review")}
                      </option>
                      <option value="resolved">{t("status.resolved")}</option>
                    </select>
                    {updatingStatus && (
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                        <motion.div
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Respond Button */}
                  <motion.button
                    className="w-full flex items-center justify-center gap-2 p-3 bg-white border border-[#667eea] text-[#667eea] rounded-xl font-medium hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <MessageSquare className="w-4 h-4" />
                    {t("actions.respond")}
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.main>
  );
}

// Content Section Component
const ContentSection = ({ title, icon, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <motion.h2
      className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <div className="w-8 h-8 rounded-lg bg-[#667eea]/10 flex items-center justify-center text-[#667eea]">
        {icon}
      </div>
      {title}
    </motion.h2>
    {children}
  </motion.div>
);

// Detail Item Component
const DetailItem = ({ icon, label, value, delay }) => (
  <motion.div
    className="flex items-center gap-3"
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
  >
    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className="text-sm text-slate-900 font-medium truncate">{value}</p>
    </div>
  </motion.div>
);

export default ObjectionTicketDetails;
