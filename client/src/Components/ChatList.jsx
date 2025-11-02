// import { Search } from "lucide-react";
// import { useEffect, useState } from "react";
// import { useLocation, Link } from "react-router-dom";
// import { listUserChat } from "../helperFunctions/UserChat";
// import { listFirmChat } from "../helperFunctions/FirmChat";

// function ChatList({ onSelectConversation }) {
//   const [clients, setClients] = useState([]);
//   const location = useLocation();
//   const pathSegments = location.pathname.split("/");
//   const userType = pathSegments[pathSegments.length - 1]; // "client" or "firm"
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const fetchConversations = async () => {
//       const data =
//         userType === "client" ? await listUserChat() : await listFirmChat();
//       if (data !== "400") {
//         setClients(data);
//       } else {
//         console.error("Something went wrong while fetching chats.");
//       }
//     };

//     fetchConversations();
//   }, [userType]);

//   const filteredClients = clients.filter((c) => {
//     let name;
//     if (userType === "client") {
//       name = c.firm?.name;
//     } else {
//       name = c.client?.name;
//     }

//     const normalizedName = name ? name.toLowerCase() : "";
//     return normalizedName.includes(searchTerm.toLowerCase());
//   });

//   return (
//     <div className="w-[30rem] flex flex-col border-r py-2 px-4">
//       {/* Search Bar */}
//       <div className="relative">
//         <input
//           type="text"
//           placeholder="Search"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full py-2 px-4.5 pl-10 rounded-full border text-sm text-black"
//         />
//         <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-black" />
//       </div>

//       {/* Header */}
//       <div className="flex flex-row justify-between w-full px-1">
//         <h2 className="font-semibold text-lg mt-4 mb-2">
//           {userType === "client" ? "Firms" : "Clients"}
//         </h2>
//         <Link className="font-semibold mt-[1.8rem] mb-2">Requests</Link>
//       </div>

//       {/* Conversation List */}
//       <div className="overflow-y-auto max-h-[calc(100vh-130px)]">
//         {filteredClients.map((client) => {
//           const convId = client._id;
//           const avatar =
//             userType === "client"
//               ? "https://wasla-deploy.onrender.com" + client.firm?.accountingFirm?.image
//               : "https://wasla-deploy.onrender.com/uploads/1741213972306.jpg";

//           const name =
//             userType === "client" ? client.firm?.name : client.client?.name;

//           return (
//             <div
//               key={convId}
//               className="flex items-center py-3 border-b cursor-pointer hover:bg-gray-100"
//               onClick={() => onSelectConversation(convId)}
//             >
//               <div className="mr-3">
//                 <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
//                   <img
//                     src={avatar}
//                     alt="User avatar"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>
//               <div className="flex-grow min-w-0">
//                 <div className="flex items-center justify-between">
//                   <h3 className="font-medium text-sm truncate">{name}</h3>
//                   <span className="text-xs text-gray-500">
//                     {new Date(client.createdAt).toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })}
//                   </span>
//                 </div>
//                 <p className="text-xs text-gray-500 truncate">
//                   {client.lastMessage || "No messages yet"}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default ChatList;
import { Search, Plus, Filter } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, Link } from "react-router-dom";
import { listUserChat } from "../helperFunctions/UserChat";
import { listFirmChat } from "../helperFunctions/FirmChat";

