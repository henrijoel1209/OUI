# 💕 Application Romantique - Demande en Couple

Une application web interactive et romantique pour demander à quelqu'un d'être votre petite amie ! Le bouton "NON" s'enfuit dès qu'on essaie de cliquer dessus, et le bouton "OUI" grossit à chaque tentative. À la fin, des confettis et des cœurs tombent pour célébrer !

![Romantic Proposal App](https://img.shields.io/badge/Status-Ready%20to%20Deploy-ff6b9d) ![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7)

## ✨ Fonctionnalités

- 🎨 Design romantique avec palette rose/rouge/crème
- 💕 Cœurs flottants animés en arrière-plan
- 📱 100% responsive (mobile first)
- ✍️ Effet machine à écrire pour les messages
- 🧠 **Quiz sur le couple** - Questions personnalisables sur votre histoire
- 🏃 Bouton "NON" impossible à cliquer (s'enfuit au survol/touch)
- 📈 Bouton "OUI" qui grossit à chaque tentative sur "NON"
- 🎉 Écran de célébration avec confettis
- 💾 Sauvegarde des réponses dans Supabase
- 🔐 Page admin protégée pour voir les statistiques

## 📁 Structure du projet

```
OUI/
├── public/
│   ├── index.html          # Page principale
│   ├── admin.html          # Page admin
│   ├── styles.css          # Styles avec animations
│   └── app.js              # Logique JavaScript
├── netlify/
│   └── functions/
│       ├── save-response.js # Fonction pour sauvegarder
│       └── admin.js        # Fonction pour l'admin
├── supabase-schema.sql     # Script SQL pour Supabase
├── netlify.toml            # Configuration Netlify
├── package.json            # Dépendances
├── .gitignore
└── README.md
```

## 🎮 Quiz sur le Couple 🧠

Un quiz interactif avec 3 questions sur votre histoire commune. Chaque bonne réponse est validée en vert, les mauvaises en rouge. À la fin, un message personnalisé s'affiche selon le score !

**Personnalisation** : Modifiez `QUIZ_QUESTIONS` dans `public/app.js` :

```javascript
const QUIZ_QUESTIONS = [
    {
        question: "Où nous sommes-nous rencontrés pour la première fois ?",
        options: ["Au café", "Au parc", "À l'école", "En ligne"],
        correct: 0  // Index de la bonne réponse (0 = première option)
    },
    // Ajoutez autant de questions que vous voulez !
];
```

## 🚀 Étapes de déploiement

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Cliquez sur "Start your project"
3. Connectez-vous avec GitHub
4. Créez un nouveau projet :
   - Choisissez un nom (ex: `love-proposal`)
   - Choisissez une région proche de vous
   - Choisissez un mot de passe de base de données (gardez-le précieusement)
5. Attendez que le projet soit créé (environ 2 minutes)

### 2. Créer la table dans Supabase

1. Dans votre dashboard Supabase, allez dans le **SQL Editor**
2. Copiez tout le contenu du fichier `supabase-schema.sql`
3. Collez-le dans l'éditeur SQL
4. Cliquez sur **Run** (ou "Exécuter")
5. La table `reponses` sera créée avec les politiques RLS

### 3. Récupérer les clés Supabase

Dans Supabase, allez dans **Settings > API** :

- **Project URL** → `SUPABASE_URL`
- **anon public** → `SUPABASE_ANON_KEY`
- **service_role** → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Gardez cette clé secrète !)

### 4. Préparer le code pour GitHub

```bash
# Installer les dépendances
npm install

# (Optionnel) Personnaliser les messages dans public/app.js
# Modifier la constante MESSAGES avec vos propres messages

# Initialiser git
git init
git add .
git commit -m "Initial commit: Romantic proposal app"
```

### 5. Créer le repository GitHub

1. Allez sur [github.com](https://github.com)
2. Cliquez sur **New repository**
3. Nommez-le (ex: `love-proposal-app`)
4. Cochez "Public" ou "Private" selon votre préférence
5. Cliquez sur **Create repository**
6. Suivez les instructions pour pousser votre code :

```bash
git remote add origin https://github.com/VOTRE_USERNAME/love-proposal-app.git
git branch -M main
git push -u origin main
```

### 6. Connecter Netlify à GitHub

1. Allez sur [app.netlify.com](https://app.netlify.com)
2. Connectez-vous avec GitHub
3. Cliquez sur **"Add new site"** → **"Import an existing project"**
4. Sélectionnez votre repository `love-proposal-app`
5. Configurez les paramètres de build :
   - **Build command**: (laisser vide)
   - **Publish directory**: `public`
6. Cliquez sur **Deploy site**

### 7. Configurer les variables d'environnement Netlify

Une fois le site déployé :

1. Dans Netlify, allez dans **Site settings > Environment variables**
2. Cliquez sur **Add a variable**
3. Ajoutez les 4 variables suivantes :

| Variable | Valeur |
|----------|--------|
| `SUPABASE_URL` | Votre Project URL Supabase |
| `SUPABASE_ANON_KEY` | Votre anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Votre service_role key |
| `ADMIN_PASSWORD` | Un mot de passe pour l'admin (ex: `monAmour2024`) |

4. Cliquez sur **Save**
5. **Redéployez** le site (Netlify va automatiquement redéployer après la sauvegarde)

### 8. Tester le déploiement

1. Allez sur l'URL de votre site Netlify
2. Testez l'application avec `?nom=Test` à la fin de l'URL
3. Essayez de cliquer sur "NON" - il doit s'enfuir !
4. Cliquez sur "OUI" - les confettis doivent tomber
5. Vérifiez la page admin : `/admin` et entrez votre mot de passe

## 🎨 Personnalisation

### Changer les messages

Ouvrez `public/app.js` et modifiez la constante `MESSAGES` :

```javascript
const MESSAGES = {
    message1: "Votre premier message ici...",
    message2: "Votre deuxième message ici...",
    message3: "Votre troisième message ici..."
};
```

### Personnaliser le Quiz

Modifiez la constante `QUIZ_QUESTIONS` dans `public/app.js` :

```javascript
const QUIZ_QUESTIONS = [
    {
        question: "Où nous sommes-nous rencontrés pour la première fois ?",
        options: ["Au café", "Au parc", "À l'école", "En ligne"],
        correct: 0  // Index de la bonne réponse (0 = première option)
    },
    // Ajoutez autant de questions que vous voulez !
];
```

### Changer les textes du bouton NON

Modifiez la constante `NO_BUTTON_TEXTS` dans `public/app.js` :

```javascript
const NO_BUTTON_TEXTS = [
    "Réfléchis bien 🥺",
    "Mauvais bouton 😏",
    // Ajoutez vos propres textes...
];
```

### Changer les couleurs

Ouvrez `public/styles.css` et modifiez les variables CSS dans `:root` :

```css
:root {
    --primary-pink: #ff6b9d;      /* Couleur principale */
    --secondary-pink: #ff8fb3;    /* Couleur secondaire */
    --light-pink: #ffe0e9;        /* Rose clair */
    --cream: #fff5f7;             /* Crème */
    --dark-red: #c44569;          /* Rouge foncé */
}
```

### Ajouter une photo

Pour ajouter une photo de vous deux :

1. Ajoutez votre image dans le dossier `public/` (ex: `photo.jpg`)
2. Dans `public/index.html`, ajoutez l'image dans la card de l'écran d'accueil :

```html
<div class="card">
    <img src="photo.jpg" alt="Nous" class="couple-photo">
    <h1 class="title">Une petite question pour toi...</h1>
    ...
</div>
```

3. Ajoutez le CSS dans `public/styles.css` :

```css
.couple-photo {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    margin: 0 auto 20px;
    display: block;
    border: 5px solid var(--light-pink);
    box-shadow: var(--shadow-soft);
}
```

### Ajouter de la musique

1. Ajoutez votre fichier audio dans `public/` (ex: `love-song.mp3`)
2. Dans `public/app.js`, décommentez et modifiez la section musique dans `showCelebration()` :

```javascript
function showCelebration() {
    showScreen('screen-celebration');
    startConfetti();
    
    // Décommentez pour ajouter de la musique
    const audio = new Audio('love-song.mp3');
    audio.play();
}
```

## 📱 Utilisation

### Partager le lien

Envoyez simplement l'URL de votre site Netlify. Pour personnaliser le prénom, ajoutez `?nom=Prénom` :

```
https://votre-site.netlify.app/?nom=Marie
```

### Voir les réponses

1. Allez sur `https://votre-site.netlify.app/admin`
2. Entrez votre mot de passe ADMIN_PASSWORD
3. Vous verrez toutes les réponses avec :
   - Le prénom
   - La réponse (OUI/NON)
   - Le nombre de tentatives sur le bouton NON
   - La date et l'heure

## 🔒 Sécurité

- Les clés Supabase ne sont **jamais** exposées dans le code front
- La clé `service_role` n'est utilisée que dans les Netlify Functions (côté serveur)
- La page admin est protégée par mot de passe
- Les politiques RLS Supabase interdisent la lecture publique des réponses

## 🐛 Dépannage

### Le bouton NON ne fuit pas

- Vérifiez que le JavaScript est bien chargé
- Sur mobile, assurez-vous que `touchstart` est bien géré
- Vérifiez la console du navigateur pour les erreurs

### Les réponses ne sont pas sauvegardées

- Vérifiez que les variables d'environnement Netlify sont correctement configurées
- Vérifiez que la table Supabase existe et que les politiques RLS sont correctes
- Regardez les logs des Netlify Functions dans le dashboard Netlify

### La page admin ne fonctionne pas

- Vérifiez que `ADMIN_PASSWORD` est défini dans Netlify
- Vérifiez que `SUPABASE_SERVICE_ROLE_KEY` est correct (pas l'anon key !)
- Redéployez le site après avoir ajouté les variables d'environnement

## 📄 Licence

MIT - Faites-en ce que vous voulez, c'est pour l'amour ! 💕

## ❤️ Support

Si vous avez des questions ou des problèmes, n'hésitez pas à vérifier :
- La documentation [Supabase](https://supabase.com/docs)
- La documentation [Netlify](https://docs.netlify.com)

---

Bon courage pour votre demande ! 💕
