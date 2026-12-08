// utils/cookieOptions.js

// Shared options for the login cookie, so login and logout always match.
// Local development: frontend and backend are both on localhost, so 'strict' works.
// Production: Vercel (frontend) and Render (backend) are different sites, so the
// browser only sends the cookie if sameSite is 'none' and secure is true.
const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'strict',
  };
};

module.exports = getCookieOptions;