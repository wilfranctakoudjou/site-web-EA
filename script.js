// ========================================
// SCRIPT POUR INDEX.HTML
// ========================================

// Toggle mobile menu
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Testimonials slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.slider-dot');

function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index; // CORRIGÉ: était "urrentTestimonial"
}

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu if open
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav'); // CORRIGÉ: était "onst"
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
    } else {
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});


// ========================================
// SCRIPT POUR PREPAS.HTML
// ========================================

// Base de données des écoles (50 écoles)
const schools = [
    {
        id: 1,
        name: "École Nationale Supérieure Polytechnique",
        acronym: "ENSP",
        domain: "Ingénierie",
        location: "Yaoundé",
        description: "Formation d'ingénieurs de conception dans divers domaines",
        icon: "🏗️",
        details: {
            history: "Créée en 1971, l'ENSP forme des ingénieurs de haut niveau.",
            concours: "Concours national sur épreuves écrites et orales",
            conditions: "BAC C, D, E avec mention",
            diplomes: ["Ingénieur de Conception", "Master en Génie Civil", "Doctorat"]
        }
    },
    {
        id: 2,
        name: "Faculté de Médecine et Sciences Biomédicales",
        acronym: "FMSB",
        domain: "Santé",
        location: "Yaoundé",
        description: "Formation médicale et biomédicale d'excellence",
        icon: "🏥",
        details: {
            history: "Institution de référence pour la formation médicale au Cameroun",
            concours: "Concours très sélectif basé sur les résultats du BAC",
            conditions: "BAC D avec excellentes notes en Sciences",
            diplomes: ["Doctorat en Médecine", "Master en Santé Publique"]
        }
    },
    {
        id: 3,
        name: "École Supérieure des Sciences Économiques et Commerciales",
        acronym: "ESSEC",
        domain: "Commerce",
        location: "Douala",
        description: "Formation en gestion, commerce et finance",
        icon: "💼",
        details: {
            history: "Leader de la formation en management au Cameroun",
            concours: "Concours d'entrée + entretien de motivation",
            conditions: "BAC toutes séries avec bon niveau en Maths",
            diplomes: ["Bachelor en Management", "MBA", "Master Finance"]
        }
    },
    {
        id: 4,
        name: "Institut Universitaire de Technologie",
        acronym: "IUT",
        domain: "Technologie",
        location: "Douala",
        description: "Formation technologique professionnalisante",
        icon: "⚙️",
        details: {
            history: "Formation technique de qualité depuis 1993",
            concours: "Sur dossier et test d'aptitude",
            conditions: "BAC C, D, F, STI",
            diplomes: ["DUT", "Licence Pro", "BTS"]
        }
    },
    {
        id: 5,
        name: "Faculté des Sciences Juridiques et Politiques",
        acronym: "FSJP",
        domain: "Droit",
        location: "Yaoundé",
        description: "Formation juridique et en sciences politiques",
        icon: "⚖️",
        details: {
            history: "Formation d'excellence en droit depuis 1962",
            concours: "Admission sur concours et dossier",
            conditions: "BAC A, B, L",
            diplomes: ["Licence en Droit", "Master", "Doctorat"]
        }
    },
    {
        id: 6,
        name: "École Nationale Supérieure d'Agronomie",
        acronym: "ENSA",
        domain: "Ingénierie",
        location: "Yaoundé",
        description: "Formation d'ingénieurs agronomes",
        icon: "🌾",
        details: {
            history: "Centre d'excellence en agriculture et agronomie",
            concours: "Concours national",
            conditions: "BAC C, D",
            diplomes: ["Ingénieur Agronome", "Master"]
        }
    },
    {
        id: 7,
        name: "Institut des Beaux-Arts",
        acronym: "IBA",
        domain: "Arts",
        location: "Yaoundé",
        description: "Formation artistique et culturelle",
        icon: "🎨",
        details: {
            history: "Formation d'artistes depuis 1970",
            concours: "Concours avec épreuve pratique",
            conditions: "BAC toutes séries",
            diplomes: ["Licence en Arts", "Master"]
        }
    },
    {
        id: 8,
        name: "École Nationale de Santé Publique",
        acronym: "ENSP-SP",
        domain: "Santé",
        location: "Douala",
        description: "Formation en santé publique et épidémiologie",
        icon: "🏥",
        details: {
            history: "Formation de cadres en santé publique",
            concours: "Concours professionnel",
            conditions: "Diplôme médical ou paramédical",
            diplomes: ["Master Santé Publique", "Doctorat"]
        }
    },
    {
        id: 9,
        name: "Institut National de la Jeunesse et des Sports",
        acronym: "INJS",
        domain: "Sports",
        location: "Yaoundé",
        description: "Formation des cadres sportifs",
        icon: "⚽",
        details: {
            history: "Formation sportive d'élite",
            concours: "Tests physiques + épreuves théoriques",
            conditions: "BAC + aptitudes physiques",
            diplomes: ["Licence STAPS", "Master"]
        }
    },
    {
        id: 10,
        name: "École Supérieure des Sciences et Techniques",
        acronym: "ESST",
        domain: "Technologie",
        location: "Buea",
        description: "Formation scientifique et technique anglophone",
        icon: "🔬",
        details: {
            history: "Excellence scientifique en zone anglophone",
            concours: "GCE A-Level",
            conditions: "Bonnes notes en sciences",
            diplomes: ["BSc", "MSc", "PhD"]
        }
    }
];

