// export default SignUp;
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

import {
  validateEmail,
  validatePassword,
} from "../helperFunctions/ValidateInput";
import {
  userRegisterData,
  firmRegisterData,
} from "../helperFunctions/SendLoginData";
import { useNavigate } from "react-router-dom";

// Translations with AccountingPro branding
const translations = {
  en: {
    getStarted: "Get Started Now",
    createAccount: "Create your account to get started",
    client: "Client",
    firm: "Firm",
    admin: "Admin",
    fullName: "Full Name",
    enterFullName: "Enter your full name",
    phoneNumber: "Phone Number",
    enterPhoneNumber: "Enter your phone number",
    firmName: "Firm Name",
    enterFirmName: "Enter your firm name",
    firmAddress: "Firm Address",
    enterFirmAddress: "Enter your firm address",
    commercialRegister: "Commercial Register",
    enterCommercialRegister: "Enter commercial register",
    certificationDetails: "Certification Details",
    enterCertificationDetails: "Enter certification details",
    emailAddress: "Email address",
    enterEmail: "Enter your email",
    password: "Password",
    enterPassword: "Enter your password",
    confirmPassword: "Confirm Password",
    enterConfirmPassword: "Confirm your password",
    agreeTerms: "I agree to the terms & policy",
    signUp: "Sign up",
    signingUp: "Signing up...",
    orContinueWith: "or continue with",
    haveAccount: "Have an account?",
    signInHere: "Sign in here",
    nameRequired: "Full name is required",
    phoneRequired: "Phone number is required",
    firmNameRequired: "Firm name is required",
    firmAddressRequired: "Firm address is required",
    commercialRegisterRequired: "Commercial register is required",
    certificationRequired: "Certification details are required",
    emailRequired: "Email is required",
    validEmail: "Please enter a valid email",
    passwordRequired: "Password is required",
    passwordLength: "Password must be at least 6 characters",
    confirmPasswordRequired: "Please confirm your password",
    passwordsMatch: "Passwords must match",
    emailExists: "Email already exists!",
    registrationFailed: "Registration failed. Please try again!",
    joinUs: "Join AccountingPro",
    signupApp: "AccountingPro",
    tagline:
      "Start your journey with secure, fast, and reliable authentication.",
  },
  ar: {
    getStarted: "ابدأ الآن",
    createAccount: "أنشئ حسابك للبدء",
    client: "عميل",
    firm: "شركة",
    admin: "مدير",
    fullName: "الاسم الكامل",
    enterFullName: "أدخل اسمك الكامل",
    phoneNumber: "رقم الهاتف",
    enterPhoneNumber: "أدخل رقم هاتفك",
    firmName: "اسم الشركة",
    enterFirmName: "أدخل اسم الشركة",
    firmAddress: "عنوان الشركة",
    enterFirmAddress: "أدخل عنوان الشركة",
    commercialRegister: "السجل التجاري",
    enterCommercialRegister: "أدخل السجل التجاري",
    certificationDetails: "تفاصيل الشهادة",
    enterCertificationDetails: "أدخل تفاصيل الشهادة",
    emailAddress: "البريد الإلكتروني",
    enterEmail: "أدخل بريدك الإلكتروني",
    password: "كلمة المرور",
    enterPassword: "أدخل كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    enterConfirmPassword: "أكد كلمة المرور",
    agreeTerms: "أوافق على الشروط والسياسة",
    signUp: "إنشاء حساب",
    signingUp: "جاري إنشاء الحساب...",
    orContinueWith: "أو متابعة باستخدام",
    haveAccount: "هل لديك حساب؟",
    signInHere: "سجل الدخول هنا",
    nameRequired: "الاسم الكامل مطلوب",
    phoneRequired: "رقم الهاتف مطلوب",
    firmNameRequired: "اسم الشركة مطلوب",
    firmAddressRequired: "عنوان الشركة مطلوب",
    commercialRegisterRequired: "السجل التجاري مطلوب",
    certificationRequired: "تفاصيل الشهادة مطلوبة",
    emailRequired: "البريد الإلكتروني مطلوب",
    validEmail: "يرجى إدخال بريد إلكتروني صحيح",
    passwordRequired: "كلمة المرور مطلوبة",
    passwordLength: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
    confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
    passwordsMatch: "كلمات المرور يجب أن تتطابق",
    emailExists: "البريد الإلكتروني موجود مسبقاً!",
    registrationFailed: "فشل في التسجيل. يرجى المحاولة مرة أخرى!",
    joinUs: "انضم إلى محاسبة برو",
    signupApp: "محاسبة برو",
    tagline: "ابدأ رحلتك مع مصادقة آمنة وسريعة وموثوقة.",
  },
};

