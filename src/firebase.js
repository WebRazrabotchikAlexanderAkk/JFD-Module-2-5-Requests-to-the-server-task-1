import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyCANOC_5kAjNtVN7A17cqP5sjLR91RB1IE',
	authDomain: 'requests-to-the-server-6cb67.firebaseapp.com',
	projectId: 'requests-to-the-server-6cb67',
	storageBucket: 'requests-to-the-server-6cb67.firebasestorage.app',
	messagingSenderId: '946552629965',
	appId: '1:946552629965:web:d08495596a7351d92dd784',
	databaseURL:
		'https://requests-to-the-server-6cb67-default-rtdb.europe-west1.firebasedatabase.app',
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
