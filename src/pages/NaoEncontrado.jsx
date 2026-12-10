import { Link } from '../components/Basicos.jsx';
import { useTitulo } from '../lib/hooks.js';

export default function NaoEncontrado() {
  useTitulo('Página não encontrada · Aurum Imports');
  return (
    <div className="pagina nao-encontrado">
      <div className="container">
        <span className="sobretitulo">Erro 404</span>
        <h1>Esta página saiu <em>da pista.</em></h1>
        <p>O endereço não existe ou o veículo já foi vendido.</p>
        <Link to="/estoque" className="botao botao-ouro">Ver estoque</Link>
      </div>
    </div>
  );
}
