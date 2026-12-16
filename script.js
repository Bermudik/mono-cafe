
const form = document.querySelector("#reservationForm");
const message = document.querySelector("#reservationMessage");
const dateInput = document.querySelector("#bookingDate");

// Получаем сегодняшнюю дату в локальном времени
function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Устанавливаем минимальную дату
dateInput.min = getTodayDate();

// Проверяем дату сразу после выбора
dateInput.addEventListener("change", function() {
    if (dateInput.value && dateInput.value < getTodayDate()) {
        dateInput.value = "";
        dateInput.setCustomValidity(
            "Нельзя выбрать прошедшую дату."
        );

        message.textContent =
            "Нельзя выбрать прошедшую дату.";

        dateInput.reportValidity();
    } else {
        dateInput.setCustomValidity("");
        message.textContent = "";
    }
});

// Обрабатываем бронирование
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#guestName").value.trim();
    const date = dateInput.value;
    const time = document.querySelector("#bookingTime").value;
    const guests = document.querySelector("#guestCount").value;

    if (!name || !date || !time || !guests) {
        message.textContent = "Пожалуйста, заполни все поля.";
        return;
    }

    // Повторная проверка перед отправкой
    if (date < getTodayDate()) {
        dateInput.setCustomValidity(
            "Нельзя выбрать прошедшую дату."
        );

        dateInput.reportValidity();
        message.textContent = "Нельзя выбрать прошедшую дату.";
        return;
    }

    dateInput.setCustomValidity("");

    const formattedDate = date.split("-").reverse().join(".");

    message.textContent =
        `Спасибо, ${name}! Демонстрационная бронь: ` +
        `${formattedDate}, ${time}, гостей: ${guests}.`;

    form.reset();
});
