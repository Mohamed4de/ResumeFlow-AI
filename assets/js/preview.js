document.addEventListener('DOMContentLoaded', () => {
    const store = window.resumeStore;
    const previewContainer = document.getElementById('resume-preview');

    if (!store || !previewContainer) {
        return; // Exit if store or container not found
    }

    // --- Template: Modern Professional ---
    const renderModernTemplate = (state) => {
        const { personalInfo, experience, education, skills, colors, fonts } = state;

        // Helper to format dates
        const formatDate = (date) => date || 'Present';

        // Helper to generate section HTML
        const renderSection = (title, content) => {
            if (!content || content.length === 0) return '';
            return `
                <div class="mb-6">
                    <h3 class="text-xl font-bold border-b-2" style="color: ${colors.primary}; border-color: ${colors.primary}; font-family: '${fonts.heading}', serif;">${title}</h3>
                    <div class="mt-2">
                        ${content}
                    </div>
                </div>
            `;
        };

        const personalInfoHtml = `
            <div class="text-center mb-6">
                <h1 class="text-4xl font-bold" style="color: ${colors.primary}; font-family: '${fonts.heading}', serif;">${personalInfo.name || 'Your Name'}</h1>
                <p class="text-lg" style="color: ${colors.accent};">${personalInfo.title || 'Your Title'}</p>
                <div class="flex justify-center gap-4 text-sm mt-2" style="color: ${colors.secondary};">
                    <span>${personalInfo.email || 'your.email@example.com'}</span>
                    <span>|</span>
                    <span>${personalInfo.phone || '(123) 456-7890'}</span>
                    <span>|</span>
                    <span>${personalInfo.location || 'Your City, State'}</span>
                </div>
            </div>
            ${personalInfo.summary ? `<div class="mb-6 text-center"><p>${personalInfo.summary}</p></div>` : ''}
        `;

        const experienceHtml = experience.map(exp => `
            <div class="mb-4">
                <div class="flex justify-between items-baseline">
                    <h4 class="font-bold text-md" style="color: ${colors.primary};">${exp.title || 'Job Title'}</h4>
                    <span class="text-sm font-light" style="color: ${colors.secondary};">${formatDate(exp.startDate)} - ${formatDate(exp.endDate)}</span>
                </div>
                <p class="text-sm italic" style="color: ${colors.secondary};">${exp.company || 'Company'}, ${exp.location || 'Location'}</p>
                <p class="mt-2 text-sm">${exp.description || ''}</p>
            </div>
        `).join('');

        const educationHtml = education.map(edu => `
            <div class="mb-3">
                <div class="flex justify-between items-baseline">
                    <h4 class="font-bold text-md" style="color: ${colors.primary};">${edu.degree || 'Degree'}</h4>
                     <span class="text-sm font-light" style="color: ${colors.secondary};">${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}</span>
                </div>
                <p class="text-sm italic" style="color: ${colors.secondary};">${edu.school || 'School'}, ${edu.location || 'Location'}</p>
                ${edu.gpa ? `<p class="text-sm" style="color: ${colors.secondary};">GPA: ${edu.gpa}</p>` : ''}
            </div>
        `).join('');

        const skillsHtml = `
            <div class="flex flex-wrap gap-2">
                ${skills.map(skill => `<span class="bg-gray-200 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">${skill.name || ''}</span>`).join('')}
            </div>
        `;

        return `
            <div style="font-family: '${fonts.body}', sans-serif;">
                ${personalInfoHtml}
                ${renderSection('Work Experience', experienceHtml)}
                ${renderSection('Education', educationHtml)}
                ${renderSection('Skills', skillsHtml)}
            </div>
        `;
    };

    // --- Main Render Function ---
    const renderPreview = () => {
        const state = store.getState();
        // For now, we only have one template. Later, we can add a switch here.
        previewContainer.innerHTML = renderModernTemplate(state);
    };

    // --- Initial Render & Subscription ---
    renderPreview(); // Render on page load
    store.subscribe(renderPreview); // Re-render on any state change
});