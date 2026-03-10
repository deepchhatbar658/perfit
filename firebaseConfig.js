import { initializeApp } from "firebase/app";

// Optionally import the services that you want to use
// import {...} from 'firebase/auth';
// import {...} from 'firebase/database';
// import {...} from 'firebase/firestore';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
  //   apiKey: "api-key",
  //   authDomain: "project-id.firebaseapp.com",
  //   databaseURL: "https://project-id.firebaseio.com",
  projectId: "trying-out-crashlytic",
  //   storageBucket: "project-id.appspot.com",
  //   messagingSenderId: "sender-id",
  appId: "1:600116138873:android:d49981d516533dbef9d5a8",
  //   measurementId: "G-measurement-id",
};

const app = initializeApp(firebaseConfig);
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
