
// ==========================================
// UTILS/WRAPASYNC.JS (No changes)
// ==========================================
module.exports = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};