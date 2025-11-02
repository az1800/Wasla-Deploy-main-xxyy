import React, { useState, useEffect } from "react";
import { sendService } from "../helperFunctions/PostService";
import {
  displayServiceData,
  UpdateFirmService,
} from "../helperFunctions/FirmService";
import { useTranslation } from "react-i18next";

// function AddService(props) {console.error("we are in the add Service !!!!!!!");
//   const [formData, setFormData] = useState({
//     serviceName: "",
//     servicePrice: "",
//     serviceDes: "",
//     serviceImage: null,
//     serviceID: props.serviceID,

//   });

// const isUpdate= props.service ? true:false;

// useEffect(()=>{
//   if(props.service){
//     async function serviceInformation(){
//       const res = await displayServiceData(props.service);
//       if(res!=='400'){
//         setFormData({
//           serviceName: res.name || "",
//           servicePrice: res.price || "",
//           serviceDes: res.description || "",
//           serviceImage: res.image || null,
//           serviceID: props.service,
//         });

//       }else
//       {
//       console.error("Error occured !!!!");
//       }
//     }

//       serviceInformation();
//     }

// },[props.service]);

//   const [message, setMessage] = useState({ type: "", text: "" });

//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "file" ? files[0] : value,
//     }));
//   };

//   async function sendData(e) {
//     e.preventDefault();

//     const serviceName = e.target.elements.serviceName.value;
//     const serviceDes = e.target.elements.serviceDes.value;
//     const servicePrice = e.target.elements.price.value;

//     if (serviceName !== "" && serviceDes !== "" && servicePrice !== "") {console.log(props.firmId+"@#@#!@#!@#@");
//       try {
//         const response = await sendService(
//           formData.serviceName,
//           formData.serviceDes,
//           formData.servicePrice,
//           props.firmId,
//           formData.serviceImage
//         );

//         if (response === 200) {
//           setMessage({ type: "success", text: "Service added successfully!" });
//           setTimeout(location.reload(),9000);
//         } else {
//           setMessage({
//             type: "error",
//             text: "Something went wrong. Please try again.",
//           });
//         }
//       } catch (error) {
//         console.error(error);
//         setMessage({
//           type: "error",
//           text: "An error occurred while adding the service.",
//         });
//       }
//     } else {
//       setMessage({
//         type: "error",
//         text: "You cannot send empty data.",
//       });
//     }
//   }

// //{ serviceID, name, description, price }
//   const handleSubmittBtn = async (e)=>{
//     e.preventDefault();
//      //props.serviceID
// const response = await UpdateFirmService(formData.serviceID,formData.serviceName,formData.serviceDes,formData.servicePrice,formData.serviceImage );

// if(response === 200){
//   console.log("We edit the service correctly !!!!!");
//   location.reload();
// }
// else {
// console.log("something went wrong !!!!");}
//   };

//   return (
//     <form onChange={handleChange} onSubmit={isUpdate? handleSubmittBtn: sendData}>
//       <div className="mx-auto max-w-[40rem] flex flex-col mt-5 gap-4 bg-gray-200 p-5 rounded-md">
//         {message.text && (
//           <div
//             className={`p-3 rounded-md text-white ${
//               message.type === "success" ? "bg-green-500" : "bg-red-500"
//             }`}
//           >
//             {message.text}
//           </div>
//         )}

//         <input
//           type="text"
//           id="serviceName"
//           name="serviceName"
//           placeholder="Service's name"
//         value={ formData.serviceName }
//           className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2 bg-[#f6f6f6]"
//         />
//         <input
//           type="text"
//           id="serviceDes"
//           name="serviceDes"
//           placeholder="Description"
//           className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2 bg-[#f6f6f6]"
//           value={ formData.serviceDes }
//         />
//         <input
//           type="text"
//           id="price"
//           name="servicePrice"
//           placeholder="Price"
//           className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#8c0327] focus:ring-[#8c0327] focus:ring-opacity-50 p-2 bg-[#f6f6f6]"
//           value={ formData.servicePrice }
//         />

