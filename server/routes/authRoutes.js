const router = require("express").Router();

router.post("/signup", require("../controllers/signup"));
router.post("/login", require("../controllers/login"));
router.post("/logout", require("../controllers/logout"));
router.get("/me", require("../middleware/protect"), (req, res) => {
    res.json({ success: true, user: req.user });
});

module.exports = router;