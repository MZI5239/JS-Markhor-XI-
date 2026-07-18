// Pre-populated Sample Players
const initialPlayers = [
    { id: 1, name: "Shahid Khan", role: "All-rounder", number: 313, photo: "", isSelected: false },
    { id: 2, name: "Muhammad shahwaiz riaz", role: "All-rounder", number: 63, photo: "", isSelected: false },
    { id: 3, name: "AHTASHAM ABIDI", role: "All-rounder", number: 512, photo: "", isSelected: false },
    { id: 4, name: "DR MUHAMMAD YASIN", role: "All-rounder", number: 11, photo: "", isSelected: false },
    { id: 5, name: "Zeeshan Ali", role: "All-rounder", number: 17, photo: "", isSelected: false },
    { id: 6, name: "W Abbasi", role: "All-rounder", number: "01", photo: "", isSelected: false },
    { id: 7, name: "Malik IFTIKHAR saeed", role: "All-rounder", number: 33, photo: "", isSelected: false },
    { id: 8, name: "Jehanzeb Tanoli", role: "All-rounder", number: 10, photo: "", isSelected: false },
    { id: 9, name: "Usman Ali", role: "All-rounder", number: "05", photo: "", isSelected: false },
    { id: 10, name: "Gulfam Akhtar", role: "All-rounder", number: "09", photo: "", isSelected: false },
    { id: 11, name: "Malik Abdullah Nawaz", role: "All-rounder", number: 12, photo: "", isSelected: false },
    { id: 12, name: "Maryam", role: "All-rounder", number: 73, photo: "", isSelected: false },
    { id: 13, name: "Hamna", role: "All-rounder", number: 76, photo: "", isSelected: false },
    { id: 14, name: "YASIN", role: "All-rounder", number: 67, photo: "", isSelected: false },
    { id: 15, name: "Adeel", role: "All-rounder", number: 33, photo: "", isSelected: false },
    { id: 16, name: "Zaigham Abbas", role: "All-rounder", number: 99, photo: "", isSelected: false },
    { id: 17, name: "Taimoor Hassan", role: "All-rounder", number: 33, photo: "", isSelected: false },
    { id: 18, name: "Muhammad Zain Imran", role: "All-rounder", number: 56, photo: "", isSelected: false },
    { id: 19, name: "Muhammad Bilal Aziz", role: "All-rounder", number: 8, photo: "", isSelected: false },
    { id: 20, name: "Muhammad kumail Raza", role: "All-rounder", number: 5, photo: "", isSelected: false },
    { id: 21, name: "Siraj Munir", role: "All-rounder", number: "07", photo: "", isSelected: false },
    { id: 22, name: "Muhammad", role: "All-rounder", number: 4, photo: "", isSelected: false },
    { id: 23, name: "Muhammad Salar", role: "All-rounder", number: 5, photo: "", isSelected: false },
    { id: 24, name: "Bilal Akhtar", role: "All-rounder", number: 14, photo: "", isSelected: false },
    { id: 25, name: "Ali Bilal", role: "All-rounder", number: 7, photo: "", isSelected: false },
    { id: 26, name: "Sohail Zafar", role: "All-rounder", number: "00", photo: "", isSelected: false },
    { id: 27, name: "Zeeshan Javed", role: "All-rounder", number: 12, photo: "", isSelected: false },
    { id: 28, name: "Tehzeeb Malik", role: "All-rounder", number: 18, photo: "", isSelected: false }
];

// Initialize State
let players = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const squadGrid = document.getElementById('squadGrid');
const playersList = document.getElementById('playersList');
const addPlayerBtn = document.getElementById('addPlayerBtn');
const playerModal = document.getElementById('playerModal');
const closeModal = document.querySelector('.close-modal');
const addPlayerForm = document.getElementById('addPlayerForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const yearSpan = document.getElementById('year');
const matchTitleInput = document.getElementById('matchTitle');
const selectionCounter = document.getElementById('selectionCounter');

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// Initialize App
function init() {
    loadPlayers();
    loadMatchTitle();
    renderSquad();
    renderPlayersList('All');
    updateSelectionCounter();
    setupEventListeners();
}

function loadMatchTitle() {
    if (matchTitleInput) {
        const savedTitle = localStorage.getItem('jsMarkhorXI_matchTitle');
        if (savedTitle) {
            matchTitleInput.value = savedTitle;
        }
    }
}

// Load players from localStorage or use initial data
function loadPlayers() {
    const storedPlayers = localStorage.getItem('jsMarkhorXI_players');
    if (storedPlayers) {
        players = JSON.parse(storedPlayers);
    } else {
        players = [...initialPlayers];
        savePlayers();
    }
}

// Save players to localStorage
function savePlayers() {
    localStorage.setItem('jsMarkhorXI_players', JSON.stringify(players));
}

// Setup Event Listeners
function setupEventListeners() {
    if (matchTitleInput) {
        matchTitleInput.addEventListener('input', (e) => {
            localStorage.setItem('jsMarkhorXI_matchTitle', e.target.value);
        });
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('nav-active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });

    // Modal Operations
    addPlayerBtn.addEventListener('click', () => {
        playerModal.classList.add('show');
    });

    closeModal.addEventListener('click', () => {
        playerModal.classList.remove('show');
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === playerModal) {
            playerModal.classList.remove('show');
        }
    });

    // Add Player Form Submit
    addPlayerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newPlayer = {
            id: Date.now(),
            name: document.getElementById('playerName').value,
            role: document.getElementById('playerRole').value,
            number: document.getElementById('playerNumber').value || '-',
            photo: document.getElementById('playerPhoto').value,
            isSelected: false
        };

        players.push(newPlayer);
        savePlayers();
        renderSquad();

        // Also update the filtered list if needed, just re-render with current active filter
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderPlayersList(activeFilter);

        // Reset and close
        addPlayerForm.reset();
        playerModal.classList.remove('show');
    });

    // Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            // Render filtered list
            renderPlayersList(e.target.dataset.filter);
        });
    });

    // Contact Form Submit
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Client-side simulation
        formSuccess.classList.remove('hidden');
        contactForm.reset();

        setTimeout(() => {
            formSuccess.classList.add('hidden');
        }, 3000);
    });
}

