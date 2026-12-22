/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Gabi Hair Barbearia",
  brand: "Gabi Hair",
  label: "Barbearia",
  theme: "gabi",
  headline: "Seu corte. Seu estilo.",
  subtitle:
    "Cortes masculinos e cuidados de barba na Vila Bom Princípio. Consulte a agenda e escolha o atendimento.",
  cta: "Consultar pelo WhatsApp",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99480-0456",
  number: "5551994800456",
  whatsapp: true,
  address: "Rua Santo Antônio, 201",
  district: "Vila Bom Princípio",
  social: "https://www.instagram.com/gabihairbarbearia/",
  socialLabel: "Instagram",
  intro:
    "Barbearia em Cachoeirinha com opções de corte masculino, infantil e cuidados de barba divulgadas em fontes comerciais.",
  photo: "Barbeiro trabalhando em um corte masculino, imagem conceitual.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Corte masculino", "Escolha a referência para conversar com a equipe."],
    ["Atendimento infantil", "Consulte a disponibilidade para crianças."],
    ["Barba", "Combine o acabamento desejado."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "GH",
  phoneNumber: "5551994800456",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
