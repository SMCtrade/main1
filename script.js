// =================================================================
// МОДАЛЬНЫЕ ОКНА
// =================================================================

// Открытие модального окна
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

// Закрытие модального окна
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    clearErrors(modalId);
  }
}

// Переключение между модальными окнами
function switchModal(fromModalId, toModalId) {
  closeModal(fromModalId);
  setTimeout(() => openModal(toModalId), 200);
}

// Закрытие модального окна по клавише Escape
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    const activeModal = document.querySelector(".modal-overlay.active");
    if (activeModal) {
      closeModal(activeModal.id);
    }
  }
});

// =================================================================
// ВАЛИДАЦИЯ ФОРМ
// =================================================================

// Очистка ошибок
function clearErrors(modalId) {
  const modal = document.getElementById(modalId);
  const errorMessages = modal.querySelectorAll(".error-message");
  const inputs = modal.querySelectorAll(".form-input");

  errorMessages.forEach((error) => (error.textContent = ""));
  inputs.forEach((input) => input.classList.remove("error"));
}

// Показ ошибки
function showError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorElement = document.getElementById(inputId + "Error");

  if (input && errorElement) {
    input.classList.add("error");
    errorElement.textContent = message;
  }
}

// Валидация email
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Валидация имени пользователя
function validateUsername(username) {
  const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
  return usernameRegex.test(username);
}

// Валидация пароля
function validatePassword(password) {
  return password.length >= 6;
}

// =================================================================
// ОБРАБОТЧИКИ ФОРМ
// =================================================================

// Обработка формы логина
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  let isValid = true;

  // Очистка предыдущих ошибок
  clearErrors("loginModal");

  // Валидация email
  if (!email) {
    showError("loginEmail", "ВВЕДИТЕ EMAIL");
    isValid = false;
  } else if (!validateEmail(email)) {
    showError("loginEmail", "НЕВЕРНЫЙ ФОРМАТ EMAIL");
    isValid = false;
  }

  // Валидация пароля
  if (!password) {
    showError("loginPassword", "ВВЕДИТЕ ПАРОЛЬ");
    isValid = false;
  }

  if (isValid) {
    // Здесь будет отправка данных на сервер
    console.log("Логин:", { email, password });
    alert("🎮 ДОБРО ПОЖАЛОВАТЬ В ИГРУ!");
    closeModal("loginModal");
  }
});

// Обработка формы регистрации
document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("registerUsername").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const passwordConfirm = document.getElementById(
      "registerPasswordConfirm",
    ).value;

    let isValid = true;

    // Очистка предыдущих ошибок
    clearErrors("registerModal");

    // Валидация имени пользователя
    if (!username) {
      showError("registerUsername", "ВВЕДИТЕ ИМЯ ИГРОКА");
      isValid = false;
    } else if (!validateUsername(username)) {
      showError("registerUsername", "ТОЛЬКО БУКВЫ, ЦИФРЫ, _ И -");
      isValid = false;
    }

    // Валидация email
    if (!email) {
      showError("registerEmail", "ВВЕДИТЕ EMAIL");
      isValid = false;
    } else if (!validateEmail(email)) {
      showError("registerEmail", "НЕВЕРНЫЙ ФОРМАТ EMAIL");
      isValid = false;
    }

    // Валидация пароля
    if (!password) {
      showError("registerPassword", "ВВЕДИТЕ ПАРОЛЬ");
      isValid = false;
    } else if (!validatePassword(password)) {
      showError("registerPassword", "МИНИМУМ 6 СИМВОЛОВ");
      isValid = false;
    }

    // Валидация повтора пароля
    if (!passwordConfirm) {
      showError("registerPasswordConfirm", "ПОВТОРИТЕ ПАРОЛЬ");
      isValid = false;
    } else if (password !== passwordConfirm) {
      showError("registerPasswordConfirm", "ПАРОЛИ НЕ СОВПАДАЮТ");
      isValid = false;
    }

    if (isValid) {
      // Здесь будет отправка данных на сервер
      console.log("Регистрация:", { username, email, password });
      alert("🎮 АККАУНТ СОЗДАН! ДОБРО ПОЖАЛОВАТЬ!");
      closeModal("registerModal");
    }
  });

// =================================================================
// ЖИВАЯ ВАЛИДАЦИЯ
// =================================================================

// Живая валидация email при вводе
function setupLiveValidation() {
  const emailInputs = document.querySelectorAll('input[type="email"]');
  const passwordInputs = document.querySelectorAll('input[type="password"]');
  const usernameInput = document.getElementById("registerUsername");

  // Валидация email при потере фокуса
  emailInputs.forEach((input) => {
    input.addEventListener("blur", function () {
      const value = this.value.trim();
      if (value && !validateEmail(value)) {
        this.classList.add("error");
      } else {
        this.classList.remove("error");
      }
    });

    // Убираем ошибку при начале ввода
    input.addEventListener("input", function () {
      this.classList.remove("error");
      const errorElement = document.getElementById(this.id + "Error");
      if (errorElement) {
        errorElement.textContent = "";
      }
    });
  });

  // Валидация пароля при потере фокуса
  passwordInputs.forEach((input) => {
    input.addEventListener("input", function () {
      this.classList.remove("error");
      const errorElement = document.getElementById(this.id + "Error");
      if (errorElement) {
        errorElement.textContent = "";
      }
    });
  });

  // Валидация имени пользователя
  if (usernameInput) {
    usernameInput.addEventListener("input", function () {
      this.classList.remove("error");
      const errorElement = document.getElementById(this.id + "Error");
      if (errorElement) {
        errorElement.textContent = "";
      }

      // Преобразование в верхний регистр для ретро стиля
      this.value = this.value.toUpperCase();
    });
  }

  // Валидация повтора пароля
  const passwordConfirmInput = document.getElementById(
    "registerPasswordConfirm",
  );
  if (passwordConfirmInput) {
    passwordConfirmInput.addEventListener("input", function () {
      this.classList.remove("error");
      const errorElement = document.getElementById(this.id + "Error");
      if (errorElement) {
        errorElement.textContent = "";
      }
    });
  }
}

// =================================================================
// ИНИЦИАЛИЗАЦИЯ
// =================================================================

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", function () {
  setupLiveValidation();

  // Добавляем звуковые эффекты при клике на кнопки (опционально)
  const buttons = document.querySelectorAll("button");
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      // Здесь можно добавить звуковой эффект
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 100);
    });
  });
});

// =================================================================
// ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ
// =================================================================

// Анимация при открытии модального окна
function animateModalOpen(modalId) {
  const modal = document.getElementById(modalId);
  const container = modal.querySelector(".modal-container");

  if (container) {
    container.style.animation = "modalSlideIn 0.3s ease-out";
  }
}

// CSS анимация для модального окна (добавляется динамически)
const modalAnimationCSS = `
@keyframes modalSlideIn {
  from {
    transform: scale(0.7) translateY(50px);
    opacity: 0;
  }
  to {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}
`;

// Добавляем CSS анимацию в head
const style = document.createElement("style");
style.textContent = modalAnimationCSS;
document.head.appendChild(style);
