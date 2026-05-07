// ============================================
// DOM 요소 선택
// ============================================
const todoInput = document.getElementById('todoInput');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const clearCompleted = document.getElementById('clearCompleted');
const darkModeToggle = document.getElementById('darkModeToggle');

// ============================================
// 데이터 저장소
// ============================================
// 할 일 데이터를 담을 배열
let todos = [];

// 현재 필터 상태
let currentFilter = 'all'; // 'all', 'active', 'completed'

// 다크모드 상태
let isDarkMode = false;

// Todo 객체 구조: { id: Date.now(), text: "", completed: false }

// ============================================
// 함수 정의 영역
// ============================================

// LocalStorage 저장 함수
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// LocalStorage 불러오기 함수
function loadTodos() {
    const saved = localStorage.getItem('todos');
    if (saved) {
        todos = JSON.parse(saved);
    }
}

// 카운트 업데이트 함수
function updateCounts() {
    totalCount.textContent = todos.length;
    completedCount.textContent = todos.filter(todo => todo.completed).length;
}

// 할 일 목록 렌더링 함수
function renderTodos() {
    // 1. 기존 목록 초기화
    todoList.innerHTML = '';
    
    // 2. 필터링된 todos 가져오기
    const filteredTodos = getFilteredTodos();
    
    // 3. 필터링된 배열이 비어있으면 placeholder 표시
    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <li class="todo-item-placeholder text-gray-400 text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                ${todos.length === 0 ? '할 일을 추가해보세요!' : '해당하는 할 일이 없습니다.'}
            </li>
        `;
        updateCounts();
        return;
    }
    
    // 4. 필터링된 todos 배열 순회하며 li 생성
    filteredTodos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-3 p-4 bg-white border-2 border-gray-200 rounded-lg hover:shadow-md transition-all';
        
        // 완료 상태에 따라 취소선 적용
        const textClass = todo.completed ? 'line-through text-gray-400' : 'text-gray-700';
        
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                   class="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                   data-id="${todo.id}">
            <span class="flex-1 ${textClass}">${todo.text}</span>
            <button class="text-red-500 hover:text-red-700 font-bold text-xl" data-id="${todo.id}">🗑️</button>
        `;
        
        todoList.appendChild(li);
    });
    
    // 5. 카운트 업데이트
    updateCounts();
}

// 할 일 추가 함수
function addTodo() {
    // 1. 입력값 가져오기
    const text = todoInput.value.trim();
    
    // 2. 빈 값 체크
    if (text === '') {
        return; // 빈 값이면 아무것도 하지 않음
    }
    
    // 3. 새로운 todo 객체 생성 및 배열에 추가
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(newTodo);
    
    // 4. LocalStorage에 저장
    saveTodos();
    
    // 5. 입력창 비우기
    todoInput.value = '';
    
    // 6. 화면 다시 그리기
    renderTodos();
}

// 완료 상태 토글 함수
function toggleTodo(id) {
    // 1. id에 해당하는 todo 찾기
    const todo = todos.find(todo => todo.id === id);
    
    // 2. completed 값 반전
    if (todo) {
        todo.completed = !todo.completed;
    }
    
    // 3. LocalStorage에 저장
    saveTodos();
    
    // 4. 화면 다시 그리기
    renderTodos();
}

// 할 일 삭제 함수
function deleteTodo(id) {
    // 1. filter로 해당 id를 제외한 새 배열 생성
    todos = todos.filter(todo => todo.id !== id);
    
    // 2. LocalStorage에 저장
    saveTodos();
    
    // 3. 화면 다시 그리기
    renderTodos();
}

// 필터링된 todos 반환 함수
function getFilteredTodos() {
    if (currentFilter === 'all') {
        return todos;
    } else if (currentFilter === 'active') {
        return todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        return todos.filter(todo => todo.completed);
    }
}

// 다크모드 토글 함수
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        darkModeToggle.textContent = '🌙';
    }
    
    // LocalStorage에 저장
    localStorage.setItem('darkMode', isDarkMode);
}

// 다크모드 불러오기 함수
function loadDarkMode() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }
}

// ============================================
// 이벤트 리스너 연결
// ============================================

// 추가 버튼 클릭 이벤트
addButton.addEventListener('click', addTodo);

// Enter 키 입력 이벤트
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 이벤트 위임: todoList에 클릭 이벤트 등록
todoList.addEventListener('click', (e) => {
    // 체크박스 클릭 시
    if (e.target.type === 'checkbox') {
        const id = Number(e.target.dataset.id);
        toggleTodo(id);
    }
    
    // 삭제 버튼 클릭 시
    if (e.target.tagName === 'BUTTON') {
        const id = Number(e.target.dataset.id);
        deleteTodo(id);
    }
});

// 완료 항목 일괄 삭제 이벤트
clearCompleted.addEventListener('click', () => {
    const completedCount = todos.filter(todo => todo.completed).length;
    
    if (completedCount === 0) {
        alert('삭제할 완료 항목이 없습니다.');
        return;
    }
    
    if (confirm(`완료된 ${completedCount}개의 항목을 모두 삭제하시겠습니까?`)) {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    }
});

// 필터 버튼 이벤트 리스너
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const filter = e.target.dataset.filter;
        currentFilter = filter;
        
        // 활성 버튼 스타일 변경
        filterButtons.forEach(b => b.classList.remove('filter-active'));
        e.target.classList.add('filter-active');
        
        renderTodos();
    });
});

// 다크모드 토글 버튼 이벤트
darkModeToggle.addEventListener('click', toggleDarkMode);

// ============================================
// 초기화
// ============================================
// LocalStorage에서 데이터 불러오기
loadTodos();

// 다크모드 설정 불러오기
loadDarkMode();

// 초기 렌더링
renderTodos();
