import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { Revelar, TituloSecao } from '../components/Basicos.jsx';
import { EMPRESA } from '../data/empresa.js';
import { linkWhatsApp } from '../lib/catalogo.js';
import { validarContato } from '../lib/contato.js';
import { useTitulo } from '../lib/hooks.js';

const ASSUNTOS = ['Quero comprar um veículo', 'Quero vender ou trocar meu carro', 'Financiamento', 'Agendar visita', 'Outro assunto'];


export default function Contato() {
  useTitulo('Contato · Aurum Imports');
  const [form, setForm] = useState({ nome: '', telefone: '', email: '', assunto: ASSUNTOS[0], mensagem: '' });
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  const mudar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }));

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validarContato(form);
    setErros(encontrados);
    if (Object.keys(encontrados).length) return;
    // Sem back-end: a mensagem vai pronta para o WhatsApp do consultor.
    const texto = `Olá, sou ${form.nome.trim()}. Assunto: ${form.assunto}.\n\n${form.mensagem.trim()}\n\nTelefone: ${form.telefone}${form.email ? `\nE-mail: ${form.email}` : ''}`;
    window.open(linkWhatsApp(EMPRESA.whatsapp, texto), '_blank', 'noopener');
    setEnviado(true);
  };

  return (
    <div className="pagina">
      <section className="cabecalho-pagina">
        <div className="container">
          <TituloSecao sobre="Contato" titulo="Vamos conversar sobre" destaque="o seu próximo carro." texto="Responda em poucos campos e um consultor retorna pelo WhatsApp." />
        </div>
      </section>

      <section className="container contato">
        <Revelar>
          <form className="formulario" onSubmit={enviar} noValidate>
            <div className="campo-duplo">
              <Campo rotulo="Nome" erro={erros.nome}>
                <input value={form.nome} onChange={mudar('nome')} autoComplete="name" />
              </Campo>
              <Campo rotulo="Telefone / WhatsApp" erro={erros.telefone}>
                <input value={form.telefone} onChange={mudar('telefone')} type="tel" autoComplete="tel" placeholder="(11) 99999-9999" />
              </Campo>
            </div>
            <div className="campo-duplo">
              <Campo rotulo="E-mail (opcional)" erro={erros.email}>
                <input value={form.email} onChange={mudar('email')} type="email" autoComplete="email" />
              </Campo>
              <Campo rotulo="Assunto">
                <select value={form.assunto} onChange={mudar('assunto')}>
                  {ASSUNTOS.map((a) => <option key={a}>{a}</option>)}
                </select>
              </Campo>
            </div>
            <Campo rotulo="Mensagem" erro={erros.mensagem}>
              <textarea rows="5" value={form.mensagem} onChange={mudar('mensagem')} placeholder="Ex.: procuro um SUV até R$ 2 milhões, 2023 ou mais novo." />
            </Campo>
            <button type="submit" className="botao botao-ouro"><FiSend /> Enviar pelo WhatsApp</button>
            {enviado && <p className="aviso-sucesso" role="status">Abrimos o WhatsApp com a sua mensagem. É só tocar em enviar.</p>}
          </form>
        </Revelar>

        <Revelar atraso={120} className="contato-lateral">
          <h2 className="subtitulo">Nosso showroom</h2>
          <ul className="rodape-contato">
            <li><FiMapPin /> <span>{EMPRESA.endereco}<br />{EMPRESA.cidade}</span></li>
            <li><FiPhone /> <span>{EMPRESA.telefone}</span></li>
            <li><FiMail /> <span>{EMPRESA.email}</span></li>
            {EMPRESA.horario.map((h) => <li key={h.dias}><FiClock /> <span><strong>{h.dias}:</strong> {h.horas}</span></li>)}
          </ul>
          <a className="botao botao-contorno" href={linkWhatsApp(EMPRESA.whatsapp, 'Olá! Vim pelo site da Aurum Imports.')} target="_blank" rel="noreferrer">
            <FaWhatsapp /> Chamar no WhatsApp
          </a>
        </Revelar>
      </section>

      <section className="mapa">
        <iframe title="Mapa do showroom" src={EMPRESA.mapa} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </div>
  );
}

function Campo({ rotulo, erro, children }) {
  return (
    <label className={`campo ${erro ? 'com-erro' : ''}`}>
      <span>{rotulo}</span>
      {children}
      {erro && <small role="alert">{erro}</small>}
    </label>
  );
}
