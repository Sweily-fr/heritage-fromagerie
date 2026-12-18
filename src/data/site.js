/**
 * Coordonnées et identifiants publics de la boutique, partagés entre le schéma
 * LocalBusiness, les pages et le blog. À modifier ici uniquement.
 */
export const siteUrl = "https://www.heritage-fromagerie.fr";

export const business = {
  name: "L'Héritage - Fromagerie Artisanale",
  streetAddress: "32 Avenue Charles Rouxel",
  postalCode: "77340",
  city: "Pontault-Combault",
  telephone: "+33683236394",
  telephoneDisplay: "06 83 23 63 94",
  email: "contact@heritage-fromagerie.fr",
  geo: { latitude: 48.796264, longitude: 2.604213 },
};

// Sujets proposés dans le formulaire de contact.
export const contactSubjects = [
  { value: "commande", label: "Commande de fromages" },
  { value: "plateau", label: "Plateau sur mesure" },
  { value: "livraison", label: "Livraison" },
  { value: "evenement", label: "Événement / Réception" },
  { value: "entreprise", label: "Entreprise / Devis traiteur" },
  { value: "autre", label: "Autre demande" },
];

// Fiche Google Business Profile (place_id) : lien Maps stable + lien "laisser un avis".
export const googlePlaceId = "ChIJvV58AbcP5kcRh9NWstYDpRc";
export const googleMapsUrl = `https://www.google.com/maps/place/?q=place_id:${googlePlaceId}`;
export const googleReviewUrl = `https://search.google.com/local/writereview?placeid=${googlePlaceId}`;

export const socialLinks = {
  instagram: "https://www.instagram.com/heritage_fromagerie/",
  facebook: "https://www.facebook.com/p/LH%C3%A9ritage-Fromagerie-61569304264945/",
};

// Communes voisines desservies : alimente le schéma LocalBusiness (areaServed)
// et les pages locales du blog.
export const nearbyCities = [
  "Pontault-Combault",
  "Roissy-en-Brie",
  "Émerainville",
  "Ozoir-la-Ferrière",
  "Lésigny",
  "La Queue-en-Brie",
  "Le Plessis-Trévise",
  "Villiers-sur-Marne",
  "Champs-sur-Marne",
  "Croissy-Beaubourg",
  "Pontcarré",
  "Torcy",
  "Noisiel",
  "Lognes",
  "Brie-Comte-Robert",
  "Servon",
  "Chevry-Cossigny",
  "Gretz-Armainvilliers",
  "Tournan-en-Brie",
  "Noisy-le-Grand",
  "Champigny-sur-Marne",
  "Sucy-en-Brie",
  "Ormesson-sur-Marne",
  "Chennevières-sur-Marne",
  "Ferrières-en-Brie",
  "Chelles",
  "Bry-sur-Marne",
  "Le Perreux-sur-Marne",
];
