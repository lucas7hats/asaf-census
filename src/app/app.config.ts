import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { NgIconsModule } from '@ng-icons/core';
import {
  heroUsers,
  heroChartBar,
  heroDocumentText,
  heroPhoto,
  heroDocumentChartBar,
  heroInformationCircle,
  heroExclamationTriangle,
  heroCamera,
  heroEye,
  heroTrash,
  heroUser,
  heroMapPin,
  heroPhone,
  heroEnvelope,
  heroHeart,
  heroBriefcase,
  heroCheckCircle,
  heroExclamationCircle,
  heroArrowLeft,
  heroMagnifyingGlass,
  heroChevronDown
} from '@ng-icons/heroicons/outline';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: 'AIzaSyDkKYYBmPo_SuCFIbWgYzlxuyVDAN9a_m0',
  authDomain: 'asaf-census.firebaseapp.com',
  projectId: 'asaf-census',
  storageBucket: 'asaf-census.firebasestorage.app',
  messagingSenderId: '969481485662',
  appId: '1:969481485662:web:efe9c9a6e1ba3294e3e3cf',
  measurementId: 'G-PWMPVKKQKZ'
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimations(),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    importProvidersFrom(
      NgIconsModule.withIcons({
        heroUsers,
        heroChartBar,
        heroDocumentText,
        heroPhoto,
        heroDocumentChartBar,
        heroInformationCircle,
        heroExclamationTriangle,
        heroCamera,
        heroEye,
        heroTrash,
        heroUser,
        heroMapPin,
        heroPhone,
        heroEnvelope,
        heroHeart,
        heroBriefcase,
        heroCheckCircle,
        heroExclamationCircle,
        heroArrowLeft,
        heroMagnifyingGlass,
        heroChevronDown
      })
    )
  ]
};

