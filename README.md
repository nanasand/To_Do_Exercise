# 📝 Todo App

> Vanilla JavaScript로 만든 심플하고 강력한 할 일 관리 애플리케이션

![Todo App](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)

---

## 🚀 프로젝트 소개

이 프로젝트는 **순수 JavaScript**와 **Tailwind CSS**를 사용하여 만든 Todo 애플리케이션입니다.  
**데이터 중심 렌더링(Data-Driven Rendering)** 방식을 채택하여 상태 관리가 명확하고 유지보수가 쉽습니다.

### ✨ 주요 특징

- 🎯 **순수 JavaScript** - 프레임워크 없이 구현
- 💾 **LocalStorage** - 데이터 영구 저장
- 🎨 **Tailwind CSS** - 모던한 UI 디자인
- 🌓 **다크모드** - 라이트/다크 테마 전환
- 🔍 **필터 기능** - 전체/진행중/완료 필터링
- 📱 **반응형 디자인** - 모바일 최적화

---

## 📋 주요 기능

### **필수 기능 (7/7) ✅**

| 번호 | 기능 | 설명 |
|------|------|------|
| 1 | Todo 입력 | 할 일을 입력할 수 있는 텍스트 필드 |
| 2 | Todo 추가 | 버튼 클릭 또는 Enter 키로 추가 |
| 3 | 빈 값 방지 | 공백 입력 시 추가 방지 |
| 4 | Todo 목록 표시 | 추가된 할 일 목록 동적 렌더링 |
| 5 | 완료/미완료 변경 | 체크박스로 완료 상태 토글 |
| 6 | Todo 삭제 | 개별 항목 삭제 기능 |
| 7 | 화면 갱신 | 모든 작업 후 자동 화면 업데이트 |

### **추가 기능 (5/5) ✅**

| 번호 | 기능 | 설명 |
|------|------|------|
| 1 | LocalStorage 저장 | 페이지 새로고침 후에도 데이터 유지 |
| 2 | 필터 기능 | 전체/진행중/완료 필터링 |
| 3 | 완료 항목 일괄 삭제 | 완료된 항목 한 번에 삭제 |
| 4 | 통계 표시 | 전체/완료 개수 실시간 업데이트 |
| 5 | 다크모드 | 라이트/다크 테마 전환 |

---

## 🛠️ 사용 기술

### **프론트엔드**
- **HTML5** - 시맨틱 마크업
- **CSS3** - Tailwind CSS (CDN)
- **JavaScript (ES6+)** - Vanilla JS

### **API**
- **LocalStorage API** - 데이터 영구 저장

### **도구**
- **Visual Studio Code** - 코드 에디터
- **Git** - 버전 관리

---

## 🏗️ 핵심 로직

### **1. 데이터 중심 렌더링 (Data-Driven Rendering)**

이 앱은 **단일 데이터 소스(Single Source of Truth)** 원칙을 따릅니다.

```javascript
let todos = []; // 단일 데이터 소스

// 데이터 변경 → 렌더링 흐름
addTodo()    → todos.push()           → saveTodos() → renderTodos()
toggleTodo() → todo.completed = !...  → saveTodos() → renderTodos()
deleteTodo() → todos.filter()         → saveTodos() → renderTodos()
```

#### **장점**
- 🎯 **상태 관리가 명확함** - 모든 데이터가 `todos` 배열에 집중
- 🔄 **데이터와 UI가 항상 동기화됨** - `renderTodos()`가 항상 최신 상태 반영
- 🐛 **디버깅이 쉬움** - 데이터 흐름이 단방향
- 📦 **확장성이 좋음** - 새로운 기능 추가 시 구조 변경 최소화

#### **데이터 흐름도**
```
사용자 입력
    ↓
이벤트 발생 (클릭, Enter 키)
    ↓
함수 호출 (addTodo, toggleTodo, deleteTodo)
    ↓
데이터 변경 (todos 배열 수정)
    ↓
LocalStorage 저장 (saveTodos)
    ↓
화면 렌더링 (renderTodos)
    ↓
UI 업데이트 완료
```

---

### **2. 이벤트 위임 (Event Delegation)**

동적으로 생성되는 요소에 효율적으로 이벤트를 처리합니다.

```javascript
// 부모 요소에 단일 이벤트 리스너 등록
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
```

#### **장점**
- ✅ **동적 요소에 자동 적용** - 새로 생성된 요소에도 이벤트 작동
- ✅ **메모리 효율적** - 이벤트 리스너 1개만 등록
- ✅ **코드가 간결함** - 개별 요소마다 리스너 등록 불필요

