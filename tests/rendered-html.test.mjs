import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

import { readDirectoryImages } from "../scripts/lib/public-brand-data.mjs";

async function render(pathname = "/") {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const pageUrl = new URL(slug ? `../out/${slug}/index.html` : "../out/index.html", import.meta.url);

  try {
    const html = await readFile(pageUrl, "utf8");
    return new Response(html, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  } catch (error) {
    if (error?.code === "ENOENT") {
      return new Response("Not found", { status: 404 });
    }
    throw error;
  }
}

test("server-renders the Café Adaptogène homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="fr">/i);
  assert.match(html, /Café Adaptogène — Le guide des cafés nouvelle génération/i);
  assert.match(html, /Quel café voulez-vous vraiment boire/i);
  assert.match(html, /Trois univers/i);
  assert.match(html, /Torrégral/i);
  assert.match(html, /Cafés enrichis/i);
  assert.match(html, /Trouver mon café/i);
  assert.match(html, /144[\s\S]*références/i);
  assert.match(html, /application\/ld\+json/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("ships the static GitHub Pages essentials", async () => {
  const root = new URL("../", import.meta.url);
  const [cname, robots, sitemap, outputHome, llms] = await Promise.all([
    readFile(new URL("public/CNAME", root), "utf8"),
    readFile(new URL("out/robots.txt", root), "utf8"),
    readFile(new URL("out/sitemap.xml", root), "utf8"),
    readFile(new URL("out/index.html", root), "utf8"),
    readFile(new URL("out/llms.txt", root), "utf8"),
  ]);

  assert.equal(cname.trim(), "cafeadaptogene.com");
  assert.match(robots, /Sitemap: https:\/\/cafeadaptogene\.com\/sitemap\.xml/);
  assert.match(sitemap, /cafe-champignon/);
  assert.match(sitemap, /cafe-bdnf/);
  assert.match(sitemap, /quel-cafe-me-correspond/);
  assert.match(sitemap, /cafe-intrinsequement-fonctionnel/);
  assert.match(sitemap, /cafe-fonctionnel/);
  assert.match(sitemap, /cafe-nouvelle-generation/);
  assert.match(sitemap, /comparatif-cafe-adaptogene/);
  assert.match(sitemap, /torregral/);
  assert.match(sitemap, /annuaire-cafes-fonctionnels/);
  assert.match(sitemap, /nouveautes-cafes-fonctionnels/);
  assert.match(sitemap, /proteine/);
  assert.match(sitemap, /creatine/);
  assert.match(sitemap, /collagene/);
  assert.match(sitemap, /mush/);
  assert.match(sitemap, /vitalitea/);
  assert.match(sitemap, /marques\/cafe-integral/);
  assert.match(sitemap, /marques\/cafe-minceur/);
  assert.match(outputHome, /og\.png/);
  assert.match(robots, /OAI-SearchBot/);
  assert.match(robots, /Claude-SearchBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/torregral\//);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/marques\/cafe-integral\//);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/marques\/cafe-minceur\//);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/nouveautes-cafes-fonctionnels\//);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/vitalitea\//);
  await access(new URL("out/guide-cafe-adaptogene/index.html", root));
  await access(new URL("out/quel-cafe-me-correspond/index.html", root));
  await access(new URL("out/cafes-enrichis/index.html", root));
  await access(new URL("out/cafe-fonctionnel/index.html", root));
  await access(new URL("out/cafe-nouvelle-generation/index.html", root));
  await access(new URL("out/comparatif-cafe-adaptogene/index.html", root));
  await access(new URL("out/torregral/index.html", root));
  await access(new URL("out/annuaire-cafes-fonctionnels/index.html", root));
  await access(new URL("out/nouveautes-cafes-fonctionnels/index.html", root));
  await access(new URL("out/proteine/index.html", root));
  await access(new URL("out/creatine/index.html", root));
  await access(new URL("out/collagene/index.html", root));
  await access(new URL("out/mush/index.html", root));
  await access(new URL("out/vitalitea/index.html", root));
  await access(new URL("out/mentions-legales/index.html", root));
  await access(new URL("out/politique-de-confidentialite/index.html", root));
  await access(new URL("out/politique-cookies/index.html", root));
  await access(new URL("out/conditions-utilisation/index.html", root));
  await access(new URL("out/conditions-precommande/index.html", root));
  await access(new URL("out/livraison-retours/index.html", root));
  await access(new URL("out/marques/index.html", root));
  await access(new URL("out/marques/cafe-integral/index.html", root));
  await access(new URL("out/marques/cafe-minceur/index.html", root));
  await assert.rejects(access(new URL("app/_sites-preview/SkeletonPreview.tsx", root)));
});

test("consolide le sujet café aux champignons sur une seule URL", async () => {
  const root = new URL("../", import.meta.url);
  const [page, sitemap, htaccess] = await Promise.all([
    readFile(new URL("out/cafe-champignons-plantes/index.html", root), "utf8"),
    readFile(new URL("out/sitemap.xml", root), "utf8"),
    readFile(new URL("out/.htaccess", root), "utf8"),
  ]);

  assert.match(page, /<title>Café aux champignons : comparatif 2026 et guide pour choisir<\/title>/);
  assert.match(page, /Comment comparer les cafés aux champignons en 2026/);
  assert.match(page, /Dose, extrait et partie du champignon/);
  assert.match(page, /Caféine, goût et prix par tasse/);
  assert.match(page, /Mis à jour le <!-- -->10 décembre 2026/);
  assert.match(page, /"dateModified":"2026-12-10"/);
  assert.match(page, /16 des 35 références du panel France/);
  assert.match(page, /href="\/barometre-cafes-fonctionnels-2027\/"[^>]*>Consulter le panel et les données du baromètre 2027/);
  assert.match(sitemap, /<loc>https:\/\/cafeadaptogene\.com\/cafe-champignons-plantes\/<\/loc>\s*<lastmod>2026-12-10<\/lastmod>/);
  assert.doesNotMatch(sitemap, /https:\/\/cafeadaptogene\.com\/cafe-champignon\//);
  assert.match(
    htaccess,
    /RewriteRule \^cafe-champignon\/\?\$ https:\/\/cafeadaptogene\.com\/cafe-champignons-plantes\/ \[R=301,L\]/,
  );
});

test("exposes the legal and privacy information from every page footer", async () => {
  const home = await render("/");
  assert.equal(home.status, 200);
  const homeHtml = await home.text();
  for (const slug of [
    "mentions-legales",
    "politique-de-confidentialite",
    "politique-cookies",
    "conditions-utilisation",
    "conditions-precommande",
    "livraison-retours",
  ]) {
    assert.match(homeHtml, new RegExp(`href="/${slug}/"`, "i"));
    const response = await render(`/${slug}/`);
    assert.equal(response.status, 200, `${slug} should render`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  }
});

test("publishes the disclosed legal identity without inventing missing registration details", async () => {
  const legal = await render("/mentions-legales/");
  const legalHtml = await legal.text();
  assert.match(legalHtml, /CaféAdaptogène\.com/i);
  assert.match(legalHtml, /Aix-en-Provence/i);
  assert.match(legalHtml, /contact@cafeminceur\.fr/i);
  assert.match(legalHtml, /Obambu SARL/i);
  assert.match(legalHtml, /10 rue de Penthièvre/i);
  assert.doesNotMatch(legalHtml, /SIREN\s*:\s*\d|SIRET\s*:\s*\d/i);

  const privacy = await render("/politique-de-confidentialite/");
  const privacyHtml = await privacy.text();
  assert.match(privacyHtml, /droit d’accès/i);
  assert.match(privacyHtml, /réclamation.*CNIL/i);
  assert.match(privacyHtml, /contact@cafeminceur\.fr/i);

  const cookies = await render("/politique-cookies/");
  const cookiesHtml = await cookies.text();
  assert.match(cookiesHtml, /aucun cookie publicitaire/i);
  assert.match(cookiesHtml, /Google Analytics/i);
  assert.match(cookiesHtml, /uniquement si vous cliquez sur « Accepter »/i);
});

test("loads Google Analytics only after an explicit audience-measurement choice", async () => {
  const root = new URL("../", import.meta.url);
  const [layout, consentScript, legalData] = await Promise.all([
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("public/analytics-consent.js", root), "utf8"),
    readFile(new URL("app/legal-data.ts", root), "utf8"),
  ]);

  assert.match(layout, /analytics-consent\.js/);
  assert.match(layout, /G-8H0V7XTDBJ/);
  assert.match(consentScript, /analytics_storage/);
  assert.match(consentScript, /googletagmanager\.com\/gtag\/js/);
  assert.match(consentScript, /localStorage/);
  assert.match(consentScript, /Gérer les cookies/);
  assert.match(legalData, /Google Analytics/i);
  assert.match(legalData, /consentement/i);
});

test("tracks preorder email clicks as leads only after consent", async () => {
  const consentScript = await readFile(
    new URL("../public/analytics-consent.js", import.meta.url),
    "utf8",
  );
  assert.match(consentScript, /mailto:bonjour@cafeadaptogene\.com/);
  assert.match(consentScript, /generate_lead/);
  assert.match(consentScript, /readChoice\(\) !== "granted"/);
  assert.match(consentScript, /transport_type:\s*"beacon"/);
});

test("server-renders the Vitalitéa whole-fruit coffee landing page", async () => {
  const response = await render("/vitalitea/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Vitalitéa/i);
  assert.match(html, /café du fruit entier/i);
  assert.match(html, /12 g/i);
  assert.match(html, /précommande/i);
  assert.match(html, /Product/i);
  assert.match(html, /FAQPage/i);
  assert.match(html, /name="twitter:title" content="Vitalitéa, le café du fruit entier"/i);
  assert.match(html, /name="twitter:image" content="https:\/\/cafeadaptogene\.com\/images\/landing\/vitalitea-pack\.png"/i);
  assert.doesNotMatch(html, /_vinext\/image/);
  assert.doesNotMatch(html, /Méo|70\s*%|30\s*%/i);
});

test("server-renders the verified brand directory", async () => {
  const response = await render("/annuaire-cafes-fonctionnels/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /L’annuaire des cafés fonctionnels/i);
  assert.match(html, /144[\s\S]*références documentées/i);
  assert.match(html, /133[\s\S]*marques recensées/i);
  assert.match(html, /Four Sigmatic/i);
  assert.match(html, /141[\s\S]*visuels de packaging vérifiés/i);
  assert.match(html, /Packaging Four Sigmatic/i);
  const reformed = html.match(/<article[^>]*id="reformed-black-coffee-with-collagen"[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(reformed);
  assert.match(reformed, /Packaging Reformed Black Coffee with Collagen/);
  assert.match(reformed, /href="https:\/\/www\.feelreformed\.com\/products\/collagen-black-coffee\?variant=54769703649657&amp;selling_plan=710627459449"/);
  assert.match(html, /Visuel officiel non retrouvé/i);
  assert.match(html, /Source du visuel/i);
  assert.match(html, /level-a/i);
  assert.match(html, /CollectionPage/i);

  const root = new URL("../", import.meta.url);
  const manifest = readDirectoryImages();
  assert.equal(Object.keys(manifest).length, 144);
  assert.equal(Object.values(manifest).filter((entry) => !entry.imagePath).length, 3);
  await Promise.all(Object.values(manifest).filter((entry) => entry.imagePath).map((entry) => access(new URL(`public${entry.imagePath}`, root))));
});

test("server-renders the hybrid market news and watch page", async () => {
  const response = await render("/nouveautes-cafes-fonctionnels/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Nouveautés cafés fonctionnels/i);
  assert.match(html, /6 nouvelles références/i);
  assert.match(html, /29 septembre 2026/i);
  assert.match(html, /Protein Iced Coffee/i);
  assert.match(html, /Café Protéiné/i);
  assert.match(html, /Signature Roast/i);
  assert.match(html, /Café Collagène[^<]*Cacao/i);
  assert.match(html, /Le froid devient un format/i);
  assert.match(html, /La nutrition prend le relais/i);
  assert.match(html, /La disponibilité reste instable/i);
  assert.match(html, /Ce que nous surveillons/i);
  assert.match(html, /CollectionPage/i);
  assert.match(html, /ItemList/i);
});

test("server-renders a priority SEO article with its internal cluster", async () => {
  const response = await render("/comparatif-cafe-adaptogene/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Meilleur café adaptogène 2026 : comparatif de 6 produits<\/title>/i);
  assert.doesNotMatch(html, /<title>[^<]*\| Café Adaptogène<\/title>/i);
  assert.match(html, /Meilleur café adaptogène/i);
  assert.match(html, /Quel café adaptogène choisir selon votre profil/i);
  assert.match(html, /Portion/i);
  assert.match(html, /Caféine/i);
  assert.match(html, /Faire le test personnalisé/i);
  assert.match(html, /FAQPage/i);
});

test("oriente les recherches comparatives vers le comparatif dédié", async () => {
  const [homeResponse, comparisonResponse, sitemap] = await Promise.all([
    render("/"),
    render("/comparatif-cafe-adaptogene/"),
    readFile(new URL("../out/sitemap.xml", import.meta.url), "utf8"),
  ]);
  const home = await homeResponse.text();
  const comparison = await comparisonResponse.text();

  assert.match(
    home,
    /href="\/comparatif-cafe-adaptogene\/"[^>]*>Comparer 6 cafés adaptogènes</i,
  );
  assert.match(
    comparison,
    /<title>Meilleur café adaptogène 2026 : comparatif de 6 produits<\/title>/i,
  );
  assert.match(
    comparison,
    /Comparez 6 cafés adaptogènes vendus en France : base réelle, caféine, dosage, goût et prix par tasse\. Choix expliqué selon votre profil\./i,
  );
  assert.match(comparison, /Mis à jour le <!-- -->10 décembre 2026/i);
  assert.match(comparison, /"dateModified":"2026-12-10"/);
  assert.match(comparison, /1,08 € par portion sur 18 références/);
  assert.match(comparison, /57 mg par portion sur 30 références/);
  assert.match(comparison, /href="\/barometre-cafes-fonctionnels-2027\/"[^>]*>Voir les prix, la caféine et la méthode du baromètre 2027/);
  assert.match(
    sitemap,
    /<loc>https:\/\/cafeadaptogene\.com\/comparatif-cafe-adaptogene\/<\/loc>\s*<lastmod>2026-12-10<\/lastmod>/i,
  );
});

test("server-renders the documented Torrégral product sheet", async () => {
  const response = await render("/torregral/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Torrégral : composition, caféine et valeurs par tasse/i);
  assert.match(html, /12 g/i);
  assert.match(html, /Costa Rica/i);
  assert.match(html, /120 à 140 mg/i);
  assert.match(html, /15,47 % de la dose/i);
  assert.match(html, /6,6 kcal/i);
  assert.match(html, /Product/i);
});

test("server-renders a brand entity page with verifiable facts", async () => {
  const response = await render("/marques/cafe-integral/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Café Intégral : la fiche vérifiable/i);
  assert.match(html, /Faits vérifiables/i);
  assert.match(html, /non publié/i);
  assert.match(html, /Lien commercial/i);
  assert.match(html, /\"@type\":\"Brand\"/i);
  assert.match(html, /\"@type\":\"Product\"/i);
  assert.match(html, /FAQPage/i);
});

test("server-renders the recommendation quiz", async () => {
  const response = await render("/quel-cafe-me-correspond/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Quel café vous/i);
  assert.match(html, /aucune marque citée pendant le test/i);
  assert.match(html, /Question[\s\S]*01[\s\S]*07/i);
  assert.match(html, /Le goût d’un véritable café/i);
});

test("documente un accès public et strictement lisible par les agents IA", async () => {
  const response = await render("/acces-agents-ia/");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /Accès agents IA et MCP/i);
  assert.match(html, /https:\/\/cafeadaptogene\.com\/mcp/);
  assert.match(html, />search</i);
  assert.match(html, />fetch</i);
  assert.match(html, />compare_products</i);
  assert.match(html, />get_sources</i);
  assert.match(html, /lecture seule/i);
  assert.match(html, /ne garantit ni indexation ni citation/i);
  assert.match(html, /href="\/ai\/content\.json"/i);
  assert.match(html, /href="\/ai\/catalog\.json"/i);
  assert.match(html, /href="\/ai\/sources\.json"/i);

  const root = new URL("../", import.meta.url);
  const [sitemap, llms] = await Promise.all([
    readFile(new URL("out/sitemap.xml", root), "utf8"),
    readFile(new URL("out/llms.txt", root), "utf8"),
  ]);
  assert.match(sitemap, /https:\/\/cafeadaptogene\.com\/acces-agents-ia\//);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/mcp/);
  assert.match(llms, /https:\/\/cafeadaptogene\.com\/ai\/mcp-data\.json/);

  const home = await render("/");
  assert.match(await home.text(), /href="\/acces-agents-ia\/"/i);
});

test("la licence Dataset pointe vers les conditions de citation visibles du baromètre", async () => {
  const response = await render("/barometre-cafes-fonctionnels-2027/");
  assert.equal(response.status, 200);
  const html = await response.text();
  const graph = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(([, json]) => JSON.parse(json)["@graph"] ?? []);
  const dataset = graph.find((item) => item["@type"] === "Dataset");
  assert.equal(dataset?.license, "https://cafeadaptogene.com/barometre-cafes-fonctionnels-2027/#conditions-reutilisation");
  assert.match(html, /id="conditions-reutilisation"[^>]*>[^<]*Consultation, analyse et citation autorisées avec attribution/i);
});

test("publie le Baromètre français des cafés fonctionnels 2027 avec ses données citables", async () => {
  const response = await render("/barometre-cafes-fonctionnels-2027/");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>[^<]*Baromètre français des cafés fonctionnels 2027/i);
  assert.match(html, /Données arrêtées au 6 novembre 2026/i);
  assert.match(html, /143[\s\S]*références recensées/i);
  assert.match(html, /35[\s\S]*produits dans le panel France/i);
  assert.match(html, /32[\s\S]*marques dans le panel/i);
  assert.match(html, /n=18/);
  assert.match(html, /n=30/);
  assert.match(html, /catégories se chevauchent|familles peuvent se chevaucher/i);
  assert.match(html, /Café Adaptogène, Baromètre français des cafés fonctionnels 2027/i);

  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027\.csv"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027\.json"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027-methodologie\.md"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027-prix\.svg"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027-cafeine\.svg"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027-ingredients\.svg"/);
  assert.match(html, /href="\/data\/barometre-cafes-fonctionnels-2027-transparence\.svg"/);

  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /"@type":"Dataset"/);
  assert.match(html, /"encodingFormat":"text\/csv"/);
  assert.match(html, /"encodingFormat":"application\/json"/);
  assert.match(html, /<ul class="barometer-bars"/);
  assert.doesNotMatch(html, /class="barometer-bars" role="img"/);
  assert.match(html, /Incohérence publiée[\s\S]{0,220}sans caféine/i);
  assert.doesNotMatch(html, /meilleur produit|classement santé/i);

  const root = new URL("../", import.meta.url);
  const [sitemap, home, directory, updates, agentAccess] = await Promise.all([
    readFile(new URL("out/sitemap.xml", root), "utf8"),
    readFile(new URL("out/index.html", root), "utf8"),
    readFile(new URL("out/annuaire-cafes-fonctionnels/index.html", root), "utf8"),
    readFile(new URL("out/nouveautes-cafes-fonctionnels/index.html", root), "utf8"),
    readFile(new URL("out/acces-agents-ia/index.html", root), "utf8"),
  ]);
  for (const content of [sitemap, home, directory, updates, agentAccess]) {
    assert.match(content, /barometre-cafes-fonctionnels-2027/);
  }
  await access(new URL("out/data/barometre-cafes-fonctionnels-2027.csv", root));
  await access(new URL("out/data/barometre-cafes-fonctionnels-2027.json", root));
});
