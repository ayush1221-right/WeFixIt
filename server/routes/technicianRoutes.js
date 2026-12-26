
const router = require("express").Router();

router.get("/", require("../controllers/getTechnicians"));

module.exports = router;
