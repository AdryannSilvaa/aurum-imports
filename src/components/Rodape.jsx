import { FiClock, FiInstagram, FiMail, FiMapPin, FiPhone, FiYoutube } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from './Basicos.jsx';
import { Logo } from './Navbar.jsx';
import { EMPRESA } from '../data/empresa.js';
import { linkWhatsApp } from '../lib/catalogo.js';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape-grade">
        <div>
          <Logo />
          <p className="rodape-texto">
            Curadoria de veículos de luxo importados, com procedência garantida, financiamento sob medida e entrega em todo o Brasil.
          </p>
          <div className="rodape-redes">
            <a href={EMPRESA.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
            <a href={EMPRESA.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><FiYoutube /></a>
            <a href={linkWhatsApp(EMPRESA.whatsapp, 'Olá! Vim pelo site da Aurum Imports.')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>

        <div>
          <h4>Navegação</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/estoque">Estoque</Link></li>
            <li><Link to="/sobre">Sobre nós</Link></li>
            <li><Link to="/contato">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contato</h4>
          <ul className="rodape-contato">
            <li><FiMapPin /> <span>{EMPRESA.endereco}<br />{EMPRESA.cidade}</span></li>
            <li><FiPhone /> <span>{EMPRESA.telefone}</span></li>
            <li><FiMail /> <span>{EMPRESA.email}</span></li>
          </ul>
        </div>

        <div>
          <h4>Horário</h4>
          <ul className="rodape-contato">
            {EMPRESA.horario.map((h) => (
              <li key={h.dias}><FiClock /> <span><strong>{h.dias}</strong><br />{h.horas}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container rodape-base">
        <span>© {new Date().getFullYear()} {EMPRESA.nome}. Projeto fictício de portfólio.</span>
        <span>Fotos: Unsplash · <Link to="/sobre">créditos</Link></span>
      </div>
    </footer>
  );
}
