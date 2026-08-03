const { z } = require("zod");

module.exports = userSchema = z.object({
    name : z
      .string()
      .trim()
      .min(3, "Name must be at least # characters")
      .max(30, "Name cannot excced 50 characters"),

    email : z
      .email("Invalid email address")
      .transform((email) => email.toLowerCase()),

    password : z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/,"Must conatin one uppercase letter")
      .regex(/[a-z]/,"Must conatin one lowercase letter")
      .regex(/[0-9]/,"Must conatin one number")
      .regex(/[^A-Za-z0-9]/,"Must conatin one special character"),
    
    
})