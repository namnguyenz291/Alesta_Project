let currentImg = 1;
const totalImg = 2;
function changeBackGround() {
    if (currentImg >= totalImg) {
        currentImg = 0;
    }
    currentImg++;
    document.getElementById("headerContainer").style.backgroundImage = `url('images/Slider ${currentImg} - modern-villa-with-pool-and-deck-with-interior.jpg')`;
}

setInterval(changeBackGround, 3000);




// document.addEventListener("DOMContentLoaded", () => {
//     const track = document.getElementById("carouselTrack");
//     const items = Array.from(track.children);
//     const visibleItems = 4;
//     let index = visibleItems;

//     const cloneStart = items.slice(0, visibleItems).map(el => el.cloneNode(true));
//     const cloneEnd = items.slice(-visibleItems).map(el => el.cloneNode(true));

//     cloneEnd.forEach(el => track.insertBefore(el, track.firstChild));
//     cloneStart.forEach(el => track.appendChild(el));

//     const allItems = Array.from(track.children);
//     const itemWidth = allItems[0].offsetWidth;

//     track.style.transform = `translateX(-${index * itemWidth}px)`;
//     track.style.transition = "transform 0.5s ease";

//     function scrollCarousel(dir) {
//         index += dir;
//         track.style.transition = "transform 0.5s ease";
//         track.style.transform = `translateX(-${index * itemWidth}px)`;

//         track.addEventListener("transitionend", handleLoop, { once: true });
//     }

//     function handleLoop() {
//         track.style.transition = "none";

//         if (index >= allItems.length - visibleItems) {
//             index = visibleItems;
//         } else if (index < visibleItems) {
//             index = allItems.length - visibleItems * 2;
//         }

//         track.style.transform = `translateX(-${index * itemWidth}px)`;
//     }

//     document.querySelector(".to-left").addEventListener("click", () => scrollCarousel(-1));
//     document.querySelector(".to-right").addEventListener("click", () => scrollCarousel(1));
// });


document.addEventListener("DOMContentLoaded", () => {
    const reviews = [
        {
            name: "Dale Mendoza",
            tag: "Our Customer",
            image: "images/Customer 1.jpg",
            text: `"Our family vacation at this villa exceeded all our expectations. The spacious rooms and well-equipped kitchen made us feel right at home. The kids loved the dedicated play area and the beach access, while we enjoyed the spa services."`
        },
        {
            name: "Alice Maxwell",
            tag: "Our Customer",
            image: "images/Customer 2.jpg",
            text: `"My partner and I chose this villa for our honeymoon, and it was absolutely perfect. The private terrace with a hot tub and the stunning views of the sunset made for unforgettable evenings. The attention to detail in the villa's decor"`
        },
        {
            name: "Archer Corbyn",
            tag: "Our Customer",
            image: "images/Custome 3.jpg",
            text: `"This villa provided a luxurious yet welcoming atmosphere that made our vacation truly special. The gourmet kitchen allowed us to enjoy some home-cooked meals, while the on-site restaurant served delicious local cuisine."`
        },
        {
            name: "Chelsea West",
            tag: "Our Customer",
            image: "images/Customer 4.jpg",
            text: `"The service at this villa was exceptional from start to finish. Every request was met with a smile and prompt action. The villa itself was beautifully designed with modern amenities and stunning views from every window."`
        },
        {
            name: "Waldo Buckley",
            tag: "Our Customer",
            image: "images/Customer  5.jpg",
            text: `"From the moment we arrived, we were blown away by the villa's beauty and tranquility. The private pool and stunning views provided the perfect backdrop for a relaxing getaway. We left feeling rejuvenated and eager to return."`
        },

    ];

    const visibleItems = window.innerWidth < 768 ? 1 : 4;
    const track = document.getElementById("carouselTrack");

    function createCard({ name, tag, image, text }) {
        const div = document.createElement("div");
        div.className = "col-md-3 col-12";
        div.innerHTML = `
            <article class="guest-sayings-detail">
                <div class="row mb-3">
                    <div class="col-md-4 col-4 rounded-circle">
                        <img class="rounded-circle w-100" src="${image}" alt="">
                    </div>
                    <div class="col-md-8 col-8">
                        <p class="cus-name mb-md-0">${name}</p>
                        <p class="cus-tag">${tag}</p>
                    </div>
                </div>
                <div class="saying-content">
                    <p>${text}</p>
                </div>
            </article>`;
        return div;
    }

    // Render nội dung + clone phần tử để tạo hiệu ứng vô hạn
    const items = reviews.map(createCard);
    const cloneStart = items.slice(0, visibleItems).map(card => card.cloneNode(true));
    const cloneEnd = items.slice(-visibleItems).map(card => card.cloneNode(true));

    cloneEnd.forEach(card => track.appendChild(card));
    items.forEach(card => track.appendChild(card));
    cloneStart.forEach(card => track.appendChild(card));

    const allItems = Array.from(track.children);
    let index = visibleItems;

    const itemWidth = allItems[0].offsetWidth;
    track.style.transform = `translateX(-${index * itemWidth}px)`;
    track.style.transition = "transform 0.5s ease";

    function scrollCarousel(dir) {
        index += dir;
        track.style.transition = "transform 0.5s ease";
        track.style.transform = `translateX(-${index * itemWidth}px)`;

        track.addEventListener("transitionend", () => {
            track.style.transition = "none";
            if (index >= allItems.length - visibleItems) {
                index = visibleItems;
                track.style.transform = `translateX(-${index * itemWidth}px)`;
            } else if (index < visibleItems) {
                index = allItems.length - visibleItems * 2;
                track.style.transform = `translateX(-${index * itemWidth}px)`;
            }
        }, { once: true });
    }

    document.querySelector(".to-left").addEventListener("click", () => scrollCarousel(-1));
    document.querySelector(".to-right").addEventListener("click", () => scrollCarousel(1));
});


flatpickr("#checkin", {
    dateFormat: "m/d/Y",
    position: "below"
});

flatpickr("#checkout", {
    dateFormat: "m/d/Y",
    position: "below",
});


function toggleMenu(number) {
    const lihaschild = document.getElementById(`li-has-child-${number}`);
    if (lihaschild.style.color === "rgb(0, 0, 0)") {
        lihaschild.style.color = "rgb(255, 200, 154)"
    } else {
        lihaschild.style.color = "rgb(0, 0, 0)"
    }
    const submenu = document.getElementById(`sub-menu-${number}`);
    if (submenu.style.display === "none") {
        submenu.style.display = "block";
    } else {
        submenu.style.display = "none";
    }
}

function toogleMainMenu() {
    const menuBarButton = document.getElementById("menu-bar");
    menuBarButton.style.color = "rgb(255, 200, 154)"
    const menu = document.getElementById("mobie-menu");
    menu.classList.toggle("open");
}

function closeMenu() {
    const menu = document.getElementById("mobie-menu");
    menu.classList.remove("open");
    const menuBarButton = document.getElementById("menu-bar");
    menuBarButton.style.color = "rgb(255, 255, 255)"
}

document.querySelector("#to-top").addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.onscroll = function () {
    const btn = document.getElementById("to-top");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};