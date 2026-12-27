import PiNetworkModule from "pi-backend";

const PiNetwork = PiNetworkModule.default || PiNetworkModule;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { uid, amount } = req.body || {};

    if (!uid) {
      return res.status(400).json({ error: "Missing uid" });
    }

    const apiKey = process.env.PI_API_KEY?.trim();
    const walletSeed = process.env.APP_WALLET_SEED?.trim();

    if (!apiKey) {
      return res.status(500).json({ error: "Missing PI_API_KEY" });
    }

    if (!walletSeed) {
      return res.status(500).json({ error: "Missing APP_WALLET_SEED" });
    }

    const pi = new PiNetwork(apiKey, walletSeed);

    const paymentData = {
      amount: Number(amount) || 0.01,
      memo: "BNB Nubian test reward",
      metadata: { type: "test-claim" },
      uid: uid,
    };

    const paymentId = await pi.createPayment(paymentData);
    const txid = await pi.submitPayment(paymentId);
    const payment = await pi.completePayment(paymentId, txid);

    return res.status(200).json({
      ok: true,
      paymentId,
      txid,
      payment,
    });
  } catch (e) {
    const piStatus =
      e?.response?.status || e?.status || e?.statusCode || null;

    const piDetail =
      e?.response?.data || e?.data || e?.body || null;

    console.error("A2U error:", {
      message: e?.message || String(e),
      piStatus,
      piDetail,
    });

    return res.status(500).json({
      error: String((e && e.message) || e),
      piStatus,
      piDetail,
    });
  }
}