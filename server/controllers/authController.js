let users = [];

exports.register = (req, res) => {
  users.push(req.body);
  res.json({ message: "User registered" });
};

exports.login = (req, res) => {
  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ token: "dummy-token", user });
};