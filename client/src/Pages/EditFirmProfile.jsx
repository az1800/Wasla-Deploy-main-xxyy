import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Card from "../Components/Card";
import ServicesSection from "../Components/ServicesSection";
import { Link, useParams } from "react-router-dom";
import {
  MessageCircle,
  Edit3,
  FileText,
  MapPin,
  Star,
  Calendar,
  Users,
} from "lucide-react";
import { SendRequestForFirmProfile2 } from "../helperFunctions/SendRequestForFirmsListr";

function FirmProfilePage() {
  const { id } = useParams();
  const [firm, setFirm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFirmData = async () => {
      try {
        const data = await SendRequestForFirmProfile2(id);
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
        <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] mt-20">
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#667eea]/20 border-t-[#667eea] mx-auto"></div>
                <p className="text-[#64748b] mt-4 text-center font-medium">
                  Loading firm profile...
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
        <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] mt-20">
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(239,68,68,0.1)] text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#ef4444] to-[#dc2626] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">!</span>
                </div>
                <h3 className="text-[#1e293b] font-bold text-xl mb-2">
                  Error Loading Profile
                </h3>
                <p className="text-[#64748b]">{error}</p>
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
        <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] mt-20">
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)] text-center">
                <h3 className="text-[#1e293b] font-bold text-xl mb-2">
                  Firm Not Found
                </h3>
                <p className="text-[#64748b]">
                  The requested firm profile could not be found.
                </p>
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
      <div className="fixed inset-0 overflow-hidden pointer-events-none ">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.1)] to-[rgba(102,126,234,0.1)] rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative mt-20">
        <div className="max-w-[1400px] mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Title Section */}
              <div className="flex-1">
                <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-[800] leading-[1.2] bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent mb-4">
                  {firm.firmName}
                </h1>

                {/* Quick Stats */}
                <div className="flex flex-wrap items-center gap-4 text-[#64748b]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Riyadh, Saudi Arabia
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#22c55e]" />
                    <span className="text-sm font-medium">4.8 Rating</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">150+ Clients</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">Est. 2015</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/ChatPage/AcountingFirm">
                  <button className="group bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-3 rounded-[50px] font-semibold flex items-center gap-2 shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300">
                    <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    <span className="hidden sm:inline">Chat</span>
                  </button>
                </Link>

                <Link to="/EditFirmProfile/update">
                  <button className="group bg-white/90 text-[#667eea] border-2 border-[rgba(102,126,234,0.2)] px-6 py-3 rounded-[50px] font-semibold flex items-center gap-2 hover:bg-[rgba(102,126,234,0.05)] hover:border-[#667eea] hover:transform hover:-translate-y-1 transition-all duration-300">
                    <Edit3 className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    <span className="hidden sm:inline">Edit Profile</span>
                  </button>
                </Link>

                <Link to="/FirmRequests">
                  <button className="group bg-white/90 text-[#667eea] border-2 border-[rgba(102,126,234,0.2)] px-6 py-3 rounded-[50px] font-semibold flex items-center gap-2 hover:bg-[rgba(102,126,234,0.05)] hover:border-[#667eea] hover:transform hover:-translate-y-1 transition-all duration-300">
                    <FileText className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    <span className="hidden sm:inline">Requests</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-1">
            {/* Profile Card Section */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-6 shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300">
                <Card
                  state={"profile"}
                  profilePic={"https://wasla-deploy.onrender.com" + firm.image}
                  isVerified={true}
                />

                {/* Additional Profile Info */}
                {/* <div className="mt-6 pt-6 border-t border-[#e2e8f0]">
                  <h3 className="text-[#1e293b] font-bold text-lg mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full text-left p-3 rounded-xl bg-[rgba(102,126,234,0.05)] hover:bg-[rgba(102,126,234,0.1)] text-[#667eea] font-medium transition-all duration-300">
                      View Portfolio
                    </button>
                    <button className="w-full text-left p-3 rounded-xl bg-[rgba(102,126,234,0.05)] hover:bg-[rgba(102,126,234,0.1)] text-[#667eea] font-medium transition-all duration-300">
                      Schedule Consultation
                    </button>
                    <button className="w-full text-left p-3 rounded-xl bg-[rgba(102,126,234,0.05)] hover:bg-[rgba(102,126,234,0.1)] text-[#667eea] font-medium transition-all duration-300">
                      Download Brochure
                    </button>
                  </div>
                </div> */}
              </div>
            </div>

            {/* Description and Details */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] transition-all duration-300">
                <h2 className="text-[#1e293b] font-bold text-2xl mb-6">
                  About Our Firm
                </h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-[#64748b] leading-[1.6] text-lg mb-6">
                    {firm.description}
                  </p>

                  {/* Key Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] p-6 rounded-xl border border-[rgba(102,126,234,0.1)]">
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        Expertise
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        Comprehensive accounting and financial consulting
                        services
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] p-6 rounded-xl border border-[rgba(102,126,234,0.1)]">
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        Technology
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        Latest accounting software and digital solutions
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] p-6 rounded-xl border border-[rgba(102,126,234,0.1)]">
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        Support
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        24/7 client support and consultation services
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-[rgba(102,126,234,0.05)] to-[rgba(118,75,162,0.05)] p-6 rounded-xl border border-[rgba(102,126,234,0.1)]">
                      <h4 className="text-[#1e293b] font-bold text-lg mb-2">
                        Compliance
                      </h4>
                      <p className="text-[#64748b] text-sm">
                        Full regulatory compliance and audit support
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="bg-white/50 backdrop-blur-[10px] py-12">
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

        .animate-float {
          animation: float 25s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
          animation-delay: -10s;
        }

        .prose p {
          margin-bottom: 1rem;
        }
      `}</style>
    </>
  );
}

export default FirmProfilePage;
