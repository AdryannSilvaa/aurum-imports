import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  filtrarVeiculos, ordenarVeiculos, veiculosRelacionados, marcasDisponiveis, formatarPreco, formatarKm,
  linkWhatsApp, mensagemInteresse, simularFinanciamento, lerFiltros, escreverFiltros,
} from '../src/lib/catalogo.js';
import { lerHash, casarRota } from '../src/lib/rotas.js';
import { VEICULOS, buscarVeiculo } from '../src/data/veiculos.js';
import { urlFoto, creditos } from '../src/data/fotos.js';

const base = [
  { slug: 'a', marca: 'Porsche', modelo: '911', versao: 'GT3', cor: 'Branco', tipo: 'Esportivo', preco: 1_890_000, ano: 2024, km: 3200, destaque: true },
  { slug: 'b', marca: 'Porsche', modelo: 'Taycan', versao: 'Turbo S', cor: 'Prata', tipo: 'Sedã', preco: 1_150_000, ano: 2024, km: 8500, destaque: false },
  { slug: 'c', marca: 'Ferrari', modelo: 'F8', versao: 'Tributo', cor: 'Vermelho', tipo: 'Esportivo', preco: 3_290_000, ano: 2022, km: 6900, destaque: true },
  { slug: 'd', marca: 'BMW', modelo: 'M4', versao: 'Competition', cor: 'Verde', tipo: 'Cupê', preco: 849_900, ano: 2024, km: 4300, destaque: false },
];

test('filtro vazio devolve tudo', () => {
  assert.equal(filtrarVeiculos(base, {}).length, 4);
});

test('filtra por marca, tipo e faixa de preço juntos', () => {
  const r = filtrarVeiculos(base, { marca: 'Porsche', tipo: 'Esportivo', faixa: '1m-2m' });
  assert.deepEqual(r.map((v) => v.slug), ['a']);
});

test('faixa tem limite inferior inclusivo e superior exclusivo', () => {
  const r = filtrarVeiculos([{ ...base[0], preco: 1_000_000 }], { faixa: 'ate-1m' });
  assert.equal(r.length, 0);
  assert.equal(filtrarVeiculos([{ ...base[0], preco: 1_000_000 }], { faixa: '1m-2m' }).length, 1);
});

test('busca ignora acentos, maiúsculas e ordem das palavras', () => {
  assert.deepEqual(filtrarVeiculos(base, { busca: 'SEDA porsche' }).map((v) => v.slug), ['b']);
  assert.deepEqual(filtrarVeiculos(base, { busca: 'tributo' }).map((v) => v.slug), ['c']);
  assert.equal(filtrarVeiculos(base, { busca: 'lamborghini' }).length, 0);
});

test('ordenações', () => {
  assert.deepEqual(ordenarVeiculos(base, 'preco-asc').map((v) => v.slug), ['d', 'b', 'a', 'c']);
  assert.deepEqual(ordenarVeiculos(base, 'preco-desc').map((v) => v.slug), ['c', 'a', 'b', 'd']);
  assert.deepEqual(ordenarVeiculos(base, 'km-asc').map((v) => v.slug), ['a', 'd', 'c', 'b']);
  assert.deepEqual(ordenarVeiculos(base, 'destaque').map((v) => v.slug), ['c', 'a', 'b', 'd']);
  assert.deepEqual(ordenarVeiculos(base, 'invalida').map((v) => v.slug), ['c', 'a', 'b', 'd']);
});

test('ordenar não altera a lista original', () => {
  const antes = base.map((v) => v.slug);
  ordenarVeiculos(base, 'preco-asc');
  assert.deepEqual(base.map((v) => v.slug), antes);
});

test('relacionados priorizam o mesmo tipo e não incluem o próprio', () => {
  const r = veiculosRelacionados(base, base[0], 2);
  assert.deepEqual(r.map((v) => v.slug), ['c', 'b']);
});

test('marcas sem repetição e em ordem alfabética', () => {
  assert.deepEqual(marcasDisponiveis(base), ['BMW', 'Ferrari', 'Porsche']);
});

test('formatação em pt-BR', () => {
  assert.equal(formatarPreco(1_890_000).replace(/\s/g, ' '), 'R$ 1.890.000');
  assert.equal(formatarKm(3200), '3.200 km');
  assert.equal(formatarKm(0), '0 km');
});

