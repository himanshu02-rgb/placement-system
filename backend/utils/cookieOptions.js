// utils/cookieOptions.js

// Shared options for the login cookie, so login and logout always match.
// The browser sees the frontend and the API as one site (the Vercel site forwards /api),
// so 'lax' is enough in production.
const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
  };
};

module.exports = getCookieOptions;