/* ========================================
   LibraVault — Application Logic
   ======================================== */

// ==========================================
//  Data Store (localStorage persistence)
// ==========================================
class DataStore {
    constructor() {
        this.books = this.load('lv_books') || [];
        this.members = this.load('lv_members') || [];
        this.transactions = this.load('lv_transactions') || [];
        this.activityLog = this.load('lv_activity') || [];

        // Seed sample data on first visit
        if (this.books.length === 0 && this.members.length === 0) {
            this.seedData();
        }
    }

    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch { return null; }
    }

    save() {
        localStorage.setItem('lv_books', JSON.stringify(this.books));
        localStorage.setItem('lv_members', JSON.stringify(this.members));
        localStorage.setItem('lv_transactions', JSON.stringify(this.transactions));
        localStorage.setItem('lv_activity', JSON.stringify(this.activityLog));
    }

    addActivity(type, message) {
        this.activityLog.unshift({
            id: this.uid(),
            type,
            message,
            timestamp: new Date().toISOString()
        });
        // Keep last 50 entries
        if (this.activityLog.length > 50) this.activityLog.length = 50;
        this.save();
    }

    uid() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    seedData() {
        const sampleBooks = [
            { id: this.uid(), title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0-7432-7356-5", genre: "Fiction", year: 1925, copies: 3, borrowedCopies: 1, description: "A story of decadence and excess in the Jazz Age." },
            { id: this.uid(), title: "A Brief History of Time", author: "Stephen Hawking", isbn: "978-0-553-38016-3", genre: "Science", year: 1988, copies: 2, borrowedCopies: 0, description: "Explores the universe from the Big Bang to black holes." },
            { id: this.uid(), title: "Clean Code", author: "Robert C. Martin", isbn: "978-0-13-235088-4", genre: "Technology", year: 2008, copies: 4, borrowedCopies: 2, description: "A handbook of agile software craftsmanship." },
            { id: this.uid(), title: "Sapiens", author: "Yuval Noah Harari", isbn: "978-0-06-231609-7", genre: "History", year: 2011, copies: 3, borrowedCopies: 1, description: "A brief history of humankind and our species." },
            { id: this.uid(), title: "Meditations", author: "Marcus Aurelius", isbn: "978-0-14-044933-4", genre: "Philosophy", year: 180, copies: 2, borrowedCopies: 0, description: "Personal writings of the Roman Emperor on Stoic philosophy." },
            { id: this.uid(), title: "1984", author: "George Orwell", isbn: "978-0-451-52493-5", genre: "Fiction", year: 1949, copies: 5, borrowedCopies: 3, description: "A dystopian social science fiction novel." },
            { id: this.uid(), title: "The Design of Everyday Things", author: "Don Norman", isbn: "978-0-465-05065-9", genre: "Technology", year: 2013, copies: 2, borrowedCopies: 1, description: "A primer on the design of objects in everyday life." },
            { id: this.uid(), title: "Cosmos", author: "Carl Sagan", isbn: "978-0-345-53943-4", genre: "Science", year: 1980, copies: 3, borrowedCopies: 0, description: "A personal voyage through space and time." },
            { id: this.uid(), title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0-06-112008-4", genre: "Fiction", year: 1960, copies: 4, borrowedCopies: 1, description: "A classic novel about racial injustice in the Deep South." },
            { id: this.uid(), title: "Steve Jobs", author: "Walter Isaacson", isbn: "978-1-4516-4853-9", genre: "Biography", year: 2011, copies: 2, borrowedCopies: 0, description: "The exclusive biography of Apple co-founder Steve Jobs." },
        ];

        const sampleMembers = [
            { id: this.uid(), name: "Alice Johnson", email: "alice@example.com", phone: "+1 (555) 123-4567", type: "Premium", address: "123 Oak Street, Springfield", joinDate: "2024-01-15", booksBorrowed: 2 },
            { id: this.uid(), name: "Bob Martinez", email: "bob.m@example.com", phone: "+1 (555) 234-5678", type: "Standard", address: "456 Elm Avenue, Shelbyville", joinDate: "2024-03-22", booksBorrowed: 1 },
            { id: this.uid(), name: "Carol Chen", email: "carol.chen@example.com", phone: "+1 (555) 345-6789", type: "Student", address: "789 Pine Road, Capital City", joinDate: "2024-06-10", booksBorrowed: 3 },
            { id: this.uid(), name: "David Okafor", email: "d.okafor@example.com", phone: "+1 (555) 456-7890", type: "Faculty", address: "321 Maple Drive, Ogdenville", joinDate: "2024-02-28", booksBorrowed: 1 },
            { id: this.uid(), name: "Emma Thompson", email: "emma.t@example.com", phone: "+1 (555) 567-8901", type: "Premium", address: "654 Cedar Lane, North Haverbrook", joinDate: "2024-05-05", booksBorrowed: 2 },
        ];

        this.books = sampleBooks;
        this.members = sampleMembers;

        // Create some sample transactions
        const today = new Date();
        const daysAgo = (d) => {
            const dt = new Date(today);
            dt.setDate(dt.getDate() - d);
            return dt.toISOString().split('T')[0];
        };
        const daysFromNow = (d) => {
            const dt = new Date(today);
            dt.setDate(dt.getDate() + d);
            return dt.toISOString().split('T')[0];
        };

        this.transactions = [
            { id: this.uid(), bookId: sampleBooks[0].id, memberId: sampleMembers[0].id, bookTitle: sampleBooks[0].title, memberName: sampleMembers[0].name, issueDate: daysAgo(20), dueDate: daysAgo(6), returnDate: null, status: 'overdue' },
            { id: this.uid(), bookId: sampleBooks[2].id, memberId: sampleMembers[1].id, bookTitle: sampleBooks[2].title, memberName: sampleMembers[1].name, issueDate: daysAgo(10), dueDate: daysFromNow(4), returnDate: null, status: 'issued' },
            { id: this.uid(), bookId: sampleBooks[2].id, memberId: sampleMembers[2].id, bookTitle: sampleBooks[2].title, memberName: sampleMembers[2].name, issueDate: daysAgo(5), dueDate: daysFromNow(9), returnDate: null, status: 'issued' },
            { id: this.uid(), bookId: sampleBooks[3].id, memberId: sampleMembers[3].id, bookTitle: sampleBooks[3].title, memberName: sampleMembers[3].name, issueDate: daysAgo(15), dueDate: daysAgo(1), returnDate: null, status: 'overdue' },
            { id: this.uid(), bookId: sampleBooks[5].id, memberId: sampleMembers[4].id, bookTitle: sampleBooks[5].title, memberName: sampleMembers[4].name, issueDate: daysAgo(12), dueDate: daysFromNow(2), returnDate: null, status: 'issued' },
            { id: this.uid(), bookId: sampleBooks[5].id, memberId: sampleMembers[0].id, bookTitle: sampleBooks[5].title, memberName: sampleMembers[0].name, issueDate: daysAgo(8), dueDate: daysFromNow(6), returnDate: null, status: 'issued' },
            { id: this.uid(), bookId: sampleBooks[5].id, memberId: sampleMembers[2].id, bookTitle: sampleBooks[5].title, memberName: sampleMembers[2].name, issueDate: daysAgo(30), dueDate: daysAgo(16), returnDate: daysAgo(14), status: 'returned' },
            { id: this.uid(), bookId: sampleBooks[6].id, memberId: sampleMembers[2].id, bookTitle: sampleBooks[6].title, memberName: sampleMembers[2].name, issueDate: daysAgo(7), dueDate: daysFromNow(7), returnDate: null, status: 'issued' },
            { id: this.uid(), bookId: sampleBooks[8].id, memberId: sampleMembers[4].id, bookTitle: sampleBooks[8].title, memberName: sampleMembers[4].name, issueDate: daysAgo(3), dueDate: daysFromNow(11), returnDate: null, status: 'issued' },
        ];

        this.activityLog = [
            { id: this.uid(), type: 'issued', message: `"1984" issued to Emma Thompson`, timestamp: new Date(Date.now() - 3 * 86400000).toISOString() },
            { id: this.uid(), type: 'added', message: `New book added: "Steve Jobs"`, timestamp: new Date(Date.now() - 5 * 86400000).toISOString() },
            { id: this.uid(), type: 'returned', message: `"1984" returned by Carol Chen`, timestamp: new Date(Date.now() - 14 * 86400000).toISOString() },
            { id: this.uid(), type: 'issued', message: `"Clean Code" issued to Bob Martinez`, timestamp: new Date(Date.now() - 10 * 86400000).toISOString() },
            { id: this.uid(), type: 'added', message: `New member: David Okafor`, timestamp: new Date(Date.now() - 20 * 86400000).toISOString() },
        ];

        this.save();
    }
}

// ==========================================
//  Application Controller
// ==========================================
class LibraVault {
    constructor() {
        this.store = new DataStore();
        this.currentPage = 'dashboard';
        this.currentBookFilter = 'all';
        this.currentTxnFilter = 'all';
        this.deleteCallback = null;

        this.init();
    }

    init() {
        this.bindNavigation();
        this.bindModals();
        this.bindForms();
        this.bindSearch();
        this.bindFilters();
        this.setCurrentDate();
        this.refreshAll();
        this.updateOverdueStatuses();
    }

    // ==========================================
    //  Navigation
    // ==========================================
    bindNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.navigateTo(page);
            });
        });

        // "View All" buttons on dashboard
        document.querySelectorAll('[data-page]').forEach(btn => {
            if (btn.classList.contains('nav-link')) return;
            btn.addEventListener('click', () => {
                this.navigateTo(btn.dataset.page);
            });
        });

        // Mobile menu
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        menuToggle?.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Close sidebar on navigation (mobile)
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar.classList.contains('open') &&
                !sidebar.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
    }

    navigateTo(page) {
        this.currentPage = page;

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`.nav-link[data-page="${page}"]`)?.classList.add('active');

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const targetPage = document.getElementById(`page-${page}`);
        if (targetPage) {
            targetPage.classList.add('active');
            // Re-trigger animation
            targetPage.style.animation = 'none';
            targetPage.offsetHeight; // force reflow
            targetPage.style.animation = '';
        }

        // Close mobile sidebar
        document.getElementById('sidebar')?.classList.remove('open');
    }

    setCurrentDate() {
        const el = document.getElementById('currentDate');
        if (el) {
            const now = new Date();
            el.textContent = now.toLocaleDateString('en-US', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            });
        }
    }

    // ==========================================
    //  Modals
    // ==========================================
    bindModals() {
        // Book modal
        const openBookModal = () => this.openModal('bookModal', () => {
            document.getElementById('bookModalTitle').textContent = 'Add New Book';
            document.getElementById('bookForm').reset();
            document.getElementById('bookId').value = '';
        });

        document.getElementById('addBookBtn')?.addEventListener('click', openBookModal);
        document.getElementById('addBookBtnEmpty')?.addEventListener('click', openBookModal);
        document.getElementById('closeBookModal')?.addEventListener('click', () => this.closeModal('bookModal'));
        document.getElementById('cancelBookModal')?.addEventListener('click', () => this.closeModal('bookModal'));

        // Member modal
        const openMemberModal = () => this.openModal('memberModal', () => {
            document.getElementById('memberModalTitle').textContent = 'Add New Member';
            document.getElementById('memberForm').reset();
            document.getElementById('memberId').value = '';
        });

        document.getElementById('addMemberBtn')?.addEventListener('click', openMemberModal);
        document.getElementById('addMemberBtnEmpty')?.addEventListener('click', openMemberModal);
        document.getElementById('closeMemberModal')?.addEventListener('click', () => this.closeModal('memberModal'));
        document.getElementById('cancelMemberModal')?.addEventListener('click', () => this.closeModal('memberModal'));

        // Issue modal
        document.getElementById('issueBookBtn')?.addEventListener('click', () => {
            this.populateIssueDropdowns();
            this.openModal('issueModal', () => {
                document.getElementById('issueForm').reset();
                const today = new Date().toISOString().split('T')[0];
                document.getElementById('issueDate').value = today;
                const due = new Date();
                due.setDate(due.getDate() + 14);
                document.getElementById('dueDate').value = due.toISOString().split('T')[0];
            });
        });
        document.getElementById('closeIssueModal')?.addEventListener('click', () => this.closeModal('issueModal'));
        document.getElementById('cancelIssueModal')?.addEventListener('click', () => this.closeModal('issueModal'));

        // Return modal
        document.getElementById('returnBookBtn')?.addEventListener('click', () => {
            this.populateReturnDropdown();
            this.openModal('returnModal', () => {
                document.getElementById('returnForm').reset();
                document.getElementById('returnDate').value = new Date().toISOString().split('T')[0];
            });
        });
        document.getElementById('closeReturnModal')?.addEventListener('click', () => this.closeModal('returnModal'));
        document.getElementById('cancelReturnModal')?.addEventListener('click', () => this.closeModal('returnModal'));

        // Confirm modal
        document.getElementById('closeConfirmModal')?.addEventListener('click', () => this.closeModal('confirmModal'));
        document.getElementById('cancelConfirmModal')?.addEventListener('click', () => this.closeModal('confirmModal'));
        document.getElementById('confirmDeleteBtn')?.addEventListener('click', () => {
            if (this.deleteCallback) this.deleteCallback();
            this.closeModal('confirmModal');
        });

        // Close on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) this.closeModal(overlay.id);
            });
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay.active').forEach(m => {
                    this.closeModal(m.id);
                });
            }
        });
    }

    openModal(id, setup) {
        if (setup) setup();
        document.getElementById(id)?.classList.add('active');
    }

    closeModal(id) {
        document.getElementById(id)?.classList.remove('active');
    }

    // ==========================================
    //  Forms
    // ==========================================
    bindForms() {
        // Book form
        document.getElementById('bookForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveBook();
        });

        // Member form
        document.getElementById('memberForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveMember();
        });

        // Issue form
        document.getElementById('issueForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.issueBook();
        });

        // Return form
        document.getElementById('returnForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.returnBook();
        });
    }

    // ==========================================
    //  Search
    // ==========================================
    bindSearch() {
        document.getElementById('bookSearch')?.addEventListener('input', (e) => {
            this.renderBooks(e.target.value.trim());
        });

        document.getElementById('memberSearch')?.addEventListener('input', (e) => {
            this.renderMembers(e.target.value.trim());
        });
    }

    // ==========================================
    //  Filters
    // ==========================================
    bindFilters() {
        // Book filters
        document.querySelectorAll('.filter-chip[data-filter]').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip[data-filter]').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                this.currentBookFilter = chip.dataset.filter;
                this.renderBooks();
            });
        });

        // Transaction filters
        document.querySelectorAll('.filter-chip[data-txn-filter]').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip[data-txn-filter]').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                this.currentTxnFilter = chip.dataset.txnFilter;
                this.renderTransactions();
            });
        });
    }

    // ==========================================
    //  Book CRUD
    // ==========================================
    saveBook() {
        const id = document.getElementById('bookId').value;
        const book = {
            id: id || this.store.uid(),
            title: document.getElementById('bookTitle').value.trim(),
            author: document.getElementById('bookAuthor').value.trim(),
            isbn: document.getElementById('bookISBN').value.trim(),
            genre: document.getElementById('bookGenre').value,
            year: parseInt(document.getElementById('bookYear').value) || null,
            copies: parseInt(document.getElementById('bookCopies').value) || 1,
            borrowedCopies: 0,
            description: document.getElementById('bookDescription').value.trim()
        };

        if (id) {
            // Edit existing
            const idx = this.store.books.findIndex(b => b.id === id);
            if (idx !== -1) {
                book.borrowedCopies = this.store.books[idx].borrowedCopies;
                this.store.books[idx] = book;
            }
            this.toast('Book updated successfully', 'success');
        } else {
            // Add new
            this.store.books.push(book);
            this.store.addActivity('added', `New book added: "${book.title}"`);
            this.toast('Book added successfully', 'success');
        }

        this.store.save();
        this.closeModal('bookModal');
        this.refreshAll();
    }

    editBook(id) {
        const book = this.store.books.find(b => b.id === id);
        if (!book) return;

        document.getElementById('bookModalTitle').textContent = 'Edit Book';
        document.getElementById('bookId').value = book.id;
        document.getElementById('bookTitle').value = book.title;
        document.getElementById('bookAuthor').value = book.author;
        document.getElementById('bookISBN').value = book.isbn || '';
        document.getElementById('bookGenre').value = book.genre;
        document.getElementById('bookYear').value = book.year || '';
        document.getElementById('bookCopies').value = book.copies;
        document.getElementById('bookDescription').value = book.description || '';

        this.openModal('bookModal');
    }

    deleteBook(id) {
        const book = this.store.books.find(b => b.id === id);
        if (!book) return;

        // Check if any copies are currently borrowed
        if (book.borrowedCopies > 0) {
            this.toast('Cannot delete a book with borrowed copies', 'error');
            return;
        }

        document.getElementById('confirmMessage').textContent =
            `Are you sure you want to delete "${book.title}"? This action cannot be undone.`;

        this.deleteCallback = () => {
            this.store.books = this.store.books.filter(b => b.id !== id);
            // Also remove related transactions
            this.store.transactions = this.store.transactions.filter(t => t.bookId !== id);
            this.store.addActivity('added', `Book removed: "${book.title}"`);
            this.store.save();
            this.toast('Book deleted successfully', 'success');
            this.refreshAll();
        };

        this.openModal('confirmModal');
    }

    // ==========================================
    //  Member CRUD
    // ==========================================
    saveMember() {
        const id = document.getElementById('memberId').value;
        const member = {
            id: id || this.store.uid(),
            name: document.getElementById('memberName').value.trim(),
            email: document.getElementById('memberEmail').value.trim(),
            phone: document.getElementById('memberPhone').value.trim(),
            type: document.getElementById('memberType').value,
            address: document.getElementById('memberAddress').value.trim(),
            joinDate: id ? undefined : new Date().toISOString().split('T')[0],
            booksBorrowed: 0
        };

        if (id) {
            const idx = this.store.members.findIndex(m => m.id === id);
            if (idx !== -1) {
                member.joinDate = this.store.members[idx].joinDate;
                member.booksBorrowed = this.store.members[idx].booksBorrowed;
                this.store.members[idx] = member;
            }
            this.toast('Member updated successfully', 'success');
        } else {
            this.store.members.push(member);
            this.store.addActivity('added', `New member: ${member.name}`);
            this.toast('Member added successfully', 'success');
        }

        this.store.save();
        this.closeModal('memberModal');
        this.refreshAll();
    }

    editMember(id) {
        const member = this.store.members.find(m => m.id === id);
        if (!member) return;

        document.getElementById('memberModalTitle').textContent = 'Edit Member';
        document.getElementById('memberId').value = member.id;
        document.getElementById('memberName').value = member.name;
        document.getElementById('memberEmail').value = member.email;
        document.getElementById('memberPhone').value = member.phone || '';
        document.getElementById('memberType').value = member.type;
        document.getElementById('memberAddress').value = member.address || '';

        this.openModal('memberModal');
    }

    deleteMember(id) {
        const member = this.store.members.find(m => m.id === id);
        if (!member) return;

        // Check if member has active transactions
        const activeTransactions = this.store.transactions.filter(
            t => t.memberId === id && t.status !== 'returned'
        );
        if (activeTransactions.length > 0) {
            this.toast('Cannot delete a member with active borrowings', 'error');
            return;
        }

        document.getElementById('confirmMessage').textContent =
            `Are you sure you want to remove "${member.name}" from the library? This action cannot be undone.`;

        this.deleteCallback = () => {
            this.store.members = this.store.members.filter(m => m.id !== id);
            this.store.save();
            this.toast('Member removed successfully', 'success');
            this.refreshAll();
        };

        this.openModal('confirmModal');
    }

    // ==========================================
    //  Transactions
    // ==========================================
    populateIssueDropdowns() {
        const bookSelect = document.getElementById('issueBook');
        const memberSelect = document.getElementById('issueMember');

        // Books with available copies
        bookSelect.innerHTML = '<option value="">Choose a book...</option>';
        this.store.books.filter(b => b.copies - b.borrowedCopies > 0).forEach(b => {
            const avail = b.copies - b.borrowedCopies;
            bookSelect.innerHTML += `<option value="${b.id}">${b.title} — by ${b.author} (${avail} avail.)</option>`;
        });

        // All members
        memberSelect.innerHTML = '<option value="">Choose a member...</option>';
        this.store.members.forEach(m => {
            memberSelect.innerHTML += `<option value="${m.id}">${m.name} — ${m.email}</option>`;
        });
    }

    populateReturnDropdown() {
        const select = document.getElementById('returnTransaction');
        select.innerHTML = '<option value="">Choose an active transaction...</option>';

        this.store.transactions
            .filter(t => t.status !== 'returned')
            .forEach(t => {
                select.innerHTML += `<option value="${t.id}">"${t.bookTitle}" — ${t.memberName} (Due: ${this.formatDate(t.dueDate)})</option>`;
            });
    }

    issueBook() {
        const bookId = document.getElementById('issueBook').value;
        const memberId = document.getElementById('issueMember').value;
        const issueDate = document.getElementById('issueDate').value;
        const dueDate = document.getElementById('dueDate').value;

        if (!bookId || !memberId || !issueDate || !dueDate) {
            this.toast('Please fill in all required fields', 'warning');
            return;
        }

        const book = this.store.books.find(b => b.id === bookId);
        const member = this.store.members.find(m => m.id === memberId);

        if (!book || !member) {
            this.toast('Invalid book or member selection', 'error');
            return;
        }

        if (book.copies - book.borrowedCopies <= 0) {
            this.toast('No copies available for this book', 'error');
            return;
        }

        const txn = {
            id: this.store.uid(),
            bookId,
            memberId,
            bookTitle: book.title,
            memberName: member.name,
            issueDate,
            dueDate,
            returnDate: null,
            status: 'issued'
        };

        book.borrowedCopies++;
        member.booksBorrowed++;
        this.store.transactions.push(txn);
        this.store.addActivity('issued', `"${book.title}" issued to ${member.name}`);
        this.store.save();

        this.closeModal('issueModal');
        this.toast(`"${book.title}" issued to ${member.name}`, 'success');
        this.refreshAll();
    }

    returnBook() {
        const txnId = document.getElementById('returnTransaction').value;
        const returnDate = document.getElementById('returnDate').value;

        if (!txnId || !returnDate) {
            this.toast('Please select a transaction and return date', 'warning');
            return;
        }

        const txn = this.store.transactions.find(t => t.id === txnId);
        if (!txn) {
            this.toast('Transaction not found', 'error');
            return;
        }

        txn.returnDate = returnDate;
        txn.status = 'returned';

        const book = this.store.books.find(b => b.id === txn.bookId);
        if (book) book.borrowedCopies = Math.max(0, book.borrowedCopies - 1);

        const member = this.store.members.find(m => m.id === txn.memberId);
        if (member) member.booksBorrowed = Math.max(0, member.booksBorrowed - 1);

        this.store.addActivity('returned', `"${txn.bookTitle}" returned by ${txn.memberName}`);
        this.store.save();

        this.closeModal('returnModal');
        this.toast(`"${txn.bookTitle}" returned successfully`, 'success');
        this.refreshAll();
    }

    updateOverdueStatuses() {
        const today = new Date().toISOString().split('T')[0];
        this.store.transactions.forEach(txn => {
            if (txn.status === 'issued' && txn.dueDate < today) {
                txn.status = 'overdue';
            }
        });
        this.store.save();
    }

    // ==========================================
    //  Rendering
    // ==========================================
    refreshAll() {
        this.renderDashboard();
        this.renderBooks();
        this.renderMembers();
        this.renderTransactions();
    }

    renderDashboard() {
        const books = this.store.books;
        const members = this.store.members;
        const txns = this.store.transactions;

        const totalBooks = books.reduce((s, b) => s + b.copies, 0);
        const borrowedBooks = books.reduce((s, b) => s + b.borrowedCopies, 0);
        const availableBooks = totalBooks - borrowedBooks;
        const overdueCount = txns.filter(t => t.status === 'overdue').length;

        this.animateNumber('statTotalBooks', totalBooks);
        this.animateNumber('statAvailable', availableBooks);
        this.animateNumber('statBorrowed', borrowedBooks);
        this.animateNumber('statMembers', members.length);
        this.animateNumber('statOverdue', overdueCount);

        // Recent activity
        this.renderRecentActivity();

        // Genre distribution
        this.renderGenreBars();

        // Overdue items
        this.renderOverdueItems();
    }

    animateNumber(elId, target) {
        const el = document.getElementById(elId);
        if (!el) return;

        const current = parseInt(el.textContent) || 0;
        if (current === target) { el.textContent = target; return; }

        const duration = 600;
        const startTime = performance.now();

        const update = (time) => {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            el.textContent = Math.round(current + (target - current) * eased);
            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    }

    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        const activities = this.store.activityLog.slice(0, 10);

        if (activities.length === 0) {
            container.innerHTML = '<div class="empty-state-mini"><p>No recent activity</p></div>';
            return;
        }

        container.innerHTML = activities.map(a => `
            <div class="activity-item">
                <div class="activity-dot ${a.type}"></div>
                <div class="activity-info">
                    <div class="activity-title">${this.escapeHtml(a.message)}</div>
                    <div class="activity-meta">${this.timeAgo(a.timestamp)}</div>
                </div>
            </div>
        `).join('');
    }

    renderGenreBars() {
        const container = document.getElementById('genreBars');
        const genreCounts = {};
        this.store.books.forEach(b => {
            genreCounts[b.genre] = (genreCounts[b.genre] || 0) + b.copies;
        });

        const entries = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
        if (entries.length === 0) {
            container.innerHTML = '<div class="empty-state-mini"><p>Add books to see genre distribution</p></div>';
            return;
        }

        const maxCount = entries[0][1];

        container.innerHTML = entries.map(([genre, count], i) => `
            <div class="genre-bar-item">
                <div class="genre-bar-header">
                    <span class="genre-bar-label">${genre}</span>
                    <span class="genre-bar-count">${count}</span>
                </div>
                <div class="genre-bar-track">
                    <div class="genre-bar-fill g${i % 6}" style="width: ${(count / maxCount * 100)}%"></div>
                </div>
            </div>
        `).join('');
    }

    renderOverdueItems() {
        const container = document.getElementById('overdueItems');
        const countBadge = document.getElementById('overdueCount');
        const overdue = this.store.transactions.filter(t => t.status === 'overdue');

        countBadge.textContent = overdue.length;

        if (overdue.length === 0) {
            container.innerHTML = '<div class="empty-state-mini"><p>No overdue books 🎉</p></div>';
            return;
        }

        container.innerHTML = overdue.map(t => {
            const daysOverdue = Math.ceil((new Date() - new Date(t.dueDate)) / 86400000);
            return `
                <div class="overdue-item">
                    <div class="overdue-item-icon">⚠️</div>
                    <div class="overdue-item-info">
                        <div class="overdue-item-title">${this.escapeHtml(t.bookTitle)}</div>
                        <div class="overdue-item-meta">${daysOverdue} day${daysOverdue !== 1 ? 's' : ''} overdue · ${this.escapeHtml(t.memberName)}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderBooks(searchQuery = '') {
        const container = document.getElementById('booksGrid');
        const emptyState = document.getElementById('emptyBooks');

        let books = [...this.store.books];

        // Apply filter
        if (this.currentBookFilter === 'available') {
            books = books.filter(b => b.copies - b.borrowedCopies > 0);
        } else if (this.currentBookFilter === 'borrowed') {
            books = books.filter(b => b.borrowedCopies > 0);
        } else if (this.currentBookFilter !== 'all') {
            books = books.filter(b => b.genre === this.currentBookFilter);
        }

        // Apply search
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            books = books.filter(b =>
                b.title.toLowerCase().includes(q) ||
                b.author.toLowerCase().includes(q) ||
                (b.isbn && b.isbn.toLowerCase().includes(q)) ||
                b.genre.toLowerCase().includes(q)
            );
        }

        // Clear existing cards (keep empty state)
        const existingCards = container.querySelectorAll('.book-card');
        existingCards.forEach(c => c.remove());

        if (books.length === 0) {
            emptyState.style.display = '';
            return;
        }

        emptyState.style.display = 'none';

        books.forEach((book, i) => {
            const available = book.copies - book.borrowedCopies;
            let statusClass = 'available';
            let statusText = 'Available';
            if (available <= 0) {
                statusClass = 'unavailable';
                statusText = 'Unavailable';
            } else if (book.borrowedCopies > 0) {
                statusClass = 'borrowed';
                statusText = `${available} Left`;
            }

            const card = document.createElement('div');
            card.className = 'book-card';
            card.dataset.genre = book.genre;
            card.style.animationDelay = `${i * 0.05}s`;
            card.innerHTML = `
                <div class="book-card-top">
                    <span class="book-genre-badge">${book.genre}</span>
                    <div class="book-card-actions">
                        <button class="btn-icon" onclick="app.editBook('${book.id}')" title="Edit">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon btn-icon-danger" onclick="app.deleteBook('${book.id}')" title="Delete">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <h4 class="book-title">${this.escapeHtml(book.title)}</h4>
                <p class="book-author">by ${this.escapeHtml(book.author)}</p>
                <div class="book-meta">
                    ${book.year ? `<span class="book-meta-item">Year: <span>${book.year}</span></span>` : ''}
                    ${book.isbn ? `<span class="book-meta-item">ISBN: <span>${book.isbn}</span></span>` : ''}
                </div>
                <div class="book-footer">
                    <span class="book-copies">Copies: <span>${book.copies}</span></span>
                    <span class="book-status ${statusClass}">${statusText}</span>
                </div>
            `;

            container.appendChild(card);
        });
    }

    renderMembers(searchQuery = '') {
        const tbody = document.getElementById('membersTableBody');
        const table = document.getElementById('membersTable');
        const emptyState = document.getElementById('emptyMembers');

        let members = [...this.store.members];

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            members = members.filter(m =>
                m.name.toLowerCase().includes(q) ||
                m.email.toLowerCase().includes(q) ||
                (m.phone && m.phone.toLowerCase().includes(q))
            );
        }

        tbody.innerHTML = '';

        if (members.length === 0) {
            table.style.display = 'none';
            emptyState.style.display = '';
            return;
        }

        table.style.display = '';
        emptyState.style.display = 'none';

        members.forEach(member => {
            const initials = member.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
            const activeBorrows = this.store.transactions.filter(
                t => t.memberId === member.id && t.status !== 'returned'
            ).length;

            const statusBadge = activeBorrows > 0
                ? `<span class="badge badge-warning">Active</span>`
                : `<span class="badge badge-success">Clear</span>`;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="member-cell">
                        <div class="member-avatar">${initials}</div>
                        <div>
                            <div class="member-name">${this.escapeHtml(member.name)}</div>
                            <div class="member-type">${member.type}</div>
                        </div>
                    </div>
                </td>
                <td>${this.escapeHtml(member.email)}</td>
                <td>${this.escapeHtml(member.phone || '—')}</td>
                <td>${this.formatDate(member.joinDate)}</td>
                <td>${activeBorrows}</td>
                <td>${statusBadge}</td>
                <td>
                    <div class="td-actions">
                        <button class="btn-icon" onclick="app.editMember('${member.id}')" title="Edit">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn-icon btn-icon-danger" onclick="app.deleteMember('${member.id}')" title="Delete">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderTransactions() {
        const tbody = document.getElementById('transactionsTableBody');
        const table = document.getElementById('transactionsTable');
        const emptyState = document.getElementById('emptyTransactions');

        let txns = [...this.store.transactions].reverse(); // newest first

        if (this.currentTxnFilter !== 'all') {
            txns = txns.filter(t => t.status === this.currentTxnFilter);
        }

        tbody.innerHTML = '';

        if (txns.length === 0) {
            table.style.display = 'none';
            emptyState.style.display = '';
            return;
        }

        table.style.display = '';
        emptyState.style.display = 'none';

        txns.forEach(txn => {
            let statusBadge;
            switch (txn.status) {
                case 'issued':
                    statusBadge = '<span class="badge badge-info">Issued</span>';
                    break;
                case 'returned':
                    statusBadge = '<span class="badge badge-success">Returned</span>';
                    break;
                case 'overdue':
                    statusBadge = '<span class="badge badge-danger">Overdue</span>';
                    break;
                default:
                    statusBadge = '<span class="badge badge-neutral">Unknown</span>';
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><span style="font-family: monospace; color: var(--text-muted); font-size: 0.8rem;">#${txn.id.slice(-6).toUpperCase()}</span></td>
                <td>${this.escapeHtml(txn.bookTitle)}</td>
                <td>${this.escapeHtml(txn.memberName)}</td>
                <td>${this.formatDate(txn.issueDate)}</td>
                <td>${this.formatDate(txn.dueDate)}</td>
                <td>${txn.returnDate ? this.formatDate(txn.returnDate) : '—'}</td>
                <td>${statusBadge}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    // ==========================================
    //  Toast Notifications
    // ==========================================
    toast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-message">${this.escapeHtml(message)}</div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // ==========================================
    //  Utility Functions
    // ==========================================
    escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    formatDate(dateStr) {
        if (!dateStr) return '—';
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    timeAgo(timestamp) {
        const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
        const intervals = [
            { label: 'year', seconds: 31536000 },
            { label: 'month', seconds: 2592000 },
            { label: 'week', seconds: 604800 },
            { label: 'day', seconds: 86400 },
            { label: 'hour', seconds: 3600 },
            { label: 'minute', seconds: 60 },
        ];

        for (const interval of intervals) {
            const count = Math.floor(seconds / interval.seconds);
            if (count >= 1) return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
        }
        return 'Just now';
    }
}

// ==========================================
//  Initialize Application
// ==========================================
const app = new LibraVault();
