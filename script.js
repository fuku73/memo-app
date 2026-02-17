// メモを保存するキー（localStorage用）
const STORAGE_KEY = 'simple-memo-app';

// 必要な要素を取得
const memoInput = document.getElementById('memo-input');
const addBtn = document.getElementById('add-btn');
const memoList = document.getElementById('memo-list');
const emptyMessage = document.getElementById('empty-message');

// 保存されているメモを読み込む
function loadMemos() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

// メモを保存する
function saveMemos(memos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
}

// メモ一覧を画面に表示する
function displayMemos(memos) {
    memoList.innerHTML = '';

    if (memos.length === 0) {
        emptyMessage.classList.remove('hidden');
        return;
    }

    emptyMessage.classList.add('hidden');

    memos.forEach((memo, index) => {
        const li = document.createElement('li');
        li.className = 'memo-item';

        const span = document.createElement('span');
        span.className = 'memo-text';
        span.textContent = memo;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '削除';

        deleteBtn.addEventListener('click', () => {
            memos.splice(index, 1);
            saveMemos(memos);
            displayMemos(memos);
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        memoList.appendChild(li);
    });
}

// メモを追加する
function addMemo() {
    const text = memoInput.value.trim();
    if (!text) {
        alert('メモを入力してください。');
        return;
    }

    const memos = loadMemos();
    memos.push(text);
    saveMemos(memos);
    displayMemos(memos);

    memoInput.value = '';
    memoInput.focus();
}

// 初回読み込み時にメモを表示
let memos = loadMemos();
displayMemos(memos);

// ボタンクリックでメモ追加
addBtn.addEventListener('click', addMemo);

// Enterキーでメモ追加（Shift+Enterは改行）
memoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addMemo();
    }
});
