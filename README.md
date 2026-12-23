# Sancs AI Links

Página de links da bio do @sancs_ai, com abertura animada e a Comunidade SANCS como oferta principal. Os outros produtos são vendidos dentro dela.

Os links curtos (`/marketyn`, `/vendsait`, `/instagram`, `/dm`, `/ig-marketyn`, `/ig-vendsait`) ficam no `vercel.json`. Para trocar um destino, edite só esse arquivo.

## Comunidade (R$ 4,99)

`/comunidade` vende a entrada no grupo do WhatsApp por Pix (PushinPay). O link do grupo nunca vai pro navegador antes do pagamento: ele fica na variável `COMUNIDADE_URL` e só é devolvido por `/api/status` quando a PushinPay confirma o Pix.

Variáveis na Vercel: `PUSHINPAY_TOKEN` (sensitive) e `COMUNIDADE_URL`.