// Render Squad Grid (Cards)
function renderSquad() {
    squadGrid.innerHTML = '';

    const selectedPlayers = players.filter(p => p.isSelected);

    if (selectedPlayers.length === 0) {
        squadGrid.innerHTML = '<p style="color:var(--white); grid-column: 1/-1; text-align:center; font-size:1.2rem;">Select players from the Players section to build your squad.</p>';
        return;
    }

    selectedPlayers.forEach(player => {
        const card = document.createElement('div');
        card.className = 'player-card';

        // Generate Avatar/Photo HTML
        let mediaHtml = '';
        if (player.photo && player.photo.trim() !== '') {
            mediaHtml = `<div class="player-img"><img src="${player.photo}" alt="${player.name}" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'player-avatar-placeholder\\'>${getInitials(player.name)}</div>'"></div>`;
        } else {
            mediaHtml = `<div class="player-img"><div class="player-avatar-placeholder">${getInitials(player.name)}</div></div>`;
        }

        card.innerHTML = `
            ${mediaHtml}
            <div class="player-info">
                <div class="player-number">${player.number}</div>
                <h3>${player.name}</h3>
                <div class="player-role">${player.role}</div>
                <button class="remove-squad-btn" onclick="toggleSelection(${player.id})" title="Remove from Squad">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        squadGrid.appendChild(card);
    });
}

// Render Players List (Filterable View)
function renderPlayersList(filter) {
    playersList.innerHTML = '';

    const filteredPlayers = filter === 'All'
        ? players
        : players.filter(p => p.role === filter);

    if (filteredPlayers.length === 0) {
        playersList.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: var(--gray);">No players found for this role.</p>';
        return;
    }

    filteredPlayers.forEach(player => {
        const item = document.createElement('div');
        item.className = 'list-item ' + (player.isSelected ? 'selected' : '');

        let avatarHtml = '';
        if (player.photo && player.photo.trim() !== '') {
            avatarHtml = `<img src="${player.photo}" alt="${player.name}" onerror="this.onerror=null; this.parentElement.innerHTML='${getInitials(player.name)}'">`;
        } else {
            avatarHtml = getInitials(player.name);
        }

        item.innerHTML = `
            <div class="list-avatar">${avatarHtml}</div>
            <div class="list-info">
                <h4>${player.name}</h4>
                <p>#${player.number} &middot; ${player.role}</p>
            </div>
            <div class="list-actions">
                <button class="btn-toggle-select ${player.isSelected ? 'active' : ''}" onclick="toggleSelection(${player.id})">
                    <i class="fas ${player.isSelected ? 'fa-check-circle' : 'fa-circle'}"></i>
                    <span class="btn-text">${player.isSelected ? 'Selected' : 'Select'}</span>
                </button>
                <button class="delete-player-list" onclick="deletePlayer(${player.id})" title="Delete Player">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        playersList.appendChild(item);
    });
}

window.toggleSelection = function (id) {
    const player = players.find(p => p.id === id);
    if (!player) return;

    if (!player.isSelected) {
        const selectedCount = players.filter(p => p.isSelected).length;
        if (selectedCount >= 15) {
            alert('You can only select up to 15 players for the squad.');
            return;
        }
    }

    player.isSelected = !player.isSelected;
    savePlayers();
    renderSquad();

    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    renderPlayersList(activeFilter);
    updateSelectionCounter();
};

function updateSelectionCounter() {
    if (selectionCounter) {
        const selectedCount = players.filter(p => p.isSelected).length;
        selectionCounter.textContent = `${selectedCount} / 15 Selected`;
    }
}

// Delete Player Function (Global so it can be called inline)
window.deletePlayer = function (id) {
    if (confirm('Are you sure you want to completely remove this player from the roster?')) {
        players = players.filter(p => p.id !== id);
        savePlayers();
        renderSquad();

        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderPlayersList(activeFilter);
        updateSelectionCounter();
    }
};

// Helper function to get initials for avatar
function getInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}

// Run app
init();
