const express = require("express");

const router = express.Router();

const cart1 =
require("../controller/cart");

const auth =
require("../middleware/midd");

router.get(
"/",
auth.authCheck,
cart1.getCart
);

router.post(
"/postcart",
auth.authCheck,
cart1.postcart
);

router.delete(
"/deletecart/:id",
auth.authCheck,
cart1.deletecart
);

router.patch(
"/updatecart/:id",
auth.authCheck,
cart1.updatecart
);

module.exports = router;