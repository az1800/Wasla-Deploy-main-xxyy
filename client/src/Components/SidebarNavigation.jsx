// import React from "react";
// import {
//   MessageCircle,
//   Search,
//   Home,
//   Phone,
//   Video,
//   MoreVertical,
//   Paperclip,
//   Smile,
//   Image,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// function SidebarNavigation() {
//   // Sample chat messages

//   return (
//     <>
//       {/* Sidebar */}
//       <div className="w-56 flex flex-col border-r">
//         {/* Logo and navigation */}
//         <div className="bg-[#73B6F9] py-4 flex flex-col h-[95%] w-[50%] items-center m-auto rounded-[25px]">
//           <div className="bg-black rounded-full w-12 h-12 flex items-center justify-center mb-12">
//             <span className="text-white font-bold text-xl">D.</span>
//           </div>

//           <div className="mt-8 w-full">
//             <Link to="/">
//               {" "}
//               <button className="w-full p-3 hover:bg-[#5A94CE] rounded flex justify-center">
//                 <Home color="#1E40AF" />
//               </button>
//             </Link>
//             <button className="w-full p-3 bg-[#5A94CE] rounded flex justify-center mt-2">
//               <MessageCircle color="#1E40AF" />
//             </button>
//           </div>
//           <div className="flex-grow"></div>
//           <button className="w-full p-3 hover:bg-[#5A94CE] rounded flex justify-center mb-4">
//             <MoreVertical color="#1E40AF" />
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default SidebarNavigation;
import React from "react";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  Home,
  MoreVertical,
  User,
  Settings,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function SidebarNavigation() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isRTL = i18n.language === "ar";

  const isActive = (path) => location.pathname.includes(path);

  const navigationItems = [
    {
      icon: Home,
      label: t("chatPage.home"),
      path: "/",
      tooltip: t("chatPage.home"),
    },
    {
      icon: MessageCircle,
      label: t("chatPage.messages"),
      path: "/ChatPage",
      tooltip: t("chatPage.messages"),
    },
  ];

  return (
    <div className="w-20 flex flex-col border-r border-white/20 bg-white/60 backdrop-blur-[10px] relative">
      {/* Logo Section */}
      <div className="flex flex-col items-center py-6">
        <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-2xl w-14 h-14 flex items-center justify-center mb-8 shadow-[0_8px_25px_rgba(102,126,234,0.3)] hover:shadow-[0_12px_35px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300">
          <span className="text-white font-bold text-xl">A</span>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col items-center space-y-4 px-3">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <Link
              key={index}
              to={item.path}
              className="group relative"
              title={item.tooltip}
            >
              <button
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  active
                    ? "bg-gradient-to-br from-[#667eea] to-[#764ba2] shadow-[0_8px_25px_rgba(102,126,234,0.3)] transform -translate-y-1"
                    : "bg-white/80 hover:bg-white hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)] hover:transform hover:-translate-y-1"
                } border border-white/20`}
              >
                <Icon
                  className={`w-5 h-5 transition-all duration-300 ${
                    active
                      ? "text-white"
                      : "text-[#667eea] group-hover:text-[#764ba2]"
                  } group-hover:scale-110`}
                />
              </button>

              {/* Tooltip */}
              <div
                className={`absolute ${
                  isRTL ? "right-full mr-3" : "left-full ml-3"
                } top-1/2 transform -translate-y-1/2 bg-[#1e293b] text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50`}
              >
                {item.label}
                <div
                  className={`absolute top-1/2 transform -translate-y-1/2 w-2 h-2 bg-[#1e293b] rotate-45 ${
                    isRTL ? "right-[-4px]" : "left-[-4px]"
                  }`}
                ></div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col items-center pb-6 px-3 space-y-4">
        <button
          className="w-14 h-14 rounded-2xl bg-white/80 hover:bg-white border border-white/20 flex items-center justify-center hover:shadow-[0_4px_15px_rgba(102,126,234,0.1)] hover:transform hover:-translate-y-1 transition-all duration-300 group"
          title={t("chatPage.more")}
        >
          <MoreVertical className="w-5 h-5 text-[#667eea] group-hover:text-[#764ba2] group-hover:scale-110 transition-all duration-300" />
        </button>

        {/* User Profile Button */}
        <button
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] border border-[rgba(102,126,234,0.2)] flex items-center justify-center hover:from-[rgba(102,126,234,0.2)] hover:to-[rgba(118,75,162,0.2)] hover:border-[rgba(102,126,234,0.3)] hover:transform hover:-translate-y-1 transition-all duration-300 group"
          title="Profile"
        >
          <User className="w-5 h-5 text-[#667eea] group-hover:text-[#764ba2] group-hover:scale-110 transition-all duration-300" />
        </button>
      </div>

      {/* Active Indicator */}
      <div
        className={`absolute top-0 ${
          isRTL ? "left-0" : "right-0"
        } w-1 h-full bg-gradient-to-b from-transparent via-[#667eea] to-transparent opacity-20`}
      ></div>
    </div>
  );
}

export default SidebarNavigation;
