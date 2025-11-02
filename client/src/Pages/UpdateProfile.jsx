import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  displayCurrentData,
  updateFirmData,
} from "../helperFunctions/UpdateFirmData";
import { validatePassword } from "../helperFunctions/ValidateInput";
import Header from "../Components/Header";
import {
  ArrowLeft,
  Upload,
  User,
  Mail,
  Lock,
  FileText,
  Camera,
} from "lucide-react";

function UpdateProfile() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  // Using the original formData structure that works
  const [formData, setFormData] = useState({
    userName: "",
    bio: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    avatar: null,
  });

  const [loading, setLoading] = useState(true); // to track loading state
  const [error, setError] = useState(""); // to track error state
  const [updateLoading, setUpdateLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  // Check if current language is RTL
  const isRTL = i18n.language === "ar";

  // Handle back navigation
  const handleBackClick = () => {
    navigate(-1); // Go back one step in browser history
  };

  // Keep the original useEffect that works
  useEffect(() => {
    const sendReq = async () => {
      try {
        const data = await displayCurrentData();

        if (data === "404") {
          setError(t("updateProfile.errors.loadingFailed"));
          setLoading(false);
        } else {
          console.log(data + "---- this the data ");
          // Update form data with the fetched data - using original structure
          setFormData({
            userName: data.firmName || "",
            bio: data.description || "",
            email: data.email || "",
            currentPassword: "",
            newPassword: "",
            avatar: data.avatar || null,
          });

          // Set preview image if avatar exists
          if (data.avatar) {
            setPreviewImage("https://wasla-deploy.onrender.com" + data.avatar);
          }

          setLoading(false); // Stop loading once data is fetched
        }
      } catch (error) {
        setError(t("updateProfile.errors.loadingFailed"));
        setLoading(false);
      }
    };
    sendReq();
  }, [t]);

  // Keep the original handleChange that works
  const handleChange = async (e) => {
    console.log(e.target.value + "this the data will be store");
    const { name, value, type, files } = e.target;

    if (type === "file" && files[0]) {
      const file = files[0];
      setFormData((prev) => ({
        ...prev,
        [name]: file,
      }));

      // Create preview URL for the selected image
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Keep the original handleSubmit logic that works
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setError("");
    setSuccessMessage("");

    console.log("Form Data Submitted:", formData);
    await handleUpdateProfile();
  };

  // Keep the original handleUpdateProfile function that works
  async function handleUpdateProfile() {
    try {
      const data = await updateFirmData(
        formData.userName,
        formData.avatar,
        formData.bio,
        formData.email,
        formData.currentPassword,
        formData.newPassword
      );

      console.log("API Response:", data); // Debug log to see what we're getting

      // More flexible success checking - adapt this based on your actual API response
      if (
        data &&
        (data.success ||
          data.status === "success" ||
          data.message === "success" ||
          !data.error)
      ) {
        console.log("we have update the data ", data);
        setSuccessMessage(t("updateProfile.messages.updateSuccess"));
        setError(""); // Clear any previous errors
        // Clear password fields after successful update
        setFormData((prev) => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
        }));
      } else {
        console.error("Update failed:", data);
        // Show more specific error if available
        const errorMsg =
          data?.error ||
          data?.message ||
          t("updateProfile.errors.updateFailed");
        setError(errorMsg);
        setSuccessMessage(""); // Clear success message
      }
    } catch (error) {
      console.error("Update error:", error);
      setError(t("updateProfile.errors.generalError"));
      setSuccessMessage(""); // Clear success message
    } finally {
      setUpdateLoading(false);
    }
  }

  // If the data is still loading, show a loading message
  if (loading) {
    return (
      <>
        <Header />
        <div
          className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] mt-20 ${
            isRTL ? "rtl" : "ltr"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#667eea]/20 border-t-[#667eea] mx-auto"></div>
                <p className="text-[#64748b] mt-4 text-center font-medium">
                  {t("updateProfile.loading")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // If there is an error fetching data, show an error message
  if (error) {
    return (
      <>
        <Header />
        <div
          className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] mt-20 ${
            isRTL ? "rtl" : "ltr"
          }`}
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl p-8 shadow-[0_10px_40px_rgba(239,68,68,0.1)] text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#ef4444] to-[#dc2626] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">!</span>
                </div>
                <h3 className="text-[#1e293b] font-bold text-xl mb-2">
                  {t("updateProfile.errors.title")}
                </h3>
                <p className="text-[#64748b]">{error}</p>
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
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[rgba(102,126,234,0.1)] to-[rgba(118,75,162,0.1)] rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[rgba(118,75,162,0.1)] to-[rgba(102,126,234,0.1)] rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div
        className={`min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] relative mt-20 ${
          isRTL ? "rtl" : "ltr"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="max-w-[1200px] mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={handleBackClick}
                className="group bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-full p-3 shadow-[0_4px_15px_rgba(102,126,234,0.1)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.2)] hover:transform hover:-translate-y-1 transition-all duration-300"
              >
                <ArrowLeft
                  className={`w-5 h-5 text-[#667eea] group-hover:transform transition-transform duration-300 ${
                    isRTL
                      ? "group-hover:translate-x-1 rotate-180"
                      : "group-hover:-translate-x-1"
                  }`}
                />
              </button>
              <div>
                <h1 className="text-[clamp(2rem,4vw,3rem)] font-[800] leading-[1.2] bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
                  {t("updateProfile.title")}
                </h1>
                <p className="text-[#64748b] text-lg font-medium">
                  {t("updateProfile.subtitle")}
                </p>
              </div>
            </div>
          </div>

          {/* Success/Error Messages */}
          {successMessage && (
            <div className="mb-6 bg-gradient-to-r from-[#22c55e]/10 to-[#16a34a]/10 border border-[#22c55e]/20 rounded-2xl p-4">
              <p className="text-[#16a34a] font-medium">{successMessage}</p>
            </div>
          )}

          {error && !loading && (
            <div className="mb-6 bg-gradient-to-r from-[#ef4444]/10 to-[#dc2626]/10 border border-[#ef4444]/20 rounded-2xl p-4">
              <p className="text-[#dc2626] font-medium">{error}</p>
            </div>
          )}

          {/* Main Form */}
          <div className="bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_10px_40px_rgba(102,126,234,0.1)]">
            <form onSubmit={handleSubmit} className="p-8">
              {/* Profile Picture Section */}
              <div className="mb-8">
                <h3 className="text-[#1e293b] font-bold text-xl mb-6 flex items-center gap-2">
                  <Camera className="w-6 h-6 text-[#667eea]" />
                  {t("updateProfile.sections.profilePicture")}
                </h3>

                <div className="flex flex-col lg:flex-row items-start gap-6">
                  {/* Current Profile Picture */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 border-2 border-dashed border-[#667eea]/30 flex items-center justify-center overflow-hidden">
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt={t("updateProfile.profilePicture.previewAlt")}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      ) : (
                        <User className="w-12 h-12 text-[#667eea]/50" />
                      )}
                    </div>
                  </div>

                  {/* Upload Area */}
                  <div className="flex-1">
                    <label
                      htmlFor="avatar"
                      className="block w-full h-32 border-2 border-dashed border-[#667eea]/30 rounded-2xl cursor-pointer flex flex-col items-center justify-center bg-gradient-to-br from-[#667eea]/5 to-[#764ba2]/5 hover:from-[#667eea]/10 hover:to-[#764ba2]/10 transition-all duration-300"
                    >
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-[#667eea] mx-auto mb-2" />
                        <p className="text-[#667eea] font-semibold">
                          {t("updateProfile.profilePicture.upload")}
                        </p>
                        <p className="text-[#64748b] text-sm mt-1">
                          {t("updateProfile.profilePicture.formats")}
                        </p>
                      </div>
                    </label>
                    <input
                      id="avatar"
                      name="avatar"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Basic Information */}
              <div className="mb-8">
                <h3 className="text-[#1e293b] font-bold text-xl mb-6 flex items-center gap-2">
                  <User className="w-6 h-6 text-[#667eea]" />
                  {t("updateProfile.sections.basicInformation")}
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Firm Name */}
                  <div>
                    <label className="block text-[#374151] font-semibold mb-2">
                      {t("updateProfile.fields.firmName.label")}
                    </label>
                    <input
                      type="text"
                      id="userName"
                      name="userName"
                      placeholder={t(
                        "updateProfile.fields.firmName.placeholder"
                      )}
                      className="block w-full rounded-xl border border-[#d1d5db] shadow-sm focus:border-[#667eea] focus:ring-[#667eea] focus:ring-opacity-50 p-4 bg-white/90 backdrop-blur-sm transition-all duration-300"
                      value={formData.userName}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[#374151] font-semibold mb-2">
                      {t("updateProfile.fields.email.label")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder={t("updateProfile.fields.email.placeholder")}
                      className="block w-full rounded-xl border border-[#d1d5db] shadow-sm focus:border-[#667eea] focus:ring-[#667eea] focus:ring-opacity-50 p-4 bg-white/90 backdrop-blur-sm transition-all duration-300"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <label className="block text-[#374151] font-semibold mb-2">
                    {t("updateProfile.fields.description.label")}
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    rows="4"
                    placeholder={t(
                      "updateProfile.fields.description.placeholder"
                    )}
                    className="block w-full rounded-xl border border-[#d1d5db] shadow-sm focus:border-[#667eea] focus:ring-[#667eea] focus:ring-opacity-50 p-4 bg-white/90 backdrop-blur-sm transition-all duration-300 resize-none"
                    value={formData.bio}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>

              {/* Security Settings */}
              <div className="mb-8">
                <h3 className="text-[#1e293b] font-bold text-xl mb-6 flex items-center gap-2">
                  <Lock className="w-6 h-6 text-[#667eea]" />
                  {t("updateProfile.sections.securitySettings")}
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Current Password */}
                  <div>
                    <label className="block text-[#374151] font-semibold mb-2">
                      {t("updateProfile.fields.currentPassword.label")}
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      placeholder={t(
                        "updateProfile.fields.currentPassword.placeholder"
                      )}
                      className="block w-full rounded-xl border border-[#d1d5db] shadow-sm focus:border-[#667eea] focus:ring-[#667eea] focus:ring-opacity-50 p-4 bg-white/90 backdrop-blur-sm transition-all duration-300"
                      value={formData.currentPassword}
                      onChange={handleChange}
                    />
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-[#374151] font-semibold mb-2">
                      {t("updateProfile.fields.newPassword.label")}
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      placeholder={t(
                        "updateProfile.fields.newPassword.placeholder"
                      )}
                      className="block w-full rounded-xl border border-[#d1d5db] shadow-sm focus:border-[#667eea] focus:ring-[#667eea] focus:ring-opacity-50 p-4 bg-white/90 backdrop-blur-sm transition-all duration-300"
                      value={formData.newPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div
                className={`flex ${isRTL ? "justify-start" : "justify-end"}`}
              >
                <button
                  type="submit"
                  disabled={updateLoading}
                  className="group bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-8 py-4 rounded-[50px] font-semibold shadow-[0_4px_15px_rgba(102,126,234,0.3)] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] hover:transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {updateLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white"></div>
                      {t("updateProfile.buttons.updating")}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                      {t("updateProfile.buttons.update")}
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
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
      `}</style>
    </>
  );
}

export default UpdateProfile;
