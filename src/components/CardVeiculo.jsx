import { FiArrowUpRight, FiCalendar, FiActivity } from 'react-icons/fi';
import { Link, Revelar } from './Basicos.jsx';
import { formatarKm, formatarPreco } from '../lib/catalogo.js';
import { urlFoto } from '../data/fotos.js';

export default function CardVeiculo({ veiculo, atraso = 0 }) {
  const v = veiculo;
  return (
    <Revelar atraso={atraso} className="card-veiculo">
      <Link to={`/veiculo/${v.slug}`} aria-label={`${v.marca} ${v.modelo} ${v.versao}, ${formatarPreco(v.preco)}`}>
        <div className="card-foto">
          <img
            src={urlFoto(v.fotos[0], 800)}
            srcSet={`${urlFoto(v.fotos[0], 600)} 600w, ${urlFoto(v.fotos[0], 1000)} 1000w`}
            sizes="(max-width: 700px) 100vw, 33vw"
            alt={`${v.marca} ${v.modelo} ${v.versao}`}
            loading="lazy"
          />
          <span className="card-tipo">{v.tipo}</span>
          {v.km < 5000 && <span className="card-selo">Baixa km</span>}
        </div>
        <div className="card-corpo">
          <span className="card-marca">{v.marca}</span>
          <h3>
            {v.modelo} <span>{v.versao}</span>
          </h3>
          <div className="card-info">
            <span><FiCalendar /> {v.ano}</span>
            <span><FiActivity /> {formatarKm(v.km)}</span>
            <span>{v.potencia}</span>
          </div>
          <div className="card-rodape">
            <strong>{formatarPreco(v.preco)}</strong>
            <span className="card-seta"><FiArrowUpRight /></span>
          </div>
        </div>
      </Link>
    </Revelar>
  );
}
