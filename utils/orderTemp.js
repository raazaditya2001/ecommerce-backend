module.exports = orderConfirmationMessage = (user, order) => `
Hello ${user.name},

Thank you for shopping with us!

Your order has been placed successfully.

Order ID: ${order._id}
Total Amount: ₹${order.totalAmount}
Payment ID: ${order.paymentId || "N/A"}
Status: ${order.status}

Shipping Address:
${order.address.fullName}
${order.address.street}
${order.address.city}, ${order.address.state} - ${order.address.postalCode}
${order.address.country}

We'll notify you once your order has been shipped.

Thank you for choosing us!

Best Regards,
Your Store Team
`;