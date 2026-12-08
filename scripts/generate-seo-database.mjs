import fs from "node:fs";
import path from "node:path";

const categories = [
  ["Brand Keywords", ["Prarambh Rehabilitation", "Prarambh rehab center", "Prarambh Jodhpur", "Prarambh Child Rehabilitation Center"]],
  ["Child Rehabilitation Keywords", ["child rehabilitation centre", "child rehabilitation center", "pediatric rehabilitation centre", "children rehabilitation services"]],
  ["Pediatric Physiotherapy Keywords", ["pediatric physiotherapy", "child physiotherapist", "pediatric physical therapy", "children physiotherapy"]],
  ["Speech Therapy Keywords", ["speech therapy", "speech and language therapy", "speech therapist", "language therapy for children"]],
  ["Occupational Therapy Keywords", ["occupational therapy", "pediatric occupational therapy", "OT for children", "occupational therapist"]],
  ["Sensory Integration Keywords", ["sensory integration therapy", "sensory processing therapy", "sensory OT", "sensory needs support"]],
  ["Behaviour Therapy Keywords", ["behaviour therapy", "behavior therapy", "child behaviour therapy", "positive behaviour support"]],
  ["Special Education Keywords", ["special education", "special education centre", "individualized education support", "learning support centre"]],
  ["Psychological Counselling Keywords", ["child counselling", "psychological counselling", "child psychologist", "family counselling"]],
  ["Autism-Related Search Keywords", ["autism therapy", "autism intervention", "autism support centre", "autism occupational therapy"]],
  ["Developmental Delay Keywords", ["developmental delay", "child development support", "developmental assessment", "delayed milestones"]],
  ["Speech Delay Keywords", ["speech delay", "late talking child", "speech delay assessment", "language delay"]],
  ["Cerebral Palsy Rehabilitation Keywords", ["cerebral palsy physiotherapy", "CP rehabilitation", "pediatric cerebral palsy therapy", "cerebral palsy support"]],
  ["Learning Disability Keywords", ["learning disability support", "dyslexia therapy", "dysgraphia support", "learning difficulties centre"]],
  ["ADHD-Related Search Keywords", ["ADHD therapy", "ADHD support for children", "attention support", "impulse control therapy"]],
  ["Child Development Keywords", ["child development centre", "child development support", "early child development", "pediatric development assessment"]],
  ["Parent Guidance Keywords", ["parent guidance therapy", "parent coaching", "family therapy support", "home therapy guidance"]],
  ["Early Intervention Keywords", ["early intervention", "early intervention centre", "early developmental support", "early childhood therapy"]],
  ["Local Search Keywords", ["rehabilitation centre Jodhpur", "child therapy Jodhpur", "pediatric centre Jodhpur", "therapy clinic Jodhpur"]],
  ["Near Me Search Keywords", ["child therapy near me", "pediatric physiotherapy near me", "speech therapy near me", "rehabilitation centre near me"]],
];

const locations = ["Jodhpur", "Rajasthan", "India", "near me", "nearby"];
const modifiers = ["best", "affordable", "professional", "child specialist", "pediatric", "for children", "centre", "clinic", "assessment", "consultation"];
const intents = ["Transactional", "Commercial", "Informational", "Navigational"];
const priorities = ["high", "medium", "low"];

const targetForCategory = (category) => {
  if (category.includes("Physiotherapy") || category.includes("Cerebral")) return "/services/pediatric-physiotherapy";
  if (category.includes("Speech") || category.includes("Language")) return "/services/speech-therapy";
  if (category.includes("Occupational") || category.includes("Sensory")) return "/services/occupational-therapy";
  if (category.includes("Behaviour") || category.includes("ADHD")) return "/services/behaviour-therapy";
  if (category.includes("Special Education") || category.includes("Learning")) return "/services/special-education";
  if (category.includes("Psychological") || category.includes("Parent")) return "/services/psychological-counselling";
  if (category.includes("Developmental") || category.includes("Autism") || category.includes("Early Intervention") || category.includes("Child Development")) return "/conditions";
  if (category.includes("Local") || category.includes("Near")) return "/";
  if (category.includes("Brand")) return "/";
  return "/services";
};

