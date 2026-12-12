/* منصة الدكتور يحيى محمود - سكريبت التفاعل والتحكم الشامل */

// الإعدادات الأولية وبيانات الحساب
let studentData = {
    name: '',
    phone: '',
    grade: 'الثالث الثانوي',
    focusMinutes: 0,
    completedLectures: 0,
    totalLectures: 8,
    completedTasks: 0,
    points: 0,
    level: 1,
    joinedRoomId: null,
    joinedRoomName: '',
    roomSessionSeconds: 0,
    roomTimerInterval: null,
    sessionTasks: [],
    audioNode: null,
    audioCtx: null
};

// 15 غرفة تركيز تفاعلية
const FOCUS_ROOMS = [
    { id: 1, name: "غرفة 1: الهدوء التام والتركيز العميق 🤫", track: "عام", desc: "مذاكرة صامتة بدون تشتت نظام 50/10", online: 24, capacity: 30 },
    { id: 2, name: "غرفة 2: شعبة علمي علوم — الأحياء والجيولوجيا 🧬", track: "علمي", desc: "مراجعة الرسومات والتراكيب الجيولوجية", online: 19, capacity: 25 },
    { id: 3, name: "غرفة 3: شعبة علمي رياضة — التفاضل والتكامل 📐", track: "علمي", desc: "حل المسائل واختبارات بنك الأسئلة", online: 15, capacity: 25 },
    { id: 4, name: "غرفة 4: الشعبة الأدبية — التاريخ والجغرافيا 📜", track: "أدبي", desc: "تلخيص الخرائط والشخصيات التاريخية", online: 17, capacity: 25 },
    { id: 5, name: "غرفة 5: معسكر الفيزياء الكهربية والحديثة ⚡", track: "علمي", desc: "شرح قانوني كيرشوف والدوائر الكهربية", online: 28, capacity: 30 },
    { id: 6, name: "غرفة 6: الكيمياء العضوية والتحليلية 🧪", track: "علمي", desc: "معادلات وتسمية المركبات العضوية", online: 21, capacity: 25 },
    { id: 7, name: "غرفة 7: تحدي اللغة العربية — النحو والبلاغة 📚", track: "عام", desc: "حل قطع النحو وإعراب الشواهد", online: 22, capacity: 30 },
    { id: 8, name: "غرفة 8: اللغة الإنجليزية والقواعد 🔤", track: "عام", desc: "مراجعة الترجمة والمفردات والقواعد", online: 14, capacity: 25 },
    { id: 9, name: "غرفة 9: الفرنساوي والألماني 🇫🇷", track: "عام", desc: "مراجعة المواقف وحل المواضيع", online: 12, capacity: 20 },
    { id: 10, name: "غرفة 10: سبرينت الإنجاز السريع ⏱️", track: "عام", desc: "جلسة 25 دقيقة إنجاز مكثف للمهام", online: 26, capacity: 30 },
    { id: 11, name: "غرفة 11: مذاكرة الفجر والبركة المبكرة 🌅", track: "عام", desc: "تركيز استثنائي بعد صلاة الفجر", online: 11, capacity: 20 },
    { id: 12, name: "غرفة 12: إنجاز الواجبات المتراكمة 📝", track: "عام", desc: "تصفية الواجبات والتكاليف المتبقية", online: 16, capacity: 25 },
    { id: 13, name: "غرفة 13: الفلسفة والمنطق والتربية الوطنية 🧠", track: "أدبي", desc: "فهم وحفظ نظريات التعلم والذكاءات", online: 9, capacity: 20 },
    { id: 14, name: "غرفة 14: الديناميكا والاستاتيكا ⚙️", track: "علمي", desc: "حل بنك أسئلة قوانين نيوتن", online: 8, capacity: 20 },
    { id: 15, name: "غرفة 15: التحدي المفتوح (3 ساعات متواصلة) 🏆", track: "عام", desc: "جلسات مذاكرة طريحة بدون انقطاع", online: 5, capacity: 20 }
];

document.addEventListener('DOMContentLoaded', function() {
    loadStudentData();
    initAuthForms();
    renderKPIs();
    renderFocusRooms();
    checkActiveSession();
    updatePrayerTime();
});

