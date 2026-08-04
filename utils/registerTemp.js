
module.exports = function registerMessage(user, otp) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Email Verification</title>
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
🛍️ NexCart
</h1>
</td>
</tr>

<!-- Content -->
<tr>
<td style="padding:40px;">

<h2 style="margin-top:0;color:#18181b;">
Welcome, ${user.name}! 👋
</h2>

<p style="font-size:16px;color:#52525b;line-height:1.7;">
Thank you for creating an account with <strong>NexCart Store</strong>.
To complete your registration, please verify your email address using the OTP below.
</p>

<!-- OTP -->
<div style="
margin:35px 0;
padding:20px;
text-align:center;
background:#f4f4f5;
border:2px dashed #3b82f6;
border-radius:10px;
">

<p style="
margin:0;
font-size:14px;
color:#71717a;
letter-spacing:2px;
">
YOUR VERIFICATION CODE
</p>

<h1 style="
margin:10px 0 0;
font-size:42px;
letter-spacing:8px;
color:#2563eb;
font-weight:bold;
">
${otp}
</h1>

</div>

<p style="font-size:15px;color:#52525b;">
⏳ <strong>This OTP is valid for 10 minutes.</strong>
</p>

<hr style="border:none;border-top:1px solid #e4e4e7;margin:30px 0;">

<p style="font-size:15px;color:#52525b;">
<strong>Security Tips</strong>
</p>

<ul style="color:#52525b;font-size:15px;line-height:1.8;padding-left:20px;">
<li>Never share your OTP with anyone.</li>
<li>NexCart Store will never ask for your OTP.</li>
<li>If you didn't request this email, simply ignore it.</li>
</ul>

<p style="margin-top:35px;font-size:15px;color:#52525b;">
We're excited to have you with us and hope you enjoy shopping at NexCart Store.
</p>

<p style="margin-top:35px;color:#18181b;">
Best Regards,<br>
<strong>NexCart Team</strong>
</p>

</td>
</tr>

<!-- Footer -->
<tr>
<td align="center" style="padding:25px;background:#fafafa;border-top:1px solid #e5e7eb;">

<p style="margin:0;font-size:13px;color:#71717a;">
© 2026 NexCart Store. All rights reserved.
</p>

<p style="margin-top:8px;font-size:12px;color:#a1a1aa;">
This is an automated email. Please do not reply.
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

