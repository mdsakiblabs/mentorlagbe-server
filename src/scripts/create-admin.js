import "dotenv/config";
import { connectDB, getDB, client } from "../config/db.js";

const ADMIN_EMAIL = "mentorlagbe.admin@gmail.com";

const createAdmin = async () => {
  try {
    await connectDB();

    const usersCollection = getDB().collection("users");

    const user = await usersCollection.findOne({
      email: ADMIN_EMAIL,
    });

    if (!user) {
      throw new Error(`User not found: ${ADMIN_EMAIL}`);
    }

    await usersCollection.updateOne(
      { _id: user._id },
      {
        $set: {
          role: "admin",
          updatedAt: new Date(),
        },
      },
    );

    console.log(`Admin role assigned successfully to ${ADMIN_EMAIL}`);
  } catch (error) {
    console.error("Failed to create admin:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
};

createAdmin();
