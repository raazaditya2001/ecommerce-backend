module.exports = registerMessage = (user, otp) => `
Hello ${user.name},

Welcome to Your Store!

Thank you for registering with us.

To verify your email address, please use the One-Time Password (OTP) below:

━━━━━━━━━━━━━━━━━━━━
OTP: ${otp}
━━━━━━━━━━━━━━━━━━━━

This OTP is valid for the next 10 minutes.

If you did not create an account with us, please ignore this email.

Thank you for choosing Your Store!

Best Regards,
Your Store Team
`;