// Function to handle active navigation link on scroll
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Thoda upar se hi active ho jaaye
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            // Remove 'active' class from all links
            navLinks.forEach(links => {
                links.classList.remove('active');
            });
            // Add 'active' class to the corresponding link
            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        }
    });
};

// Yahan aap future mein aur JS code add kar sakte hain, jaise:
// - Form validation for the Contact section
// - Toggle menu button for mobile views (Hamburger Menu)
// - Animations using libraries like AOS or GSAP