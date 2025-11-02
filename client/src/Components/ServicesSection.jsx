// import { useState, useEffect } from "react";

// import Category from "./Category";
// import FilterSection from "./FilterSection";
// import Pagination from "./Pagination";
// import AddService from "./AddService";
// import { Plus, Search } from "lucide-react";
// import { displayFirmService } from "../helperFunctions/PostService";
// import Card from "./Card";
// import { useTranslation } from "react-i18next";

// function ServicesSection({ id }) {
//   const { t, i18n } = useTranslation();
//   const isRTL = i18n.language === "ar";

//   const [services, setServices] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [cardsPerPage, setCardsPerPage] = useState(4);
//   const [isOpen, setIsOpen] = useState(false);

//   // Fetch services from API
//   useEffect(() => {
//     async function fetchServices() {
//       try {
//         const response = await displayFirmService(id);
//         if (response.data) {
//           setServices(response.data);
//         } else {
//           console.warn("No services found in response");
//         }
//       } catch (error) {
//         console.error("Error fetching services:", error);
//       }
//     }
//     fetchServices();
//   }, [id]);

//   // Adjust cards per page based on screen size
//   useEffect(() => {
//     const updateCardsPerPage = () => {
//       setCardsPerPage(window.innerWidth < 768 ? 3 : 4);
//     };

//     updateCardsPerPage();
//     window.addEventListener("resize", updateCardsPerPage);

//     return () => window.removeEventListener("resize", updateCardsPerPage);
//   }, []);

//   // Pagination Logic
//   const lastCardIndex = currentPage * cardsPerPage;
//   const firstCardIndex = lastCardIndex - cardsPerPage;
//   const currentCards = services.slice(firstCardIndex, lastCardIndex);
//   const totalCards = services.length;

//   const pageNumbers = [];
//   for (let i = 1; i <= Math.ceil(totalCards / cardsPerPage); i++) {
//     pageNumbers.push(i);
//   }

//   // Helper function to render sidebar cards (every 3rd card: 3rd, 6th, 9th, etc.)
//   const renderSidebarCards = () => {
//     const sidebarCards = [];
//     for (let i = 2; i < currentCards.length; i += 3) {
//       sidebarCards.push(currentCards[i]);
//     }

//     return sidebarCards.map((service) => (
//       <Card
//         key={service._id}
//         state="product"
//         product={service}
//         profilePic={"https://wasla-deploy.onrender.com" + service.image}
//         serviceID={service._id}
//       />
//     ));
//   };

//   // Helper function to render main grid cards (excluding every 3rd card)
//   const renderCards = () => {
//     if (currentCards.length === 0) {
//       return (
//         <div className="col-span-full text-center py-16">
//           <div className="bg-white/60 backdrop-blur-[10px] border border-white/20 rounded-2xl p-12 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
//             <p className="text-[#64748b] text-lg font-medium">
//               {t("services.noServices")}
//             </p>
//           </div>
//         </div>
//       );
//     }

//     // Filter out every 3rd card (they go to sidebar)
//     const mainGridCards = currentCards.filter(
//       (_, index) => (index + 1) % 3 !== 0
//     );

//     return mainGridCards.map((service) => (
//       <Card
//         key={service._id}
//         state="product"
//         product={service}
//         profilePic={"https://wasla-deploy.onrender.com" + service.image}
//         serviceID={service._id}
//       />
//     ));
//   };

//   return (
//     <div
//       className={`max-w-[78rem] mx-auto relative ${isRTL ? "rtl" : "ltr"}`}
//       dir={isRTL ? "rtl" : "ltr"}
//     >
//       {/* Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-br from-[rgba(102,126,234,0.06)] to-[rgba(118,75,162,0.06)] rounded-full blur-3xl animate-float"></div>
//         <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-[rgba(118,75,162,0.06)] to-[rgba(102,126,234,0.06)] rounded-full blur-3xl animate-float-delayed"></div>
//       </div>

//       {/* Main Layout */}
//       <div className="flex flex-col justify-start md:flex-row gap-8 mt-8">
//         {/* Sidebar (Filters + Every Third Card) */}
//         <div className="w-full md:w-1/3 flex flex-col">
//           <FilterSection>
//             <button
//               className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-lg font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300"
//               onClick={() => setIsOpen(!isOpen)}
//             >
//               {t("services.addServiceButton")}
//               <Plus className="w-5 h-5" />
//             </button>

//             {isOpen && (
//               <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//                 <div className="relative bg-white/95 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.2)] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//                   <button
//                     onClick={() => setIsOpen(false)}
//                     className="absolute top-4 right-4 z-10 w-10 h-10 bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white rounded-full flex items-center justify-center hover:shadow-[0_4px_15px_rgba(239,68,68,0.4)] transition-all duration-300 text-xl"
//                   >
//                     ×
//                   </button>
//                   <AddService status="add" firmId={id} />
//                 </div>
//               </div>
//             )}
//           </FilterSection>

//           {/* Third Cards Column */}
//           <div className="mt-8 space-y-8">{renderSidebarCards()}</div>
//         </div>

//         {/* Services Display */}
//         <div className="w-full md:w-3/4">
//           {/* Search Bar */}
//           <form className="hidden lg:block mb-8">
//             <div className="relative">
//               <Search
//                 className={`absolute top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748b] ${
//                   isRTL ? "right-4" : "left-4"
//                 }`}
//               />
//               <input
//                 className={`w-full bg-white/80 backdrop-blur-[10px] border-2 border-white/20 rounded-full ${
//                   isRTL ? "pr-12 pl-20" : "pl-12 pr-20"
//                 } py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none shadow-[0_4px_20px_rgba(102,126,234,0.1)]`}
//                 placeholder={t("services.search.placeholder")}
//               />
//               <button
//                 className={`absolute top-1/2 transform -translate-y-1/2 ${
//                   isRTL ? "left-2" : "right-2"
//                 } bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full font-semibold hover:shadow-[0_4px_15px_rgba(102,126,234,0.3)] transition-all duration-300 flex items-center gap-2`}
//                 type="button"
//               >
//                 <Search className="w-4 h-4" />
//                 {t("services.search.button")}
//               </button>
//             </div>
//           </form>

