import React, { useState, useRef, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../helperFunctions/UserContext";
import { LanguageContext } from "../Contexts/LanguageContext";
import {
  userLoginData,
  firmLoginData,
  adminLoginData,
} from "../helperFunctions/SendLoginData";
import {
  validateEmail,
  validatePassword,
} from "../helperFunctions/ValidateInput";

// Enhanced translations with your existing validation messages
export const translations = {
  en: {
    welcomeBack: "Welcome back!",
    enterCredentials: "Enter your credentials to access your account",
    client: "Client",
    firm: "Firm",
    admin: "Admin",
    emailAddress: "Email address",
    enterEmail: "Enter your email",
    firmEmailAddress: "Enter your Firm's email address",
    password: "Password",
    enterPassword: "Enter your password",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    signIn: "Sign in",
    signingIn: "Signing in...",
    orContinueWith: "or continue with",
    dontHaveAccount: "Don't have an account?",
    signUpFree: "Sign up for free",
    notMember: "Not a member?",
    signUp: "Sign Up",
    emailRequired: "Email is required",
    validEmail: "Please enter a valid email",
    passwordRequired: "Password is required",
    passwordLength: "Password must be at least 6 characters",
    incorrectCredentials: "Email or Password is incorrect!",
    accountNotFound: "Account not found. Please sign up first!",
    notSignedUp: "You are not signed up!",
    welcomeTo: "Welcome to",
    loginApp: "AccountingPro",
    tagline:
      "Secure, fast, and reliable authentication for your business needs.",
  },
  ar: {
    welcomeBack: "مرحباً بعودتك!",
    enterCredentials: "أدخل بياناتك للوصول إلى حسابك",
    client: "عميل",
    firm: "شركة",
    admin: "مدير",
    emailAddress: "البريد الإلكتروني",
    enterEmail: "أدخل بريدك الإلكتروني",
    firmEmailAddress: "أدخل بريد شركتك الإلكتروني",
    password: "كلمة المرور",
    enterPassword: "أدخل كلمة المرور",
    rememberMe: "تذكرني",
    forgotPassword: "هل نسيت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    signingIn: "جاري تسجيل الدخول...",
    orContinueWith: "أو متابعة باستخدام",
    dontHaveAccount: "ليس لديك حساب؟",
    signUpFree: "إنشاء حساب مجاني",
    notMember: "لست عضواً؟",
    signUp: "إنشاء حساب",
    emailRequired: "البريد الإلكتروني مطلوب",
    validEmail: "يرجى إدخال بريد إلكتروني صحيح",
    passwordRequired: "كلمة المرور مطلوبة",
    passwordLength: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
    incorrectCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة!",
    accountNotFound: "الحساب غير موجود. يرجى إنشاء حساب أولاً!",
    notSignedUp: "البريد الإلكتروني غير مسجل من قبل!",
    welcomeTo: "مرحباً بك في",
    loginApp: "محاسبة برو",
    tagline: "مصادقة آمنة وسريعة وموثوقة لاحتياجات عملك.",
  },
};

// Floating Background Elements Component
const FloatingElements = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-slow"></div>
    <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-medium"></div>
    <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-fast"></div>
  </div>
);

// Logo Component with brand gradient
export const Logo = () => (
  <div className="relative">
    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-3">
      <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
          <path
            d="M12 2L2 7L12 12L22 7L12 2Z"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 17L12 22L22 17"
            stroke="url(#gradient1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 12L12 17L22 12"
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
export const LanguageToggle = ({ language, toggleLanguage }) => (
  <div className="fixed top-6 right-6 z-50 flex bg-white/80 backdrop-blur-lg rounded-full shadow-lg border border-white/20 p-1">
    <button
      onClick={toggleLanguage}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
        language === "En"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      EN
    </button>
    <button
      onClick={toggleLanguage}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
        language === "Ar"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      }`}
    >
      العربية
    </button>
  </div>
);

// User Type Toggle Component
export const UserTypeToggle = ({ userType, setUserType, isRTL, t }) => (
  <div className="flex bg-white/80 backdrop-blur-lg rounded-xl shadow-lg border border-white/20 p-1 mb-6">
    <button
      onClick={() => setUserType("client")}
      className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
        userType === "client"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      } ${isRTL ? "font-arabic" : ""}`}
    >
      {t.client}
    </button>
    <button
      onClick={() => setUserType("firm")}
      className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
        userType === "firm"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      } ${isRTL ? "font-arabic" : ""}`}
    >
      {t.firm}
    </button>
    <button
      onClick={() => setUserType("admin")}
      className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
        userType === "admin"
          ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
          : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
      } ${isRTL ? "font-arabic" : ""}`}
    >
      {t.admin}
    </button>
  </div>
);

