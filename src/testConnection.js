// src/testConnection.js
const {
    ListBucketsCommand,
    ListObjectsV2Command
} = require("@aws-sdk/client-s3");

const { s3Client } = require("./s3Client");

async function listBuckets() {
    const command = new ListBucketsCommand({});
    const response = await s3Client.send(command);
    return response.Buckets || [];
}

async function listObjects(bucketName) {
    const command = new ListObjectsV2Command({
        Bucket: bucketName,
        MaxKeys: 50,
    });

    const response = await s3Client.send(command);
    return response.Contents || [];
}

async function testConnection() {
    try {
        console.log("🔌 Testando conexão com o serviço S3 compatível da OCI...\n");

        const buckets = await listBuckets();

        if (buckets.length === 0) {
            console.log("⚠️ Nenhum bucket visível com essas credenciais.");
            return;
        }

        console.log("✅ Conexão estabelecida.");
        console.log("📂 Buckets encontrados:\n");

        for (const bucket of buckets) {
            console.log(`- 🪣 Bucket: ${bucket.Name}`);

            const objects = await listObjects(bucket.Name);

            if (objects.length === 0) {
                console.log("   ↳ (vazio)\n");
                continue;
            }

            console.log("   ↳ Objetos:");
            objects.forEach((obj) => {
                console.log(`     • ${obj.Key} (${obj.Size} bytes)`);
            });

            console.log("");
        }

    } catch (err) {
        console.error("❌ Erro ao conectar ou listar:");
        console.error(err);
    }
}

testConnection();