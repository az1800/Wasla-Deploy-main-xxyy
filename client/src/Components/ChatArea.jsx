// import React, { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// import axios from "axios";
// import { Paperclip } from "lucide-react";
// import { Dialog } from "@headlessui/react";
// import { Viewer, Worker } from "@react-pdf-viewer/core";
// import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
// import { useNavigate } from "react-router-dom";

// import "@react-pdf-viewer/core/lib/styles/index.css";
// import "@react-pdf-viewer/default-layout/lib/styles/index.css";

// const socket = io("https://wasla-deploy.onrender.com");

// function ChatArea({ conversationId, currentUserId, userType }) {
//   const [chatMessages, setChatMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [file, setFile] = useState(null);
//   const [isDeliverableModalOpen, setIsDeliverableModalOpen] = useState(false);
//   const [deliverableFile, setDeliverableFile] = useState(null);
//   const [finalDeliverable, setFinalDeliverable] = useState(null);
//   const navigate = useNavigate();
//   // Custom PDF viewer plugin without print
//   const defaultLayoutPluginInstance = defaultLayoutPlugin({
//     renderToolbar: (Toolbar) => (
//       <Toolbar>
//         {(slots) => {
//           const { Print, ...rest } = slots; // Remove Print
//           return (
//             <>
//               {Object.values(rest).map((Slot, i) => (
//                 <Slot key={i} />
//               ))}
//             </>
//           );
//         }}
//       </Toolbar>
//     ),
//   });

//   useEffect(() => {
//     if (!conversationId) return;
//     socket.emit("join_conversation", conversationId);
//     axios
//       .get(`https://wasla-deploy.onrender.com/api/direct_chat/messages/${conversationId}`)
//       .then((res) => setChatMessages(res.data))
//       .catch((err) => console.error("Error fetching messages:", err));
//   }, [conversationId]);

//   useEffect(() => {
//     socket.on("receive_message", (newMsg) => {
//       setChatMessages((prev) => [...prev, newMsg]);
//     });
//     return () => socket.off("receive_message");
//   }, []);

//   const sendMessage = async () => {
//     if (!input.trim() && !file) return;

//     let fileUrl = null;
//     if (file) {
//       const formData = new FormData();
//       formData.append("file", file);
//       try {
//         const res = await axios.post(
//           "https://wasla-deploy.onrender.com/api/direct_chat/upload",
//           formData
//         );
//         fileUrl = res.data.fileUrl;
//       } catch (err) {
//         console.error("File upload failed", err);
//       }
//     }

//     const messageData = {
//       conversationId,
//       senderId: currentUserId,
//       userType,
//       text: input,
//       file: fileUrl,
//     };

//     socket.emit("send_message", messageData);
//     setInput("");
//     setFile(null);
//   };

//   const uploadFinalDeliverable = async () => {
//     if (!deliverableFile) return;

//     const formData = new FormData();
//     formData.append("conversationID", conversationId);
//     formData.append("chatFile", deliverableFile);
//     try {
//       const res = await axios.post(
//         "https://wasla-deploy.onrender.com/api/direct_chat/send-watermarked-message",
//         formData,
//         { withCredentials: true }
//       );

//       setFinalDeliverable(res.data.fileUrl);
//       setIsDeliverableModalOpen(false);
//       setDeliverableFile(null);
//     } catch (err) {
//       console.error("Final deliverable upload failed", err);
//     }
//     location.reload();
//   };

//   const getFileExtension = (path) => path?.split(".").pop().toLowerCase();

//   const getWatermarkedPath = (filePath) => {
//     if (!filePath) return "";
//     const parts = filePath.split("/");
//     const filename = parts.pop();
//     return [...parts, `watermarked-${filename}`].join("/");
//   };

//   const handlePay = async () => {
//     try {
//       if (!conversationId) {
//         alert("Conversation ID is missing. Please select a conversation.");
//         return;
//       }

//       const response = await axios.get(
//         `https://wasla-deploy.onrender.com/api/direct_chat/conversation/${conversationId}`
//       );
//       const request = response.data;

//       if (!request || !request.budget) {
//         alert("Request details not found or budget is missing.");
//         return;
//       }

