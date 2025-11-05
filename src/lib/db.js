// import pkg from "pg";
// const { Pool } = pkg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// export async function createTable() {
//   await pool.query(`
//     CREATE TABLE IF NOT EXISTS repositories (
//       id SERIAL PRIMARY KEY,
//       name TEXT,
//       owner TEXT,
//       stars INT,
//       updated_at TIMESTAMP DEFAULT NOW()
//     );
//   `);
// }

// export async function insertRepo(repo) {
//   const { name, owner, stars } = repo;
//   await pool.query(
//     `INSERT INTO repositories (name, owner, stars)
//      VALUES ($1, $2, $3)
//      ON CONFLICT (name, owner) DO UPDATE SET stars = EXCLUDED.stars, updated_at = NOW()`,
//     [name, owner, stars]
//   );
// }

// export default pool;

// import pkg from "pg";
// const { Pool } = pkg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// export async function createTable() {
//   await pool.query(`
//     CREATE TABLE IF NOT EXISTS repos (
//       id SERIAL PRIMARY KEY,
//       name TEXT,
//       owner TEXT,
//       stars INT,
//       updated_at TIMESTAMP DEFAULT NOW(),
//       UNIQUE (name, owner)
//     );
//   `);
// }

// export async function insertRepo(repo) {
//   const { name, owner, stars } = repo;
//   await pool.query(
//     `INSERT INTO repos (name, owner, stars)
//      VALUES ($1, $2, $3)
//      ON CONFLICT (name, owner)
//      DO UPDATE SET stars = EXCLUDED.stars, updated_at = NOW()`,
//     [name, owner, stars]
//   );
// }

// export default pool;

import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS repos (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      owner TEXT NOT NULL,
      stars INT,
      updated_at TIMESTAMP DEFAULT NOW(),
      UNIQUE (name, owner)
    );
  `);
}

export async function insertRepo(repo) {
  const { name, owner, stars } = repo;
  await pool.query(
    `INSERT INTO repos (name, owner, stars)
     VALUES ($1, $2, $3)
     ON CONFLICT (name, owner)
     DO UPDATE SET stars = EXCLUDED.stars, updated_at = NOW()`,
    [name, owner, stars]
  );
}

export default pool;
