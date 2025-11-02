// import { MDBBtn, MDBInputGroup } from "mdb-react-ui-kit";
// import "../ComopnentsCss/getInTouch.css";
// import { useContext } from "react";
// import { LanguageContext } from "../Contexts/LanguageContext";
// function GetInTouch() {
//   const { language } = useContext(LanguageContext);
//   return (
//     <div className={`GetInTouchSection${language === "En" ? "" : "-Ar"}`}>
//       <div>
//         <h1>{language === "En" ? "Get in Touch" : "تواصل معنا"}</h1>
//         <p>
//           {language === "En"
//             ? "To become partner and provide service as accountants"
//             : "كن شريكًا وقدم خدماتك كمحاسب"}
//         </p>
//       </div>
//       <div>
//         {language === "En" ? (
//           <MDBInputGroup className="btnGroup">
//             <input
//               type="text"
//               className="text-black"
//               placeholder="Enter Your Email"
//             />
//             <MDBBtn color="dark" className="">
//               Subscribe
//             </MDBBtn>
//           </MDBInputGroup>
//         ) : (
//           <MDBInputGroup className="btnGroup">
//             <MDBBtn color="dark" className="">
//               اشترك
//             </MDBBtn>
//             <input
//               type="text"
//               className="text-black"
//               placeholder="ادخل بريدك الاكتروني"
//               style={{ textAlign: "right" }}
//             />
//           </MDBInputGroup>
//         )}
//       </div>
//     </div>
//   );
// }

// export default GetInTouch;

// second last

//
// import React, { useState, useEffect } from "react";
// import {
//   Mail,
//   Send,
//   CheckCircle,
//   AlertCircle,
//   Phone,
//   MapPin,
//   Clock,
// } from "lucide-react";

// function GetInTouch() {
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const [message, setMessage] = useState("");
//   const [subscriptionStatus, setSubscriptionStatus] = useState("idle"); // idle, loading, success, error
//   const [contactMethod, setContactMethod] = useState("email");
//   const [animationStarted, setAnimationStarted] = useState(false);

//   // Mock context for demo
//   const language = "En";

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setAnimationStarted(true);
//     }, 200);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleSubscribe = async (e) => {
//     e.preventDefault();
//     if (!email.trim()) return;

//     setSubscriptionStatus("loading");

//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 2000));

//     // Simulate success (you can add error handling here)
//     setSubscriptionStatus("success");
//     setEmail("");

//     // Reset status after 3 seconds
//     setTimeout(() => {
//       setSubscriptionStatus("idle");
//     }, 3000);
//   };

//   const handleContactSubmit = async (e) => {
//     e.preventDefault();
//     if (!email.trim() || !name.trim() || !message.trim()) return;

//     setSubscriptionStatus("loading");

//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 2000));

//     setSubscriptionStatus("success");
//     setEmail("");
//     setName("");
//     setMessage("");

//     setTimeout(() => {
//       setSubscriptionStatus("idle");
//     }, 3000);
//   };

//   const contactInfo = [
//     {
//       icon: <Phone className="contact-info-icon" />,
//       title: language === "En" ? "Phone" : "الهاتف",
//       value: "+966 11 234 5678",
//       subtitle: language === "En" ? "Mon-Fri 9AM-6PM" : "الاثنين-الجمعة 9ص-6م",
//     },
//     {
//       icon: <Mail className="contact-info-icon" />,
//       title: language === "En" ? "Email" : "البريد الإلكتروني",
//       value: "support@accountingplatform.com",
//       subtitle:
//         language === "En" ? "We reply within 24 hours" : "نرد خلال 24 ساعة",
//     },
//     {
//       icon: <MapPin className="contact-info-icon" />,
//       title: language === "En" ? "Office" : "المكتب",
//       value:
//         language === "En"
//           ? "Riyadh, Saudi Arabia"
//           : "الرياض، المملكة العربية السعودية",
//       subtitle: language === "En" ? "Visit by appointment" : "زيارة بموعد مسبق",
//     },
//   ];

//   return (
//     <>
//       <div
//         className={`get-in-touch-container ${
//           animationStarted ? "animated" : ""
//         }`}
//       >
//         {/* Background Elements */}
//         <div className="background-shapes">
//           <div className="floating-circle circle-1"></div>
//           <div className="floating-circle circle-2"></div>
//           <div className="floating-circle circle-3"></div>
//         </div>

