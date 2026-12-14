import { MongoClient } from "mongodb";

const uri = process.env.Mongo_URI;
if (!uri) throw new Error("Mongo_URI is not configured");

const donors = [
  ["Aarav Negi", "A+", "Dehradun", "9897000001"],
  ["Ananya Joshi", "A-", "Haridwar", "9897000002"],
  ["Vikram Rawat", "B+", "Rishikesh", "9897000003"],
  ["Neha Bhatt", "B-", "Haldwani", "9897000004"],
  ["Kabir Singh", "AB+", "Nainital", "9897000005"],
  ["Ishita Pant", "AB-", "Roorkee", "9897000006"],
  ["Rohan Bisht", "O+", "Almora", "9897000007"],
  ["Meera Chauhan", "O-", "Pauri", "9897000008"],
];

const client = new MongoClient(uri);
try {
  await client.connect();
  const db = client.db("bloodbank");
  const collection = db.collection("donors");

  for (const [fullName, bloodGroup, city, mobileNumber] of donors) {
    await collection.updateOne(
      { mobileNumber },
      {
        $set: {
          fullName,
          bloodGroup,
          mobileNumber,
          alternateNumber: "",
          email: `${fullName.toLowerCase().replaceAll(" ", ".")}@example.com`,
          address: `Test address, ${city}, Uttarakhand`,
          city,
          state: "Uttarakhand",
          pincode: "249401",
          dateOfBirth: "1998-01-15",
          consent: true,
          status: "APPROVED",
          updatedAt: new Date(),
        },
        $setOnInsert: { createdAt: new Date() },
      },
      { upsert: true },
    );
  }

  console.log(`Seeded ${donors.length} approved Uttarakhand test donors.`);
} finally {
  await client.close();
}
