// import React, { useRef, useState, useEffect, useContext } from "react";
// import { Search, User, ChevronDown } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import Logo from "../Assets/image-cache.png";
// import { LanguageContext } from "../Contexts/LanguageContext";
// import { UserDataContext } from "../helperFunctions/UserContext";
// import LogOut from "../helperFunctions/Logout";

// function Header({ className, menuItems = [] }) {
//   const { setUserData, userData } = useContext(UserDataContext);
//   const { language, toggleLanguage } = useContext(LanguageContext);
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [searchExpanded, setSearchExpanded] = useState(false);
//   const [userDropdown, setUserDropdown] = useState(false);
//   const firmName = useRef();

//   const isRTL = language === "Ar";
//   const isLoggedIn = userData ? true : false;

//   const toggleMenu = () => setMenuOpen(!menuOpen);

//   const handleLogOut = async () => {
//     setMenuOpen(false);
//     localStorage.removeItem("user");
//     const logo = await LogOut();
//     setUserData(null);
//     navigate("/");
//   };

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const name = firmName.current.value.trim();
//     if (name !== "") {
//       navigate(`/FirmsPage?firmName=${encodeURIComponent(name)}`);
//     }
//   };

//   return (
//     <>
//       <header className={`header ${className} ${scrolled ? "scrolled" : ""}`}>
//         {/* Logo with hover animation */}
//         <Link to="/" className="logo-container">
//           <img src={Logo} alt="Logo" className="h-14" />
//         </Link>

//         {/* Search Bar */}
//         <div className="search-container">
//           <form onSubmit={handleSearch} className="search-form">
//             <div
//               className={`search-input-wrapper ${
//                 searchExpanded ? "expanded" : ""
//               } ${isRTL ? "rtl" : ""}`}
//             >
//               <Search className="search-icon" />
//               <input
//                 type="text"
//                 placeholder={t("header.search.placeholder")}
//                 className="search-input"
//                 ref={firmName}
//                 onFocus={() => setSearchExpanded(true)}
//                 onBlur={() => setSearchExpanded(false)}
//                 dir={isRTL ? "rtl" : "ltr"}
//               />
//             </div>
//           </form>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="desktop-nav">
//           {/* Menu Items */}
//           {menuItems?.map(({ item, direction }, index) => (
//             <Link key={index} to={direction} className="nav-link">
//               {item}
//             </Link>
//           ))}

//           {/* User Authentication */}
//           {isLoggedIn ? (
//             <>
//               <div className="language-toggle">
//                 <button
//                   onClick={toggleLanguage}
//                   className="language-btn active"
//                 >
//                   {language === "En" ? "عربي" : "English"}
//                 </button>
//               </div>
//               <button onClick={handleLogOut} className="btn-logout">
//                 {t("header.auth.logout")}
//               </button>
//             </>
//           ) : (
//             <div className="auth-buttons">
//               <Link to="/signup-client" className="btn-secondary">
//                 {t("header.auth.signup")}
//               </Link>
//               <Link to="/login-client" className="btn-primary">
//                 {t("header.auth.login")}
//               </Link>

//               {/* Language Toggle */}
//               <div className="language-toggle">
//                 <button
//                   onClick={toggleLanguage}
//                   className="language-btn active"
//                 >
//                   {language === "En" ? "عربي" : "English"}
//                 </button>
//               </div>
//             </div>
//           )}
//         </nav>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="mobile-toggle"
//           onClick={toggleMenu}
//           aria-label="Toggle menu"
//         >
//           <span className={`hamburger ${menuOpen ? "open" : ""}`}>
//             <span></span>
//             <span></span>
//             <span></span>
//           </span>
//         </button>

//         {/* Mobile Menu Overlay */}
//         <div
//           className={`mobile-overlay ${menuOpen ? "open" : ""}`}
//           onClick={toggleMenu}
//         ></div>

//         {/* Mobile Menu */}
//         <nav
//           className={`mobile-menu ${menuOpen ? "open" : ""} ${
//             isRTL ? "rtl" : ""
//           }`}
//         >
//           <div className="mobile-menu-content">
//             {/* Mobile Search */}
//             <form onSubmit={handleSearch} className="mobile-search">
//               <div className={`search-input-wrapper ${isRTL ? "rtl" : ""}`}>
//                 <Search className="search-icon" />
//                 <input
//                   type="text"
//                   placeholder={t("header.search.placeholder")}
//                   className="search-input"
//                   ref={firmName}
//                   dir={isRTL ? "rtl" : "ltr"}
//                 />
//               </div>
//             </form>

