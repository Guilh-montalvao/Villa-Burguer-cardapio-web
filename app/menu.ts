export const wa = "https://wa.me/5538999879259";
export const maps =
  "https://www.google.com/maps/search/?api=1&query=Villa+Burguer+Montalv%C3%A2nia+MG&query_place_id=ChIJjUoz5GV3VwcRGozjbVxhzf0";
export const writeReview =
  "https://www.google.com/search?q=villa+burguer&oq=villa+burguer&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzINCAEQLhivARjHARiABDINCAIQLhivARjHARiABDIHCAMQABiABDIHCAQQABiABDIJCAUQABgKGIAEMgYIBhBFGDwyBggHEEUYPNIBCDcxMTlqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x7577765e4334a8d:0xfdcd615c6de38c1a,3,,,,";
export const insta = "https://www.instagram.com/_villa.burguer/";
export const groups = [
  "Destaques",
  "Defumados",
  "Artesanais",
  "Porções",
  "Bebidas",
  "Sobremesas",
];
export type Product = {
  id: number;
  name: string;
  price: number | null;
  desc: string;
  group: number;
  pic?: number[];
  photo?: string;
};
const products: Product[] = [];
function add(
  group: number,
  name: string,
  price: number | null,
  desc = "",
  pic?: number[],
  photo?: string,
) {
  const id = products.length;
  products.push({ id, group, name, price, desc, pic, photo });
}
const smoke = "Burguer defumado de 170 g, ";
add(
  1,
  "Bravo",
  44,
  smoke + "queijo coalho, bacon defumado, geleia de pimenta e molho especial.",
  undefined,
  "bravo",
);
add(
  2,
  "Gladiador",
  34,
  "Dois burgers de 120 g, cheddar duplo e molho especial.",
  undefined,
  "gladiador",
);
add(
  2,
  "Onion Burguer",
  33,
  "Burguer de 120 g, cheddar, bacon defumado, anéis de cebola empanados e molho especial.",
  undefined,
  "onion",
);
add(
  1,
  "Clássico Salada",
  37,
  smoke + "ovo, creme de cheddar, alface, tomate e molho especial.",
  [316, 274, 120, 95],
);
add(
  1,
  "Baiano",
  43,
  smoke + "mussarela, cream cheese, bacon, geleia de goiaba e molho especial.",
  [513, 275, 122, 93],
);
add(
  1,
  "Mineiro",
  48,
  smoke +
    "carne seca desfiada, mussarela, bacon, cream cheese e molho especial.",
  [699, 276, 116, 92],
);
add(
  1,
  "Kabum",
  46,
  smoke + "queijo empanado, bacon defumado, alface, tomate e molho especial.",
  [881, 275, 129, 96],
);
add(
  2,
  "Villa Burguer",
  29,
  "Burguer de 120 g, mussarela, bacon defumado e molho especial.",
  [60, 687, 108, 91],
);
add(
  2,
  "Villa Kids",
  33,
  "Burguer de 90 g, mussarela, molho especial, refrigerante de 200 ml, Fini Tubes e Danoninho.",
  undefined,
  "villa-kids",
);
add(
  2,
  "Villa Chicken",
  31,
  "Frango empanado recheado com Catupiry, cheddar, bacon defumado, molho especial, alface e tomate.",
  [62, 980, 104, 90],
);
add(
  2,
  "Villa Tropical",
  30,
  "Lombo suíno grelhado de 120 g, mussarela, bacon defumado e abacaxi selado no molho barbecue.",
  [63, 1139, 102, 89],
);
add(
  2,
  "Old Burguer",
  30,
  "Burguer de 120 g, mussarela, ovo, alface, tomate e molho especial.",
  [61, 1308, 104, 83],
);
add(
  2,
  "Burguer Suíno",
  32,
  "Lombo suíno grelhado de 120 g, mussarela, bacon defumado, cebola caramelizada e molho especial.",
  [389, 688, 112, 91],
);
add(
  2,
  "Fuga das Galinhas",
  32,
  "Filé de frango grelhado de 250 g, mussarela, alface, tomate e molho barbecue.",
  [388, 1035, 112, 99],
);
add(
  2,
  "Boi no Pão",
  35,
  "Carne de costela desfiada, alface, tomate e molho especial.",
  [396, 1330, 103, 85],
);
add(
  2,
  "Bem Gostoso",
  34,
  "Burguer de 120 g, cheddar duplo, filé de frango grelhado e molho especial.",
  [728, 679, 111, 99],
);
add(
  2,
  "Touro Louco",
  42,
  "Dois burgers de 120 g, cheddar duplo, bacon defumado em dobro e molho especial.",
  [725, 850, 117, 104],
);
add(
  2,
  "Duplo Smash",
  37,
  "Duas carnes prensadas de 120 g, cheddar duplo, cream cheese e molho especial.",
  [730, 1014, 118, 89],
);
add(
  2,
  "Double Smash Picles",
  42,
  "Duas carnes prensadas de 120 g, creme de cheddar, picles e molho especial.",
  [724, 1169, 117, 83],
);
add(
  2,
  "The Big Villa",
  50,
  "Três burgers de 120 g, três camadas de cheddar, bacon defumado triplo e molho especial.",
  [739, 1314, 102, 101],
);
add(3, "Batata com cheddar e bacon", null, "", [125, 380, 190, 115]);
add(3, "Batata simples", null, "", [463, 365, 158, 131]);
add(3, "Batata com carne seca e cream cheese", null, "", [794, 368, 179, 130]);
add(3, "Filé de tilápia", null, "", [139, 582, 148, 133]);
add(
  3,
  "Picanha na pedra",
  null,
  "Picanha fatiada na pedra quente, com batata frita pra dividir.",
  undefined,
  "na-pedra",
);
add(3, "Nuggets com anéis de cebola", null, "", [794, 589, 173, 122]);
for (const [name, photo] of [
  ["Coca-Cola lata", "bebidas/coca-lata"],
  ["Guaraná lata", "bebidas/guarana-lata"],
  ["Fanta lata", "bebidas/fanta-lata"],
  ["Guaraná 1 litro", "bebidas/guarana-1l"],
  ["Coca-Cola 1 litro", "bebidas/coca-1l"],
  ["Limoneto", "bebidas/limoneto"],
  ["H2O limão", "bebidas/h2o-limao"],
  ["Suco de goiaba 500 ml", "bebidas/suco-goiaba"],
  ["Suco de maracujá 500 ml", "bebidas/suco-maracuja"],
  ["Vinhos", "bebidas/vinhos"],
] as const)
  add(4, name, null, "", undefined, photo);
