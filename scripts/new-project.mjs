import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const VALID_TEMPLATES = new Set(["vanilla", "r3f"]);
const PROJECT_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appsDir = path.join(rootDir, "apps");
const templatesDir = path.join(rootDir, "templates");

function parseArgs(argv) {
  const parsed = {};

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--name") {
      parsed.name = argv[index + 1];
      index += 1;
      continue;
    }

    if (arg.startsWith("--name=")) {
      parsed.name = arg.slice("--name=".length);
      continue;
    }

    if (arg === "--template") {
      parsed.template = argv[index + 1];
      index += 1;
      continue;
    }

    if (arg.startsWith("--template=")) {
      parsed.template = arg.slice("--template=".length);
      continue;
    }

    if (arg === "--help" || arg === "-h") {
      parsed.help = true;
    }
  }

  return parsed;
}

function printHelp() {
  console.log(`
Create a new Three experiment.

Usage:
  pnpm new
  pnpm new --name orbit-study --template vanilla
  pnpm new --name particle-lab --template r3f
`.trim());
}

function validateName(name) {
  if (!name) {
    throw new Error("Project name is required.");
  }

  if (!PROJECT_NAME_PATTERN.test(name)) {
    throw new Error("Project name must be unique kebab-case, for example: orbit-study");
  }
}

function validateTemplate(template) {
  if (!template) {
    throw new Error("Template is required.");
  }

  if (!VALID_TEMPLATES.has(template)) {
    throw new Error(`Invalid template "${template}". Use "vanilla" or "r3f".`);
  }
}

function ensureProjectDoesNotExist(name) {
  const targetDir = path.join(appsDir, name);
  if (fs.existsSync(targetDir)) {
    throw new Error(`Project "${name}" already exists at apps/${name}.`);
  }
}

function copyTemplate(sourceDir, targetDir, replacements) {
  fs.mkdirSync(targetDir, { recursive: true });

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyTemplate(sourcePath, targetPath, replacements);
      continue;
    }

    const content = fs.readFileSync(sourcePath, "utf8");
    const replaced = Object.entries(replacements).reduce(
      (current, [token, value]) => current.replaceAll(token, value),
      content,
    );
    fs.writeFileSync(targetPath, replaced);
  }
}

async function promptForMissingValues(initialValues) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    let name = initialValues.name;
    let template = initialValues.template;

    if (!name) {
      name = (await rl.question("Project name (kebab-case): ")).trim();
    }

    if (!template) {
      template = (await rl.question("Template (vanilla/r3f): ")).trim();
    }

    return { name, template };
  } finally {
    rl.close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  const nonInteractive = Boolean(args.name || args.template);
  const values = nonInteractive ? args : await promptForMissingValues(args);

  if (nonInteractive && (!args.name || !args.template)) {
    throw new Error("Non-interactive mode requires both --name and --template.");
  }

  validateName(values.name);
  validateTemplate(values.template);
  ensureProjectDoesNotExist(values.name);

  const sourceDir = path.join(templatesDir, values.template);
  const targetDir = path.join(appsDir, values.name);

  copyTemplate(sourceDir, targetDir, {
    "__PROJECT_NAME__": values.name,
  });

  console.log(`Created apps/${values.name} from the ${values.template} template.`);
  console.log(`Next: pnpm install && pnpm turbo dev --filter ${values.name}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
