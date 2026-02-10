module.exports = {
  success: (data) => ({ status: true, data }),
  error: (message, error) => ({ status: false, message, error })
};
