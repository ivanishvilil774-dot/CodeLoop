document.addEventListener('DOMContentLoaded', () => {
    // === USER SETUP ===
    const username = localStorage.getItem('username') || 'CodeLoop User';
    const profileImg = localStorage.getItem('profileImage') || 'imgs/deefault-removebg-preview.png';

    document.getElementById('header-username').textContent = username;
    document.getElementById('header-profile-img').src = profileImg;
    document.getElementById('create-post-profile').src = profileImg;

    // === MOBILE MENU ===
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const searchContainer = document.getElementById('searchContainer');

    mobileMenuBtn.addEventListener('click', () => searchContainer.classList.toggle('active'));
    document.addEventListener('click', e => {
        if (window.innerWidth <= 768 &&
            !searchContainer.contains(e.target) &&
            !mobileMenuBtn.contains(e.target)) {
            searchContainer.classList.remove('active');
        }
    });

    // === SEARCH FRIENDS ===
    const searchInput = document.getElementById('searchInput');
    const users = document.querySelectorAll('#userList li');

    searchInput.addEventListener('input', () => {
        const term = searchInput.value.toLowerCase();
        users.forEach(user => {
            const name = user.querySelector('span').textContent.toLowerCase();
            user.style.display = name.includes(term) ? 'flex' : 'none';
        });
    });

    // === LIKE HANDLER ===
    function toggleLike(btn) {
        const countEl = btn.nextElementSibling;
        let count = parseInt(countEl.textContent);
        const liked = btn.classList.toggle('liked');
        countEl.textContent = `${liked ? ++count : --count} likes`;
    }

    // === COMMENT HANDLER ===
    function addComment(btn) {
        const input = btn.previousElementSibling;
        const text = input.value.trim();
        if (!text) return;

        const section = btn.parentElement.previousElementSibling;
        const newComment = document.createElement('div');
        newComment.className = 'comentss';
        newComment.innerHTML = `
            <div class="coment-user">
                <img src="${profileImg}" class="userimgs">
                <p class="usersnamwe">${username}</p>
            </div>
            <div class="coment-text">${text}</div>
        `;
        section.appendChild(newComment);
        input.value = '';

        const count = btn.closest('.post').querySelector('.coments p');
        count.textContent = `${parseInt(count.textContent) + 1} comments`;
        section.scrollTop = section.scrollHeight;
    }

    // === POST CREATION ===
    const postInput = document.getElementById('post-input');
    const submitBtn = document.getElementById('submit-post-btn');
    const postsContainer = document.querySelector('.pictures-container');

    function createPost(text) {
        const post = document.createElement('div');
        post.className = 'post';
        post.innerHTML = `
            <div class="post-header">
                <img src="${profileImg}" class="post-profile">
                <div class="post-user-info">
                    <p class="post-username">${username}</p>
                    <span class="post-time">Just now</span>
                </div>
            </div>
            <div class="post-content"><p>${text}</p></div>
            <div class="post-footer">
                <div class="likes">
                    <i class="fa-solid fa-heart likefunction"></i>
                    <p class="numberoflikes">0 likes</p>
                </div>
                <div class="coments">
                    <i class="fa-solid fa-comment"></i>
                    <p>0 comments</p>
                </div>
            </div>
            <div class="coment-sectins"></div>
            <div class="comment-input-container">
                <input type="text" class="comment-input" placeholder="Add a comment...">
                <button class="comment-btn">Post</button>
            </div>
        `;
        postsContainer.insertBefore(post, postsContainer.children[1]);
        attachPostEvents(post);
    }

    // === ATTACH POST EVENTS ===
    function attachPostEvents(post) {
        post.querySelector('.likefunction').addEventListener('click', e => toggleLike(e.target));
        const btn = post.querySelector('.comment-btn');
        const input = post.querySelector('.comment-input');
        btn.addEventListener('click', () => addComment(btn));
        input.addEventListener('keypress', e => e.key === 'Enter' && addComment(btn));
    }

    // === INITIALIZE EXISTING POSTS ===
    document.querySelectorAll('.post').forEach(attachPostEvents);

    // === POST INPUT ===
    submitBtn.addEventListener('click', () => {
        const text = postInput.value.trim();
        if (text) createPost(text);
        postInput.value = '';
    });
    postInput.addEventListener('keypress', e => e.key === 'Enter' && submitBtn.click());
});
