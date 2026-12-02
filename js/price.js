function toggleDetails(id, button) {
    const content = document.getElementById(id);
    const isOpen = content.classList.toggle('open');

    if (button) {
        button.classList.toggle('is-pressed', isOpen);
        button.setAttribute('aria-expanded', String(isOpen));
    }
}

document.querySelectorAll('[data-toggle-details]').forEach(function (button) {
    button.addEventListener('click', function () {
        toggleDetails(button.dataset.toggleDetails, button);
    });
});