test('link do WhatsApp limpa o número e codifica a mensagem', () => {
  assert.equal(linkWhatsApp('+55 (11) 99999-0000', 'Olá & tchau'), 'https://wa.me/5511999990000?text=Ol%C3%A1%20%26%20tchau');
  assert.match(mensagemInteresse(base[0]), /Porsche 911 GT3 2024 \(3\.200 km\)/);
});

test('financiamento pela tabela Price', () => {
  const r = simularFinanciamento({ preco: 1_000_000, entradaPercentual: 30, meses: 48, taxaMensal: 1.29 });
  assert.equal(r.entrada, 300_000);
  assert.equal(r.financiado, 700_000);
  assert.ok(Math.abs(r.parcela - 19_652.27) < 1, `parcela ${r.parcela}`);
  assert.ok(r.totalPago > 1_000_000);
});

test('financiamento sem juros e à vista', () => {
  assert.equal(simularFinanciamento({ preco: 120_000, entradaPercentual: 0, meses: 12, taxaMensal: 0 }).parcela, 10_000);
  assert.equal(simularFinanciamento({ preco: 120_000, entradaPercentual: 100, meses: 12, taxaMensal: 1 }).parcela, 0);
  assert.throws(() => simularFinanciamento({ preco: 0, entradaPercentual: 10, meses: 12, taxaMensal: 1 }), RangeError);
  assert.throws(() => simularFinanciamento({ preco: 1, entradaPercentual: 120, meses: 12, taxaMensal: 1 }), RangeError);
});

test('filtros vão e voltam da URL', () => {
  const f = { busca: 'gt3', marca: 'Porsche', tipo: '', faixa: '1m-2m', ordem: 'destaque' };
  const q = escreverFiltros(f);
  assert.equal(q, 'busca=gt3&marca=Porsche&faixa=1m-2m');
  assert.deepEqual(lerFiltros(q), f);
});

test('rotas por hash', () => {
  assert.deepEqual(lerHash(''), { caminho: '/', query: '' });
  assert.deepEqual(lerHash('#/estoque?marca=BMW'), { caminho: '/estoque', query: 'marca=BMW' });
  assert.deepEqual(casarRota('/veiculo/:slug', '/veiculo/bmw-m4'), { slug: 'bmw-m4' });
  assert.equal(casarRota('/veiculo/:slug', '/estoque'), null);
  assert.deepEqual(casarRota('/', '/'), {});
});

test('dados do estoque são consistentes', () => {
  const slugs = new Set();
  for (const v of VEICULOS) {
    assert.ok(!slugs.has(v.slug), `slug repetido: ${v.slug}`);
    slugs.add(v.slug);
    assert.ok(v.fotos.length >= 2, `${v.slug} precisa de 2+ fotos`);
    assert.ok(v.fotos.every((f) => f && f.id && f.autor), `${v.slug} tem foto sem id/autor`);
    assert.ok(['Esportivo', 'SUV', 'Sedã', 'Cupê'].includes(v.tipo));
    assert.ok(v.preco > 0 && v.km >= 0 && v.ano >= 2018);
  }
  assert.equal(buscarVeiculo('porsche-911-gt3-2024').modelo, '911');
  assert.equal(buscarVeiculo('nao-existe'), undefined);
});

test('fotos e créditos', () => {
  assert.equal(urlFoto({ id: 'abc' }, 800), 'https://images.unsplash.com/photo-abc?auto=format&fit=crop&w=800&q=80');
  const c = creditos();
  assert.equal(new Set(c).size, c.length);
  assert.ok(c.length > 10);
});

import { validarContato } from '../src/lib/contato.js';

test('validação do formulário de contato', () => {
  const ok = { nome: 'Ana Souza', telefone: '(11) 98888-7777', email: '', mensagem: 'Procuro um SUV 2024.' };
  assert.deepEqual(validarContato(ok), {});
  const r = validarContato({ nome: 'A', telefone: '123', email: 'x@', mensagem: 'oi' });
  assert.deepEqual(Object.keys(r).sort(), ['email', 'mensagem', 'nome', 'telefone']);
});
