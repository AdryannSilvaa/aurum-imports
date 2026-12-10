import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link } from './Basicos.jsx';
import { useRolou } from '../lib/hooks.js';

const ITENS = [
  { to: '/', rotulo: 'Home' },
  { to: '/estoque', rotulo: 'Estoque' },
  { to: '/sobre', rotulo: 'Sobre' },
  { to: '/contato', rotulo: 'Contato' },
];

export function Logo() {
  return (
    <span className="logo" aria-label="Aurum Imports">
      <span className="logo-a">AURUM</span>
      <span className="logo-b">IMPORTS</span>
    </span>
  );
}

export default function Navbar({ caminho }) {
  const rolou = useRolou();
  const [aberto, setAberto] = useState(false);

  useEffect(() => setAberto(false), [caminho]);
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
  }, [aberto]);

  const ativo = (to) => (to === '/' ? caminho === '/' : caminho.startsWith(to) || (to === '/estoque' && caminho.startsWith('/veiculo')));

  return (
    <header className={`navbar ${rolou || aberto ? 'solida' : ''}`}>
      <div className="container navbar-conteudo">
        <Link to="/" className="navbar-logo">
          <Logo />
        </Link>

        <nav className={`navbar-links ${aberto ? 'aberto' : ''}`} aria-label="Principal">
          {ITENS.map((item) => (
            <Link key={item.to} to={item.to} className={ativo(item.to) ? 'ativo' : ''} aria-current={ativo(item.to) ? 'page' : undefined}>
              {item.rotulo}
            </Link>
          ))}
          <Link to="/estoque" className="botao botao-ouro botao-pequeno navbar-cta">
            Ver estoque
          </Link>
        </nav>

        <button
          type="button"
          className="navbar-menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          onClick={() => setAberto((a) => !a)}
        >
          {aberto ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
