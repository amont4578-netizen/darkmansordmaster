
/* =====================================
   하와이 카사노바 게임
   게임을 움직이게 만드는 JavaScript
===================================== */

// 게임에 필요한 기본 숫자
let timeLeft = 60;
let score = 0;
let meetings = 0;

// 타이머를 저장하는 변수
let timerInterval = null;

// 게임 진행 여부
let gameRunning = false;

// 현재 캐릭터
let currentCharacter = null;

// 같은 캐릭터가 연속으로 나오지 않도록 관리
let lastCharacterIndex = -1;

// 캐릭터 정보
const characters = [

    {
        name: "소피아",
        emoji: "🌸",
        type: "밝고 활발한 성격",
        description: "여행과 새로운 만남을 좋아해!",
        message: "안녕! 하와이에는 처음 왔어?",
        favorite: 1,

        choices: [
            {
                text: "🌺 응! 정말 아름다운 곳이야.",
                points: 8,
                result: "소피아: 그렇지? 나도 하와이가 정말 좋아!"
            },
            {
                text: "☀️ 네 미소가 하와이 햇살보다 밝네!",
                points: 15,
                result: "소피아: 와! 정말 기분 좋은 칭찬이야!"
            },
            {
                text: "🏄 서핑하기 좋은 장소를 추천해 줄래?",
                points: 10,
                result: "소피아: 좋아! 내가 아는 곳을 알려줄게!"
            }
        ]
    },

    {
        name: "에밀리",
        emoji: "👩🏻",
        type: "차분하고 지적인 성격",
        description: "책과 음악을 좋아하는 캐릭터",
        message: "안녕! 요즘 어떤 음악을 듣고 있어?",
        favorite: 0,

        choices: [
            {
                text: "🎵 다양한 음악을 듣는 걸 좋아해!",
                points: 15,
                result: "에밀리: 정말? 나도 음악을 정말 좋아해!"
            },
            {
                text: "🏖️ 음악보다는 바다가 더 좋은데?",
                points: 7,
                result: "에밀리: 하하! 바다도 정말 멋지지!"
            },
            {
                text: "📚 혹시 추천해 줄 만한 책이 있어?",
                points: 12,
                result: "에밀리: 좋은 책을 추천해 줄게!"
            }
        ]
    },

    {
        name: "올리비아",
        emoji: "👩🏽",
        type: "활동적이고 모험적인 성격",
        description: "운동과 모험을 즐기는 캐릭터",
        message: "오늘 정말 날씨가 좋다! 뭐 하고 싶어?",
        favorite: 2,

        choices: [
            {
                text: "☕ 카페에서 조용히 쉬고 싶어.",
                points: 7,
                result: "올리비아: 그것도 좋지만 난 모험이 좋아!"
            },
            {
                text: "📖 책을 읽으면서 시간을 보내자!",
                points: 8,
                result: "올리비아: 평화로운 하루도 좋겠다!"
            },
            {
                text: "🏄 같이 서핑하러 가볼까?",
                points: 15,
                result: "올리비아: 좋아! 신나는 하루가 되겠어!"
            }
        ]
    },

    {
        name: "이사벨",
        emoji: "👩🏼",
        type: "유쾌하고 장난기 많은 성격",
        description: "웃음과 재미있는 이야기를 좋아해!",
        message: "안녕! 나를 웃게 만들 수 있어?",
        favorite: 1,

        choices: [
            {
                text: "😂 재미있는 농담 하나 해줄까?",
                points: 12,
                result: "이사벨: 하하하! 정말 웃기다!"
            },
            {
                text: "🌹 오늘 정말 멋져 보여!",
                points: 15,
                result: "이사벨: 어머! 기분 좋은 말이네!"
            },
            {
                text: "🤔 음... 생각해 볼게.",
                points: 5,
                result: "이사벨: 하하! 너무 진지한 거 아니야?"
            }
        ]
    },

    {
        name: "미아",
        emoji: "👩🏻‍🦰",
        type: "상냥하고 다정한 성격",
        description: "자연과 동물을 사랑하는 캐릭터",
        message: "안녕! 하와이에서 가장 마음에 드는 건 뭐야?",
        favorite: 2,

        choices: [
            {
                text: "🌊 아름다운 바다가 정말 좋아!",
                points: 12,
                result: "미아: 나도 바다를 정말 사랑해!"
            },
            {
                text: "🏙️ 화려한 도시가 가장 좋아!",
                points: 7,
                result: "미아: 도시도 매력이 있지!"
            },
            {
                text: "🌴 자연 속에서 산책하고 싶어!",
                points: 15,
                result: "미아: 나도 그래! 같이 산책할래?"
            }
        ]
    }

];


// =====================================
// HTML 요소 가져오기
// =====================================

const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const meetingsElement = document.getElementById("meetings");

const timerBar = document.getElementById("timer-bar");

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const avatarElement = document.getElementById("character-avatar");
const nameElement = document.getElementById("character-name");
const typeElement = document.getElementById("character-type");
const descriptionElement = document.getElementById("character-description");

const messageElement = document.getElementById("character-message");

const choicesElement = document.getElementById("choices");
const feedbackElement = document.getElementById("feedback");

const bestScoreElement = document.getElementById("best-score");


// =====================================
// 최고 기록 불러오기
// =====================================

// 브라우저에 저장된 최고 점수 가져오기
function loadBestScore() {

    const savedScore = localStorage.getItem("hawaiiBestScore");

    const bestScore = Number(savedScore) || 0;

    bestScoreElement.textContent = bestScore + "점";

}


// =====================================
// 게임 시작
// =====================================

