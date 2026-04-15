module.exports = ({ env }) => ({
  url: env('STRAPI_ADMIN_URL', 'http://localhost:1337/admin'),
});
