
// ==========================================
// ROUTES/USER.JS
// ==========================================
const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");

router.get("/signup", userController.signupUser);
router.post("/signup", wrapasync(userController.postsignUser));
router.get("/login", userController.login);
router.post("/login", saveRedirectUrl, passport.authenticate("local", { 
    failureRedirect: "/login", 
    failureFlash: true 
}), userController.postlogin);
router.get("/logout", userController.logout);

module.exports = router;