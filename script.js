
// ================= HOTEL DETAILS =================

let hotels = [

    // HYDERABAD
    {
        id: 1,
        name: "Grand Palace Hotel",
        city: "Hyderabad",
        price: 3500,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
    },
    {
        id: 2,
        name: "Taj Krishna",
        city: "Hyderabad",
        price: 5000,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600"
    },
    {
        id: 3,
        name: "Luxury Stay",
        city: "Hyderabad",
        price: 4200,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600"
    },

    // VIJAYAWADA
    {
        id: 4,
        name: "Royal Comfort",
        city: "Vijayawada",
        price: 2500,
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"
    },
    {
        id: 5,
        name: "Grand Vijayawada",
        city: "Vijayawada",
        price: 3000,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600"
    },
    {
        id: 6,
        name: "City View Hotel",
        city: "Vijayawada",
        price: 2200,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600"
    },

    // GOA
    {
        id: 7,
        name: "Ocean View Resort",
        city: "Goa",
        price: 4500,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600"
    },
    {
        id: 8,
        name: "Beach Paradise",
        city: "Goa",
        price: 5500,
        image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600"
    },
    {
        id: 9,
        name: "Palm Tree Resort",
        city: "Goa",
        price: 4000,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600"
    },

    // BANGALORE
    {
        id: 10,
        name: "Luxury Inn",
        city: "Bangalore",
        price: 3000,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600"
    },
    {
        id: 11,
        name: "Green Garden Hotel",
        city: "Bangalore",
        price: 3500,
        image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600"
    },
    {
        id: 12,
        name: "Royal Suites",
        city: "Bangalore",
        price: 4000,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
    }

];


// ================= COMMON HELPERS =================

function readStorage(key, fallback = []) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// ================= DISPLAY HOTELS =================

function displayHotels(list) {

    let output = "";

    list.forEach(hotel => {

        output += `
            <div class="hotel">

                <img src="${hotel.image}" alt="${escapeHTML(hotel.name)}">

                <div class="hotel-info">

                    <h3>${escapeHTML(hotel.name)}</h3>

                    <p>📍 ${escapeHTML(hotel.city)}</p>

                    <p>₹${hotel.price} / night</p>

                    <button onclick="addToWishlist(${hotel.id})">
                        Add to Wishlist ❤️
                    </button>

                    <button onclick="openBooking(${hotel.id})">
                        Book Now
                    </button>

                    <button onclick="showDetails(${hotel.id})">
                        View Details
                    </button>

                </div>

            </div>
        `;
    });

    document.getElementById("hotelList").innerHTML =
        output || "<p>No hotels found!</p>";
}


// ================= SEARCH AND FILTER =================

function applyFilters() {

    let city = document.getElementById("search").value
        .trim().toLowerCase();

    let maxPrice = document.getElementById("priceFilter").value;

    let sort = document.getElementById("sortFilter").value;

    let filteredHotels = hotels.filter(hotel => {

        let cityMatch = hotel.city.toLowerCase().includes(city);

        let priceMatch =
            maxPrice === "all" ||
            hotel.price < Number(maxPrice);

        return cityMatch && priceMatch;
    });

    if (sort === "low") {
        filteredHotels.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filteredHotels.sort((a, b) => b.price - a.price);
    }

    displayHotels(filteredHotels);
}


// ================= LOGIN AND REGISTER =================

let users = readStorage("users");

let currentUser = readStorage("currentUser", null);

let isRegister = false;

let selectedHotel = null;


// OPEN LOGIN
function openLogin() {

    document.getElementById("authModal").style.display = "flex";

    isRegister = false;

    showForm();
}


// CLOSE LOGIN
function closeLogin() {

    document.getElementById("authModal").style.display = "none";
}


// SWITCH LOGIN / REGISTER
function switchForm() {

    isRegister = !isRegister;

    showForm();
}


