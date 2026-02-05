document.addEventListener('DOMContentLoaded', () => {

    // --- MANAGE YOUR PROJECTS HERE ---
    // This is the only place you need to add, edit, or remove projects.
    const defaultProjects = [
        {
            title: 'User Management REST API',
            description: 'A full CRUD RESTful API for user management. Demonstrates back-end architecture design, DB integration, and containerization.',
            tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Postman'],
            logo: './logos/API-SPRINT.png' // Generic API icon
        },
        // Example of a new project:
        // {
        //    title: 'My Next Great Project',
        //    description: 'A short description of what this project does and the technologies used.',
        //    tags: ['React', 'Node.js', 'MongoDB'],
        //    logo: 'url/to/your/logo.png' // (optional)
        // }
    ];

    // --- STATE & CONSTANTS ---
    const STORAGE_KEY = 'rokhaya_projects';
    let projects = [];

    // --- DOM SELECTORS ---
    const projectGrid = document.getElementById('project-grid');

    // --- FUNCTIONS ---

    /**
     * Loads projects from localStorage or uses the defaults above
     */
    function loadProjects() {
        // We always load from the defaultProjects array to make editing easier.
        // If you want persistence, uncomment the localStorage lines.
        projects = defaultProjects;
        // const storedProjects = localStorage.getItem(STORAGE_KEY);
        // if (storedProjects) {
        //     projects = JSON.parse(storedProjects);
        // } else {
        //     projects = defaultProjects;
        //     saveProjects();
        // }
    }

    /**
     * Saves the current project list to localStorage
     * (Note: This is not currently used, as we load from the code array directly)
     */
    function saveProjects() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }

    /**
     * Renders the projects to the DOM
     */
    function renderProjects() {
        projectGrid.innerHTML = ''; // Clear the grid

        if (projects.length === 0) {
            projectGrid.innerHTML = '<p style="color: var(--text-secondary);">No projects to display at this time.</p>';
            return;
        }

        projects.forEach((project, index) => {
            const tagsHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');
            
            const logoHTML = project.logo
                ? `<img src="${project.logo}" alt="${project.title} Logo">`
                : `<div class="icon-placeholder">${project.title.substring(0, 1)}</div>`;

            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <div class="project-header">
                    <div>
                        <h3>${project.title}</h3>
                    </div>
                    ${logoHTML}
                </div>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${tagsHTML}
                </div>
                `;
            projectGrid.appendChild(card);
        });
    }

    // --- INITIALIZATION ---
    loadProjects();
    renderProjects();
});