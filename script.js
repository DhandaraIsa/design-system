function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    const menuBtn = document.querySelector('.menu-btn');
    navLinks.classList.toggle('active');
    menuBtn.classList.toggle('active');
}

function toggleSubmenu(event) {
    const submenu = event.target.nextElementSibling;
    const allSubmenus = document.querySelectorAll('.submenu');
    
    // Fecha outros submenus
    allSubmenus.forEach(menu => {
        if (menu !== submenu && menu.classList.contains('active')) {
            menu.classList.remove('active');
            menu.previousElementSibling.classList.remove('active');
        }
    });
    
    // Toggle do submenu atual
    submenu.classList.toggle('active');
    event.target.classList.toggle('active');
}

function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Aqui você pode adicionar a lógica para enviar os dados para um servidor
    console.log('Dados do formulário:', data);
    
    alert('Cadastro realizado com sucesso! Entraremos em contato em breve.');
    form.reset();
    
    return false;
}

function toggleForm() {
    const form = document.getElementById('projectForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function handleProjectSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const projectName = form.projectName.value;
    const projectArea = form.projectArea.value;
    const projectDescription = form.projectDescription.value;
    const mainImage = form.projectImage.files[0];
    const galleryImages = form.projectGallery.files;

    // Criar novo projeto
    const projectElement = createProjectCard({
        name: projectName,
        area: projectArea,
        description: projectDescription,
        mainImage: URL.createObjectURL(mainImage),
        gallery: Array.from(galleryImages).map(file => URL.createObjectURL(file))
    });

    // Adicionar à lista de projetos
    document.getElementById('projectsList').appendChild(projectElement);

    // Limpar formulário
    form.reset();
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('galleryPreview').innerHTML = '';
    toggleForm();

    return false;
}

function createProjectCard(project) {
    const article = document.createElement('article');
    article.className = 'project-card';
    
    article.innerHTML = `
        <img src="${project.mainImage}" alt="${project.name}" class="project-image">
        <div class="project-content">
            <h3>${project.name}</h3>
            <span class="badge">${project.area}</span>
            <p>${project.description}</p>
            ${project.gallery.length > 0 ? `
                <div class="gallery-preview">
                    ${project.gallery.map(img => `
                        <img src="${img}" alt="Imagem do projeto" class="gallery-image">
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;

    return article;
}

// Adicionar preview de imagens
document.addEventListener('DOMContentLoaded', function() {
    const projectImage = document.getElementById('projectImage');
    const imagePreview = document.getElementById('imagePreview');
    const projectGallery = document.getElementById('projectGallery');
    const galleryPreview = document.getElementById('galleryPreview');

    projectImage.addEventListener('change', function(e) {
        imagePreview.innerHTML = '';
        const file = e.target.files[0];
        if (file) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            imagePreview.appendChild(img);
        }
    });

    projectGallery.addEventListener('change', function(e) {
        galleryPreview.innerHTML = '';
        const files = e.target.files;
        Array.from(files).forEach(file => {
            const container = document.createElement('div');
            container.className = 'preview-container';
            
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-image';
            removeBtn.innerHTML = '×';
            removeBtn.onclick = () => container.remove();
            
            container.appendChild(img);
            container.appendChild(removeBtn);
            galleryPreview.appendChild(container);
        });
    });
});