const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized: Invalid or expired token',
          errorCode: 'AUTH_TOKEN_EXPIRED'
        });
      }

      req.user = decoded;
      next();
    });
  } else {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Token is missing',
      errorCode: 'UNAUTHORIZED'
    });
  }
};

const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
        errorCode: 'UNAUTHORIZED'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: Access denied',
        errorCode: 'FORBIDDEN'
      });
    }

    next();
  };
};

module.exports = {
  authenticateJWT,
  authorizeRole,
  JWT_SECRET
};
