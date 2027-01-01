
/* =================================
   RTL Design Projects
================================= */

const rtlProjects = [
    "Synchronous FIFO",
    "Round Robin Arbiter",
    "SPI Master",
    "Asynchronous FIFO",
    "UART Transceiver",
    "Sequential Divider",
    "AXI4-Lite Register Block",
    "I2C Master",
    "CORDIC Sincos",
    "Hamming ECC Codec"
];


/* =================================
   Design Verification Projects
================================= */

const verificationProjects = [
    "Constrained-Random FIFO Scoreboard",
    "UVM Verification of an APB4 Slave Register File",
    "UVM AXI4-Lite Register-Block Verification",
    "UVM UART Verification Environment",
    "UVM RAL (Register Abstraction Layer)",
    "UVM Packet-Router Verification",
    "UVM Round-Robin Arbiter Verification",
    "UVM Asynchronous FIFO (Clock-Domain-Crossing) Verification",
    "UVM ALU Verification with Functional Coverage",
    "UVM AXI4-Stream Skid-Buffer (Register-Slice) Verification"
];



/* =================================
   Navigation
================================= */

function showPage(page) {

    // Get all page elements
    const pages = [
        "homePage",
        "profilePage",
        "projectPage"
    ];

    // Hide all pages
    pages.forEach(id => {
        document.getElementById(id)
            .classList.add("hidden");
    });

    // Remove active navigation status
    document.getElementById("homeLink")
        .classList.remove("active");

    document.getElementById("profileLink")
        .classList.remove("active");


    // Display selected page
    if (page === "home") {

        document.getElementById("homePage")
            .classList.remove("hidden");

        document.getElementById("homeLink")
            .classList.add("active");

    }

    else if (page === "profile") {

        document.getElementById("profilePage")
            .classList.remove("hidden");

        document.getElementById("profileLink")
            .classList.add("active");

    }

}



/* =================================
   Open Project Category
================================= */

function openProject(name) {

    // Hide other pages
    document.getElementById("homePage")
        .classList.add("hidden");

    document.getElementById("profilePage")
        .classList.add("hidden");

    document.getElementById("projectPage")
        .classList.remove("hidden");


    // Update project heading
    document.getElementById("projectTitle")
        .textContent = name;


    // Get project list container
    const projectList =
        document.getElementById("projectList");

    // Clear previous projects
    projectList.innerHTML = "";


    // Select project category
    let projects = [];

    if (name === "RTL Design Projects") {
        projects = rtlProjects;
    }

    else if (name === "Design Verification Projects") {
        projects = verificationProjects;
    }


    // Display project placards
    if (projects.length > 0) {

        projects.forEach(project => {

            const card = document.createElement("div");

            card.className = "project-item";
            card.textContent = project;

            card.onclick = function () {

                if (name === "RTL Design Projects") {
                    openRTLProject(project);
                }

                else if (name === "Design Verification Projects") {
                    openVerificationProject(project);
                }

            };

            projectList.appendChild(card);

        });

    }

    else {

        const message = document.createElement("p");

        message.textContent = "Projects coming soon.";

        projectList.appendChild(message);

    }

}


/* =================================
   Individual Verification Project
================================= */

function openVerificationProject(project) {

    alert(
        project + " - Project details coming soon!"
    );

}
