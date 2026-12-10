// Dados de contato, fotos e textos que mudam com o tempo. O resto do site se ajusta sozinho.
export const site = {
  nome: "Ana Clara de Azevedo Nóbrega",
  nomeCurto: "Ana Clara Nóbrega",
  cidade: "Goiânia, GO",
  // CRP da 9ª Região (Goiás). Ex.: "09/12345". Preenchido, aparece no rodapé ao lado do nome.
  // O Código de Ética do CFP exige o CRP em toda divulgação de serviços de psicologia.
  crp: "",
  // Somente números, com DDI e DDD. Ex.: "5562999999999".
  whatsapp: "5562999477002",
  // Retrato do topo: arquivo em public/.
  foto: "/retrato.jpg",
  // Usuário do Instagram, sem @.
  instagram: "psi.anaclaranobrega",
  // Carrossel "Minha trajetória". Coloque cada foto em public/trajetoria/ e escreva o caminho.
  // alt: descrição da imagem para leitores de tela. legenda: o texto embaixo da foto.
  // posicao: qual parte da foto fica visível no recorte (ex.: "center 25%" puxa para cima).
  // Para mais fotos, é só acrescentar itens.
  trajetoria: [
    {
      foto: "/trajetoria/foto_merito.jpeg",
      posicao: "center 25%",
      alt: "Ana Clara com o certificado de Mérito Acadêmico Magna Cum Laude",
      legenda: "Mérito Acadêmico Magna Cum Laude · PUC Goiás",
    },
    {
      foto: "/trajetoria/foto_tcc.jpeg",
      posicao: "center 40%",
      alt: "Ana Clara após a defesa do TCC",
      legenda: "TCC defendido e aprovado com nota máxima",
    },
    {
      foto: "/trajetoria/foto_inspiretcc.jpg",
      posicao: "center 30%",
      alt: "Ana Clara com o certificado do curso InspireTCC",
      legenda: "Curso InspireTCC: da teoria ao consultório · 24 horas",
    },
  ],
};

const mensagem = "Olá, Ana Clara! Estou procurando acompanhamento psicológico e gostaria de conversar com você para entender melhor como funcionam seus atendimentos \u{1F90D}";

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const instagramHref = `https://www.instagram.com/${site.instagram}`;
