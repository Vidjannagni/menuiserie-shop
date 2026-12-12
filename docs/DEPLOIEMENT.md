# Mettre le site en ligne sur un petit serveur

Ce guide installe Atelier Bois sur un serveur loué (un « VPS ») avec Docker. Le site reçoit un cadenas HTTPS automatique, et vos meubles et photos sont gardés sur le disque du serveur.

Temps nécessaire : environ 30 minutes la première fois.

## Ce qu'il faut

1. **Un serveur Linux (VPS)**, Ubuntu 22.04 ou 24.04, avec au moins 1 Go de mémoire et 20 Go de disque. Les offres à 4–6 € par mois d'OVHcloud, Hetzner ou DigitalOcean suffisent. Un serveur en Europe répond bien au Bénin.
2. **Un nom de domaine** (par exemple `atelierbois.bj` ou `atelierbois.com`), acheté chez le registraire de votre choix. Le domaine est obligatoire pour le HTTPS, et l'espace d'administration en a besoin pour fonctionner.
   - Pour un simple essai sans domaine, vous pouvez utiliser un nom gratuit comme `203-0-113-10.nip.io` (remplacez les chiffres par l'adresse IP du serveur, avec des tirets).
3. Le code du projet : https://github.com/Vidjannagni/menuiserie-shop

## Étape 1 — Faire pointer le domaine vers le serveur

Chez le registraire du domaine, créez un enregistrement DNS de type **A** :

| Nom | Type | Valeur |
| --- | --- | --- |
| `@` (ou le domaine seul) | A | l'adresse IP du serveur |
| `www` (facultatif) | A | l'adresse IP du serveur |

La propagation prend de quelques minutes à quelques heures.

## Étape 2 — Préparer le serveur

Connectez-vous en SSH (`ssh root@ADRESSE_IP`), puis :

```sh
# Mises à jour et pare-feu : on n'ouvre que SSH, HTTP et HTTPS
apt update && apt upgrade -y
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable

# Docker (installation officielle)
curl -fsSL https://get.docker.com | sh
```

## Étape 3 — Installer le site

```sh
git clone https://github.com/Vidjannagni/menuiserie-shop.git
cd menuiserie-shop
cp .env.example .env
nano .env        # renseignez ADMIN_PASSWORD et SITE_DOMAIN (voir ci-dessous)
docker compose up -d --build
```

Dans `.env` :

- `ADMIN_PASSWORD` : une phrase longue et unique (au moins 12 caractères). C'est la seule clé de l'administration.
- `SITE_DOMAIN` : votre domaine, sans `https://` (par exemple `atelierbois.bj`).

La première construction prend quelques minutes. Ensuite, ouvrez `https://votre-domaine` : le site s'affiche avec ses meubles de démonstration. Le certificat HTTPS est obtenu automatiquement (le domaine doit déjà pointer vers le serveur).

## Étape 4 — Remplir le site

1. Allez sur `https://votre-domaine/admin` et connectez-vous.
2. Réglez les **coordonnées de l'atelier** (WhatsApp, téléphone, e-mail, lieu).
3. Créez vos **catégories**, puis ajoutez vos **meubles** avec leurs photos et leurs prix.
4. Supprimez les meubles de démonstration, qui servent d'exemple.

## Sauvegardes

Tout ce que vous saisissez (meubles, catégories, coordonnées, photos) vit dans un volume Docker. **Sauvegardez-le régulièrement**, car un serveur peut tomber en panne.

```sh
./deploy/backup.sh                # crée sauvegardes/atelier-AAAA-MM-JJ-HHMM.tar.gz
```

Pour en faire une chaque nuit à 3 h : `crontab -e`, puis ajoutez

```
0 3 * * * cd /root/menuiserie-shop && ./deploy/backup.sh >> /var/log/atelier-backup.log 2>&1
```

Copiez de temps en temps le dossier `sauvegardes/` ailleurs (votre ordinateur, un autre serveur ou un stockage en ligne), car une sauvegarde laissée sur le même serveur ne le protège pas d'une panne du serveur.

Pour restaurer : `./deploy/restore.sh sauvegardes/atelier-AAAA-MM-JJ-HHMM.tar.gz`

## Mettre à jour le site

```sh
cd menuiserie-shop
git pull
docker compose up -d --build
```

Vos données ne sont pas touchées par une mise à jour.

## Commandes utiles

```sh
docker compose ps                 # état des services
docker compose logs -f app        # journal du site
docker compose logs -f caddy      # journal HTTPS
docker compose restart app        # redémarrer le site
docker compose down               # arrêter (les données restent)
```

## En cas de problème

- **La page ne s'ouvre pas en HTTPS** : vérifiez que le domaine pointe bien vers le serveur (`ping votre-domaine`) et lisez `docker compose logs caddy`. Les ports 80 et 443 doivent être ouverts.
- **Impossible de se connecter à `/admin`** : utilisez l'adresse en `https://`. Le cookie de session est refusé en `http://`. Après 5 mots de passe faux, l'accès est bloqué 15 minutes.
- **Les photos n'apparaissent pas après une restauration** : lancez `docker compose restart app`.
- **Le disque se remplit** : `docker system prune` supprime les anciennes images inutilisées. Vos données ne sont pas concernées.

## À savoir

- Ce montage convient à **un seul serveur**. Pour plusieurs serveurs ou un hébergement sans disque (comme Vercel), il faudrait passer à une base de données et à un stockage d'images en ligne.
- La seule protection de l'administration est le mot de passe, donc choisissez-le solide et changez-le si quelqu'un d'autre l'a vu (modifiez `.env`, puis `docker compose up -d`).
