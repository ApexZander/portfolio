
$(document).ready(function () {


function filterStories() {



let selectedType = $("#story-type").val();
let selectedGame = $("#game-filter").val();
 let searchText = $("#story-search").val().toLowerCase().trim();

let visibleStories = 0;

 

$(".story-straight-box").each(function () {

let storyType = $(this).attr("data-type");
 let storyGame = $(this).attr("data-game");
 let storyText = $(this).text().toLowerCase();

           
 let matchesType = selectedType === "all" ||

selectedType === storyType;

 let matchesGame = selectedGame === "all" ||

 selectedGame === storyGame;

let matchesSearch = storyText.includes(searchText);

          
  if (matchesType && matchesGame && matchesSearch) {
 $(this).show();

visibleStories++;

} else {
$(this).hide();
}
 });


if (visibleStories === 0) {
$("#no-results").show();
} else {
$("#no-results").hide();
}
}

   
$("#story-type, #game-filter").on("change", filterStories);

  
 $("#story-search").on("input", filterStories);


 if ($(".story-finder").length > 0) {
   filterStories();
}

    // --- CONTACT FORM VALIDATION ---
    $(".contact-form").on("submit", function (event) {

        // Prevent the form from submitting without a backend
        event.preventDefault();

        // Get the values entered by the visitor

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let submissionType = $("#submission-type").val();

        //  email format check
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let message = "";

        // Check the required fields
        if (name === "") {
            message = "Please enter your name.";
        } else if (email === "") {
            message = "Please enter your email address.";
        } else if (!emailPattern.test(email)) {
            message = "Please enter a valid email address.";
        } else if (!submissionType) {
            message = "Please select a submission type.";
        } else {
            message = "Your form passed validation!";
        }

       
        $("#form-message").text(message);

        
        if (name !== "" &&
            emailPattern.test(email) &&
            submissionType) {
            $("#form-message").removeClass("form-error").addClass("form-success");
        } else {
            $("#form-message").removeClass("form-success").addClass("form-error");
        }

    });

});
