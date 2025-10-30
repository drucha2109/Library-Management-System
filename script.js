let books = [];
let bookId = 1;

function addBook() {
    const titleInput = document.getElementById('book-title');
    const title = titleInput.value.trim();
    if (title === '') {
        alert('Please enter book title');
        return;
    }
    books.push({id: bookId++, title: title, available: true});
    titleInput.value = '';
    renderTable();
}

function renderTable() {
    const table = document.getElementById('books-table');
    table.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
    `;

    books.forEach(book => {
        const row = table.insertRow();
        row.insertCell(0).innerText = book.id;
        row.insertCell(1).innerText = book.title;
        row.insertCell(2).innerText = book.available ? 'Available' : 'Issued';
        const actionCell = row.insertCell(3);

        if (book.available) {
            const issueBtn = document.createElement('button');
            issueBtn.innerText = 'Issue';
            issueBtn.onclick = () => issueBook(book.id);
            actionCell.appendChild(issueBtn);
        } else {
            const returnBtn = document.createElement('button');
            returnBtn.innerText = 'Return';
            returnBtn.onclick = () => returnBook(book.id);
            actionCell.appendChild(returnBtn);
        }
    });
}

function issueBook(id) {
    const book = books.find(b => b.id === id);
    if (book && book.available) {
        book.available = false;
        renderTable();
        alert(`${book.title} issued successfully!`);
    }
}

function returnBook(id) {
    const book = books.find(b => b.id === id);
    if (book && !book.available) {
        book.available = true;
        renderTable();
        alert(`${book.title} returned successfully!`);
    }
}