#### **vs 개별 등록 방식**
| 구분 | 이벤트 위임 | 개별 등록 |
|------|------------|----------|
| 리스너 개수 | 1개 | N개 |
| 메모리 사용 | 적음 | 많음 |
| 동적 요소 | 자동 적용 | 재등록 필요 |
| 코드 복잡도 | 낮음 | 높음 |

---

## 📂 프로젝트 구조

```
todo-app/
├── index.html      # HTML 구조 및 레이아웃
├── script.js       # JavaScript 로직 (핵심 기능)
├── style.css       # 커스텀 CSS (필터 버튼, 다크모드)
└── README.md       # 프로젝트 문서
```

### **파일별 역할**

#### **index.html**
- 시맨틱 HTML 구조
- Tailwind CSS CDN 로드
- 헤더, 입력창, 필터 버튼, 할 일 목록, 통계 영역

#### **script.js**
- DOM 요소 선택
- 데이터 저장소 (`todos` 배열)
- 핵심 함수 (CRUD 기능)
- 이벤트 리스너 연결
- LocalStorage 연동

#### **style.css**
- 필터 버튼 스타일
- 다크모드 스타일
- 커스텀 애니메이션
- 반응형 디자인

---

## 🎓 개발 과정 회고

### **1단계: 기본 기능 구현**
**목표:** Todo 추가 및 목록 표시

**구현 내용:**
- `renderTodos()` 함수로 동적 렌더링
- `addTodo()` 함수로 할 일 추가
- Enter 키 지원 추가

**배운 점:**
- DOM 조작의 기본 원리
- `innerHTML` vs `createElement` 차이
- 이벤트 리스너 등록 방법

---

### **2단계: 완료/삭제 기능**
**목표:** 할 일 완료 토글 및 삭제

**구현 내용:**
- `toggleTodo(id)` 함수로 완료 상태 변경
- `deleteTodo(id)` 함수로 항목 삭제
- 이벤트 위임 방식 적용

**어려웠던 점:**
- 동적으로 생성된 요소에 이벤트 연결
- `data-id` 속성 활용법 이해

**해결 방법:**
- 이벤트 위임 패턴 학습
- `dataset` API 활용

---

### **3단계: LocalStorage 연동**
**목표:** 데이터 영구 저장

**구현 내용:**
- `saveTodos()` 함수로 저장
- `loadTodos()` 함수로 불러오기
- 모든 데이터 변경 시 자동 저장

**배운 점:**
- LocalStorage API 사용법
- JSON 직렬화/역직렬화
- 초기화 시점의 중요성

---

### **4단계: 필터 기능**
**목표:** 전체/진행중/완료 필터링

**구현 내용:**
- `getFilteredTodos()` 함수로 필터링
- 필터 버튼 UI 추가
- 활성 버튼 스타일 변경

**배운 점:**
- `filter()` 메서드 활용
- 조건부 렌더링
- CSS 클래스 동적 변경

---

### **5단계: 다크모드**
**목표:** 라이트/다크 테마 전환

**구현 내용:**
- `toggleDarkMode()` 함수 구현
- CSS 클래스 기반 스타일 변경
- LocalStorage에 설정 저장

**배운 점:**
- CSS 변수 활용
- 클래스 기반 테마 전환
- 사용자 설정 저장

---

### **전체 회고**

#### **잘한 점**
- ✅ 데이터 중심 렌더링으로 명확한 구조
- ✅ 함수 단일 책임 원칙 준수
- ✅ 이벤트 위임으로 효율적인 이벤트 처리
- ✅ 상세한 주석으로 가독성 향상

#### **개선 가능한 점**
- [ ] 드래그 앤 드롭으로 순서 변경
- [ ] 카테고리/태그 기능
- [ ] 마감일 설정
- [ ] 우선순위 설정
- [ ] 검색 기능
- [ ] 내보내기/가져오기 기능

---

## 💡 핵심 프롬프트 정리

개발 과정에서 사용한 주요 프롬프트를 단계별로 정리했습니다.

<details>
<summary><strong>1단계: 기본 구조 생성</strong></summary>

**프롬프트:**
```
"renderTodos()와 addTodo() 함수를 구현해줘.
- renderTodos(): todos 배열을 순회하며 li 요소를 동적으로 생성
- addTodo(): 입력값을 todos 배열에 추가하고 renderTodos() 호출"
```

**결과:**
- 기본 CRUD 구조 완성
- 동적 렌더링 구현

</details>

<details>
<summary><strong>2단계: 완료/삭제 기능</strong></summary>

**프롬프트:**
```
"생성된 Todo 아이템에 '완료 토글'과 '삭제' 기능을 추가해줘.

방법:
- renderTodos 내부에서 아이템을 만들 때, id 값을 dataset으로 할당
- toggleTodo(id): 해당 id의 completed 값을 반전시키고 renderTodos() 호출
- deleteTodo(id): filter 메서드를 사용하여 해당 id를 제외한 새 배열을 todos에 할당
- 각 아이템 옆에 체크박스와 삭제 버튼을 배치"
```

