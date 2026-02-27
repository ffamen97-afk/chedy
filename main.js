import { siteData } from './data.js';


const elements = {
    heroImage: document.getElementById('hero-image'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    heroCta: document.getElementById('hero-cta'),
    aboutImage: document.getElementById('about-image'),
    aboutDesc: document.getElementById('about-desc'),
    projectsGrid: document.getElementById('projects-grid'),
    craftTitle: document.getElementById('craft-title'),
    craftText: document.getElementById('craft-text'),
    collabContainer: document.getElementById('collab-container'),
    featuresGrid: document.getElementById('features-grid'),
    contactEmail: document.getElementById('contact-email'),
    contactPhone: document.getElementById('contact-phone'),
    contactAddress: document.getElementById('contact-address'),
};


function initContent() {

    elements.heroImage.src = siteData.hero.image;
    elements.heroTitle.textContent = siteData.hero.title;
    elements.heroSubtitle.textContent = siteData.hero.subtitle;
    

    elements.aboutImage.src = siteData.about.image;
    elements.aboutDesc.innerHTML = siteData.about.description;
    

    siteData.projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card group cursor-pointer h-80 md:h-96 rounded-sm bg-gray-100 shadow-sm opacity-0'; 

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <div class="project-overlay absolute inset-0 flex flex-col justify-end p-8 text-white">
                <span class="text-xs uppercase tracking-widest text-gold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">${project.category}</span>
                <h3 class="serif text-2xl mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">${project.title}</h3>
                <span class="text-xs border-b border-white/50 w-max pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">View Project</span>
            </div>
        `;
        elements.projectsGrid.appendChild(card);
    });


    elements.craftTitle.textContent = siteData.craftsmanship.title;
    elements.craftText.textContent = siteData.craftsmanship.text;
    
    siteData.craftsmanship.collaborators.forEach(collab => {
        const div = document.createElement('div');
        div.className = 'border-l border-gold/30 pl-6';
        div.innerHTML = `
            <h4 class="text-gold text-xl serif mb-1">${collab.name}</h4>
            <span class="text-xs uppercase tracking-widest text-white/50 block mb-2">${collab.role}</span>
            <p class="text-white/70 text-sm font-light">${collab.desc}</p>
        `;
        elements.collabContainer.appendChild(div);
    });


    siteData.features.forEach(feature => {
        const div = document.createElement('div');
        div.className = 'text-center p-6 hover:bg-white hover:shadow-lg transition-all duration-300 rounded-sm feature-card opacity-0';
        div.innerHTML = `
            <div class="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center mx-auto mb-6 text-burgundy">
                <i data-lucide="${feature.icon}"></i>
            </div>
            <h3 class="serif text-xl text-charcoal mb-3">${feature.title}</h3>
            <p class="text-sm text-charcoal/60 leading-relaxed font-light">${feature.text}</p>
        `;
        elements.featuresGrid.appendChild(div);
    });


    elements.contactEmail.textContent = siteData.contact.email;
    elements.contactEmail.href = `mailto:${siteData.contact.email}`;
    elements.contactPhone.textContent = siteData.contact.phone;
    elements.contactAddress.textContent = siteData.contact.address;


    lucide.createIcons();
}


function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);


    const tl = gsap.timeline();
    
    tl.to(elements.heroImage, { opacity: 1, duration: 1.5, ease: "power2.out" })
      .to(elements.heroSubtitle, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=1")
      .to(elements.heroTitle, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.6")
      .to(elements.heroCta, { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6");


    gsap.to("#hero-image", {
        scrollTrigger: {
            trigger: "header",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 100,
        scale: 1.1
    });


    gsap.from(".reveal-img-wrapper", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 70%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(".reveal-text-block", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 70%",
            toggleActions: "play none none reverse"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power2.out"
    });


    gsap.to(".project-card", {
        scrollTrigger: {
            trigger: "#projects-grid",
            start: "top 80%"
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });


    gsap.to(".feature-card", {
        scrollTrigger: {
            trigger: "#features-grid",
            start: "top 85%"
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
    });
}


document.addEventListener('DOMContentLoaded', () => {
    initContent();

    setTimeout(initAnimations, 100);
});
