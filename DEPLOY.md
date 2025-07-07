# Guide de déploiement sur Heroku

## Prérequis
- Compte Heroku
- Heroku CLI installé
- Git configuré

## Étapes de déploiement

### 1. Installer Heroku CLI
```bash
# Sur Ubuntu/Debian
curl https://cli-assets.heroku.com/install.sh | sh

# Ou via npm
npm install -g heroku
```

### 2. Se connecter à Heroku
```bash
heroku login
```

### 3. Créer une application Heroku
```bash
heroku create votre-nom-app-unique
```

### 4. Déployer
```bash
git add .
git commit -m "Prepare for Heroku deployment"
git push heroku master
```

### 5. Ouvrir l'application
```bash
heroku open
```

## Vérifications post-déploiement

- Vérifier les logs : `heroku logs --tail`
- Vérifier que l'app démarre : `heroku ps`

## Variables d'environnement (si nécessaire)
```bash
heroku config:set VARIABLE_NAME=value
```

## URLs disponibles
- `/` - Interface web principal
- `/queue` - Statut de la queue
- `/data/export` - Export des traces (vide la queue)
- `/send-verb` - Ajouter une trace (POST)

## Notes importantes
- Le port est automatiquement géré par Heroku via `process.env.PORT`
- Les données sont stockées en mémoire et seront perdues à chaque redémarrage
- Pour la production, considérez l'ajout d'une base de données persistante
