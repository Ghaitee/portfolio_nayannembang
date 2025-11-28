window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.name').textContent = localStorage.getItem('name') || 'N/A';
    document.querySelector('.email').textContent = localStorage.getItem('email') || 'N/A';
    document.querySelector('.message').textContent = localStorage.getItem('message') || 'N/A';
});
