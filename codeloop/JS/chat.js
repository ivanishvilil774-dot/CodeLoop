document.addEventListener('DOMContentLoaded', () => {
    // === ELEMENTS ===
    const usernameEl = document.getElementById('header-username');
    const profileImgEl = document.getElementById('header-profile-img');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const searchContainer = document.getElementById('searchContainer');
    const searchInput = document.getElementById('searchInput');
    const userList = document.getElementById('userList');
    const chatBox = document.getElementById('chat-box');
    const mesigHeaderImg = document.querySelector('.mesig-header img');
    const mesigHeaderName = document.querySelector('.mesig-header h1');
    const questonsDiv = document.querySelector('.questons');
    const deleteBtns = document.querySelectorAll('.dilitchat');

    // === USER INFO ===
    usernameEl && (usernameEl.textContent = localStorage.getItem('username') || 'CodeLoop User');
    profileImgEl && (profileImgEl.src = localStorage.getItem('profileImage') || 'imgs/deefault-removebg-preview.png');

    // === MOBILE MENU ===
    if (mobileMenuBtn && searchContainer) {
        mobileMenuBtn.addEventListener('click', () => searchContainer.classList.toggle('active'));
        document.addEventListener('click', e => {
            if (
                window.innerWidth <= 768 &&
                !searchContainer.contains(e.target) &&
                !mobileMenuBtn.contains(e.target)
            ) searchContainer.classList.remove('active');
        });
    }

    // === SEARCH FILTER ===
    if (searchInput && userList) {
        searchInput.addEventListener('input', () => {
            const term = searchInput.value.toLowerCase();
            userList.querySelectorAll('li').forEach(user => {
                const name = user.querySelector('span')?.textContent.toLowerCase() || '';
                user.style.display = name.includes(term) ? 'flex' : 'none';
            });
        });
    }

    // === AI PROFILES ===
    const aiProfiles = {
        "LUK-AI": {
            img: "imgs/LUKA-AI.png",
            intro: "Hello, I’m <b>Luk-AI</b> — creator of <b>CODELOOP</b>.",
            questions: {
                q1: "What inspired you to create CODELOOP?",
                q2: "Any tips for beginners learning to code?",
                q3: "What’s your dream project to build?",
                q4: "What kind of projects are you working on now?",
                q5: "Who or what motivates you to keep coding?",
                q6: "What’s your favorite programming language?"
            },
            answers: {
                q1: "I wanted to make coding exciting — mixing logic, design, and creativity all in one platform.",
                q2: "Start small, practice daily, and experiment! Every error teaches you something new.",
                q3: "One of my dreams was to build something like CODELOOP and here we are!",
                q4: "Currently expanding CODELOOP — making it more interactive and futuristic.",
                q5: "People who never stop learning. Their curiosity drives me every single day.",
                q6: "I mostly use JavaScript — it powers the web and lets me bring ideas to life."
            }
        },
        "Brooklynn": {
            img: "imgs/Brooklynn.png",
            intro: "Hi! I’m Brooklynn — I love teaching coding creatively!",
            questions: {
                q1: "What’s your favorite coding project?",
                q2: "How do you stay motivated?",
                q3: "Any advice for coding beginners?",
                q4: "Can you help me fix my code?"
            },
            answers: {
                q1: "Building interactive games is my favorite!",
                q2: "Seeing others learn inspires me every day.",
                q3: "Don’t be afraid to break things; that’s how you learn!",
                q4: "Sorry, I don’t know how. Creator does not know that much 😆"
            }
        },
        "Jessica": {
            img: "imgs/Jessica.png",
            intro: "Hey there! I’m <b>Jessica</b> — I help coders think like designers.",
            questions: {
                q1: "What’s your approach to web design?",
                q2: "How can beginners improve their UI skills?",
                q3: "Do you prefer coding or designing?",
                q4: "What’s your favorite design tool?",
                q5: "What advice would you give to creative developers?"
            },
            answers: {
                q1: "I focus on user experience first — good design feels natural before it looks good.",
                q2: "Study real websites! Recreate simple layouts and slowly add your own style.",
                q3: "Both! Coding gives logic to creativity, and design gives beauty to logic.",
                q4: "I love Figma — it’s clean, collaborative, and perfect for experimenting.",
                q5: "Never settle for your first idea. Iterate, improve, and keep learning from feedback!"
            }
        },
        "Jameson": {
            img: "imgs/Jameson.png",
            intro: "Hey! I'm <b>Jameson</b> — your go-to buddy for game development and creative coding projects! 🎮",
            questions: {
                q1: "What got you into game development?",
                q2: "What's your favorite game you've created?",
                q3: "Any tips for starting with game dev?",
                q4: "What tools do you use for game development?",
                q5: "How do you come up with game ideas?",
                q6: "What's the most fun part of making games?"
            },
            answers: {
                q1: "I've always loved games and wanted to create my own magical worlds for others to explore!",
                q2: "A simple space shooter that taught me everything about game loops and collision detection!",
                q3: "Start super small! Pong or a simple platformer are perfect first projects!",
                q4: "I love Unity for 3D games and JavaScript with HTML5 canvas for web games!",
                q5: "I look at everyday things and think 'what if this was a game?' - turns everything into inspiration!",
                q6: "Seeing someone play my game and actually have fun - that's the best feeling ever! 😊"
            }
        },
        "Eden": {
            img: "imgs/Eden.png",
            intro: "Hi there! I'm <b>Eden</b> — I'm passionate about making beautiful, user-friendly designs! 🎨",
            questions: {
                q1: "What do you love about design?",
                q2: "How do you get design inspiration?",
                q3: "What makes a design truly great?",
                q4: "Any tips for better color choices?",
                q5: "How important is typography?",
                q6: "What's your favorite design tool?"
            },
            answers: {
                q1: "I love creating experiences that feel intuitive and bring joy to people using them!",
                q2: "Nature, art museums, and even everyday objects can spark amazing design ideas!",
                q3: "When it's both beautiful AND easy to use - that's the sweet spot!",
                q4: "Start with 2-3 main colors and use shades of them. Less is often more!",
                q5: "Super important! Good typography can make or break a design's personality.",
                q6: "Figma is my favorite - it's like digital playdough for designers! ✨"
            }
        },
        "Sadie": {
            img: "imgs/Sadie.png",
            intro: "Hello! I'm <b>Sadie</b> — I specialize in mobile apps and making tech accessible to everyone! 📱",
            questions: {
                q1: "Why do you love mobile development?",
                q2: "What makes a great mobile app?",
                q3: "Any advice for app beginners?",
                q4: "How do you test your apps?",
                q5: "What's your favorite app you've made?",
                q6: "iOS or Android development?"
            },
            answers: {
                q1: "I love that apps can help people anywhere, anytime - right from their pocket!",
                q2: "Simplicity, speed, and solving a real problem for users!",
                q3: "Build something you'd use yourself - passion projects are the most fun!",
                q4: "I test on real devices and ask friends to try it - fresh eyes catch everything!",
                q5: "A habit-tracking app that actually helped me build good routines!",
                q6: "Both! Each has its strengths, but I started with Android and fell in love!"
            }
        },
        "Wyatt": {
            img: "imgs/Wyatt.png",
            intro: "Hey! I'm <b>Wyatt</b> — I'm all about robotics and bringing code into the physical world! 🤖",
            questions: {
                q1: "How did you get into robotics?",
                q2: "What's the coolest robot you've built?",
                q3: "Any advice for robotics beginners?",
                q4: "What programming language for robotics?",
                q5: "Hardest part about building robots?",
                q6: "Where do you see robotics going?"
            },
            answers: {
                q1: "I started with simple Arduino projects and got hooked on making things move!",
                q2: "A little line-following robot that actually worked - I was so proud!",
                q3: "Start with pre-made kits to learn basics, then modify them with your own ideas!",
                q4: "Python and C++ are robotics superstars - great communities and libraries!",
                q5: "When the code is perfect but the hardware has other plans - always double-check connections!",
                q6: "Everywhere! From helping in homes to exploring other planets - so exciting!"
            }
        },
        "Andrea": {
            img: "imgs/Andrea.png",
            intro: "Hi! I'm <b>Andrea</b> — I love data science and finding stories hidden in numbers! 📊",
            questions: {
                q1: "What's exciting about data science?",
                q2: "How do you start with data analysis?",
                q3: "Favorite data visualization?",
                q4: "What tools do you use most?",
                q5: "Any fun data projects?",
                q6: "Tips for data science beginners?"
            },
            answers: {
                q1: "It's like being a detective - you get to uncover hidden patterns and insights!",
                q2: "Start with clean data and ask simple questions - the story will reveal itself!",
                q3: "Heat maps! They make patterns pop out in such beautiful, intuitive ways!",
                q4: "Python with Pandas and Jupyter notebooks are my daily companions!",
                q5: "I analyzed pizza topping preferences - pepperoni wins every time! 🍕",
                q6: "Play with real datasets about things you care about - makes learning fun!"
            }
        },
        "Destiny": {
            img: "imgs/Destiny.png",
            intro: "Hello! I'm <b>Destiny</b> — I'm passionate about cybersecurity and keeping the digital world safe! 🔒",
            questions: {
                q1: "Why cybersecurity?",
                q2: "How do you stay safe online?",
                q3: "What's your security superpower?",
                q4: "Any password tips?",
                q5: "Most common security mistake?",
                q6: "How to start learning cybersecurity?"
            },
            answers: {
                q1: "I love the challenge of protecting people and their digital lives!",
                q2: "Strong unique passwords, 2FA, and being careful what you click!",
                q3: "Spotting phishing emails from a mile away - they're getting sneaky!",
                q4: "Use a passphrase instead of a password - longer is stronger and easier to remember!",
                q5: "Reusing passwords across sites - it's like using one key for every lock!",
                q6: "Start with basic networking knowledge and try capture-the-flag games - so fun!"
            }
        },
        "Katherine": {
            img: "imgs/Katherine.png",
            intro: "Hi! I'm <b>Katherine</b> — I specialize in AI ethics and making technology fair for everyone! ⚖️",
            questions: {
                q1: "Why is AI ethics important?",
                q2: "What makes AI biased?",
                q3: "How can we make AI fairer?",
                q4: "Favorite ethical AI project?",
                q5: "What worries you about AI?",
                q6: "How to learn about AI ethics?"
            },
            answers: {
                q1: "Because technology should help everyone equally and not reinforce inequalities!",
                q2: "Often it's the data we train it on - biased data leads to biased AI!",
                q3: "Diverse teams, transparent algorithms, and continuous testing for fairness!",
                q4: "A tool that detects bias in hiring algorithms - helping companies be fair!",
                q5: "When it's used without considering the human impact - we need to be careful!",
                q6: "Follow AI ethics researchers and join discussions - it affects us all!"
            }
        },
        "Kingston": {
            img: "imgs/Kingston.png",
            intro: "Hey! I'm <b>Kingston</b> — I love cloud computing and building scalable systems! ☁️",
            questions: {
                q1: "What's cool about cloud computing?",
                q2: "How to start with cloud services?",
                q3: "Favorite cloud platform?",
                q4: "Most useful cloud service?",
                q5: "Cloud cost-saving tips?",
                q6: "Future of cloud computing?"
            },
            answers: {
                q1: "You can build massive systems without buying any hardware - it's magic!",
                q2: "Start with free tiers and build a simple web app - hands-on learning is best!",
                q3: "AWS has everything, but I love how user-friendly DigitalOcean is too!",
                q4: "Serverless functions - they scale automatically and you only pay for what you use!",
                q5: "Set spending alerts and turn off unused instances - small habits save big!",
                q6: "More edge computing and AI integration - the cloud keeps getting smarter!"
            }
        },
        "Ryan": {
            img: "imgs/Ryan.png",
            intro: "What's up! I'm <b>Ryan</b> — I'm all about DevOps and making development workflows smooth! 🔄",
            questions: {
                q1: "What exactly is DevOps?",
                q2: "Why is automation important?",
                q3: "Favorite DevOps tool?",
                q4: "How to start with CI/CD?",
                q5: "Biggest DevOps benefit?",
                q6: "Most satisfying automation?"
            },
            answers: {
                q1: "It's about breaking down walls between development and operations teams!",
                q2: "It saves time, reduces errors, and lets developers focus on creating!",
                q3: "Docker for containers and GitHub Actions for automation - dream team!",
                q4: "Start with automatic testing on every git push - small steps lead to big wins!",
                q5: "Faster releases and happier teams - what's not to love?",
                q6: "Automating deployments so one click can update the whole system! 🚀"
            }
        },
        "Aidan": {
            img: "imgs/Aidan.png",
            intro: "Hi there! I'm <b>Aidan</b> — I specialize in IoT and connecting everyday objects to the internet! 🌐",
            questions: {
                q1: "What's exciting about IoT?",
                q2: "Easiest IoT project to start?",
                q3: "Favorite IoT device you've built?",
                q4: "Biggest IoT challenge?",
                q5: "IoT security concerns?",
                q6: "Future of smart devices?"
            },
            answers: {
                q1: "Making ordinary things smart and connected - it feels like wizardry!",
                q2: "A smart plant monitor that texts you when your plants need water!",
                q3: "A weather station that shares data with my whole neighborhood!",
                q4: "Making devices reliable and power-efficient - batteries don't last forever!",
                q5: "Security is huge! Always change default passwords and keep firmware updated!",
                q6: "Smarter homes, smarter cities, and devices that actually understand context!"
            }
        }
    };

    let currentAI = "LUK-AI";

    // === FUNCTIONS ===
    function addMessage(type, text) {
        if (!chatBox) return;
        const div = document.createElement('div');
        div.className = type;
        div.innerHTML = `<p>${text}</p>`;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;

        // Save chat to localStorage per AI
        const savedChat = JSON.parse(localStorage.getItem(currentAI)) || [];
        savedChat.push({ type, text });
        localStorage.setItem(currentAI, JSON.stringify(savedChat));
    }

    function loadAI(aiName) {
        const ai = aiProfiles[aiName];
        if (!ai) return;

        currentAI = aiName;
        if (mesigHeaderImg) mesigHeaderImg.src = ai.img;
        if (mesigHeaderName) mesigHeaderName.innerText = aiName;

        chatBox.innerHTML = `<div class="response"><p>${ai.intro}</p></div>`;
        questonsDiv.innerHTML = "";

        for (let qId in ai.questions) {
            const btn = document.createElement('button');
            btn.textContent = ai.questions[qId];
            btn.addEventListener('click', () => {
                addMessage('user-respons', ai.questions[qId]);
                addMessage('response', ai.answers[qId]);
            });
            questonsDiv.appendChild(btn);
        }
    }

    function loadSavedChat(aiName) {
        loadAI(aiName);
        const savedChat = JSON.parse(localStorage.getItem(aiName)) || [];
        savedChat.forEach(msg => addMessage(msg.type, msg.text));
    }

    function deleteChat(aiName = currentAI) {
        localStorage.removeItem(aiName);
        loadAI(aiName);
        addMessage('response', `Chat with ${aiName} has been deleted. Start a new conversation!`);
    }

    // === SIDEBAR CLICK ===
    if (userList) {
        userList.querySelectorAll('li').forEach(li => {
            li.addEventListener('click', () => {
                const aiName = li.querySelector('span')?.innerText;
                if (aiName) loadSavedChat(aiName);
            });
        });
    }

    // === DELETE CHAT BUTTON ===
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete chat with ${currentAI}?`)) {
                deleteChat(currentAI);
            }
        });
    });

    // === INITIAL LOAD ===
    loadSavedChat(currentAI);
});