//         <div className="content-wrapper">
//           {/* Header Section */}
//           <div className="header-section">
//             <div className="header-badge">
//               <Mail className="badge-icon" />
//               <span>{language === "En" ? "Let's Connect" : "لنتواصل"}</span>
//             </div>

//             <h1 className="main-title">
//               {language === "En" ? "Get in Touch" : "تواصل معنا"}
//             </h1>

//             <p className="subtitle">
//               {language === "En"
//                 ? "Ready to transform your financial management? Join our network of trusted accounting professionals or find the perfect accountant for your business."
//                 : "مستعد لتحويل إدارتك المالية؟ انضم إلى شبكتنا من المحاسبين المحترفين الموثوقين أو اعثر على المحاسب المثالي لعملك."}
//             </p>
//           </div>

//           {/* Main Content Grid */}
//           <div className="main-grid">
//             {/* Contact Form Section */}
//             <div className="contact-form-section">
//               <div className="form-tabs">
//                 <button
//                   className={`tab-button ${
//                     contactMethod === "email" ? "active" : ""
//                   }`}
//                   onClick={() => setContactMethod("email")}
//                 >
//                   <Mail className="tab-icon" />
//                   {language === "En" ? "Quick Subscribe" : "اشتراك سريع"}
//                 </button>
//                 <button
//                   className={`tab-button ${
//                     contactMethod === "contact" ? "active" : ""
//                   }`}
//                   onClick={() => setContactMethod("contact")}
//                 >
//                   <Send className="tab-icon" />
//                   {language === "En" ? "Send Message" : "إرسال رسالة"}
//                 </button>
//               </div>

//               {contactMethod === "email" ? (
//                 <form onSubmit={handleSubscribe} className="subscription-form">
//                   <div className="form-content">
//                     <h3 className="form-title">
//                       {language === "En"
//                         ? "Join Our Partner Network"
//                         : "انضم إلى شبكة شركائنا"}
//                     </h3>
//                     <p className="form-description">
//                       {language === "En"
//                         ? "Get updates on new opportunities and grow your accounting practice"
//                         : "احصل على التحديثات حول الفرص الجديدة وانمِ ممارستك المحاسبية"}
//                     </p>

//                     <div className="input-group">
//                       <div className="input-wrapper">
//                         <Mail className="input-icon" />
//                         <input
//                           type="email"
//                           value={email}
//                           onChange={(e) => setEmail(e.target.value)}
//                           placeholder={
//                             language === "En"
//                               ? "Enter your email address"
//                               : "أدخل عنوان بريدك الإلكتروني"
//                           }
//                           className="form-input"
//                           required
//                           disabled={subscriptionStatus === "loading"}
//                         />
//                       </div>

//                       <button
//                         type="submit"
//                         className="submit-button"
//                         disabled={
//                           subscriptionStatus === "loading" || !email.trim()
//                         }
//                       >
//                         {subscriptionStatus === "loading" ? (
//                           <div className="loading-spinner"></div>
//                         ) : subscriptionStatus === "success" ? (
//                           <CheckCircle className="button-icon" />
//                         ) : (
//                           <Send className="button-icon" />
//                         )}
//                         <span>
//                           {subscriptionStatus === "loading"
//                             ? language === "En"
//                               ? "Subscribing..."
//                               : "جاري الاشتراك..."
//                             : subscriptionStatus === "success"
//                             ? language === "En"
//                               ? "Subscribed!"
//                               : "تم الاشتراك!"
//                             : language === "En"
//                             ? "Subscribe"
//                             : "اشترك"}
//                         </span>
//                       </button>
//                     </div>
//                   </div>
//                 </form>
//               ) : (
//                 <form onSubmit={handleContactSubmit} className="contact-form">
//                   <div className="form-content">
//                     <h3 className="form-title">
//                       {language === "En"
//                         ? "Send us a Message"
//                         : "أرسل لنا رسالة"}
//                     </h3>
//                     <p className="form-description">
//                       {language === "En"
//                         ? "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
//                         : "لديك أسئلة؟ نحب أن نسمع منك. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن."}
//                     </p>

//                     <div className="form-fields">
//                       <div className="input-wrapper">
//                         <input
//                           type="text"
//                           value={name}
//                           onChange={(e) => setName(e.target.value)}
//                           placeholder={language === "En" ? "Your name" : "اسمك"}
//                           className="form-input"
//                           required
//                           disabled={subscriptionStatus === "loading"}
//                         />
//                       </div>

