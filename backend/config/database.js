const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

let sequelize;

/**
 * Database Configuration
 * 
 * PRODUCTION (MySQL):
 *   Set DB_HOST, DB_NAME, DB_USER, DB_PASSWORD, DB_PORT environment variables.
 *   The backend will automatically switch to MySQL when DB_HOST is set.
 * 
 * LOCAL DEVELOPMENT (SQLite):
 *   If DB_HOST is NOT set, it falls back to SQLite stored at backend/data/clms.db
 */

const isProduction = !!process.env.DB_HOST;

if (isProduction) {
  // ─── PRODUCTION: MySQL Cloud Database ───────────────────────────────────────
  sequelize = new Sequelize(
    process.env.DB_NAME || 'clms_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10) || 3306,
      dialect: 'mysql',
      dialectModule: require('mysql2'),
      logging: false,
      pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
      define: {
        timestamps: true,
        underscored: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
      },
    }
  );
} else {
  // ─── LOCAL DEVELOPMENT: SQLite ──────────────────────────────────────────────
  const dbPath = path.join(__dirname, '..', 'data', 'clms.db');
  const dbDir = path.dirname(dbPath);

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  });
}

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    const mode = isProduction ? 'MySQL' : 'SQLite';
    console.log(`✅ ${mode} Database connected successfully`);

    if (!isProduction) {
      const dbPath = path.join(__dirname, '..', 'data', 'clms.db');
      console.log(`📁 Database file: ${dbPath}`);
    } else {
      console.log(`🌐 Host: ${process.env.DB_HOST}`);
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };