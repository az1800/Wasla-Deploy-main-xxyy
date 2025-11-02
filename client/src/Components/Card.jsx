// import React, { useState } from "react";
// import { FaCheckCircle } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import PlaceHolder from "../Assets/image.png";
// import FileUploader from "./FileUploader";
// import AddService from "./AddService";
// import { deleteService } from "../helperFunctions/FirmService";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// // function Card(props) {
// //   // Destructure props with default values
// //   const { state, product = {}, profilePic, isVerified } = props;
// // const Navigate = useNavigate("");
// // async function serviceDelete(){
// // const res = await deleteService(props.serviceID);
// // if(res===200){
// // console.log("Service deleted !!!!!");
// // location.reload();
// // }else
// // {
// // console.error("Error occured !!!!");
// // }}

// //   // Ensure default values for product properties
// //   const { name = "Unknown Product", price = 0, inStock = false } = product;
// //   const [isOpen, setIsOpen] = useState(false);

// //   const toggleModal = () => {
// //     setIsOpen(!isOpen);
// //   };

// //   return (
// //     <div className="max-w-[720px]">
// //       {/* Card Container */}
// //       <div
// //         className="relative flex flex-col text-gray-700 shadow-md bg-clip-border rounded-xl w-96"
// //         style={{ backgroundColor: "#f9f9f9" }}
// //       >
// //         {/* Product Image */}
// //         <div
// //           className={`relative mx-4 my-4 overflow-hidden text-gray-700 bg-white bg-clip-border rounded-xl ${
// //             state === "profile" ? "h-[10rem]" : "h-[15rem]"
// //           }`}
// //         >
// //           <img
// //             src={props.profilePic}
// //             alt="card-image"
// //             className="object-cover w-full h-full"
// //           />

// //           {/* Verification Icon - Positioned in top right */}
// //           {state === "profile" && isVerified && (
// //             <div className="absolute top-0 right-0 z-10 mt-1 mr-1">
// //               <FaCheckCircle color="rgba(91,184,255,1)" size={16} />
// //             </div>
// //           )}
// //         </div>

// //         {/* Product Info (Only shown when not in profile mode) */}
// //         {state !== "profile" && (
// //           <>
// //             {/* Product Info */}
// //             <div className="p-6">
// //               <div className="flex items-center justify-between mb-2">
// //                 <p className="block text-base font-medium text-blue-gray-900">
// //                   {name}
// //                 </p>
// //                 <p className="block text-base font-medium text-blue-gray-900">
// //                   ${price.toFixed(2)}
// //                 </p>
// //               </div>
// //             </div>
// //             {/* Button */}
// //             <div className="p-6 pt-0">
// //               {/* if it's a firm display edit & delete buttons otherwise display Request Service  */}
// //               {/* {isAccountingFirm ? (
// //                <Link to="/SubmitRequest">
// //                   <button
// //                     className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
// //                     type="button"
// //                   >
// //                     Request Service
// //                   </button>
// //                 </Link>
// //               ) : (

// //               )} */}
// //               <button
// //                 className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:shadow-gray-900/20 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
// //                 type="button"
// //                 onClick={toggleModal}
// //               >
// //                 Edit
// //               </button>
// //               <button
// //                 className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg shadow-gray-900/10 hover:text-red-500 focus:opacity-[0.85] active:opacity-[0.85] active:shadow-none block w-full bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
// //                 type="button"
// //                 onClick={serviceDelete}
// //               >
// //                 Delete
// //               </button>
// //               <button style={{color:'green'}} onClick={()=>{Navigate('/SubmitRequest',
// //                 {state:{
// // //{serviceID ,firmID, des ,budget, date}
// // serviceID:props.serviceID,

// //                 }}
// //               )}}>
// // Request Service

// // </button>

