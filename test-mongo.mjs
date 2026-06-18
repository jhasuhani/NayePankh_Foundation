import { MongoClient } from 'mongodb';
import fs from 'fs';

const envFile = fs.readFileSync('.env', 'utf-8');
const match = envFile.match(/MONGODB_URI=["']?([^"'\n]+)["']?/);

if (!match) {
  console.error("No MONGODB_URI found in .env");
  process.exit(1);
}

const uri = match[1];
console.log("Attempting to connect to:", uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')); // Hide credentials

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Successfully connected to MongoDB!");
    const dbs = await client.db().admin().listDatabases();
    console.log("Available databases:", dbs.databases.map(db => db.name).join(', '));
  } catch (error) {
    console.error("Failed to connect to MongoDB:");
    console.error(error);
  } finally {
    await client.close();
  }
}

run();
