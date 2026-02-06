const router = require("express").Router();
const { getMedicines, addMedicine } = require("../controllers/medicineController");

router.get("/", getMedicines);
router.post("/", addMedicine);

module.exports = router;