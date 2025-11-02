// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   ChevronRight,
//   ArrowRight,
//   Sparkles,
//   Users,
//   TrendingUp,
// } from "lucide-react";

// function HomePageBody() {
//   const { t, i18n } = useTranslation();
//   const [logged, setLogged] = useState(false);
//   const [animationStarted, setAnimationStarted] = useState(false);
//   const [currentFeature, setCurrentFeature] = useState(0);

//   // Mock context values for demo
//   const userData = null;
//   const isRTL = i18n.language === "ar";

//   useEffect(() => {
//     if (userData) {
//       setLogged(true);
//     }
//   }, [userData]);

//   useEffect(() => {
//     // Start animations after component mounts
//     const timer = setTimeout(() => {
//       setAnimationStarted(true);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, []);

//   // Auto-rotate features
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentFeature((prev) => (prev + 1) % 3);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   const handleNavigation = (path) => {
//     console.log(`Navigating to: ${path}`);
//   };

//   const features = [
//     {
//       icon: <Users className="feature-icon" />,
//       title: t("homepage.features.network.title"),
//       description: t("homepage.features.network.description"),
//     },
//     {
//       icon: <TrendingUp className="feature-icon" />,
//       title: t("homepage.features.growth.title"),
//       description: t("homepage.features.growth.description"),
//     },
//     {
//       icon: <Sparkles className="feature-icon" />,
//       title: t("homepage.features.matching.title"),
//       description: t("homepage.features.matching.description"),
//     },
//   ];

//   return (
//     <>
//       <div className={`homepage-container ${isRTL ? "rtl" : "ltr"}`}>
//         {/* Background Elements */}
//         <div className="background-elements">
//           <div className="floating-shape shape-1"></div>
//           <div className="floating-shape shape-2"></div>
//           <div className="floating-shape shape-3"></div>
//           <div className="gradient-overlay"></div>
//         </div>

//         {/* Main Content */}
//         <div className="content-wrapper">
//           {/* Hero Section */}
//           <div className={`hero-section ${animationStarted ? "animated" : ""}`}>
//             <div className="hero-badge">
//               <Sparkles className="badge-icon" />
//               <span>{t("homepage.hero.badge")}</span>
//             </div>

//             <h1 className="hero-title">{t("homepage.hero.title")}</h1>

//             <p className="hero-subtitle">{t("homepage.hero.subtitle")}</p>

//             {/* Action Buttons */}
//             <div className="action-buttons">
//               <button
//                 className="btn-primary-hero"
//                 onClick={() => handleNavigation("firmsPage")}
//               >
//                 <span>{t("homepage.hero.buttons.getSolutions")}</span>
//                 <ArrowRight className="btn-icon" />
//               </button>

//               {!logged && (
//                 <button
//                   className="btn-secondary-hero"
//                   onClick={() => handleNavigation("signup-accountingFirm")}
//                 >
//                   <span>{t("homepage.hero.buttons.joinFirm")}</span>
//                   <ChevronRight className="btn-icon" />
//                 </button>
//               )}
//             </div>

//             {/* Features Showcase */}
//             <div className="features-showcase">
//               <div className="features-grid">
//                 {features.map((feature, index) => (
//                   <div
//                     key={index}
//                     className={`feature-card ${
//                       currentFeature === index ? "active" : ""
//                     }`}
//                   >
//                     {feature.icon}
//                     <h3>{feature.title}</h3>
//                     <p>{feature.description}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Join CTA Section */}
//           {!logged && (
//             <div className="join-cta-section">
//               <div className="join-cta-content">
//                 <div className="join-text">
//                   <h2>{t("homepage.cta.title")}</h2>
//                   <p>{t("homepage.cta.description")}</p>
//                 </div>
//                 <button
//                   className="join-cta-button"
//                   onClick={() => handleNavigation("signup-accountingFirm")}
//                 >
//                   {t("homepage.cta.button")}
//                   <ChevronRight className="btn-icon" />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Animated Stats */}
//         <div className="stats-section">
//           <div className="stats-grid">
//             <div className="stat-item">
//               <div className="stat-number">10K+</div>
//               <div className="stat-label">
//                 {t("homepage.stats.businessesServed")}
//               </div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">500+</div>
//               <div className="stat-label">
//                 {t("homepage.stats.certifiedFirms")}
//               </div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">99%</div>
//               <div className="stat-label">
//                 {t("homepage.stats.satisfactionRate")}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .homepage-container {
//           min-height: 100vh;
//           position: relative;
//           background: linear-gradient(
//             135deg,
//             rgba(91, 184, 255, 0.1) 0%,
//             rgba(102, 126, 234, 0.1) 50%,
//             rgba(118, 75, 162, 0.1) 100%
//           );
//           padding-top: 100px;
//           overflow: hidden;
//         }

//         .homepage-container.rtl {
//           direction: rtl;
//         }

//         .homepage-container.ltr {
//           direction: ltr;
//         }

//         .background-elements {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           pointer-events: none;
//         }

//         .floating-shape {
//           position: absolute;
//           border-radius: 50%;
//           opacity: 0.1;
//           animation: float 20s infinite ease-in-out;
//         }

//         .shape-1 {
//           width: 300px;
//           height: 300px;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           top: 10%;
//           left: -150px;
//           animation-delay: 0s;
//         }

//         .shape-2 {
//           width: 200px;
//           height: 200px;
//           background: linear-gradient(135deg, #f093fb, #f5576c);
//           top: 60%;
//           right: -100px;
//           animation-delay: -10s;
//         }

//         .shape-3 {
//           width: 150px;
//           height: 150px;
//           background: linear-gradient(135deg, #4facfe, #00f2fe);
//           bottom: 20%;
//           left: 10%;
//           animation-delay: -5s;
//         }

//         @keyframes float {
//           0%,
//           100% {
//             transform: translate(0, 0) rotate(0deg);
//           }
//           25% {
//             transform: translate(30px, -30px) rotate(90deg);
//           }
//           50% {
//             transform: translate(-20px, 20px) rotate(180deg);
//           }
//           75% {
//             transform: translate(20px, -10px) rotate(270deg);
//           }
//         }

//         .gradient-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: radial-gradient(
//             circle at 30% 50%,
//             rgba(102, 126, 234, 0.05) 0%,
//             transparent 50%
//           );
//         }

//         .content-wrapper {
//           position: relative;
//           z-index: 2;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 2rem;
//         }

//         .hero-section {
//           text-align: center;
//           padding: 4rem 0;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .hero-section.animated {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .hero-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(102, 126, 234, 0.1);
//           border: 1px solid rgba(102, 126, 234, 0.2);
//           padding: 0.75rem 1.5rem;
//           border-radius: 50px;
//           margin-bottom: 2rem;
//           animation: pulse 3s infinite;
//           color: #667eea;
//           font-weight: 500;
//         }

//         .badge-icon {
//           width: 16px;
//           height: 16px;
//         }

//         @keyframes pulse {
//           0%,
//           100% {
//             box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.3);
//           }
//           50% {
//             box-shadow: 0 0 0 20px rgba(102, 126, 234, 0);
//           }
//         }

//         .hero-title {
//           font-size: clamp(2.5rem, 5vw, 4rem);
//           font-weight: 800;
//           background: linear-gradient(135deg, #1e293b 0%, #667eea 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 1.5rem;
//           line-height: 1.2;
//         }

//         .hero-subtitle {
//           font-size: 1.25rem;
//           color: #64748b;
//           max-width: 600px;
//           margin: 0 auto 3rem auto;
//           line-height: 1.6;
//         }

//         .action-buttons {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           gap: 1rem;
//           margin-bottom: 4rem;
//         }

//         .btn-primary-hero {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
//           position: relative;
//           overflow: hidden;
//         }

//         .btn-primary-hero::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(
//             90deg,
//             transparent,
//             rgba(255, 255, 255, 0.2),
//             transparent
//           );
//           transition: left 0.5s ease;
//         }

//         .btn-primary-hero:hover::before {
//           left: 100%;
//         }

//         .btn-primary-hero:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
//         }

//         .btn-secondary-hero {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(255, 255, 255, 0.9);
//           color: #667eea;
//           border: 2px solid rgba(102, 126, 234, 0.2);
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           backdrop-filter: blur(10px);
//         }

//         .btn-secondary-hero:hover {
//           background: #667eea;
//           color: white;
//           border-color: #667eea;
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(102, 126, 234, 0.3);
//         }

//         .btn-icon {
//           width: 20px;
//           height: 20px;
//           transition: transform 0.3s ease;
//         }

//         .btn-primary-hero:hover .btn-icon,
//         .btn-secondary-hero:hover .btn-icon {
//           transform: translateX(5px);
//         }

//         .features-showcase {
//           margin: 4rem 0;
//         }

//         .features-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 2rem;
//           margin-top: 2rem;
//         }

//         .feature-card {
//           background: rgba(255, 255, 255, 0.8);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           padding: 2rem;
//           border-radius: 20px;
//           text-align: center;
//           transition: all 0.3s ease;
//           opacity: 0.7;
//           transform: scale(0.95);
//         }

//         .feature-card.active {
//           opacity: 1;
//           transform: scale(1);
//           box-shadow: 0 10px 40px rgba(102, 126, 234, 0.1);
//         }

//         .feature-card:hover {
//           transform: translateY(-10px) scale(1.02);
//           box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
//         }

//         .feature-icon {
//           width: 48px;
//           height: 48px;
//           color: #667eea;
//           margin-bottom: 1rem;
//         }

//         .feature-card h3 {
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 1rem;
//         }

//         .feature-card p {
//           color: #64748b;
//           line-height: 1.6;
//         }

//         .join-cta-section {
//           background: linear-gradient(
//             135deg,
//             rgba(102, 126, 234, 0.1) 0%,
//             rgba(118, 75, 162, 0.1) 100%
//           );
//           border-radius: 30px;
//           padding: 3rem;
//           margin: 4rem 0;
//           border: 1px solid rgba(102, 126, 234, 0.1);
//           backdrop-filter: blur(10px);
//         }

//         .join-cta-content {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 2rem;
//           flex-wrap: wrap;
//         }

//         .join-text h2 {
//           font-size: 2rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 1rem;
//         }

//         .join-text p {
//           color: #64748b;
//           font-size: 1.1rem;
//           line-height: 1.6;
//           max-width: 500px;
//         }

//         .join-cta-button {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           white-space: nowrap;
//         }

//         .join-cta-button:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
//         }

//         .stats-section {
//           padding: 4rem 0;
//           text-align: center;
//         }

//         .stats-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 2rem;
//           max-width: 800px;
//           margin: 0 auto;
//         }

//         .stat-item {
//           padding: 2rem 1rem;
//           background: rgba(255, 255, 255, 0.5);
//           backdrop-filter: blur(10px);
//           border-radius: 20px;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           transition: all 0.3s ease;
//         }

//         .stat-item:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 10px 30px rgba(102, 126, 234, 0.1);
//         }

//         .stat-number {
//           font-size: 3rem;
//           font-weight: 800;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 0.5rem;
//         }

//         .stat-label {
//           color: #64748b;
//           font-weight: 600;
//         }

//         @media (max-width: 768px) {
//           .content-wrapper {
//             padding: 0 1rem;
//           }

//           .hero-section {
//             padding: 2rem 0;
//           }

//           .action-buttons {
//             flex-direction: column;
//             align-items: center;
//           }

//           .btn-primary-hero,
//           .btn-secondary-hero {
//             width: 100%;
//             max-width: 300px;
//             justify-content: center;
//           }

//           .join-cta-content {
//             flex-direction: column;
//             text-align: center;
//           }

//           .join-cta-section {
//             padding: 2rem;
//           }

//           .features-grid {
//             grid-template-columns: 1fr;
//           }
//         }

//         @media (max-width: 480px) {
//           .hero-title {
//             font-size: 2rem;
//           }

//           .hero-subtitle {
//             font-size: 1.1rem;
//           }

//           .stats-grid {
//             grid-template-columns: 1fr;
//             gap: 1rem;
//           }
//         }
//       `}</style>
//     </>
//   );
// }

// export default HomePageBody;

// import React, { useState, useEffect, useContext } from "react";
// import { useTranslation } from "react-i18next";
// import { useNavigate } from "react-router-dom"; // Add this import
// import {
//   ChevronRight,
//   ArrowRight,
//   Sparkles,
//   Users,
//   TrendingUp,
// } from "lucide-react";
// import { UserDataContext } from "../helperFunctions/UserContext";

// function HomePageBody() {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate(); // Add this hook
//   const [logged, setLogged] = useState(false);
//   const [animationStarted, setAnimationStarted] = useState(false);
//   const [currentFeature, setCurrentFeature] = useState(0);

//   // Get userData from context
//   const { userData } = useContext(UserDataContext);
//   const isRTL = i18n.language === "ar";

//   // Get user data from localStorage as fallback
//   const getUserData = () => {
//     if (userData) return userData;
//     const storedUser = localStorage.getItem("user");
//     return storedUser ? JSON.parse(storedUser) : null;
//   };

//   const effectiveUserData = getUserData();
//   const isAccountingFirm = effectiveUserData?.userType === "firm";
//   const isLoggedIn = !!effectiveUserData;

//   useEffect(() => {
//     if (effectiveUserData) {
//       setLogged(true);
//     }

//     // Debug logs
//     console.log("=== HomePageBody Debug ===");
//     console.log("userData from context:", userData);
//     console.log("effectiveUserData:", effectiveUserData);
//     console.log("userType:", effectiveUserData?.userType);
//     console.log("isAccountingFirm:", isAccountingFirm);
//     console.log("isLoggedIn:", isLoggedIn);
//     console.log("logged state:", logged);
//     console.log("Should show join buttons:", !isLoggedIn && !isAccountingFirm);
//     console.log("========================");
//   }, [userData, effectiveUserData, isAccountingFirm, isLoggedIn, logged]);

//   useEffect(() => {
//     // Start animations after component mounts
//     const timer = setTimeout(() => {
//       setAnimationStarted(true);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, []);

//   // Auto-rotate features
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentFeature((prev) => (prev + 1) % 3);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   // Fix the navigation function
//   const handleNavigation = (path) => {
//     console.log(`Navigating to: ${path}`);
//     navigate(`/${path}`); // Add actual navigation
//   };

//   const features = [
//     {
//       icon: <Users className="feature-icon" />,
//       title: t("homepage.features.network.title"),
//       description: t("homepage.features.network.description"),
//     },
//     {
//       icon: <TrendingUp className="feature-icon" />,
//       title: t("homepage.features.growth.title"),
//       description: t("homepage.features.growth.description"),
//     },
//     {
//       icon: <Sparkles className="feature-icon" />,
//       title: t("homepage.features.matching.title"),
//       description: t("homepage.features.matching.description"),
//     },
//   ];

//   // Determine if we should show accounting firm signup buttons
//   const shouldShowJoinButtons = !isLoggedIn && !isAccountingFirm;

//   return (
//     <>
//       <div className={`homepage-container ${isRTL ? "rtl" : "ltr"}`}>
//         {/* Background Elements */}
//         <div className="background-elements">
//           <div className="floating-shape shape-1"></div>
//           <div className="floating-shape shape-2"></div>
//           <div className="floating-shape shape-3"></div>
//           <div className="gradient-overlay"></div>
//         </div>

//         {/* Main Content */}
//         <div className="content-wrapper">
//           {/* Hero Section */}
//           <div className={`hero-section ${animationStarted ? "animated" : ""}`}>
//             <div className="hero-badge">
//               <Sparkles className="badge-icon" />
//               <span>{t("homepage.hero.badge")}</span>
//             </div>

//             <h1 className="hero-title">{t("homepage.hero.title")}</h1>

//             <p className="hero-subtitle">{t("homepage.hero.subtitle")}</p>

//             {/* Action Buttons */}
//             <div className="action-buttons">
//               <button
//                 className="btn-primary-hero"
//                 onClick={() => handleNavigation("firmsPage")}
//               >
//                 <span>{t("homepage.hero.buttons.getSolutions")}</span>
//                 <ArrowRight className="btn-icon" />
//               </button>

//               {/* Only show accounting firm signup button if conditions are met */}
//               {shouldShowJoinButtons && (
//                 <button
//                   className="btn-secondary-hero"
//                   onClick={() => handleNavigation("signup-accountingFirm")}
//                 >
//                   <span>{t("homepage.hero.buttons.joinFirm")}</span>
//                   <ChevronRight className="btn-icon" />
//                 </button>
//               )}
//             </div>

//             {/* Features Showcase */}
//             <div className="features-showcase">
//               <div className="features-grid">
//                 {features.map((feature, index) => (
//                   <div
//                     key={index}
//                     className={`feature-card ${
//                       currentFeature === index ? "active" : ""
//                     }`}
//                   >
//                     {feature.icon}
//                     <h3>{feature.title}</h3>
//                     <p>{feature.description}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Join CTA Section - Only show if conditions are met */}
//           {shouldShowJoinButtons && (
//             <div className="join-cta-section">
//               <div className="join-cta-content">
//                 <div className="join-text">
//                   <h2>{t("homepage.cta.title")}</h2>
//                   <p>{t("homepage.cta.description")}</p>
//                 </div>
//                 <button
//                   className="join-cta-button"
//                   onClick={() => handleNavigation("signup-accountingFirm")}
//                 >
//                   {t("homepage.cta.button")}
//                   <ChevronRight className="btn-icon" />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Animated Stats */}
//         <div className="stats-section">
//           <div className="stats-grid">
//             <div className="stat-item">
//               <div className="stat-number">10K+</div>
//               <div className="stat-label">
//                 {t("homepage.stats.businessesServed")}
//               </div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">500+</div>
//               <div className="stat-label">
//                 {t("homepage.stats.certifiedFirms")}
//               </div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">99%</div>
//               <div className="stat-label">
//                 {t("homepage.stats.satisfactionRate")}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .homepage-container {
//           min-height: 100vh;
//           position: relative;
//           background: linear-gradient(
//             135deg,
//             rgba(91, 184, 255, 0.1) 0%,
//             rgba(102, 126, 234, 0.1) 50%,
//             rgba(118, 75, 162, 0.1) 100%
//           );
//           padding-top: 100px;
//           overflow: hidden;
//         }

//         .homepage-container.rtl {
//           direction: rtl;
//         }

//         .homepage-container.ltr {
//           direction: ltr;
//         }

//         .background-elements {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           pointer-events: none;
//         }

//         .floating-shape {
//           position: absolute;
//           border-radius: 50%;
//           opacity: 0.1;
//           animation: float 20s infinite ease-in-out;
//         }

//         .shape-1 {
//           width: 300px;
//           height: 300px;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           top: 10%;
//           left: -150px;
//           animation-delay: 0s;
//         }

//         .shape-2 {
//           width: 200px;
//           height: 200px;
//           background: linear-gradient(135deg, #f093fb, #f5576c);
//           top: 60%;
//           right: -100px;
//           animation-delay: -10s;
//         }

//         .shape-3 {
//           width: 150px;
//           height: 150px;
//           background: linear-gradient(135deg, #4facfe, #00f2fe);
//           bottom: 20%;
//           left: 10%;
//           animation-delay: -5s;
//         }

//         @keyframes float {
//           0%,
//           100% {
//             transform: translate(0, 0) rotate(0deg);
//           }
//           25% {
//             transform: translate(30px, -30px) rotate(90deg);
//           }
//           50% {
//             transform: translate(-20px, 20px) rotate(180deg);
//           }
//           75% {
//             transform: translate(20px, -10px) rotate(270deg);
//           }
//         }

//         .gradient-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: radial-gradient(
//             circle at 30% 50%,
//             rgba(102, 126, 234, 0.05) 0%,
//             transparent 50%
//           );
//         }

//         .content-wrapper {
//           position: relative;
//           z-index: 2;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 2rem;
//         }

//         .hero-section {
//           text-align: center;
//           padding: 4rem 0;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .hero-section.animated {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .hero-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(102, 126, 234, 0.1);
//           border: 1px solid rgba(102, 126, 234, 0.2);
//           padding: 0.75rem 1.5rem;
//           border-radius: 50px;
//           margin-bottom: 2rem;
//           animation: pulse 3s infinite;
//           color: #667eea;
//           font-weight: 500;
//         }

//         .badge-icon {
//           width: 16px;
//           height: 16px;
//         }

//         @keyframes pulse {
//           0%,
//           100% {
//             box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.3);
//           }
//           50% {
//             box-shadow: 0 0 0 20px rgba(102, 126, 234, 0);
//           }
//         }

//         .hero-title {
//           font-size: clamp(2.5rem, 5vw, 4rem);
//           font-weight: 800;
//           background: linear-gradient(135deg, #1e293b 0%, #667eea 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 1.5rem;
//           line-height: 1.2;
//         }

//         .hero-subtitle {
//           font-size: 1.25rem;
//           color: #64748b;
//           max-width: 600px;
//           margin: 0 auto 3rem auto;
//           line-height: 1.6;
//         }

//         .action-buttons {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           gap: 1rem;
//           margin-bottom: 4rem;
//         }

//         .btn-primary-hero {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
//           position: relative;
//           overflow: hidden;
//         }

//         .btn-primary-hero::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(
//             90deg,
//             transparent,
//             rgba(255, 255, 255, 0.2),
//             transparent
//           );
//           transition: left 0.5s ease;
//         }

//         .btn-primary-hero:hover::before {
//           left: 100%;
//         }

//         .btn-primary-hero:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
//         }

//         .btn-secondary-hero {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(255, 255, 255, 0.9);
//           color: #667eea;
//           border: 2px solid rgba(102, 126, 234, 0.2);
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           backdrop-filter: blur(10px);
//         }

//         .btn-secondary-hero:hover {
//           background: #667eea;
//           color: white;
//           border-color: #667eea;
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(102, 126, 234, 0.3);
//         }

//         .btn-icon {
//           width: 20px;
//           height: 20px;
//           transition: transform 0.3s ease;
//         }

//         .btn-primary-hero:hover .btn-icon,
//         .btn-secondary-hero:hover .btn-icon {
//           transform: translateX(5px);
//         }

//         .features-showcase {
//           margin: 4rem 0;
//         }

//         .features-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 2rem;
//           margin-top: 2rem;
//         }

//         .feature-card {
//           background: rgba(255, 255, 255, 0.8);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           padding: 2rem;
//           border-radius: 20px;
//           text-align: center;
//           transition: all 0.3s ease;
//           opacity: 0.7;
//           transform: scale(0.95);
//         }

//         .feature-card.active {
//           opacity: 1;
//           transform: scale(1);
//           box-shadow: 0 10px 40px rgba(102, 126, 234, 0.1);
//         }

//         .feature-card:hover {
//           transform: translateY(-10px) scale(1.02);
//           box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
//         }

//         .feature-icon {
//           width: 48px;
//           height: 48px;
//           color: #667eea;
//           margin-bottom: 1rem;
//         }

//         .feature-card h3 {
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 1rem;
//         }

//         .feature-card p {
//           color: #64748b;
//           line-height: 1.6;
//         }

//         .join-cta-section {
//           background: linear-gradient(
//             135deg,
//             rgba(102, 126, 234, 0.1) 0%,
//             rgba(118, 75, 162, 0.1) 100%
//           );
//           border-radius: 30px;
//           padding: 3rem;
//           margin: 4rem 0;
//           border: 1px solid rgba(102, 126, 234, 0.1);
//           backdrop-filter: blur(10px);
//         }

//         .join-cta-content {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 2rem;
//           flex-wrap: wrap;
//         }

//         .join-text h2 {
//           font-size: 2rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 1rem;
//         }

//         .join-text p {
//           color: #64748b;
//           font-size: 1.1rem;
//           line-height: 1.6;
//           max-width: 500px;
//         }

//         .join-cta-button {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           padding: 1rem 2rem;
//           border-radius: 50px;
//           font-weight: 600;
//           font-size: 1.1rem;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           white-space: nowrap;
//         }

//         .join-cta-button:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
//         }

//         .stats-section {
//           padding: 4rem 0;
//           text-align: center;
//         }

//         .stats-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 2rem;
//           max-width: 800px;
//           margin: 0 auto;
//         }

//         .stat-item {
//           padding: 2rem 1rem;
//           background: rgba(255, 255, 255, 0.5);
//           backdrop-filter: blur(10px);
//           border-radius: 20px;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           transition: all 0.3s ease;
//         }

//         .stat-item:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 10px 30px rgba(102, 126, 234, 0.1);
//         }

//         .stat-number {
//           font-size: 3rem;
//           font-weight: 800;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 0.5rem;
//         }

//         .stat-label {
//           color: #64748b;
//           font-weight: 600;
//         }

//         @media (max-width: 768px) {
//           .content-wrapper {
//             padding: 0 1rem;
//           }

//           .hero-section {
//             padding: 2rem 0;
//           }

//           .action-buttons {
//             flex-direction: column;
//             align-items: center;
//           }

//           .btn-primary-hero,
//           .btn-secondary-hero {
//             width: 100%;
//             max-width: 300px;
//             justify-content: center;
//           }

//           .join-cta-content {
//             flex-direction: column;
//             text-align: center;
//           }

//           .join-cta-section {
//             padding: 2rem;
//           }

//           .features-grid {
//             grid-template-columns: 1fr;
//           }
//         }

//         @media (max-width: 480px) {
//           .hero-title {
//             font-size: 2rem;
//           }

//           .hero-subtitle {
//             font-size: 1.1rem;
//           }

//           .stats-grid {
//             grid-template-columns: 1fr;
//             gap: 1rem;
//           }
//         }
//       `}</style>
//     </>
//   );
// }

// export default HomePageBody;

import React, { useState, useEffect, useContext } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"; // Add this import
import {
  ChevronRight,
  ArrowRight,
  Sparkles,
  Users,
  TrendingUp,
} from "lucide-react";
import { UserDataContext } from "../helperFunctions/UserContext";
import NavBar from "./NavBar";

function HomePageBody() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate(); // Add this hook
  const [logged, setLogged] = useState(false);
  const [animationStarted, setAnimationStarted] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  // Get userData from context
  const { userData } = useContext(UserDataContext);
  const isRTL = i18n.language === "ar";

  // Get user data from localStorage as fallback
  const getUserData = () => {
    if (userData) return userData;
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  };

  const effectiveUserData = getUserData();
  const isAccountingFirm = effectiveUserData?.userType === "firm";
  const isLoggedIn = !!effectiveUserData;

  useEffect(() => {
    if (effectiveUserData) {
      setLogged(true);
    }

    // Debug logs
    console.log("=== HomePageBody Debug ===");
    console.log("userData from context:", userData);
    console.log("effectiveUserData:", effectiveUserData);
    console.log("userType:", effectiveUserData?.userType);
    console.log("isAccountingFirm:", isAccountingFirm);
    console.log("isLoggedIn:", isLoggedIn);
    console.log("logged state:", logged);
    console.log("Should show join buttons:", !isLoggedIn && !isAccountingFirm);
    console.log("========================");
  }, [userData, effectiveUserData, isAccountingFirm, isLoggedIn, logged]);

  useEffect(() => {
    // Start animations after component mounts
    const timer = setTimeout(() => {
      setAnimationStarted(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 3);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Fix the navigation function
  const handleNavigation = (path) => {
    console.log(`Navigating to: ${path}`);
    navigate(`/${path}`); // Add actual navigation
  };

  const features = [
    {
      icon: <Users className="feature-icon" />,
      title: t("homepage.features.network.title"),
      description: t("homepage.features.network.description"),
    },
    {
      icon: <TrendingUp className="feature-icon" />,
      title: t("homepage.features.growth.title"),
      description: t("homepage.features.growth.description"),
    },
    {
      icon: <Sparkles className="feature-icon" />,
      title: t("homepage.features.matching.title"),
      description: t("homepage.features.matching.description"),
    },
  ];

  // Determine if we should show accounting firm signup buttons
  const shouldShowJoinButtons = !isLoggedIn && !isAccountingFirm;

  return (
    <>
      <div className={`homepage-container ${isRTL ? "rtl" : "ltr"}`}>
        {/* Background Elements */}
        <div className="background-elements">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="gradient-overlay"></div>
        </div>

        {/* Main Content */}
        <div className="content-wrapper">
          {/* Hero Section */}
          <div className={`hero-section ${animationStarted ? "animated" : ""}`}>
            <div className="hero-badge">
              <Sparkles className="badge-icon" />
              <span>{t("homepage.hero.badge")}</span>
            </div>
            <NavBar />
            <h1 className="hero-title">{t("homepage.hero.title")}</h1>

            <p className="hero-subtitle">{t("homepage.hero.subtitle")}</p>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                className="btn-primary-hero"
                onClick={() => handleNavigation("firmsPage")}
              >
                <span>{t("homepage.hero.buttons.getSolutions")}</span>
                <ArrowRight className="btn-icon" />
              </button>
              {isAccountingFirm && (
                <button
                  className="btn-primary-hero"
                  onClick={() => handleNavigation("ContractsPage")}
                >
                  {/* <span>Display available Contracts</span> */}
                  <span>{t("homepage.hero.buttons.dispContracts")}</span>
                  <ArrowRight className="btn-icon" />
                </button>
              )}
              {/* Only show accounting firm signup button if conditions are met */}
              {shouldShowJoinButtons && (
                <button
                  className="btn-secondary-hero"
                  onClick={() => handleNavigation("signup-accountingFirm")}
                >
                  <span>{t("homepage.hero.buttons.joinFirm")}</span>
                  <ChevronRight className="btn-icon" />
                </button>
              )}
            </div>

            {/* Features Showcase */}
            <div className="features-showcase">
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={`feature-card ${
                      currentFeature === index ? "active" : ""
                    }`}
                  >
                    {feature.icon}
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Join CTA Section - Only show if conditions are met */}
          {shouldShowJoinButtons && (
            <div className="join-cta-section">
              <div className="join-cta-content">
                <div className="join-text">
                  <h2>{t("homepage.cta.title")}</h2>
                  <p>{t("homepage.cta.description")}</p>
                </div>
                <button
                  className="join-cta-button"
                  onClick={() => handleNavigation("signup-accountingFirm")}
                >
                  {t("homepage.cta.button")}
                  <ChevronRight className="btn-icon" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Animated Stats */}
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">
                {t("homepage.stats.businessesServed")}
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">
                {t("homepage.stats.certifiedFirms")}
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99%</div>
              <div className="stat-label">
                {t("homepage.stats.satisfactionRate")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .homepage-container {
          min-height: 100vh;
          position: relative;
          background: linear-gradient(
            135deg,
            rgba(91, 184, 255, 0.1) 0%,
            rgba(102, 126, 234, 0.1) 50%,
            rgba(118, 75, 162, 0.1) 100%
          );
          padding-top: 100px;
          overflow: hidden;
        }

        .homepage-container.rtl {
          direction: rtl;
        }

        .homepage-container.ltr {
          direction: ltr;
        }

        .background-elements {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .floating-shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
          animation: float 20s infinite ease-in-out;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          top: 10%;
          left: -150px;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, #f093fb, #f5576c);
          top: 60%;
          right: -100px;
          animation-delay: -10s;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          bottom: 20%;
          left: 10%;
          animation-delay: -5s;
        }

        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(30px, -30px) rotate(90deg);
          }
          50% {
            transform: translate(-20px, 20px) rotate(180deg);
          }
          75% {
            transform: translate(20px, -10px) rotate(270deg);
          }
        }

        .gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
            circle at 30% 50%,
            rgba(102, 126, 234, 0.05) 0%,
            transparent 50%
          );
        }

        .content-wrapper {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .hero-section {
          text-align: center;
          padding: 4rem 0;
          opacity: 0;
          transform: translateY(50px);
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero-section.animated {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.2);
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          margin-bottom: 2rem;
          animation: pulse 3s infinite;
          color: #667eea;
          font-weight: 500;
        }

        .badge-icon {
          width: 16px;
          height: 16px;
        }

        @keyframes pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.3);
          }
          50% {
            box-shadow: 0 0 0 20px rgba(102, 126, 234, 0);
          }
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          background: linear-gradient(135deg, #1e293b 0%, #667eea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: #64748b;
          max-width: 600px;
          margin: 0 auto 3rem auto;
          line-height: 1.6;
        }

        .action-buttons {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
        }

        .btn-primary-hero {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
          position: relative;
          overflow: hidden;
        }

        .btn-primary-hero::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s ease;
        }

        .btn-primary-hero:hover::before {
          left: 100%;
        }

        .btn-primary-hero:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary-hero {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.9);
          color: #667eea;
          border: 2px solid rgba(102, 126, 234, 0.2);
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .btn-secondary-hero:hover {
          background: #667eea;
          color: white;
          border-color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.3);
        }

        .btn-icon {
          width: 20px;
          height: 20px;
          transition: transform 0.3s ease;
        }

        .btn-primary-hero:hover .btn-icon,
        .btn-secondary-hero:hover .btn-icon {
          transform: translateX(5px);
        }

        .features-showcase {
          margin: 4rem 0;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 2rem;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease;
          opacity: 0.7;
          transform: scale(0.95);
        }

        .feature-card.active {
          opacity: 1;
          transform: scale(1);
          box-shadow: 0 10px 40px rgba(102, 126, 234, 0.1);
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
        }

        .feature-icon {
          width: 48px;
          height: 48px;
          color: #667eea;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .feature-card p {
          color: #64748b;
          line-height: 1.6;
        }

        .join-cta-section {
          background: linear-gradient(
            135deg,
            rgba(102, 126, 234, 0.1) 0%,
            rgba(118, 75, 162, 0.1) 100%
          );
          border-radius: 30px;
          padding: 3rem;
          margin: 4rem 0;
          border: 1px solid rgba(102, 126, 234, 0.1);
          backdrop-filter: blur(10px);
        }

        .join-cta-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .join-text h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .join-text p {
          color: #64748b;
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 500px;
        }

        .join-cta-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .join-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
        }

        .stats-section {
          padding: 4rem 0;
          text-align: center;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .stat-item {
          padding: 2rem 1rem;
          background: rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .stat-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.1);
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #64748b;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .content-wrapper {
            padding: 0 1rem;
          }

          .hero-section {
            padding: 2rem 0;
          }

          .action-buttons {
            flex-direction: column;
            align-items: center;
          }

          .btn-primary-hero,
          .btn-secondary-hero {
            width: 100%;
            max-width: 300px;
            justify-content: center;
          }

          .join-cta-content {
            flex-direction: column;
            text-align: center;
          }

          .join-cta-section {
            padding: 2rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
}

export default HomePageBody;
