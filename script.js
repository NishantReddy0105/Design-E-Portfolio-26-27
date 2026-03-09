// SkillShare Hub - JavaScript

// --- Dummy Data ---
const dummySkills = [
    { 
        id: 1, 
        name: "Intro to Python", 
        cat: "Academic", 
        level: "Beginner", 
        user: "Sam", 
        grade: "10", 
        desc: "I can help you set up VS Code and write your first loops.",
        icon: "fa-code",
        availability: "Lunchtime, After school"
    },
    { 
        id: 2, 
        name: "Digital Illustration", 
        cat: "Creative", 
        level: "Intermediate", 
        user: "Maya", 
        grade: "11", 
        desc: "Learn how to use layers and brushes in Procreate.",
        icon: "fa-paint-brush",
        availability: "After school"
    },
    { 
        id: 3, 
        name: "Basketball Drills", 
        cat: "Sports", 
        level: "Beginner", 
        user: "Leo", 
        grade: "9", 
        desc: "Improve your free throws and dribbling skills.",
        icon: "fa-basketball-ball",
        availability: "PE class, After school"
    },
    { 
        id: 4, 
        name: "Algebra I Help", 
        cat: "Academic", 
        level: "Beginner", 
        user: "Sarah", 
        grade: "12", 
        desc: "Solving for X doesn't have to be scary. Let's practice.",
        icon: "fa-calculator",
        availability: "Study hall, Lunchtime"
    },
    { 
        id: 5, 
        name: "Video Editing", 
        cat: "Creative", 
        level: "Advanced", 
        user: "Alex", 
        grade: "11", 
        desc: "Advanced transitions and color grading in Premiere Pro.",
        icon: "fa-video",
        availability: "After school"
    },
    { 
        id: 6, 
        name: "Guitar Basics", 
        cat: "Creative", 
        level: "Beginner", 
        user: "David", 
        grade: "10", 
        desc: "Learn the 4 chords that let you play hundreds of songs.",
        icon: "fa-music",
        availability: "Lunchtime"
    },
    { 
        id: 7, 
        name: "Chess Strategy", 
        cat: "Practical", 
        level: "Intermediate", 
        user: "Elena", 
        grade: "8", 
        desc: "Learn opening moves and how to control the center.",
        icon: "fa-chess",
        availability: " Lunchtime"
    },
    { 
        id: 8, 
        name: "Public Speaking", 
        cat: "Practical", 
        level: "Intermediate", 
        user: "Jordan", 
        grade: "12", 
        desc: "Tips for staying calm and engaging your audience.",
        icon: "fa-microphone",
        availability: "Before school, After school"
    },
    { 
        id: 9, 
        name: "French Basics", 
        cat: "Academic", 
        level: "Beginner", 
        user: "Emma", 
        grade: "9", 
        desc: "Learn common phrases and pronunciation.",
        icon: "fa-language",
        availability: "Study hall"
    },
    { 
        id: 10, 
        name: "Soccer Skills", 
        cat: "Sports", 
        level: "Intermediate", 
        user: "Marcus", 
        grade: "10", 
        desc: "Dribbling, passing, and shooting techniques.",
        icon: "fa-futbol",
        availability: "After school"
    },
    { 
        id: 11, 
        name: "Photography 101", 
        cat: "Creative", 
        level: "Beginner", 
        user: "Olivia", 
        grade: "11", 
        desc: "Learn the basics of composition and camera settings.",
        icon: "fa-camera",
        availability: "Weekends"
    },
    { 
        id: 12, 
        name: "Basic Coding", 
        cat: "Practical", 
        level: "Beginner", 
        user: "Ryan", 
        grade: "7", 
        desc: "HTML and CSS basics for building your first webpage.",
        icon: "fa-laptop-code",
        availability: "After school"
    }
];

// --- Navigation Logic ---
function showPage(pageId) {
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(pageId).classList.add('active');
    
    // Update nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    document.getElementById('nav-' + pageId).classList.add('active');

    // Load page-specific content
    if(pageId === 'requests') {
        renderRequests();
    }
    if(pageId === 'browse') {
        renderBrowse();
    }
}

// --- Browse Functionality ---
function renderBrowse() {
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = '';
    
    dummySkills.forEach(skill => {
        grid.appendChild(createSkillCard(skill, true));
    });
}

