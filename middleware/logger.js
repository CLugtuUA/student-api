function logger(req, res, next) {
    console.log(`${req.method} request to ${req.url}`);
    next(); // Moves to the next middleware or route
}

module.exports = logger;