import { useEffect, useState } from "react";
import Category from "../Components/Category";
import FilterSection from "../Components/FilterSection";
import FirmCard from "../Components/FirmCard";
import Header from "../Components/Header";
import Pagination from "../Components/Pagination";
import { useNavigate } from "react-router-dom";
import { SendRequest } from "../helperFunctions/SendRequestForFirmsListr";
import { sendRequestByName } from "../helperFunctions/SendRequestForFirmsListr";
import { useLocation } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Award,
  Users,
  Loader2,
} from "lucide-react";

function FirmsPage() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [accountingFirms, setAccountingFirms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState(
    JSON.parse(localStorage.getItem("filters")) ?? {}
  );
  console.log("====");
  console.log(selectedFilters);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const firmName = queryParams.get("firmName");

  // Fetch firms by name if firmName parameter exists
  if (queryParams.has("firmName")) {
    useEffect(() => {
      const fetchData = async () => {
        try {
          const data = await sendRequestByName(firmName);

          if (data !== "404") {
            console.log(data.data);
            const firmsArray = Array.isArray(data.data) ? data.data : [data];

            setAccountingFirms(firmsArray);
          } else {
            setError("Failed to fetch firms.");
          }
        } catch (error) {
          setError(
            "An error occurred while fetching dataxxxxxxxx.+" + error.message
          );
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, []);
  } else {
    // Fetch all firms if no firmName parameter
    useEffect(() => {
      const fetchData = async () => {
        try {
          const data = await SendRequest();

          if (data !== "404") {
            const firmsArray = Array.isArray(data.data) ? data.data : [data];

            setAccountingFirms(firmsArray);
          } else {
            setError("Failed to fetch firms.");
          }
        } catch (error) {
          setError("An error occurred while fetching data.");
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, []);
  }

  // Fetch filter criteria
  useEffect(() => {
    const fetchCriteria = async () => {
      try {
        const response = await fetch(
          "https://wasla-deploy.onrender.com/api/client/filterCriteria"
        );
        const data = await response.json();

        setCategories(data);
      } catch (error) {
        console.error("Error fetching filter criteria:", error);
      }
    };

    fetchCriteria();
  }, []);

  // Handle applying filters
  const handleApplyFilters = async () => {
    try {
      setLoading(true);
      console.log("received filters", selectedFilters, firmName);
      const response = await fetch("https://wasla-deploy.onrender.com/api/client/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ firmName, selectedFilters }),
        credentials: "include",
      });
      const data = await response.json();
      if (data !== "404") {
        console.log(data);
        const firmsArray = Array.isArray(data.data) ? data.data : [data];
        setAccountingFirms(firmsArray);
        setCurrentPage(1);
      } else {
        setError("Failed to fetch firms.");
      }
      localStorage.setItem("filters", JSON.stringify(selectedFilters));
    } catch (error) {
      console.error("Error applying filters:", error);
      setError("Failed to apply filters");
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (filters) => {
    setSelectedFilters(filters);
  };

  // Update cards per page based on window size
  useEffect(() => {
    const updateCardsPerPage = () => {
      setCardsPerPage(window.innerWidth < 768 ? 3 : 4);
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);

    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  // Calculate pagination
  const lastCardIndex = currentPage * cardsPerPage;
  const firstCardIndex = lastCardIndex - cardsPerPage;
  const currentCards =
    accountingFirms.length > 0
      ? accountingFirms.slice(firstCardIndex, lastCardIndex)
      : [];

  // Loading, error, and empty state handling
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[#f1f5f9] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-[#764ba2]/10 to-[#667eea]/10 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <Loader2 className="w-16 h-16 animate-spin text-[#667eea] mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-[#1e293b] mb-2">
              Loading...
            </h2>
            <p className="text-[#64748b]">
              Please wait while we fetch the latest data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[#f1f5f9]">
        <Header />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center max-w-md mx-auto p-8 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-500 text-2xl">⚠️</span>
            </div>
            <h2 className="text-xl font-bold text-[#1e293b] mb-2">
              Error: {error}
            </h2>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#667eea]/30 transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (accountingFirms.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[#f1f5f9]">
        <Header />
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-[#667eea]" />
          </div>
          <h3 className="text-2xl font-bold text-[#1e293b] mb-2">
            No firms found.
          </h3>
          <p className="text-[#64748b]">Try adjusting your search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[#f1f5f9] relative overflow-hidden mt-20">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-[#667eea]/5 to-[#764ba2]/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-[#764ba2]/5 to-[#667eea]/5 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-[#667eea]/3 to-[#764ba2]/3 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <Header />

      {/* Main Content */}
      <div className="relative z-10 max-w-[86%] mx-auto mt-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
              Find Your Perfect
            </span>
            <br />
            <span className="text-[#1e293b]">Accounting Partner</span>
          </h1>
          <p className="text-xl text-[#64748b] max-w-3xl mx-auto leading-relaxed">
            Discover top-rated accounting firms that align with your business
            needs and values
          </p>
          {firmName && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-white/20">
              <Search className="w-5 h-5 text-[#667eea]" />
              <span className="text-[#1e293b] font-medium">
                Results for "{firmName}"
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-col md:flex-row gap-10 flex-wrap">
          {/* Filter Section - Using your original components with styling */}
          <div className="w-full md:w-auto">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl shadow-[#667eea]/5 sticky top-8 p-6 filter-section-wrapper">
              <FilterSection>
                <Category
                  categories={categories}
                  onFilterChange={handleFilterChange}
                />
                <button
                  className="bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-[1.2rem] font-semibold mt-4 rounded-2xl py-3 px-6 w-full hover:shadow-lg hover:shadow-[#667eea]/30 transform hover:scale-[1.02] transition-all duration-300"
                  onClick={handleApplyFilters}
                >
                  Apply Filters
                </button>
              </FilterSection>
            </div>
          </div>

          {/* Firms Display */}
          <div className="flex flex-col gap-3 w-full md:w-auto flex-1">
            {currentCards.map((firm, index) => {
              return (
                <div
                  key={firm._id || index}
                  onClick={() => navigate(`/FirmProfile/${firm._id}`)}
                  className="group bg-white/80 backdrop-blur-xl rounded-3xl border border-white/20 shadow-xl shadow-[#667eea]/5 hover:shadow-2xl hover:shadow-[#667eea]/10 p-6 cursor-pointer transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center shadow-lg">
                      {firm.image &&
                      firm.image !==
                        "https://wasla-deploy.onrender.com/uploads/DefualtUserPicture.jpg" ? (
                        <img
                          src={
                            firm.image.startsWith("http")
                              ? firm.image
                              : "https://wasla-deploy.onrender.com" + firm.image
                          }
                          alt={firm.firmName || "Unknown Firm"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white font-bold text-xl">
                          {(firm.firmName || "U").charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-[#1e293b] group-hover:text-[#667eea] transition-colors duration-300">
                          {firm.firmName || "Unknown Firm"}
                        </h3>
                        {firm.isVerified && (
                          <div className="bg-[#22c55e]/10 p-1 rounded-full">
                            <Award className="w-4 h-4 text-[#22c55e]" />
                          </div>
                        )}
                      </div>

                      <p className="text-[#64748b] text-sm mb-4 line-clamp-3 leading-relaxed">
                        {firm.description || "No description available"}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="text-[#667eea] font-semibold text-sm group-hover:translate-x-1 transition-transform duration-300">
                          View Details →
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination */}
        <div className="w-full flex justify-center md:justify-end mt-5">
          <Pagination
            pagenumbers={
              accountingFirms.length > 0
                ? [
                    ...Array(
                      Math.ceil(accountingFirms.length / cardsPerPage)
                    ).keys(),
                  ].map((i) => i + 1)
                : [1]
            }
            setPageNumber={setCurrentPage}
            currentPage={currentPage}
          />
        </div>
      </div>

      {/* Floating Animations Styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(-180deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(90deg);
          }
        }

        .animate-float {
          animation: float 25s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite;
          animation-delay: 5s;
        }

        .animate-float-slow {
          animation: float-slow 35s ease-in-out infinite;
          animation-delay: 10s;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

export default FirmsPage;
