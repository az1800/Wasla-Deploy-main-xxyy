// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import strings from "../../Languages/localization";
// import LanguageSwitcher from "./LanguageSwitcher";
// import { Search } from "lucide-react";

// // Client Management Component
// function ClientManagement() {
//   const [clients, setClients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [originalClients, setOriginalClients] = useState([]);
//   const [currentLanguage, setCurrentLanguage] = useState("en");
//   const [deleteModalOpen, setDeleteModalOpen] = useState(false);
//   const [selectedClient, setSelectedClient] = useState(null);
//   const [deleteReason, setDeleteReason] = useState("");
//   const [deleteNotes, setDeleteNotes] = useState("");
//   const [deleteStatus, setDeleteStatus] = useState({
//     loading: false,
//     error: null,
//     success: false,
//   });

//   // Add client management specific strings to the imported strings object
//   useEffect(() => {
//     if (!strings.clients) {
//       strings.clients = {
//         dashboard: "Client Dashboard",
//         management: "Client Management",
//         overview: "Manage and review client accounts and information",
//         loading: "Loading clients...",
//         noClientsFound: "No clients found",
//         fetchError: "Failed to fetch clients",
//         clientSince: "Client since",
//         phoneNumber: "Phone Number",
//         transactions: "Transactions",
//         transactionsCount: "total",
//         accountingFirm: "Accounting Firm",
//         deleteConfirmTitle: "Delete Client",
//         deleteConfirmMessage:
//           "Are you sure you want to delete this client? This action cannot be undone.",
//         deleteReason: "Reason for deletion",
//         selectReason: "Select a reason",
//         additionalNotes: "Additional notes",
//         deleteSuccess: "Client deleted successfully",
//         deleteError: "Failed to delete client",
//       };
//     }

//     if (!strings.reasons) {
//       strings.reasons = {
//         accountInactive: "Account Inactive",
//         violationOfTerms: "Violation of Terms",
//         userRequested: "User Requested",
//         fraudulentActivity: "Fraudulent Activity",
//         duplicateAccount: "Duplicate Account",
//         other: "Other",
//       };
//     }

//     // Add delete and cancel actions if they don't exist
//     if (!strings.actions.delete) {
//       strings.actions.delete = "Delete";
//     }

//     if (!strings.actions.cancel) {
//       strings.actions.cancel = "Cancel";
//     }

//     if (!strings.actions.deleting) {
//       strings.actions.deleting = "Deleting...";
//     }

//     if (!strings.actions.close) {
//       strings.actions.close = "Close";
//     }
//   }, []);

//   useEffect(() => {
//     fetchClients();

//     // Set initial language
//     const storedLanguage = localStorage.getItem("language") || "en";
//     setCurrentLanguage(storedLanguage);
//     strings.setLanguage(storedLanguage);

//     // Listen for language change events
//     const handleLanguageChange = () => {
//       const newLanguage = localStorage.getItem("language") || "en";
//       setCurrentLanguage(newLanguage);
//       strings.setLanguage(newLanguage);
//     };

//     window.addEventListener("languageChanged", handleLanguageChange);

//     // Cleanup listener on component unmount
//     return () => {
//       window.removeEventListener("languageChanged", handleLanguageChange);
//     };
//   }, []);

//   const fetchClients = async () => {
//     try {
//       const response = await fetch("https://wasla-deploy.onrender.com/api/admin/clients", {
//         credentials: "include",
//         headers: {
//           Accept: "application/json",
//         },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }

//       const responseText = await response.text();

//       try {
//         const data = JSON.parse(responseText);
//         console.log("Parsed client data:", data);

//         if (data.success) {
//           setClients(data.data || []);
//           setOriginalClients(data.data || []);
//         } else {
//           setError(data.message || strings.clients?.fetchError);
//         }
//       } catch (parseError) {
//         console.error("JSON parse error:", parseError);
//         console.log("Raw response:", responseText);
//         setError(strings.clients?.fetchError);
//       }
//     } catch (err) {
//       console.error("Error fetching clients:", err);
//       setError(strings.clients?.fetchError);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (!searchQuery.trim()) {
//       // If search is empty, reset to original clients
//       setClients(originalClients);
//       return;
//     }