//       // Use query parameters instead of state
//       navigate(
//         `/payment?amount=${request.budget}&requestId=${request._id}&serviceId=${request.service?._id}&conversationId=${conversationId}`
//       );
//     } catch (error) {
//       console.error("Error fetching request details:", error);
//       alert(
//         error.response?.data?.message ||
//           "Failed to fetch request details. Please try again."
//       );
//     }
//   };

//   return (
//     <div className="flex flex-col h-full flex-grow">
//       {/* Header */}
//       <div className="p-4 border-b flex items-center justify-between bg-gray-100">
//         <h2 className="text-xl font-semibold">Direct Chat</h2>
//         {userType !== "client" && (
//           <button
//             onClick={() => setIsDeliverableModalOpen(true)}
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//           >
//             Final Deliverable
//           </button>
//         )}
//       </div>

//       {/* Final Deliverable Preview */}
//       {finalDeliverable && (
//         <div className="p-4 border-b bg-yellow-50">
//           <h3 className="font-semibold text-gray-800 mb-2">
//             Final Deliverable Preview:
//           </h3>
//           {getFileExtension(finalDeliverable) === "pdf" ? (
//             <div className="h-[500px] border rounded">
//               <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
//                 <Viewer
//                   fileUrl={`https://wasla-deploy.onrender.com${getWatermarkedPath(
//                     finalDeliverable
//                   )}`}
//                   plugins={[defaultLayoutPluginInstance]}
//                 />
//               </Worker>
//             </div>
//           ) : (
//             <a
//               href={`https://wasla-deploy.onrender.com${getWatermarkedPath(
//                 finalDeliverable
//               )}`}
//               download
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-blue-600 underline text-sm"
//             >
//               Show Final File
//             </a>
//           )}
//         </div>
//       )}

//       {/* Messages */}
//       <div className="flex-grow p-4 overflow-y-auto space-y-2 bg-white">
//         {chatMessages.map((msg, idx) => (
//           <div
//             key={idx}
//             className={`flex ${
//               msg.sender === currentUserId ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div
//               className={`p-3 rounded-2xl max-w-[75%] shadow-md ${
//                 msg.sender === currentUserId
//                   ? "bg-blue-500 text-white"
//                   : "bg-gray-200 text-gray-900"
//               }`}
//             >
//               <p className="text-sm break-words">{msg.text}</p>
//               {msg.file && (
//                 <a
//                   href={`https://wasla-deploy.onrender.com${msg.file}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-2 inline-flex items-center gap-1 text-white underline"
//                 >
//                   <Paperclip size={16} />
//                   <span className="text-xs">View File</span>
//                 </a>
//               )}
//               <span className="text-xs block mt-1 text-right opacity-80">
//                 {new Date(msg.createdAt).toLocaleTimeString()}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Input */}
//       <div className="p-4 border-t flex items-center gap-2 bg-gray-100">
//         <input
//           className="flex-grow p-2 border rounded"
//           type="text"
//           placeholder="Type a message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <div className="relative">
//           <input
//             type="file"
//             id="fileUpload"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="hidden"
//           />
//           <label
//             htmlFor="fileUpload"
//             className="cursor-pointer flex items-center gap-1 px-3 py-2 border rounded text-sm text-gray-600 hover:bg-gray-200"
//           >
//             <Paperclip size={16} />
//             Upload
//           </label>
//           {file && (
//             <span className="text-xs text-gray-500 ml-2 max-w-[150px] truncate">
//               {file.name}
//             </span>
//           )}
//         </div>
//         <button
//           onClick={sendMessage}
//           className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//         >
//           Send
//         </button>
//         <div className="p-4 border-t flex items-center justify-end bg-gray-100">
//           {userType === "client" && (
//             <button
//               onClick={handlePay}
//               className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//             >
//               Pay
//             </button>
//           )}
//         </div>
//       </div>

