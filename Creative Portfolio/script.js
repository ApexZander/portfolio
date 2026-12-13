
// Automatic Copyright Year
const year = document.getElementById("year");

if (year) {
year.textContent = new Date().getFullYear();
}

// Back to Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {

function updateButton() {
backToTop.hidden = window.scrollY <= 300;
}

window.addEventListener("scroll", updateButton);

updateButton();

backToTop.addEventListener("click", function() {
window.scrollTo({top: 0});
});

}

// Photography Gallery
const photoModal = document.getElementById("photoModal");

if (photoModal) {

photoModal.addEventListener("show.bs.modal", function(event) {

const photo = event.relatedTarget;

const image = document.getElementById("modalImage");

const title = document.getElementById("photoModalTitle");

image.src = photo.getAttribute("data-image");

image.alt = photo.querySelector("img").alt;

title.textContent = photo.getAttribute("data-title");

});

}
