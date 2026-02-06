let orders = [];

exports.createOrder = (req, res) => {
  orders.push(req.body);
  res.json({ message: "Order placed" });
};