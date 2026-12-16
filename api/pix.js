import { criarPix, configurado, PRECO_CENTAVOS } from "./_pushinpay.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido." });
  if (!configurado()) return res.status(503).json({ error: "O Pix ainda está sendo configurado. Tenta de novo daqui a pouco." });
  try {
    const pix = await criarPix(PRECO_CENTAVOS);
    const img = String(pix.qr_code_base64 || "");
    return res.status(200).json({
      id: String(pix.id),
      copiaecola: String(pix.qr_code || ""),
      qr: img.startsWith("data:") ? img : img ? `data:image/png;base64,${img}` : "",
    });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Não deu pra gerar o Pix agora. Tenta de novo em alguns segundos." });
  }
}
