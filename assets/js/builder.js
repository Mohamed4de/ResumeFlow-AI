document.addEventListener('DOMContentLoaded', () => {
    // Check if on the builder page
    if (!document.getElementById('resume-form')) {
        return;
    }

    const store = window.resumeStore;

    // --- DOM Elements ---
    const form = document.getElementById('resume-form');
    const progressBar = document.getElementById('progress-bar');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const formSteps = Array.from(document.querySelectorAll('.form-step'));

    const steps = ['Personal Info', 'Experience', 'Education', 'Skills', 'Review'];
    let currentStep = 0;

    // --- Step Navigation ---
    function showStep(stepIndex) {
        formSteps.forEach((step, index) => {
            step.classList.toggle('hidden', index !== stepIndex);
        });
        currentStep = stepIndex;
        updateProgressBar();
        updateNavigationButtons();
    }

    function updateNavigationButtons() {
        prevBtn.disabled = currentStep === 0;
        if (currentStep === steps.length - 1) {
            nextBtn.textContent = 'Finish';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    nextBtn.addEventListener('click', () => {
        if (currentStep < steps.length - 1) {
            showStep(currentStep + 1);
        } else {
            // Potentially handle form submission or final action
            alert('Resume Complete!');
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            showStep(currentStep - 1);
        }
    });

    // --- Progress Bar ---
    function updateProgressBar() {
        progressBar.innerHTML = '';
        steps.forEach((step, index) => {
            const stepEl = document.createElement('div');
            stepEl.className = 'flex-1 text-center';

            const isCompleted = index < currentStep;
            const isActive = index === currentStep;

            let circleClass = 'bg-secondary';
            if (isActive) circleClass = 'bg-accent scale-110';
            if (isCompleted) circleClass = 'bg-success';

            let textClass = 'text-secondary';
            if (isActive) textClass = 'text-white';
            if (isCompleted) textClass = 'text-light';

            stepEl.innerHTML = `
                <div class="relative mb-2">
                    ${index > 0 ? `<div class="absolute w-full h-0.5 ${isCompleted ? 'bg-success' : 'bg-secondary'}" style="top: 50%; right: 50%;"></div>` : ''}
                    <div class="inline-block w-8 h-8 rounded-full ${circleClass} transition-all duration-300 flex items-center justify-center font-bold text-white relative z-10">${isCompleted ? '&#10003;' : index + 1}</div>
                </div>
                <div class="text-xs font-semibold ${textClass} transition-colors duration-300">${step}</div>
            `;
            progressBar.appendChild(stepEl);
        });
    }

    // --- State Synchronization (Personal Info) ---
    const personalInfoFields = ['name', 'title', 'email', 'phone', 'location', 'summary'];

    function populateFormFromState() {
        const state = store.getState();
        personalInfoFields.forEach(field => {
            const input = document.getElementById(field);
            if (input) {
                input.value = state.personalInfo[field] || '';
            }
        });
    }

    function handleInputChange(e) {
        const { id, value } = e.target;
        if (personalInfoFields.includes(id)) {
            store.setState(prevState => ({
                personalInfo: {
                    ...prevState.personalInfo,
                    [id]: value
                }
            }));
        }
    }

    // --- Dynamic Sections (Experience, Education, Skills) ---
    function createExperienceEntry(entry = {}, index) {
        const id = entry.id || `exp_${Date.now()}`;
        return `
            <div class="p-4 bg-dark rounded-lg border border-secondary/30" data-id="${id}">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">Job Title</label>
                        <input type="text" data-field="title" value="${entry.title || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">Company</label>
                        <input type="text" data-field="company" value="${entry.company || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">Location</label>
                        <input type="text" data-field="location" value="${entry.location || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-secondary mb-1">Start Date</label>
                            <input type="text" data-field="startDate" value="${entry.startDate || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-secondary mb-1">End Date</label>
                            <input type="text" data-field="endDate" value="${entry.endDate || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                        </div>
                    </div>
                    <div class="sm:col-span-2">
                        <label class="block text-sm font-medium text-secondary mb-1">Description</label>
                        <textarea data-field="description" rows="3" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">${entry.description || ''}</textarea>
                    </div>
                </div>
                <button type="button" class="remove-experience-btn mt-4 text-red-500 hover:text-red-400 text-sm font-semibold">Remove Experience</button>
            </div>
        `;
    }

    function renderExperienceList() {
        const experienceList = document.getElementById('experience-list');
        if (!experienceList) return;
        const state = store.getState();
        experienceList.innerHTML = state.experience.map((exp, index) => createExperienceEntry(exp, index)).join('');
    }

    // --- Education Section Logic ---
    function createEducationEntry(entry = {}, index) {
        const id = entry.id || `edu_${Date.now()}`;
        return `
            <div class="p-4 bg-dark rounded-lg border border-secondary/30" data-id="${id}">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">Degree</label>
                        <input type="text" data-field="degree" value="${entry.degree || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">School</label>
                        <input type="text" data-field="school" value="${entry.school || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-secondary mb-1">Location</label>
                        <input type="text" data-field="location" value="${entry.location || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-secondary mb-1">Start Date</label>
                            <input type="text" data-field="startDate" value="${entry.startDate || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-secondary mb-1">End Date</label>
                            <input type="text" data-field="endDate" value="${entry.endDate || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                        </div>
                    </div>
                     <div class="sm:col-span-2">
                        <label class="block text-sm font-medium text-secondary mb-1">GPA</label>
                        <input type="text" data-field="gpa" value="${entry.gpa || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                    </div>
                </div>
                <button type="button" class="remove-education-btn mt-4 text-red-500 hover:text-red-400 text-sm font-semibold">Remove Education</button>
            </div>
        `;
    }

    function renderEducationList() {
        const educationList = document.getElementById('education-list');
        if(!educationList) return;
        const state = store.getState();
        educationList.innerHTML = state.education.map((edu, index) => createEducationEntry(edu, index)).join('');
    }

    document.getElementById('add-education').addEventListener('click', () => {
        store.setState(prevState => ({
            education: [...prevState.education, { id: `edu_${Date.now()}` }]
        }));
        renderEducationList();
    });

    document.getElementById('education-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-education-btn')) {
            const entryElement = e.target.closest('[data-id]');
            const idToRemove = entryElement.dataset.id;
            store.setState(prevState => ({
                education: prevState.education.filter(edu => edu.id !== idToRemove)
            }));
            renderEducationList();
        }
    });

    // --- Skills Section Logic ---
    function createSkillEntry(entry = {}, index) {
        const id = entry.id || `skill_${Date.now()}`;
        return `
            <div class="p-4 bg-dark rounded-lg border border-secondary/30 flex items-center gap-4" data-id="${id}">
                <div class="flex-1">
                    <label class="block text-sm font-medium text-secondary mb-1">Skill Name</label>
                    <input type="text" data-field="name" value="${entry.name || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                </div>
                <div class="flex-1">
                    <label class="block text-sm font-medium text-secondary mb-1">Category (e.g., Technical, Soft)</label>
                    <input type="text" data-field="category" value="${entry.category || ''}" class="w-full bg-primary border border-secondary/50 rounded-md p-2 text-light focus:ring-accent focus:border-accent">
                </div>
                <button type="button" class="remove-skill-btn mt-5 text-red-500 hover:text-red-400 text-sm font-semibold">Remove</button>
            </div>
        `;
    }

    function renderSkillsList() {
        const skillsList = document.getElementById('skills-list');
        if (!skillsList) return;
        const state = store.getState();
        skillsList.innerHTML = state.skills.map((skill, index) => createSkillEntry(skill, index)).join('');
    }

    document.getElementById('add-skill').addEventListener('click', () => {
        store.setState(prevState => ({
            skills: [...prevState.skills, { id: `skill_${Date.now()}` }]
        }));
        renderSkillsList();
    });

    document.getElementById('skills-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-skill-btn')) {
            const entryElement = e.target.closest('[data-id]');
            const idToRemove = entryElement.dataset.id;
            store.setState(prevState => ({
                skills: prevState.skills.filter(skill => skill.id !== idToRemove)
            }));
            renderSkillsList();
        }
    });

    document.getElementById('add-experience').addEventListener('click', () => {
        store.setState(prevState => ({
            experience: [...prevState.experience, { id: `exp_${Date.now()}` }]
        }));
        renderExperienceList();
    });

    document.getElementById('experience-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-experience-btn')) {
            const entryElement = e.target.closest('[data-id]');
            const idToRemove = entryElement.dataset.id;
            store.setState(prevState => ({
                experience: prevState.experience.filter(exp => exp.id !== idToRemove)
            }));
            renderExperienceList();
        }
    });

    function handleDynamicInputChange(e) {
        const field = e.target.dataset.field;
        if (!field) return;

        const entryElement = e.target.closest('[data-id]');
        const id = entryElement.dataset.id;
        const value = e.target.value;

        const parentId = entryElement.parentElement.id;

        if (parentId === 'experience-list') {
            store.setState(prevState => ({
                experience: prevState.experience.map(exp =>
                    exp.id === id ? { ...exp, [field]: value } : exp
                )
            }));
        } else if (parentId === 'education-list') {
            store.setState(prevState => ({
                education: prevState.education.map(edu =>
                    edu.id === id ? { ...edu, [field]: value } : edu
                )
            }));
        } else if (parentId === 'skills-list') {
            store.setState(prevState => ({
                skills: prevState.skills.map(skill =>
                    skill.id === id ? { ...skill, [field]: value } : skill
                )
            }));
        }
    }

    // --- Initial Setup ---
    function init() {
        showStep(0);
        populateFormFromState();
        renderExperienceList();
        renderEducationList();
        renderSkillsList();
        form.addEventListener('input', (e) => {
            handleInputChange(e);
            handleDynamicInputChange(e);
        });
    }

    init();
});