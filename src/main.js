import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap';
import { Chart } from 'chart.js/auto';
import './styles.css';

const form = document.querySelector('#registrationForm');
const formMessage = document.querySelector('#formMessage');
const evaluateButton = document.querySelector('#btnEvaluar');
const chartElement = document.querySelector('#participationChart');

if (!form || !formMessage || !evaluateButton || !chartElement) {
  throw new Error('No se encontraron los elementos necesarios para iniciar el formulario.');
}

new Chart(chartElement, {
  type: 'bar',
  data: {
    labels: ['Agricultura', 'Tecnologia', 'Emprendimiento'],
    datasets: [
      {
        label: 'Participantes estimados',
        data: [28, 34, 22],
        borderWidth: 1
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  }
});

evaluateButton.addEventListener('click', () => {
  showMessage('Revisa la información del formulario antes de enviar para evitar errores.', 'success');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = getFormData();
  const errors = validateForm(formData);

  if (errors.length > 0) {
    showMessage(errors.join(' '), 'error');
    return;
  }

  showMessage(`Registro recibido. ¡Gracias ${formData.name}! Inscripción al taller de ${formData.workshop} procesada.`, 'success');
  form.reset();
  clearValidationState();
});

function getFormData() {
  const data = new FormData(form);

  return {
    name: String(data.get('studentName') ?? '').trim(),
    email: String(data.get('studentEmail') ?? '').trim(),
    workshop: String(data.get('workshop') ?? ''),
    phone: String(data.get('phone') ?? '').trim(),
    accepted: data.get('acceptTerms') === 'accepted'
  };
}

function validateForm({ name, email, workshop, phone, accepted }) {
  clearValidationState();

  const errors = [];

  if (!name) {
    errors.push('Por favor indica tu nombre completo.');
    setFieldInvalid('studentName', 'El nombre completo es obligatorio.');
  }

  if (!email) {
    errors.push('Proporciona un correo electrónico válido.');
    setFieldInvalid('studentEmail', 'El correo electrónico es obligatorio.');
  } else if (!isEmailValid(email)) {
    errors.push('El correo electrónico no tiene el formato correcto.');
    setFieldInvalid('studentEmail', 'Ingresa un correo con formato válido, por ejemplo correo@ejemplo.com.');
  }

  if (!workshop) {
    errors.push('Selecciona el taller de interés.');
    setFieldInvalid('workshop', 'Debes elegir un taller.');
  }

  if (!phone) {
    errors.push('Escribe tu teléfono de contacto.');
    setFieldInvalid('phone', 'El teléfono es obligatorio.');
  } else if (!isPhoneValid(phone)) {
    errors.push('El teléfono debe tener exactamente 10 dígitos numéricos.');
    setFieldInvalid('phone', 'Solo se aceptan 10 dígitos numéricos.');
  }

  if (!accepted) {
    errors.push('Debes aceptar la autorización de datos para continuar.');
    setFieldInvalid('acceptTerms', 'Tu aceptación es necesaria para continuar.');
  }

  return errors;
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isPhoneValid(phone) {
  return /^\d{10}$/.test(phone);
}

function setFieldInvalid(fieldId, message) {
  const field = document.getElementById(fieldId);
  const feedback = document.getElementById(`${fieldId}Feedback`);

  if (field) {
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
  }

  if (feedback) {
    feedback.textContent = message;
  }
}

function clearValidationState() {
  const invalidFields = form.querySelectorAll('.is-invalid');
  invalidFields.forEach((field) => {
    field.classList.remove('is-invalid');
    field.removeAttribute('aria-invalid');
  });

  const feedbackElements = form.querySelectorAll('.invalid-feedback');
  feedbackElements.forEach((feedback) => {
    feedback.textContent = '';
  });
}

function showMessage(message, type) {
  formMessage.className = type === 'success' ? 'message-success mt-3' : 'message-error mt-3';
  formMessage.textContent = message;
}