function createSkillCard(skill, showButton) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div class="skill-card-header">
            <div class="skill-icon">
                <i class="fas ${skill.icon}"></i>
            </div>
            <div class="skill-card-title">
                <span class="badge category-${skill.cat.toLowerCase()}">${skill.cat}</span>
                <span class="badge">${skill.level}</span>
                <h3>${skill.name}</h3>
            </div>
        </div>
        <p style="font-size: 0.9rem; color: #666; margin: 10px 0;">${skill.desc}</p>
        <p><strong>Offered by:</strong> ${skill.user}, Grade ${skill.grade}</p>
        <p style="font-size: 0.85rem; color: #888; margin-top: 8px;">
            <i class="far fa-clock"></i> ${skill.availability}
        </p>
        ${showButton ? `<button class="btn btn-primary" style="margin-top:15px; width:100%" onclick="interest('${skill.name}', '${skill.cat}', '${skill.level}')">I'm Interested</button>` : ''}
    `;
    return card;
}

function filterSkills() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const catTerm = document.getElementById('catFilter').value;
    const levelTerm = document.getElementById('levelFilter').value;
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = '';

    dummySkills.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm) || 
                             s.desc.toLowerCase().includes(searchTerm);
        const matchesCat = catTerm === "All" || s.cat === catTerm;
        const matchesLevel = levelTerm === "All" || s.level === levelTerm;
        return matchesSearch && matchesCat && matchesLevel;
    }).forEach(skill => {
        grid.appendChild(createSkillCard(skill, true));
    });
}

// --- LocalStorage / Interests Logic ---
function interest(name, cat, level) {
    let requests = JSON.parse(localStorage.getItem('skillRequests')) || [];
    
    if(!requests.some(r => r.name === name)) {
        requests.push({ 
            name, 
            cat, 
            level,
            date: new Date().toLocaleDateString() 
        });
        localStorage.setItem('skillRequests', JSON.stringify(requests));
    }
    
    // Show toast notification with teacher reference
    const toast = document.getElementById('toast');
    toast.textContent = "Your interest has been recorded. Please show this to a teacher to help arrange a session.";
    toast.className = "show";
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 4000);
}

function renderRequests() {
    const list = document.getElementById('requestsList');
    const emptyMsg = document.getElementById('emptyMsg');
    const requests = JSON.parse(localStorage.getItem('skillRequests')) || [];
    
    list.innerHTML = '';
    
    if(requests.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
        requests.forEach(req => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <span class="badge category-${req.cat.toLowerCase()}">${req.cat}</span>
                <span class="badge">${req.level || 'All Levels'}</span>
                <h3>${req.name}</h3>
                <p>Requested on: ${req.date}</p>
                <p style="font-size: 0.8rem; margin-top: 10px; color: var(--primary-teal);">
                    <i class="fas fa-hourglass-half"></i> Status: Pending Teacher Approval
                </p>
            `;
            list.appendChild(card);
        });
    }
}

function clearRequests() {
    if(confirm('Are you sure you want to clear all your requests?')) {
        localStorage.removeItem('skillRequests');
        renderRequests();
    }
}

// --- Form Handling ---
document.getElementById('offerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const previewSection = document.getElementById('preview-section');
    const previewCard = document.getElementById('previewCard');
    
    const newSkill = {
        name: document.getElementById('skillTitle').value,
        cat: document.getElementById('skillCat').value,
        level: document.getElementById('skillLevel').value,
        user: document.getElementById('offererName').value,
        grade: document.getElementById('offererGrade').value,
        desc: document.getElementById('skillDesc').value,
        availability: document.getElementById('skillAvailability').value,
        icon: getCategoryIcon(document.getElementById('skillCat').value)
    };

    // Clear previous preview
    previewCard.innerHTML = '';
    previewCard.appendChild(createSkillCard(newSkill, false));
    previewSection.style.display = 'block';
    
    // Scroll to preview
    previewSection.scrollIntoView({ behavior: 'smooth' });
    
    // Show success notification
    const toast = document.getElementById('toast');
    toast.textContent = "Success! Your skill has been submitted for review.";
    toast.className = "show";
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 4000);
    
    // Reset form after a delay
    setTimeout(() => {
        document.getElementById('offerForm').reset();
    }, 1000);
});

// Helper function to get category icon
function getCategoryIcon(category) {
    const icons = {
        'Academic': 'fa-book',
        'Creative': 'fa-palette',
        'Sports': 'fa-running',
        'Practical': 'fa-tools'
    };
    return icons[category] || 'fa-star';
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', function() {
    renderBrowse();
    
    // Check for saved active page
    const savedPage = localStorage.getItem('activePage');
    if(savedPage) {
        showPage(savedPage);
    }
    
    // Save active page on navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            const pageId = this.id.replace('nav-', '');
            localStorage.setItem('activePage', pageId);
        });
    });
});

