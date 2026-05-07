# Déploiement sur Vercel

Ce projet utilise Vite + React. Pour déployer sur Vercel sans modifier le code :

1. Connectez-vous sur https://vercel.com/ et cliquez sur « New Project ».
2. Sélectionnez votre dépôt Git (GitHub, GitLab, Bitbucket) contenant ce projet.
3. Lors de la configuration :
   - **Root Directory** : `build-template/src/frontend`
   - **Build Command** : `vite build`
   - **Output Directory** : `dist`
   - **Install Command** : laissez vide ou `pnpm install` (Vercel détecte pnpm automatiquement)
4. Lancez le déploiement.

**Remarques** :
- Le script `copy:env` copie automatiquement `env.json` dans `dist/` après le build.
- Si vous avez des variables d’environnement, configurez-les dans l’interface Vercel (onglet « Environment Variables »).
- Aucun changement dans le code source n’est nécessaire.

---

## Pour un déploiement automatisé

Vous pouvez ajouter un fichier `vercel.json` à la racine du dossier `build-template/src/frontend` :

```json
{
  "buildCommand": "vite build && pnpm run copy:env",
  "outputDirectory": "dist"
}
```

Cela permet à Vercel de détecter automatiquement la configuration.

---

Pour toute question ou problème, contactez l’équipe technique.