// SHOW FORM
function showForm() {

    document.getElementById("formTitle").innerText =
        isRegister ? "Register" : "Login";

    document.getElementById("name").hidden = !isRegister;

    document.getElementById("name").required = isRegister;

    document.getElementById("submitBtn").innerText =
        isRegister ? "Register" : "Login";

    document.getElementById("switchText").innerHTML =
        isRegister
        ? 'Already registered? <a href="#" onclick="switchForm(); return false;">Login</a>'
        : 'New user? <a href="#" onclick="switchForm(); return false;">Register</a>';

    document.getElementById("message").innerText = "";
}


// SHOW MESSAGE
function showMessage(message) {

    document.getElementById("message").innerText = message;
}


// LOGIN / REGISTER SUBMISSION
document.getElementById("authForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email")
            .value.trim().toLowerCase();

        let password = document.getElementById("password").value;

        if (isRegister) {

            if (!name) {
                showMessage("Please enter your name!");
                return;
            }

            if (users.some(user => user.email === email)) {
                showMessage("Email already exists!");
                return;
            }

            users.push({
                name: name,
                email: email,
                password: password
            });

            localStorage.setItem("users", JSON.stringify(users));
        }

        let user = users.find(user =>
            user.email === email && user.password === password
        );

        if (!user) {
            showMessage("Invalid email or password!");
            return;
        }

        currentUser = {
            name: user.name,
            email: user.email
        };

        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );

        closeLogin();

        updateHeader();

        this.reset();

        if (selectedHotel !== null) {

            let id = selectedHotel;

            selectedHotel = null;

            openBooking(id);
        }

        alert("Login successful!");
    }
);


// ================= UPDATE HEADER =================

function updateHeader() {

    document.getElementById("authBtn").hidden =
        Boolean(currentUser);

    document.getElementById("profileBtn").hidden =
        !currentUser;

    document.getElementById("logoutBtn").hidden =
        !currentUser;
}


// ================= PROFILE =================

function openProfile() {

    if (!currentUser) {
        alert("Please login first!");
        openLogin();
        return;
    }

    document.getElementById("profileName").innerText =
        currentUser.name;

    document.getElementById("profileEmail").innerText =
        currentUser.email;

    document.getElementById("profileModal").style.display = "flex";
}


function closeProfile() {

    document.getElementById("profileModal").style.display = "none";
}


// ================= LOGOUT =================

function logout() {

    currentUser = null;

    localStorage.removeItem("currentUser");

    closeProfile();

    updateHeader();

    alert("Logged out successfully!");
}


// ================= WISHLIST SYSTEM =================

// GET WISHLIST
function getWishlist() {

    return readStorage("wishlist");
}


// ADD TO WISHLIST
function addToWishlist(id) {

    let hotel = hotels.find(hotel => hotel.id === id);

    if (!hotel) {
        alert("Hotel not found!");
        return;
    }

    let wishlist = getWishlist();

    let alreadyAdded = wishlist.some(item => item.id === id);

    if (alreadyAdded) {
        alert("This hotel is already in your wishlist!");
        return;
    }

    wishlist.push(hotel);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    alert("Hotel added to Wishlist ❤️");
}


// DISPLAY WISHLIST
function showWishlist() {

    let wishlist = getWishlist();

    let container = document.getElementById("wishlistItems");

    if (wishlist.length === 0) {

        container.innerHTML = "<p>Your wishlist is empty! ❤️</p>";

    } else {

        container.innerHTML = wishlist.map(hotel => `

            <div class="wishlist-item">

                <img src="${hotel.image}" alt="${escapeHTML(hotel.name)}">

                <h3>${escapeHTML(hotel.name)}</h3>

                <p>📍 ${escapeHTML(hotel.city)}</p>

                <p>₹${hotel.price} / night</p>

                <button onclick="removeFromWishlist(${hotel.id})">
                    Remove ❤️
                </button>

                <button onclick="openBooking(${hotel.id})">
                    Book Now
                </button>

            </div>

        `).join("");
    }

    document.getElementById("wishlistModal").style.display = "flex";
}