//                       <div className="input-wrapper">
//                         <Mail className="input-icon" />
//                         <input
//                           type="email"
//                           value={email}
//                           onChange={(e) => setEmail(e.target.value)}
//                           placeholder={
//                             language === "En"
//                               ? "Your email"
//                               : "بريدك الإلكتروني"
//                           }
//                           className="form-input"
//                           required
//                           disabled={subscriptionStatus === "loading"}
//                         />
//                       </div>

//                       <div className="input-wrapper">
//                         <textarea
//                           value={message}
//                           onChange={(e) => setMessage(e.target.value)}
//                           placeholder={
//                             language === "En" ? "Your message..." : "رسالتك..."
//                           }
//                           className="form-textarea"
//                           rows="4"
//                           required
//                           disabled={subscriptionStatus === "loading"}
//                         />
//                       </div>

//                       <button
//                         type="submit"
//                         className="submit-button full-width"
//                         disabled={
//                           subscriptionStatus === "loading" ||
//                           !email.trim() ||
//                           !name.trim() ||
//                           !message.trim()
//                         }
//                       >
//                         {subscriptionStatus === "loading" ? (
//                           <div className="loading-spinner"></div>
//                         ) : subscriptionStatus === "success" ? (
//                           <CheckCircle className="button-icon" />
//                         ) : (
//                           <Send className="button-icon" />
//                         )}
//                         <span>
//                           {subscriptionStatus === "loading"
//                             ? language === "En"
//                               ? "Sending..."
//                               : "جاري الإرسال..."
//                             : subscriptionStatus === "success"
//                             ? language === "En"
//                               ? "Message Sent!"
//                               : "تم إرسال الرسالة!"
//                             : language === "En"
//                             ? "Send Message"
//                             : "إرسال الرسالة"}
//                         </span>
//                       </button>
//                     </div>
//                   </div>
//                 </form>
//               )}

//               {/* Status Messages */}
//               {subscriptionStatus === "success" && (
//                 <div className="status-message success">
//                   <CheckCircle className="status-icon" />
//                   <p>
//                     {contactMethod === "email"
//                       ? language === "En"
//                         ? "Successfully subscribed to our updates!"
//                         : "تم الاشتراك بنجاح في تحديثاتنا!"
//                       : language === "En"
//                       ? "Message sent successfully! We'll get back to you soon."
//                       : "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً."}
//                   </p>
//                 </div>
//               )}

//               {subscriptionStatus === "error" && (
//                 <div className="status-message error">
//                   <AlertCircle className="status-icon" />
//                   <p>
//                     {language === "En"
//                       ? "Something went wrong. Please try again."
//                       : "حدث خطأ ما. يرجى المحاولة مرة أخرى."}
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Contact Information Section */}
//             <div className="contact-info-section">
//               <h3 className="info-title">
//                 {language === "En"
//                   ? "Other Ways to Reach Us"
//                   : "طرق أخرى للتواصل معنا"}
//               </h3>

//               <div className="contact-info-grid">
//                 {contactInfo.map((info, index) => (
//                   <div key={index} className="contact-info-card">
//                     {info.icon}
//                     <div className="info-content">
//                       <h4 className="info-label">{info.title}</h4>
//                       <p className="info-value">{info.value}</p>
//                       <p className="info-subtitle">{info.subtitle}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Quick Stats */}
//               <div className="quick-stats">
//                 <div className="stat-item">
//                   <div className="stat-number">24h</div>
//                   <div className="stat-label">
//                     {language === "En" ? "Response Time" : "وقت الاستجابة"}
//                   </div>
//                 </div>
//                 <div className="stat-item">
//                   <div className="stat-number">500+</div>
//                   <div className="stat-label">
//                     {language === "En" ? "Partner Firms" : "شركة شريكة"}
//                   </div>
//                 </div>
//                 <div className="stat-item">
//                   <div className="stat-number">10K+</div>
//                   <div className="stat-label">
//                     {language === "En" ? "Happy Clients" : "عميل سعيد"}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .get-in-touch-container {
//           position: relative;
//           min-height: 100vh;
//           background: linear-gradient(
//             135deg,
//             rgba(102, 126, 234, 0.05) 0%,
//             rgba(118, 75, 162, 0.05) 50%,
//             rgba(249, 168, 212, 0.05) 100%
//           );
//           padding: 4rem 2rem;
//           overflow: hidden;
//           opacity: 0;
//           transform: translateY(30px);
//           transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .get-in-touch-container.animated {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .background-shapes {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           pointer-events: none;
//         }

