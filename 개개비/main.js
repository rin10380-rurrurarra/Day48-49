const menuData = {
    "한식": [
        {
            name: "김치찌개",
            description: "매콤하고 깊은 맛의 한국 대표 찌개",
            reason: "든든하고 따뜻한 한식을 찾는 상황에 좋아요"
        },
        {
            name: "제육볶음",
            description: "매콤한 양념으로 볶은 돼지고기 요리",
            reason: "스트레스 풀리는 매운 음식이 먹고 싶을 때 좋아요"
        },
        {
            name: "비빔밥",
            description: "다양한 나물과 고기를 비벼 먹는 건강한 한식",
            reason: "가볍지만 균형 잡힌 한 끼를 원할 때 좋아요"
        },
        {
            name: "불고기",
            description: "달콤짭짤한 양념의 소고기 볶음",
            reason: "특별한 날이 아니어도 기분 내기 좋은 메뉴예요"
        },
        {
            name: "된장찌개",
            description: "구수한 된장 맛이 일품인 국민 찌개",
            reason: "속을 편안하게 해주는 집밥이 생각날 때 추천해요"
        }
    ],
    "양식": [
        {
            name: "파스타",
            description: "면과 소스를 함께 즐기는 대표 이탈리아 요리",
            reason: "부담 없이 즐길 수 있는 양식을 찾을 때 좋아요"
        },
        {
            name: "피자",
            description: "치즈와 토핑이 풍부한 인기 메뉴",
            reason: "여럿이 함께 먹기 좋은 메뉴예요"
        },
        {
            name: "리조또",
            description: "부드러운 크림이나 소스에 볶은 쌀 요리",
            reason: "속이 든든하면서도 부드러운 음식을 원할 때 딱이에요"
        },
        {
            name: "스테이크",
            description: "육즙이 살아있는 구운 고기 요리",
            reason: "힘내고 싶은 날, 나를 위한 선물로 최고예요"
        },
        {
            name: "샐러드",
            description: "신선한 채소와 드레싱이 어우러진 요리",
            reason: "산뜻하고 가벼운 한 끼를 원할 때 추천해요"
        }
    ],
    "중식": [
        {
            name: "짜장면",
            description: "달콤하고 짭짤한 춘장 소스 면 요리",
            reason: "언제 먹어도 질리지 않는 이사하는 날의 소울푸드"
        },
        {
            name: "짬뽕",
            description: "얼큰하고 시원한 국물의 해물 면 요리",
            reason: "해장이 필요하거나 매콤한 국물이 당길 때 좋아요"
        },
        {
            name: "탕수육",
            description: "바삭하게 튀긴 고기에 새콤달콤 소스",
            reason: "메인 메뉴만으로 부족할 때 최고의 파트너예요"
        },
        {
            name: "마파두부",
            description: "부드러운 두부와 매콤한 소스의 조화",
            reason: "밥 한 공기 뚝딱 비우고 싶을 때 추천드려요"
        },
        {
            name: "볶음밥",
            description: "고소한 불맛이 살아있는 중식 볶음밥",
            reason: "면보다는 밥이 당기는 중식 마니아를 위한 선택"
        }
    ],
    "일식": [
        {
            name: "초밥",
            description: "신선한 회와 밥이 어우러진 고급 요리",
            reason: "깔끔하고 정갈한 한 끼를 즐기고 싶을 때 좋아요"
        },
        {
            name: "라멘",
            description: "진한 육수와 쫄깃한 면발의 일본식 국수",
            reason: "뜨끈한 국물과 깊은 풍미를 느끼고 싶을 때 추천해요"
        },
        {
            name: "돈까스",
            description: "겉바속촉, 두툼한 고기 튀김 요리",
            reason: "바삭한 식감과 고기의 맛을 동시에 느끼고 싶을 때"
        },
        {
            name: "우동",
            description: "탱글한 면발과 깔끔한 가쓰오부시 육수",
            reason: "비 오는 날이나 추운 날 따뜻하게 즐기기 좋아요"
        },
        {
            name: "규동",
            description: "달콤한 간장 소스에 볶은 소고기 덮밥",
            reason: "빠르고 간편하게 든든한 한 끼를 원할 때 좋아요"
        }
    ],
    "디저트": [
        {
            name: "케이크",
            description: "달콤하고 부드러운 디저트",
            reason: "기분 전환이 필요할 때 좋아요"
        },
        {
            name: "마카롱",
            description: "바삭하고 달콤한 프랑스 디저트",
            reason: "가볍게 즐기기 좋은 달콤한 간식이에요"
        },
        {
            name: "와플",
            description: "겉은 바삭, 속은 촉촉한 격자무늬 빵",
            reason: "다양한 토핑과 함께 풍성하게 즐기기 좋아요"
        },
        {
            name: "아이스크림",
            description: "시원하고 달달한 대표 냉동 간식",
            reason: "식후 입가심으로 이만한 게 없죠!"
        },
        {
            name: "크레페",
            description: "얇게 구운 반죽에 과일과 시럽을 곁들인 요리",
            reason: "고급스러운 단맛을 천천히 음미하고 싶을 때 추천해요"
        }
    ]
};

