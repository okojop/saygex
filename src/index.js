import axios from 'axios';

export default function addTaskForm() {

  const container = document.querySelector('.container');
  
  if (!container) {
    console.error('Элемент с классом "container" не найден');
    return null;
  }
  

  const h2Element = container.querySelector('h2');
  
  if (!h2Element) {
    console.error('Элемент h2 не найден внутри container');
    return null;
  }
  

  const existingForm = container.querySelector('form');
  if (existingForm) {
    console.warn('Форма уже существует');
    return existingForm;
  }
  

  const form = document.createElement('form');
  

  const taskDiv = document.createElement('div');
  taskDiv.className = 'mb-3';
  
  const taskLabel = document.createElement('label');
  taskLabel.setAttribute('for', 'task');
  taskLabel.className = 'form-label';
  taskLabel.textContent = 'Задача';
  
  const taskInput = document.createElement('input');
  taskInput.autocomplete = 'off';
  taskInput.type = 'text';
  taskInput.name = 'task';
  taskInput.className = 'form-control';
  taskInput.id = 'task';
  taskInput.placeholder = 'Введите задачу (с заглавной буквы)';
  
  taskDiv.appendChild(taskLabel);
  taskDiv.appendChild(taskInput);
  

  const deadlineDiv = document.createElement('div');
  deadlineDiv.className = 'mb-3';
  
  const deadlineLabel = document.createElement('label');
  deadlineLabel.setAttribute('for', 'deadline');
  deadlineLabel.className = 'form-label';
  deadlineLabel.textContent = 'Крайний срок';
  
  const deadlineInput = document.createElement('input');
  deadlineInput.autocomplete = 'off';
  deadlineInput.type = 'text';
  deadlineInput.name = 'deadline';
  deadlineInput.className = 'form-control';
  deadlineInput.id = 'deadline';
  deadlineInput.placeholder = 'Введите дату и время (ДД.ММ.ГГГГ ЧЧ:ММ)';
  
  deadlineDiv.appendChild(deadlineLabel);
  deadlineDiv.appendChild(deadlineInput);
  

  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'btn btn-primary';
  submitButton.id = 'submit-btn';
  submitButton.textContent = 'Добавить задачу';
  

  form.appendChild(taskDiv);
  form.appendChild(deadlineDiv);
  form.appendChild(submitButton);
  

  h2Element.insertAdjacentElement('afterend', form);
  

  function validateTask(value) {
    if (!value) return false;
    const firstChar = value.charAt(0);
    return /[А-ЯA-Z]/.test(firstChar) && firstChar === firstChar.toUpperCase();
  }
  

  function validateDeadline(value) {
    if (!value) return false;
    const regex = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2})$/;
    const match = value.match(regex);
    
    if (!match) return false;
    
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
    const hours = parseInt(match[4], 10);
    const minutes = parseInt(match[5], 10);
    

    if (day < 1 || day > 31) return false;
    if (month < 1 || month > 12) return false;
    if (year < 2000 || year > 2100) return false;
    if (hours < 0 || hours > 23) return false;
    if (minutes < 0 || minutes > 59) return false;
    

    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return false;
    

    const inputDate = new Date(year, month - 1, day, hours, minutes);
    const now = new Date();
    
    return inputDate > now;
  }
  

  function isFormValid() {
    const taskValue = taskInput.value.trim();
    const deadlineValue = deadlineInput.value.trim();
    
    const isTaskValid = validateTask(taskValue);
    const isDeadlineValid = validateDeadline(deadlineValue);
    

    return isTaskValid && isDeadlineValid;
  }
  

  function updateButtonAnimation() {
    if (isFormValid()) {
      if (!submitButton.classList.contains('bounce-animation')) {
        submitButton.classList.add('bounce-animation');
      }
    } else {
      if (submitButton.classList.contains('bounce-animation')) {
        submitButton.classList.remove('bounce-animation');
      }
    }
  }
  

  function updateInputValidation(input, isValid) {
    input.classList.remove('input-valid', 'input-invalid');
    

    if (isValid) {
      input.classList.add('input-valid');
    } else if (input.value.trim() !== '') {
      input.classList.add('input-invalid');
    }
    

    updateButtonAnimation();
  }
  

  taskInput.addEventListener('input', (event) => {
    const isValid = validateTask(event.target.value);
    updateInputValidation(taskInput, isValid);
  });
  
  taskInput.addEventListener('blur', (event) => {
    const isValid = validateTask(event.target.value);
    updateInputValidation(taskInput, isValid);
  });
  
  deadlineInput.addEventListener('input', (event) => {
    const isValid = validateDeadline(event.target.value);
    updateInputValidation(deadlineInput, isValid);
  });
  
  deadlineInput.addEventListener('blur', (event) => {
    const isValid = validateDeadline(event.target.value);
    updateInputValidation(deadlineInput, isValid);
  });
  

  function animateButtonError() {
    submitButton.classList.add('bounce-animation');
    setTimeout(() => {
      if (!isFormValid()) {
        submitButton.classList.remove('bounce-animation');
      }
    }, 1000);
  }
  

  function showModal(message) {
    const modal = document.getElementById('successModal');
    const backdrop = document.querySelector('.modal-backdrop');
    
    if (!modal) {
      console.error('Модальное окно не найдено');
      return;
    }
    

    const modalBody = modal.querySelector('.modal-body');
    if (modalBody) {
      modalBody.textContent = message;
    }
    

    modal.classList.add('show');
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    

    if (backdrop) {
      backdrop.classList.add('show');
      backdrop.style.display = 'block';
    }
    

    setTimeout(() => {
      hideModal();
    }, 3000);
  }
  

  function hideModal() {
    const modal = document.getElementById('successModal');
    const backdrop = document.querySelector('.modal-backdrop');
    
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    }
    
    if (backdrop) {
      backdrop.classList.remove('show');
      backdrop.style.display = 'none';
    }
  }
  

  function showError(message) {
    const modal = document.getElementById('successModal');
    const backdrop = document.querySelector('.modal-backdrop');
    
    if (!modal) return;
    
    const modalBody = modal.querySelector('.modal-body');
    if (modalBody) {
      modalBody.textContent = message;
    }
    
    modal.classList.add('show');
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    
    if (backdrop) {
      backdrop.classList.add('show');
      backdrop.style.display = 'block';
    }
    
    setTimeout(() => {
      hideModal();
    }, 3000);
  }
  

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    const taskValue = taskInput.value.trim();
    const deadlineValue = deadlineInput.value.trim();
    

    const isTaskValid = validateTask(taskValue);
    const isDeadlineValid = validateDeadline(deadlineValue);

    updateInputValidation(taskInput, isTaskValid);
    updateInputValidation(deadlineInput, isDeadlineValid);
    
    if (!isTaskValid) {
      showError('Задача должна начинаться с заглавной буквы');
      animateButtonError();
      return;
    }
    
    if (!isDeadlineValid) {
      showError('Неверный формат даты. Используйте ДД.ММ.ГГГГ ЧЧ:ММ');
      animateButtonError();
      return;
    }
    

    submitButton.classList.remove('bounce-animation');
    

    submitButton.disabled = true;
    submitButton.textContent = 'Отправка...';
    
    try {
      const response = await axios.post('/tasks', {
        task: taskValue,
        deadline: deadlineValue
      });
      

      if (response.status === 200 || response.status === 201) {
        showModal('Задача успешно добавлена!');
        

        taskInput.value = '';
        deadlineInput.value = '';
 
        taskInput.classList.remove('input-valid', 'input-invalid');
        deadlineInput.classList.remove('input-valid', 'input-invalid');
        

        updateButtonAnimation();
        

        const addTaskEvent = new CustomEvent('addTask', {
          detail: { 
            task: taskValue,
            deadline: deadlineValue,
            response: response.data
          }
        });
        document.dispatchEvent(addTaskEvent);
        
        console.log('Задача успешно добавлена на сервер:', { task: taskValue, deadline: deadlineValue });
      }
    } catch (error) {
      console.error('Ошибка при отправке запроса:', error);
      
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Ошибка при добавлении задачи. Проверьте введенные данные.';
        showError(errorMessage);
      } else if (error.request) {
        showError('Нет соединения с сервером. Проверьте, запущен ли сервер.');
      } else {
        showError('Произошла ошибка. Попробуйте еще раз.');
      }
      animateButtonError();
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Добавить задачу';
      

      updateButtonAnimation();
    }
  });
  

  updateButtonAnimation();
  
  return form;
}