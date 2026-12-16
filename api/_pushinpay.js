// Fala com a PushinPay. O token fica só no servidor (variável PUSHINPAY_TOKEN na Vercel).
const API = process.env.PUSHINPAY_API_URL || "https://api.pushinpay.com.br/api";

export const PRECO_CENTAVOS = 499;

export const configurado = () => Boolean(process.env.PUSHINPAY_TOKEN && process.env.COMUNIDADE_URL);

function headers() {
  return {
    Authorization: `Bearer ${process.env.PUSHINPAY_TOKEN}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  };
}

export async function criarPix(valorCentavos) {
  const res = await fetch(`${API}/pix/cashIn`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ value: valorCentavos }),
  });
  const texto = await res.text();
  if (!res.ok) throw new Error(`PushinPay ${res.status}: ${texto.slice(0, 300)}`);
  return JSON.parse(texto);
}

export async function statusPix(id) {
  const res = await fetch(`${API}/transactions/${encodeURIComponent(id)}`, { headers: headers() });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  const linha = Array.isArray(data) ? data[0] : data;
  return linha && linha.status ? String(linha.status).toLowerCase() : null;
}
