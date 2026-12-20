const welcomeEmail = (name, loginUrl) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to My Bot</title>
</head>

<body style="margin:0; padding:0; background:#eef2ff; font-family:Arial,Helvetica,sans-serif;">

  <div style="padding:40px 15px;">

    <div style="
      max-width:550px;
      margin:0 auto;
      background:#ffffff;
      border-radius:18px;
      overflow:hidden;
      box-shadow:0 10px 35px rgba(37,99,235,0.10);
    ">

      <!-- Header -->
      <div style="
        padding:35px 25px;
        text-align:center;
        background:linear-gradient(135deg,#eff6ff,#e0e7ff);
      ">
        <h1 style="
          margin:0;
          font-size:34px;
          font-weight:800;
          color:#1e293b;
        ">
          My <span style="color:#2563eb;">Bot</span>
        </h1>

        <p style="
          margin:10px 0 0;
          color:#64748b;
          font-size:14px;
        ">
          Your AI assistant is ready!
        </p>
      </div>

      <!-- Content -->
      <div style="padding:35px 30px;">

        <h2 style="
          margin:0 0 20px;
          color:#111827;
          font-size:26px;
        ">
          Welcome, ${name}! 🎉
        </h2>

        <p style="
          color:#4b5563;
          font-size:15px;
          line-height:1.8;
          margin-bottom:15px;
        ">
          Your My Bot account has been successfully created.
          We're excited to have you on board!
        </p>

        <p style="
          color:#4b5563;
          font-size:15px;
          line-height:1.8;
          margin-bottom:30px;
        ">
          Start chatting with your AI assistant and explore
          everything My Bot has to offer.
        </p>

        <!-- CTA -->
        <div style="text-align:center; margin:35px 0;">

          <a href="${loginUrl}"
             style="
               display:inline-block;
               background:#2563eb;
               color:#ffffff;
               padding:15px 30px;
               border-radius:9px;
               text-decoration:none;
               font-size:16px;
               font-weight:bold;
             ">
            Start Chatting &rarr;
          </a>

        </div>

        <p style="
          color:#64748b;
          font-size:14px;
          line-height:1.7;
          margin-top:35px;
        ">
          Best regards,<br>
          <strong style="color:#1e293b;">My Bot</strong>
        </p>

      </div>

      <!-- Footer -->
      <div style="
        border-top:1px solid #e5e7eb;
        padding:22px;
        text-align:center;
        background:#fafbff;
      ">

        <p style="
          margin:0;
          color:#94a3b8;
          font-size:12px;
        ">
          &copy; 2026 My Bot. All rights reserved.
        </p>

      </div>

    </div>

  </div>

</body>
</html>
`;

export default welcomeEmail;