// REMOVE FROM WISHLIST
function removeFromWishlist(id) {

    let wishlist = getWishlist();

    wishlist = wishlist.filter(hotel => hotel.id !== id);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    showWishlist();
}


// CLOSE WISHLIST
function closeWishlist() {

    document.getElementById("wishlistModal").style.display = "none";
}


// ================= BOOKING SYSTEM =================

function getToday() {

    let today = new Date();

    let year = today.getFullYear();

    let month = String(today.getMonth() + 1).padStart(2, "0");

    let day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// OPEN BOOKING
function openBooking(id) {

    if (!currentUser) {

        selectedHotel = id;

        alert("Please login first!");

        openLogin();

        return;
    }

    let hotel = hotels.find(hotel => hotel.id === id);

    if (!hotel) return;

    document.getElementById("bookingHotelName").innerText =
        hotel.name + " - ₹" + hotel.price + " / night";

    document.getElementById("bookingMessage").innerText = "";

    document.getElementById("bookingForm").reset();

    let today = getToday();

    document.getElementById("checkin").min = today;

    document.getElementById("checkout").min = today;

    document.getElementById("bookingModal").style.display = "flex";
}


// CLOSE BOOKING
function closeBooking() {

    document.getElementById("bookingModal").style.display = "none";
}


// CHECK-IN DATE CHANGE
document.getElementById("checkin").addEventListener(
    "change",
    function() {

        let checkout = document.getElementById("checkout");

        checkout.min = this.value;

        if (checkout.value && checkout.value <= this.value) {
            checkout.value = "";
        }
    }
);


// CONFIRM BOOKING
document.getElementById("bookingForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        if (!currentUser) {
            alert("Please login first!");
            closeBooking();
            openLogin();
            return;
        }

        let checkin = document.getElementById("checkin").value;

        let checkout = document.getElementById("checkout").value;

        let guests = document.getElementById("guests").value;

        let today = getToday();

        if (checkin < today || checkout <= checkin) {

            document.getElementById("bookingMessage").innerText =
                "Please select valid booking dates!";

            return;
        }

        let hotelName =
            document.getElementById("bookingHotelName").innerText;

        let hotel = hotels.find(hotel =>
            hotelName.startsWith(hotel.name)
        );

        if (!hotel) return;

        let date1 = new Date(checkin + "T00:00:00");

        let date2 = new Date(checkout + "T00:00:00");

        let nights = Math.round(
            (date2 - date1) / (1000 * 60 * 60 * 24)
        );

        let totalPrice = nights * hotel.price;

        let key = "bookings_" + currentUser.email;

        let bookings = readStorage(key);

        let booking = {

            id: Date.now(),

            hotel: hotel.name,

            city: hotel.city,

            checkin: checkin,

            checkout: checkout,

            guests: guests,

            nights: nights,

            pricePerNight: hotel.price,

            totalPrice: totalPrice
        };

        bookings.push(booking);

        localStorage.setItem(
            key,
            JSON.stringify(bookings)
        );

        document.getElementById("bookingMessage").innerHTML =

            "🎉 Booking confirmed successfully!<br>" +

            "Hotel: " + escapeHTML(hotel.name) + "<br>" +

            "Nights: " + nights + "<br>" +

            "Guests: " + guests + "<br>" +

            "Total Amount: ₹" + totalPrice;

        this.reset();
    }
);


// ================= MY BOOKINGS =================

