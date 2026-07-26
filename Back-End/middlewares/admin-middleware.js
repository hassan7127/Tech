const adminMiddleware = (req, res, next) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: "Admin access only" });
    }
    next();
  } catch (error) {
    console.log(error);
  }
};

module.exports = adminMiddleware;
