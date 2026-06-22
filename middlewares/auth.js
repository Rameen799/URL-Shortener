const { getUser } = require("../service/auth.js");

function checkForAuthenticaton(req, res, next) {
  const authorizationHeaderValue = req.Headers["authorization"];
  req.user = null;

  if(
    !authorizationHeaderValue ||
    !authorizationHeaderValue.startsWith("Bearer")
  )

  return next();

  const token = authorizationHeaderValue.split("Bearer ")[1];
  const user = getUser(token);

  req.user = user;
  return next();
}

//Admin, Normal User:
function restrictTo(roles =[]) {
  return function(req, res, next) {
    if(!req.user) return res.redirect("/login");

    if(!roles.includes(req.user.role));
  }
}


module.exports = {
  checkForAuthenticaton,
};