// Social Login Buttons Component
export const SocialLoginButtons = ({ isRTL, t }) => (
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
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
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
);

// Main Login Component
const Login = ({ status: initialStatus }) => {
  // Use the LanguageContext properly
  const languageContext = useContext(LanguageContext);
  const userDataContext = useContext(UserDataContext);

  const [userType, setUserType] = useState(initialStatus || "client");
  const [isVisible, setIsVisible] = useState(false);

  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Get current language from context
  const currentLanguage = languageContext?.language || "En";

  // Convert context language format to translation key
  const translationKey = currentLanguage === "En" ? "en" : "ar";

  // Ensure we always have valid translations
  const t = translations[translationKey] || translations.en;
  const isRTL = translationKey === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleEmailBlur = () => {
    const error = validateEmail(emailRef.current?.value || "", currentLanguage);
    setEmailError(error);
  };

  const handlePasswordBlur = () => {
    const error = validatePassword(
      passwordRef.current?.value || "",
      currentLanguage
    );
    setPasswordError(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError("");

    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";

    // Validate before submitting
    if (!email || !password) {
      setIsLoading(false);
      setSubmitError(t.emailRequired);
      return;
    }

    try {
      let response;

      switch (userType) {
        case "client":
          response = await userLoginData(email, password);
          break;
        case "firm":
          response = await firmLoginData(email, password);
          break;
        case "admin":
          response = await adminLoginData(email, password, "admin");
          break;
        default:
          response = "400";
      }

      setIsLoading(false);

      if (response === "200") {
        // Handle successful login for admin
        if (userType === "admin") {
          navigate("/AdminPage");
        } else {
          navigate("/");
        }
      } else if (response === "400") {
        setSubmitError(t.incorrectCredentials);
      } else if (response === "404") {
        setSubmitError(
          userType === "client" ? t.notSignedUp : t.accountNotFound
        );
      } else if (typeof response === "object" && response?.name) {
        // Handle successful login with user data (client/firm)
        localStorage.setItem("user", JSON.stringify(response));
        if (userDataContext?.setUserData) {
          userDataContext.setUserData(response);
        }
        navigate("/");
      } else {
        setSubmitError(t.incorrectCredentials);
      }
    } catch (error) {
      setIsLoading(false);
      setSubmitError(t.incorrectCredentials);
      console.error("Login error:", error);
    }
  };

  const handleForgotPassword = () => {
    navigate("/forgetPassword");
  };

  const handleSignUp = () => {
    const signupRoutes = {
      client: "/signup-client",
      firm: "/signup-accountingFirm",
      admin: "/signup", // fallback
    };
    navigate(signupRoutes[userType] || "/signup");
  };

  const getEmailPlaceholder = () => {
    if (userType === "firm") {
      return t.firmEmailAddress;
    }
    return t.enterEmail;
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex ${
        isRTL ? "flex-row-reverse" : ""
      } relative overflow-hidden`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <FloatingElements />
      <LanguageToggle
        language={currentLanguage}
        toggleLanguage={languageContext?.toggleLanguage}
      />

      {/* Left Side - Login Form */}
      <div
        className={`flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 transition-all duration-1000 relative z-10 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : `${isRTL ? "translate-x-10" : "-translate-x-10"} opacity-0`
        }`}
      >
        <div className="w-full max-w-md">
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
              {t.welcomeBack}
            </h1>
            <p
              className={`text-slate-600 text-lg animate-fade-in-up animation-delay-200 ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              {t.enterCredentials}
            </p>
          </div>

          {/* Login Form Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 animate-fade-in-up animation-delay-400">
            {/* User Type Toggle */}
            <UserTypeToggle
              userType={userType}
              setUserType={setUserType}
              isRTL={isRTL}
              t={t}
            />

            {/* Error Message */}
            {submitError && (
              <div
                className={`mb-6 p-4 bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-xl animate-shake ${
                  isRTL ? "text-right font-arabic" : "text-left"
                }`}
              >
                <p className="text-red-600 text-sm font-medium">
                  {submitError}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className={`block text-sm font-semibold text-slate-700 mb-3 ${
                    isRTL ? "text-right font-arabic" : "text-left"
                  }`}
                >
                  {t.emailAddress}
                </label>
                <input
                  ref={emailRef}
                  type="email"
                  id="email"
                  className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 transform hover:scale-[1.02] placeholder-slate-400 ${
                    emailError
                      ? "border-red-300 bg-red-50/50 animate-shake"
                      : "border-slate-200"
                  } ${isRTL ? "text-right font-arabic" : "text-left"}`}
                  placeholder={getEmailPlaceholder()}
                  onBlur={handleEmailBlur}
                  required
                />
                {emailError && (
                  <p
                    className={`mt-2 text-sm text-red-600 animate-fade-in font-medium ${
                      isRTL ? "text-right font-arabic" : "text-left"
                    }`}
                  >
                    {emailError}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className={`block text-sm font-semibold text-slate-700 mb-3 ${
                    isRTL ? "text-right font-arabic" : "text-left"
                  }`}
                >
                  {t.password}
                </label>
                <input
                  ref={passwordRef}
                  type="password"
                  id="password"
                  className={`w-full px-4 py-4 bg-white/70 backdrop-blur-sm border border-white/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 transform hover:scale-[1.02] placeholder-slate-400 ${
                    passwordError
                      ? "border-red-300 bg-red-50/50 animate-shake"
                      : "border-slate-200"
                  } ${isRTL ? "text-right font-arabic" : "text-left"}`}
                  placeholder={t.enterPassword}
                  onBlur={handlePasswordBlur}
                  required
                />
                {passwordError && (
                  <p
                    className={`mt-2 text-sm text-red-600 animate-fade-in font-medium ${
                      isRTL ? "text-right font-arabic" : "text-left"
                    }`}
                  >
                    {passwordError}
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div
                className={`flex items-center justify-between ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <label
                  className={`flex items-center ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className={`h-4 w-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500 ${
                      isRTL ? "ml-3" : "mr-3"
                    }`}
                  />
                  <span
                    className={`text-sm text-slate-600 font-medium ${
                      isRTL ? "font-arabic" : ""
                    }`}
                  >
                    {t.rememberMe}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className={`text-sm text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300 ${
                    isRTL ? "font-arabic" : ""
                  }`}
                >
                  {t.forgotPassword}
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                  isLoading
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
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    {t.signingIn}
                  </span>
                ) : (
                  t.signIn
                )}
              </button>
            </form>

            {/* Sign Up Link - Only show for non-admin */}
            {userType !== "admin" && (
              <p
                className={`text-center text-sm text-slate-600 mt-8 ${
                  isRTL ? "font-arabic" : ""
                }`}
              >
                {t.notMember}{" "}
                <button
                  onClick={handleSignUp}
                  className={`font-semibold text-purple-600 hover:text-purple-800 transition-colors duration-300 ${
                    isRTL ? "font-arabic" : ""
                  }`}
                >
                  {t.signUp}
                </button>
              </p>
            )}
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
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full animate-float-slow"></div>
          <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-white rounded-full animate-float-medium"></div>
          <div className="absolute bottom-1/4 left-1/2 w-16 h-16 bg-white rounded-full animate-float-fast"></div>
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
                    d="M12 2L2 7L12 12L22 7L12 2Z"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 17L12 22L22 17"
                    stroke="url(#gradient2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 12L12 17L22 12"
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
            {t.welcomeTo} <br />
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              {t.loginApp}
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
              {translationKey === "ar"
                ? "مصادقة آمنة"
                : "Secure Authentication"}
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium">
              {translationKey === "ar"
                ? "وصول متعدد المنصات"
                : "Multi-Platform Access"}
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-medium">
              {translationKey === "ar" ? "دعم 24/7" : "24/7 Support"}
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
};

export default Login;
