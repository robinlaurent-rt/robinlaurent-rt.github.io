// Adapté de Start Bootstrap Resume (licence MIT)
// Ferme le menu mobile après un clic sur un lien
document.querySelectorAll('#navbarResponsive .nav-link').forEach(lien => {
    lien.addEventListener('click', () => {
        const bouton = document.querySelector('.navbar-toggler');
        if (window.getComputedStyle(bouton).display !== 'none') bouton.click();
    });
});
