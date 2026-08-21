const confirmBtn = document.getElementById("confirmBtn");

const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6W1KOEIIJUUPYAh8hghiBeqXvMByvqkFG7j-TYZ2jqQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFhDuyeLDWlvg0COFy3sBicDIE8lXHBR2wqGnhL0D_Hfl7Gbj_bZwZB_0V&s=10",
    "https://i0.wp.com/globalgrasshopper.com/wp-content/uploads/2014/05/Malacca-Malaysia.jpg?resize=840%2C524&ssl=1",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG6P5z-duQLYTu5KDzkA1PPPv8ZmZPGRIk_XJleODS7trWrD3qMKjrBOzg&s=10",
    "https://www.planetware.com/img/gallery/chinas-12-major-tourist-attractions-for-your-first-visit/methodology-1760107248.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTkx6f6xi015jD8szvdTjgNH4bsGaOas9AITJOYV35vImll3pz86ztKRpY&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYbrOcWk9w8e3u7rZcH4cTRElnLSprdXZ5vlRICSvrDg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCEuCUkyeGhygaoD82ydsqN_tZCeFYjqtvlATgCBAQ1g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOowBvxQm4AMC3ijuXChrHzKm-0YnSfEQ9DE4NFEBuEA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoiHICrWwvV8iGB-0m4zc_BX4CWhThUhwji1EY0yiWtw&s=10",
]

const photoFrame = document.getElementById("photo-frame")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
let imageNum = 0

nextBtn.addEventListener("click", () => {
    imageNum = imageNum + 1
    if (imageNum >= images.length)
    {
        imageNum = 0
    }
    photoFrame.src = images[imageNum]
});

prevBtn.addEventListener("click", () => {
    imageNum = imageNum - 1
    if (imageNum < 0)
    {
        imageNum = images.length - 1
    }
    photoFrame.src = images[imageNum]
});

confirmBtn.addEventListener("click", function () {
    const selectedPage = document.getElementById("dropdown").value;

    if (selectedPage === "") {
        alert("Please select a country.");
        return;
    }

    window.location.href = selectedPage;
});