const rows = [];
const seen = new Set();
const questionTemplates = [
  "how to help a child with",
  "which therapy is best for",
  "where to find",
  "what signs indicate",
  "when to seek",
];

for (const [category, bases] of categories) {
  for (const base of bases) {
    const candidates = [
      base,
      `${base} in Jodhpur`,
      `${base} Rajasthan`,
      `${base} India`,
      `${base} near me`,
      `best ${base} Jodhpur`,
      `affordable ${base} Jodhpur`,
      `professional ${base} Jodhpur`,
      `child specialist for ${base} Jodhpur`,
      `pediatric ${base} Jodhpur`,
    ];
    for (const location of locations) candidates.push(`${base} ${location}`);
    for (const modifier of modifiers) candidates.push(`${modifier} ${base} Jodhpur`);
    for (const question of questionTemplates) candidates.push(`${question} ${base}`);

    for (let i = 0; i < candidates.length; i++) {
      const keyword = candidates[i].replace(/\s+/g, " ").trim();
      if (seen.has(keyword.toLowerCase())) continue;
      seen.add(keyword.toLowerCase());
      let location = "Jodhpur";
      if (/india/i.test(keyword)) location = "India";
      else if (/rajasthan/i.test(keyword)) location = "Rajasthan";
      else if (/near me|nearby/i.test(keyword)) location = "Near Me";
      const intent = /^how|^where|^what|^when|^which/i.test(keyword) ? "Informational" : i < 5 ? "Commercial" : intents[i % intents.length];
      rows.push({
        keyword,
        category,
        search_intent: intent,
        target_location: location,
        priority: i < 10 ? priorities[0] : i < 25 ? priorities[1] : priorities[2],
        suggested_target_page: targetForCategory(category),
        search_volume: "requires validation",
        competition: "requires validation",
      });
    }
  }
}

while (rows.length < 1200) {
  const index = rows.length;
  const [category, bases] = categories[index % categories.length];
  const base = bases[index % bases.length];
  const location = locations[index % locations.length];
  const modifier = modifiers[index % modifiers.length];
  const keyword = `${modifier} ${base} ${location}`.replace(/\s+/g, " ").trim();
  if (seen.has(keyword.toLowerCase())) continue;
  seen.add(keyword.toLowerCase());
  rows.push({
    keyword,
    category,
    search_intent: index % 4 === 0 ? "Informational" : "Commercial",
    target_location: location,
    priority: index % 3 === 0 ? "high" : index % 3 === 1 ? "medium" : "low",
    suggested_target_page: targetForCategory(category),
    search_volume: "requires validation",
    competition: "requires validation",
  });
}

const seoDir = path.resolve("seo");
fs.mkdirSync(seoDir, { recursive: true });
fs.writeFileSync(path.join(seoDir, "keyword-research.json"), JSON.stringify(rows, null, 2));

const escapeCsv = (value) => `"${String(value).replaceAll('"', '""')}"`;
const headers = ["Keyword", "Category", "Search intent", "Target location", "Priority", "Suggested target page", "Search volume", "Competition"];
const csv = [headers.map(escapeCsv).join(","), ...rows.map((row) => [row.keyword, row.category, row.search_intent, row.target_location, row.priority, row.suggested_target_page, row.search_volume, row.competition].map(escapeCsv).join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(seoDir, "keyword-research.csv"), csv);

const clusters = {};
for (const row of rows) {
  if (!clusters[row.category]) clusters[row.category] = [];
  clusters[row.category].push(row);
}
fs.writeFileSync(path.join(seoDir, "keyword-clusters.json"), JSON.stringify(clusters, null, 2));

console.log(`Generated ${rows.length} unique keyword records across ${Object.keys(clusters).length} clusters.`);
