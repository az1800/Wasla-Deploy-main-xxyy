// const User = require("../models/user");
// const AccountingFirm = require("../models/accounting_firm");
// const OTP = require("../models/otp");
// const bcryptjs = require("bcryptjs");
// const { getCommercialRegisterInfo } = require('../utils/wathiqApi');
// const { sendEmail } = require('../utils/email');

// exports.postLogin = async (req, res, next) => {
//   const userType = req.body.userType;
//   if (userType === "client") {
//     try {
//       const { email, password } = req.body;
//       const bussniss = await User.findOne({ email: email });
//       if (!bussniss || bussniss.userType !== "client") {
//         return res.status(404).json({ message: "he not signin" });
//       }
//       const doMatch = await bcryptjs.compare(password, bussniss.password);
//       if (doMatch) {
//         req.session.user = bussniss;
//         req.session.isLoggedIn = true;
//         return req.session.save((err) => {
//           res.status(200).json({ message: "he is signin correctlly", data: bussniss });
//         });
//       }
//       return res.status(400).json({ message: "the password is not correct" });
//     } catch (err) {
//       console.log(err);
//     }
//   } else if (userType === "firm") {
//     try {
//       const { email, password } = req.body;
//       const accountfirm = await User.findOne({ email: email });
//       if (!accountfirm || accountfirm.userType !== "firm") {
//         return res.status(404).json({ message: "he not signin" });
//       }
//       const doMatch = await bcryptjs.compare(password, accountfirm.password);
//       if (doMatch) {
//         req.session.user = accountfirm;
//         req.session.isLoggedIn = true;
//         return req.session.save((err) => {
//           //console.log("signin correctlly");
//           res.status(200).json({ message: "he is signin correctlly", data: accountfirm });
//         });
//       }
//       return res.status(400).json({ message: "the password is not correct" });
//     } catch (err) {
//       console.log(err);
//     }
//   } else {
//     try {
//       const { email, password } = req.body;
//       const admin = await User.findOne({ email: email });
//       if (!admin || admin.userType !== "admin") {
//         return res.status(404).json({ message: "the admin is not regester yet" });
//       }
//       const doMatch = await bcryptjs.compare(password, admin.password);
//       if (doMatch) {
//         req.session.user = admin;
//         req.session.isLoggedIn = true;
//         return req.session.save((err) => {
//           res.status(200).json({ message: "the admin is signin correctlly", data: admin });
//         });
//       }
//       return res.status(400).json({ message: "the password is not correct" });
//     } catch (err) {
//       console.log(err);
//     }
//   }
// };

// exports.verifyCR = async (req, res) => {
//   const { commercialRegister } = req.body;
  
//   try {
//     //console.log('Verifying CR:', commercialRegister);
    
//     // Check if CR already exists
//     const existingUser = await User.findOne({ commercialRegister });
//     const existingFirm = await AccountingFirm.findOne({ commercialRegister });
    
//     if (existingUser || existingFirm) {
//       return res.status(400).json({ 
//         message: "Commercial Register already exists" 
//       });
//     }

//     const crInfo = await getCommercialRegisterInfo(commercialRegister);
//     if (!crInfo) {
//       return res.status(400).json({ 
//         message: "Invalid Commercial Register number" 
//       });
//     }

//     // Store raw CR info in session
//     req.session.crInfo = crInfo;
//     await req.session.save(); // Explicitly save the session

//     //console.log('CR Info stored in session:', crInfo);

//     // Format response data
//     const formattedCrInfo = {
//       name: crInfo.name || '',
//       crNumber: crInfo.crNumber || '',
//       city: crInfo.city || '',
//       status: crInfo.status || '',
//       issueDate: crInfo.issueDate || '',
//       expiryDate: crInfo.expiryDate || '',
//       activities: crInfo.activities || [],
//     };

//     return res.status(200).json({
//       message: "CR verified successfully",
//       crInfo: formattedCrInfo
//     });

//   } catch (err) {
//     console.error('CR Verification Error:', err);
//     return res.status(500).json({ 
//       message: err.message || "Error verifying Commercial Register" 
//     });
//   }
// };

// exports.postSignup = async (req, res, next) => {
//   const type = req.body.type;
//   if (type === "client") {
//     const { userName, number, email, password } = req.body;
//     console.log('Client signup initiated');
//     try {
//       const user = await User.findOne({ email: email });
//       if (user) {
//         return res.status(404).json({ message: "User already exists. Redirect to login page." });
//       } else {
//         const hashedPassword = await bcryptjs.hash(password, 12);

//         const bussnissUser = new User({
//           name: userName,
//           phoneNumber: number,
//           email: email,
//           userType: type,
//           password: hashedPassword,
//         });

