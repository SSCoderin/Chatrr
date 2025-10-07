import jwt from "jsonwebtoken";

export const GenerateToken = (userid) => {
  const token = jwt.sign({ userid }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
 

  return token;
};
