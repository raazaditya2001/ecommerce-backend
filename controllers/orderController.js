const Order = require("../model/order");
const sendMail = require("../utils/sendMail");
const message = require("../utils/orderTemp");

//user
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body;

    const order = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
      address,
      paymentId,
    });

    // Send response immediately
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

    // Send email in background
    const html = message(req.user, order);
    const subject = "Order Successfully Placed";

    sendMail(req.user.email, subject, html)
      .then(() => console.log("Order email sent"))
      .catch((err) => console.error("Email failed:", err));

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getMyOrders = async (req, res) => {
  try {

    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name imageUrl price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price imageUrl")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    console.log(error);
  }
};


const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    console.log(status);

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrders,
  updateOrderStatus
};