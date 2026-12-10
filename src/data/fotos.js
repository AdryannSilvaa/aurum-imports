// Fotos do Unsplash (licença gratuita: https://unsplash.com/license).
// Cada entrada guarda o id da foto e o autor, para os créditos na página Sobre e no README.

export const FOTOS = {
  hero: { id: '1611651338412-8403fa6e3599', autor: 'redcharlie' },
  gt3: { id: '1614162692292-7ac56d7f7f1e', autor: 'Laurent Perren' },
  gt3Loja: { id: '1613921568536-555645be4032', autor: 'Igor Costa' },
  porscheVolante: { id: '1615125468484-088e3dfcabb6', autor: 'Sten Rademaker' },
  taycan: { id: '1740098159737-73673d741ebb', autor: 'Samuel Hagger' },
  taycan2: { id: '1618213221550-c32da08997db', autor: 'Mitch Kemp' },
  taycan3: { id: '1777197503545-46245551cbb3', autor: 'Osman İçli' },
  porscheRoda: { id: '1615400369522-eecf20c01535', autor: 'Aarón González' },
  f8: { id: '1592198084033-aade902d1aae', autor: 'Brandon Atchison' },
  f8Frente: { id: '1783154955317-a4bf27e94e5f', autor: 'Milad Fakurian' },
  interiorVermelho: { id: '1549064233-945d7063292f', autor: 'Viktor Theo' },
  huracan: { id: '1612825173281-9a193378527e', autor: 'Krish Parmar' },
  huracan2: { id: '1657217674164-9cbf85acfc6d', autor: 'Marc Kleen' },
  interiorEsportivo: { id: '1679573084280-a8588dee1982', autor: 'Dekler Ph' },
  urus: { id: '1748189285388-c8852b6a7ed6', autor: 'Samuel Hagger' },
  urus2: { id: '1627140290942-7c8f9f56e870', autor: 'Mos Sukjaroenkraisri' },
  mclaren: { id: '1617335692042-7a3779b8e050', autor: 'Wes Tindel' },
  mclaren2: { id: '1689596323441-94fe62ac5f0c', autor: 'Ino Pascual' },
  g63: { id: '1648413653877-ade5eefd2f1b', autor: 'D Panyukov' },
  g63b: { id: '1648413653819-7c0fd93e8e6a', autor: 'D Panyukov' },
  g63c: { id: '1669428800842-5f1d3645cef2', autor: 'Lum Lumi' },
  rangeRover: { id: '1637859460045-ac3ae9ced99d', autor: 'Chris Swann' },
  rangeRover2: { id: '1549632891-a0bea6d0355b', autor: 'Michael Heuser' },
  cullinan: { id: '1628901341130-4f2255b326f2', autor: 'Ariel Blanco' },
  rollsEmblema: { id: '1581966451257-a5c7c5afa833', autor: 'Joe Darams' },
  dbs: { id: '1715621870807-9e587490502e', autor: 'Justin Wolff' },
  dbs2: { id: '1611656825455-391f7cc38b9b', autor: 'Samuel Girven' },
  r8: { id: '1603584173870-7f23fdae1b7a', autor: 'Tyler Clemmensen' },
  r8b: { id: '1765974074608-69de82e52afc', autor: 'Puscas Adryan' },
  r8c: { id: '1629450646259-1497be420f99', autor: 'Damian Ochrymowicz' },
  m4: { id: '1711711112606-d08c2f2190b7', autor: 'Nitish Nayak' },
  m4b: { id: '1762803942915-033c7f0ea82b', autor: 'Samuel Hagger' },
  showroom: { id: '1618642624018-a370cbf3cd80', autor: 'zero take' },
  showroom2: { id: '1731740669551-5404a8407641', autor: 'Rana Singh' },
  showroom3: { id: '1694026078756-3743e4b9a09c', autor: 'lucas clarysse' },
  interiorCouro: { id: '1601673632676-12f89e430aa3', autor: 'Stephan Louis' },
};

/** URL otimizada da foto no CDN do Unsplash. */
export function urlFoto(foto, largura = 1200) {
  return `https://images.unsplash.com/photo-${foto.id}?auto=format&fit=crop&w=${largura}&q=80`;
}

export function creditos() {
  const vistos = new Map();
  for (const foto of Object.values(FOTOS)) vistos.set(foto.autor, (vistos.get(foto.autor) ?? 0) + 1);
  return [...vistos.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
