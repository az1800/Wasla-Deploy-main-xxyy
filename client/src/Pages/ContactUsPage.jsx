// import Header from "../Components/Header";

// function ContactUsPage() {
//   return (
//     <>
//       <Header />
//       <div class="font-[sans-serif] max-w-6xl mx-auto relative bg-white rounded-lg py-6">
//         <div class="grid lg:grid-cols-3 items-center">
//           <div class="grid grid-cols-2 gap-4 z-20 relative lg:left-16 max-lg:px-4">
//             <div class="flex flex-col items-center justify-center rounded-lg w-full h-44 p-4 text-center bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)]">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 class="w-6 h-6 fill-blue-600"
//                 viewBox="0 0 512 512"
//               >
//                 <path
//                   d="M341.476 338.285c54.483-85.493 47.634-74.827 49.204-77.056C410.516 233.251 421 200.322 421 166 421 74.98 347.139 0 256 0 165.158 0 91 74.832 91 166c0 34.3 10.704 68.091 31.19 96.446l48.332 75.84C118.847 346.227 31 369.892 31 422c0 18.995 12.398 46.065 71.462 67.159C143.704 503.888 198.231 512 256 512c108.025 0 225-30.472 225-90 0-52.117-87.744-75.757-139.524-83.715zm-194.227-92.34a15.57 15.57 0 0 0-.517-.758C129.685 221.735 121 193.941 121 166c0-75.018 60.406-136 135-136 74.439 0 135 61.009 135 136 0 27.986-8.521 54.837-24.646 77.671-1.445 1.906 6.094-9.806-110.354 172.918L147.249 245.945zM256 482c-117.994 0-195-34.683-195-60 0-17.016 39.568-44.995 127.248-55.901l55.102 86.463a14.998 14.998 0 0 0 25.298 0l55.101-86.463C411.431 377.005 451 404.984 451 422c0 25.102-76.313 60-195 60z"
//                   data-original="#000000"
//                 ></path>
//                 <path
//                   d="M256 91c-41.355 0-75 33.645-75 75s33.645 75 75 75 75-33.645 75-75-33.645-75-75-75zm0 120c-24.813 0-45-20.187-45-45s20.187-45 45-45 45 20.187 45 45-20.187 45-45 45z"
//                   data-original="#000000"
//                 ></path>
//               </svg>
//               <h4 class="text-gray-800 text-sm font-bold mt-4">Visit office</h4>
//               <p class="text-xs text-gray-600 mt-1">
//                 {" "}
//                 123 Main Street, City, Country
//               </p>
//             </div>
//             <div class="flex flex-col items-center justify-center rounded-lg w-full h-44 p-4 text-center bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)]">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 class="w-6 h-6 fill-blue-600"
//                 viewBox="0 0 473.806 473.806"
//               >
//                 <path
//                   d="M374.456 293.506c-9.7-10.1-21.4-15.5-33.8-15.5-12.3 0-24.1 5.3-34.2 15.4l-31.6 31.5c-2.6-1.4-5.2-2.7-7.7-4-3.6-1.8-7-3.5-9.9-5.3-29.6-18.8-56.5-43.3-82.3-75-12.5-15.8-20.9-29.1-27-42.6 8.2-7.5 15.8-15.3 23.2-22.8 2.8-2.8 5.6-5.7 8.4-8.5 21-21 21-48.2 0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5-6-6.2-12.3-12.6-18.8-18.6-9.7-9.6-21.3-14.7-33.5-14.7s-24 5.1-34 14.7l-.2.2-34 34.3c-12.8 12.8-20.1 28.4-21.7 46.5-2.4 29.2 6.2 56.4 12.8 74.2 16.2 43.7 40.4 84.2 76.5 127.6 43.8 52.3 96.5 93.6 156.7 122.7 23 10.9 53.7 23.8 88 26 2.1.1 4.3.2 6.3.2 23.1 0 42.5-8.3 57.7-24.8.1-.2.3-.3.4-.5 5.2-6.3 11.2-12 17.5-18.1 4.3-4.1 8.7-8.4 13-12.9 9.9-10.3 15.1-22.3 15.1-34.6 0-12.4-5.3-24.3-15.4-34.3l-54.9-55.1zm35.8 105.3c-.1 0-.1.1 0 0-3.9 4.2-7.9 8-12.2 12.2-6.5 6.2-13.1 12.7-19.3 20-10.1 10.8-22 15.9-37.6 15.9-1.5 0-3.1 0-4.6-.1-29.7-1.9-57.3-13.5-78-23.4-56.6-27.4-106.3-66.3-147.6-115.6-34.1-41.1-56.9-79.1-72-119.9-9.3-24.9-12.7-44.3-11.2-62.6 1-11.7 5.5-21.4 13.8-29.7l34.1-34.1c4.9-4.6 10.1-7.1 15.2-7.1 6.3 0 11.4 3.8 14.6 7l.3.3c6.1 5.7 11.9 11.6 18 17.9 3.1 3.2 6.3 6.4 9.5 9.7l27.3 27.3c10.6 10.6 10.6 20.4 0 31-2.9 2.9-5.7 5.8-8.6 8.6-8.4 8.6-16.4 16.6-25.1 24.4-.2.2-.4.3-.5.5-8.6 8.6-7 17-5.2 22.7l.3.9c7.1 17.2 17.1 33.4 32.3 52.7l.1.1c27.6 34 56.7 60.5 88.8 80.8 4.1 2.6 8.3 4.7 12.3 6.7 3.6 1.8 7 3.5 9.9 5.3.4.2.8.5 1.2.7 3.4 1.7 6.6 2.5 9.9 2.5 8.3 0 13.5-5.2 15.2-6.9l34.2-34.2c3.4-3.4 8.8-7.5 15.1-7.5 6.2 0 11.3 3.9 14.4 7.3l.2.2 55.1 55.1c10.3 10.2 10.3 20.7.1 31.3zm-154.2-286.1c26.2 4.4 50 16.8 69 35.8s31.3 42.8 35.8 69c1.1 6.6 6.8 11.2 13.3 11.2.8 0 1.5-.1 2.3-.2 7.4-1.2 12.3-8.2 11.1-15.6-5.4-31.7-20.4-60.6-43.3-83.5s-51.8-37.9-83.5-43.3c-7.4-1.2-14.3 3.7-15.6 11s3.5 14.4 10.9 15.6zm217.2 96.3c-8.9-52.2-33.5-99.7-71.3-137.5s-85.3-62.4-137.5-71.3c-7.3-1.3-14.2 3.7-15.5 11-1.2 7.4 3.7 14.3 11.1 15.6 46.6 7.9 89.1 30 122.9 63.7 33.8 33.8 55.8 76.3 63.7 122.9 1.1 6.6 6.8 11.2 13.3 11.2.8 0 1.5-.1 2.3-.2 7.3-1.1 12.3-8.1 11-15.4z"
//                   data-original="#000000"
//                 ></path>
//               </svg>
//               <h4 class="text-gray-800 text-sm font-bold mt-4">Call us</h4>
//               <p class="text-xs text-gray-600 mt-1">+158 996 888</p>
//             </div>
//             <div class="flex flex-col items-center justify-center rounded-lg w-full h-44 p-4 text-center bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)]">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 class="w-6 h-6 fill-blue-600"
//                 viewBox="0 0 32 32"
//               >
//                 <path
//                   d="M8 30a1.001 1.001 0 0 1-1-1v-5H4c-1.654 0-3-1.346-3-3V5c0-1.654 1.346-3 3-3h24c1.654 0 3 1.346 3 3v16c0 1.654-1.346 3-3 3H15.851l-7.226 5.781A.998.998 0 0 1 8 30zM4 4c-.552 0-1 .449-1 1v16c0 .551.448 1 1 1h4a1 1 0 0 1 1 1v3.92l5.875-4.701A1 1 0 0 1 15.5 22H28c.552 0 1-.449 1-1V5c0-.551-.448-1-1-1z"
//                   data-original="#000000"
//                 ></path>
//                 <path
//                   d="M24 12H8a1 1 0 1 1 0-2h16a1 1 0 1 1 0 2zm-8 4H8a1 1 0 1 1 0-2h8a1 1 0 1 1 0 2z"
//                   data-original="#000000"
//                 ></path>
//               </svg>
//               <h4 class="text-gray-800 text-sm font-bold mt-4">Chat to us</h4>
//               <p class="text-xs text-gray-600 mt-1">info@example.com</p>
//             </div>
//             <div class="flex flex-col items-center justify-center rounded-lg w-full h-44 p-4 text-center bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)]">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 class="w-6 h-6 fill-blue-600"
//                 viewBox="0 0 100 100"
//               >
//                 <path
//                   d="M83 23h-3V11c0-3.309-2.692-6-6-6H26c-3.308 0-6 2.691-6 6v12h-3C8.729 23 2 29.729 2 38v30c0 4.963 4.037 9 9 9h9v12c0 3.309 2.692 6 6 6h48c3.308 0 6-2.691 6-6V77h9c4.963 0 9-4.037 9-9V38c0-8.271-6.729-15-15-15zM26 11h48v12H26zm0 78V59h48v30zm66-21c0 1.654-1.345 3-3 3h-9V59h3a3 3 0 1 0 0-6H17a3 3 0 1 0 0 6h3v12h-9c-1.655 0-3-1.346-3-3V38c0-4.963 4.037-9 9-9h66c4.963 0 9 4.037 9 9zm-27 0a3 3 0 0 1-3 3H38a3 3 0 1 1 0-6h24a3 3 0 0 1 3 3zm0 12a3 3 0 0 1-3 3H38a3 3 0 1 1 0-6h24a3 3 0 0 1 3 3zm21-42a3 3 0 0 1-3 3h-6a3 3 0 1 1 0-6h6a3 3 0 0 1 3 3z"
//                   data-original="#000000"
//                 ></path>
//               </svg>
//               <h4 class="text-gray-800 text-sm font-bold mt-4">Fax</h4>
//               <p class="text-xs text-gray-600 mt-1">+1-548-2588</p>
//             </div>
//           </div>

