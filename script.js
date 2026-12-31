
"use strict";

// ==================================================
// 1. KNOWLEDGE BASE
// Edit the answers here.
// k = keywords, p = priority, a = answer.
// ==================================================

const KB = [
    {
        k: [
            "phone",
            "mobile number",
            "address",
            "cgpa",
            "marks",
            "salary",
            "password",
            "age"
        ],
        p: 9,
        a: "I don't share that information. You can contact Ishika by email or LinkedIn."
    },
    {
        k: [
            "certificate",
            "certificates",
            "certification",
            "certifications",
            "workshop",
            "workshops",
            "bootcamp",
            "qiskit",
            "cloud"
        ],
        p: 4,
        a: "Her certificates cover two internships, Smart India Hackathon 2025, OpenEnv Round 1, an AICTE IDE Bootcamp, a GDG cloud workshop, Qiskit Fall Fest 2024 and courses in data analytics, data visualization and Tableau. See the Experience and Achievements sections."
    },
    {
        k: [
            "eventra",
            "event registration"
        ],
        p: 5,
        a: "Eventra is Ishika's college mini project: an event registration portal using Java Servlets, JSP, JDBC and MySQL."
    },
    {
        k: [
            "heart"
        ],
        p: 5,
        a: "Heart Disease Prediction uses an SVM model with a Streamlit interface to estimate risk from input features. It is a learning project, not a medical tool."
    },
    {
        k: [
            "servesphere",
            "serve sphere",
            "ngo"
        ],
        p: 5,
        a: "ServeSphere is a community-support platform concept connecting NGOs, volunteers and donors."
    },
    {
        k: [
            "shopsmart",
            "shop smart",
            "price comparison"
        ],
        p: 5,
        a: "ShopSmart is a responsive product price comparison website built with HTML, CSS and JavaScript."
    },
    {
        k: [
            "warehouse",
            "sql server project"
        ],
        p: 5,
        a: "The SQL Data Warehouse project covers ETL, data modelling and analytics in SQL Server."
    },
    {
        k: [
            "machine learning project",
            "ml project",
            "machine learning projects",
            "ml projects"
        ],
        p: 4,
        a: "Her machine learning work includes Heart Disease Prediction (SVM and Streamlit)."
    },
    {
        k: [
            "intern",
            "internship",
            "internships",
            "experience",
            "gadget dash",
            "dataspy"
        ],
        p: 3,
        a: "IT Intern at Gadget Dash (Jul–Sep 2026): an Employee Task Management System. Data Science Intern at Dataspy Technologies (Jun–Jul 2025): Excel, Power BI and introductory NLP."
    },
    {
        k: [
            "hackathon",
            "hackathons",
            "achievement",
            "achievements",
            "activities",
            "sih",
            "aws",
            "openenv"
        ],
        p: 3,
        a: "She was a finalist at Smart India Hackathon 2025 and the Meta PyTorch OpenEnv Hackathon, and is involved in the AWS Student Builder Group at ZCOER."
    },
    {
        k: [
            "github",
            "repository",
            "code"
        ],
        p: 3,
        a: "GitHub: https://github.com/ishikadharpure0523-ship-it"
    },
    {
        k: [
            "linkedin"
        ],
        p: 3,
        a: "LinkedIn: https://www.linkedin.com/in/ishika-dharpure-4a2118333"
    },
    {
        k: [
            "contact",
            "email",
            "reach",
            "hire"
        ],
        p: 3,
        a: "Email ishikadharpure23@gmail.com or connect on LinkedIn (see the Contact section)."
    },
    {
        k: [
            "machine learning",
            "ml",
            "ai",
            "artificial intelligence"
        ],
        p: 2,
        a: "Yes, she is actively learning machine learning and AI, and has applied an SVM model in her heart disease project."
    },
    {
        k: [
            "skill",
            "skills",
            "programming",
            "language",
            "languages",
            "python",
            "java",
            "technologies"
        ],
        p: 2,
        a: "Programming: Python, Java, C++. Web: HTML, CSS, JavaScript, Flask, Servlets, JSP. Data: MySQL, SQL Server, Pandas, Power BI, NLP."
    },
    {
        k: [
            "study",
            "studying",
            "education",
            "college",
            "degree",
            "course",
            "year"
        ],
        p: 2,
        a: "She is a third-year B.Tech IT student (2024–2028) at Zeal College of Engineering and Research, Pune."
    },
    {
        k: [
            "project",
            "projects",
            "built"
        ],
        p: 1,
        a: "Her projects: Eventra, Heart Disease Prediction, ServeSphere, ShopSmart and a SQL Data Warehouse. Ask about any one."
    },
    {
        k: [
            "who",
            "about",
            "introduce",
            "ishika",
            "hello",
            "hi"
        ],
        p: 0,
        a: "Ishika Dharpure is a third-year IT student interested in machine learning, AI and software development."
    }
];

