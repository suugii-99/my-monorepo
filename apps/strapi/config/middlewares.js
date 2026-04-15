module.exports = ({ env }) => ({
  settings: {
    cors: {
      enabled: true,
      origin: ['http://localhost:3000', 'http://localhost:8081', 'http://192.168.1.100:8081', '*'],
    },
  },
});