//             {/* Mobile Navigation Links */}
//             <div className="mobile-nav-links">
//               {/* Language Toggle - First item in mobile */}
//               <button
//                 onClick={() => {
//                   toggleLanguage();
//                   toggleMenu();
//                 }}
//                 className="mobile-nav-link"
//               >
//                 {language === "En" ? "عربي" : "English"}
//               </button>

//               {/* Authentication Links */}
//               {isLoggedIn ? (
//                 <button onClick={handleLogOut} className="mobile-nav-link">
//                   {t("header.auth.logout")}
//                 </button>
//               ) : (
//                 <>
//                   <Link
//                     to="/signup-client"
//                     className="mobile-nav-link"
//                     onClick={toggleMenu}
//                   >
//                     {t("header.auth.signup")}
//                   </Link>
//                   <Link
//                     to="/login-client"
//                     className="mobile-nav-link"
//                     onClick={toggleMenu}
//                   >
//                     {t("header.auth.login")}
//                   </Link>
//                 </>
//               )}

//               {/* Menu Items */}
//               {menuItems?.map(({ item, direction }, index) => (
//                 <Link
//                   key={index}
//                   to={direction}
//                   className="mobile-nav-link"
//                   onClick={toggleMenu}
//                 >
//                   {item}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </nav>
//       </header>

//       {/* Keep your existing styles - they're already good! */}
//       <style jsx>{`
//         .header {
//           position: fixed;
//           top: 0;
//           left: 0;
//           right: 0;
//           z-index: 1000;
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(10px);
//           border-bottom: 1px solid rgba(0, 0, 0, 0.1);
//           padding: 0rem 2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           min-height: 80px;
//           direction: ltr;
//         }

//         .header.scrolled {
//           background: rgba(255, 255, 255, 0.98);
//           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
//           padding: 0.75rem 2rem;
//           min-height: 70px;
//         }

//         .logo-container {
//           display: flex;
//           align-items: center;
//           cursor: pointer;
//           transition: transform 0.3s ease;
//           text-decoration: none;
//         }

//         .logo-container:hover {
//           transform: scale(1.05);
//         }

//         .header-logo {
//           height: 40px;
//           width: auto;
//           transition: all 0.3s ease;
//         }

//         .search-container {
//           flex: 1;
//           max-width: 500px;
//           margin: 0 2rem;
//         }

//         .search-form {
//           width: 100%;
//         }

//         .search-input-wrapper {
//           position: relative;
//           display: flex;
//           align-items: center;
//           background: white;
//           border: 2px solid #e2e8f0;
//           border-radius: 50px;
//           padding: 0.75rem 1rem;
//           transition: all 0.3s ease;
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
//           direction: ltr;
//         }

//         .search-input-wrapper.rtl {
//           direction: rtl;
//         }

//         .search-input-wrapper.rtl .search-icon {
//           margin-right: 0;
//           margin-left: 0.75rem;
//         }

//         .search-input-wrapper:hover {
//           border-color: #667eea;
//           box-shadow: 0 4px 20px rgba(102, 126, 234, 0.15);
//         }

//         .search-input-wrapper.expanded {
//           border-color: #667eea;
//           box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
//           transform: scale(1.02);
//         }

//         .search-icon {
//           width: 20px;
//           height: 20px;
//           color: #64748b;
//           margin-right: 0.75rem;
//           transition: color 0.3s ease;
//         }

//         .search-input-wrapper:hover .search-icon,
//         .search-input-wrapper.expanded .search-icon {
//           color: #667eea;
//         }

//         .search-input {
//           flex: 1;
//           border: none;
//           outline: none;
//           font-size: 1rem;
//           background: transparent;
//           color: #1e293b;
//         }

//         .search-input::placeholder {
//           color: #94a3b8;
//         }

//         .desktop-nav {
//           display: flex;
//           align-items: center;
//           gap: 1.5rem;
//         }

//         .nav-link {
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: #1e293b;
//           font-weight: 500;
//           padding: 0.5rem 1rem;
//           border-radius: 8px;
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//           text-decoration: none;
//         }

