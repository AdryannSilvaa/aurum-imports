import { FiArrowRight, FiAward, FiCreditCard, FiKey, FiShield, FiTruck, FiChevronDown } from 'react-icons/fi';
import { Link, Revelar, TituloSecao, Numero } from '../components/Basicos.jsx';
import CardVeiculo from '../components/CardVeiculo.jsx';
import { VEICULOS } from '../data/veiculos.js';
import { FOTOS, urlFoto } from '../data/fotos.js';
import { EMPRESA } from '../data/empresa.js';
import { linkWhatsApp, marcasDisponiveis, ordenarVeiculos } from '../lib/catalogo.js';
import { useTitulo } from '../lib/hooks.js';

const DIFERENCIAIS = [
  { icone: FiShield, titulo: 'Procedência garantida', texto: 'Laudo cautelar, histórico de revisões e documentação conferida em cada unidade.' },
  { icone: FiCreditCard, titulo: 'Financiamento sob medida', texto: 'Entrada flexível, prazos de até 60 meses e aceitamos seu carro na troca.' },
  { icone: FiTruck, titulo: 'Entrega em todo o Brasil', texto: 'Transporte em caminhão fechado, com seguro, até a porta da sua casa.' },
  { icone: FiKey, titulo: 'Consultoria exclusiva', texto: 'Um consultor dedicado do primeiro contato até a entrega das chaves.' },
];

const PASSOS = [
  { n: '01', titulo: 'Escolha', texto: 'Navegue pelo estoque ou conte para nós o carro dos seus sonhos.' },
  { n: '02', titulo: 'Conheça', texto: 'Agende uma visita ao showroom ou receba um vídeo detalhado do veículo.' },
  { n: '03', titulo: 'Negocie', texto: 'Simule o financiamento, avalie sua troca e feche com transparência.' },
  { n: '04', titulo: 'Receba', texto: 'Documentação pronta e entrega com hora marcada, onde você estiver.' },
];

export default function Home() {
  useTitulo('Aurum Imports · Carros de luxo em São Paulo');
  const destaques = ordenarVeiculos(VEICULOS, 'destaque').slice(0, 6);
  const marcas = marcasDisponiveis(VEICULOS);

  return (
    <>
      <section className="hero">
        <img className="hero-fundo" src={urlFoto(FOTOS.hero, 2000)} alt="" aria-hidden="true" fetchpriority="high" />
        <div className="hero-veu" />
        <div className="container hero-conteudo">
          <span className="sobretitulo entrar" style={{ animationDelay: '150ms' }}>{EMPRESA.slogan}</span>
          <h1 className="entrar" style={{ animationDelay: '300ms' }}>
            O extraordinário <em>ao seu alcance.</em>
          </h1>
          <p className="entrar" style={{ animationDelay: '450ms' }}>
            Curadoria exclusiva dos veículos de luxo mais desejados do mundo. Procedência garantida, financiamento personalizado e entrega premium.
          </p>
          <div className="hero-botoes entrar" style={{ animationDelay: '600ms' }}>
            <Link to="/estoque" className="botao botao-ouro">Ver estoque <FiArrowRight /></Link>
            <a className="botao botao-contorno" href={linkWhatsApp(EMPRESA.whatsapp, 'Olá! Gostaria de falar com um consultor da Aurum Imports.')} target="_blank" rel="noreferrer">
              Falar com consultor
            </a>
          </div>
        </div>
        <a href="#destaques" className="hero-rolar" aria-label="Ver destaques" onClick={(e) => { e.preventDefault(); document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth' }); }}>
          <FiChevronDown />
        </a>
      </section>

      <section className="faixa-marcas" aria-label="Marcas no estoque">
        <div className="faixa-trilho">
          {[...marcas, ...marcas].map((m, i) => <span key={`${m}-${i}`}>{m}</span>)}
        </div>
      </section>

      <section className="secao" id="destaques">
        <div className="container">
          <div className="secao-topo">
            <TituloSecao sobre="Seleção da semana" titulo="Veículos em" destaque="destaque" />
            <Revelar><Link to="/estoque" className="link-seta">Ver todo o estoque <FiArrowRight /></Link></Revelar>
          </div>
          <div className="grade-veiculos">
            {destaques.map((v, i) => <CardVeiculo key={v.slug} veiculo={v} atraso={(i % 3) * 120} />)}
          </div>
        </div>
      </section>

      <section className="secao secao-escura">
        <div className="container sobre-resumo">
          <Revelar className="sobre-imagens">
            <img src={urlFoto(FOTOS.showroom, 1000)} alt="Showroom da Aurum Imports" loading="lazy" />
            <img src={urlFoto(FOTOS.interiorCouro, 700)} alt="Interior em couro de um carro de luxo" loading="lazy" className="sobre-imagem-menor" />
            <div className="sobre-selo"><FiAward /><span>Desde<br /><strong>2009</strong></span></div>
          </Revelar>
          <div>
            <TituloSecao
              sobre="Sobre a Aurum"
              titulo="Mais que uma concessionária,"
              destaque="uma curadoria."
              texto="Cada carro do nosso estoque é escolhido a dedo e passa por inspeção de 200 itens antes de chegar ao showroom. Trabalhamos com poucas unidades para conhecer cada uma em detalhe."
            />
            <div className="numeros">
              <Numero valor={15} sufixo="+" rotulo="anos de mercado" />
              <Numero valor={1200} sufixo="+" rotulo="carros entregues" />
              <Numero valor={98} sufixo="%" rotulo="clientes que voltam" />
            </div>
            <Revelar><Link to="/sobre" className="link-seta">Conheça nossa história <FiArrowRight /></Link></Revelar>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <TituloSecao centro sobre="Por que a Aurum" titulo="Uma experiência à altura" destaque="do seu carro." />
          <div className="grade-diferenciais">
            {DIFERENCIAIS.map((d, i) => (
              <Revelar key={d.titulo} atraso={i * 100} className="diferencial">
                <d.icone />
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao-escura">
        <div className="container">
          <TituloSecao centro sobre="Como funciona" titulo="Do primeiro contato" destaque="às chaves na mão." />
          <ol className="passos">
            {PASSOS.map((p, i) => (
              <Revelar key={p.n} como="li" atraso={i * 120} className="passo">
                <span className="passo-numero">{p.n}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta">
        <img src={urlFoto(FOTOS.showroom3, 1800)} alt="" aria-hidden="true" loading="lazy" />
        <div className="cta-veu" />
        <Revelar className="container cta-conteudo">
          <h2>Não encontrou o carro que procura?</h2>
          <p>Fazemos a busca e a importação sob encomenda. Conte o modelo, a cor e o prazo.</p>
          <a className="botao botao-ouro" href={linkWhatsApp(EMPRESA.whatsapp, 'Olá! Gostaria de encomendar um veículo.')} target="_blank" rel="noreferrer">
            Encomendar um veículo <FiArrowRight />
          </a>
        </Revelar>
      </section>
    </>
  );
}