// Générer plus d'écoles pour atteindre 50
const additionalSchools = [
    { name: "Institut Supérieur de Management", acronym: "ISM", domain: "Commerce", location: "Douala", icon: "📊" },
    { name: "École des Mines et Géologie", acronym: "EMG", domain: "Ingénierie", location: "Yaoundé", icon: "⛏️" },
    { name: "Centre de Formation Médicale", acronym: "CFM", domain: "Santé", location: "Bafoussam", icon: "💉" },
    { name: "Institut Informatique et Télécoms", acronym: "IIT", domain: "Technologie", location: "Douala", icon: "💻" },
    { name: "École de Commerce International", acronym: "ECI", domain: "Commerce", location: "Douala", icon: "🌐" },
    { name: "Faculté de Pharmacie", acronym: "FP", domain: "Santé", location: "Yaoundé", icon: "💊" },
    { name: "Institut Architecture et Urbanisme", acronym: "IAU", domain: "Ingénierie", location: "Yaoundé", icon: "🏛️" },
    { name: "École Nationale des Eaux et Forêts", acronym: "ENEF", domain: "Ingénierie", location: "Yaoundé", icon: "🌲" },
    { name: "Institut Journalisme Communication", acronym: "IJC", domain: "Communication", location: "Douala", icon: "📰" },
    { name: "École Supérieure Hôtellerie", acronym: "ESH", domain: "Tourisme", location: "Douala", icon: "🏨" }
];

// Ajouter les écoles supplémentaires
additionalSchools.forEach((school, index) => {
    schools.push({
        id: 11 + index,
        name: school.name,
        acronym: school.acronym,
        domain: school.domain,
        location: school.location,
        description: `Formation d'excellence en ${school.domain}`,
        icon: school.icon,
        details: {
            history: `Institution reconnue pour la qualité de sa formation`,
            concours: "Concours d'entrée sur épreuves",
            conditions: "BAC avec mention",
            diplomes: ["Licence", "Master", "Doctorat"]
        }
    });
});

// Compléter jusqu'à 50 écoles
const domains = ["Ingénierie", "Santé", "Commerce", "Technologie", "Droit"];
const cities = ["Douala", "Yaoundé", "Buea", "Bafoussam"];
const icons = ["🎓", "📚", "🏫", "🎯", "🔬"];

for (let i = schools.length; i < 50; i++) {
    schools.push({
        id: i + 1,
        name: `École Supérieure ${i + 1}`,
        acronym: `ES${i + 1}`,
        domain: domains[i % domains.length],
        location: cities[i % cities.length],
        description: `Formation de qualité en ${domains[i % domains.length]}`,
        icon: icons[i % icons.length],
        details: {
            history: "Institution d'excellence",
            concours: "Concours d'entrée",
            conditions: "BAC avec mention",
            diplomes: ["Licence", "Master"]
        }
    });
}

let currentFilter = 'all';