//         await bussnissUser.save();
//         return res.status(200).json({ message: "Signup successful. Redirect to login page." });
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   } else {
//     const { commercialRegister } = req.body;

//     try {
//       const existingEmail = await User.findOne({ email });
//       if (existingEmail) {
//         return res.status(400).json({
//           message: "Email already exists"
//         });
//       }

//       const otp = Math.floor(100000 + Math.random() * 900000);

//       req.session.firmSignup = {
//         otp,
//         email,
//         commercialRegister,
//         crInfo,
//         expiresAt: Date.now() + 10 * 60 * 1000
//       };

//       return res.status(200).json({
//         message: "OTP sent successfully",
//         email: email
//       });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         message: "Error during registration process"
//       });
//     }
//   }
// };

// exports.verifyOTPAndRegister = async (req, res) => {
//   const { otp } = req.body;

//   try {
//     const signupData = req.session.firmSignup;

//     if (!signupData || Date.now() > signupData.expiresAt) {
//       return res.status(400).json({
//         message: "OTP expired or invalid session"
//       });
//     }

//     if (otp !== signupData.otp) {
//       return res.status(400).json({
//         message: "Invalid OTP"
//       });
//     }

//     const accountingFirm = new AccountingFirm({
//       firmName: signupData.crInfo.name,
//       status: signupData.crInfo.status === "نشط" ? "verified" : "pending",
//       city: signupData.crInfo.city,
//       address: signupData.crInfo.city,
//       commercialRegister: signupData.crInfo.crNumber,
//       certificationDetails: `Issue Date: ${signupData.crInfo.issueDate}, Expiry Date: ${signupData.crInfo.expiryDate}`,
//       description: signupData.crInfo.activities.join(', '),
//       industrySpecialization: signupData.crInfo.entityType
//     });

//     await accountingFirm.save();

//     const hashedPassword = await bcryptjs.hash(signupData.password, 12);
//     const accountingFirmUser = new User({
//       name: signupData.crInfo.name,
//       email: signupData.email,
//       userType: "firm",
//       password: hashedPassword,
//       commercialRegister: signupData.crInfo.crNumber,
//       accountingFirm: accountingFirm._id
//     });

//     await accountingFirmUser.save();

//     delete req.session.firmSignup;

//     return res.status(200).json({
//       message: "Registration completed successfully",
//       firmDetails: {
//         name: signupData.crInfo.name,
//         cr: signupData.crInfo.crNumber,
//         email: signupData.email
//       }
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       message: "Error completing registration"
//     });
//   }
// };

// exports.postLogout = (req, res, next) => {
//   req.session.destroy(() => {
//     return res.status(200).json({ message: "logout Success !!!!" });
//   });
// };

// exports.sendFirmOTP = async (req, res) => {
//   try {
//     const { email,CrInfo } = req.body;
    
//     // Validate email
//     if (!email) {
//       return res.status(400).json({ 
//         message: "Email is required" 
//       });
//     }

//     // Check if CR info exists in session
//     if (!CrInfo) {
//       return res.status(400).json({ 
//         message: "Please verify commercial register first" 
//       });
//     }

//     // Check if email already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ 
//         message: "Email already registered" 
//       });
//     }

//     // Generate and hash OTP
//     const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
//     const hashedOTP = await bcryptjs.hash(otpCode, 12);
    
//     // Set expiration to 5 minutes from now
//     const expiresAt = new Date();
//     expiresAt.setMinutes(expiresAt.getMinutes() + 5);

//     // Delete any existing OTP for this email
//     await OTP.deleteMany({ email });

//     // Save new OTP
//     await OTP.create({
//       email,
//       code: hashedOTP,
//       expiresAt
//     });

//     // Update session with email
//     req.session.firmEmail = email;
//     await req.session.save();

//     // Send OTP via email
//     await sendEmail(
//       email,
//       "Verification Code for Firm Registration",
//       `Your verification code is: ${otpCode}\nThis code will expire in 5 minutes.`
//     );

//     // Log OTP for development purposes
   
    
//     return res.status(200).json({ 
//       message: "Verification code sent successfully" 
//     });

//   } catch (err) {
//     console.error('Send OTP Error:', err);
//     return res.status(500).json({ 
//       message: "Failed to send verification code. Please try again." 
//     });
//   }
// };

// exports.completeFirmRegistration = async (req, res) => {
//   try {
//     const { otp, password, email, CrInfo } = req.body;

//     if (!email || !CrInfo) {
//       return res.status(400).json({
//         message: "Email and CR information are required"
//       });
//     }

//     const otpRecord = await OTP.findOne({
//       email,
//       expiresAt: { $gt: new Date() }
//     });

//     if (!otpRecord) {
//       return res.status(400).json({
//         message: "Invalid or expired OTP"
//       });
//     }

//     const isValidOTP = await bcryptjs.compare(otp, otpRecord.code);
//     if (!isValidOTP) {
//       return res.status(400).json({
//         message: "Invalid OTP"
//       });
//     }

//     const accountingFirm = new AccountingFirm({
//       firmName: CrInfo.name,
//       status: CrInfo.status === "نشط" ? "verified" : "pending",
//       city: CrInfo.city,
//       address: CrInfo.address,
//       commercialRegister: CrInfo.crNumber,
//       certificationDetails: `Issue Date: ${CrInfo.issueDate}, Expiry Date: ${CrInfo.expiryDate}`,
//       description: CrInfo.activities?.join(', ') || '',
//       industrySpecialization: CrInfo.entityType
//     });

//     await accountingFirm.save();

//     const hashedPassword = await bcryptjs.hash(password, 12);
//     const user = new User({
//       name: CrInfo.name,
//       email: email,
//       password: hashedPassword,
//       userType: "firm",
//       commercialRegister: CrInfo.crNumber,
//       accountingFirm: accountingFirm._id
//     });

//     await user.save();
//     await OTP.deleteOne({ _id: otpRecord._id });

//     return res.status(200).json({
//       message: "Registration completed successfully",
//       firmDetails: {
//         name: CrInfo.name,
//         email: email
//       }
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       message: "Error completing registration"
//     });
//   }
// };


const User = require("../models/user");
const AccountingFirm = require("../models/accounting_firm")
const bcryptjs = require("bcryptjs")

  

exports.postLogin = async (req, res, next) => {
 
  
  const userType = req.body.userType;
  if(userType === "client"){
    try{
       const {email ,password} = req.body;
    const bussniss = await User.findOne({email:email})
    if(!bussniss || bussniss.userType !== "client"){
      
      return res.status(404).json({ message: "he not signin" });
      
    }
    const doMatch = await bcryptjs.compare(password,bussniss.password);
   
    if(doMatch){
      req.session.user = bussniss;
      req.session.isLoggedIn = true;
      return req.session.save((err)=>{
        
        res.status(200).json({ message: "he is signin correctlly", data:bussniss });
      });
      } 
    return res.status(400).json({ message: "the password is not correct" });
    }catch(err){
      console.log(err)
    }
  } else if (userType === "firm"){
    try{
     const {email ,password} = req.body;
     const accountfirm = await User.findOne({email:email})
     if(!accountfirm || accountfirm.userType !== "firm"){
      return res.status(404).json({ message: "he not signin" });
    }
    const doMatch = await bcryptjs.compare(password,accountfirm.password);
    if(doMatch){
      req.session.user = accountfirm;
      req.session.isLoggedIn = true;
      return req.session.save((err)=>{
        console.log("signin correctlly")
        res.status(200).json({ message: "he is signin correctlly", data:accountfirm });
      });
      } 
    return res.status(400).json({ message: "the password is not correct" });
    }catch(err){
      console.log(err)
    }

    }else{
    try{
      const {email ,password} = req.body;
      const admin = await User.findOne({email:email})
      if(!admin ||admin.userType !== "admin" ){
        return res.status(404).json({ message: "the admin is not regester yet" });
      }
      const doMatch = await bcryptjs.compare(password,admin.password);
        
       
      if(doMatch){
        req.session.user = admin;
        req.session.isLoggedIn = true;
        return req.session.save((err)=>{
          res.status(200).json({ message: "the admin is signin correctlly",data:admin });
        });
        }
        return res.status(400).json({ message: "the password is not correct" });
    }catch(err){
      console.log(err)
    }
  }
    
  }



  

 


 


  exports.postSignup = async (req, res, next) => {

    const type = req.body.type;
    if(type === "client"){
      const {userName,number,email,password} = req.body; // same names as react
      try{
        const user = await User.findOne({email:email})
        if(user){
          //we need the confirmation message
          return res.status(404).json({ message: "User already exists. Redirect to login page." });
        }else{
          const hashedPassword = await bcryptjs.hash(password,12);

          const bussnissUser = new User({
            name:userName,
            phoneNumber:number,
            email:email,
            userType:type,
            password:hashedPassword,
            // the transaction should appear atomaticly
          })
          
          await bussnissUser.save();
          return res.status(200).json({ message: "Signup successful. Redirect to login page." });
        }
      }catch(err){
        console.log(err)
      }  
    }
    else{
      const {address,firmName,commercialRegister,certificationDetails,email,password} = req.body;
      try{
        const user = await User.findOne({email:email})
        //const user2 = await User.findOne({name:firmName})
        if(user ){
          //we need the confirmation message
          if(user)
           return res.status(404).json({ message: "User already exists. Redirect to login page." });
          else{
            return res.status(404).json({ message: "Firm name is already taken." });
          } 
      }else{
        const hashedPassword = await bcryptjs.hash(password,12);
  
        const accountingFirm = new AccountingFirm({
          firmName:firmName,
          certificationDetails:certificationDetails,
          address:address,
          commercialRegister:commercialRegister
        })
  
        await accountingFirm.save();

        const AF= accountingFirm;
  
        const accountingFirmUser = new User({
          name:firmName,
          email:email,
          userType:type,
          password:hashedPassword,
          accountingFirm:AF._id
          // the transaction should appear atomaticly
        })
        
        await accountingFirmUser.save();
        return res.status(200).json({ message: "Signup successful. Redirect to login page." });
      }
    }catch(err){
    console.log(err)
  }  
  }
  }; 
  
  
  
  exports.postLogout =  (req, res, next) => {//console.log("here we are in logout !@");
    req.session.destroy(() =>{
      return res.status(200).json({ message: "logout Success !!!!" });
})
  };



