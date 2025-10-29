document.addEventListener('DOMContentLoaded', function() {
        // Get user data from localStorage
        const username = localStorage.getItem('username') || 'CodeLoop User';
        const email = localStorage.getItem('email') || 'codeloopuser@example.com';
        
        // Update profile information
        document.getElementById('profile-name').textContent = username;
        document.getElementById('profile-username').textContent = '@' + username.toLowerCase().replace(/\s+/g, '');
        document.getElementById('header-username').textContent = username;
        
        // Update all username instances in posts and comments
        document.querySelectorAll('.post-username').forEach(el => {
            el.textContent = username;
        });
        
        document.querySelectorAll('.usersnamwe').forEach(el => {
            el.textContent = username;
        });
        
        // Image upload functionality
        const changeImgBtn = document.getElementById('change-img-btn');
        const imageUpload = document.getElementById('image-upload');
        const profileImg = document.getElementById('profile-img');
        const headerProfileImg = document.getElementById('header-profile-img');
        
        changeImgBtn.addEventListener('click', function() {
            imageUpload.click();
        });
        
        imageUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const newImageSrc = event.target.result;
                    
                    // Update profile image
                    profileImg.src = newImageSrc;
                    
                    // Update header profile image
                    headerProfileImg.src = newImageSrc;
                    
                    // Update all post profile images
                    document.querySelectorAll('.post-profile').forEach(img => {
                        img.src = newImageSrc;
                    });
                    
                    // Update all comment profile images
                    document.querySelectorAll('.userimgs').forEach(img => {
                        img.src = newImageSrc;
                    });
                    
                    // Save to localStorage
                    localStorage.setItem('profileImage', newImageSrc);
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Load saved profile image if exists
        const savedProfileImage = localStorage.getItem('profileImage');
        if (savedProfileImage) {
            profileImg.src = savedProfileImage;
            headerProfileImg.src = savedProfileImage;
            document.querySelectorAll('.post-profile').forEach(img => {
                img.src = savedProfileImage;
            });
            document.querySelectorAll('.userimgs').forEach(img => {
                img.src = savedProfileImage;
            });
        }
        
        // Edit profile form functionality
        const editForm = document.getElementById('edit-profile-form');
        const displayNameInput = document.getElementById('display-name');
        const usernameInput = document.getElementById('username');
        const bioInput = document.getElementById('bio');
        
        // Load saved data if exists
        const savedDisplayName = localStorage.getItem('displayName');
        const savedUsername = localStorage.getItem('username');
        const savedBio = localStorage.getItem('bio');
        
        if (savedDisplayName) displayNameInput.value = savedDisplayName;
        if (savedUsername) usernameInput.value = savedUsername;
        if (savedBio) bioInput.value = savedBio;
        
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newDisplayName = displayNameInput.value.trim() || username;
            const newUsername = usernameInput.value.trim() || username;
            const newBio = bioInput.value.trim();
            
            // Update profile information
            document.getElementById('profile-name').textContent = newDisplayName;
            document.getElementById('profile-username').textContent = '@' + newUsername.toLowerCase().replace(/\s+/g, '');
            document.getElementById('header-username').textContent = newDisplayName;
            
            // Update all username instances
            document.querySelectorAll('.post-username').forEach(el => {
                el.textContent = newDisplayName;
            });
            
            document.querySelectorAll('.usersnamwe').forEach(el => {
                el.textContent = newDisplayName;
            });
            
            // Save to localStorage
            localStorage.setItem('displayName', newDisplayName);
            localStorage.setItem('username', newUsername);
            localStorage.setItem('bio', newBio);
            
            alert('Profile updated successfully!');
        });
        
        // Mobile menu functionality
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navContainer = document.querySelector('.nav-conteiner');
        
        mobileMenuBtn.addEventListener('click', function() {
            navContainer.classList.toggle('active');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768) {
                if (!navContainer.contains(event.target) && 
                    !mobileMenuBtn.contains(event.target) && 
                    navContainer.classList.contains('active')) {
                    navContainer.classList.remove('active');
                }
            }
        });
        
        // Like functionality
        const likeButtons = document.querySelectorAll('.likefunction');
        likeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const likeCount = this.nextElementSibling;
                const currentLikes = parseInt(likeCount.textContent);
                
                if (this.classList.contains('liked')) {
                    this.classList.remove('liked');
                    likeCount.textContent = (currentLikes - 1) + ' likes';
                } else {
                    this.classList.add('liked');
                    likeCount.textContent = (currentLikes + 1) + ' likes';
                }
            });
        });
        
        // Comment functionality
        const commentButtons = document.querySelectorAll('.comment-btn');
        commentButtons.forEach(button => {
            button.addEventListener('click', function() {
                const commentInput = this.previousElementSibling;
                const commentText = commentInput.value.trim();
                
                if (commentText) {
                    const commentSection = this.parentElement.previousElementSibling;
                    const newComment = document.createElement('div');
                    newComment.className = 'comentss own-comment';
                    
                    // Get current user info
                    const currentUserImg = document.getElementById('profile-img').src;
                    const currentUserName = document.getElementById('profile-name').textContent;
                    
                    newComment.innerHTML = `
                        <div class="coment-user">
                            <img src="${currentUserImg}" alt="User" class="userimgs">
                            <p class="usersnamwe">${currentUserName}</p>
                        </div>
                        <div class="coment-text">
                            ${commentText}
                        </div>
                    `;
                    
                    commentSection.appendChild(newComment);
                    commentInput.value = '';
                    
                    // Update comment count
                    const commentCount = this.closest('.post').querySelector('.coments p');
                    const currentComments = parseInt(commentCount.textContent);
                    commentCount.textContent = (currentComments + 1) + ' comments';
                    
                    // Scroll to the new comment
                    commentSection.scrollTop = commentSection.scrollHeight;
                }
            });
        });
        
        // Allow pressing Enter to submit comments
        const commentInputs = document.querySelectorAll('.comment-input');
        commentInputs.forEach(input => {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    this.nextElementSibling.click();
                }
            });
        });
    });

        const logoutBTN = document.querySelectorAll(".fa-right-from-bracket");

        logoutBTN.forEach(btn => {
            btn.addEventListener("click", () => {
                window.location.href = 'index.html';
            });
        });