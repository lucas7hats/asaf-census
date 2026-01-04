# Création du compte de test Firebase

Pour créer l'utilisateur de test `lucas7hats@gmail.com` dans Firebase, vous avez deux options:

## Option 1: Via la console Firebase (Plus simple)

1. Allez à [Firebase Console](https://console.firebase.google.com/project/asaf-census/authentication/users)
2. Cliquez sur "Ajouter un utilisateur"
3. Entrez:
   - **Email**: `lucas7hats@gmail.com`
   - **Mot de passe**: `Admin@1122`
4. Cliquez "Ajouter un utilisateur"

## Option 2: Via le script Node.js

1. Téléchargez la clé de service Firebase:
   - Allez à: https://console.firebase.google.com/project/asaf-census/settings/serviceaccounts/adminsdk
   - Cliquez "Générer une nouvelle clé privée"
   - Sauvegardez le fichier comme `firebase-key.json` dans le dossier racine du projet

2. Installez firebase-admin:
   ```bash
   bun install firebase-admin
   ```

3. Lancez le script:
   ```bash
   node scripts/create-test-user.js
   ```

## Connexion à l'application

Une fois que l'utilisateur est créé dans Firebase, vous pourrez vous connecter avec:
- **Email**: `lucas7hats@gmail.com`
- **Mot de passe**: `Admin@1122`

L'application essaiera d'abord Firebase. S'il y a une erreur, elle basculera sur l'authentification locale de test.
