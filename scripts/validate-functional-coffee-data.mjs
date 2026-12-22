import { validateFunctionalCoffeeRows } from "./lib/functional-coffee-data.mjs";
import { readDirectoryRows } from "./lib/public-brand-data.mjs";

const rows = readDirectoryRows();
const errors = validateFunctionalCoffeeRows(rows);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`${rows.length} références valides, aucun identifiant dupliqué.`);
}

