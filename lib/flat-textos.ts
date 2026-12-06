// Títulos e textos dos flats, escritos no site com fatos do cadastro e da ficha do
// condomínio (lib/condominios.ts). Substituem os do motor sem se perder na importação.
// O slug continua o do motor. A primeira frase do summary vira a meta description:
// manter com até 155 caracteres.

export const FLAT_TEXTOS: Record<number, { title: string; summary: string; space: string; houseRules?: string }> = {
  1: {
    title: "Flat com varanda gourmet no centro de Porto de Galinhas",
    summary:
      "Flat de 1 quarto no Porto Kai Residence, no centro de Porto de Galinhas, a cerca de 50 m do mar, para até 4 hóspedes.\n\nTem cama de casal no quarto, sofá-cama na sala, cozinha equipada, ar-condicionado, Wi-Fi e varanda com área gourmet. Restaurantes, lojas, supermercados e farmácias ficam no entorno.",
    space:
      "O Porto Kai Residence foi entregue em 2024 e tem piscina com vista para o mar, academia, estacionamento, elevador, recepção e área gourmet. Check-in às 14h e check-out às 11h.",
  },
  2: {
    title: "Flat de 1 quarto a 50 m do mar no centro de Porto de Galinhas",
    summary:
      "Flat de 1 quarto no Porto Kai Residence, no centro de Porto de Galinhas, a cerca de 50 m do mar, para até 4 hóspedes.\n\nTem quarto privativo com cama de casal, sofá-cama de casal na sala, cozinha equipada, ar-condicionado, Wi-Fi e varanda.",
    space:
      "O Porto Kai Residence foi entregue em 2024 e tem piscina com vista para o mar, academia, estacionamento, elevador, recepção e área gourmet. Check-in às 14h e check-out às 11h.",
    houseRules:
      "Informações importantes sobre a estadia\nAPARTAMENTO PARA NÃO FUMANTES, SEM EXCEÇÃO\nEste apartamento é exclusivo para não fumantes. Caso seja detectado cheiro, vestígio ou haja denúncia de fumo, será cobrada imediatamente uma multa de R$ 500,00 para cobrir os custos de limpeza e desodorização.\nPreservar a qualidade do ambiente é um compromisso nosso com todos os hóspedes.\nEsta unidade não é um hotel. Por isso, não fornecemos itens de higiene pessoal, como sabonete, shampoo, condicionador, escova ou pasta de dente. Alimentos, bebidas e insumos para cozinhar (sal, óleo, açúcar, café etc.) também não estão incluídos.\nFornecemos roupa de cama e banho conforme a quantidade de hóspedes da reserva, sem reposição durante a estadia.\nRecomendamos que os hóspedes tragam os itens de uso pessoal e os mantimentos de que precisarem. O apartamento é equipado para uma estadia confortável e tranquila.\nPor segurança, apenas os hóspedes registrados podem acessar o prédio. Não são permitidas visitas.\nTodos os hóspedes devem enviar ao anfitrião, antes da chegada, uma foto do documento oficial de identificação (RG ou CNH). Sem isso, o acesso ao condomínio não será liberado.\nNão aceitamos reservas em nome de terceiros. A reserva deve estar no nome do hóspede titular que ficará no apartamento.",
  },
  3: {
    title: "Flat com piscina privativa no centro de Porto de Galinhas",
    summary:
      "Flat de 45 m² com piscina privativa no Paulo Brito Residence, em Porto de Galinhas, a cerca de 100 m da praia.\n\nFica a duas ruas da Rua das Sombrinhas e acomoda até 4 hóspedes, com cama de casal no quarto privativo, sofá-cama na sala, cozinha, ar-condicionado e Wi-Fi.",
    space:
      "O Paulo Brito Residence foi entregue em 2024 e tem rooftop com piscina, garagem e elevadores. Check-in às 14h e check-out às 11h.",
  },
  4: {
    title: "Flat com varanda na orla de Tamandaré, a 20 m do mar",
    summary:
      "Studio com varanda para até 5 hóspedes no Maré Alta Beach Hall, no centro de Tamandaré (PE), a cerca de 20 m do mar.\n\nFica no calçadão da orla. Tem cama de casal, cama de solteiro, sofá-cama, cozinha, ar-condicionado e Wi-Fi.",
    space:
      "O condomínio foi entregue em 2024 e tem recepção 24h, restaurante, minimercado, salão de jogos e várias piscinas. O café da manhã é pago à parte. A churrasqueira precisa ser reservada na recepção. Check-in às 14h e check-out às 11h.",
  },
  5: {
    title: "Flat frente mar com varanda em Porto de Galinhas",
    summary:
      "Flat de 1 quarto com varanda e vista frontal do mar no Ocean Blue, em Porto de Galinhas, a cerca de 20 m da praia.\n\nAcomoda até 3 hóspedes, com cama de casal no quarto privativo e sofá-cama na sala. Tem cozinha, ar-condicionado e Wi-Fi. Fica na área dos grandes resorts.",
    space:
      "O Ocean Blue foi entregue em 2024 e tem rooftop com piscina e vista de 360º do mar, além de garagem. Check-in às 14h e check-out às 11h.",
  },
  6: {
    title: "Studio a 30 m da praia com varanda em Porto de Galinhas",
    summary:
      "Studio de 21 m² para até 3 hóspedes no Ora Beach Residence, em Porto de Galinhas, a cerca de 30 m da praia.\n\nTem cama queen, cozinha, ar-condicionado, Wi-Fi, Smart TV, varanda e vista lateral do mar. Fica na área mais residencial, a cerca de 1,2 km do centro.",
    space:
      "O Ora Beach Residence foi entregue em 2025 e tem restaurante com café da manhã opcional, recepção 24h, academia, coworking e piscina no rooftop. Check-in às 14h e check-out às 11h.",
  },
  7: {
    title: "Duplex no centro de Porto de Galinhas com piscina",
    summary:
      "Duplex de 26 m² com 1 quarto para até 3 hóspedes no Harbor Living, no centro de Porto de Galinhas, a 500 m da praia.\n\nO quarto fica no mezanino e o acesso é por escada: não é recomendado para idosos ou pessoas com mobilidade reduzida. Tem cama de casal, sofá-cama, cozinha compacta, ar-condicionado nos dois andares e Wi-Fi.",
    space:
      "O Harbor Living foi entregue em 2025 e tem recepção 24h, restaurante, lavanderia, academia, coworking, brinquedoteca e piscina. O café da manhã não está incluído na diária. Check-in às 14h e check-out às 11h.",
  },
  8: {
    title: "Apartamento de 2 quartos com piscina privativa em Tamandaré",
    summary:
      "Apartamento de 2 quartos com piscina privativa no Terraza Tamandaré, para até 6 hóspedes, a cerca de 300 m da praia.\n\nTem suíte com cama de casal, quarto com 2 camas de solteiro, sofá-cama na sala, cozinha completa, ar-condicionado, Wi-Fi e Smart TV de 50 polegadas. A Vila do Padre Arlindo, com restaurantes e lazer, fica ao lado.",
    space:
      "O prédio foi entregue em 2025 e tem recepção 24h, piscina na cobertura, academia e coworking. Check-in às 14h e check-out às 11h.",
  },
  9: {
    title: "Flat de 1 quarto na Vila de Porto de Galinhas",
    summary:
      "Flat de 30 m² para até 3 hóspedes no Beach Porto, no centro de Porto de Galinhas, a cerca de 100 m da praia.\n\nTem 1 quarto com cama de casal, sofá-cama, cozinha equipada, máquina de lavar, ar-condicionado e Wi-Fi.",
    space:
      "O Beach Porto foi entregue em 2025 e tem garagem, piscina, área para churrasco, portaria virtual e cafeteria no prédio. Check-in às 14h e check-out às 11h.",
  },
  10: {
    title: "Studio na Praia dos Carneiros com vista para o mar",
    summary:
      "Studio de 26 m² para até 3 hóspedes no Prime Beach Carneiros, em Tamandaré (PE), a cerca de 20 m do mar.\n\nFica na Praia dos Carneiros e tem cama queen, sofá-cama, cozinha, ar-condicionado, Wi-Fi e vista lateral do mar. Indicado para casais e pequenas famílias.",
    space:
      "O Prime Beach Carneiros foi entregue em 2026 e tem lavanderia, área para churrasco, academia, sauna e bicicletas de cortesia. Check-in às 14h e check-out às 11h.",
  },
  11: {
    title: "Studio a 50 m da praia no centro de Porto de Galinhas",
    summary:
      "Studio de 30 m² para até 4 hóspedes no Nixxus II, no centro de Porto de Galinhas, a cerca de 50 m do mar.\n\nTem cama de casal, sofá-cama, cozinha equipada, ar-condicionado, Wi-Fi e varanda. A Vila, os restaurantes e a saída das jangadas para as piscinas naturais ficam a poucos passos.",
    space:
      "O Nixxus II foi entregue em 2026 e tem rooftop com piscina, garagem, recepção 24h e sauna. Não é permitido fumar nem levar animais. Check-in às 14h e check-out às 11h.",
  },
  12: {
    title: "Flat com piscina privativa no Bela Vista, Porto de Galinhas",
    summary:
      "Flat de 1 quarto com piscina privativa no Bela Vista, no centro de Porto de Galinhas, a cerca de 600 m da praia.\n\nFica no térreo, de frente para o jardim, a cerca de 5 minutos a pé da praia. Tem cama queen, cozinha, ar-condicionado e Wi-Fi.",
    space:
      "O Bela Vista foi entregue em 2024 e tem 2 piscinas ao ar livre, parque infantil, quadra de vôlei, minimercado, recepção 24h e restaurante com café da manhã. Check-in às 14h e check-out às 11h.",
  },
};