// //               {isOpen && (
// //                 <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50">
// //                   <div className="relative bg-white rounded-lg px-6 pb-6 max-w-lg w-full">
// //                     <button
// //                       onClick={toggleModal}
// //                       className="absolute top-2 right-8 text-2xl text-gray-500 hover:text-gray-700"
// //                     >
// //                       &times;
// //                     </button>

// //                     <AddService status="edit"  service={props.serviceID}/>
// //                   </div>
// //                 </div>
// //               )}
// //             </div>
// //           </>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
// // //here we should add a prop that contain a rating and this component shoud return a <div> displaying the rating
// // export default Card;
// export default function Card(props) {
//   const { t, i18n } = useTranslation();
//   const isRTL = i18n.language === "ar";
//   const { state, product = {}, profilePic, isVerified } = props;
//   const {
//     name = t("services.card.unknownProduct"),
//     price = 0,
//     inStock = false,
//   } = product;
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleModal = () => {
//     setIsOpen(!isOpen);
//   };

//   async function serviceDelete() {
//     const res = await deleteService(props.serviceID);
//     if (res === 200) {
//       console.log("Service deleted!");
//       location.reload();
//     } else {
//       console.error("Error occurred!");
//     }
//   }

//   return (
//     <div
//       className={`max-w-[720px] ${isRTL ? "rtl" : "ltr"}`}
//       dir={isRTL ? "rtl" : "ltr"}
//     >
//       {/* Card Container */}
//       <div className="relative flex flex-col bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300 w-96 overflow-hidden">
//         {/* Product Image */}
//         <div
//           className={`relative mx-4 my-4 overflow-hidden bg-gradient-to-br from-[#f1f5f9] to-[#e2e8f0] rounded-xl ${
//             state === "profile" ? "h-[10rem]" : "h-[15rem]"
//           }`}
//         >
//           <img
//             src={props.profilePic}
//             alt="card-image"
//             className="object-cover w-full h-full rounded-xl"
//           />

//           {/* Verification Icon */}
//           {state === "profile" && isVerified && (
//             <div className="absolute top-2 right-2 z-10">
//               <div className="w-6 h-6 bg-gradient-to-r from-[#22c55e] to-[#166534] rounded-full flex items-center justify-center">
//                 <svg
//                   className="w-4 h-4 text-white"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Product Info */}
//         {state !== "profile" && (
//           <>
//             <div className="p-6">
//               <div className="flex items-center justify-between mb-2">
//                 <h3 className="text-[#1e293b] font-bold text-lg truncate">
//                   {name}
//                 </h3>
//                 <span className="text-[#667eea] font-bold text-lg">
//                   ${price.toFixed(2)}
//                 </span>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="p-6 pt-0 space-y-3">
//               <button
//                 onClick={toggleModal}
//                 className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] text-white font-semibold py-3 px-6 rounded-xl transform hover:-translate-y-1 transition-all duration-300"
//               >
//                 {t("services.card.edit")}
//               </button>

//               <button
//                 onClick={serviceDelete}
//                 className="w-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] hover:shadow-[0_8px_25px_rgba(239,68,68,0.4)] text-white font-semibold py-3 px-6 rounded-xl transform hover:-translate-y-1 transition-all duration-300"
//               >
//                 {t("services.card.delete")}
//               </button>

//               <button
//                 onClick={() => {
//                   Navigate("/SubmitRequest", {
//                     state: {
//                       serviceID: props.serviceID,
//                     },
//                   });
//                 }}
//                 className="w-full bg-white/90 text-[#22c55e] border-2 border-[rgba(34,197,94,0.2)] font-semibold py-3 px-6 rounded-xl hover:bg-[rgba(34,197,94,0.05)] hover:border-[#22c55e] transform hover:-translate-y-1 transition-all duration-300"
//               >
//                 {t("services.card.requestService")}
//               </button>

//               {/* Modal */}
//               {isOpen && (
//                 <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//                   <div className="relative bg-white/95 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.2)] max-w-lg w-full max-h-[90vh] overflow-y-auto">
//                     <button
//                       onClick={toggleModal}
//                       className="absolute top-4 right-4 z-10 w-8 h-8 bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white rounded-full flex items-center justify-center hover:shadow-[0_4px_15px_rgba(239,68,68,0.4)] transition-all duration-300"
//                     >
//                       ×
//                     </button>
//                     <div className="p-2">
//                       <AddService status="edit" service={props.serviceID} />
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom"; // Added useNavigate import
import PlaceHolder from "../Assets/image.png";
import FileUploader from "./FileUploader";
import AddService from "./AddService";
import { deleteService } from "../helperFunctions/FirmService";
import { useTranslation } from "react-i18next";

export default function Card(props) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const navigate = useNavigate(); // Initialize useNavigate hook

  const { state, product = {}, profilePic, isVerified } = props;
  const {
    name = t("services.card.unknownProduct"),
    price = 0,
    inStock = false,
  } = product;
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  async function serviceDelete() {
    const res = await deleteService(props.serviceID);
    if (res === 200) {
      console.log("Service deleted!");
      location.reload();
    } else {
      console.error("Error occurred!");
    }
  }

  return (
    <div
      className={`max-w-[720px] ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Card Container */}
      <div className="relative flex flex-col bg-white/80 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_10px_40px_rgba(102,126,234,0.1)] hover:shadow-[0_15px_50px_rgba(102,126,234,0.15)] hover:transform hover:-translate-y-2 transition-all duration-300 w-96 overflow-hidden">
        {/* Product Image */}
        <div
          className={`relative mx-4 my-4 overflow-hidden bg-gradient-to-br from-[#f1f5f9] to-[#e2e8f0] rounded-xl ${
            state === "profile" ? "h-[10rem]" : "h-[15rem]"
          }`}
        >
          <img
            src={props.profilePic}
            alt="card-image"
            className="object-cover w-full h-full rounded-xl"
          />

          {/* Verification Icon */}
          {state === "profile" && isVerified && (
            <div className="absolute top-2 right-2 z-10">
              <div className="w-6 h-6 bg-gradient-to-r from-[#22c55e] to-[#166534] rounded-full flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        {state !== "profile" && (
          <>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#1e293b] font-bold text-lg truncate">
                  {name}
                </h3>
                <span className="text-[#667eea] font-bold text-lg">
                  ${price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-6 pt-0 space-y-3">
              <button
                onClick={toggleModal}
                className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:shadow-[0_8px_25px_rgba(102,126,234,0.4)] text-white font-semibold py-3 px-6 rounded-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {t("services.card.edit")}
              </button>

              <button
                onClick={serviceDelete}
                className="w-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] hover:shadow-[0_8px_25px_rgba(239,68,68,0.4)] text-white font-semibold py-3 px-6 rounded-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {t("services.card.delete")}
              </button>

              <button
                onClick={() => {
                  navigate("/SubmitRequest", {
                    // Changed Navigate to navigate
                    state: {
                      serviceID: props.serviceID,
                    },
                  });
                }}
                className="w-full bg-white/90 text-[#22c55e] border-2 border-[rgba(34,197,94,0.2)] font-semibold py-3 px-6 rounded-xl hover:bg-[rgba(34,197,94,0.05)] hover:border-[#22c55e] transform hover:-translate-y-1 transition-all duration-300"
              >
                {t("services.card.requestService")}
              </button>

              {/* Modal */}
              {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                  <div className="relative bg-white/95 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.2)] max-w-lg w-full max-h-[90vh] overflow-y-auto">
                    <button
                      onClick={toggleModal}
                      className="absolute top-4 right-4 z-10 w-8 h-8 bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white rounded-full flex items-center justify-center hover:shadow-[0_4px_15px_rgba(239,68,68,0.4)] transition-all duration-300"
                    >
                      ×
                    </button>
                    <div className="p-2">
                      <AddService status="edit" service={props.serviceID} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
