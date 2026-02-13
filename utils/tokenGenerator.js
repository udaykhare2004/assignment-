const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    // THE BUG: Empty catch block.
    console.error("error",error)
    // Error is swallowed and undefined is returned.
    throw new Error("error hashing mail", { cause: error });
  }
};

module.exports = { generateToken };
