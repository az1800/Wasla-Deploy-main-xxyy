import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";

// Placeholder Footer component
const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
};

function AboutUsPage() {
  const { t, i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  // Check if current language is RTL
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(1deg);
          }
          50% {
            transform: translateY(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-1deg);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(${isRTL ? "50px" : "-50px"});
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(${isRTL ? "-50px" : "50px"});
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
        }

        .floating-shape {
          animation: float 25s ease-in-out infinite;
        }

        .floating-shape:nth-child(2) {
          animation-delay: -8s;
        }

        .floating-shape:nth-child(3) {
          animation-delay: -16s;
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
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hover-lift {
          transition: all 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
        }

        .image-hover {
          transition: all 0.3s ease;
        }

        .image-hover:hover {
          transform: scale(1.05);
        }

        .stat-number {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <Header />

      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="floating-shape absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-xl"></div>
        <div className="floating-shape absolute top-60 right-20 w-48 h-48 bg-gradient-to-br from-purple-400/15 to-pink-500/15 rounded-full blur-2xl"></div>
        <div className="floating-shape absolute bottom-40 left-1/4 w-24 h-24 bg-gradient-to-br from-indigo-400/25 to-blue-500/25 rounded-full blur-lg"></div>
      </div>

      <section
        className={`py-24 relative z-10 min-h-screen ${isRTL ? "rtl" : "ltr"}`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="w-full max-w-7xl px-4 md:px-8 lg:px-8 mx-auto">
          <div className="w-full justify-start items-center gap-16 grid lg:grid-cols-2 grid-cols-1">
            {/* Images Section */}
            <div
              className={`w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last ${
                isVisible ? "slide-in-left" : "opacity-0"
              }`}
            >
              <div className="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                <div className="glass-card rounded-2xl p-1 hover-lift">
                  <img
                    className="rounded-xl object-cover w-full h-80 image-hover"
                    src="https://pagedone.io/asset/uploads/1717741205.png"
                    alt="About Us - Team collaboration"
                  />
                </div>
              </div>
              <div className="glass-card rounded-2xl p-1 hover-lift">
                <img
                  className="sm:ml-0 ml-auto rounded-xl object-cover w-full h-80 image-hover"
                  src="https://pagedone.io/asset/uploads/1717741215.png"
                  alt="About Us - Professional environment"
                />
              </div>
            </div>

            {/* Content Section */}
            <div
              className={`w-full flex-col justify-center lg:items-start items-center gap-12 inline-flex ${
                isVisible ? "slide-in-right" : "opacity-0"
              }`}
            >
              <div className="w-full flex-col justify-center items-start gap-10 flex">
                {/* Title and Description */}
                <div
                  className={`w-full flex-col justify-start ${
                    isRTL ? "lg:items-end" : "lg:items-start"
                  } items-center gap-6 flex`}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100">
                    <span className="text-sm font-semibold gradient-text">
                      {t("aboutUs.badge")}
                    </span>
                  </div>

                  <h2
                    className={`text-gray-900 font-bold font-sans leading-tight ${
                      isRTL ? "lg:text-end" : "lg:text-start"
                    } text-center`}
                    style={{
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                      fontWeight: "800",
                    }}
                  >
                    <span className="gradient-text">{t("aboutUs.title")}</span>{" "}
                    {t("aboutUs.titleSuffix")}
                  </h2>

                  <p
                    className={`text-gray-600 text-lg font-normal leading-relaxed ${
                      isRTL ? "lg:text-end" : "lg:text-start"
                    } text-center max-w-2xl`}
                  >
                    {t("aboutUs.description")}
                  </p>
                </div>

                {/* Stats Section */}
                <div
                  className={`w-full lg:justify-start justify-center items-center gap-8 inline-flex flex-wrap ${
                    isVisible ? "fade-in-up" : "opacity-0"
                  }`}
                >
                  {[
                    { number: "33+", label: t("aboutUs.stats.experience") },
                    { number: "125+", label: t("aboutUs.stats.projects") },
                    { number: "52+", label: t("aboutUs.stats.clients") },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="glass-card rounded-2xl p-6 flex-col justify-center items-center inline-flex hover-lift min-w-[140px]"
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <h3 className="stat-number text-4xl font-bold font-sans leading-normal mb-2">
                        {stat.number}
                      </h3>
                      <h6 className="text-gray-600 text-sm font-medium leading-relaxed text-center">
                        {stat.label}
                      </h6>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div
                className={`${isVisible ? "fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: "0.8s" }}
              >
                <button className="group relative sm:w-fit w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 ease-in-out rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3">
                  <span className="text-white text-base font-semibold leading-6">
                    {t("aboutUs.cta")}
                  </span>
                  <svg
                    className={`w-5 h-5 text-white transition-transform duration-300 ${
                      isRTL
                        ? "group-hover:-translate-x-1 rotate-180"
                        : "group-hover:translate-x-1"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Features Section */}
        <div className="w-full max-w-7xl px-4 md:px-8 lg:px-8 mx-auto mt-24">
          <div
            className={`grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 ${
              isVisible ? "fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "1s" }}
          >
            {[
              {
                icon: "🚀",
                title: t("aboutUs.features.innovation.title"),
                description: t("aboutUs.features.innovation.description"),
              },
              {
                icon: "🤝",
                title: t("aboutUs.features.partnership.title"),
                description: t("aboutUs.features.partnership.description"),
              },
              {
                icon: "🎯",
                title: t("aboutUs.features.results.title"),
                description: t("aboutUs.features.results.description"),
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover-lift text-center group"
                style={{ animationDelay: `${1.2 + index * 0.2}s` }}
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
      </section>

      <Footer />
    </>
  );
}

export default AboutUsPage;
