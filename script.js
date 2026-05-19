const filterTitles = document.querySelectorAll(".filterTitle");

filterTitles.forEach(title => {

    title.addEventListener("click", () => {

        const content = title.nextElementSibling;
        const button = title.querySelector(".toggleBtn");

        content.classList.toggle("hidden");

        if(content.classList.contains("hidden")){
            button.textContent = "+";
        } else {
            button.textContent = "-";
        }

    });

});

/*=========================================================*/
function togglePassword(inputId, icon){

    const input = document.getElementById(inputId);

    if(input.type === "password"){
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }

}
/*=========================================================*/
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");

searchToggle.addEventListener("click", function () {
    searchBox.classList.toggle("active");
});
/*============================================================*/

const profileIcon = document.getElementById("profileIcon");
const profileDropdown = document.getElementById("profileDropdown");

profileIcon.addEventListener("click", function (e) {
    e.stopPropagation();
    profileDropdown.classList.toggle("active");
});

document.addEventListener("click", function () {
    profileDropdown.classList.remove("active");
});
/*==============================================================*/
function showForm(formId) {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "none";

    document.getElementById(formId).style.display = "block";
}
/*==============================================================*/
function showForm(formId){
    document.querySelectorAll(".form-box").forEach(form => form.classList.remove("active"));
    document.getElementById(formId).classList.add("active");
}
/*==============================================================*/
const cartIcon = document.getElementById("cartIcon");
const cartDropdown = document.getElementById("cartDropdown");

cartIcon.addEventListener("click", function (e) {
    e.stopPropagation();
    cartDropdown.classList.toggle("active");
});

// close when clicking outside
document.addEventListener("click", function () {
    cartDropdown.classList.remove("active");
});