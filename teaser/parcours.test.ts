import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const racine = join(__dirname);
const lire = (chemin: string) => readFileSync(join(racine, chemin), "utf8");

describe("parcours d'inscription en deux pages", () => {
  it("la page intermédiaire existe, est en noindex et n'offre aucun téléchargement", () => {
    const page = lire("merci-inscription/index.html");
    expect(page).toContain('content="noindex,nofollow"');
    expect(page).toContain("Vérifiez votre boîte mail");
    expect(page).not.toMatch(/\.pdf|download/i);
  });

  it("après inscription, app.js redirige vers la page intermédiaire", () => {
    const app = lire("app.js");
    expect(app).toContain('window.location.assign("/merci-inscription/")');
    expect(app).not.toContain('window.location.assign("/merci/")');
  });

  it("la page finale /merci/ annonce la confirmation et garde le téléchargement", () => {
    const page = lire("merci/index.html");
    expect(page).toContain("Inscription confirmée.");
    expect(page).toContain("Votre guide est en route.");
    expect(page).not.toContain("arrive dans votre boîte mail");
    expect(page).toContain("download");
  });
});
