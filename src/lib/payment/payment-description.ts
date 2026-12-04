/**
 * Nome padronizado enviado apenas na requisição do gateway (Veno PIX);
 * nunca o produto real. Importar somente no fluxo de pagamento no servidor —
 * nunca em rotas/páginas da loja, feeds, sitemap, schema.org ou respostas
 * visíveis ao cliente.
 */

const BAND_0_99 = [
  'Camiseta Masculina Básica Algodão Premium',
  'Camiseta Masculina Essential Gola Redonda',
  'Camiseta Masculina Oversized Street',
  'Camiseta Masculina Slim Fit Algodão',
  'Camiseta Masculina Premium Lisa',
] as const

const BAND_100_199 = [
  'Camisa Masculina Social Slim Fit Premium',
  'Camisa Masculina Linho Manga Longa',
  'Camisa Masculina Oxford Premium',
  'Camisa Masculina Casual Texturizada',
  'Camisa Masculina Social Algodão Premium',
] as const

const BAND_200_299 = [
  'Calça Jeans Masculina Slim Fit Premium',
  'Short Masculino Sarja Premium',
  'Tênis Masculino Casual Urban',
  'Calça Masculina Alfaiataria Slim',
  'Tênis Masculino Casual Sport',
] as const

const BAND_300_399 = [
  'Tênis Masculino Casual Premium',
  'Calça Jeans Masculina Premium Straight',
  'Tênis Masculino Streetwear Urban',
  'Calça Masculina Alfaiataria Premium',
  'Conjunto Masculino Camisa e Short Premium',
] as const

const BAND_400_499 = [
  'Tênis Masculino Premium Couro Casual',
  'Jaqueta Masculina Premium Urban',
  'Tênis Masculino Sport Performance',
  'Conjunto Masculino Premium Calça e Camisa',
  'Jaqueta Masculina Bomber Premium',
] as const

const BAND_500_599 = [
  'Tênis Masculino Premium Couro Legítimo',
  'Jaqueta Masculina Couro Premium',
  'Tênis Masculino Performance Pro',
  'Conjunto Masculino Alfaiataria Premium',
  'Tênis Masculino Urban Luxury',
] as const

const BAND_600_699 = [
  'Tênis Masculino Premium Couro Heritage',
  'Jaqueta Masculina Couro Executive',
  'Tênis Masculino Performance Elite',
  'Conjunto Masculino Alfaiataria Executive',
  'Tênis Masculino Urban Premium Edition',
] as const

/** Mesma lista para 700–799,99 e 800–899,99. */
const BAND_700_899 = [
  'Tênis Masculino Premium Couro Luxury',
  'Jaqueta Masculina Couro Premium Executive',
] as const

const BAND_900_PLUS = [
  'Tênis Masculino Couro Premium Luxury',
  'Jaqueta Masculina Couro Legítimo Premium',
  'Tênis Masculino Luxury Edition',
  'Conjunto Masculino Alfaiataria Luxury',
] as const

type NameBand = readonly string[]

function namesForTotal(totalReais: number): NameBand {
  if (totalReais < 100) return BAND_0_99
  if (totalReais < 200) return BAND_100_199
  if (totalReais < 300) return BAND_200_299
  if (totalReais < 400) return BAND_300_399
  if (totalReais < 500) return BAND_400_499
  if (totalReais < 600) return BAND_500_599
  if (totalReais < 700) return BAND_600_699
  if (totalReais < 900) return BAND_700_899
  return BAND_900_PLUS
}

/** Hash estável do order_id → índice na faixa (mesmo pedido → mesmo nome). */
function stableIndex(orderId: string, length: number): number {
  let hash = 2166136261
  for (let i = 0; i < orderId.length; i++) {
    hash ^= orderId.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0) % length
}

/**
 * Descrição genérica (roupa/calçado masculino) para cobrança PIX na Veno.
 * Baseada no total do pedido em reais (itens + frete − descontos) e no order_id.
 */
export function paymentDescription(orderId: string, totalReais: number): string {
  const total = Number.isFinite(totalReais) ? Math.max(0, totalReais) : 0
  const names = namesForTotal(total)
  return names[stableIndex(orderId, names.length)]!
}
