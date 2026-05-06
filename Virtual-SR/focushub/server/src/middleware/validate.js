const { validationResult } = require('express-validator');

// Runs express-validator checks and returns 422 with field errors if any fail
// SECURITY-05: input validation on all API parameters
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

module.exports = { validate };
