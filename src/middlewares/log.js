function logMiddleware(req, res, next) {
  console.log(` Davi trampo: ${req.method} ${req.url} --- ${new Date().toLocaleString()}`);

  next();
}

module.exports = {
  logMiddleware,
};
