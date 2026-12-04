// Seleções de flats por característica buscada. Os ids são escolhidos à mão, só
// quando o título ou a descrição do anúncio afirmam a característica.
import { FLATS } from "./flats";

export type Selecao = {
  slug: string;
  nome: string;
  title: string;
  description: string;
  h1: string;
  resposta: string;
  ids: number[];
  destinos: string[]; // slugs das páginas de destino que apontam para cá
  dica: { titulo: string; texto: string };
  faq: { q: string; a: string }[];
};

export const SELECOES: Selecao[] = [
  {
    slug: "piscina-privativa",
    nome: "Flats com piscina privativa",
    title: "Flat com piscina privativa em Porto e Tamandaré",
    description:
      "Flats com piscina privativa em Porto de Galinhas e Tamandaré para temporada. Veja fotos, disponibilidade e reserve pelo WhatsApp.",
    h1: "Flats com piscina privativa em Porto de Galinhas e Tamandaré",
    resposta:
      "A Meu Flat na Praia aluga por temporada flats com piscina privativa, de uso só de quem se hospeda, em Porto de Galinhas e em Tamandaré (PE). Em Tamandaré, a opção é um apartamento de 2 quartos para até 6 pessoas, com piscina de 6 m no terraço.",
    ids: [3, 12, 8],
    destinos: ["porto-de-galinhas", "tamandare"],
    dica: {
      titulo: "Privativa ou do condomínio?",
      texto:
        "A piscina privativa fica dentro da área do próprio flat. A do condomínio é dividida com outros hóspedes. Muitos anúncios têm apenas a do condomínio, então confira a descrição antes de reservar.",
    },
    faq: [
      {
        q: "Há flat com piscina privativa em Porto de Galinhas?",
        a: "Sim. Há flats de 1 quarto com piscina privativa em Porto de Galinhas, para até 4 pessoas. Confira a disponibilidade nas suas datas.",
      },
      {
        q: "Há flat com piscina privativa em Tamandaré?",
        a: "Sim, um apartamento de 2 quartos com piscina de 6 m no terraço, para até 6 pessoas.",
      },
    ],
  },
  {
    slug: "centro-de-porto-de-galinhas",
    nome: "Flats no centro de Porto de Galinhas",
    title: "Flat no centro de Porto de Galinhas",
    description:
      "Flats no centro de Porto de Galinhas para temporada: faça praia, restaurantes e comércio a pé. Veja disponibilidade e reserve.",
    h1: "Flats no centro de Porto de Galinhas",
    resposta:
      "Os flats da Meu Flat na Praia no centro de Porto de Galinhas permitem ir a pé à Vila, aos restaurantes e à praia das piscinas naturais. Alguns ficam a cerca de 50 m do mar, conforme o anúncio.",
    ids: [1, 2, 3, 7, 9, 11, 12],
    destinos: ["porto-de-galinhas"],
    dica: {
      titulo: "Antes de escolher",
      texto:
        "O centro concentra o movimento, principalmente na alta temporada. A distância até a praia muda de um flat para outro, e há anúncio com acesso por escada. Leia a descrição e a lista de lugares próximos.",
    },
    faq: [
      {
        q: "Preciso de carro ficando no centro de Porto de Galinhas?",
        a: "Para praia, restaurantes e comércio da Vila, não. Para passeios em outras praias, o carro ou um transporte contratado ajuda.",
      },
    ],
  },
  {
    slug: "perto-do-mar",
    nome: "Flats perto do mar",
    title: "Flat perto do mar em Porto de Galinhas e região",
    description:
      "Flats perto do mar em Porto de Galinhas, Tamandaré e Carneiros. Veja fotos, disponibilidade e total da estadia e reserve.",
    h1: "Flats perto do mar em Porto de Galinhas, Tamandaré e Carneiros",
    resposta:
      "A Meu Flat na Praia aluga flats de frente para o mar ou a poucos passos dele em Porto de Galinhas, Tamandaré e Praia dos Carneiros (PE). A distância e a vista variam, e cada anúncio informa a sua.",
    ids: [1, 2, 3, 4, 5, 6, 10, 11],
    destinos: ["porto-de-galinhas", "tamandare", "praia-dos-carneiros"],
    dica: {
      titulo: "Perto do mar não é o mesmo que vista para o mar",
      texto:
        "Um flat pode ficar a poucos metros da praia sem ter vista da janela ou da varanda. Se a vista for importante, confira as fotos e confirme pelo WhatsApp antes de reservar.",
    },
    faq: [
      {
        q: "Há flat de frente para o mar?",
        a: "Há anúncios de frente para o mar ou para o calçadão. Veja as fotos de cada um e confirme a vista da unidade pelo WhatsApp.",
      },
    ],
  },
];

export const getSelecao = (slug: string) => SELECOES.find((s) => s.slug === slug) ?? null;

export const flatsDaSelecao = (s: Selecao) => FLATS.filter((f) => s.ids.includes(f.id));
