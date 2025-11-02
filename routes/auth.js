
const express = require('express');

const authController = require('../controllers/auth');

const router = express.Router();



router.post('/login', authController.postLogin);

router.post("/logout", authController.postLogout);

router.post("/signup",authController.postSignup);


router.post('/verify-cr', authController.verifyCR);
router.post('/verify-otp', authController.verifyOTPAndRegister);
router.post('/firm/send-otp', authController.sendFirmOTP);
router.post('/firm/complete-registration', authController.completeFirmRegistration);

module.exports = router;//dep
