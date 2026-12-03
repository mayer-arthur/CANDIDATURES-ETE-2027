"""Prépare les sites de candidature et leur répertoire pour la publication."""
from pathlib import Path
import re
import secrets
import shutil
import tempfile


ROOT = Path(__file__).resolve().parents[1]
HOSTING = ROOT
OUTPUT = ROOT / "docs"
DIRECTORY = ROOT / "LIENS.md"
BASE = "https://mayer-arthur.github.io/CANDIDATURES-ETE-2027"
PAGES = {"index.html", "lettre.html"}
SCRIPTS = {"langue.js", "profil.js", "candidature.js", "entreprise.js", "lettre.js"}
CV = {"Arthur-Mayer-CV-FR.pdf", "Arthur-Mayer-CV.pdf"}
META = '<meta name="robots" content="noindex, nofollow, noarchive">\n  <meta name="referrer" content="no-referrer">'
CLOSED = ('<!doctype html><html lang="fr"><head><meta charset="utf-8">'
          '<meta name="viewport" content="width=device-width,initial-scale=1">'
          f'{META}<title>Accès par lien</title></head>'
          '<body><main><p>Ouvrez le lien de candidature qui vous a été transmis.</p></main></body></html>\n')


def existing_addresses():
    addresses = {}
    if DIRECTORY.exists():
        for line in DIRECTORY.read_text(encoding="utf-8").splitlines():
            if line.startswith("|") and "Ouvrir" in line:
                match = re.fullmatch(r"\| ([^|]+) \| \[Ouvrir\]\((https://[^)]+)\) \|", line)
                if not match:
                    raise ValueError("Une ligne du répertoire est illisible.")
                label, url = match.groups()
                path = url.rstrip("/").rsplit("/", 1)[-1]
                if url != f"{BASE}/{path}/" or not re.fullmatch(r"[0-9a-f]{48}", path):
                    raise ValueError("Une adresse enregistrée est invalide.")
                if label in addresses or path in addresses.values():
                    raise ValueError("Le répertoire contient un doublon.")
                addresses[label] = path
        if not addresses:
            raise ValueError("Le répertoire existant est vide ou illisible.")
    return addresses


def copy_site(source, target):
    target.mkdir()
    (target / "assets").mkdir()
    required = PAGES | (SCRIPTS - {"entreprise.js"}) | {"styles.css"}
    for name in sorted(required | {"entreprise.js"}):
        path = source / name
        if name == "entreprise.js" and not path.exists():
            continue
        if name in PAGES:
            html = path.read_text(encoding="utf-8")
            if html.count("</head>") != 1:
                raise ValueError(f"En-tête HTML inattendu dans {source.parent.name}.")
            if 'src="entreprise.js"' in html and not (source / "entreprise.js").is_file():
                raise ValueError("Le profil d’entreprise référencé est manquant.")
            (target / name).write_text(html.replace("</head>", META + "\n</head>"), encoding="utf-8")
        else:
            shutil.copyfile(path, target / name)
    for name in CV:
        shutil.copyfile(source / "assets" / name, target / "assets" / name)
    for asset in (source / "assets").iterdir():
        if asset.is_file() and asset.suffix.lower() in {".png", ".jpg", ".jpeg", ".svg", ".webp"}:
            shutil.copyfile(asset, target / "assets" / asset.name)


def main():
    sites = {"Portfolio général": ROOT / "dist"}
    for company in sorted((ROOT / "COMPANY WEBSITES").iterdir(), key=lambda p: p.name.casefold()):
        if company.is_dir():
            sites[company.name] = company / "dist"
    addresses = existing_addresses()
    if set(addresses) - set(sites):
        raise ValueError("Une candidature répertoriée manque dans les sources.")

    rows = ["# Liens de candidature · Été 2027", "",
            "Partagez avec chaque destinataire le lien de sa candidature. Le portfolio et la lettre "
            "s’ouvrent en français et proposent aussi une version anglaise.", "",
            "| Candidature | Site |", "| --- | --- |"]
    with tempfile.TemporaryDirectory() as staging:
        built = Path(staging) / "dist"
        built.mkdir()
        for label, source in sites.items():
            if label not in addresses:
                addresses[label] = secrets.token_hex(24)
            copy_site(source, built / addresses[label])
            rows.append(f"| {label} | [Ouvrir]({BASE}/{addresses[label]}/) |")
        for page in ("index.html", "404.html"):
            (built / page).write_text(CLOSED, encoding="utf-8")
        (built / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
        (built / ".nojekyll").touch()
        if OUTPUT.exists():
            if OUTPUT.is_symlink() or OUTPUT.resolve() != ROOT.resolve() / "docs" or not (OUTPUT / ".nojekyll").is_file():
                raise ValueError("Le dossier de publication est inattendu.")
            stale = [file for file in OUTPUT.rglob("*") if file.is_file() and not (built / file.relative_to(OUTPUT)).is_file()]
            if stale:
                raise ValueError("Le contenu de docs contient des fichiers externes à cette publication.")
        shutil.copytree(built, OUTPUT, dirs_exist_ok=True)
    pending = DIRECTORY.with_suffix(".md.tmp")
    pending.write_text("\n".join(rows) + "\n", encoding="utf-8")
    pending.replace(DIRECTORY)
    print(f"{len(sites)} sites préparés. Le répertoire des liens est enregistré dans LIENS.md.")


if __name__ == "__main__":
    main()
