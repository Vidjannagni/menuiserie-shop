#!/usr/bin/env sh
# Restaure une sauvegarde créée par backup.sh (remplace les données actuelles).
# Usage : ./deploy/restore.sh sauvegardes/atelier-AAAA-MM-JJ-HHMM.tar.gz
set -eu
cd "$(dirname "$0")/.."
ARCHIVE="${1:?Indiquez l'archive à restaurer}"
[ -f "$ARCHIVE" ] || { echo "Archive introuvable : $ARCHIVE" >&2; exit 1; }
VOLUME="$(docker compose ps -q app | xargs docker inspect -f '{{range .Mounts}}{{if eq .Destination "/app/data"}}{{.Name}}{{end}}{{end}}')"
[ -n "$VOLUME" ] || { echo "Volume de données introuvable : le site est-il lancé ?" >&2; exit 1; }
printf "Cela remplace les données actuelles du site. Continuer ? [o/N] "
read -r REP
[ "$REP" = "o" ] || { echo "Annulé."; exit 1; }
docker run --rm -v "$VOLUME":/data -v "$(cd "$(dirname "$ARCHIVE")" && pwd)":/in:ro alpine \
  sh -c "rm -rf /data/* && tar xzf /in/$(basename "$ARCHIVE") -C /data && chown -R 1000:1000 /data"
docker compose restart app
echo "Restauration terminée."
