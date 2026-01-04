#!/usr/bin/env node

/**
 * Script pour créer un utilisateur de test dans Firebase
 * Utilisation: node scripts/create-test-user.js
 */

const admin = require('firebase-admin');
const path = require('path');

// Initialiser Firebase Admin SDK
const serviceAccountPath = path.join(__dirname, '../firebase-key.json');

try {
  const serviceAccount = require(serviceAccountPath);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} catch (error) {
  console.error('❌ Erreur: firebase-key.json non trouvé');
  console.error('Vous devez créer firebase-key.json avec votre clé de service Firebase');
  console.error('1. Allez à: https://console.firebase.google.com/project/asaf-census/settings/serviceaccounts/adminsdk');
  console.error('2. Cliquez "Générer une nouvelle clé privée"');
  console.error('3. Sauvegardez le fichier comme firebase-key.json dans le dossier racine');
  process.exit(1);
}

const auth = admin.auth();
const firestore = admin.firestore();

async function createTestUser() {
  const email = 'lucas7hats@gmail.com';
  const password = 'Admin@1122';

  try {
    console.log(`📝 Création de l'utilisateur ${email}...`);

    // Créer l'utilisateur
    const userRecord = await auth.createUser({
      email: email,
      password: password,
      displayName: 'Lucas Test',
      disabled: false
    });

    console.log(`✅ Utilisateur créé avec uid: ${userRecord.uid}`);

    // Ajouter les données de l'utilisateur dans Firestore
    await firestore.collection('users').doc(userRecord.uid).set({
      email: email,
      displayName: 'Lucas Test',
      role: 'super_admin',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      photoURL: null
    });

    console.log(`✅ Données utilisateur sauvegardées dans Firestore`);
    console.log(`\n🎉 Utilisateur de test créé avec succès!`);
    console.log(`Email: ${email}`);
    console.log(`Mot de passe: ${password}`);

    process.exit(0);
  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      console.log(`ℹ️  L'utilisateur ${email} existe déjà`);
      console.log(`Email: ${email}`);
      console.log(`Mot de passe: ${password}`);
    } else {
      console.error(`❌ Erreur lors de la création de l'utilisateur:`, error.message);
    }
    process.exit(1);
  }
}

createTestUser();
