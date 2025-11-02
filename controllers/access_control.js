const Service = require("../models/service");
const AccountingFirm = require("../models/accounting_firm");

exports.isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    console.log("User not authenticated im here");
    return res.status(401).json({ message: "Unauthorized: Please log in." });
  }
  next();
};

exports.isAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.userType !== "admin") {
    return res
      .status(403)
      .json({ message: "Forbidden: Admin access required." });
  }
  next();
};

exports.isAccountingFirm = (req, res, next) => {
  if (!req.session.user || req.session.user.userType !== "firm") {
    return res
      .status(403)
      .json({ message: "Forbidden: Accounting firm access required." });
  }
  next();
};

exports.isClient = (req, res, next) => {
  if (!req.session.user || req.session.user.userType !== "client") {
    return res
      .status(403)
      .json({ message: "Forbidden: Client access required." });
  }
  next();
};

exports.isFirmOwner = async (req, res, next) => {
  const loggedInFirmId = req.session.user.accountingFirm;
  const requestedFirmId = req.body.AccountFirmId;

  if (loggedInFirmId.toString() !== requestedFirmId.toString()) {
    return res.status(403).json({
      message: "Access denied. You can only edit your own firm profile.",
    });
  }
  next();
};
//************************************* */

exports.isVerified = async (req, res, next) => {
  console.log("Checking if accounting firm is verified...");
  try {
    const firmId = req.session.user.accountingFirm;

    if (!firmId) {
      return res
        .status(404)
        .json({ message: "No accounting firm linked to this user." });
    }

    const firm = await AccountingFirm.findById(firmId);

    if (firm.status === "verified") {
      return next();
    }

    return res.status(403).json({
      message: "Access denied. Your accounting firm is not verified.",
    });
  } catch (error) {
    console.error("Error in isVerified middleware:", error);
    return res.status(500).json({ message: "Server error." });
  }
};
//deployed
