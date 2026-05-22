const sendEmail = require("../utils/sendEmail");

const link = `http://localhost:5000/api/auth/verify-email/${token}`;

await sendEmail(
  email,
  "Verify Your Album Sphere Account",
  `
  <!DOCTYPE html>
  <html>
    <body style="font-family: Arial, sans-serif;">
      <h2>Welcome to Album Sphere 🎉</h2>
      <p>Click the button below to verify your email:</p>

      <a href="${link}"
         style="
           display:inline-block;
           padding:12px 20px;
           background:#4f46e5;
           color:#ffffff;
           text-decoration:none;
           border-radius:6px;
           font-weight:bold;
         ">
        Verify Email
      </a>

      <p style="margin-top:20px;">
        If the button doesn’t work, copy & paste this link:
      </p>

      <p>${link}</p>
    </body>
  </html>
  `
);
