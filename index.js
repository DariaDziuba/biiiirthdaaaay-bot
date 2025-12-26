const TelegramBot = require('node-telegram-bot-api');

// Токен твого бота
const token = '8586647215:AAEg74UDN8iZnV2ykmx9dlv8niGRLzWxLqw';
const bot = new TelegramBot(token, { polling: true });

// Питання та варіанти відповідей
const questions = [
    {
        text: "Який твій настрій серед книжкових історій сьогодні?",
        options: ["Спокійний і затишний", "Пригодницький і енергійний", "Мрійливий і романтичний", "Дослідницький і допитливий"]
    },
    {
        text: "Який жанр книги тобі сьогодні до душі?",
        options: ["Детектив", "Фентезі", "Романтика", "Науково-пізнавальна"]
    },
    {
        text: "Який персонаж найбільше відповідає твоєму внутрішньому стану?",
        options: ["Герой, що шукає правду", "Мрійник, що подорожує світом", "Творець, що винаходить нові світи", "Аналітик, що розкриває таємниці"]
    },
    {
        text: "Як ти проводиш свій час у книгарні?",
        options: ["Знаходжу затишне місце і читаю", "Шукаю нові книги та відкриття", "Роблю нотатки, малюю, пишу", "Спілкуюсь з людьми та дізнаюся нове"]
    },
    {
        text: "Ти потрапив/потрапила у книжковий лабіринт. Куди підеш?",
        options: ["Відділ класичної літератури", "Полиця з фентезі та пригодами", "Романтичні історії", "Науково-популярні книги"]
    },
    {
        text: "Яку книгу ти б взяв/взяла зараз з полиці, якщо б міг/могла?",
        options: ["Класичний роман", "Епічне фентезі", "Легкий романтичний сюжет", "Книгу про науку або факти"]
    },
    {
        text: "Який твій ідеальний книжковий компаньйон сьогодні?",
        options: ["Кіт 🐱", "Собака 🐶", "Друг / подруга 👯", "Тиша і спокій 🤫"]
    },
    {
        text: "Що для тебе важливіше в книгарні?",
        options: ["Затишок і атмосфера", "Нові відкриття та пригоди", "Натхнення для творчості", "Можливість спілкування та обміну ідеями"]
    },
    {
        text: "Якщо б книги могли говорити, що вони б тобі сказали сьогодні?",
        options: ["Розслабся і насолоджуйся історією", "Приготуйся до пригод і несподіванок", "Створи щось своє на основі історії", "Дізнайся щось нове про світ і себе"]
    },
    {
        text: "Яке слово найкраще описує твій день серед книжок?",
        options: ["Пригоди", "Натхнення", "Спокій", "Радість"]
    },
];

// Зберігаємо стан користувача
const userStates = {};

// Обробка команди /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    userStates[chatId] = { currentQuestion: 0, answers: [] };

    bot.sendMessage(chatId, "Привіт! Давай визначимо, яка ти книгарня сьогодні 🌟📚");
    askQuestion(chatId);
});

// Функція для відправки запитання з кнопками
function askQuestion(chatId) {
    const state = userStates[chatId];
    if (state.currentQuestion >= questions.length) {
        sendPrediction(chatId);
        return;
    }

    const q = questions[state.currentQuestion];

    const options = {
        reply_markup: {
            keyboard: q.options.map(option => [option]),
            one_time_keyboard: true,
            resize_keyboard: true
        }
    };

    bot.sendMessage(chatId, q.text, options);
}

// Обробка повідомлень користувача
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    if (!userStates[chatId]) return; // Якщо користувач не почав /start

    const state = userStates[chatId];

    // Перевіряємо, чи не команда /start
    if (msg.text.startsWith("/start")) return;

    // Зберігаємо відповідь
    state.answers.push(msg.text);
    state.currentQuestion++;

    askQuestion(chatId);
});

// Фінальне передбачення
function sendPrediction(chatId) {
    const state = userStates[chatId];

    // Можна зробити більш складну логіку на основі відповідей, тут простий приклад
    const prediction = `Сьогодні тобі варто відвідати книгарню КСД і не просту, а в самому центрі міста 📚✨. Насолоджуйся атмосферою та знайди щось цікаве для себе!`;

    bot.sendMessage(chatId, prediction, {
        reply_markup: {
            remove_keyboard: true
        }
    });

    // Очищаємо стан користувача
    delete userStates[chatId];
}
