// Function to transform movie name into a slug
function toSlug(name) {
    name = name.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // Remove accents
    const yearMatch = name.match(/\s*\((\d{4})\)$/); // Check for year in parentheses
    let slug = name;
    if (yearMatch) {
        slug = name.replace(/\s*\(\d{4}\)$/, '').trim(); // Remove year from main title
    }
    slug = slug.toLowerCase() // Convert to lowercase
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/[^\w\-]+/g, '') // Remove special characters
        .replace(/\-\-+/g, '-') // Replace multiple hyphens with one
        .replace(/^-+/, '') // Remove leading hyphens
        .replace(/-+$/, ''); // Remove trailing hyphens
    if (yearMatch) {
        slug += `-${yearMatch[1]}`; // Append year if provided
    }
    return slug;
}

// Form submission handler
document.getElementById('searchForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const errorDiv = document.getElementById('error');
    errorDiv.style.display = 'none';

    // Get movie inputs
    const movies = [
        document.getElementById('movie1').value.trim(),
        document.getElementById('movie2').value.trim(),
        document.getElementById('movie3').value.trim(),
        document.getElementById('movie4').value.trim()
    ];

    const slugs = [];
    for (const movie of movies) {
        if (movie) { // Skip empty inputs
            const slug = toSlug(movie);
            if (slug.length > 0) {
                slugs.push(slug);
            } else {
                errorDiv.textContent = 'One or more movie names are invalid. Please check your input.';
                errorDiv.style.display = 'block';
                return;
            }
        }
    }

    if (slugs.length === 0) {
        errorDiv.textContent = 'Please enter at least one movie name.';
        errorDiv.style.display = 'block';
        return;
    }

    // Show loading animation
    document.getElementById('loading').classList.add('active');

    // Construct search query and redirect
    const query = slugs.map(slug => `fan:${slug}`).join(' ');
    const searchUrl = `https://letterboxd.com/search/${encodeURIComponent(query)}`;
    
    // Short delay for the loading animation
    setTimeout(() => {
        window.location.href = searchUrl;
    }, 800);
});