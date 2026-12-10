import { useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowLeft, FiCalendar, FiActivity, FiDroplet, FiSettings, FiZap, FiClock, FiCheck, FiTag } from 'react-icons/fi';
import Galeria from '../components/Galeria.jsx';
import CardVeiculo from '../components/CardVeiculo.jsx';
import { Link, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { buscarVeiculo, VEICULOS } from '../data/veiculos.js';
import { EMPRESA } from '../data/empresa.js';
import {
  formatarKm, formatarPreco, linkWhatsApp, mensagemInteresse, simularFinanciamento, veiculosRelacionados,
} from '../lib/catalogo.js';
import { useTitulo } from '../lib/hooks.js';
import NaoEncontrado from './NaoEncontrado.jsx';

const TAXA_MENSAL = 1.29;
const PRAZOS = [24, 36, 48, 60];

function Simulador({ veiculo }) {
  const [entrada, setEntrada] = useState(30);
  const [meses, setMeses] = useState(48);
  const r = simularFinanciamento({ preco: veiculo.preco, entradaPercentual: entrada, meses, taxaMensal: TAXA_MENSAL });

  const mensagem = `${mensagemInteresse(veiculo)} Simulei entrada de ${formatarPreco(r.entrada)} e ${meses}x de ${formatarPreco(r.parcela)}.`;

  return (
    <div className="simulador">
      <h3>Simule o financiamento</h3>
      <label>
        <span>Entrada <strong>{entrada}% · {formatarPreco(r.entrada)}</strong></span>
        <input type="range" min="20" max="80" step="5" value={entrada} onChange={(e) => setEntrada(Number(e.target.value))} />
      </label>
      <div className="simulador-prazos" role="group" aria-label="Prazo">
        {PRAZOS.map((p) => (
          <button key={p} type="button" className={p === meses ? 'ativo' : ''} aria-pressed={p === meses} onClick={() => setMeses(p)}>
            {p}x
          </button>
        ))}
      </div>
      <div className="simulador-resultado">
        <span>{meses} parcelas de</span>
        <strong>{formatarPreco(r.parcela)}</strong>
        <small>Taxa ilustrativa de {TAXA_MENSAL.toLocaleString('pt-BR')}% a.m. Sujeito à análise de crédito.</small>
      </div>
      <a className="botao botao-contorno botao-largo" href={linkWhatsApp(EMPRESA.whatsapp, mensagem)} target="_blank" rel="noreferrer">
        Enviar simulação ao consultor
      </a>
    </div>
  );
}

export default function Veiculo({ slug }) {
  const veiculo = buscarVeiculo(slug);
  useTitulo(veiculo ? `${veiculo.marca} ${veiculo.modelo} ${veiculo.versao} · Aurum Imports` : 'Veículo não encontrado · Aurum Imports');
  const relacionados = useMemo(() => (veiculo ? veiculosRelacionados(VEICULOS, veiculo) : []), [veiculo]);

  if (!veiculo) return <NaoEncontrado />;
  const v = veiculo;

  const especificacoes = [
    { icone: FiCalendar, rotulo: 'Ano', valor: v.ano },
    { icone: FiActivity, rotulo: 'Quilometragem', valor: formatarKm(v.km) },
    { icone: FiZap, rotulo: 'Potência', valor: v.potencia },
    { icone: FiSettings, rotulo: 'Motor', valor: v.motor },
    { icone: FiSettings, rotulo: 'Câmbio', valor: v.cambio },
    { icone: FiClock, rotulo: '0 a 100 km/h', valor: v.aceleracao },
    { icone: FiDroplet, rotulo: 'Combustível', valor: v.combustivel },
    { icone: FiTag, rotulo: 'Cor', valor: v.cor },
  ];

  return (
    <div className="pagina">
      <div className="container detalhe">
        <Link to="/estoque" className="voltar"><FiArrowLeft /> Voltar ao estoque</Link>

        <div className="detalhe-grade">
          <Revelar>
            <Galeria fotos={v.fotos} titulo={`${v.marca} ${v.modelo} ${v.versao}`} />
          </Revelar>

          <Revelar atraso={120} className="detalhe-lateral">
            <span className="card-marca">{v.marca} · {v.tipo}</span>
            <h1>{v.modelo} <em>{v.versao}</em></h1>
            <p className="detalhe-resumo">{v.ano} · {formatarKm(v.km)} · {v.cor}</p>
            <div className="detalhe-preco">{formatarPreco(v.preco)}</div>

            <a className="botao botao-ouro botao-largo" href={linkWhatsApp(EMPRESA.whatsapp, mensagemInteresse(v))} target="_blank" rel="noreferrer">
              <FaWhatsapp /> Tenho interesse
            </a>
            <Link to="/contato" className="botao botao-contorno botao-largo">Agendar visita ao showroom</Link>

            <ul className="garantias">
              <li><FiCheck /> Laudo cautelar aprovado</li>
              <li><FiCheck /> Revisões em dia na rede autorizada</li>
              <li><FiCheck /> Aceitamos seu carro na troca</li>
            </ul>
          </Revelar>
        </div>

        <div className="detalhe-grade detalhe-info">
          <div>
            <Revelar>
              <h2 className="subtitulo">Sobre este veículo</h2>
              <p className="detalhe-descricao">{v.descricao}</p>
            </Revelar>
            <Revelar>
              <h2 className="subtitulo">Ficha técnica</h2>
              <dl className="ficha">
                {especificacoes.map((e) => (
                  <div key={e.rotulo}>
                    <dt><e.icone /> {e.rotulo}</dt>
                    <dd>{e.valor}</dd>
                  </div>
                ))}
              </dl>
            </Revelar>
          </div>
          <Revelar atraso={120}>
            <Simulador veiculo={v} />
          </Revelar>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="secao secao-escura">
          <div className="container">
            <TituloSecao sobre="Você também pode gostar" titulo="Veículos" destaque="relacionados" />
            <div className="grade-veiculos">
              {relacionados.map((r, i) => <CardVeiculo key={r.slug} veiculo={r} atraso={i * 120} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