const FloatingElements = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-slow"></div>
    <div className="absolute top-40 left-20 w-96 h-96 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-medium"></div>
    <div className="absolute -bottom-32 right-1/3 w-80 h-80 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-fast"></div>
  </div>
);

// Logo Component with brand gradient
const Logo = () => (
  <div className="relative">
    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-3">
      <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
          <path
            d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="9"
            cy="7"
            r="4"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 21v-2a4 4 0 0 0-3-3.87"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 3.13a4 4 0 0 1 0 7.75"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur opacity-30 animate-pulse"></div>
  </div>
);

// Language Toggle Component
const LanguageToggle = ({ language, setLanguage }) => (
  <div className="fixed top-6 right-6 z-50 flex bg-white/80 backdrop-blur-lg rounded-full shadow-lg border border-white/20 p-1">
    <button
      onClick={() => setLanguage("en")}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
        language === "en"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      EN
    </button>
    <button
      onClick={() => setLanguage("ar")}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
        language === "ar"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      العربية
    </button>
  </div>
);

function SignUp({ status }) {
  const [language, setLanguage] = useState("en");
  const [userType, setUserType] = useState(status || "client");
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [crInfo, setCrInfo] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form refs - matching the old code structure
  const nameRef = useRef();
  const phoneRef = useRef();
  const firmNameRef = useRef();
  const firmAddressRef = useRef();
  const commercialRegisterRef = useRef();
  const certificationDetailsRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  // Error states - matching the old code structure
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const t = translations[language];
  const isRTL = language === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle email validation on blur - matching old code
  const handleEmailErrorMessage = () => {
    const emailErrorMsg = validateEmail(emailRef.current.value, "En");
    setEmailErrorMessage(emailErrorMsg);
  };

  // Handle password validation on blur - matching old code
  const handlePasswordErrorMessage = () => {
    const passwordErrorMsg = validatePassword(passwordRef.current.value, "En");
    setPasswordErrorMessage(passwordErrorMsg);
  };

  // Clear error when focused
  const clearEmailError = () => setEmailErrorMessage("");
  const clearPasswordError = () => setPasswordErrorMessage("");

  // Handle form submission - matching old code logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (userType !== "client") {
      return; // Don't process form submission for firm
    }

    setIsLoading(true);
    setSubmitError("");

    try {
      let response = await userRegisterData(
        emailRef.current.value,
        passwordRef.current.value,
        nameRef.current.value,
        phoneRef.current.value
      );

      if (response === "200") {
        navigate("/");
      } else {
        setSubmitError("Email already exists!");
      }
    } catch (error) {
      setSubmitError("Email already exists!");
    }

    setIsLoading(false);
  };

  // Handle sign in navigation - matching old code
  const handleSignIn = () => {
    if (userType === "client") {
      navigate("/Login-client");
    } else {
      navigate("/Login-accountingFirm");
    }
  };

  const renderClientFields = () => (
    <>
      <div>
        <label
          htmlFor="name"
          className={`block text-sm font-semibold text-slate-700 mb-3 ${
            isRTL ? "text-right font-arabic" : "text-left"
          }`}
        >
          {t.fullName}
        </label>
        <input
          ref={nameRef}
          type="text"
          id="name"
          className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 transform hover:scale-[1.02] placeholder-slate-400 border-slate-200 ${
            isRTL ? "text-right font-arabic" : "text-left"
          }`}
          placeholder={t.enterFullName}
          required
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className={`block text-sm font-semibold text-slate-700 mb-3 ${
            isRTL ? "text-right font-arabic" : "text-left"
          }`}
        >
          {t.phoneNumber}
        </label>
        <input
          ref={phoneRef}
          type="tel"
          id="phone"
          className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 transform hover:scale-[1.02] placeholder-slate-400 border-slate-200 ${
            isRTL ? "text-right font-arabic" : "text-left"
          }`}
          placeholder={t.enterPhoneNumber}
          required
        />
      </div>
    </>
  );

  const renderFirmFields = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label
                htmlFor="commercialRegister"
                className={`block text-sm font-semibold text-slate-700 mb-3`}
              >
                {t.commercialRegister}
              </label>
              <input
                ref={commercialRegisterRef}
                type="text"
                id="commercialRegister"
                className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl"
                placeholder={t.enterCommercialRegister}
                required
              />
            </div>
            {error && (
              <div className="mt-4 p-4 bg-red-50 rounded-xl">
                <p className="text-red-600">{error}</p>
              </div>
            )}
            <button
              onClick={handleVerifyCR}
              disabled={loading}
              className="w-full mt-6 py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-blue-500"
            >
              {loading ? "Verifying..." : "Verify CR"}
            </button>
          </div>
        );

      case 2:
        console.log("=== Step 2 Render Debug ===");
        console.log("crInfo exists:", !!crInfo);
        console.log("crInfo value:", crInfo);
        console.log("crInfo.name:", crInfo?.name);
        console.log("crInfo.crNumber:", crInfo?.crNumber);
        console.log("crInfo keys:", crInfo ? Object.keys(crInfo) : "null");
        console.log("========================");

        return (
          <div className="space-y-6">
            {crInfo && (
              <div className="mb-6 p-6 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-lg mb-4 text-slate-800">
                  Company Information:
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Company Name
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.name || "N/A"}
                    </div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      CR Number
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.crNumber || "N/A"}
                    </div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      City
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.city || "N/A"}
                    </div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Status
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.status || "N/A"}
                    </div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Issue Date
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.issueDate || "N/A"}
                    </div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Expiry Date
                    </label>
                    <div className="text-slate-900 font-medium">
                      {crInfo.expiryDate || "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-700 mb-3"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="Enter your email"
                required
              />
            </div>
            {error && (
              <div className="p-4 bg-red-50 rounded-xl">
                <p className="text-red-600">{error}</p>
              </div>
            )}
            <button
              onClick={handleSendOTP}
              disabled={loading || !email}
              className="w-full mt-6 py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-blue-600 transition-all"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-semibold text-slate-700 mb-3"
              >
                Enter OTP
              </label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl"
                placeholder="Enter OTP sent to your email"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-slate-700 mb-3"
              >
                Create Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl"
                placeholder="Enter new password"
                required
              />
            </div>
            <button
              onClick={handleCompleteRegistration}
              disabled={loading || !otp || !password}
              className="w-full mt-6 py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-blue-500"
            >
              {loading ? "Completing Registration..." : "Complete Registration"}
            </button>
          </div>
        );
    }
  };

  const handleVerifyCR = async (e) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent form submission
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5003/api/auth/verify-cr",
        {
          commercialRegister: commercialRegisterRef.current.value,
        }
      );

      setCrInfo(response.data.crInfo);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Error verifying CR");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOTP = async () => {
    setLoading(true);
    setError("");

    try {
      // Basic email validation
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        throw new Error("Please enter a valid email address");
      }

      const response = await axios.post(
        "http://localhost:5003/api/auth/firm/send-otp",
        {
          email: email,
          CrInfo: crInfo,
        },
        {
          withCredentials: true, // Important: This ensures cookies/session are sent
        }
      );

      if (response.data) {
        setStep(3);
        setError(""); // Clear any existing errors
      }
    } catch (err) {
      console.error("OTP Error:", err);
      setError(
        err.response?.data?.message ||
          "Failed to send verification code. Please try again."
      );
      setStep(2); // Stay on current step if there's an error
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRegistration = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5003/api/auth/firm/complete-registration",
        {
          email,
          otp,
          password,
          CrInfo: crInfo,
        }
      );

      // Registration successful, redirect to login
      navigate("/Login-accountingFirm");
    } catch (err) {
      setError(err.response?.data?.message || "Error completing registration");
    } finally {
      setLoading(false);
    }
  };

  const ReadOnlyField = ({ label, value }) => (
    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
      <label className="block text-sm font-medium text-gray-500 mb-1">
        {label}
      </label>
      <div className="text-slate-900 font-medium">{value}</div>
    </div>
  );

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex ${
        isRTL ? "flex-row-reverse" : ""
      } relative overflow-hidden`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <FloatingElements />
      <LanguageToggle language={language} setLanguage={setLanguage} />

      {/* Left Side - Sign Up Form */}
      <div
        className={`flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 transition-all duration-1000 relative z-10 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : `${isRTL ? "translate-x-10" : "-translate-x-10"} opacity-0`
        }`}
      >
        <div className="w-full max-w-lg">
          {/* Logo & Header */}
          <div
            className={`text-center mb-8 ${
              isRTL ? "text-right" : "text-left"
            } sm:text-center`}
          >
            <div className="flex justify-center mb-6">
              <Logo />
            </div>
            <h1
              className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3 animate-fade-in-up ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              {t.getStarted}
            </h1>
            <p
              className={`text-slate-600 text-lg animate-fade-in-up animation-delay-200 ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              {t.createAccount}
            </p>
          </div>

          {/* User Type Selector */}
          <div className="flex bg-white/60 backdrop-blur-sm rounded-2xl p-2 mb-8 animate-fade-in-up animation-delay-300 border border-white/30">
            {["client", "firm"].map((type) => (
              <button
                key={type}
                onClick={() => setUserType(type)}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 text-sm sm:text-base ${
                  userType === type
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg transform scale-105"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                } ${isRTL ? "font-arabic" : ""}`}
              >
                {t[type]}
              </button>
            ))}
          </div>

          {/* Sign Up Form Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 animate-fade-in-up animation-delay-400">
            {/* Error Message */}
            {submitError && (
              <div
                className={`mb-6 p-4 bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-xl ${
                  isRTL ? "text-right font-arabic" : "text-left"
                }`}
              >
                <p className="text-red-600 text-sm font-medium">
                  {submitError}
                </p>
              </div>
            )}

            {userType === "client" ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {renderClientFields()}
                {/* Rest of client form */}
                {/* Terms Agreement */}
                <div
                  className={`flex items-center ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className={`h-4 w-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500 ${
                      isRTL ? "ml-3" : "mr-3"
                    }`}
                    required
                  />
                  <span
                    className={`text-sm text-slate-600 font-medium ${
                      isRTL ? "font-arabic" : ""
                    }`}
                  >
                    {t.agreeTerms}
                  </span>
                </div>

                {/* Sign Up Button */}
                <button
                  type="submit"
                  disabled={isLoading || !agreeTerms}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                    isLoading || !agreeTerms
                      ? "bg-slate-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-xl"
                  } ${isRTL ? "font-arabic" : ""}`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {t.signingUp}
                    </span>
                  ) : (
                    t.signUp
                  )}
                </button>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span
                      className={`px-4 bg-white/80 text-slate-500 font-medium ${
                        isRTL ? "font-arabic" : ""
                      }`}
                    >
                      {t.orContinueWith}
                    </span>
                  </div>
                </div>

                {/* Social Sign Up Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    <span
                      className={`ml-2 text-sm font-medium text-slate-700 ${
                        isRTL ? "font-arabic" : ""
                      }`}
                    >
                      Google
                    </span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    <span
                      className={`ml-2 text-sm font-medium text-slate-700 ${
                        isRTL ? "font-arabic" : ""
                      }`}
                    >
                      Apple
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">{renderFirmFields()}</div>
            )}

            {/* Sign In Link */}
            <p
              className={`text-center text-sm text-slate-600 mt-8 ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              {userType === "client" ? "Have an Account?" : "Have an Account?"}{" "}
              <button
                type="button"
                onClick={handleSignIn}
                className={`font-semibold text-purple-600 hover:text-purple-800 transition-colors duration-300 ${
                  isRTL ? "font-arabic" : ""
                }`}
              >
                {userType === "client" ? "Log in" : "Log in"}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Brand Section */}
      <div
        className={`hidden lg:flex flex-1 bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 items-center justify-center p-12 relative overflow-hidden transition-all duration-1000 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : `${isRTL ? "-translate-x-10" : "translate-x-10"} opacity-0`
        }`}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white rounded-full animate-float-slow"></div>
          <div className="absolute top-3/4 left-1/4 w-24 h-24 bg-white rounded-full animate-float-medium"></div>
          <div className="absolute bottom-1/4 right-1/2 w-16 h-16 bg-white rounded-full animate-float-fast"></div>
        </div>

        <div
          className={`text-center text-white relative z-10 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <div className="relative mb-8 flex justify-center">
            <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center animate-float border border-white/20">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12">
                  <path
                    d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="9"
                    cy="7"
                    r="4"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 21v-2a4 4 0 0 0-3-3.87"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 3.13a4 4 0 0 1 0 7.75"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="gradient2"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#667eea" />
                      <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          <h2
            className={`text-4xl sm:text-5xl font-bold mb-6 animate-fade-in-up ${
              isRTL ? "font-arabic" : ""
            }`}
          >
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              {t.joinUs}
            </span>
          </h2>
          <p
            className={`text-xl text-blue-100 max-w-md mx-auto leading-relaxed animate-fade-in-up animation-delay-200 ${
              isRTL ? "font-arabic" : ""
            }`}
          >
            {t.tagline}
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-8 animate-fade-in-up animation-delay-400">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium">
              Professional Tools
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium">
              Team Collaboration
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium">
              Advanced Security
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in-up animation-delay-600">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">10K+</div>
              <div className="text-sm text-blue-100">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">99.9%</div>
              <div className="text-sm text-blue-100">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-blue-100">Support</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
        }

        @keyframes float-medium {
          0%,
          100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          50% {
            transform: translate(-25px, -25px) rotate(180deg);
          }
        }

        @keyframes float-fast {
          0%,
          100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          25% {
            transform: translate(15px, 15px) rotate(90deg);
          }
          50% {
            transform: translate(-15px, 15px) rotate(180deg);
          }
          75% {
            transform: translate(-15px, -15px) rotate(270deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 25s ease-in-out infinite;
        }

        .animate-float-medium {
          animation: float-medium 20s ease-in-out infinite;
        }

        .animate-float-fast {
          animation: float-fast 15s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .font-arabic {
          font-family: "Cairo", "Tajawal", "Amiri", sans-serif;
        }

        @media (max-width: 640px) {
          .animate-fade-in-up {
            animation-delay: 0.1s;
          }
        }
      `}</style>
    </div>
  );
}

export default SignUp;
