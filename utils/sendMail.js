const nodemailer = require('nodemailer');

module.exports =  sendEmail = async ( to , subject , html) =>{
    try{
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth:{
                user : process.env.EMAIL_USERNAME,
                pass: process.env.EMAIL_PASS,
            }
        });

        console.log(html);

        const mailOptions = {
            from : process.env.EMAIL_USERNAME,
            to,
            subject,
            html: html,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(info);
        

    }catch(error){
        console.log(error.message);
    }
} 