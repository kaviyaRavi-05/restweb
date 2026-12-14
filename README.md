# Ex.07 Restaurant Website
## REG NO: 26019300
## DATE: 14-12-26

## AIM:
To develop a static Restaurant website to display the food items and services provided by them.

## DESIGN STEPS:

### Step 1:
Requirement collection.

### Step 2:
Creating the layout using HTML and CSS.

### Step 3:
Updating the sample content.

### Step 4:
Choose the appropriate style and color scheme.

### Step 5:
Validate the layout in various browsers.

### Step 6:
Validate the HTML code.

### Step 7:
Publish the website in the given URL.

## PROGRAM:

```

rest.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Spice Garden Restaurant</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Navigation Bar -->
    <header>
        <h1>SPICE <span>GARDEN</span></h1>

        <button id="menuBtn">☰</button>

        <nav id="navbar">
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#administration">Administration</a>
            <a href="#contact">Contact Us</a>
        </nav>
    </header>

    <!-- Home Page -->
    <section class="home" id="home">
        <div class="home-content">
            <h3>WELCOME TO SPICE GARDEN</h3>
            <h2>Delicious Food <br>Made With Love</h2>
            <p>Enjoy delicious meals and unforgettable dining experiences.</p>
            <a href="#menu" class="btn">Explore Menu</a>
        </div>
    </section>

    <!-- About Section -->
    <section class="about">
        <h2>Welcome to Our Restaurant</h2>
        <p>
            Spice Garden offers delicious food prepared with fresh
            ingredients and authentic flavours. We provide quality
            food and excellent service for every customer.
        </p>
    </section>

    <!-- Menu Section -->
    <section class="menu" id="menu">
        <h2>Our Special Menu</h2>
        <p class="subtitle">Taste the best food from our kitchen</p>

        <div class="menu-container">

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" alt="Pizza">
                <h3>Margherita Pizza</h3>
                <p>Fresh and cheesy pizza</p>
                <h4>₹249</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="Burger">
                <h3>Classic Burger</h3>
                <p>Juicy and tasty burger</p>
                <h4>₹199</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600" alt="Grilled Paneer">
                <h3>Grilled Paneer</h3>
                <p>Delicious grilled paneer</p>
                <h4>₹229</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600" alt="Salad">
                <h3>Garden Salad</h3>
                <p>Fresh vegetable salad</p>
                <h4>₹149</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600" alt="Noodles">
                <h3>Hakka Noodles</h3>
                <p>Spicy vegetable noodles</p>
                <h4>₹179</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600" alt="Paneer Curry">
                <h3>Paneer Butter Masala</h3>
                <p>Creamy paneer curry</p>
                <h4>₹249</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" alt="Farmhouse Pizza">
                <h3>Farmhouse Pizza</h3>
                <p>Pizza with fresh vegetables</p>
                <h4>₹299</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1555126634-323283e090fa?w=600" alt="Pasta">
                <h3>White Sauce Pasta</h3>
                <p>Creamy white sauce pasta</p>
                <h4>₹219</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600" alt="Dosa">
                <h3>Masala Dosa</h3>
                <p>Crispy dosa with potato masala</p>
                <h4>₹120</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600" alt="Biryani">
                <h3>Veg Biryani</h3>
                <p>Traditional vegetable biryani</p>
                <h4>₹199</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600" alt="Ice Cream">
                <h3>Vanilla Ice Cream</h3>
                <p>Fresh creamy ice cream</p>
                <h4>₹99</h4>
            </div>

            <div class="food-card">
                <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" alt="Chocolate Cake">
                <h3>Chocolate Cake</h3>
                <p>Rich chocolate dessert</p>
                <h4>₹149</h4>
            </div>

        </div>
    </section>

    <!-- Administration Section -->
    <section class="administration" id="administration">
        <h2>Our Administration</h2>
        <p class="subtitle">Meet Our Professional Team</p>

        <div class="team-container">

            <div class="person">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Arun">
                <h3>Arun Kumar</h3>
                <p>Managing Director</p>
            </div>

            <div class="person">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Priya">
                <h3>Priya Sharma</h3>
                <p>Restaurant Manager</p>
            </div>

            <div class="person">
                <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Rahul">
                <h3>Rahul Das</h3>
                <p>Head Chef</p>
            </div>

            <div class="person">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Meena">
                <h3>Meena Joseph</h3>
                <p>Assistant Manager</p>
            </div>

            <div class="person">
                <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Vikram">
                <h3>Vikram Singh</h3>
                <p>Finance Manager</p>
            </div>

            <div class="person">
                <img src="https://randomuser.me/api/portraits/women/21.jpg" alt="Ananya">
                <h3>Ananya Roy</h3>
                <p>Customer Relations</p>
            </div>

        </div>
    </section>

    <!-- Contact Section -->
    <section class="contact" id="contact">
        <h2>Contact Us</h2>
        <p class="subtitle">Get in Touch With Us</p>

        <div class="contact-box">
            <p>📍 Address: 25, Anna Salai, Chennai, Tamil Nadu</p>
            <p>📞 Phone: +91 98765 43210</p>
            <p>✉ Email: hello@spicegarden.example</p>
            <p>🕒 Opening Hours: 11 AM - 10:30 PM</p>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <h2>SPICE GARDEN</h2>
        <p>Good Food, Great Memories!</p>
        <p>Designed by [KAVIYA R]</p>
        <p>Copyright © 2026</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>

style.css



* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #fff;
    color: #333;
}

/* Navigation Bar */
header {
    background: #183d35;
    color: white;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 100;
}

header h1 {
    font-size: 26px;
}

header h1 span {
    color: #e6b653;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 25px;
    font-weight: bold;
}

nav a:hover {
    color: #e6b653;
}

#menuBtn {
    display: none;
}

/* Home Section */
.home {
    height: 550px;
    background:
        linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
        url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600")
        center/cover;

    display: flex;
    align-items: center;
    padding: 50px 10%;
    color: white;
}

.home-content {
    max-width: 600px;
}

.home h3 {
    color: #e6b653;
    letter-spacing: 3px;
    margin-bottom: 15px;
}

.home h2 {
    font-size: 55px;
    margin-bottom: 20px;
}

.home p {
    font-size: 18px;
    margin-bottom: 30px;
}

.btn {
    background: #e6b653;
    color: #183d35;
    padding: 14px 28px;
    text-decoration: none;
    font-weight: bold;
    border-radius: 5px;
}

.btn:hover {
    background: white;
}

/* About Section */
.about {
    text-align: center;
    padding: 65px 10%;
    background: #faf7ef;
}

.about h2,
.menu h2,
.administration h2,
.contact h2 {
    color: #183d35;
    font-size: 35px;
    margin-bottom: 15px;
    text-align: center;
}

.about p {
    max-width: 750px;
    margin: auto;
    line-height: 1.8;
    color: #666;
}

/* Menu Section */
.menu {
    padding: 70px 8%;
    text-align: center;
}

.subtitle {
    text-align: center;
    color: #777;
    margin-bottom: 35px;
}

.menu-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.food-card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0,0,0,0.12);
    padding-bottom: 20px;
    transition: 0.3s;
}

.food-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 22px rgba(0,0,0,0.2);
}

.food-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.food-card h3 {
    color: #183d35;
    margin: 15px 0 8px;
}

.food-card p {
    color: #777;
    margin-bottom: 10px;
}

.food-card h4 {
    color: #b17d24;
    font-size: 20px;
}

/* Administration */
.administration {
    background: #faf7ef;
    padding: 70px 8%;
}

.team-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.person {
    text-align: center;
    background: white;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    transition: 0.3s;
}

.person:hover {
    transform: translateY(-7px);
}

.person img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #e6b653;
}

.person h3 {
    color: #183d35;
    margin: 12px 0 5px;
}

.person p {
    color: #a17a32;
}

/* Contact Section */
.contact {
    padding: 70px 10%;
    text-align: center;
}

.contact-box {
    max-width: 650px;
    margin: auto;
    background: #faf7ef;
    padding: 30px;
    border-radius: 10px;
    border-left: 5px solid #e6b653;
    text-align: left;
}

.contact-box p {
    margin: 18px 0;
    font-size: 16px;
}

/* Footer */
footer {
    background: #183d35;
    color: white;
    text-align: center;
    padding: 35px 15px;
}

footer h2 {
    color: #e6b653;
    margin-bottom: 10px;
}

footer p {
    margin: 8px;
}

/* Responsive Design */
@media screen and (max-width: 768px) {

    header {
        flex-wrap: wrap;
    }

    #menuBtn {
        display: block;
        background: none;
        border: none;
        color: white;
        font-size: 25px;
        cursor: pointer;
    }

    nav {
        display: none;
        width: 100%;
        flex-direction: column;
        margin-top: 20px;
    }

    nav.active {
        display: flex;
    }

    nav a {
        margin: 10px 0;
    }

    .home h2 {
        font-size: 38px;
    }

    .menu-container,
    .team-container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media screen and (max-width: 500px) {

    .menu-container,
    .team-container {
        grid-template-columns: 1fr;
    }

    .home {
        height: 450px;
    }

    .home h2 {
        font-size: 32px;
    }

    .contact-box {
        padding: 20px;
    }
}


script.js


let menuBtn = document.getElementById("menuBtn");
let navbar = document.getElementById("navbar");

menuBtn.onclick = function() {
    navbar.classList.toggle("active");
};

let links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.onclick = function() {
        navbar.classList.remove("active");
    };
});


```


## OUTPUT:

![alt text](<Screenshot 2026-12-14 123541.png>)
![alt text](<Screenshot 2026-12-14 123612.png>)
![alt text](<Screenshot 2026-12-14 123628.png>)
![alt text](<Screenshot 2026-12-14 123641.png>)



## RESULT:
The program for designing software company website using HTML and CSS is completed successfully.