//         .nav-link::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(
//             90deg,
//             transparent,
//             rgba(102, 126, 234, 0.1),
//             transparent
//           );
//           transition: left 0.3s ease;
//         }

//         .nav-link:hover::before {
//           left: 100%;
//         }

//         .nav-link:hover {
//           color: #667eea;
//           background: rgba(102, 126, 234, 0.05);
//         }

//         .auth-buttons {
//           display: flex;
//           gap: 1rem;
//           align-items: center;
//         }

//         .btn-secondary {
//           background: none;
//           border: 2px solid #667eea;
//           color: #667eea;
//           font-weight: 500;
//           padding: 0.75rem 1.5rem;
//           border-radius: 50px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//           text-decoration: none;
//           display: inline-block;
//         }

//         .btn-secondary::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: #667eea;
//           transition: left 0.3s ease;
//           z-index: -1;
//         }

//         .btn-secondary:hover::before {
//           left: 0;
//         }

//         .btn-secondary:hover {
//           color: white;
//         }

//         .btn-primary {
//           border: none;
//           color: white;
//           font-weight: 500;
//           padding: 0.75rem 1.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           border-radius: 50px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
//           text-decoration: none;
//           display: inline-block;
//         }

//         .btn-primary:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
//         }

//         .language-toggle {
//           display: flex;
//           background: white;
//           border-radius: 50px;
//           padding: 4px;
//           box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
//           border: 1px solid #e2e8f0;
//           margin-left: 1rem;
//         }

//         .language-btn {
//           padding: 0.5rem 1rem;
//           border-radius: 50px;
//           border: none;
//           background: none;
//           cursor: pointer;
//           font-size: 0.875rem;
//           font-weight: 500;
//           transition: all 0.3s ease;
//           color: #64748b;
//           white-space: nowrap;
//           position: relative;
//           overflow: hidden;
//         }

//         .language-btn::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: #667eea;
//           transition: left 0.3s ease;
//           z-index: -1;
//         }

//         .language-btn:hover::before {
//           left: 0;
//         }

//         .language-btn:hover {
//           color: white;
//         }

//         .language-btn.active {
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
//         }

//         .language-btn.active:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
//         }

//         .btn-logout {
//           border: none;
//           color: white;
//           font-weight: 500;
//           padding: 0.75rem 1.5rem;
//           background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
//           border-radius: 50px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
//         }

//         .btn-logout:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(220, 38, 38, 0.4);
//         }

//         .mobile-toggle {
//           display: none;
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 0.5rem;
//           z-index: 1001;
//         }

//         .hamburger {
//           width: 24px;
//           height: 20px;
//           position: relative;
//           transform: rotate(0deg);
//           transition: 0.3s ease-in-out;
//         }

//         .hamburger span {
//           display: block;
//           position: absolute;
//           height: 3px;
//           width: 100%;
//           background: #1e293b;
//           border-radius: 2px;
//           opacity: 1;
//           left: 0;
//           transform: rotate(0deg);
//           transition: 0.3s ease-in-out;
//         }

//         .hamburger span:nth-child(1) {
//           top: 0px;
//         }

//         .hamburger span:nth-child(2) {
//           top: 8px;
//         }

//         .hamburger span:nth-child(3) {
//           top: 16px;
//         }

//         .hamburger.open span:nth-child(1) {
//           top: 8px;
//           transform: rotate(135deg);
//         }

//         .hamburger.open span:nth-child(2) {
//           opacity: 0;
//           left: -60px;
//         }

//         .hamburger.open span:nth-child(3) {
//           top: 8px;
//           transform: rotate(-135deg);
//         }

//         .mobile-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: rgba(0, 0, 0, 0.5);
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s ease;
//           z-index: 999;
//         }

//         .mobile-overlay.open {
//           opacity: 1;
//           visibility: visible;
//         }

//         .mobile-menu {
//           position: fixed;
//           top: 0;
//           right: -100%;
//           width: 300px;
//           height: 100vh;
//           background: white;
//           z-index: 1000;
//           transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//           box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
//         }

//         .mobile-menu.rtl {
//           right: auto;
//           left: -100%;
//           box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);
//         }

//         .mobile-menu.open {
//           right: 0;
//         }

//         .mobile-menu.rtl.open {
//           right: auto;
//           left: 0;
//         }

