import { statusPix, configurado } from "./_pushinpay.js";

// A PushinPay só aceita uma consulta por minuto para cada Pix.
// Guardamos a última resposta por 60 s em cada instância para não estourar esse limite.
const cache = new Map();

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const id = String(req.query.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !configurado()) return res.status(400).json({ status: "unknown" });

  let item = cache.get(id);
  if (!item || (item.status !== "paid" && Date.now() - item.t > 60_000)) {
    try {
      item = { status: (await statusPix(id)) || "pending", t: Date.now() };
    } catch (e) {
      console.error(e);
      item = { status: "pending", t: Date.now() };
    }
    cache.set(id, item);
  }

  // O link do grupo só sai daqui, e só depois do Pix pago.
  if (item.status === "paid") return res.status(200).json({ status: "paid", link: process.env.COMUNIDADE_URL });
  if (item.status === "canceled" || item.status === "expired") return res.status(200).json({ status: "expired" });
  return res.status(200).json({ status: "pending", proxima: Math.max(5, Math.ceil((60_000 - (Date.now() - item.t)) / 1000)) });
}
