import { useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar.jsx';
import Rodape from './components/Rodape.jsx';
import Home from './pages/Home.jsx';
import Estoque from './pages/Estoque.jsx';
import Veiculo from './pages/Veiculo.jsx';
import Sobre from './pages/Sobre.jsx';
import Contato from './pages/Contato.jsx';
import NaoEncontrado from './pages/NaoEncontrado.jsx';
import { useRota } from './lib/hooks.js';
import { casarRota } from './lib/rotas.js';
import { linkWhatsApp } from './lib/catalogo.js';
import { EMPRESA } from './data/empresa.js';

const ROTAS = [
  { padrao: '/', pagina: () => <Home /> },
  { padrao: '/estoque', pagina: (_, query) => <Estoque query={query} /> },
  { padrao: '/veiculo/:slug', pagina: (p) => <Veiculo slug={p.slug} /> },
  { padrao: '/sobre', pagina: () => <Sobre /> },
  { padrao: '/contato', pagina: () => <Contato /> },
];

export default function App() {
  const { caminho, query } = useRota();

  // Topo da página a cada troca de rota (não ao mudar só os filtros).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [caminho]);

  let conteudo = <NaoEncontrado />;
  for (const rota of ROTAS) {
    const params = casarRota(rota.padrao, caminho);
    if (params) {
      conteudo = rota.pagina(params, query);
      break;
    }
  }

  return (
    <>
      <a className="pular" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>
        Pular para o conteúdo
      </a>
      <Navbar caminho={caminho} />
      <main id="conteudo" tabIndex={-1} key={caminho} className="transicao">
        {conteudo}
      </main>
      <Rodape />
      <a
        className="whatsapp-flutuante"
        href={linkWhatsApp(EMPRESA.whatsapp, 'Olá! Vim pelo site da Aurum Imports.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}
