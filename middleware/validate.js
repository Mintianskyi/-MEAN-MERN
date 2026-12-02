export const validateProduct = (req, res, next) => {
  const { name, price } = req.body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res
      .status(400)
      .json({ message: "Invalid product name. Minimum 2 characters required." });
  }

  const numericPrice = typeof price === "string" && price.trim() !== "" ? Number(price) : price;

  if (
    numericPrice === undefined ||
    numericPrice === null ||
    typeof numericPrice !== "number" ||
    Number.isNaN(numericPrice) ||
    numericPrice < 0
  ) {
    return res.status(400).json({ message: "Invalid product price." });
  }

  req.body.price = numericPrice;
  next();
};