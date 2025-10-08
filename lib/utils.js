import jwt from "jsonwebtoken";

export const GenerateToken = (userid) => {
  const token = jwt.sign({id: userid }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
 

  return token;
};
