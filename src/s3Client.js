// s3Client.js
require("dotenv").config();
const { S3Client } = require("@aws-sdk/client-s3");

const s3Client = new S3Client({
    region: process.env.ORACLE_CLOUD_REGION,
    endpoint: process.env.ORACLE_CLOUD_ENDPOINT, // S3 compat da OCI
    forcePathStyle: true, // importante pra compatibilidade
    credentials: {
        accessKeyId: process.env.ORACLE_CLOUD_ACCESS_KEY,
        secretAccessKey: process.env.ORACLE_CLOUD_SECRET_KEY,
    },
});

module.exports = { s3Client };