const { z } = require("zod");

module.exports = productSchema = z.object({
    name :z
      .string()
      .min(3, "Product name is require"),

    description : z 
      .string()
      .min(10),
 
    category : z
      .string()
      .min(1),

    price : z
      .coerce
      .number()
      .positive(),

    stock : z 
      .coerce
      .number()
      .min(0),
});