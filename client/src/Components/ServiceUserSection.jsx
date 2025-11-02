// import { useState, useEffect } from "react";
// import UserServiceCard from "./UserServiceCard";
// import Category from "./Category";
// import FilterSection from "./FilterSection";
// import Pagination from "./Pagination";
// import { Search } from "lucide-react";
// import { displayFirmService } from "../helperFunctions/PostService";

// const categories = [
//   { name: "Category", items: ["All", "Price", "Rating", "Favorited"] },
//   { name: "Stock Status", items: ["In Stock", "Out of Stock"] },
// ];

// function ServicesSection({ id }) {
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
//           setServices(response.data); // ✅ Store received data in state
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

//   return (
//     <div className="max-w-[78rem] mx-auto">
//       {/* Main Layout */}
//       <div className="flex flex-col justify-center md:flex-row gap-5 mt-5">
//         {/* Sidebar (Filters) */}
//         {/* <div className="w-full md:w-1/3">
//           <FilterSection>
//             <Category categories={categories} />
//           </FilterSection>
//         </div> */}

//         {/* Services Display */}
//         <div className="w-full md:w-3/4">
//           {/* Search Bar */}
//           <form className="hidden lg:block mb-[2rem]">
//             <div className="relative">
//               <input
//                 className="w-[99%] py-3 px-2 pl-10 rounded-full border text-sm text-black"
//                 placeholder="Search for a Service"
//               />
//               <button
//                 className="absolute top-1.5 right-3 flex items-center rounded-full bg-[rgba(91,184,255,1)] py-2.5 px-4 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
//                 type="button"
//               >
//                 <Search className="mr-2 w-4 h-4 text-white" />
//                 Search
//               </button>
//             </div>
//           </form>

//           {/* Service Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {currentCards.length > 0 ? (
//               currentCards.map((service) => (
//                 <UserServiceCard
//                   key={service._id}
//                   state="product"
//                   product={service}
//                   profilePic={"https://wasla-deploy.onrender.com" + service.image}
//                   serviceID={service._id}
//                 />
//               ))
//             ) : (
//               <p className="text-center text-gray-500">
//                 No services available.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Pagination */}
//       <div className="w-full flex justify-center md:justify-end mt-5">
//         <Pagination
//           pagenumbers={pageNumbers}
//           setPageNumber={setCurrentPage}
//           currentPage={currentPage}
//         />
//       </div>
//     </div>
//   );
// }

// export default ServicesSection;
import { useState, useEffect } from "react";
import UserServiceCard from "./UserServiceCard";
import Category from "./Category";
import FilterSection from "./FilterSection";
import Pagination from "./Pagination";
import { Search } from "lucide-react";
import { displayFirmService } from "../helperFunctions/PostService";

const categories = [
  { name: "Category", items: ["All", "Price", "Rating", "Favorited"] },
  { name: "Stock Status", items: ["In Stock", "Out of Stock"] },
];

function ServicesSection({ id }) {
  const [services, setServices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [isOpen, setIsOpen] = useState(false);

  // Fetch services from API
  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await displayFirmService(id);
        if (response.data) {
          setServices(response.data); // ✅ Store received data in state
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
      setCardsPerPage(window.innerWidth < 768 ? 3 : 4);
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
    <div className="max-w-[78rem] mx-auto relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-br from-[rgba(102,126,234,0.06)] to-[rgba(118,75,162,0.06)] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-[rgba(118,75,162,0.06)] to-[rgba(102,126,234,0.06)] rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col justify-center md:flex-row gap-8 mt-8">
        {/* Sidebar (Filters) */}
        <div className="w-full md:w-1/3">
          <FilterSection>
            <Category categories={categories} />
          </FilterSection>
        </div>

        {/* Services Display */}
        <div className="w-full md:w-2/3">
          {/* Search Bar */}
          <form className="hidden lg:block mb-8">
            <div className="relative">
              <Search className="absolute top-1/2 transform -translate-y-1/2 left-4 w-5 h-5 text-[#64748b]" />
              <input
                className="w-full bg-white/80 backdrop-blur-[10px] border-2 border-white/20 rounded-full pl-12 pr-20 py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none shadow-[0_4px_20px_rgba(102,126,234,0.1)]"
                placeholder="Search for a Service"
              />
              <button
                className="absolute top-1/2 transform -translate-y-1/2 right-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full font-semibold hover:shadow-[0_4px_15px_rgba(102,126,234,0.3)] transition-all duration-300 flex items-center gap-2"
                type="button"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </form>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {currentCards.length > 0 ? (
              currentCards.map((service) => (
                <div key={service._id} className="flex justify-center">
                  <UserServiceCard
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
                    No services available.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="w-full flex justify-center md:justify-end mt-12">
        <Pagination
          pagenumbers={pageNumbers}
          setPageNumber={setCurrentPage}
          currentPage={currentPage}
        />
      </div>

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