//         .mobile-menu-content {
//           padding: 2rem;
//           padding-top: 100px;
//         }

//         .mobile-search {
//           margin-bottom: 2rem;
//         }

//         .mobile-nav-links {
//           display: flex;
//           flex-direction: column;
//           gap: 0.5rem;
//         }

//         .mobile-nav-link {
//           background: none;
//           border: none;
//           color: #1e293b;
//           font-weight: 500;
//           padding: 1rem;
//           border-radius: 8px;
//           transition: all 0.3s ease;
//           text-align: left;
//           cursor: pointer;
//           width: 100%;
//           text-decoration: none;
//           display: block;
//         }

//         .mobile-nav-link:hover {
//           background: rgba(102, 126, 234, 0.1);
//           color: #667eea;
//           transform: translateX(5px);
//         }

//         .mobile-menu.rtl .mobile-nav-link {
//           text-align: right;
//         }

//         .mobile-menu.rtl .mobile-nav-link:hover {
//           transform: translateX(-5px);
//         }

//         @media (max-width: 1024px) {
//           .desktop-nav {
//             display: none;
//           }

//           .mobile-toggle {
//             display: block;
//           }

//           .search-container {
//             margin: 0 1rem;
//             max-width: 300px;
//           }
//         }

//         @media (max-width: 768px) {
//           .header {
//             padding: 1rem;
//           }

//           .search-container {
//             display: none;
//           }

//           .mobile-menu {
//             width: 280px;
//           }

//           .mobile-toggle {
//             display: block;
//           }
//         }

//         @media (max-width: 480px) {
//           .mobile-menu {
//             width: 100%;
//             right: -100%;
//           }

//           .mobile-menu.rtl {
//             left: -100%;
//           }

//           .mobile-menu.open {
//             right: 0;
//           }

//           .mobile-menu.rtl.open {
//             right: auto;
//             left: 0;
//           }
//         }
//       `}</style>
//     </>
//   );
// }