function startGame() {

    // 이전 타이머가 있다면 멈추기
    clearInterval(timerInterval);

    // 점수 초기화
    timeLeft = 60;
    score = 0;
    meetings = 0;

    // 게임 상태 초기화
    gameRunning = true;
    lastCharacterIndex = -1;

    // 화면 숫자 초기화
    updateStatus();

    // 화면 바꾸기
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    // 새로운 캐릭터 보여주기
    showNextCharacter();

    // 1초마다 시간 줄이기
    timerInterval = setInterval(function() {

        timeLeft--;

        timerElement.textContent = timeLeft;

        // 시간 막대 줄이기
        timerBar.style.width = (timeLeft / 60 * 100) + "%";

        // 10초 이하일 때 경고 색상
        if (timeLeft <= 10) {
            timerBar.style.background = "#ff6b81";
        }

        // 시간이 끝나면 게임 종료
        if (timeLeft <= 0) {
            endGame();
        }

    }, 1000);

}


// =====================================
// 게임 점수 화면 갱신
// =====================================

function updateStatus() {

    scoreElement.textContent = score;

    meetingsElement.textContent = meetings;

    timerElement.textContent = timeLeft;

    timerBar.style.width = (timeLeft / 60 * 100) + "%";

    timerBar.style.background =
        "linear-gradient(90deg, #48c9b0, #f5a4b8)";

}


// =====================================
// 다음 캐릭터 보여주기
// =====================================

function showNextCharacter() {

    // 게임이 끝났으면 실행하지 않기
    if (!gameRunning) return;

    // 캐릭터를 무작위로 선택
    let randomIndex;

    do {

        randomIndex = Math.floor(
            Math.random() * characters.length
        );

    } while (
        randomIndex === lastCharacterIndex &&
        characters.length > 1
    );

    lastCharacterIndex = randomIndex;

    // 선택한 캐릭터 저장
    currentCharacter = characters[randomIndex];

    // 캐릭터 정보 화면에 표시
    avatarElement.textContent = currentCharacter.emoji;

    nameElement.textContent = currentCharacter.name;

    typeElement.textContent = currentCharacter.type;

    descriptionElement.textContent =
        currentCharacter.description;

    messageElement.textContent =
        currentCharacter.message;

    // 선택지 만들기
    choicesElement.innerHTML = "";

    currentCharacter.choices.forEach(function(choice, index) {

        // 새로운 버튼 만들기
        const button = document.createElement("button");

        button.className = "choice-btn";

        button.textContent = choice.text;

        // 버튼을 누르면 선택 결과 실행
        button.addEventListener("click", function() {

            selectChoice(index);

        });

        // 화면에 버튼 추가
        choicesElement.appendChild(button);

    });

    // 이전 결과 메시지 숨기기
    feedbackElement.classList.add("hidden");

}


// =====================================
// 대답 선택하기
// =====================================

function selectChoice(index) {

    // 게임이 진행 중이 아니면 무시
    if (!gameRunning) return;

    // 선택한 대답 가져오기
    const choice = currentCharacter.choices[index];

    // 선택한 대답의 점수 추가
    score += choice.points;

    // 만남 횟수 증가
    meetings++;

    // 화면 점수 갱신
    updateStatus();

    // 선택 결과 보여주기
    feedbackElement.textContent =
        choice.result + " (+" + choice.points + "점)";

    feedbackElement.classList.remove("hidden");

    // 선택지를 잠시 비활성화
    const buttons = choicesElement.querySelectorAll("button");

    buttons.forEach(function(button) {

        button.disabled = true;

    });

    // 0.9초 후 다음 캐릭터 등장
    setTimeout(function() {

        if (gameRunning) {
            showNextCharacter();
        }

    }, 900);

}


// =====================================
// 카사노바 등급 정하기
// =====================================

function getRank() {

    if (score >= 500) {
        return "👑 전설의 카사노바";
    }

    if (score >= 350) {
        return "🔥 하와이의 인기남";
    }

    if (score >= 200) {
        return "💗 매력 만점";
    }

    if (score >= 100) {
        return "🌺 로맨스 초보 탈출";
    }

    return "🌴 하와이 카사노바 입문자";

}


// =====================================
// 게임 종료
// =====================================

function endGame() {

    // 게임 중지
    gameRunning = false;

    // 타이머 멈추기
    clearInterval(timerInterval);

    // 게임 화면 숨기기
    gameScreen.classList.add("hidden");

    // 결과 화면 보여주기
    endScreen.classList.remove("hidden");

    // 결과 표시
    document.getElementById("final-score").textContent =
        score + "점";

    document.getElementById("final-rank").textContent =
        getRank();

    document.getElementById("final-meetings").textContent =
        meetings + "번";

    document.getElementById("end-message").textContent =
        "60초 동안 " + meetings +
        "번의 대화를 나눴어요!";

    // 최고 기록 확인
    const oldBest = Number(
        localStorage.getItem("hawaiiBestScore")
    ) || 0;

    // 새로운 최고 점수라면 저장
    if (score > oldBest) {

        localStorage.setItem(
            "hawaiiBestScore",
            score
        );

        bestScoreElement.textContent = score + "점";

    }

    // 최고 기록 다시 불러오기
    loadBestScore();

}


// =====================================
// 버튼 연결
// =====================================

// 게임 시작 버튼
startButton.addEventListener("click", startGame);

// 다시 시작 버튼
restartButton.addEventListener("click", startGame);


// =====================================
// 처음 게임을 열었을 때 실행
// =====================================

// 저장된 기록 표시
loadBestScore();
