$(document).ready(function () {

    $(window).scroll(function () {

        if ($(window).scrollTop() > 50) {

            $("header").addClass("scrolled");

        } else {

            $("header").removeClass("scrolled");

        }

    });

// MOBILE MENU

$(".menu-toggle").click(function () {

    $(".navbar-content").toggleClass("open");

    $(this).attr(
        "aria-expanded",
        $(".navbar-content").hasClass("open")
    );

});


// Close menu when a link is clicked

$(".navbar-content a").click(function () {

    $(".navbar-content").removeClass("open");

    $(".menu-toggle").attr("aria-expanded", "false");

});


// Reset menu when returning to desktop

$(window).resize(function () {

    if ($(window).width() > 768) {

        $(".navbar-content").removeClass("open");

        $(".menu-toggle").attr("aria-expanded", "false");

    }

});

// SLIDER

  $('.my-slider').slick({
    slidesToShow: 3,       
    slidesToScroll: 1,     
    arrows: true,          
    dots: false,           
    infinite: true,       
    autoplay: true,
    autoplaySpeed: 3500,   

    // Chhoti screens ke liye
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },   // tablet par 2
      { breakpoint: 600, settings: { slidesToShow: 1 } }    // mobile par 1
    ]
  });

// PARTNERs
$('.partners-slider').slick({

    slidesToShow: 5,
    slidesToScroll: 1,

    arrows: false,
    dots: false,

    infinite: true,
    autoplay: true,

    autoplaySpeed: 0,
    speed: 4000,

    cssEase: 'linear',
    pauseOnHover: true,

    responsive: [

        {
            breakpoint: 1100,
            settings: {
                slidesToShow: 4
            }
        },

        {
            breakpoint: 850,
            settings: {
                slidesToShow: 3
            }
        },

        {
            breakpoint: 600,
            settings: {
                slidesToShow: 2
            }
        }

    ]

});

    $("#pricing-tabs").tabs();
    $("#parent-tabs").tabs();
    $("#school-tabs").tabs();

    $("#faq-accordion").accordion({

    collapsible: true,
    active: false,
    heightStyle: "content",
    icons: false,
    // animate: 300

    });

let selectedCategory = "all";

// Category buttons

    $(".filter-btn").click(function () {

        $(".filter-btn").removeClass("active");

        $(this).addClass("active");

        selectedCategory = $(this).data("filter");

        filterCourses();

    });


// Search bar

    $("#course-search").on("input", function () {

        filterCourses();

    });

    function filterCourses() {

        let searchText = $("#course-search").val().toLowerCase();

        let count = 0;

        $(".course-card").each(function () {

            let category = $(this).data("category");

            let title = $(this).find("h3").text().toLowerCase();

            let categoryMatch =
                selectedCategory === "all" ||
                selectedCategory === category;

            let searchMatch = title.includes(searchText);

            if (categoryMatch && searchMatch) {

                $(this).show();
                count++;

            } else {

                $(this).hide();

            }

        });

        $("#course-count").text(count + " courses");

        if (count === 0) {
            $("#no-courses").show();
        } else {
            $("#no-courses").hide();
        }

    }



// Set the initial course count

    filterCourses();


// SCHOOL FORM VALIDATION

$("#schoolForm").on("submit", function (event) {

    event.preventDefault();


    // Clear previous error and success messages

    $("#schoolForm .msg").text("").hide();

    $("#schoolForm .error").removeClass("error");

    $("#success").hide();


    // Retrieve input values

    let school = $("#school").val().trim();
    let name = $("#name").val().trim();
    let role = $("#role").val();
    let email = $("#email").val().trim();
    let phone = $("#phone").val().trim();
    let city = $("#city").val().trim();
    let students = $("#students").val();
    let notes = $("#notes").val().trim();


    // Regular expressions

    let schoolreg = /^(?=.*[A-Za-z])[A-Za-z .&'()-]{3,100}$/;

    let namereg = /^[A-Za-z]+([ '-][A-Za-z]+)*$/;

    let emailreg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let phonereg = /^(03|\+923)[0-9]{9}$/;

    let cityreg = /^[A-Za-z]+([ -][A-Za-z]+)*$/;


    let valid = true;


    // SCHOOL NAME VALIDATION

    if (school === "") {

        $("#SchoolError").text("School name is required!").show();
        $("#school").addClass("error");

        valid = false;

    } else if (!schoolreg.test(school)) {

        $("#SchoolError").text("Please enter a valid school name (3–100 characters).").show();
        $("#school").addClass("error");

        valid = false;

    }


    // NAME VALIDATION

    if (name === "") {

        $("#NameError").text("Name is required!").show();
        $("#name").addClass("error");

        valid = false;

    } else if (!namereg.test(name)) {

        $("#NameError").text("Please enter a valid name!").show();
        $("#name").addClass("error");

        valid = false;

    }


    // ROLE VALIDATION

    if (role === "") {

        $("#RoleError").text("Please select your role!").show();
        $("#role").addClass("error");

        valid = false;

    }


    // EMAIL VALIDATION

    if (email === "") {

        $("#EmailError").text("Email is required!").show();
        $("#email").addClass("error");

        valid = false;

    } else if (!emailreg.test(email)) {

        $("#EmailError").text("Please enter a valid email address!").show();
        $("#email").addClass("error");

        valid = false;

    }


    // PHONE NUMBER VALIDATION

    if (phone === "") {

        $("#PhoneError").text("Phone number is required!").show();
        $("#phone").addClass("error");

        valid = false;

    } else if (!phonereg.test(phone.replace(/[\s-]/g, ""))) {

        $("#PhoneError").text("Please enter a valid Pakistani mobile number!").show();
        $("#phone").addClass("error");

        valid = false;

    }


    // CITY VALIDATION

    if (city === "") {

        $("#CityError").text("City is required!").show();
        $("#city").addClass("error");

        valid = false;

    } else if (!cityreg.test(city)) {

        $("#CityError").text("Please enter a valid city name!").show();
        $("#city").addClass("error");

        valid = false;

    }


    // STUDENT COUNT VALIDATION

    if (students === "") {

        $("#StudentsError").text("Please select student count!").show();
        $("#students").addClass("error");

        valid = false;

    }


    // ADDITIONAL NOTES VALIDATION

    if (notes.length > 500) {

        $("#NotesError").text("Please enter no more than 500 characters!").show();
        $("#notes").addClass("error");

        valid = false;

    }


    // SUCCESSFUL SUBMISSION

    if (valid === true) {

        $("#schoolForm")[0].reset();

        $("#success").show();

    }

});

});