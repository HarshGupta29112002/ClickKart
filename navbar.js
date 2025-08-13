export function updateNavbar() {
    const loginBtn = document.getElementById("login_btn");
    const userIcon = document.getElementById("user-icon");
    if (!loginBtn || !userIcon) return; // Avoid errors if elements don't exist

    const loginLink = loginBtn.parentElement;
    const userName = localStorage.getItem("userName");

    if (userName) {
        const firstLetter = userName.charAt(0).toUpperCase();
        userIcon.innerHTML = firstLetter;
        loginBtn.textContent = "Logout";
        loginLink.removeAttribute("href");

        loginBtn.addEventListener("click", () => {
            localStorage.removeItem("userName");
            window.location.reload();
        });
    }
    else {
        userIcon.innerHTML = `<i class="fa-solid fa-circle-user"></i>`;
        loginBtn.textContent = "Login";
        loginLink.setAttribute("href", "login.html");
    }
}
