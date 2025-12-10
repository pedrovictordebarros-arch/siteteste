// app.js
(async function(){
  // config must be loaded via config.js
  if(!window.SITE_CONFIG){
    console.error("Crie js/config.js com as configurações a partir do config.example.js");
    return;
  }

  // Load UI from config
  document.getElementById('heroMessage').innerText = SITE_CONFIG.heroMessage;
  document.getElementById('heroSub').innerText = SITE_CONFIG.heroSub;
  document.getElementById('heroImage').src = SITE_CONFIG.heroImage;
  document.getElementById('siteOwner').innerText = SITE_CONFIG.ownerName;
  document.getElementById('price-consulta').innerText = SITE_CONFIG.prices.consulta;
  document.getElementById('price-vacina').innerText = SITE_CONFIG.prices.vacina;
  document.getElementById('price-emergencia').innerText = SITE_CONFIG.prices.emergencia;

  // WhatsApp link
  const phone = SITE_CONFIG.whatsappNumber.replace(/\s+/g,'');
  const waUrl = `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
  document.getElementById('whatsappLink').href = waUrl;
  const waNumber = document.getElementById('whatsappNumber');
  waNumber.innerText = SITE_CONFIG.whatsappNumber;
  waNumber.href = waUrl;

  // Firebase init (compat for simplicity)
  firebase.initializeApp(SITE_CONFIG.firebaseConfig);
  const db = firebase.firestore();

  // Form handling: save bookings to Firestore collection "bookings"
  const bookingForm = document.getElementById('bookingForm');
  const formMessage = document.getElementById('formMessage');

  bookingForm.addEventListener('submit', async (e)=> {
    e.preventDefault();
    const data = {
      name: document.getElementById('name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      petName: document.getElementById('petName').value.trim(),
      species: document.getElementById('species').value,
      date: document.getElementById('date').value,
      time: document.getElementById('time').value,
      service: document.getElementById('service').value,
      notes: document.getElementById('notes').value,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
      await db.collection('bookings').add(data);
      formMessage.textContent = "Agendamento enviado! Entraremos em contato pelo WhatsApp.";
      bookingForm.reset();
    } catch(err){
      console.error(err);
      formMessage.textContent = "Erro ao enviar. Tente novamente.";
    }
  });

  document.getElementById('clearBtn').addEventListener('click', ()=> bookingForm.reset());

})();
