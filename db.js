const { MongoClient } = require("mongodb");

let db;

const connectToDB = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();

    db = client.db("urbanclone"); // You can change this DB name if needed
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

const getDB = () => db;

module.exports = {
  connectToDB,
  getDB
};
