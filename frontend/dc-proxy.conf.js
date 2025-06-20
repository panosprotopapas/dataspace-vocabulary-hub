module.exports = {
  "/api/**": {
    target: "http://backend-dev:80",
    changeOrigin: true,
    secure: false,
    logLevel: "debug",
  },
};