function ChatList({ onSelectConversation }) {
  const { t, i18n } = useTranslation();
  const [clients, setClients] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const location = useLocation();
  const pathSegments = location.pathname.split("/");
  const userType = pathSegments[pathSegments.length - 1]; // "client" or "firm"
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    const fetchConversations = async () => {
      setIsLoading(true);
      try {
        const data =
          userType === "client" ? await listUserChat() : await listFirmChat();
        if (data !== "400") {
          setClients(data);
        } else {
          console.error("Something went wrong while fetching chats.");
        }
      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchConversations();
  }, [userType]);

  const filteredClients = clients.filter((c) => {
    let name;
    if (userType === "client") {
      name = c.firm?.name;
    } else {
      name = c.client?.name;
    }

    const normalizedName = name ? name.toLowerCase() : "";
    return normalizedName.includes(searchTerm.toLowerCase());
  });

  const handleSelectConversation = (convId) => {
    setSelectedId(convId);
    onSelectConversation(convId);
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) return t("chatPage.now");
    if (diffInHours < 24)
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    if (diffInHours < 48) return t("chatPage.yesterday");
    return date.toLocaleDateString();
  };

  return (
    <div className="h-full flex flex-col bg-white/60 backdrop-blur-[10px] border-r border-white/20">
      {/* Header */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
            {t("chatPage.title")}
          </h1>
          <button className="w-10 h-10 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-2xl flex items-center justify-center shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder={t("chatPage.search")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full py-3 ${
              isRTL ? "pr-12 pl-4" : "pl-12 pr-4"
            } rounded-2xl border border-white/20 bg-white/80 backdrop-blur-[10px] text-[#1e293b] placeholder-[#64748b] focus:outline-none focus:border-[#667eea] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300`}
          />
          <Search
            className={`absolute ${
              isRTL ? "right-4" : "left-4"
            } top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748b]`}
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h2 className="font-semibold text-lg text-[#1e293b]">
              {userType === "client"
                ? t("chatPage.firms")
                : t("chatPage.clients")}
            </h2>
            <span className="bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] text-[#667eea] px-3 py-1 rounded-full text-sm font-medium border border-[rgba(102,126,234,0.2)]">
              {filteredClients.length}
            </span>
          </div>
          <Link
            to="/requests"
            className="text-[#667eea] hover:text-[#764ba2] font-medium text-sm transition-colors duration-300"
          >
            {t("chatPage.requests")}
          </Link>
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[rgba(102,126,234,0.1)] rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-[rgba(102,126,234,0.1)] rounded-lg w-3/4 mb-2"></div>
                    <div className="h-3 bg-[rgba(102,126,234,0.1)] rounded-lg w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-[#667eea]" />
            </div>
            <h3 className="text-lg font-semibold text-[#1e293b] mb-2">
              No conversations found
            </h3>
            <p className="text-[#64748b] text-sm">
              Start a new conversation to get started
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-2">
            {filteredClients.map((client) => {
              const convId = client._id;
              const avatar =
                userType === "client"
                  ? "https://wasla-deploy.onrender.com" + client.firm?.accountingFirm?.image
                  : "https://wasla-deploy.onrender.com/uploads/1741213972306.jpg";
              const name =
                userType === "client" ? client.firm?.name : client.client?.name;
              const isSelected = selectedId === convId;

              return (
                <div
                  key={convId}
                  className={`flex items-center p-4 rounded-2xl cursor-pointer transition-all duration-300 group ${
                    isSelected
                      ? "bg-gradient-to-r from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] border-[rgba(102,126,234,0.3)] shadow-[0_4px_15px_rgba(102,126,234,0.1)]"
                      : "bg-white/40 hover:bg-white/80 border-transparent hover:border-white/40 hover:shadow-[0_4px_15px_rgba(102,126,234,0.05)]"
                  } border backdrop-blur-[10px]`}
                  onClick={() => handleSelectConversation(convId)}
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] flex items-center justify-center overflow-hidden border border-white/20">
                      <img
                        src={avatar}
                        alt={name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            name || "User"
                          )}&background=667eea&color=ffffff&size=48`;
                        }}
                      />
                    </div>
                    {/* Online indicator */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#22c55e] border-2 border-white rounded-full"></div>
                  </div>

                  <div className={`flex-1 min-w-0 ${isRTL ? "mr-4" : "ml-4"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <h3
                        className={`font-semibold text-[#1e293b] truncate ${
                          isSelected
                            ? "text-[#667eea]"
                            : "group-hover:text-[#667eea]"
                        } transition-colors duration-300`}
                      >
                        {name || "Unknown User"}
                      </h3>
                      <span className="text-xs text-[#64748b] font-medium">
                        {formatTime(client.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-[#64748b] truncate">
                      {client.lastMessage || t("chatPage.noMessages")}
                    </p>
                  </div>

                  {/* Unread indicator */}
                  {client.unreadCount > 0 && (
                    <div className="w-6 h-6 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {client.unreadCount > 9 ? "9+" : client.unreadCount}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatList;
