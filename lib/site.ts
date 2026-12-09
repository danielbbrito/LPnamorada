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
  // Carrossel "Minha trajetória". Coloque cada foto em public/trajetoria/ e escreva o caminho.
  // legenda: o que a foto mostra. Ex.: "Formatura em Psicologia na PUC Goiás, com mérito Magna Cum Laude".
  // alt: descrição da imagem para leitores de tela. Ex.: "Ana Clara de beca, segurando o diploma".
  // Foto vazia mostra um espaço reservado; legenda vazia mostra uma lacuna a preencher.
  // Para mais fotos, é só acrescentar itens.
  trajetoria: [
    { foto: "/trajetoria/foto_merito.jpeg", alt: "", legenda: "Formada com Mérito Acadêmico Magna Cum Laude" },
    { foto: "/trajetoria/foto_tcc.jpeg", alt: "", legenda: "TCC defendido e aprovado com nota máxima" },
  ],
};

const mensagem = "Olá, Ana Clara! Estou procurando acompanhamento psicológico e gostaria de conversar com você para entender melhor como funcionam seus atendimentos \u{1F90D}";

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
  : "#contato";

export const instagramHref = `https://www.instagram.com/${site.instagram}/`;