// export default Header;
import React, { useRef, useState, useEffect, useContext } from "react";
import { Search, User, ChevronDown, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../Assets/image-cache.png";
import { LanguageContext } from "../Contexts/LanguageContext";
import { UserDataContext } from "../helperFunctions/UserContext";
import LogOut from "../helperFunctions/Logout";

function Header({ className, menuItems = [] }) {
  const { setUserData, userData } = useContext(UserDataContext);
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);

  const firmName = useRef();

  const isRTL = language === "Ar";
  const isLoggedIn = userData ? true : false;

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogOut = async () => {
    setMenuOpen(false);
    localStorage.removeItem("user");
    const logo = await LogOut();
    setUserData(null);
    navigate("/");
  };

  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const stored = localStorage.getItem("recentSearches");
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle search input changes
  const handleSearchInput = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
  };

  // Save search to recent searches
  const saveRecentSearch = (searchTerm) => {
    const updated = [
      searchTerm,
      ...recentSearches.filter((term) => term !== searchTerm),
    ].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    const query = firmName.current.value.trim();

    if (query !== "") {
      saveRecentSearch(query);
      navigate(`/FirmsPage?firmName=${encodeURIComponent(query)}`);
      setSearchQuery("");
      setSearchExpanded(false);
    }
  };

  // Handle search focus
  const handleSearchFocus = () => {
    setSearchExpanded(true);
  };

  return (
    <>
      <header className={`header ${className} ${scrolled ? "scrolled" : ""}`}>
        {/* Logo with hover animation */}
        <Link to="/" className="logo-container">
          <img src={Logo} alt="Logo" className="h-14" />
        </Link>

        {/* Enhanced Search Bar */}
        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <div
              className={`search-input-wrapper ${
                searchExpanded ? "expanded" : ""
              } ${isRTL ? "rtl" : ""}`}
            >
              <Search className="search-icon" />
              <input
                type="text"
                placeholder={
                  t("header.search.placeholder") || "Search for law firms..."
                }
                className="search-input"
                ref={firmName}
                value={searchQuery}
                onChange={handleSearchInput}
                onFocus={handleSearchFocus}
                dir={isRTL ? "rtl" : "ltr"}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => {
                    setSearchQuery("");
                    firmName.current.value = "";
                  }}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {/* Menu Items */}
          {menuItems?.map(({ item, direction }, index) => (
            <Link key={index} to={direction} className="nav-link">
              {item}
            </Link>
          ))}

          {/* User Authentication */}
          {isLoggedIn ? (
            <>
              <div className="language-toggle">
                <button
                  onClick={toggleLanguage}
                  className="language-btn active"
                >
                  {language === "En" ? "عربي" : "English"}
                </button>
              </div>
              <button onClick={handleLogOut} className="btn-logout">
                {t("header.auth.logout") || "Log out"}
              </button>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/signup-client" className="btn-secondary">
                {t("header.auth.signup") || "Sign up"}
              </Link>
              <Link to="/login-client" className="btn-primary">
                {t("header.auth.login") || "Log in"}
              </Link>

              {/* Language Toggle */}
              <div className="language-toggle">
                <button
                  onClick={toggleLanguage}
                  className="language-btn active"
                >
                  {language === "En" ? "عربي" : "English"}
                </button>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${menuOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`mobile-overlay ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
        ></div>

        {/* Mobile Menu */}
        <nav
          className={`mobile-menu ${menuOpen ? "open" : ""} ${
            isRTL ? "rtl" : ""
          }`}
        >
          <div className="mobile-menu-content">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mobile-search">
              <div className={`search-input-wrapper ${isRTL ? "rtl" : ""}`}>
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder={
                    t("header.search.placeholder") || "Search for law firms..."
                  }
                  className="search-input"
                  value={searchQuery}
                  onChange={handleSearchInput}
                  dir={isRTL ? "rtl" : "ltr"}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="clear-search"
                    onClick={() => setSearchQuery("")}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </form>

            {/* Mobile Navigation Links */}
            <div className="mobile-nav-links">
              {/* Language Toggle - First item in mobile */}
              <button
                onClick={() => {
                  toggleLanguage();
                  toggleMenu();
                }}
                className="mobile-nav-link"
              >
                {language === "En" ? "عربي" : "English"}
              </button>

              {/* Authentication Links */}
              {isLoggedIn ? (
                <button onClick={handleLogOut} className="mobile-nav-link">
                  {t("header.auth.logout") || "Log out"}
                </button>
              ) : (
                <>
                  <Link
                    to="/signup-client"
                    className="mobile-nav-link"
                    onClick={toggleMenu}
                  >
                    {t("header.auth.signup") || "Sign up"}
                  </Link>
                  <Link
                    to="/login-client"
                    className="mobile-nav-link"
                    onClick={toggleMenu}
                  >
                    {t("header.auth.login") || "Log in"}
                  </Link>
                </>
              )}

              {/* Menu Items */}
              {menuItems?.map(({ item, direction }, index) => (
                <Link
                  key={index}
                  to={direction}
                  className="mobile-nav-link"
                  onClick={toggleMenu}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Enhanced Styles */}
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding: 0rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 80px;
          direction: ltr;
        }

        .header.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          padding: 0.75rem 2rem;
          min-height: 70px;
        }

        .logo-container {
          display: flex;
          align-items: center;
          cursor: pointer;
          transition: transform 0.3s ease;
          text-decoration: none;
        }

        .logo-container:hover {
          transform: scale(1.05);
        }

        .search-container {
          flex: 1;
          max-width: 600px;
          margin: 0 2rem;
          position: relative;
        }

        .search-form {
          width: 100%;
          position: relative;
        }

        .search-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 50px;
          padding: 0.75rem 1rem;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          direction: ltr;
        }

        .search-input-wrapper.rtl {
          direction: rtl;
        }

        .search-input-wrapper.rtl .search-icon {
          margin-right: 0;
          margin-left: 0.75rem;
        }

        .search-input-wrapper:hover {
          border-color: #667eea;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.15);
        }

        .search-input-wrapper.expanded {
          border-color: #667eea;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
          transform: scale(1.02);
        }

        .search-icon {
          width: 20px;
          height: 20px;
          color: #64748b;
          margin-right: 0.75rem;
          transition: color 0.3s ease;
          flex-shrink: 0;
        }

        .search-input-wrapper:hover .search-icon,
        .search-input-wrapper.expanded .search-icon {
          color: #667eea;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 1rem;
          background: transparent;
          color: #1e293b;
          padding-right: 2rem;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .clear-search {
          position: absolute;
          right: 1rem;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 50%;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search-input-wrapper.rtl .clear-search {
          right: auto;
          left: 1rem;
        }

        .clear-search:hover {
          background: #f1f5f9;
          color: #1e293b;
        }

        .search-suggestions {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          margin-top: 0.5rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          z-index: 1001;
          max-height: 400px;
          overflow-y: auto;
          display: none;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          color: #1e293b;
          font-weight: 500;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          text-decoration: none;
        }

        .nav-link::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(102, 126, 234, 0.1),
            transparent
          );
          transition: left 0.3s ease;
        }

        .nav-link:hover::before {
          left: 100%;
        }

        .nav-link:hover {
          color: #667eea;
          background: rgba(102, 126, 234, 0.05);
        }

        .auth-buttons {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .btn-secondary {
          background: none;
          border: 2px solid #667eea;
          color: #667eea;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: inline-block;
        }

        .btn-secondary::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: #667eea;
          transition: left 0.3s ease;
          z-index: -1;
        }

        .btn-secondary:hover::before {
          left: 0;
        }

        .btn-secondary:hover {
          color: white;
        }

        .btn-primary {
          border: none;
          color: white;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
        }

        .language-toggle {
          display: flex;
          background: white;
          border-radius: 50px;
          padding: 4px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          margin-left: 1rem;
        }

        .language-btn {
          padding: 0.5rem 1rem;
          border-radius: 50px;
          border: none;
          background: none;
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s ease;
          color: #64748b;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
        }

        .language-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: #667eea;
          transition: left 0.3s ease;
          z-index: -1;
        }

        .language-btn:hover::before {
          left: 0;
        }

        .language-btn:hover {
          color: white;
        }

        .language-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .language-btn.active:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
        }

        .btn-logout {
          border: none;
          color: white;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
        }

        .btn-logout:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(220, 38, 38, 0.4);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          z-index: 1001;
        }

        .hamburger {
          width: 24px;
          height: 20px;
          position: relative;
          transform: rotate(0deg);
          transition: 0.3s ease-in-out;
        }

        .hamburger span {
          display: block;
          position: absolute;
          height: 3px;
          width: 100%;
          background: #1e293b;
          border-radius: 2px;
          opacity: 1;
          left: 0;
          transform: rotate(0deg);
          transition: 0.3s ease-in-out;
        }

        .hamburger span:nth-child(1) {
          top: 0px;
        }

        .hamburger span:nth-child(2) {
          top: 8px;
        }

        .hamburger span:nth-child(3) {
          top: 16px;
        }

        .hamburger.open span:nth-child(1) {
          top: 8px;
          transform: rotate(135deg);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
          left: -60px;
        }

        .hamburger.open span:nth-child(3) {
          top: 8px;
          transform: rotate(-135deg);
        }

        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 999;
        }

        .mobile-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: white;
          z-index: 1000;
          transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
        }

        .mobile-menu.rtl {
          right: auto;
          left: -100%;
          box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);
        }

        .mobile-menu.open {
          right: 0;
        }

        .mobile-menu.rtl.open {
          right: auto;
          left: 0;
        }

        .mobile-menu-content {
          padding: 2rem;
          padding-top: 100px;
        }

        .mobile-search {
          margin-bottom: 2rem;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-link {
          background: none;
          border: none;
          color: #1e293b;
          font-weight: 500;
          padding: 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          text-align: left;
          cursor: pointer;
          width: 100%;
          text-decoration: none;
          display: block;
        }

        .mobile-nav-link:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
          transform: translateX(5px);
        }

        .mobile-menu.rtl .mobile-nav-link {
          text-align: right;
        }

        .mobile-menu.rtl .mobile-nav-link:hover {
          transform: translateX(-5px);
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }

          .search-container {
            margin: 0 1rem;
            max-width: 300px;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 1rem;
          }

          .search-container {
            display: none;
          }

          .mobile-menu {
            width: 280px;
          }

          .mobile-toggle {
            display: block;
          }
        }

        @media (max-width: 480px) {
          .mobile-menu {
            width: 100%;
            right: -100%;
          }

          .mobile-menu.rtl {
            left: -100%;
          }

          .mobile-menu.open {
            right: 0;
          }

          .mobile-menu.rtl.open {
            right: auto;
            left: 0;
          }
        }
      `}</style>
    </>
  );
}

export default Header;
