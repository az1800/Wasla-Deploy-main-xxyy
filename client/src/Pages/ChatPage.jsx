// import { useParams } from "react-router-dom";
// import { useState, useContext, useEffect } from "react";
// import SidebarNavigation from "../Components/SidebarNavigation";
// import ChatList from "../Components/ChatList";
// import ChatArea from "../Components/ChatArea";
// import { UserDataContext } from "../helperFunctions/UserContext";

// function ChatPage() {
//   const { userData, setUserData } = useContext(UserDataContext);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUserData(JSON.parse(storedUser));
//     }
//   }, []);

//   const { status } = useParams(); // "client" or "firm"
//   const [selectedConversationId, setSelectedConversationId] = useState(null);

//   // Only define currentUserId if userData exists
//   const currentUserId = userData ? userData._id : null;
//   const userType = status;

//   return (
//     <div className="flex h-screen bg-white w-full overflow-hidden">
//       <SidebarNavigation />

//       <div className="w-[22%] border-r">
//         <ChatList onSelectConversation={setSelectedConversationId} />
//       </div>

//       <div className="flex-grow">
//         {currentUserId && ( // Conditionally render ChatArea
//           <ChatArea
//             conversationId={selectedConversationId}
//             currentUserId={currentUserId}
//             userType={userType}
//           />
//         )}
//         {!currentUserId && (
//           <div>Loading user data...</div> // Or some other placeholder
//         )}
//       </div>
//     </div>
//   );
// }

// export default ChatPage;
import { useParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import SidebarNavigation from "../Components/SidebarNavigation";
import ChatList from "../Components/ChatList";
import ChatArea from "../Components/ChatArea";
import { UserDataContext } from "../helperFunctions/UserContext";

function ChatPage() {
  const { t, i18n } = useTranslation();
  const { userData, setUserData } = useContext(UserDataContext);
  const { status } = useParams(); // "client" or "firm"
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if current language is RTL
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, [setUserData]);

  // Only define currentUserId if userData exists
  const currentUserId = userData ? userData._id : null;
  const userType = status;

  return (
    <>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.08)] to-[rgba(102,126,234,0.08)] rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[rgba(102,126,234,0.03)] to-[rgba(118,75,162,0.03)] rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div
        className={`flex h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] w-full overflow-hidden relative z-10 ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <SidebarNavigation />

        <div className="w-[22%] min-w-[300px]">
          <ChatList onSelectConversation={setSelectedConversationId} />
        </div>

        <div className="flex-grow">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#667eea]/20 border-t-[#667eea] mx-auto mb-4"></div>
                <p className="text-[#64748b] text-center font-medium">
                  {t("chatPage.loadingUser")}
                </p>
              </div>
            </div>
          ) : currentUserId ? (
            <ChatArea
              conversationId={selectedConversationId}
              currentUserId={currentUserId}
              userType={userType}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)] text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">!</span>
                </div>
                <p className="text-[#64748b] font-medium">
                  {t("chatPage.loadingUser")}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom Styles */}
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

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) rotate(-1deg);
          }
          66% {
            transform: translateY(-25px) rotate(1deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-30px) rotate(2deg) scale(1.05);
          }
        }

        .animate-float {
          animation: float 25s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
          animation-delay: -10s;
        }

        .animate-float-slow {
          animation: float-slow 30s ease-in-out infinite;
          animation-delay: -15s;
        }
      `}</style>
    </>
  );
}

export default ChatPage;
