// import filterImg from "../Assets/filter.svg";
// function FilterSection({ children }) {
//   return (
//     <div className="flex flex-col max-w-[25rem] ">
//       <div className="w-[20rem] flex flex-row">
//         {/* <img src={filterImg} alt="" className="mt-2 mr-3 h-[2.5rem]" />

import { useTranslation } from "react-i18next";

//         <label className="text-[2.5rem] bolder-1">Filters</label> */}
//       </div>
//       {children}
//     </div>
//   );
// }

// export default FilterSection;
export default function FilterSection({ children }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <div
      className={`flex flex-col max-w-[25rem] relative ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-2xl animate-float"></div>
      </div>

      {/* Custom Children Content */}
      <div className="space-y-6">{children}</div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(1deg);
          }
          66% {
            transform: translateY(-5px) rotate(-1deg);
          }
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
