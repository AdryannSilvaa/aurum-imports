import { FiArrowRight, FiCheckCircle, FiEye, FiHeart, FiTarget } from 'react-icons/fi';
import { Link, Numero, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { FOTOS, creditos, urlFoto } from '../data/fotos.js';
import { useTitulo } from '../lib/hooks.js';

const VALORES = [
  { icone: FiTarget, titulo: 'Missão', texto: 'Tornar a compra de um carro de luxo tão especial quanto dirigi-lo.' },
  { icone: FiEye, titulo: 'Visão', texto: 'Ser a referência em curadoria automotiva premium no Brasil.' },
  { icone: FiHeart, titulo: 'Valores', texto: 'Transparência, paixão por automóveis e respeito ao tempo do cliente.' },
];

const MARCOS = [
  { ano: '2009', texto: 'Abertura da primeira loja, com seis carros no salão.' },
  { ano: '2014', texto: 'Início das importações sob encomenda direto da Europa.' },
  { ano: '2019', texto: 'Novo showroom na Faria Lima, com 2.000 m² e oficina própria.' },
  { ano: '2024', texto: 'Mil e duzentos carros entregues e espaço dedicado a elétricos.' },
];

export default function Sobre() {
  useTitulo('Sobre · Aurum Imports');
  return (
    <div className="pagina">
      <section className="cabecalho-pagina cabecalho-imagem">
        <img src={urlFoto(FOTOS.showroom2, 2000)} alt="" aria-hidden="true" />
        <div className="hero-veu" />
        <div className="container">
          <TituloSecao sobre="Nossa história" titulo="Paixão por automóveis" destaque="desde 2009." />
        </div>
      </section>

      <section className="secao">
        <div className="container sobre-resumo">
          <div>
            <TituloSecao
              sobre="Quem somos"
              titulo="Poucos carros,"
              destaque="escolhidos a dedo."
              texto="A Aurum nasceu da ideia de que comprar um carro de luxo merece o mesmo cuidado que o carro recebeu de quem o projetou. Por isso trabalhamos com estoque enxuto e conhecemos a história de cada unidade."
            />
            <ul className="lista-check">
              <li><FiCheckCircle /> Inspeção de 200 itens antes da venda</li>
              <li><FiCheckCircle /> Oficina própria com técnicos certificados</li>
              <li><FiCheckCircle /> Garantia estendida de até 24 meses</li>
            </ul>
          </div>
          <Revelar className="sobre-imagens">
            <img src={urlFoto(FOTOS.showroom3, 1000)} alt="Carros expostos no showroom" loading="lazy" />
          </Revelar>
        </div>
      </section>

      <section className="secao secao-escura">
        <div className="container">
          <div className="numeros numeros-largos">
            <Numero valor={15} sufixo="+" rotulo="anos de mercado" />
            <Numero valor={1200} sufixo="+" rotulo="carros entregues" />
            <Numero valor={40} rotulo="marcas atendidas" />
            <Numero valor={98} sufixo="%" rotulo="clientes que voltam" />
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <div className="grade-diferenciais grade-tres">
            {VALORES.map((v, i) => (
              <Revelar key={v.titulo} atraso={i * 100} className="diferencial">
                <v.icone />
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao-escura">
        <div className="container">
          <TituloSecao centro sobre="Trajetória" titulo="Marcos da" destaque="Aurum." />
          <ol className="linha-tempo">
            {MARCOS.map((m, i) => (
              <Revelar key={m.ano} como="li" atraso={i * 120}>
                <span>{m.ano}</span>
                <p>{m.texto}</p>
              </Revelar>
            ))}
          </ol>
          <Revelar className="centro-bloco">
            <Link to="/estoque" className="botao botao-ouro">Ver estoque <FiArrowRight /></Link>
          </Revelar>
        </div>
      </section>

      <section className="secao creditos">
        <div className="container">
          <h2 className="subtitulo">Créditos das fotos</h2>
          <p>
            Projeto fictício de portfólio. Fotos do <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>, por: {creditos().join(', ')}.
          </p>
        </div>
      </section>
    </div>
  );
}
