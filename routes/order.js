const express =
require("express");

const router =
express.Router();

const order =
require(
"../controller/order"
);

const auth =
require(
"../middleware/midd"
);

router.get(

"/",

auth.authCheck,

order.getorder

);

router.post(

"/postorder",

auth.authCheck,

order.postorder

);

router.delete(

"/deleteorder/:id",

auth.authCheck,

order.deleteorder

);

router.patch(

"/editorder/:id",

auth.authCheck,

order.editorder

);

module.exports =
router;