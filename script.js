// NOTIFICATION FUNCTION
function notify(message){
  const container=document.getElementById('notification-container');
  const notification=document.createElement('div');
  notification.classList.add('notification');
  notification.textContent=message;
  container.appendChild(notification);
  setTimeout(()=>notification.classList.add('show'),10);
  setTimeout(()=>{ notification.classList.remove('show'); setTimeout(()=>container.removeChild(notification),500)},3000);
}

// FADE-IN SERVICE CARDS
const serviceCards=document.querySelectorAll('.service-card');
function fadeInServices(){ serviceCards.forEach(card=>{ const rect=card.getBoundingClientRect();
if(rect.top<window.innerHeight-50){ card.classList.add('show'); } }) }
window.addEventListener('scroll',fadeInServices);
fadeInServices();