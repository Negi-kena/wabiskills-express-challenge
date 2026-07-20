// 7. Middleware 
// Create middleware that logs:
//  Request Method 
//  Request URL 
// for every incoming request.

const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

module.exports = logger;