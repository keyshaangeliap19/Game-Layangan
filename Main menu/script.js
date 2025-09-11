function goBack() {
    // Kamu bisa ganti ini dengan URL atau fungsi untuk kembali ke game utama
    if (window.history.length > 1) {
        window.history.back();
    } else {
        // Atau redirect ke halaman game utama
        // window.location.href = 'index.html';
        alert('Wangsul dhateng kaca dolanan utami!');
    }
}

// Add some interactive elements
document.addEventListener('DOMContentLoaded', function() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            this.style.animation = 'popIn 0.3s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });

    // Add floating animation to kites
    function addRandomMovement() {
        const kites = document.querySelectorAll('.kite');
        kites.forEach(kite => {
            const randomY = Math.sin(Date.now() / 1000) * 20;
            kite.style.transform += ` translateY(${randomY}px)`;
        });
    }

    setInterval(addRandomMovement, 100);
});