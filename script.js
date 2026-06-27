// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Highlight menu buttons when clicked
    const menuLinks = document.querySelectorAll(".menu a");

    menuLinks.forEach(link => {
        link.addEventListener("click", function () {
            menuLinks.forEach(item => item.style.backgroundColor = "#3498db");
            this.style.backgroundColor = "#2ecc71";
        });
    });

    // Hover effect for tag containers
    const tagContainers = document.querySelectorAll(".tag-container");

    tagContainers.forEach(container => {
        container.addEventListener("mouseover", function () {
            this.style.boxShadow = "0px 0px 15px #3498db";
        });

        container.addEventListener("mouseout", function () {
            this.style.boxShadow = "0px 0px 5px lightgray";
        });
    });

    // Hover effect for list containers
    const listContainers = document.querySelectorAll(".list-container");

    listContainers.forEach(container => {
        container.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.02)";
            this.style.transition = "0.3s";
        });

        container.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });
    });

    // Table row highlighting
    const rows = document.querySelectorAll("table tr");

    rows.forEach((row, index) => {
        if (index !== 0) {
            row.addEventListener("mouseover", function () {
                this.style.backgroundColor = "#d6eaf8";
            });

            row.addEventListener("mouseout", function () {
                this.style.backgroundColor = "";
            });
        }
    });

    // Form Validation
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {

            const textInputs = document.querySelectorAll("input[type='text']");
            const phone = document.querySelector("input[type='tel']");
            const emails = document.querySelectorAll("input[type='email']");
            const checkbox = document.querySelector("input[type='checkbox']");

            // Check empty text fields
            for (let input of textInputs) {
                if (input.value.trim() === "") {
                    alert("Please fill all required text fields.");
                    input.focus();
                    e.preventDefault();
                    return;
                }
            }

            // Phone validation
            if (phone.value.length !== 10 || isNaN(phone.value)) {
                alert("Enter a valid 10-digit phone number.");
                phone.focus();
                e.preventDefault();
                return;
            }

            // Email match validation
            if (emails[0].value !== emails[1].value) {
                alert("Email IDs do not match.");
                emails[1].focus();
                e.preventDefault();
                return;
            }

            // Declaration checkbox
            if (!checkbox.checked) {
                alert("Please accept the declaration.");
                e.preventDefault();
                return;
            }

            alert("Form submitted successfully!");
        });
    }

});