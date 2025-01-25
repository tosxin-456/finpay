const { sendEmail } = require("./MailController");

const sendOtpEmail = async (email, otp, firstName, subject, type) => {
    const emailMessage =
        type === "forgotPassword"
            ? "We have received your request to reset your password. Please find the OTP below:"
            : "We have received your request to verify your new account. Please find the OTP below:";

    const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${subject}</title>

            <!-- Link to Montserrat font -->
            <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600&display=swap" rel="stylesheet">

            <style>
                body {
                    font-family: 'Montserrat', sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: #f7f7f7;
                    color: #333;
                }

                h4 {
                    font-size: 28px;
                    font-weight: 600;
                    text-align: center;
                    color: #193FAE;
                    margin-top: 20px;
                }

                p {
                    text-align: center;
                    font-size: 16px;
                    margin: 10px 0;
                    line-height: 1.6;
                }

                .container {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    margin-top: 20px;
                }

                .otp {
                    background-color: #193FAE;
                    font-size: 36px;
                    padding: 20px 40px;
                    border-radius: 10px;
                    color: white;
                    font-weight: 600;
                    letter-spacing: 2px;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                    margin: auto;
                    max-width: 250px;
                }

                .footer {
                    text-align: center;
                    margin-top: 30px;
                    font-size: 14px;
                    color: #777;
                }

                .footer a {
                    color: #193FAE;
                    text-decoration: none;
                }

                .footer p {
                    margin-top: 10px;
                }

                .button {
                    background-color: #193FAE;
                    color: white;
                    padding: 12px 20px;
                    border-radius: 5px;
                    text-align: center;
                    display: inline-block;
                    text-decoration: none;
                    font-size: 16px;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div>
                <h4>Hi ${firstName},</h4>
                <p>${emailMessage}</p>
                <div class="container">
                    <div class="otp">
                        ${otp}
                    </div>
                </div>
                <p>This OTP is valid for <b>7 minutes</b> and can be used to complete the process. Please enter this code on the verification page to proceed.</p>
                <p>If you did not request this OTP, please disregard this email and contact our support team immediately.</p>

                <div class="footer">
                    <p>Thank you for using our services.<br>Best regards,<br>teeChaa</p>
                    <p><a href="#">Contact Support</a></p>
                </div>
            </div>
        </body>
        </html>
    `;

    const emailData = {
        to: email,
        subject: subject,
        html: html,
    };

    try {
        // Send the email using your email-sending function
        await sendEmail({ body: emailData });
        console.log(`OTP email sent to ${email}`);
    } catch (error) {
        console.error(`Failed to send OTP email to ${email}:`, error);
        throw new Error("Failed to send OTP email.");
    }
};


module.exports =  {
    sendOtpEmail
}