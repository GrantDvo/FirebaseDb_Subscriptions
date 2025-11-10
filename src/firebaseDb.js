import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
apiKey: "AIzaSyDwF9QlszBPbtRKZAh3eSROiabuZsv4DpY",
authDomain: "subscriptions-1993c.firebaseapp.com",
projectId: "subscriptions-1993c",
storageBucket: "subscriptions-1993c.firebasestorage.app",
messagingSenderId: "313959419155",
appId: "1:313959419155:web:686926029943a71a5d9ee6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
