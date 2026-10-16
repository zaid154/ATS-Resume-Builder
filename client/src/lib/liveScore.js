// Client-side live score calculator for real-time feedback in the builder
// Evaluates completeness, action verbs, metrics, spelling/gibberish quality, and content relevance.

const ACTION_VERBS = new Set([
  "led", "managed", "built", "designed", "developed", "created", "implemented",
  "launched", "shipped", "improved", "increased", "reduced", "optimized", "delivered",
  "drove", "owned", "architected", "engineered", "automated", "streamlined", "migrated",
  "scaled", "mentored", "coordinated", "analyzed", "researched", "founded", "initiated",
  "established", "spearheaded", "orchestrated", "accelerated", "boosted", "generated",
  "grew", "resolved", "refactored", "deployed", "maintained", "integrated", "collaborated",
  "directed", "produced", "achieved", "authored", "executed", "formulated", "overhauled"
]);

const MASH_REGEX = /(?:asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert|erty|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm|weewq|wqne|ewqn|ewq|qwe|qwqw|ababab)/i;
const ANOMALOUS_REGEX = /\b[a-z]*(?:wq|wj|wz|zx|qx|qj|vj|jx|zk|kz|qp|qg|qh|qk|ql|qm|qn|qs|qv|qw|qx|qy|qz)[a-z]*\b/i;

const TECH_WHITELIST = new Set([
  "postgresql", "graphql", "rxjs", "oauth", "jwt", "nginx", "sqlalchemy", "scikit",
  "matplotlib", "webpack", "npm", "yarn", "pnpm", "aws", "gcp", "azure", "ci/cd",
  "sql", "nosql", "mongodb", "sqlite", "redis", "kafka", "grpc", "html", "css", "js", "ts",
  "react", "node", "express", "tailwind", "docker", "kubernetes"
]);

const CLUSTERS = ["lengths", "strengths", "catchphrase", "knights", "techno", "scratch"];
const VOWELS = ["queueing", "onomatopoeia"];
const PLACEHOLDERS = new Set([
  "jane doe", "john doe", "your name", "job title", "software engineer",
  "jane@email.com", "jane.doe@example.com", "janedoe.dev", "company name"
]);

export function isGibberishWord(rawWord) {
  if (!rawWord || typeof rawWord !== "string") return false;
  const word = rawWord.trim().toLowerCase().replace(/[^a-z]/g, "");
  if (word.length < 3 || TECH_WHITELIST.has(word)) return false;

  return (
    /(.)\1{2,}/.test(word) ||
    MASH_REGEX.test(word) ||
    ANOMALOUS_REGEX.test(word) ||
    (word.length >= 5 && !/[aeiouy]/.test(word)) ||
    (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(word) && !CLUSTERS.some(a => word.includes(a))) ||
    (/[aeiou]{4,}/i.test(word) && !VOWELS.some(a => word.includes(a)))
  );
}

export function countGibberishWords(text) {
  if (!text || typeof text !== "string") return 0;
  return text.split(/\s+/).filter(t => t.trim() && isGibberishWord(t)).length;
}

export const hasGibberishOrTypo = (text) => countGibberishWords(text) > 0;

function isPlaceholder(val) {
  if (!val || typeof val !== "string") return true;
  const clean = val.trim().toLowerCase();
  return clean.length < 2 || PLACEHOLDERS.has(clean) || /^(.)\1+$/.test(clean) || hasGibberishOrTypo(clean);
}

const countWords = (str) => (!str ? 0 : str.trim().split(/\s+/).filter(Boolean).length);

const tierScore = (count, tiers) => {
  for (const [min, pts] of tiers) {
    if (count >= min) return pts;
  }
  return 0;
};

