// import { Link } from "react-router-dom";
// import { LanguageContext } from "../Contexts/LanguageContext";
// import { useContext } from "react";
// function NavBar() {
//   const { language } = useContext(LanguageContext);
//   // {language==="En"?"English text":"Arabic Text"}

//   const links = [
//     {
//       to: "/",
//       en: "Home",
//       ar: "الرئيسية",
//     },
//     {
//       to: "/AboutUsPage",
//       en: "About us",
//       ar: "من نحن",
//     },
//     {
//       to: "/ContactUsPage",
//       en: "Contact us",
//       ar: "تواصل معنا",
//     },
//   ];
//   const orderedLinks = language === "En" ? links : links.reverse();
//   return (
//     <span className="">
//       {orderedLinks.map((link, index) => (
//         <Link to={link.to} key={index}>
//           <b>{language === "En" ? link.en : link.ar}</b>
//         </Link>
//       ))}
//     </span>
//   );
// }

// export default NavBar;
import { Link } from "react-router-dom";
import { LanguageContext } from "../Contexts/LanguageContext";
import { useContext } from "react";

function NavBar() {
  const { language } = useContext(LanguageContext);
  const isEn = language === "En";

  const links = [
    { to: "/", en: "Home", ar: "الرئيسية" },
    { to: "/AboutUsPage", en: "About us", ar: "من نحن" },
    { to: "/ContactUsPage", en: "Contact us", ar: "تواصل معنا" },
  ];

  const orderedLinks = isEn ? links : [...links].reverse();

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 flex justify-center items-center py-2"
    >
      <ul
        className={`flex items-center gap-8 ${
          isEn ? "flex-row" : "flex-row-reverse"
        }`}
        dir={isEn ? "ltr" : "rtl"}
      >
        {orderedLinks.map(({ to, en, ar }) => (
          <li key={to}>
            <Link
              to={to}
              className="font-semibold text-slate-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:bg-clip-text transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-white/50"
              style={{
                color: "#764ba2",
              }}
            >
              {isEn ? en : ar}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
