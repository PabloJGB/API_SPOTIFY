module.exports = {
  HOST: "ep-wandering-firefly-aemf5ehf-pooler.c-2.us-east-2.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_5p3EiBbPfqoS",
  DB: "Spotify",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};