//     const searchQueryLower = searchQuery.toLowerCase();
//     const filtered = originalClients.filter(
//       (client) =>
//         (client.clientDetails?.name || "")
//           .toLowerCase()
//           .includes(searchQueryLower) ||
//         (client.clientDetails?.email || "")
//           .toLowerCase()
//           .includes(searchQueryLower) ||
//         (client.clientDetails?.phoneNumber || "")
//           .toLowerCase()
//           .includes(searchQueryLower)
//     );
//     setClients(filtered);
//   };

//   const navigateToDetails = (client) => {
//     const clientId = client.id || client._id;
//     window.location.href = `/admin/clients/${clientId}`;
//   };

//   const handleDeleteClick = (client) => {
//     setSelectedClient(client);
//     setDeleteModalOpen(true);
//     setDeleteReason("");
//     setDeleteNotes("");
//     setDeleteStatus({ loading: false, error: null, success: false });

//     // Log client object for debugging
//     console.log("Client to delete:", client);
//   };

//   const handleDeleteConfirm = async () => {
//     if (!deleteReason) return;

//     setDeleteStatus({ loading: true, error: null, success: false });

//     try {
//       // Make sure we have a valid client ID
//       const clientId = selectedClient?.id || selectedClient?._id;

//       if (!clientId) {
//         setDeleteStatus({
//           loading: false,
//           error: "Invalid client ID",
//           success: false,
//         });
//         return;
//       }

//       console.log("Deleting client with ID:", clientId);
//       console.log("Delete payload:", {
//         reason: deleteReason,
//         additionalNotes: deleteNotes,
//       });

//       const response = await fetch(
//         `https://wasla-deploy.onrender.com/api/admin/clients/${clientId}`,
//         {
//           method: "DELETE",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             reason: deleteReason,
//             additionalNotes: deleteNotes,
//           }),
//           credentials: "include",
//         }
//       );

//       // Log response status for debugging
//       console.log("Delete response status:", response.status);

//       const responseText = await response.text();
//       console.log("Delete response text:", responseText);

//       try {
//         const data = JSON.parse(responseText);
//         console.log("Delete response data:", data);

//         if (data.success) {
//           // Remove client from state
//           setClients(clients.filter((c) => (c.id || c._id) !== clientId));
//           setDeleteStatus({ loading: false, error: null, success: true });

//           // Close modal after a short delay to show success message
//           setTimeout(() => {
//             setDeleteModalOpen(false);
//           }, 1500);
//         } else {
//           // Show error message if API returns error
//           console.error("Error from API:", data.message, data.error);
//           setDeleteStatus({
//             loading: false,
//             error: `${data.message}: ${data.error || ""}`,
//             success: false,
//           });
//         }
//       } catch (parseError) {
//         console.error("JSON parse error:", parseError);
//         console.log("Raw response:", responseText);
//         setDeleteStatus({
//           loading: false,
//           error: strings.clients?.deleteError,
//           success: false,
//         });
//       }
//     } catch (err) {
//       console.error("Error deleting client:", err);
//       setDeleteStatus({
//         loading: false,
//         error: strings.clients?.deleteError,
//         success: false,
//       });
//     }
//   };

//   const validReasons = [
//     {
//       value: "account_inactive",
//       label: strings.reasons?.accountInactive || "Account Inactive",
//     },
//     {
//       value: "violation_of_terms",
//       label: strings.reasons?.violationOfTerms || "Violation of Terms",
//     },
//     {
//       value: "user_requested",
//       label: strings.reasons?.userRequested || "User Requested",
//     },
//     {
//       value: "fraudulent_activity",
//       label: strings.reasons?.fraudulentActivity || "Fraudulent Activity",
//     },
//     {
//       value: "duplicate_account",
//       label: strings.reasons?.duplicateAccount || "Duplicate Account",
//     },
//     { value: "other", label: strings.reasons?.other || "Other" },
//   ];

//   // Determine text direction based on language
//   const isRTL = currentLanguage === "ar";
//   const directionClass = isRTL ? "rtl" : "ltr";

//   // Fade in animation for page content
//   const pageVariants = {
//     initial: { opacity: 0 },
//     animate: { opacity: 1, transition: { duration: 0.5 } },
//     exit: { opacity: 0 },
//   };

