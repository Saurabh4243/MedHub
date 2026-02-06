let medicines = [
  { id: 1, name: "Paracetamol", price: 30 },
  { id: 2, name: "Cetirizine", price: 25 }
];

exports.getMedicines = (req, res) => {
  res.json(medicines);
};

exports.addMedicine = (req, res) => {
  medicines.push(req.body);
  res.json({ message: "Medicine added" });
};