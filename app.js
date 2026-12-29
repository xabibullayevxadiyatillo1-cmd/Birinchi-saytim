
// =====================================
// 1. HTML ELEMENTLARINI TANLASH
// =====================================

let elInput = document.querySelector('.number-input')
let elCheckBtn = document.querySelector('.check-btn')
let elUpdateBtn = document.querySelector('.update')
let elOperation = document.querySelector('.operation-select')

let elResponse = document.querySelector('.main-right-response')
let elQuestion = document.querySelector('.question')
let elMessage = document.querySelector('.random-program-number')

let elCorrectCount = document.querySelector('.correct-count')
let elScore = document.querySelector('.score')
let elAttempts = document.querySelector('.attempts')

let elBody = document.querySelector('body')


// =====================================
// 2. O'YIN HOLATI (STATE)
// =====================================

let score = 0
let correctCount = 0
let attempts = 3

let correctAnswer = 0
let gameOver = false


// =====================================
// 3. TASODIFIY SON YARATISH
// =====================================

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}


// =====================================
// 4. MISOL YARATISH
// =====================================
console.log("GitHub bilan bog'landim!");
function generateQuestion() {

    if (gameOver) return

    let operation = elOperation.value

    let num1
    let num2
    let operator

    if (operation === 'mixed') {

        let operations = [
            'add',
            'subtract',
            'multiply',
            'divide'
        ]

        operation = operations[randomNumber(0, 3)]
    }

    if (operation === 'add') {

        num1 = randomNumber(1, 50)
        num2 = randomNumber(1, 50)

        correctAnswer = num1 + num2
        operator = '+'

    }

    else if (operation === 'subtract') {

        num1 = randomNumber(1, 50)
        num2 = randomNumber(1, num1)

        correctAnswer = num1 - num2
        operator = '-'

    }

    else if (operation === 'multiply') {

        num1 = randomNumber(1, 12)
        num2 = randomNumber(1, 12)

        correctAnswer = num1 * num2
        operator = '×'

    }

    else if (operation === 'divide') {

        num2 = randomNumber(1, 12)
        correctAnswer = randomNumber(1, 12)

        num1 = num2 * correctAnswer
        operator = '÷'

    }

    elQuestion.textContent = `${num1} ${operator} ${num2} = ?`

    elInput.value = ''
    elInput.focus()

}


// =====================================
// 5. NATIJALARNI YANGILASH
// =====================================

function updateResults() {

    elScore.textContent = score
    elCorrectCount.textContent = correctCount
    elAttempts.textContent = attempts

}


// =====================================
// 6. JAVOBNI TEKSHIRISH
// =====================================

function checkAnswer() {

    if (gameOver) return

    let inputValue = elInput.value

    // Bo'sh inputni tekshirish

    if (inputValue.trim() === '') {

        elMessage.textContent = 'Iltimos, javob kiriting!'
        elResponse.textContent = '!'
        return

    }

    let userAnswer = Number(inputValue)

    // Faqat butun son qabul qilish

    if (!Number.isSafeInteger(userAnswer)) {

        elMessage.textContent = 'Butun son kiriting!'
        elResponse.textContent = '!'
        return

    }


    // TO'G'RI JAVOB

    if (userAnswer === correctAnswer) {

        score += 10
        correctCount++

        elResponse.textContent = '✓'
        elMessage.textContent = 'Barakalla! Javob to‘g‘ri!'
        elBody.style.backgroundColor = 'rgb(181, 251, 181)'

        updateResults()

        generateQuestion()

    }

    // NOTO'G'RI JAVOB

    else {

        attempts--

        elResponse.textContent = '✗'
        elMessage.textContent = 'Noto‘g‘ri javob! Qayta urinib ko‘ring.'

        elBody.style.backgroundColor = 'rgb(255, 167, 167)'

        updateResults()

        if (attempts === 0) {

            gameOver = true

            elQuestion.textContent = 'O‘yin tugadi!'

            elMessage.textContent =
                `Siz ${correctCount} ta misolni to‘g‘ri yechdingiz. Yakuniy ball: ${score}`

            elResponse.textContent = 'GAME OVER'

            elCheckBtn.disabled = true
            elInput.disabled = true

        }

    }

}


// =====================================
// 7. O'YINNI QAYTA BOSHLASH
// =====================================

function restartGame() {

    score = 0
    correctCount = 0
    attempts = 3

    gameOver = false

    elResponse.textContent = '?'

    elMessage.textContent = 'O‘yin boshlandi!'

    elBody.style.backgroundColor = 'rgb(238, 254, 249)'

    elCheckBtn.disabled = false
    elInput.disabled = false

    updateResults()

    generateQuestion()

}


// =====================================
// 8. EVENTLAR
// =====================================

// Tekshirish tugmasi

elCheckBtn.addEventListener('click', function () {

    checkAnswer()

})


// Qayta boshlash tugmasi

elUpdateBtn.addEventListener('click', function () {

    restartGame()

})


// Enter tugmasi

elInput.addEventListener('keydown', function (event) {

    if (event.key === 'Enter') {

        checkAnswer()

    }

})
// Bu mening kommentariyam
console.log("Salom");

// Amal o'zgartirilganda

elOperation.addEventListener('change', function () {

    if (!gameOver) {

        elBody.style.backgroundColor = 'rgb(238, 254, 249)'

        elResponse.textContent = '?'

        elMessage.textContent = 'Yangi misol!'

        generateQuestion()

    }

})


// =====================================
// 9. O'YINNI ISHGA TUSHIRISH
// =====================================

restartGame()