//   // Stagger animation for client cards
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   if (loading)
//     return (
//       <div className="flex-1 flex items-center justify-center">
//         <motion.div
//           className="flex items-center"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           <motion.div
//             className="mr-2 h-5 w-5 border-t-2 border-b-2 border-blue-500 rounded-full"
//             animate={{ rotate: 360 }}
//             transition={{
//               duration: 1,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//           ></motion.div>
//           <span className="text-slate-600">
//             {strings.clients?.loading || "Loading clients..."}
//           </span>
//         </motion.div>
//       </div>
//     );

//   if (error)
//     return (
//       <motion.div
//         className="flex-1 flex items-center justify-center"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//       >
//         <div className="flex items-center text-red-600">
//           <motion.span
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 500 }}
//           >
//             ⚠️
//           </motion.span>
//           <motion.span
//             className="ml-2"
//             initial={{ x: -20, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             {error}
//           </motion.span>
//         </div>
//       </motion.div>
//     );

//   return (
//     <motion.main
//       className={`flex-1 overflow-y-auto h-full ${directionClass}`}
//       initial="initial"
//       animate="animate"
//       exit="exit"
//       variants={pageVariants}
//     >
//       <div className="mx-auto max-w-4xl p-6 md:p-8 lg:p-10">
//         {/* Language Switcher */}
//         <motion.div
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//         >
//           {/* <LanguageSwitcher /> */}
//         </motion.div>

//         <motion.div
//           className="mb-4"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//         >
//           <motion.span
//             className="mb-2 inline-block rounded-full bg-apple-blueMedium px-3 py-1 text-xs font-medium text-apple-text"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             {strings.clients?.dashboard || "Client Dashboard"}
//           </motion.span>
//           <motion.h1
//             className="text-3xl font-bold tracking-tight text-slate-900 md:text-3xl"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             {strings.clients?.management || "Client Management"}
//           </motion.h1>
//           <motion.p
//             className="mt-2 text-slate-600"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             {strings.clients?.overview ||
//               "Manage and review client accounts and information"}
//           </motion.p>
//         </motion.div>

//         <div className="w-full">
//           <form className="lg:block mb-8" onSubmit={handleSearch}>
//             <motion.div
//               className="relative"
//               initial={{ y: -20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.5, duration: 0.5 }}
//             >
//               <input
//                 className={`w-full py-3 px-2 ${
//                   isRTL ? "pr-10" : "pl-10"
//                 } rounded-full border text-sm text-black`}
//                 placeholder={
//                   strings.search?.placeholder || "Search for a client"
//                 }
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//               <motion.button
//                 className={`absolute top-1.5 ${
//                   isRTL ? "left-3" : "right-3"
//                 } flex items-center rounded-full bg-apple-blue py-2.5 px-4 border border-transparent text-center text-sm text-white shadow-sm hover:bg-blue-600`}
//                 type="submit"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 transition={{ type: "spring", stiffness: 400, damping: 17 }}
//               >
//                 <motion.span
//                   className={`${isRTL ? "ml-2" : "mr-2"}`}
//                   whileHover={{ rotate: [0, -10, 10, -10, 0] }}
//                   transition={{ duration: 0.5 }}
//                 >
//                   <Search
//                     className={`${isRTL ? "ml-2" : "mr-2"} w-4 h-4 text-white`}
//                   />
//                 </motion.span>
//                 {strings.search?.button || "Search"}
//               </motion.button>
//             </motion.div>
//           </form>
//         </div>

//         <AnimatePresence mode="wait">
//           {clients.length === 0 ? (
//             <motion.div
//               key="no-clients"
//               className="text-center p-8 text-slate-600"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               {strings.clients?.noClientsFound || "No clients found"}
//             </motion.div>
//           ) : (
//             <motion.div
//               key="client-grid"
//               className="grid gap-6 md:grid-cols-2 lg:grid-cols-2"
//               variants={containerVariants}
//               initial="hidden"
//               animate="show"
//             >
//               {clients.map((client, index) => (
//                 <ClientCard
//                   key={client.id || client._id || index}
//                   client={client}
//                   onViewDetails={() => navigateToDetails(client)}
//                   onDelete={() => handleDeleteClick(client)}
//                   strings={strings}
//                   isRTL={isRTL}
//                   index={index}
//                 />
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Delete Confirmation Modal with Animation */}
//       <AnimatePresence>
//         {deleteModalOpen && (
//           <motion.div
//             className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               className="bg-white rounded-lg p-6 max-w-md w-full"
//               initial={{ scale: 0.9, y: 20 }}
//               animate={{ scale: 1, y: 0 }}
//               exit={{ scale: 0.9, y: 20 }}
//               transition={{ type: "spring", stiffness: 300, damping: 30 }}
//             >
//               <motion.h2
//                 className="text-xl font-bold mb-4"
//                 initial={{ opacity: 0, y: -10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1 }}
//               >
//                 {strings.clients?.deleteConfirmTitle || "Delete Client"}
//               </motion.h2>