//       {userType !== "client" && (
//         <Dialog
//           open={isDeliverableModalOpen}
//           onClose={() => setIsDeliverableModalOpen(false)}
//           className="relative z-50"
//         >
//           <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
//           <div className="fixed inset-0 flex items-center justify-center p-4">
//             <Dialog.Panel className="w-full max-w-md rounded bg-white p-6">
//               <Dialog.Title className="text-lg font-semibold mb-4">
//                 Upload Final Deliverable
//               </Dialog.Title>
//               <input
//                 type="file"
//                 onChange={(e) => setDeliverableFile(e.target.files[0])}
//               />
//               <div className="mt-4 flex justify-end gap-2">
//                 <button
//                   className="px-4 py-2 rounded bg-gray-200"
//                   onClick={() => setIsDeliverableModalOpen(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className="px-4 py-2 rounded bg-blue-500 text-white"
//                   onClick={uploadFinalDeliverable}
//                 >
//                   Upload
//                 </button>
//               </div>
//             </Dialog.Panel>
//           </div>
//         </Dialog>
//       )}
//     </div>
//   );
// }

// export default ChatArea;
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { io } from "socket.io-client";
import axios from "axios";
import {
  Paperclip,
  Send,
  CreditCard,
  Upload,
  X,
  Eye,
  Download,
} from "lucide-react";
import { Dialog } from "@headlessui/react";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { useNavigate } from "react-router-dom";

import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const socket = io("https://wasla-deploy.onrender.com", {
  withCredentials: true,
  transports: ["websocket", "polling"]
});

