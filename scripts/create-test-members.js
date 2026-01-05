#!/usr/bin/env node

/**
 * Script pour créer des membres de test dans Firestore
 * Utilisation: node scripts/create-test-members.js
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
  process.exit(1);
}

const db = admin.firestore();

async function createTestMembers() {
  console.log('📝 Création des membres de test...');

  const members = [
    {
      nomComplet: 'Jean Dupont',
      email: 'jean@example.com',
      telephone: '+2250102030405',
      sexe: 'M',
      paysResidence: 'Côte d\'Ivoire',
      villeResidence: 'Abidjan',
      posteAsaf: 'Président',
      statut: 'actif',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    },
    {
      nomComplet: 'Marie Martin',
      email: 'marie@example.com',
      telephone: '+2250607080910',
      sexe: 'F',
      paysResidence: 'Côte d\'Ivoire',
      villeResidence: 'Bouaké',
      posteAsaf: 'Secrétaire',
      statut: 'actif',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    },
    {
      nomComplet: 'Pierre Dubois',
      email: 'pierre@example.com',
      telephone: '+2251112131415',
      sexe: 'M',
      paysResidence: 'France',
      villeResidence: 'Paris',
      posteAsaf: 'Trésorier',
      statut: 'en_attente',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    },
    {
      nomComplet: 'Sophie Laurent',
      email: 'sophie@example.com',
      telephone: '+2251617181920',
      sexe: 'F',
      paysResidence: 'Belgique',
      villeResidence: 'Bruxelles',
      posteAsaf: 'Vice-Présidente',
      statut: 'actif',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    },
    {
      nomComplet: 'Ahmed Ben Ali',
      email: 'ahmed@example.com',
      telephone: '+2162122232425',
      sexe: 'M',
      paysResidence: 'Tunisie',
      villeResidence: 'Tunis',
      posteAsaf: 'Membre',
      statut: 'actif',
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    }
  ];

  try {
    for (const member of members) {
      const docRef = await db.collection('members').add(member);
      console.log(`✅ Membre ajouté: ${member.nomComplet} (ID: ${docRef.id})`);
    }

    console.log('\n🎉 Tous les membres de test ont été créés avec succès!');
    console.log('Vous pouvez maintenant accéder au dashboard admin pour voir les statistiques.');
  } catch (error) {
    console.error('❌ Erreur lors de la création des membres:', error);
  }

  process.exit(0);
}

createTestMembers();