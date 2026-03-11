// Do your work here...
let books = [];


function loadBooks() {
  const bookData = localStorage.getItem("Bookshelf");
  if (bookData) {
    books = JSON.parse(bookData);
    renderIncompleteBooks();
    renderCompleteBooks();
  }
}

loadBooks();

function renderBooks() {
  renderIncompleteBooks();
  renderCompleteBooks();
}

document.getElementById("bookFormIsComplete").addEventListener("change", function () {
  const completeStatus = document.querySelector(".readBook");
  completeStatus.textContent = this.checked ? "Selesai dibaca" : "Belum selesai dibaca";
});

function saveBooks() {
  localStorage.setItem("Bookshelf", JSON.stringify(books));
}

function addBook() {
  const bookTitle = document.getElementById("bookFormTitle").value;
  const bookAuthor = document.getElementById("bookFormAuthor").value;
  const bookYear = document.getElementById("bookFormYear").value;
  const isComplete = document.getElementById("bookFormIsComplete").checked;
  books.push({
    id: new Date().getTime(),
    title: bookTitle,
    author: bookAuthor,
    year: parseInt(bookYear),
    isComplete: isComplete,
  });
  saveBooks();
  renderBooks();
}


function renderIncompleteBooks() {
  const incompleteBookList = document.getElementById("incompleteBookList");
  incompleteBookList.innerHTML = "";
  books
    .filter((book) => !book.isComplete)
    .forEach((book) => {
      incompleteBookList.innerHTML += `
            <div class="bookItem" data-bookid="${book.id}" data-testid="bookItem">
                <h3 data-testid="bookItemTitle">${book.title}</h3>
                <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
                <p data-testid="bookItemYear">Tahun: ${book.year}</p>
                <div>
                    <button onclick="completeBookButton(${book.id})" data-testid="bookItemIsCompleteButton">
                        Selesai dibaca
                    </button>
                    <button onclick="deleteBookButton(${book.id})" data-testid="bookItemDeleteButton">Hapus Buku</button>
                    <button onclick="editBookButton(${book.id})" data-testid="bookItemEditButton">Edit Buku</button>
                </div>
            </div>`;
    });
}

function renderCompleteBooks() {
  const completeBookList = document.getElementById("completeBookList");
  completeBookList.innerHTML = "";
  books
    .filter((book) => book.isComplete)
    .forEach((book) => {
      completeBookList.innerHTML += `
            <div class="bookItem" data-bookid="${book.id}" data-testid="bookItem">
                <h3 data-testid="bookItemTitle">${book.title}</h3>
                <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
                <p data-testid="bookItemYear">Tahun: ${book.year}</p>
                <div>
                    <button onclick="incompleteBookButton(${book.id})" data-testid="bookItemIsCompleteButton">
                        Belum Selesai dibaca
                    </button>
                    <button onclick="deleteBookButton(${book.id})" data-testid="bookItemDeleteButton">Hapus Buku</button>
                    <button onclick="editBookButton(${book.id})" data-testid="bookItemEditButton">Edit Buku</button>
                </div>
            </div>`;
    });
}

function findBookTitle(title) {
  loadBooks();
  if (!title) {
    renderBooks();
    return;
  }
  books = books.filter((book) =>
    book.title.toLowerCase().includes(title.toLowerCase()),
  );
  renderBooks();
}

function completeBookButton(bookId) {
  const book = books.find((book) => book.id === bookId);
  console.log(book)
  if (book) {
    book.isComplete = !book.isComplete;
    saveBooks();
    renderBooks();
  }
}

function incompleteBookButton(bookId) { 
    const book = books.find((book) => book.id === bookId);
    if (book) {
        book.isComplete = !book.isComplete;
        saveBooks();
        renderBooks();
    }
}

function deleteBookButton(bookId) {
    if (!confirm("Apakah Anda yakin ingin menghapus buku ini?")) {
        return;
    }
    books = books.filter((book) => book.id !== bookId);
    saveBooks();
    renderBooks();
}

function editBookButton(bookId) {
    const book = books.find((book) => book.id === bookId);
    if (book) {
        const bookItem = document.querySelector(`[data-bookid="${bookId}"]`);
        bookItem.classList.add('editing');
        bookItem.innerHTML = `
            <label for="editTitle-${bookId}">Judul:</label>
            <input type="text" value="${book.title}" id="editTitle-${bookId}" />
            <label for="editAuthor-${bookId}">Penulis:</label>
            <input type="text" value="${book.author}" id="editAuthor-${bookId}" />
            <label for="editYear-${bookId}">Tahun:</label>
            <input type="number" value="${book.year}" id="editYear-${bookId}" />
            <div>
                <button class="saveEditButton" onclick="saveEditBook(${bookId})">Simpan</button>
                <button class="cancelEditButton" onclick="renderBooks()">Batal</button>
            </div>`;
    }
}

function saveEditBook(bookId) {
    const book = books.find((book) => book.id === bookId);
    if (book) {
        book.title = document.getElementById(`editTitle-${bookId}`).value;
        book.author = document.getElementById(`editAuthor-${bookId}`).value;
        book.year = parseInt(document.getElementById(`editYear-${bookId}`).value);
        saveBooks();
        renderBooks();
    }
}


document
  .getElementById("searchBook")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const title = document.getElementById("searchBookTitle").value;
    findBookTitle(title);
  });

document
  .getElementById("bookForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    addBook();
  });