add(
  5,
  "Petit gâteau",
  null,
  "Bolinho de chocolate com recheio quente e cremoso, servido com sorvete e calda de chocolate.",
  undefined,
  "petit-gateau",
);
add(5, "Brownie", null, "Brownie de chocolate.", undefined, "brownie");
// Itens fotografados pela Villa. Preserva os IDs anteriores das sacolas locais.
add(
  5,
  "Sorvete na casquinha",
  null,
  "Com calda de chocolate e canudinho de wafer.",
  undefined,
  "casquinha",
);
add(
  5,
  "Sorvete no copo",
  null,
  "Com calda de chocolate e cobertura crocante.",
  undefined,
  "copo",
);
export const menu = products;
export const features = [
  "Bravo",
  "Picanha na pedra",
  "Petit gâteau",
  "Villa Kids",
].map((name) => menu.find((p) => p.name === name)!);
export const extras: [string, number][] = [
  ["Bacon", 8],
  ["Cheddar", 3],
  ["Creme de cheddar", 7],
  ["Mussarela", 3],
  ["Cream cheese", 7],
  ["Queijo coalho", 12],
  ["Molho especial", 3],
  ["Geleia de pimenta", 7],
  ["Ovo", 3],
  ["Cebola caramelizada", 7],
  ["Cebola roxa", 7],
  ["Picles", 7],
  ["Hambúrguer", 10],
  ["Hambúrguer defumado", 13],
  ["Lombo suíno", 8],
  ["Frango grelhado", 8],
  ["Chicken recheado", 10],
  ["Carne de costela", 16],
  ["Anéis de cebola", 10],
  ["Picles de cebola roxa", 7],
  ["Alface e tomate", 3],
];
export function details(p: Product) {
  return p.group < 3
    ? p.desc +
        " " +
        (p.id === 6 ? "No pão brioche." : "No pão brioche selado na manteiga.")
    : p.desc;
}
export const currency = (n: number | null) =>
  n === null ? "Consultar valor" : "R$ " + n.toFixed(2).replace(".", ",");
export type Line = { id: number; qty: number; extra: number[]; note: string };
export function amount(l: Line) {
  const p = menu[l.id];
  return p.price === null
    ? null
    : (p.price + l.extra.reduce((a, x) => a + extras[x][1], 0)) * l.qty;
}
export const sum = (cart: Line[]) =>
  cart.reduce((a, l) => a + (amount(l) ?? 0), 0);
export function order(cart: Line[]) {
  const lines = cart.map((l) =>
    [
      l.qty + "× " + menu[l.id].name + " — " + currency(amount(l)),
      l.extra.length
        ? "Adicionais por unidade — " +
          l.extra.map((x) => extras[x][0]).join(", ")
        : "",
      l.note ? "Obs. " + l.note : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const missing = cart.some((l) => amount(l) === null);
  return [
    "Olá, Villa Burguer! Gostaria de pedir",
    ...lines,
    sum(cart)
      ? (missing ? "Subtotal dos itens com preço" : "Subtotal") +
        " — " +
        currency(sum(cart))
      : "",
    missing
      ? "Podem confirmar os valores em consulta, a disponibilidade e o total?"
      : "Podem confirmar a disponibilidade e o total?",
  ]
    .filter(Boolean)
    .join("\n\n");
}