//           {/* Service Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {renderCards()}
//           </div>
//         </div>
//       </div>

//       {/* Pagination */}
//       <div className="w-full flex justify-center md:justify-end mt-12">
//         <Pagination
//           pagenumbers={pageNumbers}
//           setPageNumber={setCurrentPage}
//           currentPage={currentPage}
//         />
//       </div>

//       <style>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           33% { transform: translateY(-15px) rotate(1deg); }
//           66% { transform: translateY(-8px) rotate(-1deg); }
//         }

//         @keyframes float-delayed {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           33% { transform: translateY(-10px) rotate(-1deg); }
//           66% { transform: translateY(-20px) rotate(1deg); }
//         }

//         .animate-float {
//           animation: float 25s ease-in-out infinite;
//         }

//         .animate-float-delayed {
//           animation: float-delayed 30s ease-in-out infinite;
//           animation-delay: -15s;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ServicesSection;
import { useState, useEffect } from "react";

import Category from "./Category";
import FilterSection from "./FilterSection";
import Pagination from "./Pagination";
import AddService from "./AddService";
import { Plus, Search } from "lucide-react";
import { displayFirmService } from "../helperFunctions/PostService";
import Card from "./Card";
import { useTranslation } from "react-i18next";

function ServicesSection({ id }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const [services, setServices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(6); // Changed to 6 for 3-column layout
  const [isOpen, setIsOpen] = useState(false);

  // Fetch services from API
  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await displayFirmService(id);
        if (response.data) {
          setServices(response.data);
        } else {
          console.warn("No services found in response");
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    }
    fetchServices();
  }, [id]);

  // Adjust cards per page based on screen size
  useEffect(() => {
    const updateCardsPerPage = () => {
      setCardsPerPage(window.innerWidth < 768 ? 3 : 6); // 3 for mobile, 6 for desktop
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);

    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  // Pagination Logic
  const lastCardIndex = currentPage * cardsPerPage;
  const firstCardIndex = lastCardIndex - cardsPerPage;
  const currentCards = services.slice(firstCardIndex, lastCardIndex);
  const totalCards = services.length;

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(totalCards / cardsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div
      className={`max-w-[78rem] mx-auto relative ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-br from-[rgba(102,126,234,0.06)] to-[rgba(118,75,162,0.06)] rounded-full blur-3xl animate-float"></div> */}
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-[rgba(118,75,162,0.06)] to-[rgba(102,126,234,0.06)] rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Top Section - Search and Add Service Button */}
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-between mt-8 mb-6">
        {/* Search Section */}
        <div className="flex-1 max-w-3xl">
          <form className="mb-0">
            <div className="relative">
              <Search
                className={`absolute top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748b] ${
                  isRTL ? "right-4" : "left-4"
                }`}
              />
              <input
                className={`w-full bg-white/80 backdrop-blur-[10px] border-2 border-white/20 rounded-full ${
                  isRTL ? "pr-12 pl-20" : "pl-12 pr-20"
                } py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none shadow-[0_4px_20px_rgba(102,126,234,0.1)]`}
                placeholder={t("services.search.placeholder")}
              />
              <button
                className={`absolute top-1/2 transform -translate-y-1/2 ${
                  isRTL ? "left-2" : "right-2"
                } bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full font-semibold hover:shadow-[0_4px_15px_rgba(102,126,234,0.3)] transition-all duration-300 flex items-center gap-2`}
                type="button"
              >
                <Search className="w-4 h-4" />
                {t("services.search.button")}
              </button>
            </div>
          </form>
        </div>

        {/* Add Service Button Section */}
        <div className="flex-shrink-0 lg:min-w-96">
          <FilterSection>
            <button
              className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-lg font-semibold py-[1.4rem] px-10 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {t("services.addServiceButton")}
              <Plus className="w-5 h-5" />
            </button>
          </FilterSection>
        </div>
      </div>

      {/* Bottom Section - Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {currentCards.length > 0 ? (
          currentCards.map((service) => (
            <div key={service._id} className="flex justify-center">
              <Card
                state="product"
                product={service}
                profilePic={"https://wasla-deploy.onrender.com" + service.image}
                serviceID={service._id}
              />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="bg-white/60 backdrop-blur-[10px] border border-white/20 rounded-2xl p-12 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
              <p className="text-[#64748b] text-lg font-medium">
                {t("services.noServices")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="w-full flex justify-center mt-8">
        <Pagination
          pagenumbers={pageNumbers}
          setPageNumber={setCurrentPage}
          currentPage={currentPage}
        />
      </div>

      {/* Add Service Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="relative bg-white/95 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.2)] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white rounded-full flex items-center justify-center hover:shadow-[0_4px_15px_rgba(239,68,68,0.4)] transition-all duration-300 text-xl"
            >
              ×
            </button>
            <AddService status="add" firmId={id} />
          </div>
        </div>
      )}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(1deg); }
          66% { transform: translateY(-8px) rotate(-1deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(-1deg); }
          66% { transform: translateY(-20px) rotate(1deg); }
        }
        
        .animate-float {
          animation: float 25s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite;
          animation-delay: -15s;
        }
      `}</style>
    </div>
  );
}

export default ServicesSection;