// تحميل بيانات الطالب وضمان بدء الحساب الجديد بـ 0 ساعات تركيز
function loadStudentData() {
    const savedName = localStorage.getItem('studentName');
    const savedPhone = localStorage.getItem('studentPhone');
    const savedMinutes = localStorage.getItem('studentFocusMinutes');
    const savedLectures = localStorage.getItem('studentCompletedLectures');
    const savedPoints = localStorage.getItem('studentPoints');

    studentData.name = savedName || 'طالب جديد';
    studentData.phone = savedPhone || '';
    
    // أي طالب جديد لا توجد له بيانات سابقة يبدأ بـ 0 ساعات ودقائق تركيز
    studentData.focusMinutes = savedMinutes ? parseInt(savedMinutes) : 0;
    studentData.completedLectures = savedLectures ? parseInt(savedLectures) : 0;
    studentData.points = savedPoints ? parseInt(savedPoints) : 0;

    const nameSpan = document.getElementById('student-name');
    if (nameSpan) nameSpan.textContent = studentData.name;
}

function saveStudentData() {
    localStorage.setItem('studentName', studentData.name);
    localStorage.setItem('studentFocusMinutes', studentData.focusMinutes);
    localStorage.setItem('studentCompletedLectures', studentData.completedLectures);
    localStorage.setItem('studentPoints', studentData.points);
}

// تحديث لوحة الإحصائيات (KPIs)
function renderKPIs() {
    const minEl = document.getElementById('kpi-focus-hours');
    if (minEl) {
        const hours = (studentData.focusMinutes / 60).toFixed(1);
        minEl.textContent = `${hours} ساعة (${studentData.focusMinutes} دقيقة)`;
    }

    const lecEl = document.getElementById('kpi-lectures');
    if (lecEl) {
        lecEl.textContent = `${studentData.completedLectures} / ${studentData.totalLectures}`;
    }

    const ptsEl = document.getElementById('kpi-points');
    if (ptsEl) {
        ptsEl.textContent = `${studentData.points} نقطة`;
    }
}

// عرض قائمة غرف التركيز الـ 15
function renderFocusRooms() {
    const container = document.getElementById('rooms-grid-container');
    if (!container) return;

    container.innerHTML = FOCUS_ROOMS.map(room => {
        const isJoined = studentData.joinedRoomId === room.id;
        return `
            <div class="room-card ${isJoined ? 'active-joined' : ''}">
                <div>
                    <div class="card-badge">${room.track}</div>
                    <h3 class="room-title">${room.name}</h3>
                    <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 12px;">${room.desc}</p>
                    <div class="card-meta">👥 الأعضاء المتواجدون: <strong>${room.online}</strong> / ${room.capacity} طالب</div>
                </div>
                <button class="${isJoined ? 'btn-danger' : 'btn-card'}" onclick="toggleJoinRoom(${room.id})">
                    ${isJoined ? 'داخل الغرفة الآن — مغادرة 🚪' : 'انضمام للغرفة 🎧'}
                </button>
            </div>
        `;
    }).join('');
}

// الانضمام والدخول التفاعلي لغرفة التركيز
function toggleJoinRoom(roomId) {
    if (studentData.joinedRoomId === roomId) {
        leaveRoom();
    } else {
        joinRoom(roomId);
    }
}

function joinRoom(roomId) {
    const room = FOCUS_ROOMS.find(r => r.id === roomId);
    if (!room) return;

    studentData.joinedRoomId = room.id;
    studentData.joinedRoomName = room.name;
    studentData.roomSessionSeconds = 0;

    renderFocusRooms();
    showActiveRoomDashboard(room);
    startRoomTimer();
}

function showActiveRoomDashboard(room) {
    const activeDashboard = document.getElementById('active-room-dashboard');
    if (!activeDashboard) return;

    activeDashboard.style.display = 'block';
    activeDashboard.scrollIntoView({ behavior: 'smooth' });

    document.getElementById('active-room-title').textContent = room.name;
    document.getElementById('active-room-desc').textContent = room.desc;
    document.getElementById('active-room-buddies').textContent = `أنت و ${room.online} طالباً تذاكرون معاً الآن ⚡`;
}

function startRoomTimer() {
    if (studentData.roomTimerInterval) clearInterval(studentData.roomTimerInterval);

    studentData.roomTimerInterval = setInterval(() => {
        studentData.roomSessionSeconds++;
        const mins = String(Math.floor(studentData.roomSessionSeconds / 60)).padStart(2, '0');
        const secs = String(studentData.roomSessionSeconds % 60).padStart(2, '0');

        const clockEl = document.getElementById('room-timer-clock');
        if (clockEl) clockEl.textContent = `${mins}:${secs}`;
    }, 1000);
}

