const order = require("../model/order");

// GET + SEARCH ORDERS
exports.getorder = async (req, res) => {
  try {
    const search = req.query.search || "";

    let data;

    if (search) {
      data = await order.find({
        $or: [
          {
            payment_id: {
              $regex: search,
              $options: "i",
            },
          },
          {
            name: {
              $regex: search,
              $options: "i",
            },
          },
          {
            email: {
              $regex: search,
              $options: "i",
            },
          },
          {
            "products.product_name": {
              $regex: search,
              $options: "i",
            },
          },
        ],
      });
    } else {
      data = await order.find();
    }

    res.status(200).json({
      status: "success",
      message: "Orders fetched successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// POST ORDER
exports.postorder = async (req, res) => {
  try {
    const data = await order.create(req.body);

    res.status(201).json({
      status: "success",
      message: "Order posted successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// DELETE ORDER
exports.deleteorder = async (req, res) => {
  try {
    const data = await order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Order deleted successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

// UPDATE ORDER
exports.editorder = async (req, res) => {
  try {
    const data = await order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      status: "success",
      message: "Order updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};