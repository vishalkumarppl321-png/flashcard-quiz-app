class FlashcardApp {
    constructor() {
        this.flashcards = this.loadFlashcards();
        this.currentCardIndex = 0;
        this.isShowingAnswer = false;
        this.editingIndex = -1;
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }

    initializeElements() {
        // Main elements
        this.emptyState = document.getElementById('empty-state');
        this.flashcardContainer = document.getElementById('flashcard-container');
        this.flashcard = document.getElementById('flashcard');
        this.cardQuestion = document.getElementById('card-question');
        this.cardAnswer = document.getElementById('card-answer');
        this.currentCardSpan = document.getElementById('current-card');
        this.totalCardsSpan = document.getElementById('total-cards');

        // Buttons
        this.addCardBtn = document.getElementById('add-card-btn');
        this.createFirstCardBtn = document.getElementById('create-first-card');
        this.editCardBtn = document.getElementById('edit-card-btn');
        this.deleteCardBtn = document.getElementById('delete-card-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.showAnswerBtn = document.getElementById('show-answer-btn');

        // Modal elements
        this.cardModal = document.getElementById('card-modal');
        this.deleteModal = document.getElementById('delete-modal');
        this.modalTitle = document.getElementById('modal-title');
        this.questionInput = document.getElementById('question-input');
        this.answerInput = document.getElementById('answer-input');
        this.closeModalBtn = document.getElementById('close-modal');
        this.cancelBtn = document.getElementById('cancel-btn');
        this.saveBtn = document.getElementById('save-btn');
        this.cancelDeleteBtn = document.getElementById('cancel-delete-btn');
        this.confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    }

    bindEvents() {
        // Add card events
        this.addCardBtn.addEventListener('click', () => this.openAddCardModal());
        this.createFirstCardBtn.addEventListener('click', () => this.openAddCardModal());

        // Navigation events
        this.prevBtn.addEventListener('click', () => this.previousCard());
        this.nextBtn.addEventListener('click', () => this.nextCard());
        this.showAnswerBtn.addEventListener('click', () => this.toggleAnswer());

        // Card action events
        this.editCardBtn.addEventListener('click', () => this.openEditCardModal());
        this.deleteCardBtn.addEventListener('click', () => this.openDeleteModal());

        // Modal events
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        this.cancelBtn.addEventListener('click', () => this.closeModal());
        this.saveBtn.addEventListener('click', () => this.saveCard());
        this.cancelDeleteBtn.addEventListener('click', () => this.closeDeleteModal());
        this.confirmDeleteBtn.addEventListener('click', () => this.deleteCard());

        // Close modal when clicking outside
        this.cardModal.addEventListener('click', (e) => {
            if (e.target === this.cardModal) {
                this.closeModal();
            }
        });

        this.deleteModal.addEventListener('click', (e) => {
            if (e.target === this.deleteModal) {
                this.closeDeleteModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.cardModal.style.display === 'block' || this.deleteModal.style.display === 'block') {
                return; // Don't handle keyboard events when modal is open
            }

            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousCard();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextCard();
                    break;
                case ' ':
                case 'Enter':
                    e.preventDefault();
                    this.toggleAnswer();
                    break;
                case 'Escape':
                    if (this.isShowingAnswer) {
                        this.hideAnswer();
                    }
                    break;
            }
        });

        // Form submission with Enter key
        this.questionInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                this.saveCard();
            }
        });

        this.answerInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                this.saveCard();
            }
        });
    }

    loadFlashcards() {
        const saved = localStorage.getItem('flashcards');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Error loading flashcards:', e);
                return [];
            }
        }
        return [];
    }

    saveFlashcards() {
        try {
            localStorage.setItem('flashcards', JSON.stringify(this.flashcards));
        } catch (e) {
            console.error('Error saving flashcards:', e);
            this.showMessage('Error saving flashcards. Your browser storage might be full.', 'error');
        }
    }

    updateDisplay() {
        if (this.flashcards.length === 0) {
            this.showEmptyState();
        } else {
            this.showFlashcardContainer();
            this.displayCurrentCard();
            this.updateCounter();
            this.updateNavigationButtons();
        }
    }

    showEmptyState() {
        this.emptyState.style.display = 'block';
        this.flashcardContainer.style.display = 'none';
    }

    showFlashcardContainer() {
        this.emptyState.style.display = 'none';
        this.flashcardContainer.style.display = 'block';
    }

    displayCurrentCard() {
        if (this.flashcards.length === 0) return;

        const currentCard = this.flashcards[this.currentCardIndex];
        this.cardQuestion.textContent = currentCard.question;
        this.cardAnswer.textContent = currentCard.answer;
        
        this.hideAnswer();
        this.flashcard.classList.add('fade-in');
    }

    updateCounter() {
        this.currentCardSpan.textContent = this.currentCardIndex + 1;
        this.totalCardsSpan.textContent = this.flashcards.length;
    }

    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentCardIndex === 0;
        this.nextBtn.disabled = this.currentCardIndex === this.flashcards.length - 1;
        
        // Add visual feedback for disabled buttons
        this.prevBtn.style.opacity = this.prevBtn.disabled ? '0.5' : '1';
        this.nextBtn.style.opacity = this.nextBtn.disabled ? '0.5' : '1';
    }

    previousCard() {
        if (this.currentCardIndex > 0) {
            this.currentCardIndex--;
            this.displayCurrentCard();
            this.updateCounter();
            this.updateNavigationButtons();
        }
    }

    nextCard() {
        if (this.currentCardIndex < this.flashcards.length - 1) {
            this.currentCardIndex++;
            this.displayCurrentCard();
            this.updateCounter();
            this.updateNavigationButtons();
        }
    }

    toggleAnswer() {
        if (this.isShowingAnswer) {
            this.hideAnswer();
        } else {
            this.showAnswer();
        }
    }

    showAnswer() {
        this.cardQuestion.style.display = 'none';
        this.cardAnswer.style.display = 'block';
        this.cardAnswer.classList.add('fade-in');
        this.showAnswerBtn.textContent = 'Show Question';
        this.isShowingAnswer = true;
    }

    hideAnswer() {
        this.cardQuestion.style.display = 'block';
        this.cardAnswer.style.display = 'none';
        this.cardQuestion.classList.add('fade-in');
        this.showAnswerBtn.textContent = 'Show Answer';
        this.isShowingAnswer = false;
    }

    openAddCardModal() {
        this.editingIndex = -1;
        this.modalTitle.textContent = 'Add New Flashcard';
        this.questionInput.value = '';
        this.answerInput.value = '';
        this.cardModal.style.display = 'block';
        this.questionInput.focus();
    }

    openEditCardModal() {
        if (this.flashcards.length === 0) return;

        this.editingIndex = this.currentCardIndex;
        this.modalTitle.textContent = 'Edit Flashcard';
        const currentCard = this.flashcards[this.currentCardIndex];
        this.questionInput.value = currentCard.question;
        this.answerInput.value = currentCard.answer;
        this.cardModal.style.display = 'block';
        this.questionInput.focus();
    }

    closeModal() {
        this.cardModal.style.display = 'none';
        this.editingIndex = -1;
    }

    saveCard() {
        const question = this.questionInput.value.trim();
        const answer = this.answerInput.value.trim();

        if (!question || !answer) {
            this.showMessage('Please fill in both question and answer fields.', 'error');
            return;
        }

        const flashcard = { question, answer, created: new Date().toISOString() };

        if (this.editingIndex === -1) {
            // Adding new card
            this.flashcards.push(flashcard);
            this.currentCardIndex = this.flashcards.length - 1;
            this.showMessage('Flashcard added successfully!', 'success');
        } else {
            // Editing existing card
            this.flashcards[this.editingIndex] = { ...this.flashcards[this.editingIndex], ...flashcard };
            this.showMessage('Flashcard updated successfully!', 'success');
        }

        this.saveFlashcards();
        this.updateDisplay();
        this.closeModal();
    }

    openDeleteModal() {
        if (this.flashcards.length === 0) return;
        this.deleteModal.style.display = 'block';
    }

    closeDeleteModal() {
        this.deleteModal.style.display = 'none';
    }

    deleteCard() {
        if (this.flashcards.length === 0) return;

        this.flashcards.splice(this.currentCardIndex, 1);
        
        // Adjust current index if necessary
        if (this.currentCardIndex >= this.flashcards.length && this.flashcards.length > 0) {
            this.currentCardIndex = this.flashcards.length - 1;
        } else if (this.flashcards.length === 0) {
            this.currentCardIndex = 0;
        }

        this.saveFlashcards();
        this.updateDisplay();
        this.closeDeleteModal();
        this.showMessage('Flashcard deleted successfully!', 'success');
    }

    showMessage(message, type = 'info') {
        // Create a simple toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // Add toast styles
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '600',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            wordWrap: 'break-word'
        });

        // Set background color based on type
        const colors = {
            success: '#48bb78',
            error: '#e53e3e',
            info: '#667eea'
        };
        toast.style.backgroundColor = colors[type] || colors.info;

        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    // Utility method to export flashcards
    exportFlashcards() {
        const dataStr = JSON.stringify(this.flashcards, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'flashcards.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    // Utility method to import flashcards
    importFlashcards(jsonData) {
        try {
            const imported = JSON.parse(jsonData);
            if (Array.isArray(imported) && imported.every(card => card.question && card.answer)) {
                this.flashcards = imported;
                this.currentCardIndex = 0;
                this.saveFlashcards();
                this.updateDisplay();
                this.showMessage('Flashcards imported successfully!', 'success');
                return true;
            } else {
                throw new Error('Invalid flashcard format');
            }
        } catch (e) {
            this.showMessage('Error importing flashcards. Please check the file format.', 'error');
            return false;
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.flashcardApp = new FlashcardApp();
    
    // Add some sample data for demo purposes (only if no existing data)
    if (window.flashcardApp.flashcards.length === 0) {
        const sampleCards = [
            {
                question: "What is the capital of France?",
                answer: "Paris",
                created: new Date().toISOString()
            },
            {
                question: "What is 2 + 2?",
                answer: "4",
                created: new Date().toISOString()
            },
            {
                question: "Who painted the Mona Lisa?",
                answer: "Leonardo da Vinci",
                created: new Date().toISOString()
            }
        ];
        
        // Uncomment the next lines to add sample data
        // window.flashcardApp.flashcards = sampleCards;
        // window.flashcardApp.saveFlashcards();
        // window.flashcardApp.updateDisplay();
    }
});

// Add keyboard shortcut help
document.addEventListener('keydown', (e) => {
    if (e.key === 'F1' || (e.key === '?' && e.shiftKey)) {
        e.preventDefault();
        alert(`Keyboard Shortcuts:
        
• Arrow Left/Right: Navigate between cards
• Space/Enter: Show/Hide answer
• Escape: Hide answer
• Ctrl+Enter: Save card (in modal)

Tip: You can also click on the flashcard to show/hide the answer!`);
    }
});

// Add click to flip functionality
document.addEventListener('DOMContentLoaded', () => {
    const flashcard = document.getElementById('flashcard');
    if (flashcard) {
        flashcard.addEventListener('click', (e) => {
            // Don't flip if clicking on action buttons
            if (e.target.closest('.card-actions')) {
                return;
            }
            if (window.flashcardApp && window.flashcardApp.flashcards.length > 0) {
                window.flashcardApp.toggleAnswer();
            }
        });
    }
});