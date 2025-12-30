import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        wpm: 'Words Per Minute',
        accuracy: 'Accuracy',
        consistency: 'Consistency',
        startTest: 'Start Test',
        newPrompt: 'New Prompt',
        dashboard: 'Dashboard',
        practice: 'Practice',
        leaderboard: 'Leaderboard',
        profile: 'Profile',
        settings: 'Settings',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        welcome: 'Welcome',
        loading: 'Loading...',
      },
    },
    es: {
      translation: {
        wpm: 'Palabras Por Minuto',
        accuracy: 'Precisión',
        consistency: 'Consistencia',
        startTest: 'Comenzar Prueba',
        newPrompt: 'Nueva Prueba',
        dashboard: 'Panel',
        practice: 'Práctica',
        leaderboard: 'Clasificación',
        profile: 'Perfil',
        settings: 'Ajustes',
        login: 'Iniciar Sesión',
        register: 'Registrarse',
        logout: 'Cerrar Sesión',
        welcome: 'Bienvenido',
        loading: 'Cargando...',
      },
    },
    fr: {
      translation: {
        wpm: 'Mots Par Minute',
        accuracy: 'Précision',
        consistency: 'Cohérence',
        startTest: 'Commencer Le Test',
        newPrompt: 'Nouveau Texte',
        dashboard: 'Tableau de Bord',
        practice: 'Pratique',
        leaderboard: 'Classement',
        profile: 'Profil',
        settings: 'Paramètres',
        login: 'Connexion',
        register: 'S\'inscrire',
        logout: 'Déconnexion',
        welcome: 'Bienvenue',
        loading: 'Chargement...',
      },
    },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
