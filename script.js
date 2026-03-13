// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom rudimentary text splitting for hero title
const heroTitle = document.querySelector('.hero-title');
if(heroTitle) {
    const text = heroTitle.innerHTML;
    // Split by <br> first
    const lines = text.split('<br>');
    let newHTML = '';
    lines.forEach((line, index) => {
        let chars = line.split('');
        chars.forEach(char => {
            if(char === ' ') newHTML += '&nbsp;';
            else newHTML += `<span class="char">${char}</span>`;
        });
        if(index < lines.length - 1) newHTML += '<br>';
    });
    heroTitle.innerHTML = newHTML;
}

// Master Timeline
const masterTl = gsap.timeline();

// 1. Preloader Animation
masterTl.to(".loader-progress", {
    width: "100%",
    duration: 1.5,
    ease: "power2.inOut"
})
.to(".loader-text", {
    opacity: 0,
    y: -50,
    duration: 0.5,
    ease: "power2.in"
}, "-=0.2")
.to(".loader", {
    yPercent: -100,
    duration: 1.2,
    ease: "expo.inOut"
})
// 2. Hero Animation Entry
.from(".header", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
}, "-=0.8")
.fromTo(".hero-title .char", {
    y: "110%",
    rotation: 10
}, {
    y: "0%",
    rotation: 0,
    duration: 1.5,
    stagger: 0.05,
    ease: "expo.out"
}, "-=1.2")
.to(".hero-subtitle", {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power4.out"
}, "-=1");

// 3. Scroll Parallax for Hero Video
gsap.to(".video-container", {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// 4. Reveal Text on Scroll
const revealElements = document.querySelectorAll('.reveal-text');
revealElements.forEach(el => {
    gsap.to(el, {
        opacity: 1,
        y: 0,
        skewY: 0,
        scale: 1,
        duration: 1.8,
        ease: "power4.out",
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });
});

// 5. Horizontal Scroll for Gallery
const galleryWrapper = document.querySelector('.gallery-wrapper');
if (galleryWrapper && window.innerWidth > 1024) { // Only do horizontal scroll on larger screens
    const galleryItems = gsap.utils.toArray('.gallery-item');
    
    // Calculate total width to scroll based on children and window
    const totalWidth = galleryWrapper.scrollWidth - window.innerWidth;

    let scrollTween = gsap.to(galleryItems, {
        xPercent: -100 * (galleryItems.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: ".gallery-container",
            pin: true,
            scrub: 1,
            end: () => "+=" + galleryWrapper.scrollWidth
        }
    });

    // Parallax effect on images within gallery items
    galleryItems.forEach(item => {
        const image = item.querySelector('.gallery-image');
        gsap.to(image, { 
            backgroundPosition: "100% 50%",
            ease: "none",
            scrollTrigger: {
                trigger: ".gallery-container",
                start: "top top",
                end: () => "+=" + galleryWrapper.scrollWidth,
                scrub: true,
                containerAnimation: scrollTween
            }
        });
    });
}
