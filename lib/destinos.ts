// Conteúdo das páginas de destino do portal (hóspede). Sem preços, contagens ou
// notas: só o que é estável sobre o lugar e o que já está no cadastro dos flats.

export type DestinoPage = {
  slug: "porto-de-galinhas" | "tamandare" | "praia-dos-carneiros";
  filtro: "porto-de-galinhas" | "tamandare" | "carneiros";
  nome: string;
  title: string;
  description: string;
  h1: string;
  resposta: string; // primeiro parágrafo, autossuficiente (citável por IA)
  secoes: { titulo: string; texto: string }[];
  faq: { q: string; a: string }[];
  photo: string;
};

const FAQ_RESERVA = [
  {
    q: "Como faço a reserva?",
    a: "Escolha o flat e as datas, confira a disponibilidade e o total da estadia e toque em Reservar pelo WhatsApp. A equipe confirma a reserva com você.",
  },
  {
    q: "Qual o horário de check-in e check-out?",
    a: "Check-in a partir das 14h e check-out até as 11h.",
  },
  {
    q: "Posso levar animal de estimação?",
    a: "A regra muda de um flat para outro. Confirme pelo WhatsApp antes de reservar.",
  },
];

export const DESTINO_PAGES: DestinoPage[] = [
  {
    slug: "porto-de-galinhas",
    filtro: "porto-de-galinhas",
    nome: "Porto de Galinhas",
    title: "Flats em Porto de Galinhas para temporada",
    description:
      "Alugue flat em Porto de Galinhas, no centro e perto do mar. Veja fotos, disponibilidade e total da estadia e reserve pelo WhatsApp.",
    h1: "Flats em Porto de Galinhas para temporada",
    resposta:
      "A Meu Flat na Praia aluga por temporada flats equipados em Porto de Galinhas, praia do município de Ipojuca (PE). Há opções no centro e perto do mar, com cozinha, ar-condicionado e Wi-Fi, e a reserva é feita direto com a equipe pelo WhatsApp.",
    secoes: [
      {
        titulo: "Onde ficar em Porto de Galinhas",
        texto:
          "Ficar no centro permite ir a pé à praia, a restaurantes e ao comércio, sem depender de carro. Quem prefere sossego pode escolher um flat um pouco mais afastado do movimento. Em cada anúncio há a lista de lugares próximos com a distância.",
      },
      {
        titulo: "Piscinas naturais",
        texto:
          "As piscinas naturais aparecem na maré baixa, e o passeio de jangada sai da praia principal. Antes de escolher as datas, consulte a tábua de marés: o horário da maré baixa muda a cada dia.",
      },
      {
        titulo: "Como chegar",
        texto:
          "O aeroporto mais próximo é o do Recife (REC). O trajeto de carro até Porto de Galinhas leva em torno de uma hora, conforme o trânsito.",
      },
    ],
    faq: [
      {
        q: "Há flat para família ou grupo em Porto de Galinhas?",
        a: "Sim. Há flats que acomodam até 4 pessoas. Para até 6, veja o apartamento de 2 quartos em Tamandaré. Use o filtro de hóspedes na busca para ver os que atendem ao seu grupo.",
      },
      ...FAQ_RESERVA,
    ],
    photo: "/photos/destino-porto-de-galinhas.jpg",
  },
  {
    slug: "tamandare",
    filtro: "tamandare",
    nome: "Tamandaré",
    title: "Flats em Tamandaré (PE) para temporada",
    description:
      "Onde ficar em Tamandaré: flats equipados para temporada, perto da praia e de Carneiros. Veja disponibilidade e reserve pelo WhatsApp.",
    h1: "Flats em Tamandaré para temporada",
    resposta:
      "Em Tamandaré, no litoral sul de Pernambuco, a Meu Flat na Praia aluga flats equipados por temporada, incluindo opção na região da Praia dos Carneiros. É uma escolha para quem busca um destino mais tranquilo que Porto de Galinhas.",
    secoes: [
      {
        titulo: "Tamandaré ou Praia dos Carneiros?",
        texto:
          "A Praia dos Carneiros fica no município de Tamandaré. Ficar na cidade deixa mercados, padarias e restaurantes mais à mão. Ficar em Carneiros privilegia o contato direto com a praia e o rio, e costuma pedir mais deslocamento para compras.",
      },
      {
        titulo: "Como chegar",
        texto:
          "A partir do Recife, o acesso é de carro pelo litoral sul. Reserve cerca de duas horas de viagem, mais em feriados.",
      },
    ],
    faq: [
      {
        q: "Há flat com dois quartos em Tamandaré?",
        a: "Sim, há apartamento de 2 quartos em Tamandaré para até 6 pessoas. Confira a disponibilidade nas suas datas.",
      },
      ...FAQ_RESERVA,
    ],
    photo: "/photos/destino-tamandare.webp",
  },
  {
    slug: "praia-dos-carneiros",
    filtro: "carneiros",
    nome: "Praia dos Carneiros",
    title: "Hospedagem na Praia dos Carneiros",
    description:
      "Onde se hospedar na Praia dos Carneiros: flat equipado para temporada em Tamandaré (PE). Veja disponibilidade e reserve pelo WhatsApp.",
    h1: "Onde se hospedar na Praia dos Carneiros",
    resposta:
      "A Praia dos Carneiros fica em Tamandaré, no litoral sul de Pernambuco. A Meu Flat na Praia oferece hospedagem em flat equipado na região, uma alternativa a hotel e pousada para quem quer cozinha própria e mais espaço.",
    secoes: [
      {
        titulo: "O que conhecer",
        texto:
          "Carneiros é conhecida pelo coqueiral, pelo encontro do rio com o mar e pela capela de São Benedito, de frente para a praia. Passeios de barco saem da região. O banho muda bastante com a maré, então vale consultar a tábua de marés.",
      },
      {
        titulo: "Saindo de Porto de Galinhas",
        texto:
          "Dá para ir de carro e voltar no mesmo dia, com trajeto em torno de uma hora a uma hora e meia. Quem quer aproveitar a praia cedo, antes dos passeios chegarem, ganha dormindo em Carneiros ou em Tamandaré.",
      },
    ],
    faq: [
      {
        q: "Vale a pena dormir na Praia dos Carneiros?",
        a: "Vale para quem quer ver a praia no começo da manhã e no fim da tarde, fora do horário de maior movimento dos passeios de um dia.",
      },
      ...FAQ_RESERVA,
    ],
    photo: "/photos/destino-carneiros.webp",
  },
];

export const getDestinoPage = (slug: string) => DESTINO_PAGES.find((d) => d.slug === slug) ?? null;

export const destinoPath = (filtro: string) =>
  `/destinos/${DESTINO_PAGES.find((d) => d.filtro === filtro)?.slug ?? filtro}`;
