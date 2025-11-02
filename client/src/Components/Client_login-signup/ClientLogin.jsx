import React, { useState, useRef, useEffect } from "react";
import {
  translations,
  validateEmail,
  validatePassword,
  Logo,
  LanguageToggle,
  SocialLoginButtons,
  CommonStyles,
} from "../../Pages/LoginPage";

// Mock login function for client
const clientLoginApi = async (email, password) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (email === "client@example.com" && password === "password") {
    return { name: "Client User", email, type: "client" };
  }
  return "400";
};

const ClientLogin = () => {
  const [language, setLanguage] = useState("en");
  const [isVisible, setIsVisible] = useState(false);

  const emailRef = useRef();
  const passwordRef = useRef();

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const t = translations[language];
  const isRTL = language === "ar";

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleEmailBlur = () => {
    const error = validateEmail(emailRef.current.value, language);
    setEmailError(error);
  };

  const handlePasswordBlur = () => {
    const error = validatePassword(passwordRef.current.value, language);
    setPasswordError(error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError("");

    const response = await clientLoginApi(
      emailRef.current.value,
      passwordRef.current.value
    );

    setIsLoading(false);

    if (response === "400") {
      setSubmitError(t.incorrectCredentials);
    } else if (response === "404") {
      setSubmitError(t.accountNotFound);
    } else {
      console.log("Client login successful", response);
    }
  };

  const handleForgotPassword = () => {
    console.log("Navigate to client forgot password");
  };

  const handleSignUp = () => {
    console.log("Navigate to client sign up");
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex ${
        isRTL ? "flex-row-reverse" : ""
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <LanguageToggle language={language} setLanguage={setLanguage} />

      {/* Left Side - Login Form */}
      <div
        className={`flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12 transition-all duration-1000 ${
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
              className={`text-2xl sm:text-3xl font-bold text-gray-900 mb-2 animate-fade-in-up ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              Client Portal - {t.welcomeBack}
            </h1>
            <p
              className={`text-gray-600 animate-fade-in-up animation-delay-200 ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              Access your financial documents and reports
            </p>
          </div>

          {/* Error Message */}
          {submitError && (
            <div
              className={`mb-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-shake ${
                isRTL ? "text-right font-arabic" : "text-left"
              }`}
            >
              <p className="text-red-600 text-sm">{submitError}</p>
            </div>
          )}

          {/* Login Form */}
          <div className="space-y-6 animate-fade-in-up animation-delay-400">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className={`block text-sm font-medium text-gray-700 mb-2 ${
                  isRTL ? "text-right font-arabic" : "text-left"
                }`}
              >
                {t.emailAddress}
              </label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all transform hover:scale-[1.02] ${
                  emailError
                    ? "border-red-300 bg-red-50 animate-shake"
                    : "border-gray-300"
                } ${isRTL ? "text-right font-arabic" : "text-left"}`}
                placeholder={t.enterEmail}
                onBlur={handleEmailBlur}
                required
              />
              {emailError && (
                <p
                  className={`mt-1 text-sm text-red-600 animate-fade-in ${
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
                className={`block text-sm font-medium text-gray-700 mb-2 ${
                  isRTL ? "text-right font-arabic" : "text-left"
                }`}
              >
                {t.password}
              </label>
              <input
                ref={passwordRef}
                type="password"
                id="password"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all transform hover:scale-[1.02] ${
                  passwordError
                    ? "border-red-300 bg-red-50 animate-shake"
                    : "border-gray-300"
                } ${isRTL ? "text-right font-arabic" : "text-left"}`}
                placeholder={t.enterPassword}
                onBlur={handlePasswordBlur}
                required
              />
              {passwordError && (
                <p
                  className={`mt-1 text-sm text-red-600 animate-fade-in ${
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
                  className={`h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500 ${
                    isRTL ? "ml-2" : "mr-2"
                  }`}
                />
                <span
                  className={`text-sm text-gray-600 ${
                    isRTL ? "font-arabic" : ""
                  }`}
                >
                  {t.rememberMe}
                </span>
              </label>
              <button
                onClick={handleForgotPassword}
                className={`text-sm text-green-600 hover:text-green-800 font-medium transition-colors ${
                  isRTL ? "font-arabic" : ""
                }`}
              >
                {t.forgotPassword}
              </button>
            </div>

            {/* Sign In Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl"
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

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span
                  className={`px-2 bg-white text-gray-500 ${
                    isRTL ? "font-arabic" : ""
                  }`}
                >
                  {t.orContinueWith}
                </span>
              </div>
            </div>

            <SocialLoginButtons isRTL={isRTL} t={t} />

            {/* Sign Up Link */}
            <p
              className={`text-center text-sm text-gray-600 ${
                isRTL ? "font-arabic" : ""
              }`}
            >
              {t.dontHaveAccount}{" "}
              <button
                onClick={handleSignUp}
                className={`font-medium text-green-600 hover:text-green-800 transition-colors ${
                  isRTL ? "font-arabic" : ""
                }`}
              >
                {t.signUpFree}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Brand/Image */}
      <div
        className={`hidden lg:flex flex-1 bg-gradient-to-br from-green-500 via-emerald-600 to-teal-700 items-center justify-center p-12 transition-all duration-1000 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : `${isRTL ? "-translate-x-10" : "translate-x-10"} opacity-0`
        }`}
      >
        <div
          className={`text-center text-white ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <div className="relative mb-8 flex justify-center">
            <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center animate-float">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12">
                  <path
                    d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="8"
                    y="2"
                    width="8"
                    height="4"
                    rx="1"
                    ry="1"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                  <path
                    d="m9 14 2 2 4-4"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-bold mb-4 animate-fade-in-up ${
              isRTL ? "font-arabic" : ""
            }`}
          >
            Client Portal
          </h2>
          <p
            className={`text-lg sm:text-xl text-green-100 max-w-md mx-auto animate-fade-in-up animation-delay-200 ${
              isRTL ? "font-arabic" : ""
            }`}
          >
            Access your financial reports, documents, and communicate with your
            accounting team.
          </p>
        </div>
      </div>

      <CommonStyles />
    </div>
  );
};

export default ClientLogin;
