// Dados de contato e registro. Preencha os campos vazios: o site se ajusta sozinho.
export const site = {
  nome: "Ana Clara de Azevedo Nóbrega",
  nomeCurto: "Ana Clara Nóbrega",
  cidade: "Goiânia, GO",
  // CRP da 9ª Região (Goiás). Ex.: "09/12345". Vazio mostra uma lacuna a preencher.
  crp: "",
  // Valor da sessão. Ex.: "R$ 180 por sessão". Vazio mostra uma lacuna a preencher.
  valor: "",
  // Duração de cada sessão. Ex.: "50 minutos". Vazio mostra uma lacuna a preencher.
  duracao: "",
  // Somente números, com DDI e DDD. Ex.: "5562999999999".
  whatsapp: "5562999477002",
  // Retrato: coloque o arquivo em public/ e escreva o caminho. Ex.: "/ana-clara.jpg" (vertical, 4:5).
  foto: "/foto_hero.jpeg",
  // Usuário do Instagram, sem @. Confirmar.
  instagram: "psi.anaclaranobrega",
};

const mensagem = "Olá, Ana Clara! Vi seu site e gostaria de agendar uma primeira conversa.";

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
  : "#contato";

export const instagramHref = `https://www.instagram.com/${site.instagram}/`;
