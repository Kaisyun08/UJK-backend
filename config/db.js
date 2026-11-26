require('dotenv').config();

const mysql = require('mysql2/promise');

const dbUrl = process.env.DATABASE_URL || '';
if(!dbUrl) {
    throw new Error('Waduh, DATABASE_URL nya blm di set di file .env mas!');
}

const url = new URL(dbUrl);

const pool = mysql.createPool ({
    host : url.hostname,
    user : url.username,
    password : url.password,
    database : url.pathname.replace(/^\//,''),
    port : url.port ? Number(url.PORT) : 3306,
    dateStrings : true,
    waitForConnections : true,
    connectionLimit : 10,
    queueLimit : 0
});

module.exports = pool;