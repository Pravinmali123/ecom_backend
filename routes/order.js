const express = require("express");
const router = express.Router();

const order = require("../controller/order");

router.get("/", order.getorder);
router.post("/postorder", order.postorder);
router.delete("/deleteorder/:id", order.deleteorder);
router.patch("/editorder/:id", order.editorder);

module.exports = router;