import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "carlos.martins@reckon.ai",
    pass: "vpnl wtii vjje umxp",
  },
});

app.post("/send-email", async (req, res) => {
  const {
    cabinetSummary,
    terminalProvider,
    terminalSupply,
    totalDoors,
    totalShelves,
    slots,
    idCodes = {},
    codeNames = {},
    contact = {},
  } = req.body;

  const idCodesHtml = Object.entries(idCodes)
    .map(([code, qty]) =>
      `<tr>
        <td style="padding:5px 0;font-weight:700;color:#0f172a;">${qty} x ${code}</td>
        <td style="padding:5px 0;color:#6b7280;padding-left:12px;">${codeNames[code] || ""}</td>
      </tr>`
    ).join("");

  const specsRows = [
    ["Dimension (H x W x D)", "1990 x 875 x 640 mm"],
    ["Recommended distance from wall", "150 mm"],
    ["Total depth for installation", "790 mm"],
    ["Gross weight", "128 kg"],
    ["Number of Shelves", "4"],
    ["Voltage and Frequency One Door", "220–240 V, 50 Hz"],
    ["Voltage and Frequency One Control Module", "220–240 V, 50 Hz"],
    ["Maximum power One Door", "770 W"],
    ["Maximum power One Control Module", "200 W"],
    ["Refrigerant Gas", "R-290"],
    ["Operating Temperature", "0 / +7°C"],
  ];

  const slotDetails = (slots || [])
    .map((s, i) =>
      s.active
        ? `<tr><td style="padding:4px 8px;color:#6b7280;">Slot ${i + 1}</td><td style="padding:4px 8px;font-weight:600;">${s.type} — Handle ${s.handlePosition}</td></tr>`
        : `<tr><td style="padding:4px 8px;color:#6b7280;">Slot ${i + 1}</td><td style="padding:4px 8px;color:#9ca3af;">Inactive</td></tr>`
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tailored Request</title>
</head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:40px 0;">
    <tr><td align="center">
      <table width="640" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:4px;overflow:hidden;">

        <!-- Header -->
        <tr>
          <td style="background:#0f172a;padding:32px 40px;text-align:center;">
            <p style="margin:0;color:#94a3b8;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">Reckon Vending</p>
            <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;">Tailored Request</h1>
            <p style="margin:8px 0 0;color:#94a3b8;font-size:13px;">Check your cabinet configuration below</p>
          </td>
        </tr>

        <!-- Summary section -->
        <tr>
          <td style="padding:32px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <!-- Config summary -->
                <td width="50%" style="vertical-align:top;padding-right:24px;">
                  <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">Configuration</p>

                  <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Type of cabinet</p>
                  <p style="margin:0 0 16px;font-size:14px;font-weight:600;color:#0f172a;">${cabinetSummary}</p>

                  <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Terminal</p>
                  <p style="margin:0 0 4px;font-size:14px;font-weight:600;color:#0f172a;">${terminalProvider}</p>
                  <p style="margin:0 0 16px;font-size:14px;font-weight:600;color:#0f172a;">Supplied by ${terminalSupply}</p>

                  <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Nr. of doors</p>
                  <p style="margin:0 0 16px;font-size:14px;font-weight:600;color:#0f172a;">${totalDoors}</p>

                  <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;">Total shelves</p>
                  <p style="margin:0 0 0;font-size:14px;font-weight:600;color:#0f172a;">${totalShelves}</p>
                </td>

                <!-- Slot details -->
                <td width="50%" style="vertical-align:top;padding-left:24px;border-left:1px solid #e2e8f0;">
                  <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">Slot Details</p>
                  <table width="100%" cellpadding="0" cellspacing="0">
                    ${slotDetails}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ID Codes -->
        <tr>
          <td style="padding:0 40px 32px;">
            <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">ID Codes</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;">
              ${idCodesHtml}
            </table>
          </td>
        </tr>

        <!-- Technical specs -->
        <tr>
          <td style="padding:0 40px 32px;">
            <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">Technical Specifications (per unit)</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;">
              ${specsRows
                .map(
                  ([label, value]) => `
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:6px 0;color:#6b7280;">${label}</td>
                <td style="padding:6px 0;text-align:right;font-weight:600;color:#0f172a;">${value}</td>
              </tr>`
                )
                .join("")}
            </table>
          </td>
        </tr>

        <!-- Contact info -->
        <tr>
          <td style="padding:0 40px 32px;">
            <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">Contact</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;">
              <tr><td style="padding:5px 0;color:#6b7280;">Company</td><td style="padding:5px 0;font-weight:600;color:#0f172a;">${contact.companyName || "—"}</td></tr>
              <tr><td style="padding:5px 0;color:#6b7280;">Email</td><td style="padding:5px 0;font-weight:600;color:#0f172a;">${contact.email || "—"}</td></tr>
              <tr><td style="padding:5px 0;color:#6b7280;">Project</td><td style="padding:5px 0;font-weight:600;color:#0f172a;">${contact.projectName || "—"}</td></tr>
              <tr><td style="padding:5px 0;color:#6b7280;vertical-align:top;">Message</td><td style="padding:5px 0;font-weight:600;color:#0f172a;">${contact.message || "—"}</td></tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;padding:20px 40px;text-align:center;border-top:1px solid #e2e8f0;">
            <p style="margin:0;font-size:11px;color:#94a3b8;">This request was submitted via the Reckon Vending Configurator</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
  `;

  try {
    await transporter.sendMail({
      from: '"Reckon Vending" <carlos.martins@reckon.ai>',
      to: "tiago.pocas@reckon.ai",
      subject: `New Cabinet Request — ${cabinetSummary}`,
      html,
    });
    res.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Email server running on http://localhost:${PORT}`);
});
