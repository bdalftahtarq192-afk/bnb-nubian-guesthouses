export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const paymentId = body.paymentId || body.payment_id;
    const txid = body.txid || body.txId || body.transactionId;

    console.log("COMPLETE body:", body);

    if (!paymentId || !txid) {
      return res.status(400).json({ error: "Missing paymentId or txid", body });
    }

    const response = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
      method: "POST",
      headers: {
        Authorization: `Key ${process.env.PI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ txid })
    });

    const data = await response.json().catch(() => ({}));
    console.log("COMPLETE Pi response:", response.status, data);

    return res.status(response.status).json(data);
  } catch (e) {
    console.error("COMPLETE error:", e);
    return res.status(500).json({ error: e.message });
  }
}