
// ==========================================
// ROUTES/REVIEW.JS
// ==========================================
const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapasync = require("../utils/wrapasync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/review.js");

const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

router.post("/", isLoggedIn, validateReview, wrapasync(reviewController.reviewCreate));
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapasync(reviewController.deletereview));

module.exports = router;