function leaveRoom() {
    if (!studentData.joinedRoomId) return;

    if (studentData.roomTimerInterval) clearInterval(studentData.roomTimerInterval);
    stopAudioAmbiance();

    const minsGained = Math.floor(studentData.roomSessionSeconds / 60);
    studentData.focusMinutes += minsGained;
    studentData.points += minsGained * 5; // 5 نقاط لكل دقيقة تركيز
    saveStudentData();

    alert(`🏆 أحسنت! أنهيت جلسة تركيز في (${studentData.joinedRoomName}) وتم إضافة ${minsGained} دقيقة إلى حسابك!`);

    studentData.joinedRoomId = null;
    studentData.joinedRoomName = '';
    studentData.roomSessionSeconds = 0;

    const activeDashboard = document.getElementById('active-room-dashboard');
    if (activeDashboard) activeDashboard.style.display = 'none';

    renderFocusRooms();
    renderKPIs();
}

// محاكاة أصوات التركيز والمذاكرة (Web Audio API)
function playAudioAmbiance(type) {
    stopAudioAmbiance();
    if (type === 'none') return;

    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        studentData.audioCtx = new AudioCtx();
        const bufferSize = studentData.audioCtx.sampleRate * 2;
        const noiseBuffer = studentData.audioCtx.createBuffer(1, bufferSize, studentData.audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = studentData.audioCtx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const gainNode = studentData.audioCtx.createGain();
        gainNode.gain.value = 0.05; // صوت هادئ مريح للمذاكرة

        whiteNoise.connect(gainNode);
        gainNode.connect(studentData.audioCtx.destination);
        whiteNoise.start();

        studentData.audioNode = whiteNoise;
    } catch (e) {
        console.log("Audio not supported or waiting user click.");
    }
}

function stopAudioAmbiance() {
    if (studentData.audioNode) {
        try { studentData.audioNode.stop(); } catch(e){}
        studentData.audioNode = null;
    }
    if (studentData.audioCtx) {
        try { studentData.audioCtx.close(); } catch(e){}
        studentData.audioCtx = null;
    }
}

// إدارة مهام جلسة التركيز
function addSessionTask() {
    const input = document.getElementById('session-task-input');
    if (!input || !input.value.trim()) return;

    const taskText = input.value.trim();
    studentData.sessionTasks.push({ id: Date.now(), text: taskText, done: false });
    input.value = '';

    renderSessionTasks();
}

function toggleSessionTask(taskId) {
    const task = studentData.sessionTasks.find(t => t.id === taskId);
    if (task) {
        task.done = !task.done;
        renderSessionTasks();
    }
}

function renderSessionTasks() {
    const list = document.getElementById('session-tasks-list');
    if (!list) return;

    list.innerHTML = studentData.sessionTasks.map(t => `
        <div class="todo-item ${t.done ? 'completed' : ''}" onclick="toggleSessionTask(${t.id})">
            <input type="checkbox" ${t.done ? 'checked' : ''}>
            <span>${t.text}</span>
        </div>
    `).join('');
}

// تسجيل الدخول وإنشاء الحساب
function initAuthForms() {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                alert('⚠️ كلمة السر وتأكيد كلمة السر غير متطابقتين!');
                return;
            }

            // تهيئة حساب طالب جديد بـ 0 دقائق تركيز
            localStorage.setItem('studentName', fullname);
            localStorage.setItem('studentPhone', phone);
            localStorage.setItem('studentFocusMinutes', '0');
            localStorage.setItem('studentCompletedLectures', '0');
            localStorage.setItem('studentPoints', '0');

            alert(`🎉 أهلاً بك يا ${fullname}! تم إنشاء حسابك بنجاح. جاري توجيهك للوحة التحكم...`);
            window.location.href = 'dashboard.html';
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const phone = document.getElementById('phone').value.trim();

            if (!localStorage.getItem('studentName')) {
                localStorage.setItem('studentName', 'طالب د. يحيى');
                localStorage.setItem('studentFocusMinutes', '0');
            }

            alert('🎉 تم تسجيل الدخول بنجاح! جاري التوجيه للوحة التحكم...');
            window.location.href = 'dashboard.html';
        });
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('studentName');
            window.location.href = 'index.html';
        });
    }
}

function updatePrayerTime() {
    const prayerTimeSpan = document.getElementById('header-prayer-time');
    if (prayerTimeSpan) {
        prayerTimeSpan.textContent = 'الظهر 12:15 م';
    }
}