function showMyBookings() {

    if (!currentUser) {

        alert("Please login first!");

        openLogin();

        return;
    }

    let key = "bookings_" + currentUser.email;

    let bookings = readStorage(key);

    let output = "";

    if (bookings.length === 0) {

        output = "<p>No bookings found!</p>";

    } else {

        bookings.forEach((booking, index) => {

            output += `

                <div class="booking-card">

                    <h3>${escapeHTML(booking.hotel)}</h3>

                    <p>City: ${escapeHTML(booking.city)}</p>

                    <p>Check-in: ${escapeHTML(booking.checkin)}</p>

                    <p>Check-out: ${escapeHTML(booking.checkout)}</p>

                    <p>Guests: ${escapeHTML(booking.guests)}</p>

                    <p>Nights: ${booking.nights}</p>

                    <p>Total: ₹${booking.totalPrice}</p>

                    <button onclick="cancelBooking(${index})">
                        Cancel Booking
                    </button>

                </div>
            `;
        });
    }

    document.getElementById("myBookingsList").innerHTML = output;

    document.getElementById("myBookingsModal").style.display = "flex";
}


// CLOSE MY BOOKINGS
function closeMyBookings() {

    document.getElementById("myBookingsModal").style.display = "none";
}


// CANCEL BOOKING
function cancelBooking(index) {

    if (!currentUser) return;

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    let key = "bookings_" + currentUser.email;

    let bookings = readStorage(key);

    bookings.splice(index, 1);

    localStorage.setItem(key, JSON.stringify(bookings));

    alert("Booking cancelled!");

    showMyBookings();
}


// ================= HOTEL DETAILS =================

function showDetails(id) {

    let hotel = hotels.find(hotel => hotel.id === id);

    if (!hotel) return;

    document.getElementById("detailName").innerText =
        hotel.name;

    document.getElementById("detailImage").src =
        hotel.image;

    document.getElementById("detailCity").innerText =
        "📍 " + hotel.city;

    document.getElementById("detailPrice").innerText =
        "₹" + hotel.price + " / night";

    document.getElementById("detailDescription").innerText =
        "Enjoy a comfortable and relaxing stay at " +
        hotel.name +
        ". Perfect for family and business trips.";

    document.getElementById("detailFacilities").innerHTML =
        "<li>Free Wi-Fi</li>" +
        "<li>Swimming Pool</li>" +
        "<li>Restaurant</li>" +
        "<li>Parking</li>" +
        "<li>Room Service</li>";

    document.getElementById("detailBookBtn").onclick =
        function() {

            closeDetails();

            openBooking(id);
        };

    displayReviews(id);

    document.getElementById("detailsModal").style.display = "flex";
}


// CLOSE DETAILS
function closeDetails() {

    document.getElementById("detailsModal").style.display = "none";
}


// ================= CUSTOMER REVIEWS =================

let reviewHotelId = null;


// DISPLAY REVIEWS
function displayReviews(id) {

    reviewHotelId = id;

    let reviews = readStorage("reviews_" + id);

    let output = "";

    if (reviews.length === 0) {

        output = "<p>No reviews yet. Be the first!</p>";
    }

    reviews.forEach(review => {

        let rating = Math.max(1, Math.min(5, Number(review.rating) || 1));

        output += `

            <div class="review-card">

                <h4>${"⭐".repeat(rating)}</h4>

                <p>${escapeHTML(review.text)}</p>

                <small>By ${escapeHTML(review.user)}</small>

            </div>
        `;
    });

    document.getElementById("reviewsList").innerHTML = output;
}


// SUBMIT REVIEW
document.getElementById("reviewForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        if (!currentUser) {

            alert("Please login to write a review!");

            openLogin();

            return;
        }

        if (reviewHotelId === null) return;

        let rating = Number(
            document.getElementById("reviewRating").value
        );

        let reviewText =
            document.getElementById("reviewText").value.trim();

        if (!reviewText) {
            alert("Please write your review!");
            return;
        }

        let key = "reviews_" + reviewHotelId;

        let reviews = readStorage(key);

        reviews.push({

            rating: rating,

            text: reviewText,

            user: currentUser.name || currentUser.email
        });

        localStorage.setItem(key, JSON.stringify(reviews));

        alert("Review submitted successfully!");

        this.reset();

        displayReviews(reviewHotelId);
    }
);


// ================= INITIAL LOADING =================

displayHotels(hotels);

updateHeader();