//               {selectedClient && (
//                 <motion.div
//                   className="mb-4 bg-gray-100 p-3 rounded"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.2 }}
//                 >
//                   <p className="font-medium">
//                     {selectedClient.clientDetails?.name || "Unnamed Client"}
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     {selectedClient.clientDetails?.email || "No email"}
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     ID: {selectedClient.id || selectedClient._id || "Unknown"}
//                   </p>
//                 </motion.div>
//               )}

//               <motion.p
//                 className="mb-4"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//               >
//                 {strings.clients?.deleteConfirmMessage ||
//                   "Are you sure you want to delete this client? This action cannot be undone."}
//               </motion.p>

//               <AnimatePresence>
//                 {deleteStatus.success && (
//                   <motion.div
//                     className="mb-4 bg-green-100 text-green-700 p-3 rounded flex items-center"
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     exit={{ opacity: 0 }}
//                   >
//                     <motion.span
//                       className="mr-2"
//                       initial={{ scale: 0 }}
//                       animate={{ scale: 1 }}
//                       transition={{ type: "spring", stiffness: 500 }}
//                     >
//                       ✅
//                     </motion.span>
//                     <span>
//                       {strings.clients?.deleteSuccess ||
//                         "Client deleted successfully"}
//                     </span>
//                   </motion.div>
//                 )}

//                 {deleteStatus.error && (
//                   <motion.div
//                     className="mb-4 bg-red-100 text-red-700 p-3 rounded flex items-center"
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     exit={{ opacity: 0 }}
//                   >
//                     <motion.span
//                       className="mr-2"
//                       animate={{
//                         rotate: [0, 10, -10, 10, -10, 0],
//                       }}
//                       transition={{ duration: 0.5 }}
//                     >
//                       ⚠️
//                     </motion.span>
//                     <span>{deleteStatus.error}</span>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               <motion.div
//                 className="mb-4"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4 }}
//               >
//                 <label className="block text-gray-700 mb-2">
//                   {strings.clients?.deleteReason || "Reason for deletion"}
//                 </label>
//                 <motion.select
//                   value={deleteReason}
//                   onChange={(e) => setDeleteReason(e.target.value)}
//                   className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={deleteStatus.loading || deleteStatus.success}
//                   whileFocus={{
//                     boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.3)",
//                   }}
//                 >
//                   <option value="">
//                     {strings.clients?.selectReason || "Select a reason"}
//                   </option>
//                   {validReasons.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </motion.select>
//               </motion.div>

//               <motion.div
//                 className="mb-4"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//               >
//                 <label className="block text-gray-700 mb-2">
//                   {strings.clients?.additionalNotes || "Additional notes"}
//                 </label>
//                 <motion.textarea
//                   value={deleteNotes}
//                   onChange={(e) => setDeleteNotes(e.target.value)}
//                   className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   rows="3"
//                   disabled={deleteStatus.loading || deleteStatus.success}
//                   whileFocus={{
//                     boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.3)",
//                   }}
//                 ></motion.textarea>
//               </motion.div>

//               <motion.div
//                 className={`flex justify-end ${
//                   isRTL ? "space-x-reverse" : ""
//                 } space-x-2`}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.6 }}
//               >
//                 {!deleteStatus.success && (
//                   <>
//                     <motion.button
//                       onClick={() => setDeleteModalOpen(false)}
//                       className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
//                       disabled={deleteStatus.loading}
//                       whileHover={{ backgroundColor: "#d1d5db" }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       {strings.actions?.cancel || "Cancel"}
//                     </motion.button>
//                     <motion.button
//                       onClick={handleDeleteConfirm}
//                       disabled={
//                         !deleteReason ||
//                         deleteStatus.loading ||
//                         deleteStatus.success
//                       }
//                       className={`px-4 py-2 rounded text-white ${
//                         !deleteReason || deleteStatus.loading
//                           ? "bg-red-300 cursor-not-allowed"
//                           : "bg-red-600 hover:bg-red-700"
//                       }`}
//                       whileHover={
//                         !deleteReason || deleteStatus.loading
//                           ? {}
//                           : { backgroundColor: "#b91c1c" }
//                       }
//                       whileTap={
//                         !deleteReason || deleteStatus.loading
//                           ? {}
//                           : { scale: 0.95 }
//                       }
//                     >
//                       {deleteStatus.loading ? (
//                         <span className="flex items-center">
//                           <motion.span
//                             className="inline-block h-4 w-4 border-t-2 border-b-2 border-white rounded-full mr-2"
//                             animate={{ rotate: 360 }}
//                             transition={{
//                               duration: 1,
//                               repeat: Infinity,
//                               ease: "linear",
//                             }}
//                           ></motion.span>
//                           {strings.actions?.deleting || "Deleting..."}
//                         </span>
//                       ) : (
//                         strings.actions?.delete || "Delete"
//                       )}
//                     </motion.button>
//                   </>
//                 )}