//         <label
//           htmlFor="serviceImage"
//           className="border-2 border-dashed border-gray-300 rounded-md cursor-pointer flex flex-col items-center justify-center bg-[#f6f6f6] hover:bg-gray-50"
//         >
//           <div className="text-center">
//             <button
//               type="button"
//               className="bg-[rgba(91,184,255,1)] hover:bg-[rgba(91,184,255,0.8)] text-white rounded-full py-2 px-4 mt-4"
//             >
//               Upload a Profile Picture
//             </button>
//             <p className="text-gray-500">or drag photo here</p>
//             <p className="text-gray-500 text-sm mt-1 mb-4">PNG, JPG, SVG</p>
//           </div>
//         </label>
//         <input
//           id="serviceImage"
//           name="serviceImage"
//           type="file"
//           accept="image/*"
//           className="sr-only"
//           onChange={handleChange}
//         />
//         <button
//           type="submit"

//           className="block w-full bg-[rgba(91,184,255,1)] hover:bg-[rgba(91,184,255,0.8)] text-white font-bold py-3 px-4 rounded-full"
//         >
//           {`${props.status === "add" ? "Add" : "Edit"} Service`}
//         </button>
//       </div>
//     </form>
//   );
// }

// export default AddService;

// Enhanced AddService Component
export default function AddService(props) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const [formData, setFormData] = useState({
    serviceName: "",
    servicePrice: "",
    serviceDes: "",
    serviceImage: null,
    serviceID: props.serviceID,
  });

  const isUpdate = props.service ? true : false;
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (props.service) {
      async function serviceInformation() {
        const res = await displayServiceData(props.service);
        if (res !== "400") {
          setFormData({
            serviceName: res.name || "",
            servicePrice: res.price || "",
            serviceDes: res.description || "",
            serviceImage: res.image || null,
            serviceID: props.service,
          });
        } else {
          console.error("Error occurred!");
        }
      }
      serviceInformation();
    }
  }, [props.service]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  async function sendData(e) {
    e.preventDefault();

    const serviceName = e.target.elements.serviceName.value;
    const serviceDes = e.target.elements.serviceDes.value;
    const servicePrice = e.target.elements.price.value;

    if (serviceName !== "" && serviceDes !== "" && servicePrice !== "") {
      try {
        const response = await sendService(
          formData.serviceName,
          formData.serviceDes,
          formData.servicePrice,
          props.firmId,
          formData.serviceImage
        );

        if (response === 200) {
          setMessage({
            type: "success",
            text: t("services.addService.success"),
          });
          setTimeout(location.reload(), 9000);
        } else {
          setMessage({
            type: "error",
            text: t("services.addService.error"),
          });
        }
      } catch (error) {
        console.error(error);
        setMessage({
          type: "error",
          text: t("services.addService.generalError"),
        });
      }
    } else {
      setMessage({
        type: "error",
        text: t("services.addService.emptyData"),
      });
    }
  }

  const handleSubmittBtn = async (e) => {
    e.preventDefault();
    const response = await UpdateFirmService(
      formData.serviceID,
      formData.serviceName,
      formData.serviceDes,
      formData.servicePrice,
      formData.serviceImage
    );

    if (response === 200) {
      console.log("We edit the service correctly!");
      location.reload();
    } else {
      console.log("something went wrong!");
    }
  };

  return (
    <div
      className={`relative min-h-screen bg-gradient-to-br from-[#f1f5f9] via-white to-[rgba(102,126,234,0.05)] ${
        isRTL ? "rtl" : "ltr"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-[rgba(102,126,234,0.08)] to-[rgba(118,75,162,0.08)] rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-[rgba(118,75,162,0.08)] to-[rgba(102,126,234,0.08)] rounded-full blur-2xl animate-float-delayed"></div>
      </div>

      <div className="relative p-6">
        <form
          onSubmit={isUpdate ? handleSubmittBtn : sendData}
          className="w-full"
        >
          <div className="mx-auto max-w-[500px] bg-white/90 backdrop-blur-[10px] border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(102,126,234,0.15)] p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h3 className="text-[#1e293b] font-bold text-2xl mb-3">
                {props.status === "add"
                  ? t("services.addService.title")
                  : t("services.editService.title")}
              </h3>
              <p className="text-[#64748b] text-sm">
                {props.status === "add"
                  ? t("services.addService.subtitle")
                  : t("services.editService.subtitle")}
              </p>
            </div>

            {/* Message Display */}
            {message.text && (
              <div
                className={`p-4 rounded-xl text-white font-medium mb-6 ${
                  message.type === "success"
                    ? "bg-gradient-to-r from-[#22c55e] to-[#166534]"
                    : "bg-gradient-to-r from-[#ef4444] to-[#dc2626]"
                }`}
              >
                {message.text}
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-6">
              <div>
                <label className="text-[#1e293b] font-semibold text-sm mb-3 block text-right">
                  {t("services.form.serviceName")}
                </label>
                <input
                  type="text"
                  id="serviceName"
                  name="serviceName"
                  placeholder={t("services.form.serviceNamePlaceholder")}
                  value={formData.serviceName}
                  onChange={handleChange}
                  className="w-full bg-[rgba(102,126,234,0.05)] border-2 border-[rgba(102,126,234,0.1)] rounded-xl px-4 py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none text-right"
                />
              </div>

              <div>
                <label className="text-[#1e293b] font-semibold text-sm mb-3 block text-right">
                  {t("services.form.description")}
                </label>
                <textarea
                  id="serviceDes"
                  name="serviceDes"
                  placeholder={t("services.form.descriptionPlaceholder")}
                  value={formData.serviceDes}
                  onChange={handleChange}
                  rows="4"
                  className="w-full bg-[rgba(102,126,234,0.05)] border-2 border-[rgba(102,126,234,0.1)] rounded-xl px-4 py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none resize-none text-right"
                />
              </div>

              <div>
                <label className="text-[#1e293b] font-semibold text-sm mb-3 block text-right">
                  {t("services.form.price")}
                </label>
                <input
                  type="number"
                  id="price"
                  name="servicePrice"
                  placeholder={t("services.form.pricePlaceholder")}
                  value={formData.servicePrice}
                  onChange={handleChange}
                  className="w-full bg-[rgba(102,126,234,0.05)] border-2 border-[rgba(102,126,234,0.1)] rounded-xl px-4 py-4 text-[#1e293b] placeholder-[#64748b] focus:border-[#667eea] focus:bg-white focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] transition-all duration-300 outline-none text-right"
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="text-[#1e293b] font-semibold text-sm mb-3 block text-right">
                  {t("services.form.image")}
                </label>
                <label
                  htmlFor="serviceImage"
                  className="w-full border-2 border-dashed border-[rgba(102,126,234,0.3)] rounded-xl cursor-pointer flex flex-col items-center justify-center bg-[rgba(102,126,234,0.05)] hover:bg-[rgba(102,126,234,0.1)] hover:border-[#667eea] transition-all duration-300 p-8 min-h-[150px]"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                    </div>
                    <p className="text-[#667eea] font-semibold mb-2">
                      {t("services.form.uploadButton")}
                    </p>
                    <p className="text-[#64748b] text-sm mb-1">
                      {t("services.form.dragText")}
                    </p>
                    <p className="text-[#94a3b8] text-xs">
                      {t("services.form.supportedFormats")}
                    </p>
                  </div>
                </label>
                <input
                  id="serviceImage"
                  name="serviceImage"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:shadow-[0_10px_30px_rgba(102,126,234,0.4)] text-white font-bold py-4 px-6 rounded-full transform hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              {props.status === "add"
                ? t("services.form.addButton")
                : t("services.form.editButton")}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(1deg); }
          66% { transform: translateY(-8px) rotate(-1deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(-1deg); }
          66% { transform: translateY(-20px) rotate(1deg); }
        }
        
        .animate-float {
          animation: float 25s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 30s ease-in-out infinite;
          animation-delay: -15s;
        }
      `}</style>
    </div>
  );
}