//         .floating-circle {
//           position: absolute;
//           border-radius: 50%;
//           opacity: 0.1;
//           animation: floatCircle 25s infinite ease-in-out;
//         }

//         .circle-1 {
//           width: 200px;
//           height: 200px;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           top: 20%;
//           left: 10%;
//           animation-delay: 0s;
//         }

//         .circle-2 {
//           width: 150px;
//           height: 150px;
//           background: linear-gradient(135deg, #f093fb, #f5576c);
//           top: 60%;
//           right: 15%;
//           animation-delay: -8s;
//         }

//         .circle-3 {
//           width: 100px;
//           height: 100px;
//           background: linear-gradient(135deg, #4facfe, #00f2fe);
//           bottom: 20%;
//           left: 20%;
//           animation-delay: -15s;
//         }

//         @keyframes floatCircle {
//           0%,
//           100% {
//             transform: translate(0, 0) scale(1);
//           }
//           25% {
//             transform: translate(20px, -20px) scale(1.1);
//           }
//           50% {
//             transform: translate(-15px, 15px) scale(0.9);
//           }
//           75% {
//             transform: translate(25px, 10px) scale(1.05);
//           }
//         }

//         .content-wrapper {
//           max-width: 1200px;
//           margin: 0 auto;
//           position: relative;
//           z-index: 2;
//         }

//         .header-section {
//           text-align: center;
//           margin-bottom: 4rem;
//         }

//         .header-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: rgba(102, 126, 234, 0.1);
//           border: 1px solid rgba(102, 126, 234, 0.2);
//           padding: 0.75rem 1.5rem;
//           border-radius: 50px;
//           margin-bottom: 2rem;
//           color: #667eea;
//           font-weight: 500;
//           animation: pulse 3s infinite;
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
//             box-shadow: 0 0 0 15px rgba(102, 126, 234, 0);
//           }
//         }

//         .main-title {
//           font-size: clamp(2.5rem, 5vw, 4rem);
//           font-weight: 800;
//           background: linear-gradient(135deg, #1e293b 0%, #667eea 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 1.5rem;
//           line-height: 1.2;
//         }

//         .subtitle {
//           font-size: 1.2rem;
//           color: #64748b;
//           max-width: 700px;
//           margin: 0 auto;
//           line-height: 1.6;
//         }

//         .main-grid {
//           display: grid;
//           grid-template-columns: 2fr 1fr;
//           gap: 4rem;
//           align-items: start;
//         }

//         .contact-form-section {
//           background: rgba(255, 255, 255, 0.8);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 24px;
//           padding: 2.5rem;
//           box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
//         }

//         .form-tabs {
//           display: flex;
//           gap: 1rem;
//           margin-bottom: 2rem;
//           background: rgba(102, 126, 234, 0.05);
//           padding: 0.5rem;
//           border-radius: 12px;
//         }

//         .tab-button {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.5rem;
//           padding: 1rem;
//           background: none;
//           border: none;
//           border-radius: 8px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-weight: 500;
//           color: #64748b;
//         }

//         .tab-button.active {
//           background: white;
//           color: #667eea;
//           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
//         }

//         .tab-button:hover:not(.active) {
//           background: rgba(255, 255, 255, 0.5);
//         }

//         .tab-icon {
//           width: 18px;
//           height: 18px;
//         }

//         .subscription-form,
//         .contact-form {
//           animation: slideIn 0.5s ease-out;
//         }

//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateX(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         .form-content {
//           margin-bottom: 2rem;
//         }

//         .form-title {
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 0.5rem;
//         }

//         .form-description {
//           color: #64748b;
//           line-height: 1.6;
//           margin-bottom: 1.5rem;
//         }

//         .input-group {
//           display: flex;
//           gap: 1rem;
//           align-items: flex-end;
//         }

//         .form-fields {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .input-wrapper {
//           position: relative;
//           flex: 1;
//         }

//         .input-icon {
//           position: absolute;
//           left: 1rem;
//           top: 50%;
//           transform: translateY(-50%);
//           width: 20px;
//           height: 20px;
//           color: #64748b;
//           pointer-events: none;
//         }

//         .form-input {
//           width: 100%;
//           padding: 1rem;
//           padding-left: 3rem;
//           border: 2px solid #e2e8f0;
//           border-radius: 12px;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//           background: white;
//         }

