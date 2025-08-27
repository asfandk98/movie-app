const APIURL = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH = "https://image.tmdb.org/t/p/w1280";
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?api_key=04c35731a5ee918f014970082a0088b1&query=";

async function getMovies(url) {
    const resp = await fetch(url);
    const respData = await resp.json();
    getMovieData(respData.results);
}

// Function to render movies
function getMovieData(movies) {
    let dataHTML = '';

    movies.forEach((movie) => {
        dataHTML += `
        <div class="moviecontent">
            <div class="image">
                <img src="${movie.poster_path ? IMGPATH + movie.poster_path : 'https://cheapdubaihotels.com/assets/images/gallery/hotel-pic-slider.jpg'}" alt="${movie.title}" />
            </div>
            <div class="content">
                <h2>${movie.title}</h2>
                <p>${movie.overview ? movie.overview.substring(0, 100) + '...' : 'No description available.'}</p>
            </div>
        </div>`;
    });

    document.querySelector("#movies").innerHTML = dataHTML;
}

// Initial call
getMovies(APIURL);

async function searchMovies(inputEl) {
    const query = inputEl.value.trim();
    if (query.length > 2) { // only search if more than 2 chars
        const resp = await fetch(`${SEARCHAPI}${query}`);
        const data = await resp.json();
        getMovieData(data.results);
    } else {
        getMovies(APIURL); // reset to default if input is empty
    }
}
