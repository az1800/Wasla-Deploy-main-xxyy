import React, { useState, useEffect, useContext, useRef } from "react";
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Search,
  Filter,
} from "lucide-react";
import { LanguageContext } from "../Contexts/LanguageContext";

// Enhanced FAQ Card Component with intersection observer
function FAQCard({ Title, Subtitle, isOpen, onToggle, index }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useContext(LanguageContext);

  // Use Intersection Observer to detect visibility of the card
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true); // Set to visible when the card enters the viewport
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the card is visible
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current); // Clean up observer on component unmount
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`
        bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1
        ${isOpen ? "border-blue-500 shadow-xl shadow-blue-100" : ""}
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        ${language === "Ar" ? "text-right" : "text-left"}
      `}
      style={{
        transitionDelay: `${index * 100}ms`,
        direction: language === "Ar" ? "rtl" : "ltr",
      }}
    >
      <button
        className="flex items-center justify-between p-6 w-full text-left bg-none border-none cursor-pointer transition-colors duration-300 hover:bg-blue-50/50"
        onClick={onToggle}
      >
        <div className="flex items-center gap-4 flex-1">
          <HelpCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 leading-6">
              {Title}
            </h3>
          </div>
        </div>
        <div
          className={`flex items-center text-gray-500 transition-all duration-300 ${
            isOpen ? "text-blue-600 rotate-180" : ""
          }`}
        >
          {isOpen ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-6 pb-6 border-t border-gray-100">
          <p className="text-gray-600 leading-relaxed mt-4">{Subtitle}</p>
        </div>
      </div>
    </div>
  );
}

