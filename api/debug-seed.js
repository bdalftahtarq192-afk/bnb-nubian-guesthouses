export default function handler(req, res) {
  const v = process.env.APP_WALLET_SEED || "";
  res.json({
    length: v.length,
    trimmedLength: v.trim().length,
    firstChar: v.trim()[0] || null,
    hasSpaces: v !== v.trim()
  });
}