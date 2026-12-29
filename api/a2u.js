const PiNetwork = require("pi-backend").default;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { accessToken } = req.body || {};
    if (!accessToken) {
      return res.status(400).json({ error: "Missing accessToken" });
    }

    const meRes = await fetch("https://api.minepi.com/v2/me", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const me = await meRes.json();
    if (!meRes.ok || !me.uid) {
      return res.status(401).json({ error: "Invalid user", details: me });
    }

    const pi = new PiNetwork(
      process.env.PI_API_KEY,
      process.env.APP_WALLET_SEED
    );

    const paymentId = await pi.createPayment({
      amount: 0.01,
      memo: "BNB Nubian Guesthouses reward",
      metadata: { type: "reward" },
      uid: me.uid
    });

    const txid = await pi.submitPayment(paymentId);
    const payment = await pi.completePayment(paymentId, txid);

    return res.status(200).json({ ok: true, paymentId, txid, payment });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: error.message || "A2U failed",
      details: error.response?.data || null
    });
  }
};
