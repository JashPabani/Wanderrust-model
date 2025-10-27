
// ==========================================
// ROUTES/LISTING.JS
// ==========================================
const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const { isLoggedIn, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require('multer');
const { storage } = require('../cloudinary');
const upload = multer({ storage });

router.route("/")
    .get(wrapasync(listingController.index))
    .post(isLoggedIn, upload.single('image'), wrapasync(listingController.createListing));

router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
    .get(wrapasync(listingController.showListing))
    .put(isLoggedIn, isOwner, upload.single('image'), wrapasync(listingController.updateListing))
    .delete(isLoggedIn, isOwner, wrapasync(listingController.deleteListing));

router.get("/:id/edit", isLoggedIn, isOwner, wrapasync(listingController.renderEditForm));

module.exports = router;
