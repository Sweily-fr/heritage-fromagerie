/**
 * Aides SEO des fiches produits : meta description complète (140-160
 * caractères visés) et pays d'origine pour le schéma Product.
 */

const MAX = 160;

const SHOP = "L'Héritage, fromagerie à Pontault-Combault (77)";

// Origines qui ne sont pas un pays : on les rattache ou on les ignore.
const ORIGIN_COUNTRY = {
  "Île-de-France": "France",
  "Préparation maison": null,
  Méditerranée: null,
};

export function productCountry(product) {
  if (!product.origin) return null;
  const last = product.origin.split(",").pop().trim();
  return last in ORIGIN_COUNTRY ? ORIGIN_COUNTRY[last] : last;
}

function lowerFirst(s) {
  // On garde les sigles (AOP, IGP) et les noms propres en majuscule.
  if (!s || /^[A-ZÀ-Ý]{2}/.test(s) || !/^(Un|Une|Le|La|Les|L'|Notre|Nos|Ce|Cette|Des|Du|De|Lait|Pâte|Crème|Petit|Petite|Grand|Grande|Fromage|Jeune|Doux|Douce|Vieux|Vieille)\b/.test(s)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

/**
 * Construit la description à partir des champs du produit, en retirant les
 * éléments facultatifs jusqu'à tenir dans 160 caractères.
 */
export function productMetaDescription(product) {
  const desc = (product.description || "").trim().replace(/\.$/, "");
  // Le nom en tête, sauf si la description le contient déjà.
  const base = desc.toLowerCase().includes(product.name.toLowerCase())
    ? desc
    : `${product.name} : ${lowerFirst(desc)}`;
  const cheese = product.category === "fromages";

  const facts = [];
  if (cheese && product.milkType) facts.push(lowerFirst(product.milkType));
  if (product.origin && productCountry(product)) {
    facts.push(product.origin);
  }

  const end = cheese ? `À la coupe chez ${SHOP}.` : `Chez ${SHOP}.`;
  const accord = product.accord ? ` Accord : ${product.accord}.` : "";
  const prefix = cheese ? "" : "Origine : ";
  const factStr = facts.length
    ? ` ${prefix}${facts.join(", ")}.`.replace(/^ (.)/, (m, c) => ` ${c.toUpperCase()}`)
    : "";

  const candidates = [
    `${base}.${factStr} ${end}${accord}`,
    `${base}.${factStr} ${end}`,
    `${base}. ${end}`,
    `${base}.${factStr}`,
    `${base}.`,
  ];
  return candidates.find((c) => c.length <= MAX) || `${base.slice(0, MAX - 1)}…`;
}
