// Regras do catálogo: funções puras, sem React nem DOM, testadas com `node --test`.

export const TIPOS = ['Esportivo', 'SUV', 'Sedã', 'Cupê'];

export const FAIXAS_PRECO = [
  { id: 'ate-1m', rotulo: 'Até R$ 1 milhão', min: 0, max: 1_000_000 },
  { id: '1m-2m', rotulo: 'R$ 1 a 2 milhões', min: 1_000_000, max: 2_000_000 },
  { id: '2m-3m', rotulo: 'R$ 2 a 3 milhões', min: 2_000_000, max: 3_000_000 },
  { id: 'acima-3m', rotulo: 'Acima de R$ 3 milhões', min: 3_000_000, max: Infinity },
];

export const ORDENACOES = [
  { id: 'destaque', rotulo: 'Destaques' },
  { id: 'preco-asc', rotulo: 'Menor preço' },
  { id: 'preco-desc', rotulo: 'Maior preço' },
  { id: 'ano-desc', rotulo: 'Mais novos' },
  { id: 'km-asc', rotulo: 'Menor quilometragem' },
];

const normalizar = (texto) =>
  String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();

export function marcasDisponiveis(veiculos) {
  return [...new Set(veiculos.map((v) => v.marca))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

/** Aplica busca, marca, tipo e faixa de preço. Filtro vazio não restringe nada. */
export function filtrarVeiculos(veiculos, { busca = '', marca = '', tipo = '', faixa = '' } = {}) {
  const termo = normalizar(busca);
  const faixaPreco = FAIXAS_PRECO.find((f) => f.id === faixa);

  return veiculos.filter((v) => {
    if (marca && v.marca !== marca) return false;
    if (tipo && v.tipo !== tipo) return false;
    if (faixaPreco && (v.preco < faixaPreco.min || v.preco >= faixaPreco.max)) return false;
    if (termo) {
      const alvo = normalizar(`${v.marca} ${v.modelo} ${v.versao} ${v.cor} ${v.tipo}`);
      if (!termo.split(/\s+/).every((palavra) => alvo.includes(palavra))) return false;
    }
    return true;
  });
}

export function ordenarVeiculos(veiculos, ordem = 'destaque') {
  const lista = [...veiculos];
  const comparadores = {
    'preco-asc': (a, b) => a.preco - b.preco,
    'preco-desc': (a, b) => b.preco - a.preco,
    'ano-desc': (a, b) => b.ano - a.ano || a.km - b.km,
    'km-asc': (a, b) => a.km - b.km,
    destaque: (a, b) => Number(b.destaque) - Number(a.destaque) || b.preco - a.preco,
  };
  return lista.sort(comparadores[ordem] ?? comparadores.destaque);
}

/** Até `limite` veículos parecidos: mesmo tipo primeiro, depois preço mais próximo. */
export function veiculosRelacionados(veiculos, atual, limite = 3) {
  return veiculos
    .filter((v) => v.slug !== atual.slug)
    .map((v) => ({ v, mesmoTipo: v.tipo === atual.tipo ? 0 : 1, distancia: Math.abs(v.preco - atual.preco) }))
    .sort((a, b) => a.mesmoTipo - b.mesmoTipo || a.distancia - b.distancia)
    .slice(0, limite)
    .map((x) => x.v);
}

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export const formatarKm = (km) => (km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`);

/** Link do WhatsApp com a mensagem já escrita. Aceita o número com ou sem máscara. */
export function linkWhatsApp(numero, mensagem) {
  const digitos = String(numero).replace(/\D/g, '');
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}

export function mensagemInteresse(veiculo) {
  return (
    `Olá! Tenho interesse no ${veiculo.marca} ${veiculo.modelo} ${veiculo.versao} ` +
    `${veiculo.ano} (${formatarKm(veiculo.km)}), anunciado por ${formatarPreco(veiculo.preco)}. ` +
    'Podemos conversar?'
  );
}

/**
 * Parcela de financiamento pela tabela Price.
 * PMT = PV · i / (1 − (1 + i)^−n). Com juros zero, é só PV / n.
 */
export function simularFinanciamento({ preco, entradaPercentual, meses, taxaMensal }) {
  if (preco <= 0 || meses <= 0) throw new RangeError('Preço e prazo precisam ser positivos.');
  if (entradaPercentual < 0 || entradaPercentual > 100) throw new RangeError('Entrada entre 0% e 100%.');

  const entrada = Math.round(preco * (entradaPercentual / 100));
  const financiado = preco - entrada;
  const i = taxaMensal / 100;
  const parcela = financiado === 0 ? 0 : i === 0 ? financiado / meses : (financiado * i) / (1 - (1 + i) ** -meses);
  const parcelaArredondada = Math.round(parcela * 100) / 100;

  return {
    entrada,
    financiado,
    parcela: parcelaArredondada,
    totalPago: Math.round((entrada + parcelaArredondada * meses) * 100) / 100,
  };
}

/** Lê os filtros da parte de query do hash (#/estoque?marca=Porsche&tipo=SUV). */
export function lerFiltros(query) {
  const p = new URLSearchParams(query);
  return {
    busca: p.get('busca') ?? '',
    marca: p.get('marca') ?? '',
    tipo: p.get('tipo') ?? '',
    faixa: p.get('faixa') ?? '',
    ordem: p.get('ordem') ?? 'destaque',
  };
}

export function escreverFiltros(filtros) {
  const p = new URLSearchParams();
  for (const [chave, valor] of Object.entries(filtros)) {
    if (valor && !(chave === 'ordem' && valor === 'destaque')) p.set(chave, valor);
  }
  return p.toString();
}