// Enhanced Pagination Component
function Pagination({ pagenumbers, setPageNumber, currentPage }) {
  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        className={`flex items-center justify-center w-10 h-10 border border-gray-200 bg-white rounded-lg cursor-pointer transition-all duration-300 font-medium ${
          currentPage === 1
            ? "opacity-50 cursor-not-allowed"
            : "hover:border-blue-600 hover:bg-blue-50"
        }`}
        onClick={() => currentPage > 1 && setPageNumber(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ‹
      </button>

      {pagenumbers.map((number) => (
        <button
          key={number}
          className={`flex items-center justify-center w-10 h-10 border rounded-lg cursor-pointer transition-all duration-300 font-medium ${
            currentPage === number
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-gray-200 bg-white hover:border-blue-600 hover:bg-blue-50"
          }`}
          onClick={() => setPageNumber(number)}
        >
          {number}
        </button>
      ))}

      <button
        className={`flex items-center justify-center w-10 h-10 border border-gray-200 bg-white rounded-lg cursor-pointer transition-all duration-300 font-medium ${
          currentPage === pagenumbers.length
            ? "opacity-50 cursor-not-allowed"
            : "hover:border-blue-600 hover:bg-blue-50"
        }`}
        onClick={() =>
          currentPage < pagenumbers.length && setPageNumber(currentPage + 1)
        }
        disabled={currentPage === pagenumbers.length}
      >
        ›
      </button>
    </div>
  );
}

function FAQsSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(6);
  const [faqData, setFaqData] = useState([]); // State to store fetched FAQ data
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [openFAQ, setOpenFAQ] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { language } = useContext(LanguageContext);

  // Fetch FAQ data from the backend when the component loads (EXACT same as old component)
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const response = await fetch("https://wasla-deploy.onrender.com/api/faq", {
          method: "GET", // Use GET to retrieve FAQs
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // Include credentials if needed
        });

        if (response.ok) {
          const data = await response.json(); // Parse the response JSON
          setFaqData(data); // Store the fetched FAQs in state
          setFilteredData(data); // Initialize filtered data
        } else {
          console.error("Failed to fetch FAQs:", response.statusText);
        }
      } catch (error) {
        console.error("Network error:", error);
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchFAQs();
  }, []); // Empty dependency array ensures this runs only once on mount

  // Filter FAQs based on search and category
  useEffect(() => {
    let filtered = faqData;

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          (language === "En" ? item.title : item.titleArabic)
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (language === "En" ? item.subtitle : item.subtitleArabic)
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    setFilteredData(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, faqData, language]);

  // Pagination logic (EXACT same as old component)
  const lastCardIndex = currentPage * cardsPerPage;
  const firstCardIndex = lastCardIndex - cardsPerPage;
  const currentCards = filteredData.slice(firstCardIndex, lastCardIndex);
  const totalCards = filteredData.length;

  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalCards / cardsPerPage); i++) {
    pageNumbers.push(i);
  }

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const categories = [
    {
      value: "all",
      label: language === "En" ? "All Categories" : "جميع الفئات",
    },
    { value: "matching", label: language === "En" ? "Matching" : "المطابقة" },
    { value: "services", label: language === "En" ? "Services" : "الخدمات" },
    { value: "pricing", label: language === "En" ? "Pricing" : "التسعير" },
    {
      value: "verification",
      label: language === "En" ? "Verification" : "التحقق",
    },
    { value: "support", label: language === "En" ? "Support" : "الدعم" },
    { value: "security", label: language === "En" ? "Security" : "الأمان" },
  ];

  // Display loading state while fetching data (EXACT same as old component)
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-lg text-gray-600">Loading FAQs...</div>
        </div>
      </div>
    );
  }

  // Display message if no FAQs are found (EXACT same as old component)
  if (faqData.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-lg text-gray-600">No FAQs found.</div>
      </div>
    );
  }

  return (
    <div
      className={`max-w-6xl mx-auto px-4 py-16 bg-gradient-to-br from-blue-50/30 to-purple-50/30 min-h-screen ${
        language === "Ar" ? "text-right" : "text-left"
      }`}
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-4">
          {language === "En" ? "FAQ" : "الأسئلة الشائعة"}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {language === "En"
            ? "Find answers to common questions about our platform and services"
            : "اعثر على إجابات للأسئلة الشائعة حول منصتنا وخدماتنا"}
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={
              language === "En"
                ? "Search FAQs..."
                : "البحث في الأسئلة الشائعة..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full text-base bg-white transition-all duration-300 focus:outline-none focus:border-blue-600 focus:shadow-lg focus:shadow-blue-100"
          />
        </div>

        <div className="relative min-w-48">
          <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full text-base bg-white cursor-pointer transition-all duration-300 focus:outline-none focus:border-blue-600 focus:shadow-lg focus:shadow-blue-100"
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Info */}
      {(searchTerm || selectedCategory !== "all") && (
        <div className="text-center mb-8">
          <p className="text-gray-600 font-medium">
            {language === "En"
              ? `Showing ${filteredData.length} result${
                  filteredData.length !== 1 ? "s" : ""
                }`
              : `عرض ${filteredData.length} نتيجة`}
          </p>
        </div>
      )}

      {/* FAQ Cards */}
      {filteredData.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <HelpCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-2xl font-semibold mb-2 text-gray-900">
            {language === "En"
              ? "No FAQs found"
              : "لم يتم العثور على أسئلة شائعة"}
          </h3>
          <p className="text-lg">
            {language === "En"
              ? "Try adjusting your search terms or category filter"
              : "حاول تعديل مصطلحات البحث أو فلتر الفئة"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 mb-12">
            {currentCards.map((item, index) => (
              <FAQCard
                key={index}
                Title={language === "En" ? item.title : item.titleArabic}
                Subtitle={
                  language === "En" ? item.subtitle : item.subtitleArabic
                }
                isOpen={openFAQ === firstCardIndex + index}
                onToggle={() => toggleFAQ(firstCardIndex + index)}
                index={index}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            pagenumbers={pageNumbers}
            setPageNumber={setCurrentPage}
            currentPage={currentPage}
          />
        </>
      )}

      {/* Contact CTA */}
      <div className="text-center bg-gradient-to-r from-blue-100/50 to-purple-100/50 p-12 rounded-3xl border border-blue-200/30 mt-16">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {language === "En" ? "Still have questions?" : "لا تزال لديك أسئلة؟"}
        </h3>
        <p className="text-gray-600 mb-8 text-lg">
          {language === "En"
            ? "Our support team is here to help you get the answers you need"
            : "فريق الدعم لدينا هنا لمساعدتك في الحصول على الإجابات التي تحتاجها"}
        </p>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none px-8 py-4 rounded-full font-semibold text-lg cursor-pointer transition-all duration-300 shadow-lg shadow-blue-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-400">
          {language === "En" ? "Contact Support" : "اتصل بالدعم"}
        </button>
      </div>
    </div>
  );
}

export default FAQsSection;