function ChatArea({ conversationId, currentUserId, userType }) {
  const { t, i18n } = useTranslation();
  const [chatMessages, setChatMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [isDeliverableModalOpen, setIsDeliverableModalOpen] = useState(false);
  const [deliverableFile, setDeliverableFile] = useState(null);
  const [finalDeliverable, setFinalDeliverable] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const navigate = useNavigate();
  const isRTL = i18n.language === "ar";

  // Custom PDF viewer plugin without print
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    renderToolbar: (Toolbar) => (
      <Toolbar>
        {(slots) => {
          const { Print, ...rest } = slots;
          return (
            <>
              {Object.values(rest).map((Slot, i) => (
                <Slot key={i} />
              ))}
            </>
          );
        }}
      </Toolbar>
    ),
  });

  useEffect(() => {
    if (!conversationId) return;
    socket.emit("join_conversation", conversationId);
    axios
      .get(`https://wasla-deploy.onrender.com/api/direct_chat/messages/${conversationId}`)
      .then((res) => setChatMessages(res.data))
      .catch((err) => console.error("Error fetching messages:", err));
  }, [conversationId]);

  useEffect(() => {
    socket.on("receive_message", (newMsg) => {
      setChatMessages((prev) => [...prev, newMsg]);
    });
    return () => socket.off("receive_message");
  }, []);

  const sendMessage = async () => {
    if (!input.trim() && !file) return;

    setIsUploading(true);
    let fileUrl = null;

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const res = await axios.post(
          "https://wasla-deploy.onrender.com/api/direct_chat/upload",
          formData
        );
        fileUrl = res.data.fileUrl;
      } catch (err) {
        console.error("File upload failed", err);
        // Show error message to user
      }
    }

    const messageData = {
      conversationId,
      senderId: currentUserId,
      userType,
      text: input,
      file: fileUrl,
    };

    socket.emit("send_message", messageData);
    setInput("");
    setFile(null);
    setIsUploading(false);
  };

  const uploadFinalDeliverable = async () => {
    if (!deliverableFile) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("conversationID", conversationId);
    formData.append("chatFile", deliverableFile);

    try {
      const res = await axios.post(
        "https://wasla-deploy.onrender.com/api/direct_chat/send-watermarked-message",
        formData,
        { withCredentials: true }
      );

      setFinalDeliverable(res.data.fileUrl);
      setIsDeliverableModalOpen(false);
      setDeliverableFile(null);
    } catch (err) {
      console.error("Final deliverable upload failed", err);
    } finally {
      setIsUploading(false);
    }
    location.reload();
  };

  const getFileExtension = (path) => path?.split(".").pop().toLowerCase();

  const getWatermarkedPath = (filePath) => {
    if (!filePath) return "";
    const parts = filePath.split("/");
    const filename = parts.pop();
    return [...parts, `watermarked-${filename}`].join("/");
  };

  const handlePay = async () => {
    try {
      if (!conversationId) {
        alert(t("chatPage.conversationError"));
        return;
      }

      const response = await axios.get(
        `https://wasla-deploy.onrender.com/api/direct_chat/conversation/${conversationId}`
      );
      const request = response.data;

      if (!request || !request.budget) {
        alert(t("chatPage.requestDetailsError"));
        return;
      }

      navigate(
        `/payment?amount=${request.budget}&requestId=${request._id}&serviceId=${request.service?._id}&conversationId=${conversationId}`
      );
    } catch (error) {
      console.error("Error fetching request details:", error);
      alert(error.response?.data?.message || t("chatPage.fetchError"));
    }
  };

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (!conversationId) {
    return (
      <div className="flex items-center justify-center h-full bg-white/60 backdrop-blur-[10px]">
        <div className="text-center p-8">
          <div className="w-20 h-20 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-full flex items-center justify-center mx-auto mb-4">
            <Paperclip className="w-8 h-8 text-[#667eea]" />
          </div>
          <h3 className="text-xl font-semibold text-[#1e293b] mb-2">
            {t("chatPage.directChat")}
          </h3>
          <p className="text-[#64748b]">
            Select a conversation to start messaging
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col h-full bg-white/60 backdrop-blur-[10px] ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/20 bg-white/80 backdrop-blur-[10px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">DC</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1e293b]">
                {t("chatPage.directChat")}
              </h2>
              <p className="text-sm text-[#64748b]">{t("chatPage.online")}</p>
            </div>
          </div>

          {userType !== "client" && (
            <button
              onClick={() => setIsDeliverableModalOpen(true)}
              className="bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300"
            >
              <Upload className="w-5 h-5" />
              <span className="hidden sm:inline">
                {t("chatPage.finalDeliverable")}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Final Deliverable Preview */}
      {finalDeliverable && (
        <div className="p-4 border-b border-white/20 bg-gradient-to-r from-[rgba(34,197,94,0.05)] to-[rgba(34,197,94,0.1)]">
          <div className="bg-white/80 backdrop-blur-[10px] rounded-2xl p-4 border border-white/20">
            <h3 className="font-semibold text-[#1e293b] mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#22c55e]" />
              {t("chatPage.finalDeliverablePreview")}
            </h3>
            {getFileExtension(finalDeliverable) === "pdf" ? (
              <div className="h-[400px] border rounded-2xl overflow-hidden">
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
                  <Viewer
                    fileUrl={`https://wasla-deploy.onrender.com${getWatermarkedPath(
                      finalDeliverable
                    )}`}
                    plugins={[defaultLayoutPluginInstance]}
                  />
                </Worker>
              </div>
            ) : (
              <a
                href={`https://wasla-deploy.onrender.com${getWatermarkedPath(
                  finalDeliverable
                )}`}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#667eea] hover:text-[#764ba2] font-medium transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                {t("chatPage.showFinalFile")}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Paperclip className="w-6 h-6 text-[#667eea]" />
              </div>
              <p className="text-[#64748b]">{t("chatPage.noMessages")}</p>
            </div>
          </div>
        ) : (
          chatMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.sender === currentUserId ? "justify-end" : "justify-start"
              } animate-fade-in`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div
                className={`max-w-[75%] p-4 rounded-3xl backdrop-blur-[10px] border shadow-[0_4px_15px_rgba(0,0,0,0.05)] ${
                  msg.sender === currentUserId
                    ? "bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-white/20"
                    : "bg-white/80 text-[#1e293b] border-white/40"
                }`}
              >
                <p className="text-sm leading-relaxed break-words mb-2">
                  {msg.text}
                </p>
                {msg.file && (
                  <a
                    href={`https://wasla-deploy.onrender.com${msg.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                      msg.sender === currentUserId
                        ? "text-white/90 hover:text-white"
                        : "text-[#667eea] hover:text-[#764ba2]"
                    }`}
                  >
                    <Paperclip className="w-4 h-4" />
                    {t("chatPage.viewFile")}
                  </a>
                )}
                <div
                  className={`text-xs mt-2 ${
                    msg.sender === currentUserId
                      ? "text-white/70"
                      : "text-[#64748b]"
                  } ${isRTL ? "text-left" : "text-right"}`}
                >
                  {formatMessageTime(msg.createdAt)}
                </div>
              </div>
            </div>
          ))
        )}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/80 backdrop-blur-[10px] border border-white/40 p-4 rounded-3xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-[#64748b] rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/20 bg-white/80 backdrop-blur-[10px]">
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <div className="bg-white/80 backdrop-blur-[10px] border border-white/40 rounded-2xl p-4 focus-within:border-[#667eea] focus-within:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder={t("chatPage.typeMessage")}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !e.shiftKey && sendMessage()
                  }
                  className="flex-1 bg-transparent border-none outline-none text-[#1e293b] placeholder-[#64748b] resize-none"
                />

                {/* File Upload */}
                <div className="relative">
                  <input
                    type="file"
                    id="fileUpload"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="hidden"
                  />
                  <label
                    htmlFor="fileUpload"
                    className="cursor-pointer p-2 rounded-xl bg-[rgba(102,126,234,0.1)] hover:bg-[rgba(102,126,234,0.2)] text-[#667eea] hover:text-[#764ba2] transition-all duration-300 flex items-center justify-center"
                  >
                    <Paperclip className="w-5 h-5" />
                  </label>
                </div>
              </div>

              {file && (
                <div className="mt-3 flex items-center gap-2 p-2 bg-[rgba(102,126,234,0.1)] rounded-xl">
                  <Paperclip className="w-4 h-4 text-[#667eea]" />
                  <span className="text-sm text-[#1e293b] flex-1 truncate">
                    {file.name}
                  </span>
                  <button
                    onClick={() => setFile(null)}
                    className="p-1 hover:bg-[rgba(102,126,234,0.2)] rounded-lg transition-colors duration-200"
                  >
                    <X className="w-4 h-4 text-[#64748b]" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Send Button */}
          <button
            onClick={sendMessage}
            disabled={(!input.trim() && !file) || isUploading}
            className="w-12 h-12 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-2xl flex items-center justify-center shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Send className="w-5 h-5 text-white" />
          </button>

          {/* Pay Button */}
          {userType === "client" && (
            <button
              onClick={handlePay}
              className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-[0_4px_15px_rgba(34,197,94,0.3)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300"
            >
              <CreditCard className="w-5 h-5" />
              <span className="hidden sm:inline">{t("chatPage.pay")}</span>
            </button>
          )}
        </div>
      </div>

      {/* Final Deliverable Modal */}
      {userType !== "client" && (
        <Dialog
          open={isDeliverableModalOpen}
          onClose={() => setIsDeliverableModalOpen(false)}
          className="relative z-50"
        >
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="w-full max-w-md bg-white/90 backdrop-blur-[10px] rounded-3xl p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              <Dialog.Title className="text-2xl font-bold text-[#1e293b] mb-6 text-center">
                {t("chatPage.uploadFinalDeliverable")}
              </Dialog.Title>

              <div className="mb-6">
                <div className="border-2 border-dashed border-[rgba(102,126,234,0.3)] rounded-2xl p-6 text-center hover:border-[rgba(102,126,234,0.5)] transition-colors duration-300">
                  <input
                    type="file"
                    onChange={(e) => setDeliverableFile(e.target.files[0])}
                    className="hidden"
                    id="deliverableUpload"
                  />
                  <label
                    htmlFor="deliverableUpload"
                    className="cursor-pointer block"
                  >
                    <Upload className="w-8 h-8 text-[#667eea] mx-auto mb-3" />
                    <p className="text-[#1e293b] font-medium">
                      {deliverableFile
                        ? deliverableFile.name
                        : "Click to select file"}
                    </p>
                    <p className="text-[#64748b] text-sm mt-1">
                      PDF, DOC, DOCX files supported
                    </p>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  className="flex-1 py-3 px-4 rounded-2xl bg-[rgba(102,126,234,0.1)] text-[#667eea] font-semibold hover:bg-[rgba(102,126,234,0.2)] transition-all duration-300"
                  onClick={() => setIsDeliverableModalOpen(false)}
                >
                  {t("chatPage.cancel")}
                </button>
                <button
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-semibold shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={uploadFinalDeliverable}
                  disabled={!deliverableFile || isUploading}
                >
                  {isUploading ? "Uploading..." : t("chatPage.upload")}
                </button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      )}

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default ChatArea;
