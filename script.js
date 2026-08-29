document.addEventListener('DOMContentLoaded', () => {
    const gradeView = document.getElementById('grade-view');
    const unitView = document.getElementById('unit-view');
    const vocabView = document.getElementById('vocab-view');
    const pageTitle = document.getElementById('page-title');
    const backBtn = document.getElementById('back-btn');

    // --- 1. DANH SÁCH LỚP HỌC VÀ SỐ UNIT ---
    const gradesList = [
        { id: 6, name: "ENG FLYER", units: 12 }, // Đã đổi tên Lớp 6 thành ENG FLYER
        { id: 9, name: "ENG TEEN", units: 12 },
        { id: 11, name: "ENG HIGH SCHOOL", units: 10 },
    ];

    // --- 2. DỮ LIỆU TỪ VỰNG (word - pronunciation - type - meaning) ---
    const vocabData = {
        "6-1": [
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "School bag", "pronunciation": "/skuːl bæɡ/", "type": "N", "meaning": "Cặp sách"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Pencil case", "pronunciation": "/ˈpensl keɪs/", "type": "N", "meaning": "Hộp bút"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Pencil sharpener", "pronunciation": "/ˈpensl ʃɑːpnə/", "type": "N", "meaning": "Đồ chuốt bút chì"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Rubber", "pronunciation": "/ˈrʌbə/", "type": "N", "meaning": "Cục tẩy"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Compass", "pronunciation": "/ˈkʌmpəs/", "type": "N", "meaning": "Com-pa"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Calculator", "pronunciation": "/ˈkælkjʊleɪtə/", "type": "N", "meaning": "Máy tính cầm tay"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Notebook", "pronunciation": "/ˈnəʊtbʊk/", "type": "N", "meaning": "Quyển vở"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUPPLIES", "word": "Uniform", "pronunciation": "/ˈjuːnɪfɔːm/", "type": "N", "meaning": "Đồng phục"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "English", "pronunciation": "/ˈɪŋɡlɪʃ/", "type": "N", "meaning": "Môn tiếng Anh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Vietnamese", "pronunciation": "/ˌvjetnəˈmiːz/", "type": "N", "meaning": "Môn tiếng Việt"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Russian", "pronunciation": "/ˈrʌʃn/", "type": "N", "meaning": "Môn tiếng Nga"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Foreign language", "pronunciation": "/ˌfɒrən ˈlæŋɡwɪdʒ/", "type": "N", "meaning": "Ngoại ngữ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "History", "pronunciation": "/ˈhɪstri/", "type": "N", "meaning": "Môn lịch sử"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Maths", "pronunciation": "/mæθs/", "type": "N", "meaning": "Môn toán"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Science", "pronunciation": "/ˈsaɪəns/", "type": "N", "meaning": "Môn khoa học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Biology", "pronunciation": "/baɪˈɒlədʒi/", "type": "N", "meaning": "Môn sinh học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Art", "pronunciation": "/ɑːt/", "type": "N", "meaning": "Môn mỹ thuật"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL SUBJECTS", "word": "Music", "pronunciation": "/ˈmjuːzɪk/", "type": "N", "meaning": "Môn âm nhạc"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Classroom", "pronunciation": "/ˈklɑːsruːm/", "type": "N", "meaning": "Phòng học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Computer room", "pronunciation": "/kəmˈpjuːtə ruːm/", "type": "N", "meaning": "Phòng máy tính"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Library", "pronunciation": "/ˈlaɪbrəri/", "type": "N", "meaning": "Thư viện"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "School garden", "pronunciation": "/skuːl ˈɡɑːdn/", "type": "N", "meaning": "Vườn trường"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Playground", "pronunciation": "/ˈpleɪɡraʊnd/", "type": "N", "meaning": "Sân chơi"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Swimming pool", "pronunciation": "/ˈswɪmɪŋ puːl/", "type": "N", "meaning": "Hồ bơi"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Greenhouse", "pronunciation": "/ˈɡriːnhaʊs/", "type": "N", "meaning": "Nhà kính"},
            {"topic": "UNIT 1: MY NEW SCHOOL - SCHOOL PLACES", "word": "Farm", "pronunciation": "/fɑːm/", "type": "N", "meaning": "Nông trại"},
            {"topic": "UNIT 1: MY NEW SCHOOL - TYPES OF SCHOOLS", "word": "Primary school", "pronunciation": "/ˈpraɪməri skuːl/", "type": "N", "meaning": "Trường tiểu học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - TYPES OF SCHOOLS", "word": "Lower secondary school", "pronunciation": "/ˈləʊə ˈsekəndri skuːl/", "type": "N", "meaning": "Trường trung học cơ sở"},
            {"topic": "UNIT 1: MY NEW SCHOOL - TYPES OF SCHOOLS", "word": "Boarding school", "pronunciation": "/ˈbɔːdɪŋ skuːl/", "type": "N", "meaning": "Trường nội trú"},
            {"topic": "UNIT 1: MY NEW SCHOOL - TYPES OF SCHOOLS", "word": "International school", "pronunciation": "/ˌɪntəˈnæʃnəl skuːl/", "type": "N", "meaning": "Trường quốc tế"},
            {"topic": "UNIT 1: MY NEW SCHOOL - PEOPLE AT SCHOOL", "word": "Student", "pronunciation": "/ˈstjuːdnt/", "type": "N", "meaning": "Học sinh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - PEOPLE AT SCHOOL", "word": "Classmate", "pronunciation": "/ˈklɑːsmeɪt/", "type": "N", "meaning": "Bạn cùng lớp"},
            {"topic": "UNIT 1: MY NEW SCHOOL - PEOPLE AT SCHOOL", "word": "Friend", "pronunciation": "/frend/", "type": "N", "meaning": "Bạn bè"},
            {"topic": "UNIT 1: MY NEW SCHOOL - PEOPLE AT SCHOOL", "word": "Teacher", "pronunciation": "/ˈtiːtʃə/", "type": "N", "meaning": "Giáo viên"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "Village", "pronunciation": "/ˈvɪlɪdʒ/", "type": "N", "meaning": "Ngôi làng"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "Town", "pronunciation": "/taʊn/", "type": "N", "meaning": "Thị trấn"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "Country", "pronunciation": "/ˈkʌntri/", "type": "N", "meaning": "Vùng quê, nông thôn"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "City", "pronunciation": "/ˈsɪti/", "type": "N", "meaning": "Thành phố"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "Mountain", "pronunciation": "/ˈmaʊntən/", "type": "N", "meaning": "Ngọn núi"},
            {"topic": "UNIT 1: MY NEW SCHOOL - LOCATIONS", "word": "Green fields", "pronunciation": "/ɡriːn fiːldz/", "type": "N", "meaning": "Cánh đồng xanh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - FOOD AND MEALS", "word": "Breakfast", "pronunciation": "/ˈbrekfəst/", "type": "N", "meaning": "Bữa sáng"},
            {"topic": "UNIT 1: MY NEW SCHOOL - FOOD AND MEALS", "word": "Lunch", "pronunciation": "/lʌntʃ/", "type": "N", "meaning": "Bữa trưa"},
            {"topic": "UNIT 1: MY NEW SCHOOL - FOOD AND MEALS", "word": "Dinner", "pronunciation": "/ˈdɪnə/", "type": "N", "meaning": "Bữa tối"},
            {"topic": "UNIT 1: MY NEW SCHOOL - FOOD AND MEALS", "word": "Snack", "pronunciation": "/snæk/", "type": "N", "meaning": "Bữa ăn nhẹ, đồ ăn vặt"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Small", "pronunciation": "/smɔːl/", "type": "Adj", "meaning": "Nhỏ bé"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Large", "pronunciation": "/lɑːdʒ/", "type": "Adj", "meaning": "Lớn, rộng"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Heavy", "pronunciation": "/ˈhevi/", "type": "Adj", "meaning": "Nặng"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Smart", "pronunciation": "/smɑːt/", "type": "Adj", "meaning": "Bảnh bao, thông minh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Healthy", "pronunciation": "/ˈhelθi/", "type": "Adj", "meaning": "Khỏe mạnh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Interesting", "pronunciation": "/ˈɪntrəstɪŋ/", "type": "Adj", "meaning": "Thú vị"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Favourite", "pronunciation": "/ˈfeɪvərɪt/", "type": "Adj", "meaning": "Yêu thích"},
            {"topic": "UNIT 1: MY NEW SCHOOL - DESCRIPTIONS", "word": "Same", "pronunciation": "/seɪm/", "type": "Adj", "meaning": "Giống nhau, cùng"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Go to school", "pronunciation": "/ɡəʊ tə skuːl/", "type": "Phr.v", "meaning": "Đi học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Go home", "pronunciation": "/ɡəʊ həʊm/", "type": "Phr.v", "meaning": "Về nhà"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Go shopping", "pronunciation": "/ɡəʊ ˈʃɒpɪŋ/", "type": "Phr.v", "meaning": "Đi mua sắm"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Go on holiday", "pronunciation": "/ɡəʊ ɒn ˈhɒlədeɪ/", "type": "Phr.v", "meaning": "Đi nghỉ mát"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Travel", "pronunciation": "/ˈtrævl/", "type": "V", "meaning": "Đi du lịch"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Walk", "pronunciation": "/wɔːk/", "type": "V", "meaning": "Đi bộ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Ride bicycles", "pronunciation": "/raɪd ˈbaɪsɪklz/", "type": "Phr.v", "meaning": "Đạp xe đạp"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Take the bus", "pronunciation": "/teɪk ðə bʌs/", "type": "Phr.v", "meaning": "Đi xe buýt"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Play football", "pronunciation": "/pleɪ ˈfʊtbɔːl/", "type": "Phr.v", "meaning": "Chơi bóng đá"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Do exercise", "pronunciation": "/duː ˈeksəsaɪz/", "type": "Phr.v", "meaning": "Tập thể dục"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Study", "pronunciation": "/ˈstʌdi/", "type": "V", "meaning": "Học tập"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Learn", "pronunciation": "/lɜːn/", "type": "V", "meaning": "Học"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Teach", "pronunciation": "/tiːtʃ/", "type": "V", "meaning": "Dạy"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Paint", "pronunciation": "/peɪnt/", "type": "V", "meaning": "Tô màu, vẽ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Sing", "pronunciation": "/sɪŋ/", "type": "V", "meaning": "Hát"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Share", "pronunciation": "/ʃeə/", "type": "V", "meaning": "Chia sẻ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Remember", "pronunciation": "/rɪˈmembə/", "type": "V", "meaning": "Nhớ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Wear", "pronunciation": "/weə/", "type": "V", "meaning": "Mặc"},
            {"topic": "UNIT 1: MY NEW SCHOOL - ACTIVITIES AND ACTIONS", "word": "Put on", "pronunciation": "/pʊt ɒn/", "type": "Phr.v", "meaning": "Mặc vào"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Minute", "pronunciation": "/ˈmɪnɪt/", "type": "N", "meaning": "Phút"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Money", "pronunciation": "/ˈmʌni/", "type": "N", "meaning": "Tiền"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Reason", "pronunciation": "/ˈriːzn/", "type": "N", "meaning": "Lý do"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Advice", "pronunciation": "/ədˈvaɪs/", "type": "N", "meaning": "Lời khuyên"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Secret", "pronunciation": "/ˈsiːkrət/", "type": "N", "meaning": "Bí mật"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Painting", "pronunciation": "/ˈpeɪntɪŋ/", "type": "N", "meaning": "Bức tranh"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Cartoon", "pronunciation": "/kɑːˈtuːn/", "type": "N", "meaning": "Phim hoạt hình"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Dream", "pronunciation": "/driːm/", "type": "N", "meaning": "Giấc mơ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Shower", "pronunciation": "/ˈʃaʊə/", "type": "N", "meaning": "Vòi hoa sen, việc tắm vòi sen"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Cinema", "pronunciation": "/ˈsɪnəmə/", "type": "N", "meaning": "Rạp chiếu phim"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Holiday", "pronunciation": "/ˈhɒlədeɪ/", "type": "N", "meaning": "Kỳ nghỉ"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Mark", "pronunciation": "/mɑːk/", "type": "N", "meaning": "Điểm số"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Exam", "pronunciation": "/ɪɡˈzæm/", "type": "N", "meaning": "Kỳ thi"},
            {"topic": "UNIT 1: MY NEW SCHOOL - OTHERS", "word": "Break time", "pronunciation": "/breɪk taɪm/", "type": "N", "meaning": "Giờ ra chơi"},
        ]
    };

    let currentGrade = null;
    let currentUnit = null;
    let currentVocabList = [];
    let currentIndex = 0;

    // HIỂN THỊ DANH SÁCH LỚP
    function renderGrades() {
        pageTitle.style.display = 'block';
        pageTitle.textContent = 'Vui lòng chọn Lớp học';
        gradeView.classList.remove('hidden');
        unitView.classList.add('hidden');
        vocabView.classList.add('hidden');
        backBtn.classList.add('hidden');

        gradeView.innerHTML = '';
        gradesList.forEach(gradeObj => {
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.textContent = gradeObj.name;
            btn.onclick = () => showUnits(gradeObj);
            gradeView.appendChild(btn);
        });
    }

    // HIỂN THỊ DANH SÁCH UNIT
    function showUnits(gradeObj) {
        currentGrade = gradeObj;
        pageTitle.style.display = 'block';
        pageTitle.textContent = `${gradeObj.name} - Chọn Unit`;
        gradeView.classList.add('hidden');
        unitView.classList.remove('hidden');
        vocabView.classList.add('hidden');
        backBtn.classList.remove('hidden');

        unitView.innerHTML = '';
        const totalUnits = gradeObj.units || 10;

        for (let i = 1; i <= totalUnits; i++) {
            const btn = document.createElement('button');
            btn.className = 'btn';
            btn.textContent = `Unit ${i}`;
            btn.onclick = () => showVocab(gradeObj.id, i);
            unitView.appendChild(btn);
        }
    }

    // HIỂN THỊ FLASHCARD TỪ VỰNG
    function showVocab(gradeId, unit) {
        currentUnit = unit;
        pageTitle.style.display = 'none';
        
        gradeView.classList.add('hidden');
        unitView.classList.add('hidden');
        vocabView.classList.remove('hidden');
        backBtn.classList.remove('hidden');

        const key = `${gradeId}-${unit}`;
        currentVocabList = vocabData[key] || [
            { 
                topic: `${currentGrade ? currentGrade.name : 'Lớp ' + gradeId} - Unit ${unit}`, 
                word: "No Data", 
                pronunciation: "",
                type: "N", 
                meaning: "Chưa có từ vựng cho Unit này", 
                image: "images/anh-mac-dinh.jpg" 
            }
        ];

        currentIndex = 0;
        updateCard();
    }

    // CẬP NHẬT NỘI DUNG THẺ FLASHCARD
    window.updateCard = function() {
        if (!currentVocabList || currentVocabList.length === 0) return;
        const currentItem = currentVocabList[currentIndex];

        document.getElementById("topicText").textContent = currentItem.topic || `UNIT ${currentUnit}`;
        document.getElementById("wordText").textContent = currentItem.word;
        document.getElementById("pronunciationText").textContent = currentItem.pronunciation || '';
        document.getElementById("meaningText").textContent = `(${currentItem.type ? currentItem.type.toLowerCase() : 'n'}): ${currentItem.meaning}`;
        document.getElementById("counterText").textContent = `${currentIndex + 1} / ${currentVocabList.length}`;

        document.getElementById("prevBtn").disabled = (currentIndex === 0);
        document.getElementById("nextBtn").disabled = (currentIndex === currentVocabList.length - 1);
    };

    // PHÁT ÂM (Chỉ đọc thuộc tính word)
    window.playAudio = function() {
        if (!currentVocabList[currentIndex]) return;
        const word = currentVocabList[currentIndex].word;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-GB';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    // CHUYỂN THẺ SAU / TRƯỚC
    window.nextCard = function() {
        if (currentIndex < currentVocabList.length - 1) {
            currentIndex++;
            updateCard();
        }
    };

    window.prevCard = function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCard();
        }
    };

    // NÚT QUAY LẠI
    if (backBtn) {
        backBtn.onclick = () => {
            if (!vocabView.classList.contains('hidden')) {
                showUnits(currentGrade);
            } else if (!unitView.classList.contains('hidden')) {
                renderGrades();
            }
        };
    }

    // BẮT PHÍM MŨI TÊN VÀ SPACE
    document.addEventListener("keydown", function(event) {
        if (vocabView.classList.contains('hidden')) return;

        if (event.key === "ArrowRight") {
            nextCard();
        } else if (event.key === "ArrowLeft") {
            prevCard();
        } else if (event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            playAudio();
        }
    });

    // Bắt đầu ứng dụng
    renderGrades();
});