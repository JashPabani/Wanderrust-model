
// ==========================================
// PUBLIC/JS/SCRIPT.JS - Enhanced JavaScript
// ==========================================

// Form Validation
(() => {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }
            form.classList.add('was-validated')
        }, false)
    })
})()

// Image Upload & Preview
const imageInput = document.getElementById('image');
const uploadContainer = document.getElementById('uploadContainer');
const imagePreview = document.getElementById('imagePreview');

if (imageInput && uploadContainer) {
    // Click to upload
    uploadContainer.addEventListener('click', () => {
        imageInput.click();
    });
    
    // File input change
    imageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            previewImage(file);
        }
    });
    
    // Drag and drop
    uploadContainer.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadContainer.classList.add('dragover');
    });
    
    uploadContainer.addEventListener('dragleave', () => {
        uploadContainer.classList.remove('dragover');
    });
    
    uploadContainer.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadContainer.classList.remove('dragover');
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            imageInput.files = e.dataTransfer.files;
            previewImage(file);
        }
    });
}

function previewImage(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        if (imagePreview) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadContainer.style.display = 'none';
        }
    }
    reader.readAsDataURL(file);
}

// Star Rating System
const ratingRange = document.getElementById('rating');
const starContainer = document.getElementById('starRating');

if (ratingRange && starContainer) {
    const stars = starContainer.querySelectorAll('.star');
    
    ratingRange.addEventListener('input', function() {
        updateStars(this.value);
    });
    
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = index + 1;
            ratingRange.value = rating;
            updateStars(rating);
        });
        
        star.addEventListener('mouseenter', function() {
            updateStars(index + 1);
        });
    });
    
    starContainer.addEventListener('mouseleave', function() {
        updateStars(ratingRange.value);
    });
}

function updateStars(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Auto-hide flash messages
setTimeout(() => {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        alert.style.opacity = '0';
        alert.style.transition = 'opacity 0.5s ease';
        setTimeout(() => alert.remove(), 500);
    });
}, 5000);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Delete confirmation
document.querySelectorAll('form[action*="delete"]').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!confirm('Are you sure you want to delete this?')) {
            e.preventDefault();
        }
    });
});
