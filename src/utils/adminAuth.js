const adminAuth = (req, res, next) => {
  const token = 'xy';
  const isAdminAuthorised = token === "xyz";
  if (isAdminAuthorised) {
    next();
  } else {
    res.status(401).send("Unautorised Admin!");
  }
};

module.exports = { adminAuth };
