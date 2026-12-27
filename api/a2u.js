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
    const pi = new PiNetwork(
      process.env.PI_API_KEY?.trim(),
      process.env.APP_WALLET_SEED?.trim()
    );
    const paymentData = {
      amount: Number(amount) || 0.01,
      memo: "BNB Nubian test reward",
      metadata: { type: "test-claim" },
      uid: uid,
    };
    const paymentId = await pi.createPayment(paymentData);
    const txid = await pi.submitPayment(paymentId);
    const payment = await pi.completePayment(paymentId, txid);
    return res.status(200).json({ ok: true, paymentId, txid, payment });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
