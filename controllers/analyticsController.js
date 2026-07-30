const order = require("../model/order");
const product = require("../model/product");
const User = require("../model/User");

const getAdminStats = async (req, res) => {
  try {
    const orders = await order.find();

    // dashboardStats
    const dashboardStats = {
      totalUsers: await User.countDocuments(),
      totalOrders: await order.countDocuments(),
      totalProducts: await product.countDocuments(),
      totalRevenueData: orders.reduce(
        (acc, order) => acc + order.totalAmount,
        0,
      ),
    };

    //orderStats
    const orderStats = {
      totalPendingOrder: await order.countDocuments({ status: "Pending" }),
      totalShippedOrder: await order.countDocuments({ status: "Shipped" }),
      totalDeliveredOrder: await order.countDocuments({ status: "Delivered" }),
      totalCancelledOrder: await order.countDocuments({ status: "Cancelled" }),
    };

    res.status(200).json({
      success: true,
      orderStats,
      dashboardStats,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getAdminStats,
};
