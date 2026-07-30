const nodemailer = require('nodemailer');

module.exports =  sendEmail = async ( to , text , subject = "Registration Alert, Verify your email") =>{
    try{
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth:{
                user : process.env.EMAIL_USERNAME,
                pass: process.env.EMAIL_PASS,
            }
        });

        const mailOptions = {
            from : process.env.EMAIL_USERNAME,
            to,
            subject,
            text,
        };
        await transporter.sendMail(mailOptions);

    }catch(error){
        console.log(error.message);
    }
} 