#!/usr/bin/env sh
# Sauvegarde les meubles, catégories, coordonnées et photos dans une archive datée.
# Usage : ./deploy/backup.sh [dossier-de-destination]   (par défaut : ./sauvegardes)
set -eu
cd "$(dirname "$0")/.."
DEST="${1:-./sauvegardes}"
mkdir -p "$DEST"
FILE="$DEST/atelier-$(date +%Y-%m-%d-%H%M).tar.gz"
VOLUME="$(docker compose ps -q app | xargs docker inspect -f '{{range .Mounts}}{{if eq .Destination "/app/data"}}{{.Name}}{{end}}{{end}}')"
[ -n "$VOLUME" ] || { echo "Volume de données introuvable : le site est-il lancé ?" >&2; exit 1; }
docker run --rm -v "$VOLUME":/data:ro -v "$(cd "$DEST" && pwd)":/out alpine \
  tar czf "/out/$(basename "$FILE")" -C /data .
echo "Sauvegarde créée : $FILE"