//           <div class="lg:col-span-2 bg-gradient-to-r from-[rgba(91,184,255,1)] via-[rgba(91,184,255,0.8)] to-[rgba(91,184,255,0.6)] rounded-lg sm:p-10 p-4 z-10 max-lg:-order-1 max-lg:mb-8 ">
//             <h2 class="text-2xl sm:text-3xl text-white text-center font-bold mb-6">
//               Contact us
//             </h2>
//             <form>
//               <div class="max-w-md mx-auto space-y-2">
//                 <input
//                   type="text"
//                   placeholder="Name"
//                   class="w-full bg-white rounded-md py-3 px-4 text-sm outline-none"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   class="w-full bg-white rounded-md py-3 px-4 text-sm outline-none"
//                 />
//                 <input
//                   type="email"
//                   placeholder="Phone No."
//                   class="w-full bg-white rounded-md py-3 px-4 text-sm outline-none"
//                 />
//                 <textarea
//                   placeholder="Message"
//                   rows="6"
//                   class="w-full bg-white rounded-md px-4 text-sm pt-3 outline-none"
//                 ></textarea>
//                 <button
//                   type="button"
//                   class="text-white w-full relative bg-black hover:bg-[#111] rounded-md text-sm px-6 py-3 !mt-4"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="16px"
//                     height="16px"
//                     fill="currentColor"
//                     class="mr-2 inline"
//                     viewBox="0 0 548.244 548.244"
//                   >
//                     <path
//                       fill-rule="evenodd"
//                       d="M392.19 156.054 211.268 281.667 22.032 218.58C8.823 214.168-.076 201.775 0 187.852c.077-13.923 9.078-26.24 22.338-30.498L506.15 1.549c11.5-3.697 24.123-.663 32.666 7.88 8.542 8.543 11.577 21.165 7.879 32.666L390.89 525.906c-4.258 13.26-16.575 22.261-30.498 22.338-13.923.076-26.316-8.823-30.728-22.032l-63.393-190.153z"
//                       clip-rule="evenodd"
//                       data-original="#000000"
//                     />
//                   </svg>
//                   Send Message
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default ContactUsPage;
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";

