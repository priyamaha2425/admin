
require('dotenv').config();

const migrations = {
    directory: './database/migrations',
    tableName: 'knex_migrations'
};

module.exports = {
    // Local XAMPP MySQL
    development: {
        client: 'mysql2',
        connection: {
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: Number(process.env.DB_PORT) || 3306
        },
        migrations
    },

    // Production TiDB Cloud
    production: {
        client: 'mysql2',
        connection: {
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: Number(process.env.DB_PORT) || 4000,
            ssl: {
                minVersion: 'TLSv1.2',
                rejectUnauthorized: true
            }
        },
        pool: {
            min: 0,
            max: 10
        },
        migrations
    }
};