// State management
let currentList = [];
let lastKeyword = "";
const history = JSON.parse(localStorage.getItem('menuHistory')) || [];

// DOM Elements
const keywordInput = document.getElementById('keyword-input');
const recommendBtn = document.getElementById('recommend-btn');
const randomBtn = document.getElementById('random-btn');
const refreshBtn = document.getElementById('refresh-btn');
const resetBtn = document.getElementById('reset-btn');
const menuGrid = document.getElementById('menu-grid');
const resultArea = document.getElementById('result-area');
const resultCard = document.getElementById('result-card');
const historyList = document.getElementById('history-list');

const resetModal = document.getElementById('reset-modal');
const confirmResetBtn = document.getElementById('confirm-reset');
const cancelResetBtn = document.getElementById('cancel-reset');

// Initialize history
function renderHistory() {
    historyList.innerHTML = '';
    history.slice(-10).reverse().forEach(menu => {
        const li = document.createElement('li');
        li.className = 'history__item';
        li.textContent = menu;
        historyList.appendChild(li);
    });
}
renderHistory();

// Functions
function recommendMenu() {
    const keyword = keywordInput.value.trim();
    lastKeyword = keyword;
    
    let filteredList = [];
    if (menuData[keyword]) {
        filteredList = menuData[keyword];
    } else {
        // Fallback for other keywords
        filteredList = [
            menuData["한식"][0], // 김치찌개
            { name: "라면", description: "간단하고 매콤한 국민 간식", reason: "빠르게 먹고 싶을 때 최고예요" },
            { name: "떡볶이", description: "매콤달콤한 국민 간식", reason: "스트레스 풀리는 간식이 당길 때 좋아요" },
            menuData["일식"][2], // 돈까스
            menuData["양식"][0]  // 파스타
        ];
    }

    currentList = filteredList;
    renderCards(currentList);
    
    randomBtn.disabled = false;
    refreshBtn.disabled = false;
    resultArea.style.display = 'none';
}

function renderCards(list) {
    menuGrid.innerHTML = '';
    list.forEach(item => {
        const card = document.createElement('article');
        card.className = 'menu-card';
        card.innerHTML = `
            <h3 class="menu-card__title">${item.name}</h3>
            <p class="menu-card__desc">${item.description}</p>
            <p class="menu-card__reason">${item.reason}</p>
        `;
        menuGrid.appendChild(card);
    });
}

function pickRandom() {
    if (currentList.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * currentList.length);
    const selected = currentList[randomIndex];
    
    // Smooth scroll to results
    resultArea.style.display = 'block';
    resultCard.innerHTML = `
        <h2 class="result-card__label">오늘의 메뉴</h2>
        <h3 class="result-card__title" style="font-size: 28px; margin-bottom: 12px;">${selected.name}</h3>
        <p class="result-card__desc" style="color: #666; margin-bottom: 16px;">${selected.description}</p>
        <p class="result-card__reason" style="font-weight: bold; color: var(--color-yellow);">${selected.reason}</p>
    `;
    
    resultArea.scrollIntoView({ behavior: 'smooth' });
    
    // Add to history
    if (!history.includes(selected.name)) {
        history.push(selected.name);
        localStorage.setItem('menuHistory', JSON.stringify(history));
        renderHistory();
    }
}

function refreshMenu() {
    // Shuffling the current list to provide "different" recommendations
    const shuffled = [...currentList].sort(() => Math.random() - 0.5);
    renderCards(shuffled);
    resultArea.style.display = 'none';
}

function showResetPopup() {
    resetModal.style.display = 'flex';
}

function hideResetPopup() {
    resetModal.style.display = 'none';
}

function performReset() {
    currentList = [];
    lastKeyword = "";
    keywordInput.value = "";
    menuGrid.innerHTML = "";
    resultArea.style.display = "none";
    randomBtn.disabled = true;
    refreshBtn.disabled = true;
    
    history.length = 0;
    localStorage.removeItem('menuHistory');
    renderHistory();
    
    hideResetPopup();
}

// Event Listeners
recommendBtn.addEventListener('click', recommendMenu);
keywordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') recommendMenu();
});
randomBtn.addEventListener('click', pickRandom);
refreshBtn.addEventListener('click', refreshMenu);
resetBtn.addEventListener('click', showResetPopup);
cancelResetBtn.addEventListener('click', hideResetPopup);
confirmResetBtn.addEventListener('click', performReset);
