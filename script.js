// Pre-populated Sample Players
const initialPlayers = [
    { id: 1, name: "Babar Azam", role: "Batsman", number: 56, photo: "" },
    { id: 2, name: "Shaheen Afridi", role: "Bowler", number: 10, photo: "" },
    { id: 3, name: "Mohammad Rizwan", role: "Wicketkeeper", number: 16, photo: "" },
    { id: 4, name: "Shadab Khan", role: "All-rounder", number: 7, photo: "" },
    { id: 5, name: "Fakhar Zaman", role: "Batsman", number: 39, photo: "" },
    { id: 6, name: "Haris Rauf", role: "Bowler", number: 97, photo: "" }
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

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// Initialize App
function init() {
    loadPlayers();
    renderSquad();
    renderPlayersList('All');
    setupEventListeners();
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
            photo: document.getElementById('playerPhoto').value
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
    
    if (players.length === 0) {
        squadGrid.innerHTML = '<p style="color:var(--white); grid-column: 1/-1; text-align:center;">No players in the squad yet.</p>';
        return;
    }

    players.forEach(player => {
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
                <button class="delete-player" onclick="deletePlayer(${player.id})" title="Remove Player">
                    <i class="fas fa-trash"></i>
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
        item.className = 'list-item';
        
        let avatarHtml = '';
        if (player.photo && player.photo.trim() !== '') {
            avatarHtml = `<img src="${player.photo}" alt="${player.name}" onerror="this.onerror=null; this.parentElement.innerHTML='${getInitials(player.name)}'">`;
        } else {
            avatarHtml = getInitials(player.name);
        }
        
        item.innerHTML = `
            <div class="list-avatar">${avatarHtml}</div>
            <div class="list-info">
                <h4>${player.name} <span style="color:var(--gray); font-size:0.8rem; font-weight:normal;">#${player.number}</span></h4>
                <p>${player.role}</p>
            </div>
        `;
        
        playersList.appendChild(item);
    });
}

// Delete Player Function (Global so it can be called inline)
window.deletePlayer = function(id) {
    if (confirm('Are you sure you want to remove this player from the squad?')) {
        players = players.filter(p => p.id !== id);
        savePlayers();
        renderSquad();
        
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderPlayersList(activeFilter);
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