//         .form-input:focus {
//           outline: none;
//           border-color: #667eea;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .form-input:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//         }

//         .form-textarea {
//           width: 100%;
//           padding: 1rem;
//           border: 2px solid #e2e8f0;
//           border-radius: 12px;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//           background: white;
//           resize: vertical;
//           font-family: inherit;
//         }

//         .form-textarea:focus {
//           outline: none;
//           border-color: #667eea;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .form-textarea:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//         }

//         .submit-button {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           padding: 1rem 1.5rem;
//           border-radius: 12px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
//           white-space: nowrap;
//           min-width: 120px;
//         }

//         .submit-button.full-width {
//           width: 100%;
//           min-width: auto;
//         }

//         .submit-button:hover:not(:disabled) {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
//         }

//         .submit-button:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//           transform: none;
//         }

//         .button-icon {
//           width: 18px;
//           height: 18px;
//         }

//         .loading-spinner {
//           width: 18px;
//           height: 18px;
//           border: 2px solid rgba(255, 255, 255, 0.3);
//           border-top: 2px solid white;
//           border-radius: 50%;
//           animation: spin 1s linear infinite;
//         }

//         @keyframes spin {
//           0% {
//             transform: rotate(0deg);
//           }
//           100% {
//             transform: rotate(360deg);
//           }
//         }

//         .status-message {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           padding: 1rem;
//           border-radius: 12px;
//           margin-top: 1rem;
//           animation: slideDown 0.5s ease-out;
//         }

//         .status-message.success {
//           background: rgba(34, 197, 94, 0.1);
//           border: 1px solid rgba(34, 197, 94, 0.2);
//           color: #166534;
//         }

//         .status-message.error {
//           background: rgba(239, 68, 68, 0.1);
//           border: 1px solid rgba(239, 68, 68, 0.2);
//           color: #dc2626;
//         }

//         .status-icon {
//           width: 20px;
//           height: 20px;
//           flex-shrink: 0;
//         }

//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .contact-info-section {
//           background: rgba(255, 255, 255, 0.6);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 24px;
//           padding: 2rem;
//           height: fit-content;
//           position: sticky;
//           top: 2rem;
//         }

//         .info-title {
//           font-size: 1.25rem;
//           font-weight: 700;
//           color: #1e293b;
//           margin-bottom: 1.5rem;
//         }

//         .contact-info-grid {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//           margin-bottom: 2rem;
//         }

//         .contact-info-card {
//           display: flex;
//           align-items: flex-start;
//           gap: 1rem;
//           padding: 1rem;
//           background: rgba(255, 255, 255, 0.5);
//           border-radius: 12px;
//           transition: all 0.3s ease;
//         }

//         .contact-info-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//         }

//         .contact-info-icon {
//           width: 24px;
//           height: 24px;
//           color: #667eea;
//           flex-shrink: 0;
//           margin-top: 0.25rem;
//         }

//         .info-content {
//           flex: 1;
//         }

//         .info-label {
//           font-weight: 600;
//           color: #1e293b;
//           margin-bottom: 0.25rem;
//         }

//         .info-value {
//           color: #64748b;
//           margin-bottom: 0.25rem;
//         }

//         .info-subtitle {
//           font-size: 0.875rem;
//           color: #94a3b8;
//         }

//         .quick-stats {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 1rem;
//           padding-top: 1.5rem;
//           border-top: 1px solid rgba(102, 126, 234, 0.1);
//         }

//         .stat-item {
//           text-align: center;
//           padding: 1rem;
//           background: rgba(102, 126, 234, 0.05);
//           border-radius: 12px;
//         }

//         .stat-number {
//           font-size: 1.5rem;
//           font-weight: 800;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           margin-bottom: 0.25rem;
//         }

//         .stat-label {
//           font-size: 0.875rem;
//           color: #64748b;
//           font-weight: 500;
//         }

//         @media (max-width: 1024px) {
//           .main-grid {
//             grid-template-columns: 1fr;
//             gap: 2rem;
//           }

//           .contact-info-section {
//             position: static;
//           }

//           .quick-stats {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .get-in-touch-container {
//             padding: 2rem 1rem;
//           }

//           .contact-form-section {
//             padding: 1.5rem;
//           }

//           .contact-info-section {
//             padding: 1.5rem;
//           }

//           .input-group {
//             flex-direction: column;
//             align-items: stretch;
//           }

//           .form-tabs {
//             flex-direction: column;
//           }

//           .main-title {
//             font-size: 2rem;
//           }

