import { FOTOS as F } from './fotos.js';

// Estoque fictício. Preços e quilometragens são ilustrativos.
export const VEICULOS = [
  {
    slug: 'porsche-911-gt3-2024',
    marca: 'Porsche', modelo: '911', versao: 'GT3', ano: 2024, km: 3200, preco: 1_890_000,
    tipo: 'Esportivo', cor: 'Branco Carrara', motor: '4.0 boxer 6 cilindros aspirado', potencia: '510 cv',
    cambio: 'PDK 7 marchas', aceleracao: '3,4 s', combustivel: 'Gasolina', destaque: true,
    fotos: [F.gt3, F.gt3Loja, F.porscheVolante],
    descricao:
      'O 911 mais focado em pista que ainda roda bem na rua. Motor aspirado que gira até 9.000 rpm, aerofólio pescoço de cisne e pacote Clubsport. Único dono, revisões na rede autorizada.',
  },
  {
    slug: 'porsche-taycan-turbo-s-2024',
    marca: 'Porsche', modelo: 'Taycan', versao: 'Turbo S', ano: 2024, km: 8500, preco: 1_150_000,
    tipo: 'Sedã', cor: 'Prata GT', motor: 'Dois motores elétricos, tração integral', potencia: '761 cv (overboost)',
    cambio: 'Automático 2 velocidades', aceleracao: '2,8 s', combustivel: 'Elétrico', destaque: false,
    fotos: [F.taycan, F.taycan2, F.porscheRoda],
    descricao:
      'Sedã elétrico com desempenho de superesportivo. Bateria de 93 kWh, carregamento rápido de até 270 kW, teto panorâmico e som Burmester. Garantia de fábrica da bateria vigente.',
  },
  {
    slug: 'ferrari-f8-tributo-2022',
    marca: 'Ferrari', modelo: 'F8', versao: 'Tributo', ano: 2022, km: 6900, preco: 3_290_000,
    tipo: 'Esportivo', cor: 'Rosso Corsa', motor: 'V8 3.9 biturbo', potencia: '720 cv',
    cambio: 'Dupla embreagem 7 marchas', aceleracao: '2,9 s', combustivel: 'Gasolina', destaque: true,
    fotos: [F.f8, F.f8Frente, F.interiorVermelho],
    descricao:
      'Homenagem ao V8 mais premiado da Ferrari. Interior em couro com costuras contrastantes, freios de carbono-cerâmica e lift no eixo dianteiro. Manutenção em dia, com histórico completo.',
  },
  {
    slug: 'lamborghini-huracan-evo-2023',
    marca: 'Lamborghini', modelo: 'Huracán', versao: 'EVO', ano: 2023, km: 4100, preco: 3_150_000,
    tipo: 'Esportivo', cor: 'Arancio Borealis', motor: 'V10 5.2 aspirado', potencia: '640 cv',
    cambio: 'Dupla embreagem 7 marchas', aceleracao: '2,9 s', combustivel: 'Gasolina', destaque: true,
    fotos: [F.huracan, F.huracan2, F.interiorEsportivo],
    descricao:
      'V10 aspirado com o som que define a marca. Tração integral, esterçamento nas quatro rodas e escapamento esportivo. Pintura protegida com PPF desde a entrega.',
  },
  {
    slug: 'lamborghini-urus-s-2024',
    marca: 'Lamborghini', modelo: 'Urus', versao: 'S', ano: 2024, km: 2800, preco: 3_450_000,
    tipo: 'SUV', cor: 'Nero Noctis', motor: 'V8 4.0 biturbo', potencia: '666 cv',
    cambio: 'Automático 8 marchas', aceleracao: '3,5 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.urus, F.urus2],
    descricao:
      'O SUV com alma de superesportivo. Suspensão a ar adaptativa, rodas de 23", bancos com massagem e seis modos de condução. Praticamente zero.',
  },
  {
    slug: 'mclaren-720s-2021',
    marca: 'McLaren', modelo: '720S', versao: 'Performance', ano: 2021, km: 9800, preco: 2_690_000,
    tipo: 'Esportivo', cor: 'Supernova Silver', motor: 'V8 4.0 biturbo', potencia: '720 cv',
    cambio: 'Dupla embreagem 7 marchas', aceleracao: '2,9 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.mclaren, F.mclaren2],
    descricao:
      'Monocélula de fibra de carbono, portas diédricas e suspensão hidráulica interligada. Pacote Performance com acabamento em carbono aparente.',
  },
  {
    slug: 'mercedes-amg-g63-2024',
    marca: 'Mercedes-AMG', modelo: 'G 63', versao: '4MATIC', ano: 2024, km: 5500, preco: 1_990_000,
    tipo: 'SUV', cor: 'Preto Obsidiana', motor: 'V8 4.0 biturbo', potencia: '585 cv',
    cambio: 'Automático 9 marchas', aceleracao: '4,5 s', combustivel: 'Gasolina', destaque: true,
    fotos: [F.g63, F.g63b, F.g63c],
    descricao:
      'O ícone fora de estrada em versão AMG. Três bloqueios de diferencial, pacote Night, rodas de 22" e interior em couro Nappa. Blindagem nível III-A opcional.',
  },
  {
    slug: 'range-rover-autobiography-2024',
    marca: 'Land Rover', modelo: 'Range Rover', versao: 'Autobiography', ano: 2024, km: 7000, preco: 1_590_000,
    tipo: 'SUV', cor: 'Santorini Black', motor: 'V8 4.4 biturbo', potencia: '530 cv',
    cambio: 'Automático 8 marchas', aceleracao: '4,6 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.rangeRover, F.rangeRover2],
    descricao:
      'Luxo britânico com capacidade real fora de estrada. Bancos traseiros executivos, som Meridian Signature e suspensão a ar com leitura do terreno.',
  },
  {
    slug: 'rolls-royce-cullinan-2023',
    marca: 'Rolls-Royce', modelo: 'Cullinan', versao: 'Black Badge', ano: 2023, km: 3900, preco: 6_900_000,
    tipo: 'SUV', cor: 'Arctic White', motor: 'V12 6.75 biturbo', potencia: '600 cv',
    cambio: 'Automático 8 marchas', aceleracao: '4,9 s', combustivel: 'Gasolina', destaque: true,
    fotos: [F.cullinan, F.rollsEmblema],
    descricao:
      'O SUV mais exclusivo do mundo. Teto com céu estrelado, portas com fechamento elétrico, mesas de piquenique retráteis e tapetes de lã de carneiro.',
  },
  {
    slug: 'aston-martin-dbs-2022',
    marca: 'Aston Martin', modelo: 'DBS', versao: 'Superleggera', ano: 2022, km: 6200, preco: 3_400_000,
    tipo: 'Cupê', cor: 'Hyper Red', motor: 'V12 5.2 biturbo', potencia: '725 cv',
    cambio: 'Automático 8 marchas', aceleracao: '3,4 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.dbs, F.dbs2],
    descricao:
      'Grand tourer com V12 e carroceria em fibra de carbono. Elegância de cupê clássico com 900 Nm de torque disponíveis desde as 1.800 rpm.',
  },
  {
    slug: 'audi-r8-v10-performance-2023',
    marca: 'Audi', modelo: 'R8', versao: 'V10 Performance', ano: 2023, km: 5100, preco: 1_590_000,
    tipo: 'Esportivo', cor: 'Cinza Daytona', motor: 'V10 5.2 aspirado', potencia: '620 cv',
    cambio: 'S tronic 7 marchas', aceleracao: '3,1 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.r8, F.r8b, F.r8c],
    descricao:
      'Última geração do R8 com o V10 aspirado compartilhado com o Huracán. Tração quattro, freios de cerâmica e cockpit virtual. Unidade de colecionador.',
  },
  {
    slug: 'bmw-m4-competition-2024',
    marca: 'BMW', modelo: 'M4', versao: 'Competition', ano: 2024, km: 4300, preco: 849_900,
    tipo: 'Cupê', cor: 'Isle of Man Green', motor: '6 cilindros 3.0 biturbo', potencia: '530 cv',
    cambio: 'M Steptronic 8 marchas', aceleracao: '3,5 s', combustivel: 'Gasolina', destaque: false,
    fotos: [F.m4, F.m4b],
    descricao:
      'Cupê esportivo para o dia a dia. Tração M xDrive, bancos concha em carbono e modo de drift com analisador de pista. Garantia de fábrica até 2027.',
  },
];

export const buscarVeiculo = (slug) => VEICULOS.find((v) => v.slug === slug);
