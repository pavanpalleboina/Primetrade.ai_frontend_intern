const { body } = require('express-validator');

exports.signupValidator = [
  body('name').isLength({ min: 10, max: 60 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8, max: 16 }).matches(/[A-Z]/).matches(/[!@#$%^&*]/),
  body('address').isLength({ max: 400 }),
];