//           .subtitle {
//             font-size: 1.1rem;
//           }
//         }

//         @media (max-width: 480px) {
//           .quick-stats {
//             grid-template-columns: 1fr;
//           }

//           .header-section {
//             margin-bottom: 2rem;
//           }
//         }
//       `}</style>
//     </>
//   );
// }

// export default GetInTouch;
// // last update

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

function GetInTouch() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState("idle");
  const [contactMethod, setContactMethod] = useState("email");
  const [animationStarted, setAnimationStarted] = useState(false);

  const isRTL = i18n.language === "ar";

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationStarted(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscriptionStatus("loading");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSubscriptionStatus("success");
    setEmail("");

    setTimeout(() => {
      setSubscriptionStatus("idle");
    }, 3000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !name.trim() || !message.trim()) return;

    setSubscriptionStatus("loading");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSubscriptionStatus("success");
    setEmail("");
    setName("");
    setMessage("");

    setTimeout(() => {
      setSubscriptionStatus("idle");
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="contact-info-icon" />,
      title: t("getInTouch.contact.phone"),
      value: "+966 11 234 5678",
      subtitle: t("getInTouch.contact.phoneHours"),
    },
    {
      icon: <Mail className="contact-info-icon" />,
      title: t("getInTouch.contact.email"),
      value: "support@accountingplatform.com",
      subtitle: t("getInTouch.contact.emailResponse"),
    },
    {
      icon: <MapPin className="contact-info-icon" />,
      title: t("getInTouch.contact.office"),
      value: t("getInTouch.contact.location"),
      subtitle: t("getInTouch.contact.visitNote"),
    },
  ];

  return (
    <>
      <div
        className={`get-in-touch-container ${
          animationStarted ? "animated" : ""
        } ${isRTL ? "rtl" : "ltr"}`}
      >
        {/* Background Elements */}
        <div className="background-shapes">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>

        <div className="content-wrapper">
          {/* Header Section */}
          <div className="header-section">
            <div className="header-badge">
              <Mail className="badge-icon" />
              <span>{t("getInTouch.badge")}</span>
            </div>

            <h1 className="main-title">{t("getInTouch.title")}</h1>

            <p className="subtitle">{t("getInTouch.subtitle")}</p>
          </div>

          {/* Main Content - Horizontal Layout for Desktop */}
          <div className="main-content">
            {/* Left Side - Contact Form */}
            <div className="contact-form-section">
              <div className="form-tabs">
                <button
                  className={`tab-button ${
                    contactMethod === "email" ? "active" : ""
                  }`}
                  onClick={() => setContactMethod("email")}
                >
                  <Mail className="tab-icon" />
                  {t("getInTouch.tabs.subscribe")}
                </button>
                <button
                  className={`tab-button ${
                    contactMethod === "contact" ? "active" : ""
                  }`}
                  onClick={() => setContactMethod("contact")}
                >
                  <Send className="tab-icon" />
                  {t("getInTouch.tabs.message")}
                </button>
              </div>

              {contactMethod === "email" ? (
                <form onSubmit={handleSubscribe} className="subscription-form">
                  <div className="form-content">
                    <h3 className="form-title">
                      {t("getInTouch.forms.subscribe.title")}
                    </h3>
                    <p className="form-description">
                      {t("getInTouch.forms.subscribe.description")}
                    </p>

                    <div className="horizontal-input-group">
                      <div className="input-wrapper-flex">
                        <Mail className="input-icon" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t(
                            "getInTouch.forms.subscribe.emailPlaceholder"
                          )}
                          className="form-input"
                          required
                          disabled={subscriptionStatus === "loading"}
                        />
                      </div>

                      <button
                        type="submit"
                        className="submit-button"
                        disabled={
                          subscriptionStatus === "loading" || !email.trim()
                        }
                      >
                        {subscriptionStatus === "loading" ? (
                          <div className="loading-spinner"></div>
                        ) : subscriptionStatus === "success" ? (
                          <CheckCircle className="button-icon" />
                        ) : (
                          <Send className="button-icon" />
                        )}
                        <span>
                          {subscriptionStatus === "loading"
                            ? t("getInTouch.forms.subscribe.subscribing")
                            : subscriptionStatus === "success"
                            ? t("getInTouch.forms.subscribe.subscribed")
                            : t("getInTouch.forms.subscribe.subscribe")}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-content">
                    <h3 className="form-title">
                      {t("getInTouch.forms.contact.title")}
                    </h3>
                    <p className="form-description">
                      {t("getInTouch.forms.contact.description")}
                    </p>

                    <div className="form-fields">
                      <div className="form-row">
                        <div className="input-wrapper">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t(
                              "getInTouch.forms.contact.namePlaceholder"
                            )}
                            className="form-input"
                            required
                            disabled={subscriptionStatus === "loading"}
                          />
                        </div>

                        <div className="input-wrapper">
                          <Mail className="input-icon" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t(
                              "getInTouch.forms.contact.emailPlaceholder"
                            )}
                            className="form-input"
                            required
                            disabled={subscriptionStatus === "loading"}
                          />
                        </div>
                      </div>

                      <div className="input-wrapper">
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={t(
                            "getInTouch.forms.contact.messagePlaceholder"
                          )}
                          className="form-textarea"
                          rows="4"
                          required
                          disabled={subscriptionStatus === "loading"}
                        />
                      </div>

                      <button
                        type="submit"
                        className="submit-button full-width"
                        disabled={
                          subscriptionStatus === "loading" ||
                          !email.trim() ||
                          !name.trim() ||
                          !message.trim()
                        }
                      >
                        {subscriptionStatus === "loading" ? (
                          <div className="loading-spinner"></div>
                        ) : subscriptionStatus === "success" ? (
                          <CheckCircle className="button-icon" />
                        ) : (
                          <Send className="button-icon" />
                        )}
                        <span>
                          {subscriptionStatus === "loading"
                            ? t("getInTouch.forms.contact.sending")
                            : subscriptionStatus === "success"
                            ? t("getInTouch.forms.contact.sent")
                            : t("getInTouch.forms.contact.send")}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Status Messages */}
              {subscriptionStatus === "success" && (
                <div className="status-message success">
                  <CheckCircle className="status-icon" />
                  <p>
                    {contactMethod === "email"
                      ? t("getInTouch.messages.subscribeSuccess")
                      : t("getInTouch.messages.messageSuccess")}
                  </p>
                </div>
              )}

              {subscriptionStatus === "error" && (
                <div className="status-message error">
                  <AlertCircle className="status-icon" />
                  <p>{t("getInTouch.messages.error")}</p>
                </div>
              )}
            </div>

            {/* Right Side - Contact Information */}
            <div className="contact-info-section">
              <h3 className="info-title">
                {t("getInTouch.contactInfo.title")}
              </h3>

              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-card">
                    {info.icon}
                    <div className="info-content">
                      <h4 className="info-label">{info.title}</h4>
                      <p className="info-value">{info.value}</p>
                      <p className="info-subtitle">{info.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-number">24h</div>
                  <div className="stat-label">
                    {t("getInTouch.stats.responseTime")}
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">
                    {t("getInTouch.stats.partnerFirms")}
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">
                    {t("getInTouch.stats.happyClients")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .get-in-touch-container {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            rgba(102, 126, 234, 0.05) 0%,
            rgba(118, 75, 162, 0.05) 50%,
            rgba(249, 168, 212, 0.05) 100%
          );
          padding: 4rem 2rem;
          overflow: hidden;
          opacity: 0;
          transform: translateY(30px);
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .get-in-touch-container.animated {
          opacity: 1;
          transform: translateY(0);
        }

        .get-in-touch-container.rtl {
          direction: rtl;
        }

        .get-in-touch-container.ltr {
          direction: ltr;
        }

        .background-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .floating-circle {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
          animation: floatCircle 25s infinite ease-in-out;
        }

        .circle-1 {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .circle-2 {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, #f093fb, #f5576c);
          top: 60%;
          right: 15%;
          animation-delay: -8s;
        }

        .circle-3 {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          bottom: 20%;
          left: 20%;
          animation-delay: -15s;
        }

        @keyframes floatCircle {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -20px) scale(1.1);
          }
          50% {
            transform: translate(-15px, 15px) scale(0.9);
          }
          75% {
            transform: translate(25px, 10px) scale(1.05);
          }
        }

        .content-wrapper {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .header-section {
          text-align: center;
          margin-bottom: 4rem;
        }

        .header-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.2);
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          margin-bottom: 2rem;
          color: #667eea;
          font-weight: 500;
          animation: pulse 3s infinite;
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
            box-shadow: 0 0 0 15px rgba(102, 126, 234, 0);
          }
        }

        .main-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          background: linear-gradient(135deg, #1e293b 0%, #667eea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .subtitle {
          font-size: 1.2rem;
          color: #64748b;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Main horizontal layout for desktop */
        .main-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .contact-form-section {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          height: fit-content;
        }

        .form-tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 2.5rem;
          background: rgba(102, 126, 234, 0.05);
          padding: 0.5rem;
          border-radius: 12px;
        }

        .tab-button {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          color: #64748b;
        }

        .tab-button.active {
          background: white;
          color: #667eea;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .tab-button:hover:not(.active) {
          background: rgba(255, 255, 255, 0.5);
        }

        .tab-icon {
          width: 18px;
          height: 18px;
        }

        .subscription-form,
        .contact-form {
          animation: slideIn 0.5s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .form-content {
          margin-bottom: 2rem;
        }

        .form-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .form-description {
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 2rem;
          font-size: 1.05rem;
        }

        /* Horizontal input group for subscription form */
        .horizontal-input-group {
          display: flex;
          gap: 1rem;
          align-items: flex-end;
        }

        .input-wrapper-flex {
          position: relative;
          flex: 1;
        }

        /* Vertical form fields for contact form */
        .form-fields {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: #64748b;
          pointer-events: none;
        }

        .rtl .input-icon {
          left: auto;
          right: 1rem;
        }

        .form-input {
          width: 100%;
          padding: 1rem;
          padding-left: 3rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: white;
        }

        .rtl .form-input {
          padding-left: 1rem;
          padding-right: 3rem;
          text-align: right;
        }

        .form-input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-input:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-textarea {
          width: 100%;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: white;
          resize: vertical;
          font-family: inherit;
        }

        .rtl .form-textarea {
          text-align: right;
        }

        .form-textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-textarea:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .submit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          white-space: nowrap;
          min-width: 140px;
          font-size: 1rem;
        }

        .submit-button.full-width {
          width: 100%;
          min-width: auto;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .button-icon {
          width: 18px;
          height: 18px;
        }

        .loading-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .status-message {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border-radius: 12px;
          margin-top: 1.5rem;
          animation: slideDown 0.5s ease-out;
        }

        .status-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: #166534;
        }

        .status-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #dc2626;
        }

        .status-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .contact-info-section {
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 24px;
          padding: 2.5rem;
          height: fit-content;
          position: sticky;
          top: 2rem;
        }

        .info-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 2rem;
          text-align: center;
        }

        .contact-info-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .contact-info-card {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 16px;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .contact-info-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          background: rgba(255, 255, 255, 0.9);
        }

        .contact-info-icon {
          width: 28px;
          height: 28px;
          color: #667eea;
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .info-content {
          flex: 1;
        }

        .info-label {
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .info-value {
          color: #667eea;
          margin-bottom: 0.25rem;
          font-weight: 600;
          font-size: 1rem;
        }

        .info-subtitle {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .quick-stats {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(102, 126, 234, 0.1);
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: rgba(102, 126, 234, 0.05);
          border-radius: 16px;
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .stat-item:hover {
          background: rgba(102, 126, 234, 0.1);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.15);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 600;
        }

        @media (max-width: 1200px) {
          .main-content {
            gap: 3rem;
          }

          .contact-form-section {
            padding: 2.5rem;
          }

          .contact-info-section {
            padding: 2rem;
          }
        }

        @media (max-width: 1024px) {
          .main-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .contact-info-section {
            position: static;
          }

          .quick-stats {
            grid-template-columns: repeat(3, 1fr);
          }

          .info-title {
            text-align: left;
          }
        }

        @media (max-width: 768px) {
          .get-in-touch-container {
            padding: 2rem 1rem;
          }

          .contact-form-section {
            padding: 2rem;
          }

          .contact-info-section {
            padding: 2rem;
          }

          .horizontal-input-group {
            flex-direction: column;
            align-items: stretch;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .form-tabs {
            flex-direction: column;
          }

          .main-title {
            font-size: 2.5rem;
          }

          .subtitle {
            font-size: 1.1rem;
          }

          .form-title {
            font-size: 1.5rem;
          }

          .contact-info-grid {
            gap: 1rem;
          }

          .contact-info-card {
            padding: 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .quick-stats {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .header-section {
            margin-bottom: 2rem;
          }

          .contact-form-section {
            padding: 1.5rem;
          }

          .contact-info-section {
            padding: 1.5rem;
          }

          .stat-item {
            padding: 1rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </>
  );
}

export default GetInTouch;