//                 {deleteStatus.success && (
//                   <motion.button
//                     onClick={() => setDeleteModalOpen(false)}
//                     className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//                     whileHover={{ backgroundColor: "#2563eb" }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     {strings.actions?.close || "Close"}
//                   </motion.button>
//                 )}
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.main>
//   );
// }

// // Client Card Component
// const ClientCard = ({
//   client,
//   onViewDetails,
//   onDelete,
//   strings,
//   isRTL,
//   index,
// }) => {
//   const [expanded, setExpanded] = useState(false);

//   // Safely access properties with fallbacks
//   const clientName = client?.clientDetails?.name || "Unnamed Client";
//   const clientEmail = client?.clientDetails?.email || "No email provided";
//   const clientPhone = client?.clientDetails?.phoneNumber || "No phone provided";
//   const transactionsCount = client?.transactions?.length || 0;
//   const createdDate = client?.timestamps?.created
//     ? new Date(client.timestamps.created).toLocaleDateString()
//     : "Unknown date";

//   const toggleExpand = () => setExpanded(!expanded);

//   // Card animation variants
//   const cardVariants = {
//     hidden: { opacity: 0, y: 20 },
//     show: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.3,
//         delay: index * 0.1, // stagger based on index
//       },
//     },
//   };

//   return (
//     <motion.div
//       className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
//       variants={cardVariants}
//       whileHover={{ y: -5 }}
//       transition={{ type: "spring", stiffness: 300, damping: 30 }}
//     >
//       <motion.div
//         className="bg-apple-blue p-4 flex justify-between items-center"
//         whileHover={{ backgroundColor: "#0056b3" }}
//       >
//         <motion.h3
//           className="text-white font-medium truncate"
//           initial={{ x: -10, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//         >
//           {clientName}
//         </motion.h3>
//         <motion.div
//           className="bg-white rounded-full p-1.5 flex-shrink-0"
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           <span className="text-apple-blue">👤</span>
//         </motion.div>
//       </motion.div>

//       <motion.div
//         className="p-4 border-b cursor-pointer"
//         onClick={toggleExpand}
//         whileHover={{ backgroundColor: "#f9fafb" }}
//       >
//         <div className="flex justify-between items-center">
//           <div className="overflow-hidden">
//             <p className="text-sm font-medium text-slate-900 truncate">
//               {clientEmail}
//             </p>
//             <p className="text-xs text-slate-500">
//               {strings.clients?.clientSince || "Client since"}: {createdDate}
//             </p>
//           </div>
//           <motion.button
//             className="text-apple-blue flex-shrink-0"
//             animate={{ rotate: expanded ? 180 : 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             ▼
//           </motion.button>
//         </div>
//       </motion.div>

//       {/* Expanded content with animation */}
//       <AnimatePresence>
//         {expanded && (
//           <motion.div
//             className="p-4 bg-gray-50"
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             <motion.div
//               className="space-y-3"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.1 }}
//             >
//               <motion.div
//                 initial={{ x: -10, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ delay: 0.1 }}
//               >
//                 <p className="text-xs text-slate-500">
//                   {strings.clients?.phoneNumber || "Phone Number"}
//                 </p>
//                 <p className="text-sm text-slate-700">{clientPhone}</p>
//               </motion.div>

//               <motion.div
//                 initial={{ x: -10, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <p className="text-xs text-slate-500">
//                   {strings.clients?.transactions || "Transactions"}
//                 </p>
//                 <p className="text-sm text-slate-700">
//                   {transactionsCount}{" "}
//                   {strings.clients?.transactionsCount || "total"}
//                 </p>
//               </motion.div>

