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

// Known keyboard mash & gibberish sequences
const KEYBOARD_MASH_PATTERNS = [
  /asdf/i, /sdfg/i, /dfgh/i, /fghj/i, /ghjk/i, /hjkl/i,
  /qwer/i, /wert/i, /erty/i, /rtyu/i, /tyui/i, /yuio/i, /uiop/i,
  /zxcv/i, /xcvb/i, /cvbn/i, /vbnm/i,
  /weewq/i, /wqne/i, /ewqn/i, /ewq/i, /qwe/i, /qwqw/i, /ababab/i
];

// Anomalous letter sequences in English words
const ANOMALOUS_PATTERNS = [
  /(.)\1{2,}/i, // 3+ identical consecutive letters (e.g. 'eee', 'qqq', 'aaaa')
  /\b[a-z]*(?:wq|wj|wz|zx|qx|qj|vj|jx|zk|kz|qp|qg|qh|qk|ql|qm|qn|qs|qv|qw|qx|qy|qz)[a-z]*\b/i,
];

// Whitelist of valid tech / acronym terms that might trigger false positives
const TECH_WHITELIST = new Set([
  "postgresql", "graphql", "rxjs", "oauth", "jwt", "nginx", "sqlalchemy", "scikit",
  "matplotlib", "webpack", "npm", "yarn", "pnpm", "aws", "gcp", "azure", "ci/cd",
  "sql", "nosql", "mongodb", "sqlite", "redis", "kafka", "grpc", "html", "css", "js", "ts",
  "react", "node", "express", "tailwind", "docker", "kubernetes"
]);

export function isGibberishWord(rawWord) {
  if (!rawWord || typeof rawWord !== "string") return false;
  const word = rawWord.trim().toLowerCase().replace(/[^a-z]/g, "");
  if (word.length < 3) return false;
  if (TECH_WHITELIST.has(word)) return false;

  // 1. Check for 3+ identical consecutive characters (e.g. 'eee', 'qqq', 'aaaa')
  if (/(.)\1{2,}/.test(word)) return true;

  // 2. Check for keyboard mash patterns
  for (const pat of KEYBOARD_MASH_PATTERNS) {
    if (pat.test(word)) return true;
  }

  // 3. Check for anomalous letter combinations
  for (const pat of ANOMALOUS_PATTERNS) {
    if (pat.test(word)) return true;
  }

  // 4. Words >= 5 letters with NO vowels (and no 'y') (e.g., 'dfghj', 'bcdfgh')
  if (word.length >= 5 && !/[aeiouy]/.test(word)) return true;

  // 5. Excessive consecutive consonants (6+ consonants)
  if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(word)) {
    const allowedClusters = ["lengths", "strengths", "catchphrase", "knights", "techno", "scratch"];
    if (!allowedClusters.some(a => word.includes(a))) return true;
  }

  // 6. Excessive consecutive vowels (4+ vowels, e.g. 'aaaa', 'eeee', 'oiuea')
  if (/[aeiou]{4,}/i.test(word)) {
    const allowedVowels = ["queueing", "onomatopoeia"];
    if (!allowedVowels.some(a => word.includes(a))) return true;
  }

  return false;
}

export function countGibberishWords(text) {
  if (!text || typeof text !== "string") return 0;
  const tokens = text.split(/\s+/).map(t => t.trim()).filter(Boolean);
  let count = 0;
  for (const token of tokens) {
    if (isGibberishWord(token)) count++;
  }
  return count;
}

export function hasGibberishOrTypo(text) {
  return countGibberishWords(text) > 0;
}

function isPlaceholder(val) {
  if (!val || typeof val !== "string") return true;
  const clean = val.trim().toLowerCase();
  if (clean.length < 2) return true;
  const placeholders = [
    "jane doe", "john doe", "your name", "job title", "software engineer",
    "jane@email.com", "jane.doe@example.com", "janedoe.dev", "company name"
  ];
  if (placeholders.includes(clean)) return true;
  if (/^(.)\1+$/.test(clean) || hasGibberishOrTypo(clean)) return true;
  return false;
}