export function computeLiveScore(data) {
  if (!data) return { score: 0, label: "Empty", typos: 0 };

  let score = 0;
  const p = data.personal || {};
  let totalTypos = 0;

  // 1. Personal & Contact Quality (max 20)
  if (p.fullName && !isPlaceholder(p.fullName)) {
    if (hasGibberishOrTypo(p.fullName)) totalTypos += countGibberishWords(p.fullName);
    else score += 4;
  }
  if (p.jobTitle && !isPlaceholder(p.jobTitle)) {
    if (hasGibberishOrTypo(p.jobTitle)) totalTypos += countGibberishWords(p.jobTitle);
    else score += 4;
  }
  if (p.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())) score += 4;
  if (p.phone && p.phone.replace(/\D/g, "").length >= 7) score += 3;
  if (p.location && p.location.trim().length >= 2 && !hasGibberishOrTypo(p.location)) score += 3;
  if ((p.linkedin || p.website || p.github) && !isPlaceholder(p.linkedin || p.website || p.github)) score += 2;

  // 2. Summary Quality (max 15)
  const summaryWords = countWords(p.summary);
  if (p.summary && !isPlaceholder(p.summary)) {
    const summaryTypos = countGibberishWords(p.summary);
    totalTypos += summaryTypos;
    if (summaryTypos === 0) {
      score += summaryWords >= 25 && summaryWords <= 75 ? 15 : summaryWords >= 12 ? 10 : summaryWords > 0 ? 5 : 0;
    } else {
      score += Math.max(0, 10 - summaryTypos * 3);
    }
  }

  // 3. Work Experience & Bullet Quality (max 35)
  const expList = (data.experience || []).filter(e => e.role || e.company);
  score += expList.length >= 2 ? 10 : expList.length === 1 ? 5 : 0;

  expList.forEach(e => {
    totalTypos += countGibberishWords(e.role || "") + countGibberishWords(e.company || "");
  });

  const allBullets = expList
    .flatMap(e => e.bullets || [])
    .map(b => (b || "").trim())
    .filter(b => {
      if (b.length < 15 || isPlaceholder(b)) return false;
      const bTypos = countGibberishWords(b);
      totalTypos += bTypos;
      return bTypos === 0;
    });

  score += tierScore(allBullets.length, [[6, 12], [3, 8], [1, 4]]);

  // Strong action verbs check
  const actionBullets = allBullets.filter(b => {
    const firstWord = b.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
    return firstWord && ACTION_VERBS.has(firstWord);
  });
  score += tierScore(actionBullets.length, [[4, 8], [2, 5], [1, 2]]);

  // Measurable impact check
  const metricBullets = allBullets.filter(b => /\b\d+(?:\.\d+)?%?\b|[\$€£₹]\d+|\b\d+x\b/i.test(b));
  score += tierScore(metricBullets.length, [[3, 5], [1, 3]]);

  // 4. Skills Relevance & Diversity (max 15)
  const validSkills = Array.from(
    new Set(
      (data.skills || [])
        .map(s => (s || "").trim().toLowerCase())
        .filter(s => {
          if (s.length < 2) return false;
          if (isGibberishWord(s)) {
            totalTypos += 1;
            return false;
          }
          return true;
        })
    )
  );
  score += tierScore(validSkills.length, [[8, 15], [5, 10], [2, 5]]);

  // 5. Education Completeness (max 10)
  const validEdu = (data.education || []).filter(e => {
    if (!e.school && !e.degree) return false;
    if (isPlaceholder(e.school) || isPlaceholder(e.degree)) return false;
    const eduTypos = countGibberishWords(`${e.school || ""} ${e.degree || ""}`);
    totalTypos += eduTypos;
    return eduTypos === 0;
  });
  if (validEdu.length >= 1) score += 10;

  // 6. Projects & Certifications (max 5)
  const validProjects = (data.projects || []).filter(pr => {
    if (!pr.name || isPlaceholder(pr.name)) return false;
    const prTypos = countGibberishWords(`${pr.name} ${pr.description || ""}`);
    totalTypos += prTypos;
    return prTypos === 0;
  });
  const validCerts = (data.certifications || []).filter(c => {
    if (!c.name || isPlaceholder(c.name)) return false;
    const cTypos = countGibberishWords(c.name);
    totalTypos += cTypos;
    return cTypos === 0;
  });
  if (validProjects.length > 0 || validCerts.length > 0) score += 5;

  // 7. Direct ATS Quality / Typo Penalty
  if (totalTypos > 0) score -= totalTypos * 6;

  const finalScore = Math.min(100, Math.max(0, score));
  const label = finalScore >= 85 ? "Excellent" : finalScore >= 70 ? "Good" : finalScore >= 50 ? "Fair" : "Needs work";

  return { score: finalScore, label, typos: totalTypos };
}