// Afficher les écoles
function displaySchools(schoolsToDisplay) {
    const grid = document.getElementById('schoolsGrid');
    const noResults = document.getElementById('noResults');
    
    if (schoolsToDisplay.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    grid.innerHTML = schoolsToDisplay.map(school => `
        <div class="school-card">
            <div class="school-logo">${school.icon}</div>
            <div class="school-content">
                <h3 class="school-name">${school.name}</h3>
                <span class="school-domain">${school.domain}</span>
                <div class="school-location">📍 ${school.location}</div>
                <p class="school-description">${school.description}</p>
                <div class="school-actions">
                    <button class="btn btn-primary" onclick="showDetails(${school.id})">Voir détails</button>
                    <a href="https://wa.me/237696864280?text=Je souhaite des infos sur ${school.name}" class="btn btn-success" target="_blank">Contacter</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Filtrer les écoles
function filterSchools() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const location = document.getElementById('locationFilter').value;
    
    let filtered = schools.filter(school => {
        const matchesSearch = school.name.toLowerCase().includes(searchTerm) || 
                            school.acronym.toLowerCase().includes(searchTerm);
        const matchesLocation = !location || school.location === location;
        const matchesDomain = currentFilter === 'all' || school.domain === currentFilter;
        
        return matchesSearch && matchesLocation && matchesDomain;
    });
    
    displaySchools(filtered);
}

// Event listeners pour les filtres
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('searchInput')) {
        document.getElementById('searchInput').addEventListener('input', filterSchools);
    }
    
    if (document.getElementById('locationFilter')) {
        document.getElementById('locationFilter').addEventListener('change', filterSchools);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.domain;
            filterSchools();
        });
    });
    
    // Afficher toutes les écoles au chargement
    if (document.getElementById('schoolsGrid')) {
        displaySchools(schools);
    }
});

// Afficher les détails d'une école
function showDetails(schoolId) {
    const school = schools.find(s => s.id === schoolId);
    const modal = document.getElementById('schoolModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${school.icon} ${school.name}</h2>
            <p><strong>${school.acronym}</strong> - ${school.location}</p>
        </div>
        
        <div class="detail-section">
            <h3>📜 Historique</h3>
            <p>${school.details.history}</p>
        </div>
        
        <div class="detail-section">
            <h3>📝 Concours d'entrée</h3>
            <p>${school.details.concours}</p>
        </div>
        
        <div class="detail-section">
            <h3>✅ Conditions d'accès</h3>
            <p>${school.details.conditions}</p>
        </div>
        
        <div class="detail-section">
            <h3>🎓 Diplômes préparés</h3>
            <ul>
                ${school.details.diplomes.map(d => `<li>${d}</li>`).join('')}
            </ul>
        </div>
        
        <div style="display: flex; gap: 1rem; margin-top: 2rem;">
            <a href="https://wa.me/237696864280?text=Je veux m'inscrire à ${school.name}" class="btn btn-primary" style="flex: 1;" target="_blank">🟢 S'enregistrer</a>
            <a href="https://wa.me/237696864280?text=Question sur ${school.name}" class="btn btn-success" style="flex: 1;" target="_blank">💬 Contacter</a>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('schoolModal').classList.remove('active');
}

// Fermer le modal en cliquant en dehors
if (document.getElementById('schoolModal')) {
    document.getElementById('schoolModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}


// ========================================
// SCRIPT POUR ORIENTATION.HTML
// ========================================

const questions = [
    {
        id: 1,
        text: "Quel est votre niveau d'études actuel ?",
        options: [
            { icon: "🎒", text: "Terminale", value: "terminale" },
            { icon: "🎓", text: "Licence (en cours)", value: "licence" },
            { icon: "📚", text: "Déjà diplômé", value: "diplome" }
        ]
    },
    {
        id: 2,
        text: "Quelle série/filière avez-vous ou prévoyez-vous ?",
        options: [
            { icon: "🔬", text: "Scientifique (C, D)", value: "science" },
            { icon: "📖", text: "Littéraire (A, B)", value: "litteraire" },
            { icon: "💼", text: "Technique/Technologique", value: "technique" }
        ]
    },
    {
        id: 3,
        text: "Quels domaines vous intéressent le plus ?",
        options: [
            { icon: "⚙️", text: "Ingénierie & Technologies", value: "ingenierie" },
            { icon: "🏥", text: "Santé & Médecine", value: "sante" },
            { icon: "💰", text: "Commerce & Gestion", value: "commerce" },
            { icon: "⚖️", text: "Droit & Sciences Politiques", value: "droit" }
        ]
    },
    {
        id: 4,
        text: "Quel type d'activités préférez-vous ?",
        options: [
            { icon: "🔧", text: "Travaux pratiques & Laboratoire", value: "pratique" },
            { icon: "💭", text: "Réflexion & Analyse", value: "reflexion" },
            { icon: "👥", text: "Travail en équipe", value: "equipe" },
            { icon: "🎨", text: "Créativité & Innovation", value: "creativite" }
        ]
    },
    {
        id: 5,
        text: "Quelle est votre matière préférée ?",
        options: [
            { icon: "📐", text: "Mathématiques", value: "maths" },
            { icon: "🧪", text: "Sciences (Physique/Chimie/SVT)", value: "sciences" },
            { icon: "📝", text: "Langues & Littérature", value: "langues" },
            { icon: "🌍", text: "Sciences Humaines", value: "humaines" }
        ]
    },
    {
        id: 6,
        text: "Quel environnement professionnel vous attire ?",
        options: [
            { icon: "🏢", text: "Bureau & Administration", value: "bureau" },
            { icon: "🏗️", text: "Terrain & Chantier", value: "terrain" },
            { icon: "🏥", text: "Hôpital & Clinique", value: "hopital" },
            { icon: "🎓", text: "Enseignement & Formation", value: "enseignement" }
        ]
    },
    {
        id: 7,
        text: "Quel est votre objectif après les études ?",
        options: [
            { icon: "💼", text: "Créer mon entreprise", value: "entrepreneur" },
            { icon: "🏢", text: "Travailler dans une grande entreprise", value: "salarie" },
            { icon: "🔬", text: "Faire de la recherche", value: "recherche" },
            { icon: "🌍", text: "Travailler à l'international", value: "international" }
        ]
    },
    {
        id: 8,
        text: "Combien de temps êtes-vous prêt(e) à étudier ?",
        options: [
            { icon: "⚡", text: "2-3 ans (Formation courte)", value: "court" },
            { icon: "📚", text: "3-5 ans (Licence/Master)", value: "moyen" },
            { icon: "🎓", text: "5+ ans (Ingénieur/Doctorat)", value: "long" }
        ]
    },
    {
        id: 9,
        text: "Préférez-vous étudier à :",
        options: [
            { icon: "🏙️", text: "Douala", value: "douala" },
            { icon: "🏛️", text: "Yaoundé", value: "yaounde" },
            { icon: "🌍", text: "Autres villes", value: "autres" },
            { icon: "✈️", text: "Peu importe", value: "flexible" }
        ]
    },
    {
        id: 10,
        text: "Quel aspect est le plus important pour vous ?",
        options: [
            { icon: "💰", text: "Bon salaire après diplôme", value: "salaire" },
            { icon: "❤️", text: "Passion & Épanouissement", value: "passion" },
            { icon: "🚀", text: "Perspectives d'évolution", value: "evolution" },
            { icon: "🌟", text: "Prestige de la profession", value: "prestige" }
        ]
    }
];

let currentQuestion = 0;
let answers = {};

function startQuiz() {
    document.getElementById('introSection').style.display = 'none';
    document.getElementById('quizContainer').classList.add('active');
    renderQuestions();
    showQuestion(0);
}

function renderQuestions() {
    const container = document.getElementById('questionsContainer');
    container.innerHTML = questions.map((q, index) => `
        <div class="question ${index === 0 ? 'active' : ''}" data-question="${index}">
            <div class="question-number">Question ${index + 1} sur ${questions.length}</div>
            <div class="question-text">${q.text}</div>
            <div class="options">
                ${q.options.map((opt, optIndex) => `
                    <div class="option" onclick="selectOption(${index}, ${optIndex}, '${opt.value}')">
                        <div class="option-icon">${opt.icon}</div>
                        <div class="option-text">${opt.text}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function selectOption(questionIndex, optionIndex, value) {
    answers[questionIndex] = value;
    
    const question = document.querySelector(`.question[data-question="${questionIndex}"]`);
    question.querySelectorAll('.option').forEach((opt, idx) => {
        opt.classList.toggle('selected', idx === optionIndex);
    });
    
    document.getElementById('nextBtn').disabled = false;
}

function showQuestion(index) {
    document.querySelectorAll('.question').forEach((q, i) => {
        q.classList.toggle('active', i === index);
    });
    
    currentQuestion = index;
    updateProgress();
    updateButtons();
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function updateButtons() {
    document.getElementById('prevBtn').style.display = currentQuestion > 0 ? 'block' : 'none';
    document.getElementById('nextBtn').textContent = currentQuestion === questions.length - 1 ? 'Voir les Résultats 🎯' : 'Suivant →';
    document.getElementById('nextBtn').disabled = !answers.hasOwnProperty(currentQuestion);
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        showQuestion(currentQuestion + 1);
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        showQuestion(currentQuestion - 1);
    }
}

function showResults() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsSection').classList.add('active');
    
    const profile = determineProfile(answers);
    displayResults(profile);
}

function determineProfile(answers) {
    const values = Object.values(answers);
    
    if (values.includes('ingenierie') || values.includes('maths')) {
        return {
            type: "Ingénieur / Technicien",
            icon: "⚙️",
            description: "Vous avez un profil technique et analytique. Les domaines de l'ingénierie, des technologies et des sciences appliquées vous correspondent parfaitement.",
            schools: [
                { name: "École Nationale Supérieure Polytechnique (ENSP)", match: 95, location: "Yaoundé" },
                { name: "Institut Universitaire de Technologie (IUT)", match: 88, location: "Douala" },
                { name: "École des Mines et Géologie", match: 85, location: "Yaoundé" }
            ]
        };
    } else if (values.includes('sante')) {
        return {
            type: "Professionnel de Santé",
            icon: "🏥",
            description: "Vous êtes orienté vers le bien-être et la santé des autres. Les carrières médicales et paramédicales sont faites pour vous.",
            schools: [
                { name: "Faculté de Médecine et Sciences Biomédicales (FMSB)", match: 95, location: "Yaoundé" },
                { name: "Faculté de Pharmacie", match: 90, location: "Yaoundé" },
                { name: "École Nationale de Santé Publique", match: 85, location: "Douala" }
            ]
        };
    } else if (values.includes('commerce')) {
        return {
            type: "Manager / Commercial",
            icon: "💼",
            description: "Vous avez l'esprit entrepreneurial et commercial. Les écoles de commerce et de gestion sont votre meilleur choix.",
            schools: [
                { name: "École Supérieure des Sciences Économiques et Commerciales (ESSEC)", match: 95, location: "Douala" },
                { name: "Institut Supérieur de Management (ISM)", match: 90, location: "Douala" },
                { name: "École de Commerce International", match: 87, location: "Douala" }
            ]
        };
    } else if (values.includes('droit')) {
        return {
            type: "Juriste / Administrateur",
            icon: "⚖️",
            description: "Vous aimez la réflexion, l'argumentation et la justice. Les carrières juridiques et administratives vous attendent.",
            schools: [
                { name: "Faculté des Sciences Juridiques et Politiques (FSJP)", match: 95, location: "Yaoundé" },
                { name: "Institut d'Administration Publique", match: 88, location: "Yaoundé" },
                { name: "École Nationale d'Administration", match: 85, location: "Yaoundé" }
            ]
        };
    } else {
        return {
            type: "Profil Polyvalent",
            icon: "🌟",
            description: "Vous avez des intérêts variés. Plusieurs filières peuvent vous convenir. Un conseiller peut vous aider à affiner votre choix.",
            schools: [
                { name: "Institut Universitaire de Technologie (IUT)", match: 85, location: "Douala" },
                { name: "École Supérieure des Sciences Économiques", match: 82, location: "Douala" },
                { name: "Faculté des Arts et Sciences", match: 80, location: "Yaoundé" }
            ]
        };
    }
}

function displayResults(profile) {
    document.getElementById('profileResult').innerHTML = `
        <p style="font-size: 1.2rem; color: #555;">Votre profil idéal :</p>
        <div class="profile-badge">${profile.icon} ${profile.type}</div>
        <p style="margin-top: 1.5rem; color: #555; max-width: 600px; margin-left: auto; margin-right: auto;">${profile.description}</p>
    `;

    document.getElementById('recommendationsContainer').innerHTML = `
        <h3 style="color: #0044cc; font-size: 1.8rem; margin-bottom: 1.5rem;">🎯 Écoles Recommandées</h3>
        ${profile.schools.map(school => `
            <div class="school-recommendation">
                <h3>${school.name}</h3>
                <span class="match-score">✨ ${school.match}% de correspondance</span>
                <div class="school-info">
                    <p><strong>📍 Localisation:</strong> ${school.location}</p>
                    <p style="margin-top: 0.5rem;">Cette école correspond parfaitement à votre profil et vos aspirations.</p>
                    <a href="prepas.html" style="color: #0044cc; font-weight: bold; text-decoration: none; margin-top: 1rem; display: inline-block;">→ Voir plus de détails</a>
                </div>
            </div>
        `).join('')}
    `;
}

function resetQuiz() {
    currentQuestion = 0;
    answers = {};
    document.getElementById('resultsSection').classList.remove('active');
    document.getElementById('introSection').style.display = 'block';
    document.getElementById('progressBar').style.width = '0%';
}


// ========================================
// SCRIPT POUR FORMATIONS.HTML
// ========================================

const formations = [
    {
        id: 1,
        icon: "📊",
        title: "Pack Microsoft Office Complet",
        level: "Débutant à Avancé",
        duration: "3 mois",
        schedule: "Mar-Jeu: 18h-20h",
        mode: "Présentiel/En ligne",
        price: "45 000",
                modules: [
            "Word (traitement de texte avancé)",
            "Excel (tableaux, formules, graphiques)",
            "PowerPoint (présentations professionnelles)",
            "Outlook (gestion emails et agenda)",
            "Access (bases de données)"
        ]
    },
    {
        id: 2,
        icon: "🌐",
        title: "Développement Web Frontend",
        level: "Intermédiaire",
        duration: "4 mois",
        schedule: "Lun-Mer-Ven: 17h-19h",
        mode: "Présentiel",
        price: "80 000",
        modules: [
            "HTML5 & CSS3 (structure et design)",
            "JavaScript moderne (ES6+)",
            "Bootstrap & Tailwind CSS",
            "Git & GitHub",
            "Projets pratiques"
        ]
    },
    {
        id: 3,
        icon: "🎨",
        title: "Design Graphique Professionnel",
        level: "Débutant",
        duration: "3 mois",
        schedule: "Sam: 9h-13h",
        mode: "Présentiel",
        price: "65 000",
        modules: [
            "Adobe Photoshop (retouche photo)",
            "Adobe Illustrator (création vectorielle)",
            "Canva Pro (design rapide)",
            "Principes du design",
            "Portfolio professionnel"
        ]
    },
    {
        id: 4,
        icon: "🤖",
        title: "Initiation à la Robotique",
        level: "Débutant",
        duration: "2 mois",
        schedule: "Sam: 14h-17h",
        mode: "Présentiel",
        price: "55 000",
        modules: [
            "Introduction à Arduino",
            "Électronique de base",
            "Programmation C++",
            "Montage de circuits",
            "Projet robot autonome"
        ]
    },
    {
        id: 5,
        icon: "📱",
        title: "Marketing Digital & Réseaux Sociaux",
        level: "Tous niveaux",
        duration: "2 mois",
        schedule: "Mar-Jeu: 18h-20h",
        mode: "En ligne",
        price: "50 000",
        modules: [
            "Stratégie de contenu",
            "Facebook & Instagram Ads",
            "SEO & Google Ads",
            "Analytics & reporting",
            "Community management"
        ]
    },
    {
        id: 6,
        icon: "🐍",
        title: "Python pour Débutants",
        level: "Débutant",
        duration: "3 mois",
        schedule: "Lun-Mer: 18h-20h",
        mode: "Présentiel/En ligne",
        price: "70 000",
        modules: [
            "Bases de Python",
            "Structures de données",
            "Programmation orientée objet",
            "Bibliothèques populaires",
            "Mini-projets"
        ]
    },
    {
        id: 7,
        icon: "🎬",
        title: "Montage Vidéo & Motion Design",
        level: "Intermédiaire",
        duration: "3 mois",
        schedule: "Sam: 9h-13h",
        mode: "Présentiel",
        price: "75 000",
        modules: [
            "Adobe Premiere Pro",
            "Adobe After Effects",
            "Storytelling vidéo",
            "Color grading",
            "Projet final"
        ]
    },
    {
        id: 8,
        icon: "🛒",
        title: "Création de Site E-commerce",
        level: "Intermédiaire",
        duration: "2 mois",
        schedule: "Mer-Ven: 18h-20h",
        mode: "En ligne",
        price: "60 000",
        modules: [
            "WordPress & WooCommerce",
            "Configuration boutique en ligne",
            "Passerelles de paiement",
            "SEO pour e-commerce",
            "Lancement de votre boutique"
        ]
    }
];

function displayFormations() {
    const grid = document.getElementById('formationsGrid');
    if (!grid) return;
    
    grid.innerHTML = formations.map(formation => `
        <div class="formation-card">
            <div class="formation-header">
                <div class="formation-icon">${formation.icon}</div>
                <div class="formation-title">${formation.title}</div>
            </div>
            <div class="formation-body">
                <span class="formation-level">${formation.level}</span>
                <div class="formation-details">
                    <div class="detail-item">⏱️ Durée: ${formation.duration}</div>
                    <div class="detail-item">📅 ${formation.schedule}</div>
                    <div class="detail-item">💻 Mode: ${formation.mode}</div>
                </div>
                <div class="modules-list">
                    <h4>Programme:</h4>
                    <ul>
                        ${formation.modules.map(module => `<li>${module}</li>`).join('')}
                    </ul>
                </div>
                <div class="formation-price">
                    <div class="price-amount">${formation.price} FCFA</div>
                    <div class="price-period">Formation complète</div>
                </div>
                <a href="https://wa.me/237696864280?text=Je veux m'inscrire à la formation: ${formation.title}" class="btn btn-primary" target="_blank">
                    ✅ S'inscrire
                </a>
            </div>
        </div>
    `).join('');
}

// Charger les formations au chargement de la page
if (document.getElementById('formationsGrid')) {
    displayFormations();
}


// ========================================
// SCRIPT POUR BLOG.HTML
// ========================================

const articles = [
    {
        id: 1,
        icon: "📝",
        category: "Conseils",
        title: "5 Techniques de Mémorisation pour Réussir vos Examens",
        excerpt: "Découvrez les méthodes les plus efficaces pour retenir vos cours et performer le jour J.",
        date: "25 Oct 2024",
        author: "Dr. Martin NGONG"
    },
    {
        id: 2,
        icon: "🎯",
        category: "Orientation",
        title: "Ingénieur ou Médecin: Comment Choisir?",
        excerpt: "Un guide complet pour vous aider à faire le bon choix de carrière selon votre profil.",
        date: "22 Oct 2024",
        author: "Marie KAMGA"
    },
    {
        id: 3,
        icon: "📊",
        category: "Concours",
        title: "Statistiques: Taux de Réussite aux Concours 2024",
        excerpt: "Analyse détaillée des résultats des principaux concours d'entrée dans les grandes écoles.",
        date: "20 Oct 2024",
        author: "Équipe ÉMERGENCE"
    },
    {
        id: 4,
        icon: "💡",
        category: "Conseils",
        title: "Gestion du Stress avant un Examen Important",
        excerpt: "Techniques de relaxation et conseils pratiques pour aborder sereinement vos épreuves.",
        date: "18 Oct 2024",
        author: "Sophie NJOYA"
    },
    {
        id: 5,
        icon: "🏆",
        category: "Témoignages",
        title: "Témoignage: De Terminale D à Polytechnique",
        excerpt: "L'histoire inspirante de Jean qui a réussi son concours grâce à une préparation rigoureuse.",
        date: "15 Oct 2024",
        author: "Jean TABE"
    },
    {
        id: 6,
        icon: "📅",
        category: "Actualités",
        title: "Calendrier des Concours 2025: Dates Clés",
        excerpt: "Toutes les dates importantes des concours d'entrée dans les grandes écoles pour 2025.",
        date: "12 Oct 2024",
        author: "Équipe ÉMERGENCE"
    },
    {
        id: 7,
        icon: "💼",
        category: "Orientation",
        title: "Les Métiers d'Avenir au Cameroun",
        excerpt: "Découvrez les secteurs porteurs et les formations qui mènent aux emplois de demain.",
        date: "10 Oct 2024",
        author: "Paul FOTSO"
    },
    {
        id: 8,
        icon: "📖",
        category: "Conseils",
        title: "Comment Créer un Planning de Révision Efficace",
        excerpt: "Méthodologie complète pour organiser vos révisions et optimiser votre temps d'étude.",
        date: "8 Oct 2024",
        author: "Claire MBIDA"
    },
    {
        id: 9,
        icon: "🌟",
        category: "Actualités",
        title: "Nouvelles Écoles Partenaires 2025",
        excerpt: "ÉMERGENCE ACADÉMIQUE accueille 10 nouvelles écoles dans son réseau de partenaires.",
        date: "5 Oct 2024",
        author: "Équipe ÉMERGENCE"
    }
];

let currentCategory = 'all';

function displayArticles(articlesToShow) {
    const grid = document.getElementById('articlesGrid');
    if (!grid) return;
    
    grid.innerHTML = articlesToShow.map(article => `
        <div class="article-card">
            <div class="article-image">${article.icon}</div>
            <div class="article-body">
                <span class="article-category">${article.category}</span>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-footer">
                    <span class="article-date">📅 ${article.date}</span>
                    <a href="#" class="article-link" onclick="alert('Article complet à venir'); return false;">Lire plus →</a>
                </div>
            </div>
        </div>
    `).join('');
}

function filterArticles() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    
    let filtered = articles.filter(article => {
        const matchesSearch = article.title.toLowerCase().includes(searchTerm) || 
                            article.excerpt.toLowerCase().includes(searchTerm);
        const matchesCategory = currentCategory === 'all' || article.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    displayArticles(filtered);
}

// Event listeners pour le blog
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('searchInput') && document.getElementById('articlesGrid')) {
        document.getElementById('searchInput').addEventListener('input', filterArticles);

        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                filterArticles();
            });
        });
        
        displayArticles(articles);
    }
});

function handleNewsletter(event) {
    event.preventDefault();
    alert('Merci pour votre inscription! Vous recevrez nos prochaines actualités par email.');
    event.target.reset();
}


// ========================================
// SCRIPT POUR CONTACT.HTML
// ========================================

function handleSubmit(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Créer le message WhatsApp
    const whatsappMessage = `
Nouveau message de contact:

Nom: ${firstName} ${lastName}
Email: ${email}
Téléphone: ${phone}
Sujet: ${subject}

Message:
${message}
    `.trim();

    // Afficher le message de succès
    document.getElementById('successMessage').classList.add('show');

    // Réinitialiser le formulaire
    document.getElementById('contactForm').reset();

    // Ouvrir WhatsApp (optionnel)
    setTimeout(() => {
        const whatsappUrl = `https://wa.me/237696864280?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    }, 1000);

    // Cacher le message après 5 secondes
    setTimeout(() => {
        document.getElementById('successMessage').classList.remove('show');
    }, 5000);
}


// ========================================
// SCRIPT POUR REPETITIONS.HTML
// ========================================

const courses = [
    {
        id: 1,
        title: "Mathématiques Avancées",
        level: "Terminale C",
        category: "Lycée",
        subject: "Mathématiques",
        teacher: "Prof. Martin NGONG",
        schedule: "Lun-Mer-Ven: 16h-18h",
        location: "Douala (Akwa)",
        mode: "Présentiel",
        price: "25 000"
    },
    {
        id: 2,
        title: "Physique Terminale D",
        level: "Terminale D",
        category: "Lycée",
        subject: "Physique",
        teacher: "Dr. Claire MBIDA",
        schedule: "Mar-Jeu: 17h-19h",
        location: "En ligne",
        mode: "En ligne",
        price: "20 000"
    },
    {
        id: 3,
        title: "Français 3ème",
        level: "3ème",
        category: "Collège",
        subject: "Français",
        teacher: "Mme Sophie KAMGA",
        schedule: "Lun-Mer: 15h-17h",
        location: "Yaoundé (Bastos)",
        mode: "Présentiel",
        price: "18 000"
    },
    {
        id: 4,
        title: "Anglais Intensif",
        level: "1ère A",
        category: "Lycée",
        subject: "Anglais",
        teacher: "Mr. John TABE",
        schedule: "Sam: 9h-12h",
        location: "En ligne",
        mode: "En ligne",
        price: "22 000"
    },
    {
        id: 5,
        title: "Chimie Organique",
        level: "Terminale D",
        category: "Lycée",
        subject: "Chimie",
        teacher: "Prof. André FOTSO",
        schedule: "Mer-Ven: 16h-18h",
        location: "Douala (Bonanjo)",
        mode: "Présentiel",
        price: "23 000"
    },
    {
        id: 6,
        title: "SVT Collège",
        level: "4ème",
        category: "Collège",
        subject: "SVT",
        teacher: "Dr. Marie NJOYA",
        schedule: "Mar-Jeu: 16h-18h",
        location: "En ligne",
        mode: "En ligne",
        price: "17 000"
    },
    {
        id: 7,
        title: "Mathématiques Universitaires",
        level: "Licence 1",
        category: "Université",
        subject: "Mathématiques",
        teacher: "Prof. Paul KEMAJOU",
        schedule: "Sam: 14h-17h",
        location: "Yaoundé",
        mode: "Présentiel",
        price: "30 000"
    },
    {
        id: 8,
        title: "Philosophie Terminale",
        level: "Terminale A",
        category: "Lycée",
        subject: "Philosophie",
        teacher: "Dr. Jacques EYOUM",
        schedule: "Jeu: 17h-19h",
        location: "En ligne",
        mode: "En ligne",
        price: "19 000"
    }
];

function displayCourses(coursesToShow) {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    
    grid.innerHTML = coursesToShow.map(course => `
        <div class="course-card">
            <div class="course-header">
                <h3 class="course-title">${course.title}</h3>
                <span class="course-level">${course.level}</span>
            </div>
            <div class="course-info">
                <div class="info-item">👨‍🏫 ${course.teacher}</div>
                <div class="info-item">⏰ ${course.schedule}</div>
                <div class="info-item">📍 ${course.location}</div>
                <div class="info-item">💻 ${course.mode}</div>
            </div>
            <div class="course-price">${course.price} FCFA/mois</div>
            <button class="btn btn-primary" onclick="scrollToForm()">S'inscrire</button>
        </div>
    `).join('');
}

function filterCourses() {
    const levelFilter = document.getElementById('levelFilter');
    const subjectFilter = document.getElementById('subjectFilter');
    const modeFilter = document.getElementById('modeFilter');
    
    if (!levelFilter || !subjectFilter || !modeFilter) return;
    
    const level = levelFilter.value;
    const subject = subjectFilter.value;
    const mode = modeFilter.value;

    let filtered = courses.filter(course => {
        return (!level || course.category === level) &&
               (!subject || course.subject === subject) &&
               (!mode || course.mode === mode);
    });

    displayCourses(filtered);
}

function scrollToForm() {
    const form = document.getElementById('enrollmentForm');
    if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

let selectedPayment = '';

function selectPayment(method) {
    selectedPayment = method;
    document.querySelectorAll('.payment-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.closest('.payment-btn').classList.add('selected');
}

function handleEnrollmentSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('studentName').value;
    const phone = document.getElementById('phone').value;
    const level = document.getElementById('level').value;
    const subject = document.getElementById('subject').value;
    
    const message = `Nouvelle inscription:\nÉlève: ${name}\nTél: ${phone}\nNiveau: ${level}\nMatière: ${subject}`;
    const whatsappUrl = `https://wa.me/237696864280?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
}

// Event listeners pour répétitions
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('coursesGrid')) {
        const levelFilter = document.getElementById('levelFilter');
        const subjectFilter = document.getElementById('subjectFilter');
        const modeFilter = document.getElementById('modeFilter');
        
        if (levelFilter) levelFilter.addEventListener('change', filterCourses);
        if (subjectFilter) subjectFilter.addEventListener('change', filterCourses);
        if (modeFilter) modeFilter.addEventListener('change', filterCourses);
        
        displayCourses(courses);
    }
});


// ========================================
// SCRIPT POUR ADMIN.HTML
// ========================================

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Demo credentials
    if (username === 'admin' && password === 'admin123') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('dashboardScreen').classList.add('active');
    } else {
        alert('Identifiants incorrects! Essayez: admin / admin123');
    }
}

function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('dashboardScreen').classList.remove('active');
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    }
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.style.display = 'none';
    });

    // Remove active class from all menu items
    document.querySelectorAll('.sidebar-menu li').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    // Add active class to clicked menu item
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