function countWords(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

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
      if (summaryWords >= 25 && summaryWords <= 75) score += 15;
      else if (summaryWords >= 12) score += 10;
      else if (summaryWords > 0) score += 5;
    } else {
      score += Math.max(0, 10 - summaryTypos * 3);
    }
  }

  // 3. Work Experience & Bullet Quality (max 35)
  const expList = (data.experience || []).filter(e => e.role || e.company);
  if (expList.length >= 2) score += 10;
  else if (expList.length === 1) score += 5;

  expList.forEach(e => {
    totalTypos += countGibberishWords(e.role || "");
    totalTypos += countGibberishWords(e.company || "");
  });

  const allBullets = expList
    .flatMap((e) => e.bullets || [])
    .map((b) => (b || "").trim())
    .filter((b) => {
      if (b.length < 15 || isPlaceholder(b)) return false;
      const bTypos = countGibberishWords(b);
      totalTypos += bTypos;
      return bTypos === 0; // Clean bullets get score
    });

  if (allBullets.length >= 6) score += 12;
  else if (allBullets.length >= 3) score += 8;
  else if (allBullets.length > 0) score += 4;

  // Strong action verbs check
  const actionBullets = allBullets.filter((b) => {
    const firstWord = b.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
    return firstWord && ACTION_VERBS.has(firstWord);
  });

  if (actionBullets.length >= 4) score += 8;
  else if (actionBullets.length >= 2) score += 5;
  else if (actionBullets.length > 0) score += 2;

  // Measurable impact check (numbers, percentages, currency)
  const metricBullets = allBullets.filter((b) => /\b\d+(?:\.\d+)?%?\b|[\$€£₹]\d+|\b\d+x\b/i.test(b));
  if (metricBullets.length >= 3) score += 5;
  else if (metricBullets.length >= 1) score += 3;

  // 4. Skills Relevance & Diversity (max 15)
  const validSkills = Array.from(
    new Set(
      (data.skills || [])
        .map((s) => (s || "").trim().toLowerCase())
        .filter((s) => {
          if (s.length < 2) return false;
          if (isGibberishWord(s)) {
            totalTypos += 1;
            return false;
          }
          return true;
        })
    )
  );

  if (validSkills.length >= 8) score += 15;
  else if (validSkills.length >= 5) score += 10;
  else if (validSkills.length >= 2) score += 5;

  // 5. Education Completeness (max 10)
  const validEdu = (data.education || []).filter((e) => {
    if (!e.school && !e.degree) return false;
    if (isPlaceholder(e.school) || isPlaceholder(e.degree)) return false;
    const eduTypos = countGibberishWords(`${e.school || ""} ${e.degree || ""}`);
    totalTypos += eduTypos;
    return eduTypos === 0;
  });
  if (validEdu.length >= 1) score += 10;

  // 6. Projects & Certifications (max 5)
  const validProjects = (data.projects || []).filter((pr) => {
    if (!pr.name || isPlaceholder(pr.name)) return false;
    const prTypos = countGibberishWords(`${pr.name} ${pr.description || ""}`);
    totalTypos += prTypos;
    return prTypos === 0;
  });
  const validCerts = (data.certifications || []).filter((c) => {
    if (!c.name || isPlaceholder(c.name)) return false;
    const cTypos = countGibberishWords(c.name);
    totalTypos += cTypos;
    return cTypos === 0;
  });
  if (validProjects.length > 0 || validCerts.length > 0) score += 5;

  // 7. Direct ATS Quality / Typo Penalty
  // Each gibberish / misspelled token subtracts 6 points from the overall score
  if (totalTypos > 0) {
    score -= totalTypos * 6;
  }

  const finalScore = Math.min(100, Math.max(0, score));

  let label = "Needs work";
  if (finalScore >= 85) label = "Excellent";
  else if (finalScore >= 70) label = "Good";
  else if (finalScore >= 50) label = "Fair";

  return { score: finalScore, label, typos: totalTypos };
}
