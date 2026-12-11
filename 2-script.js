const form = document.getElementById('booking');
const note = document.getElementById('form-note');

const CLINIC_WHATSAPP = '919999999999';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  const phone = (data.get('phone') || '').toString().replace(/\D/g, '');

  if (phone.length !== 10) {
    note.textContent = 'Enter a 10 digit mobile number so the studio can confirm.';
    form.phone.focus();
    return;
  }

  const message = [
    'Trial class request',
    'Name: ' + name,
    'Mobile: ' + phone,
    'Class: ' + data.get('treatment'),
    'Preferred date: ' + data.get('date'),
    'Preferred time: ' + data.get('slot'),
  ].join('\n');

  note.textContent = 'Opening WhatsApp with your request. The studio replies within an hour during studio hours.';
  window.open('https://wa.me/' + CLINIC_WHATSAPP + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
});

const dateInput = form.querySelector('input[name="date"]');
const today = new Date();
const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = iso;
