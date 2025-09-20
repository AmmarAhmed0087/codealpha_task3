// script.js
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const form = document.querySelector('.form');
    const galleries = document.querySelectorAll('.gallery');

    // prevent form submit refresh
    form.addEventListener('submit', (e) => {
        e.preventDefault();
    });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const tokens = searchTerm.split(/\s+/); // split search words

        galleries.forEach(gallery => {
            let hasVisibleImage = false; // check if gallery has matching images

            const images = gallery.querySelectorAll('.pic');
            images.forEach(img => {
                const keywords = img.getAttribute('data-keyword')?.toLowerCase() || "";

                // ✅ match if ANY word matches (OR logic)
                const match = tokens.some(token => keywords.includes(token));

                if (searchTerm === "" || match) {
                    img.style.display = "inline-block"; 
                    hasVisibleImage = true;
                } else {
                    img.style.display = "none"; 
                }
            });

            // hide whole gallery if no matching images
            gallery.style.display = hasVisibleImage ? "block" : "none";
        });
    });
});
