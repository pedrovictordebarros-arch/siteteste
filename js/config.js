// Renomeie para config.js e edite
window.SITE_CONFIG = {
  ownerName: "Clínica Vet",
  whatsappNumber: "+55 11 9XXXX-XXXX", // formato internacional, ex: +5511999999999
  whatsappMessage: "Olá! Gostaria de agendar/consultar sobre meu pet.",
  contactEmail: "contato@clinicavet.com",
  heroMessage: "Atendimento online e presencial com carinho",
  heroSub: "Consultas, vacinas e suporte para seu cão ou gato.",
  prices: {
    consulta: "R$ 80,00",
    vacina: "R$ 70,00",
    emergencia: "R$ 150,00"
  },
  // Imagem inicial (coloque em /assets e troque aqui)
  heroImage: "assets/hero-pet.jpg",
  // ===== FIREBASE CONFIG - preencher com as credenciais do seu projeto =====
  firebaseConfig: {
    apiKey: "SUA_API_KEY",
    authDomain: "SEU_PROJ.firebaseapp.com",
    projectId: "SEU_PROJ",
    storageBucket: "SEU_PROJ.appspot.com",
    messagingSenderId: "SENDER_ID",
    appId: "APP_ID"
  }
};
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDhdxBM3fTLFppAYO-BWBG3BMrXwyLCXLA",
  authDomain: "clinicavet-5ab69.firebaseapp.com",
  projectId: "clinicavet-5ab69",
  storageBucket: "clinicavet-5ab69.firebasestorage.app",
  messagingSenderId: "238838915478",
  appId: "1:238838915478:web:b711d2ea4ccd49f1fd3db7",
  measurementId: "G-H4MQ1NC0VJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);