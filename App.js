const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');
const dotEnv = require('dotenv');
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
dotEnv.config();

app.use(express.json());

const sendEmail = async () => {     // to, subject => summarizes the email, html => body_of_email
    
    try {
        // Create a transporter ( Transporter is Like a mailman which will deliver the mail )
        const transporter = nodemailer.createTransport({
            host : process.env.MAIL_HOST,
            port : process.env.MAIL_PORT,
            auth : {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            }
        })

        const info = await transporter.sendMail({
            from: process.env.MAIL_USER,
            to : process.env.MAIL_TO,
            subject : "Test Email",
            html: "<h1>Test Email</h1>"
        })

        // return info;
        console.log(info.messageId);
        console.log(info.messageTime);

    } catch (error) {
        console.log(error);
        console.log(error.message);
    }
}

sendEmail();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});