const mongoose = require("mongoose");
require("dotenv").config();

const run = async () => {
  console.log("🔗 Connecting to MongoDB...");
  await mongoose.connect(process.env.MONGO_URI);

  const db = mongoose.connection.db;
  const coll = db.collection("collaborations");

  console.log("📁 Dropping old indexes...");
  try {
    await coll.dropIndexes();
    console.log("✅ Old indexes dropped.");
  } catch (e) {
    console.log("ℹ️ No old indexes found.");
  }

  console.log("📊 Creating correct unique index (requester + receiver)...");
  await coll.createIndex({ requester: 1, receiver: 1 }, { unique: true });
  console.log("✅ New unique index created.");

  console.log("🧹 Removing bad documents (collaborator: null)...");
  const result = await coll.deleteMany({ collaborator: null });
  console.log(`✅ Removed ${result.deletedCount} bad records.`);

  console.log("🎉 Done! Your collaboration schema is now clean ✅");
  process.exit();
};

run().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