//               {client.accountingFirm && (
//                 <motion.div
//                   initial={{ x: -10, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ delay: 0.3 }}
//                 >
//                   <p className="text-xs text-slate-500">
//                     {strings.clients?.accountingFirm || "Accounting Firm"}
//                   </p>
//                   <p className="text-sm text-slate-700">
//                     {client.accountingFirm.firmName || "Not assigned"}
//                   </p>
//                 </motion.div>
//               )}

//               <motion.div
//                 initial={{ x: -10, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ delay: 0.4 }}
//               >
//                 <p className="text-xs text-slate-500">Client ID</p>
//                 <p className="text-sm text-slate-700">
//                   {client.id || client._id || "Unknown"}
//                 </p>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <motion.div
//         className={`p-4 flex justify-end ${
//           isRTL ? "space-x-reverse" : ""
//         } space-x-3`}
//       >
//         <motion.button
//           onClick={onDelete}
//           className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-medium text-red-600 border border-red-600 shadow-sm hover:bg-red-50"
//           whileHover={{ scale: 1.05, backgroundColor: "#fee2e2" }}
//           whileTap={{ scale: 0.95 }}
//           transition={{ type: "spring", stiffness: 400, damping: 17 }}
//         >
//           {strings.actions?.delete || "Delete"}
//         </motion.button>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default ClientManagement;
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Search,
  User,
  Phone,
  Calendar,
  Building,
  Hash,
  CreditCard,
  Trash2,
  ChevronDown,
  AlertTriangle,
  Check,
  X,
} from "lucide-react";

