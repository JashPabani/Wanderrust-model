
// ==========================================
// UTILS/EXPRESSEERROR.JS (No changes)
// ==========================================
class ExpressError extends Error {
    constructor(statuscode, message) {
        super();
        this.statuscode = statuscode;
        this.message = message;
    }
}

module.exports = ExpressError;
