import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAXNt1wCkRKPjFW5Rggg0NyDrgELwC6dug',
  authDomain: 'real-estate-15e59.firebaseapp.com',
  projectId: 'real-estate-15e59',
  storageBucket: 'real-estate-15e59.firebasestorage.app',
  messagingSenderId: '1064165154585',
  appId: '1:1064165154585:web:d3f83d09ad80e3bb6e6f88'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);