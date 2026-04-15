module.exports = ({ env }) => ({
  connection: {
    client: 'better-sqlite3',
    connection: {
      filename: env('DATABASE_FILEPATH', './.tmp/data.db'),
    },
    useNullAsDefault: true,
  },
});