function ContactUsPage() {
  const { t, i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if current language is RTL
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactMethods = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      ),
      title: t("contactUs.contactMethods.office.title"),
      info: t("contactUs.contactMethods.office.info"),
      gradient: "from-blue-400 to-purple-500",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      ),
      title: t("contactUs.contactMethods.phone.title"),
      info: t("contactUs.contactMethods.phone.info"),
      gradient: "from-green-400 to-blue-500",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
      title: t("contactUs.contactMethods.email.title"),
      info: t("contactUs.contactMethods.email.info"),
      gradient: "from-purple-400 to-pink-500",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
      title: t("contactUs.contactMethods.fax.title"),
      info: t("contactUs.contactMethods.fax.info"),
      gradient: "from-orange-400 to-red-500",
    },
  ];

  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-15px) rotate(2deg);
          }
          50% {
            transform: translateY(-25px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-1deg);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(${isRTL ? "60px" : "-60px"});
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(${isRTL ? "-60px" : "60px"});
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .floating-shape {
          animation: float 22s ease-in-out infinite;
        }

        .floating-shape:nth-child(2) {
          animation-delay: -7s;
        }

        .floating-shape:nth-child(3) {
          animation-delay: -14s;
        }

        .slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .glass-form {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hover-lift {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(102, 126, 234, 0.2);
        }

        .input-focus {
          transition: all 0.3s ease;
        }

        .input-focus:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
          transform: translateY(-2px);
        }

        .submit-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          overflow: hidden;
        }

        .submit-button:before {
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
          transition: left 0.5s;
        }

        .submit-button:hover:before {
          left: 100%;
        }

        .loading-spinner {
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          width: 16px;
          height: 16px;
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

        .contact-card {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(255, 255, 255, 0.7) 100%
          );
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          position: relative;
          overflow: hidden;
        }

        .contact-card:before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
      `}</style>

      <Header />

      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 ">
        <div className="floating-shape absolute top-32 left-16 w-40 h-40 bg-gradient-to-br from-blue-400/15 to-purple-500/15 rounded-full blur-2xl"></div>
        <div className="floating-shape absolute top-80 right-32 w-56 h-56 bg-gradient-to-br from-purple-400/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="floating-shape absolute bottom-32 left-1/3 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-blue-500/20 rounded-full blur-xl"></div>
      </div>

      <div
        className={`relative z-10 min-h-screen py-16 mt-20 ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header Section */}
          <div
            className={`text-center mb-16 ${
              isVisible ? "fade-in-up" : "opacity-0"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 mb-6">
              <span className="text-sm font-semibold gradient-text">
                {t("contactUs.badge")}
              </span>
            </div>
            <h1
              className="gradient-text font-bold mb-4"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: "800",
              }}
            >
              {t("contactUs.title")}
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t("contactUs.subtitle")}
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Contact Methods Grid */}
            <div
              className={`lg:col-span-2 ${
                isVisible ? "slide-in-left" : "opacity-0"
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className={`contact-card rounded-2xl p-8 text-center hover-lift group`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${method.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <div className="text-white">{method.icon}</div>
                    </div>
                    <h4 className="text-gray-900 text-lg font-bold mb-3">
                      {method.title}
                    </h4>
                    <p className="text-gray-600 text-sm font-medium">
                      {method.info}
                    </p>
                  </div>
                ))}
              </div>

              {/* Additional Info Card */}
              <div
                className={`contact-card rounded-2xl p-8 mt-8 hover-lift ${
                  isVisible ? "fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: "0.8s" }}
              >
                <h3 className="gradient-text text-xl font-bold mb-4">
                  {t("contactUs.businessHours.title")}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {t("contactUs.businessHours.weekdays")}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {t("contactUs.businessHours.weekdaysTime")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {t("contactUs.businessHours.saturday")}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {t("contactUs.businessHours.saturdayTime")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {t("contactUs.businessHours.sunday")}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {t("contactUs.businessHours.sundayTime")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={`lg:col-span-3 ${
                isVisible ? "slide-in-right" : "opacity-0"
              }`}
            >
              <div className="glass-form rounded-3xl p-8 md:p-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {t("contactUs.form.title")}{" "}
                    <span className="gradient-text">
                      {t("contactUs.form.titleHighlight")}
                    </span>
                  </h2>
                  <p className="text-gray-600">
                    {t("contactUs.form.subtitle")}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {t("contactUs.form.fields.fullName")}{" "}
                        {t("contactUs.form.required")}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white/90 border-2 border-gray-200 rounded-xl py-4 px-6 text-gray-900 input-focus focus:outline-none"
                        placeholder={t("contactUs.form.fields.namePlaceholder")}
                      />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {t("contactUs.form.fields.email")}{" "}
                        {t("contactUs.form.required")}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white/90 border-2 border-gray-200 rounded-xl py-4 px-6 text-gray-900 input-focus focus:outline-none"
                        placeholder={t(
                          "contactUs.form.fields.emailPlaceholder"
                        )}
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t("contactUs.form.fields.phone")}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/90 border-2 border-gray-200 rounded-xl py-4 px-6 text-gray-900 input-focus focus:outline-none"
                      placeholder={t("contactUs.form.fields.phonePlaceholder")}
                    />
                  </div>

                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t("contactUs.form.fields.message")}{" "}
                      {t("contactUs.form.required")}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="6"
                      className="w-full bg-white/90 border-2 border-gray-200 rounded-xl py-4 px-6 text-gray-900 input-focus focus:outline-none resize-none"
                      placeholder={t(
                        "contactUs.form.fields.messagePlaceholder"
                      )}
                    ></textarea>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="submit-button w-full text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center justify-center gap-3">
                      {isSubmitting ? (
                        <>
                          <div className="loading-spinner"></div>
                          <span>{t("contactUs.form.buttons.send")}</span>
                        </>
                      ) : (
                        <></>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features Section */}
          <div className="mt-24">
            <div
              className={`text-center mb-12 ${
                isVisible ? "fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: "1s" }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t("contactUs.whyChooseUs.title")}{" "}
                <span className="gradient-text">
                  {t("contactUs.whyChooseUs.titleHighlight")}
                </span>
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {t("contactUs.whyChooseUs.subtitle")}
              </p>
            </div>

            <div
              className={`grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 ${
                isVisible ? "fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: "1.2s" }}
            >
              {[
                {
                  icon: "🚀",
                  title: t("contactUs.whyChooseUs.features.fastResponse.title"),
                  description: t(
                    "contactUs.whyChooseUs.features.fastResponse.description"
                  ),
                },
                {
                  icon: "🏆",
                  title: t("contactUs.whyChooseUs.features.expertTeam.title"),
                  description: t(
                    "contactUs.whyChooseUs.features.expertTeam.description"
                  ),
                },
                {
                  icon: "🔒",
                  title: t("contactUs.whyChooseUs.features.secure.title"),
                  description: t(
                    "contactUs.whyChooseUs.features.secure.description"
                  ),
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="contact-card rounded-2xl p-8 hover-lift text-center group"
                  style={{ animationDelay: `${1.4 + index * 0.2}s` }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 gradient-text">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUsPage;
