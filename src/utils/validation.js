const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("First Name and Last Name are required");
  } else if (!validator.isEmail(email)) {
    throw new Error("Invalid Email Address");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Password must be strong password,");
  }
};

const validateProfileEdit = (req) => {
  const allowedEditFields = ["firstName", "lastName","about"];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field),
  );

  return isEditAllowed;
};

module.exports = { validateSignUpData , validateProfileEdit };
