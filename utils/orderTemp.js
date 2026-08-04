
module.exports = function orderConfirmationMessage(user, order) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Order Confirmation</title>
</head>

<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.08);">

<!-- Header -->
<tr>
<td align="center" style="background:#18181b;padding:30px;">
<h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:bold;">
🛍️ NexCart Store
</h1>

<p style="margin-top:10px;color:#d4d4d8;font-size:15px;">
Order Confirmed 🎉
</p>
</td>
</tr>

<!-- Content -->
<tr>
<td style="padding:40px;">

<h2 style="margin-top:0;color:#18181b;">
Hello, ${user.name} 👋
</h2>

<p style="font-size:16px;color:#52525b;line-height:1.7;">
Thank you for shopping with <strong>NexCart Store</strong>. Your order has been
placed successfully and is now being processed.
</p>

<!-- Order Summary -->
<table width="100%" cellpadding="12" cellspacing="0"
style="margin:30px 0;border:1px solid #e5e7eb;border-radius:8px;">

<tr style="background:#f9fafb;">
<td><strong>Order ID</strong></td>
<td>${order._id}</td>
</tr>

<tr>
<td><strong>Total Amount</strong></td>
<td><strong style="color:#2563eb;">₹${order.totalAmount}</strong></td>
</tr>

<tr style="background:#f9fafb;">
<td><strong>Payment ID</strong></td>
<td>${order.paymentId || "N/A"}</td>
</tr>

<tr>
<td><strong>Order Status</strong></td>
<td>
<span style="
display:inline-block;
padding:6px 14px;
background:#dcfce7;
color:#166534;
border-radius:20px;
font-size:13px;
font-weight:bold;">
${order.status}
</span>
</td>
</tr>

</table>

<!-- Shipping Address -->
<h3 style="margin-bottom:15px;color:#18181b;">
📦 Shipping Address
</h3>

<div style="
background:#f9fafb;
padding:20px;
border-radius:8px;
border:1px solid #e5e7eb;
line-height:1.8;
color:#52525b;
">

<strong>${order.address.fullName}</strong><br>

${order.address.street}<br>

${order.address.city}, ${order.address.state} - ${order.address.postalCode}<br>

${order.address.country}

</div>

<!-- Next Steps -->
<div style="
margin-top:30px;
padding:20px;
background:#eff6ff;
border-left:4px solid #2563eb;
border-radius:8px;
">

<p style="margin:0;color:#1e3a8a;font-size:15px;">
<strong>What's Next?</strong>
</p>

<p style="margin-top:10px;color:#1e40af;font-size:14px;line-height:1.7;">
We'll prepare your order for shipment and send you another email
with tracking details once it has been dispatched.
</p>

</div>

<p style="margin-top:35px;font-size:15px;color:#52525b;">
Thank you for choosing <strong>NexCart Store</strong>. We appreciate your trust
and look forward to serving you again.
</p>

<p style="margin-top:35px;color:#18181b;">
Best Regards,<br>
<strong>NexCart Store Team</strong>
</p>

</td>
</tr>

<!-- Footer -->
<tr>
<td align="center" style="padding:25px;background:#fafafa;border-top:1px solid #e5e7eb;">

<p style="margin:0;font-size:13px;color:#71717a;">
© 2026 NexCart Store. All Rights Reserved.
</p>

<p style="margin-top:8px;font-size:12px;color:#a1a1aa;">
This is an automated email. Please do not reply to this message.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};

