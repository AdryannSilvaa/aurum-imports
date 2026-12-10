import { useMemo } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import CardVeiculo from '../components/CardVeiculo.jsx';
import { TituloSecao } from '../components/Basicos.jsx';
import { VEICULOS } from '../data/veiculos.js';
import {
  FAIXAS_PRECO, ORDENACOES, TIPOS, escreverFiltros, filtrarVeiculos, lerFiltros, marcasDisponiveis, ordenarVeiculos,
} from '../lib/catalogo.js';
import { navegar, useTitulo } from '../lib/hooks.js';

export default function Estoque({ query }) {
  useTitulo('Estoque · Aurum Imports');
  const filtros = lerFiltros(query);
  const marcas = useMemo(() => marcasDisponiveis(VEICULOS), []);
  const resultado = useMemo(() => ordenarVeiculos(filtrarVeiculos(VEICULOS, filtros), filtros.ordem), [query]); // eslint-disable-line react-hooks/exhaustive-deps

  // Os filtros ficam na URL: dá para compartilhar o link e o botão voltar funciona.
  const atualizar = (mudanca) => {
    const q = escreverFiltros({ ...filtros, ...mudanca });
    history.replaceState(null, '', `#/estoque${q ? `?${q}` : ''}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };
  const limpar = () => navegar('/estoque');
  const temFiltro = filtros.busca || filtros.marca || filtros.tipo || filtros.faixa;

  return (
    <div className="pagina">
      <section className="cabecalho-pagina">
        <div className="container">
          <TituloSecao sobre="Estoque" titulo="Encontre o seu" destaque="próximo carro." texto={`${VEICULOS.length} veículos selecionados, todos com laudo e procedência.`} />
        </div>
      </section>

      <section className="container estoque">
        <form className="filtros" onSubmit={(e) => e.preventDefault()} role="search" aria-label="Filtrar estoque">
          <label className="filtro-busca">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar modelo, versão ou cor"
              value={filtros.busca}
              onChange={(e) => atualizar({ busca: e.target.value })}
              aria-label="Buscar"
            />
          </label>

          <label>
            <span>Marca</span>
            <select value={filtros.marca} onChange={(e) => atualizar({ marca: e.target.value })}>
              <option value="">Todas</option>
              {marcas.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>

          <label>
            <span>Preço</span>
            <select value={filtros.faixa} onChange={(e) => atualizar({ faixa: e.target.value })}>
              <option value="">Qualquer valor</option>
              {FAIXAS_PRECO.map((f) => <option key={f.id} value={f.id}>{f.rotulo}</option>)}
            </select>
          </label>

          <label>
            <span>Ordenar</span>
            <select value={filtros.ordem} onChange={(e) => atualizar({ ordem: e.target.value })}>
              {ORDENACOES.map((o) => <option key={o.id} value={o.id}>{o.rotulo}</option>)}
            </select>
          </label>

          <div className="filtro-tipos" role="group" aria-label="Tipo de veículo">
            <button type="button" className={!filtros.tipo ? 'ativo' : ''} aria-pressed={!filtros.tipo} onClick={() => atualizar({ tipo: '' })}>Todos</button>
            {TIPOS.map((t) => (
              <button key={t} type="button" className={filtros.tipo === t ? 'ativo' : ''} aria-pressed={filtros.tipo === t} onClick={() => atualizar({ tipo: filtros.tipo === t ? '' : t })}>
                {t}
              </button>
            ))}
          </div>
        </form>

        <div className="estoque-resumo" aria-live="polite">
          <span>{resultado.length} {resultado.length === 1 ? 'veículo encontrado' : 'veículos encontrados'}</span>
          {temFiltro && <button type="button" className="link-limpar" onClick={limpar}><FiX /> Limpar filtros</button>}
        </div>

        {resultado.length > 0 ? (
          <div className="grade-veiculos">
            {resultado.map((v, i) => <CardVeiculo key={v.slug} veiculo={v} atraso={(i % 3) * 100} />)}
          </div>
        ) : (
          <div className="vazio">
            <h3>Nenhum veículo com esses filtros.</h3>
            <p>Tente outra combinação ou fale com um consultor: buscamos o carro para você.</p>
            <button type="button" className="botao botao-contorno" onClick={limpar}>Limpar filtros</button>
          </div>
        )}
      </section>
    </div>
  );
}