// Client Management Component
function ClientManagement() {
  const { t, i18n } = useTranslation();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [originalClients, setOriginalClients] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteNotes, setDeleteNotes] = useState("");
  const [deleteStatus, setDeleteStatus] = useState({
    loading: false,
    error: null,
    success: false,
  });

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await fetch("https://wasla-deploy.onrender.com/api/admin/clients", {
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const responseText = await response.text();

      try {
        const data = JSON.parse(responseText);
        console.log("Parsed client data:", data);

        if (data.success) {
          setClients(data.data || []);
          setOriginalClients(data.data || []);
        } else {
          setError(data.message || t("clients.fetchError"));
        }
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        console.log("Raw response:", responseText);
        setError(t("clients.fetchError"));
      }
    } catch (err) {
      console.error("Error fetching clients:", err);
      setError(t("clients.fetchError"));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setClients(originalClients);
      return;
    }

    const searchQueryLower = searchQuery.toLowerCase();
    const filtered = originalClients.filter(
      (client) =>
        (client.clientDetails?.name || "")
          .toLowerCase()
          .includes(searchQueryLower) ||
        (client.clientDetails?.email || "")
          .toLowerCase()
          .includes(searchQueryLower) ||
        (client.clientDetails?.phoneNumber || "")
          .toLowerCase()
          .includes(searchQueryLower)
    );
    setClients(filtered);
  };

  const navigateToDetails = (client) => {
    const clientId = client.id || client._id;
    window.location.href = `/admin/clients/${clientId}`;
  };

  const handleDeleteClick = (client) => {
    setSelectedClient(client);
    setDeleteModalOpen(true);
    setDeleteReason("");
    setDeleteNotes("");
    setDeleteStatus({ loading: false, error: null, success: false });
    console.log("Client to delete:", client);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteReason) return;

    setDeleteStatus({ loading: true, error: null, success: false });

    try {
      const clientId = selectedClient?.id || selectedClient?._id;

      if (!clientId) {
        setDeleteStatus({
          loading: false,
          error: "Invalid client ID",
          success: false,
        });
        return;
      }

      console.log("Deleting client with ID:", clientId);
      console.log("Delete payload:", {
        reason: deleteReason,
        additionalNotes: deleteNotes,
      });

      const response = await fetch(
        `https://wasla-deploy.onrender.com/api/admin/clients/${clientId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reason: deleteReason,
            additionalNotes: deleteNotes,
          }),
          credentials: "include",
        }
      );

      console.log("Delete response status:", response.status);

      const responseText = await response.text();
      console.log("Delete response text:", responseText);

      try {
        const data = JSON.parse(responseText);
        console.log("Delete response data:", data);

        if (data.success) {
          setClients(clients.filter((c) => (c.id || c._id) !== clientId));
          setDeleteStatus({ loading: false, error: null, success: true });

          setTimeout(() => {
            setDeleteModalOpen(false);
          }, 1500);
        } else {
          console.error("Error from API:", data.message, data.error);
          setDeleteStatus({
            loading: false,
            error: `${data.message}: ${data.error || ""}`,
            success: false,
          });
        }
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        console.log("Raw response:", responseText);
        setDeleteStatus({
          loading: false,
          error: t("clients.deleteError"),
          success: false,
        });
      }
    } catch (err) {
      console.error("Error deleting client:", err);
      setDeleteStatus({
        loading: false,
        error: t("clients.deleteError"),
        success: false,
      });
    }
  };

  const validReasons = [
    { value: "account_inactive", label: t("reasons.accountInactive") },
    { value: "violation_of_terms", label: t("reasons.violationOfTerms") },
    { value: "user_requested", label: t("reasons.userRequested") },
    { value: "fraudulent_activity", label: t("reasons.fraudulentActivity") },
    { value: "duplicate_account", label: t("reasons.duplicateAccount") },
    { value: "other", label: t("reasons.other") },
  ];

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

  if (loading)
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
            {t("clients.loading")}
          </motion.span>
        </motion.div>
      </div>
    );

  if (error)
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
              <User className="w-4 h-4" />
              {t("clients.dashboard")}
            </motion.span>
          </motion.div>

          <motion.h1
            className="text-4xl font-bold tracking-tight text-slate-900 mb-3"
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t("clients.management")}
          </motion.h1>

          <motion.p
            className="text-lg text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t("clients.overview")}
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
            {/* <div className="relative max-w-2xl"> */}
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

        {/* Clients Grid */}
        <AnimatePresence mode="wait">
          {clients.length === 0 ? (
            <motion.div
              key="no-clients"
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
                <User className="w-8 h-8 text-slate-500" />
              </motion.div>
              <motion.p
                className="text-slate-600 text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {t("clients.noClientsFound")}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="client-grid"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {clients.map((client, index) => (
                <ClientCard
                  key={client.id || client._id || index}
                  client={client}
                  onViewDetails={() => navigateToDetails(client)}
                  onDelete={() => handleDeleteClick(client)}
                  isRTL={isRTL}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  {t("clients.deleteConfirmTitle")}
                </h2>
              </motion.div>

              {selectedClient && (
                <motion.div
                  className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {selectedClient.clientDetails?.name || "Unnamed Client"}
                      </p>
                      <p className="text-sm text-slate-600">
                        {selectedClient.clientDetails?.email || "No email"}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Hash className="w-3 h-3" />
                    ID: {selectedClient.id || selectedClient._id || "Unknown"}
                  </p>
                </motion.div>
              )}

              <motion.p
                className="mb-6 text-slate-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {t("clients.deleteConfirmMessage")}
              </motion.p>

              <AnimatePresence>
                {deleteStatus.success && (
                  <motion.div
                    className="mb-4 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span>{t("clients.deleteSuccess")}</span>
                  </motion.div>
                )}

                {deleteStatus.error && (
                  <motion.div
                    className="mb-4 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    <span>{deleteStatus.error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {t("clients.deleteReason")}
                </label>
                <motion.select
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 focus:border-[#667eea] transition-all duration-200"
                  disabled={deleteStatus.loading || deleteStatus.success}
                  whileFocus={{ scale: 1.01 }}
                >
                  <option value="">{t("clients.selectReason")}</option>
                  {validReasons.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </motion.select>
              </motion.div>

              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {t("clients.additionalNotes")}
                </label>
                <motion.textarea
                  value={deleteNotes}
                  onChange={(e) => setDeleteNotes(e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#667eea]/20 focus:border-[#667eea] transition-all duration-200 resize-none"
                  rows="3"
                  disabled={deleteStatus.loading || deleteStatus.success}
                  whileFocus={{ scale: 1.01 }}
                />
              </motion.div>

              <motion.div
                className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {!deleteStatus.success && (
                  <>
                    <motion.button
                      onClick={() => setDeleteModalOpen(false)}
                      className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors duration-200"
                      disabled={deleteStatus.loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <X className="w-4 h-4 inline mr-2" />
                      {t("actions.cancel")}
                    </motion.button>
                    <motion.button
                      onClick={handleDeleteConfirm}
                      disabled={!deleteReason || deleteStatus.loading}
                      className={`flex-1 px-4 py-3 rounded-xl font-medium text-white transition-all duration-200 ${
                        !deleteReason || deleteStatus.loading
                          ? "bg-red-300 cursor-not-allowed"
                          : "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-[0_4px_15px_rgba(239,68,68,0.3)]"
                      }`}
                      whileHover={
                        !deleteReason || deleteStatus.loading
                          ? {}
                          : { scale: 1.02 }
                      }
                      whileTap={
                        !deleteReason || deleteStatus.loading
                          ? {}
                          : { scale: 0.98 }
                      }
                    >
                      {deleteStatus.loading ? (
                        <div className="flex items-center justify-center gap-2">
                          <motion.div
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          {t("actions.deleting")}
                        </div>
                      ) : (
                        <>
                          <Trash2 className="w-4 h-4 inline mr-2" />
                          {t("actions.delete")}
                        </>
                      )}
                    </motion.button>
                  </>
                )}

                {deleteStatus.success && (
                  <motion.button
                    onClick={() => setDeleteModalOpen(false)}
                    className="w-full px-4 py-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-xl font-medium shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)]"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Check className="w-4 h-4 inline mr-2" />
                    {t("actions.close")}
                  </motion.button>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}

// Client Card Component
const ClientCard = ({ client, onViewDetails, onDelete, isRTL, index }) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const clientName = client?.clientDetails?.name || "Unnamed Client";
  const clientEmail = client?.clientDetails?.email || "No email provided";
  const clientPhone = client?.clientDetails?.phoneNumber || "No phone provided";
  const transactionsCount = client?.transactions?.length || 0;
  const createdDate = client?.timestamps?.created
    ? new Date(client.timestamps.created).toLocaleDateString()
    : "Unknown date";

  const toggleExpand = () => setExpanded(!expanded);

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
        className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-6 flex justify-between items-center"
        whileHover={{
          background: "linear-gradient(to right, #5a67d8, #6b4bab)",
        }}
      >
        <motion.h3
          className="text-white font-semibold text-lg truncate"
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {clientName}
        </motion.h3>
        <motion.div
          className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
        >
          <User className="w-5 h-5 text-white" />
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="p-6 cursor-pointer"
        onClick={toggleExpand}
        whileHover={{ backgroundColor: "rgba(248,250,252,0.8)" }}
      >
        <div className="flex justify-between items-center">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <p className="text-sm font-medium text-slate-900 truncate">
                {clientEmail}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Calendar className="w-3 h-3" />
              <span>
                {t("clients.clientSince")}: {createdDate}
              </span>
            </div>
          </div>
          <motion.button
            className="ml-4 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors duration-200"
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4 text-slate-600" />
          </motion.button>
        </div>
      </motion.div>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="px-6 pb-6 bg-slate-50/50"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="space-y-4 pt-4 border-t border-slate-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <DetailItem
                icon={<Phone className="w-4 h-4" />}
                label={t("clients.phoneNumber")}
                value={clientPhone}
                delay={0.1}
              />

              <DetailItem
                icon={<CreditCard className="w-4 h-4" />}
                label={t("clients.transactions")}
                value={`${transactionsCount} ${t("clients.transactionsCount")}`}
                delay={0.2}
              />

              {client.accountingFirm && (
                <DetailItem
                  icon={<Building className="w-4 h-4" />}
                  label={t("clients.accountingFirm")}
                  value={client.accountingFirm.firmName || "Not assigned"}
                  delay={0.3}
                />
              )}

              <DetailItem
                icon={<Hash className="w-4 h-4" />}
                label="Client ID"
                value={client.id || client._id || "Unknown"}
                delay={0.4}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <motion.div
        className={`p-6 pt-0 flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
      >
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-red-200 text-red-600 rounded-xl font-medium hover:bg-red-50 hover:border-red-300 transition-all duration-200 shadow-sm hover:shadow-md"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">{t("actions.delete")}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

// Detail Item Component
const DetailItem = ({ icon, label, value, delay }) => (
  <motion.div
    className="flex items-start gap-3"
    initial={{ x: -10, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay }}
  >
    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm text-slate-900 font-medium truncate">{value}</p>
    </div>
  </motion.div>
);

export default ClientManagement;
