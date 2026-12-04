import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const file = path.resolve("src/data/activity.json");
const user = "LegendeSamuel";
const endpoint = `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`;

// Öffentliche Repos, die nicht im Logbuch erscheinen sollen (Name klein geschrieben).
const hidden = new Set(["mayflower-bu-aachen"]);

const fallback = {
  updatedAt: null,
  repos: [],
};

let previous = fallback;

try {
  previous = JSON.parse(await readFile(file, "utf8"));
} catch {
  // Erste Ausführung: Fallback bleibt.
}

try {
  const response = await fetch(endpoint, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "seelig-designs-build",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub antwortet mit ${response.status}`);
  }

  const repos = await response.json();

  const mapped = repos
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        !hidden.has(repo.name.toLowerCase()) &&
        repo.name.toLowerCase() !== user.toLowerCase(),
    )
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      pushedAt: repo.pushed_at,
      stars: repo.stargazers_count,
    }));

  const payload = {
    updatedAt: mapped[0]?.pushedAt ?? null,
    repos: mapped,
  };

  await writeFile(file, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`GitHub-Aktivität geschrieben: ${mapped.length} Repositories.`);
} catch (error) {
  await writeFile(file, `${JSON.stringify(previous, null, 2)}\n`, "utf8");
  console.warn(`GitHub-Aktivität nicht aktualisiert: ${error.message}`);
}
