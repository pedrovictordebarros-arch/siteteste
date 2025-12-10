// admin.js
if(!window.SITE_CONFIG){
  console.error("Crie js/config.js a partir do config.example.js");
} else {
  firebase.initializeApp(SITE_CONFIG.firebaseConfig);
  const auth = firebase.auth();
  const db = firebase.firestore();

  const emailInp = document.getElementById('adminEmail');
  const passInp = document.getElementById('adminPass');
  const loginBtn = document.getElementById('loginBtn');
  const createBtn = document.getElementById('createBtn');
  const authMsg = document.getElementById('authMsg');

  const editor = document.getElementById('editor');
  const authSection = document.getElementById('authSection');
  const saveBtn = document.getElementById('saveBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const saveMsg = document.getElementById('saveMsg');

  const inpHero = document.getElementById('inpHero');
  const inpHeroSub = document.getElementById('inpHeroSub');
  const inpImage = document.getElementById('inpImage');
  const inpWhats = document.getElementById('inpWhats');
  const inpPrecoConsulta = document.getElementById('inpPrecoConsulta');
  const inpPrecoVacina = document.getElementById('inpPrecoVacina');
  const inpPrecoEmerg = document.getElementById('inpPrecoEmerg');

  // create admin user (first-time) - optional
  createBtn.addEventListener('click', async ()=>{
    const email = emailInp.value.trim();
    const pass = passInp.value.trim();
    if(!email || !pass){ authMsg.textContent = "Preencha email e senha."; return; }
    try{
      await auth.createUserWithEmailAndPassword(email, pass);
      authMsg.textContent = "Conta criada. Faça login.";
    }catch(e){ authMsg.textContent = e.message; }
  });

  loginBtn.addEventListener('click', async ()=> {
    const email = emailInp.value.trim();
    const pass = passInp.value.trim();
    if(!email || !pass){ authMsg.textContent = "Preencha email e senha."; return; }
    try{
      await auth.signInWithEmailAndPassword(email, pass);
      authMsg.textContent = "Logado.";
    }catch(e){ authMsg.textContent = e.message; }
  });

  logoutBtn.addEventListener('click', ()=> auth.signOut());

  auth.onAuthStateChanged(async user=>{
    if(user){
      authSection.style.display = 'none';
      editor.style.display = 'block';
      // load config doc (collection "siteConfig", doc "main")
      const docRef = db.collection('siteConfig').doc('main');
      const docSnap = await docRef.get();
      if(docSnap.exists){
        const d = docSnap.data();
        inpHero.value = d.heroMessage || SITE_CONFIG.heroMessage || "";
        inpHeroSub.value = d.heroSub || SITE_CONFIG.heroSub || "";
        inpImage.value = d.heroImage || SITE_CONFIG.heroImage || "";
        inpWhats.value = d.whatsappNumber || SITE_CONFIG.whatsappNumber || "";
        inpPrecoConsulta.value = (d.prices && d.prices.consulta) || SITE_CONFIG.prices.consulta || "";
        inpPrecoVacina.value = (d.prices && d.prices.vacina) || SITE_CONFIG.prices.vacina || "";
        inpPrecoEmerg.value = (d.prices && d.prices.emergencia) || SITE_CONFIG.prices.emergencia || "";
      } else {
        // preload from local config
        inpHero.value = SITE_CONFIG.heroMessage;
        inpHeroSub.value = SITE_CONFIG.heroSub;
        inpImage.value = SITE_CONFIG.heroImage;
        inpWhats.value = SITE_CONFIG.whatsappNumber;
        inpPrecoConsulta.value = SITE_CONFIG.prices.consulta;
        inpPrecoVacina.value = SITE_CONFIG.prices.vacina;
        inpPrecoEmerg.value = SITE_CONFIG.prices.emergencia;
      }
    } else {
      authSection.style.display = 'block';
      editor.style.display = 'none';
    }
  });

  saveBtn.addEventListener('click', async ()=>{
    const data = {
      heroMessage: inpHero.value,
      heroSub: inpHeroSub.value,
      heroImage: inpImage.value,
      whatsappNumber: inpWhats.value,
      prices: {
        consulta: inpPrecoConsulta.value,
        vacina: inpPrecoVacina.value,
        emergencia: inpPrecoEmerg.value
      },
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    try{
      await db.collection('siteConfig').doc('main').set(data, {merge:true});
      saveMsg.textContent = "Salvo com sucesso. Atualize a página pública para ver as mudanças.";
    }catch(e){
      saveMsg.textContent = "Erro ao salvar: " + e.message;
    }
  });
}
