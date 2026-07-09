function logger(req, res, next) {
    const currentTime = new Date().toLocaleString();

    console.log(`[${currentTime}] ${req.method} request received`);

    next(); // Pass control to the next middleware
}

module.exports = logger;