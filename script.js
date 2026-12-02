
let input = document.querySelector("#search");
let form = document.querySelector("form");
let resultShow = document.querySelector("#resultShow");

const ACCESS_KEY = "vVK03hVPfxs-_uejFrliH6fcsYdSwxuQMgv8LHVmHLU";

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = input.value.trim();

    if (query === "") {
        return;
    }

    fetchImages(query);
});

async function fetchImages(query) {
    try {
        resultShow.innerHTML = "<p>Finding pretty pictures... 🐾</p>";

        let url = `https://api.unsplash.com/search/photos?page=1&per_page=12&query=${encodeURIComponent(query)}&client_id=${ACCESS_KEY}`;

        let data = await fetch(url);

        if (!data.ok) {
            throw new Error("Unable to fetch images");
        }

        let response = await data.json();

        console.log(response);

        if (response.results.length === 0) {
            resultShow.innerHTML = "<h2>No pictures found 🐱</h2>";
            return;
        }

        show(response.results);

    } catch (error) {
        console.log(error);
        resultShow.innerHTML =
            "<p>Oops! Something went wrong. Please try again.</p>";
    }
}

function show(images) {
    resultShow.innerHTML = "";

    images.forEach((imageData) => {
        let element = document.createElement("img");

        element.src = imageData.urls.regular;
        element.alt = imageData.alt_description || "Unsplash image";
        element.loading = "lazy";

        resultShow.append(element);
    });
}
