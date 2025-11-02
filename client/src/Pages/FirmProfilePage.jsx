import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Card from "../Components/Card";
import ServicesSection from "../Components/ServiceUserSection";
import { Link, useParams } from "react-router-dom";
import {
  MessageCircle,
  Star,
  MapPin,
  Calendar,
  Users,
  Award,
  Phone,
  Mail,
  Clock,
  Shield,
} from "lucide-react";
import { SendRequestForFirmProfile } from "../helperFunctions/SendRequestForFirmsListr";

function FirmProfilePage() {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const [firm, setFirm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if current language is RTL
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    const fetchFirmData = async () => {
      try {
        const data = await SendRequestForFirmProfile(id);
        setFirm(data);
      } catch (error) {
        setError("Failed to fetch firm data");
      } finally {
        setLoading(false);
      }
    };

    fetchFirmData();
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <div
          className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] ${
            isRTL ? "rtl" : "ltr"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[70vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#667eea]/20 border-t-[#667eea] mx-auto"></div>
                <p className="text-[#64748b] mt-4 text-center font-medium">
                  {t("firmProfile.loading")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div
          className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] ${
            isRTL ? "rtl" : "ltr"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[70vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(239,68,68,0.1)] text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#ef4444] to-[#dc2626] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">!</span>
                </div>
                <h3 className="text-[#1e293b] font-bold text-xl mb-2">
                  {t("firmProfile.errorLoading")}
                </h3>
                <p className="text-[#64748b]">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-[50px] font-semibold hover:shadow-[0_4px_15px_rgba(102,126,234,0.3)] transition-all duration-300"
                >
                  {t("firmProfile.tryAgain")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!firm) {
    return (
      <>
        <Header />
        <div
          className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] ${
            isRTL ? "rtl" : "ltr"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[70vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)] text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#94a3b8] to-[#64748b] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">?</span>
                </div>
                <h3 className="text-[#1e293b] font-bold text-xl mb-2">
                  {t("firmProfile.firmNotFound")}
                </h3>
                <p className="text-[#64748b]">
                  {t("firmProfile.firmNotFoundMessage")}
                </p>
                <Link
                  to="/firms"
                  className="inline-block mt-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-[50px] font-semibold hover:shadow-[0_4px_15px_rgba(102,126,234,0.3)] transition-all duration-300"
                >
                  {t("firmProfile.browseFirms")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.08)] to-[rgba(102,126,234,0.08)] rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[rgba(102,126,234,0.03)] to-[rgba(118,75,162,0.03)] rounded-full blur-3xl animate-float-slow"></div>
      </div>

      {/* Main Content */}
      <div
        className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="max-w-[1400px] mx-auto px-4 pt-24 pb-12">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-[800] leading-[1.2] bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent mb-6">
                {firm.firmName}
              </h1>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-[#64748b] mb-8">
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-[10px] px-4 py-2 rounded-[50px] border border-white/20">
                  <Star className="w-4 h-4 text-[#22c55e]" />
                  <span className="text-sm font-medium">
                    4.9 {t("firmProfile.hero.rating")}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-[10px] px-4 py-2 rounded-[50px] border border-white/20">
                  <Users className="w-4 h-4 text-[#667eea]" />
                  <span className="text-sm font-medium">
                    200+ {t("firmProfile.hero.clients")}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-[10px] px-4 py-2 rounded-[50px] border border-white/20">
                  <Award className="w-4 h-4 text-[#764ba2]" />
                  <span className="text-sm font-medium">
                    {t("firmProfile.hero.certified")}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-[10px] px-4 py-2 rounded-[50px] border border-white/20">
                  <MapPin className="w-4 h-4 text-[#ef4444]" />
                  <span className="text-sm font-medium">
                    {t("firmProfile.hero.location")}
                  </span>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/ChatPage/AcountingFirm">
                  <button className="group bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-8 py-4 rounded-[50px] font-semibold flex items-center gap-3 shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300 text-lg">
                    <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                    {t("firmProfile.hero.startConversation")}
                  </button>
                </Link>

                <button className="group bg-white/90 backdrop-blur-[10px] text-[#667eea] border-2 border-[rgba(102,126,234,0.2)] px-8 py-4 rounded-[50px] font-semibold flex items-center gap-3 hover:bg-[rgba(102,126,234,0.05)] hover:border-[#667eea] hover:transform hover:-translate-y-1 transition-all duration-300 text-lg">
                  <Calendar className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  {t("firmProfile.hero.scheduleMeeting")}
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Profile Card & Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300">
                <Card
                  state={"profile"}
                  profilePic={"https://wasla-deploy.onrender.com" + firm.image}
                  isVerified={true}
                />
              </div>

              {/* Contact Information */}
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <h3 className="text-[#1e293b] font-bold text-lg mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-[#667eea]" />
                  {t("firmProfile.sections.contactInformation")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-[rgba(102,126,234,0.05)] rounded-xl">
                    <Phone className="w-4 h-4 text-[#667eea]" />
                    <span className="text-[#64748b] font-medium">
                      {t("firmProfile.contact.phone")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[rgba(102,126,234,0.05)] rounded-xl">
                    <Mail className="w-4 h-4 text-[#667eea]" />
                    <span className="text-[#64748b] font-medium">
                      {t("firmProfile.contact.email", {
                        firmName: firm.firmName
                          .toLowerCase()
                          .replace(/\s+/g, ""),
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[rgba(102,126,234,0.05)] rounded-xl">
                    <Clock className="w-4 h-4 text-[#667eea]" />
                    <span className="text-[#64748b] font-medium">
                      {t("firmProfile.contact.hours")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <h3 className="text-[#1e293b] font-bold text-lg mb-4">
                  {t("firmProfile.sections.quickStats")}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl">
                    <div className="text-2xl font-bold text-[#667eea] mb-1">
                      {t("firmProfile.stats.yearsExperience")}
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t("firmProfile.stats.yearsExperienceLabel")}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl">
                    <div className="text-2xl font-bold text-[#667eea] mb-1">
                      {t("firmProfile.stats.clients")}
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t("firmProfile.stats.clientsLabel")}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl">
                    <div className="text-2xl font-bold text-[#667eea] mb-1">
                      {t("firmProfile.stats.teamMembers")}
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t("firmProfile.stats.teamMembersLabel")}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl">
                    <div className="text-2xl font-bold text-[#667eea] mb-1">
                      {t("firmProfile.stats.support")}
                    </div>
                    <div className="text-sm text-[#64748b]">
                      {t("firmProfile.stats.supportLabel")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* About Section */}
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] transition-all duration-300">
                <h2 className="text-[#1e293b] font-bold text-2xl mb-6">
                  {t("firmProfile.sections.aboutFirm", {
                    firmName: firm.firmName,
                  })}
                </h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-[#64748b] leading-[1.6] text-lg mb-6">
                    {firm.description}
                  </p>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <h3 className="text-[#1e293b] font-bold text-xl mb-6">
                  {t("firmProfile.sections.whyChooseUs")}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl border border-[rgba(102,126,234,0.1)] hover:border-[rgba(102,126,234,0.2)] transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        {t("firmProfile.features.trustedExpertise.title")}
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        {t("firmProfile.features.trustedExpertise.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl border border-[rgba(102,126,234,0.1)] hover:border-[rgba(102,126,234,0.2)] transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        {t("firmProfile.features.fastResponse.title")}
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        {t("firmProfile.features.fastResponse.description")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl border border-[rgba(102,126,234,0.1)] hover:border-[rgba(102,126,234,0.2)] transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        {t("firmProfile.features.personalizedService.title")}
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        {t(
                          "firmProfile.features.personalizedService.description"
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] rounded-xl border border-[rgba(102,126,234,0.1)] hover:border-[rgba(102,126,234,0.2)] transition-all duration-300">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        {t("firmProfile.features.qualityAssured.title")}
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        {t("firmProfile.features.qualityAssured.description")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Banner */}
          <div className="bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-2xl p-8 text-center text-white shadow-[0_10px_40px_rgba(102,126,234,0.2)] mb-12">
            <h3 className="text-2xl font-bold mb-4">
              {t("firmProfile.sections.readyToGetStarted")}
            </h3>
            <p className="text-lg mb-6 text-white/90">
              {t("firmProfile.sections.readyToGetStartedText")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/ChatPage/AcountingFirm">
                <button className="bg-white text-[#667eea] px-8 py-3 rounded-[50px] font-semibold hover:bg-white/90 hover:transform hover:-translate-y-1 transition-all duration-300">
                  {t("firmProfile.sections.startConsultation")}
                </button>
              </Link>
              <button className="border-2 border-white text-white px-8 py-3 rounded-[50px] font-semibold hover:bg-white/10 hover:transform hover:-translate-y-1 transition-all duration-300">
                {t("firmProfile.sections.downloadBrochure")}
              </button>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="bg-white/30 backdrop-blur-[10px] py-16">
          <ServicesSection id={id} />
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(1deg);
          }
          66% {
            transform: translateY(-10px) rotate(-1deg);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-15px) rotate(-1deg);
          }
          66% {
            transform: translateY(-25px) rotate(1deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-30px) rotate(2deg) scale(1.05);
          }
        }

        .animate-float {
          animation: float 25s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
          animation-delay: -10s;
        }

        .animate-float-slow {
          animation: float-slow 30s ease-in-out infinite;
          animation-delay: -15s;
        }

        .prose p {
          margin-bottom: 1rem;
        }
      `}</style>
    </>
  );
}

export default FirmProfilePage;
