// Portfolio interactions

document.addEventListener('DOMContentLoaded', function() {

    // 1. Photo upload - click on photo frame
    const photoBox = document.getElementById('photoBox');
    if (photoBox) {
        photoBox.addEventListener('click', function() {
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/jpeg,image/png,image/jpg';
            fileInput.onchange = function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(ev) {
                        photoBox.innerHTML = '';
                        const img = document.createElement('img');
                        img.src = ev.target.result;
                        img.style.width = '100%';
                        img.style.height = '100%';
                        img.style.objectFit = 'cover';
                        img.style.borderRadius = '50%';
                        photoBox.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            };
            fileInput.click();
        });
    }

    // 2. Resume URL sync from top block to form field
    const resumeDisplay = document.getElementById('resumeUrl');
    const formResumeUrl = document.getElementById('formResumeUrl');
    if (resumeDisplay && formResumeUrl) {
        formResumeUrl.value = resumeDisplay.value;
    }

    // 3. Download resume link
    const downloadBtn = document.getElementById('downloadResume');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Resume download: john-carter-resume.pdf (demo)');
        });
    }

    // 4. Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName');
            const email = document.getElementById('contactEmail');
            const resumeUrl = document.getElementById('formResumeUrl');
            const message = document.getElementById('contactMessage');
            
            if (!resumeUrl.value.trim()) {
                alert('⚠️ Please enter your resume URL (required by Lab Sheet).');
                return;
            }
            
            alert(`✅ Message sent!\n\nName: ${name.value}\nEmail: ${email.value}\nResume URL: ${resumeUrl.value}\n\nThank you for reaching out!`);
            
            contactForm.reset();
            // Restore resume URL after reset
            if (resumeDisplay && formResumeUrl) {
                formResumeUrl.value = resumeDisplay.value;
            }
        });
    }

    console.log('Portfolio ready ✅');
});