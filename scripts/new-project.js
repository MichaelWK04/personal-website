#!/usr/bin/env node
// Creates a new project: src/assets/projects/<id>/index.md
// Usage: npm run new-project                      (asks for everything)
//        npm run new-project -- "My Cool Project"  (asks for the rest)

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const PROJECTS_DIR = join(dirname(fileURLToPath(import.meta.url)), "../src/assets/projects");

const rl = createInterface({ input: stdin, output: stdout });
const lines = rl[Symbol.asyncIterator]();
const ask = async (question, fallback = "") => {
  stdout.write(fallback ? `${question} (${fallback}): ` : `${question}: `);
  const { value = "" } = await lines.next();
  return value.trim() || fallback;
};
const fail = (message) => {
  console.error(`\n${message}`);
  rl.close();
  process.exit(1);
};

const title = process.argv[2]?.trim() || (await ask("Title"));
if (!title) fail("A title is required.");

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
const id = await ask("URL id, used in /projects/<id>", slug);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  fail(`"${id}" isn't a valid id: use lowercase letters, numbers and dashes.`);
}

const dir = join(PROJECTS_DIR, id);
if (existsSync(dir)) fail(`A project called "${id}" already exists: ${relative(".", dir)}`);

const now = new Date();
const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
const isMonth = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
const start = await ask("Start date, YYYY-MM", thisMonth);
if (!isMonth(start)) fail(`"${start}" must be YYYY-MM, like ${thisMonth}.`);

const end = await ask('End date, YYYY-MM or "present" (optional, Enter to skip)');
if (end && end !== "present") {
  if (!isMonth(end)) fail(`"${end}" must be YYYY-MM, like ${thisMonth}, or "present".`);
  if (end < start) fail(`The end date (${end}) is before the start date (${start}).`);
}

const description = await ask("One-line description, shown on the card");
if (!description) fail("A description is required.");

const github = await ask("GitHub URL (optional, Enter to skip)");
if (github && !/^https?:\/\/\S+$/.test(github)) fail(`"${github}" isn't a full URL.`);
rl.close();

// JSON.stringify gives a valid YAML string, so quotes and colons can't break the frontmatter.
const frontmatter = [
  `title: ${JSON.stringify(title)}`,
  `start: ${start}`,
  end ? `end: ${end}` : "# end: YYYY-MM, or present if ongoing",
  `description: ${JSON.stringify(description)}`,
  github ? `github: ${github}` : "# github: https://github.com/you/repo",
  "# image: cover.png  <- cover for the card and page; put the file in this folder",
].join("\n");

const body = `Write about the project here. Regular markdown works.

<!--
Images: put them in this folder and reference them relatively, e.g.
![Screenshot of the app](./screenshot.png)
-->
`;

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "index.md"), `---\n${frontmatter}\n---\n\n${body}`);

console.log(`
Created ${relative(".", join(dir, "index.md"))}
Add images to that folder, then preview it at /projects/${id} with npm run dev.`);