const FALLBACK =
    "I'm not sure about that detail yet. You can explore Ishika's Projects or Experience sections, or connect with her on LinkedIn.";


// ==================================================
// 2. MESSAGE LOGIC
// Replace getReply() later to use an AI backend.
// ==================================================

function getReply(text) {
    const t =
        " " +
        text.toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim() +
        " ";

    const hit = KB
        .filter(entry =>
            entry.k.some(keyword =>
                t.includes(" " + keyword + " ")
            )
        )
        .sort((a, b) => b.p - a.p)[0];

    return hit ? hit.a : FALLBACK;
}


// ==================================================
// 3. HELPER FUNCTIONS
// ==================================================

const $ = id => document.getElementById(id);


function addMessage(text, who) {
    const p = document.createElement("p");

    p.className = "msg " + who;
    p.textContent = text;

    $("log").append(p);
    $("log").scrollTop = $("log").scrollHeight;

    return p;
}


function ask(text) {
    text = text.trim();

    if (!text) {
        addMessage("Please type a question first.", "bot");
        return;
    }

    addMessage(text, "user");

    const wait = addMessage("Typing…", "bot");

    setTimeout(() => {
        wait.textContent = getReply(text);
        $("log").scrollTop = $("log").scrollHeight;
    }, 450);
}


// ==================================================
// 4. CHATBOT INTERFACE
// ==================================================

function toggle(open) {
    $("chat").hidden = !open;

    $("launch").setAttribute("aria-expanded", open);

    (open ? $("q") : $("launch")).focus();
}


// Initial welcome message
addMessage(
    "Hi! I'm Ishika's portfolio assistant. Ask me about her skills, projects, internships, education and achievements.",
    "bot"
);


// Suggested questions
[
    "Who is Ishika?",
    "What are her technical skills?",
    "What machine learning projects has she worked on?",
    "Tell me about Eventra.",
    "What internships has she completed?",
    "What hackathons has she participated in?",
    "Where can I find her GitHub?",
    "How can I contact her?"
].forEach(question => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = question;
    button.onclick = () => ask(question);

    $("chips").append(button);
});


// Chatbot event listeners
$("launch").onclick = () => {
    toggle($("chat").hidden);
};

$("close").onclick = () => {
    toggle(false);
};

$("form").onsubmit = event => {
    event.preventDefault();

    ask($("q").value);
    $("q").value = "";
};


// Close the chatbot with the Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !$("chat").hidden) {
        toggle(false);
    }
});


// ==================================================
// 5. MOBILE NAVIGATION
// ==================================================

const menu = $("menu");
const nav = $("nav");

menu.onclick = () => {
    const isOpen = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", isOpen);
};


nav.onclick = event => {
    if (event.target.tagName === "A") {
        nav.classList.remove("open");

        menu.setAttribute("aria-expanded", false);
    }
};


// ==================================================
// 6. AUTOMATIC COPYRIGHT YEAR
// ==================================================

$("year").textContent = new Date().getFullYear();


// ==================================================
// 7. SCROLL REVEAL AND ACTIVE NAVIGATION
// ==================================================

if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");

    // Reveal elements when they enter the viewport
    const reveal = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    document.querySelectorAll(".reveal").forEach(element => {
        reveal.observe(element);
    });


    // Highlight the navigation link for the visible section
    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                nav.querySelectorAll("a").forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.hash === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-40% 0px -55% 0px"
    });

    document.querySelectorAll("main section").forEach(section => {
        spy.observe(section);
    });
}


// ==================================================
// 8. CERTIFICATE VIEWER
// Discourages saving, but cannot fully prevent it.
// ==================================================

document.querySelectorAll(".cert").forEach(button => {
    button.onclick = () => {
        $("vimg").src =
            "assets/certificates/" +
            button.dataset.cert +
            ".jpg";

        $("vimg").alt =
            button.closest("li").querySelector("h3")?.textContent ||
            button.closest("li").firstChild.textContent ||
            "Certificate";

        $("viewer").showModal();
    };
});


// Close the certificate viewer
$("vclose").onclick = () => {
    $("viewer").close();
};


// Disable the context menu inside the certificate viewer
$("viewer").oncontextmenu = event => {
    event.preventDefault();
};