**결과:**
- 이벤트 위임 패턴 적용
- 완료/삭제 기능 구현

</details>

<details>
<summary><strong>3단계: 상태 관리</strong></summary>

**프롬프트:**
```
"필수 기능을 마무리하기 위해 다음 내용을 업데이트해줘.

- updateStatus() 함수를 만들어 현재 남은 할 일(completed가 false인 항목)의 개수를 계산해 화면에 표시
- renderTodos가 실행될 때마다 updateStatus도 함께 실행되도록 해줘
- 현재까지 작성된 전체 코드를 점검하고, 함수 간의 의존성이 깔끔한지 확인"
```

**결과:**
- 통계 기능 추가
- 코드 구조 최적화

</details>

<details>
<summary><strong>4단계: 고급 기능</strong></summary>

**프롬프트:**
```
"이제 선택 기능을 하나씩 추가하자.

1. LocalStorage: todos 배열이 변할 때마다 로컬 스토리지에 저장하고, 페이지 로드 시 데이터를 불러오도록 수정
2. 필터 기능: '전체/진행중/완료' 버튼을 추가해서 목록을 필터링해 보여줘 (배열 원본은 유지하고 출력만 필터링)
3. style.css 파일도 구현"
```

**결과:**
- LocalStorage 연동
- 필터 기능 구현
- 커스텀 CSS 추가

</details>

<details>
<summary><strong>5단계: 다크모드</strong></summary>

**프롬프트:**
```
"다크모드도 구현해 보자.

- 헤더에 다크모드 토글 버튼 추가 (🌙 ↔ ☀️)
- toggleDarkMode() 함수로 body에 'dark-mode' 클래스 추가/제거
- CSS에 다크모드 스타일 추가
- LocalStorage에 설정 저장"
```

**결과:**
- 다크모드 완성
- 사용자 설정 저장

</details>

<details>
<summary><strong>6단계: 문서화</strong></summary>

**프롬프트:**
```
"README.md 작성: 프로젝트 소개, 사용 기술, 핵심 로직(데이터 중심 렌더링), 
그리고 개발 과정에서의 회고, 핵심 프롬프트를 정리한 README를 작성해줘."
```

**결과:**
- 완성도 높은 README.md
- 프로젝트 문서화 완료

</details>

---

## 🚀 실행 방법

### **1. 프로젝트 다운로드**
```bash
git clone https://github.com/yourusername/todo-app.git
cd todo-app
```

### **2. 실행**
```bash
# 방법 1: 직접 열기
index.html 파일을 브라우저에서 열기

# 방법 2: Live Server 사용 (VS Code)
Live Server 확장 프로그램으로 실행
```

### **3. 끝!**
별도의 빌드 과정이나 패키지 설치가 필요 없습니다.

---

## 📊 기능 완성도

### **전체 완성도: 100%** ✨

| 카테고리 | 완성도 | 상태 |
|---------|--------|------|
| 필수 기능 | 7/7 | ✅ 100% |
| 추가 기능 | 5/5 | ✅ 100% |
| 코드 품질 | 우수 | ✅ 완료 |
| 반응형 디자인 | 완료 | ✅ 완료 |
| 문서화 | 완료 | ✅ 완료 |

---

## 📝 코드 하이라이트

### **데이터 중심 렌더링**
```javascript
// 단일 데이터 소스
let todos = [];

// 모든 변경은 renderTodos()를 통해 UI 업데이트
function renderTodos() {
    todoList.innerHTML = '';
    const filteredTodos = getFilteredTodos();
    
    filteredTodos.forEach((todo) => {
        // DOM 생성 및 추가
    });
    
    updateCounts();
}
```

### **이벤트 위임**
```javascript
// 부모 요소에 단일 리스너
todoList.addEventListener('click', (e) => {
    if (e.target.type === 'checkbox') {
        toggleTodo(Number(e.target.dataset.id));
    }
    if (e.target.tagName === 'BUTTON') {
        deleteTodo(Number(e.target.dataset.id));
    }
});
```

### **LocalStorage 연동**
```javascript
// 저장
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 불러오기
function loadTodos() {
    const saved = localStorage.getItem('todos');
    if (saved) {
        todos = JSON.parse(saved);
    }
}
```

---

## 🤝 기여 방법

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

---

## 👤 작성자

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 감사의 말

이 프로젝트를 통해 Vanilla JavaScript의 기본기를 다지고, 데이터 중심 렌더링의 중요성을 배울 수 있었습니다.

---

<div align="center">

**Made with ❤️ using Vanilla JavaScript**

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!

</div>
