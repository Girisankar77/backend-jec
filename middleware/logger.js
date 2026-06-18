const logger = (req, res, next ) => {

    console.log(`${req.method} Request received`);
    next();
};

module.exports = logger;