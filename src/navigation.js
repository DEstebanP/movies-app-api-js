import { getTrendingPreview, getMoviesGenres, getMoviesByCategory, getSeriesByCategory, getMoviesAndSeriesBySearch, getTrends, getMovieById, getMovieHome, getPopularPreview, getSeriesGenres, getMovieSectionTrailer, getCastSectionTrailer, getSerieById, getMovieTrailer} from "./main.js";
import * as Node from "./nodes.js";

// Add event listener
window.addEventListener('DOMContentLoaded', navigator, false);
window.addEventListener('hashchange', navigator, false);
Node.headerLogo.addEventListener('click', () => location.hash = "#home");

// Hide header when scrolling down, show it back when scrolling up
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        Node.header.classList.add('header--hidden');
    } else {
        Node.header.classList.remove('header--hidden');
    }
    lastScrollY = currentScrollY;
}, {passive: true});
// Track in-app navigations: in a hash-based SPA document.referrer never changes,
// so we count hashchange events to know if there is somewhere to go back to.
let internalNavigations = 0;
window.addEventListener('hashchange', () => internalNavigations++);
Node.arrowBack.forEach(arrow => {
    arrow.addEventListener('click', () => {
        if (internalNavigations > 0) {
            internalNavigations--;
            history.back();
        } else {
            location.hash = '#home';
        }
        Node.searchInputExplore.value = '';
    });
})
Node.trendingBtn.forEach(btn => btn.addEventListener('click', () => location.hash = "#trends"))
Node.searchFormExplore.addEventListener('submit', (e) => {
    e.preventDefault();
    location.hash = "#search=" + Node.searchInputExplore.value;
});
// X from trailer player
Node.trailerIcon.addEventListener('click', () => {
    Node.trailerPlayer.classList.add('inactive');
    Node.trailerVideo.src = '';
});
Node.filmDetailTrailer.addEventListener('click', () => {
    const [_, search] = location.hash.split('=');
    const [media_type, id] = search.split('/');
    getMovieTrailer(id, media_type);
    Node.trailerPlayer.classList.remove('inactive');
})
Node.sectionExplore.addEventListener('click', () => location.hash = '#explore=movies');

Node.exploreBtn.addEventListener('click', () => location.hash = '#explore=movies');

// Change between movies and series genres
Node.moviesGenresBtn.addEventListener('click', styleExploreMoviesBtn);
function styleExploreMoviesBtn() {
    location.hash = '#explore=movies'

    Node.moviesGenresBtn.style.backgroundColor = '#F1EEF5';
    Node.moviesGenresBtn.style.color = '#000000';

    Node.seriesGenresBtn.style.backgroundColor = 'transparent';
    Node.seriesGenresBtn.style.color = '#F1EEF5';
}
Node.seriesGenresBtn.addEventListener('click', styleExploreSeriesBtn);
function styleExploreSeriesBtn() {
    location.hash = '#explore=tv'
    Node.seriesGenresBtn.style.backgroundColor = '#F1EEF5';
    Node.seriesGenresBtn.style.color = '#000000';

    Node.moviesGenresBtn.style.backgroundColor = 'transparent';
    Node.moviesGenresBtn.style.color = '#F1EEF5';
}

//Infinite scroll
const infiniteScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            isNotMaxPage()
        }
    })
})
infiniteScrollObserver.observe(Node.infiniteScrollRef);
let infiniteScrollPage = 1;
let infiniteScrollFunction;
let maxPages;
let isLoadingMore = false;
async function isNotMaxPage() {
    if (isLoadingMore || !infiniteScrollFunction || !maxPages) return;
    isLoadingMore = true;
    const maxPage = await maxPages;
    if (!maxPage || infiniteScrollPage >= maxPage) {
        isLoadingMore = false;
        return;
    }

    infiniteScrollPage++;
    const [fun, param] = infiniteScrollFunction;
    try {
        if (param) {
            await fun(param, {page: infiniteScrollPage});
        } else {
            await fun({page: infiniteScrollPage});
        }
    } catch (err) {
        console.error(err);
    } finally {
        isLoadingMore = false;
    }
}
//
function smoothScroll() {
    const currentScroll = document.documentElement.scrollTop || document.body.scrollTop;
    if (currentScroll > 0) {
        window.requestAnimationFrame(smoothScroll);
        window.scrollTo (0,currentScroll - (currentScroll/5));
    }
};
function navigator() {
    infiniteScrollPage = 1;
    smoothScroll();
    if (location.hash.startsWith('#trends')) {
        trendsPage();
    } else if (location.hash.startsWith('#explore')) {
        explorePage();
    } else if (location.hash.startsWith('#movie=')) {
        movieDetailsPage();
    } else if (location.hash.startsWith('#category=')) {
        categoryPage();
    } else if (location.hash.startsWith('#search=')) {
        searchPage();
    } else {
    homePage();
    }
}


function homePage() {

    Node.sectionImg.classList.remove('inactive');
    Node.sectionTrending.classList.remove('inactive');
    Node.sectionTrailer.classList.remove('inactive');
    Node.sectionPopular.classList.remove('inactive');
    Node.sectionExplore.classList.remove('inactive');
    Node.trendingFilmList.classList.remove('section-trending__filmList--categories');
    Node.trendingTitle.classList.remove('inactive');
    Node.trendingBtn.forEach(btn => btn.classList.remove('inactive'));

    Node.searchResultsHeader.classList.add('inactive');
    Node.sectionCategories.classList.add('inactive');
    Node.sectionFilmDetail.classList.add('inactive');
    Node.trailerPlayer.classList.add('inactive');
    Node.exploreBtn.classList.remove('inactive');
    Node.infiniteScrollRef.classList.add('inactive');
    Node.header.style.backgroundColor = 'rgba(30, 29, 27, 0.25)';
    Node.movieDetailImg.style.backgroundImage = '';
    getMovieHome();
    getTrendingPreview();
    getMovieSectionTrailer();
    getPopularPreview();
}

function categoryPage() {
    Node.sectionImg.classList.add('inactive');
    Node.sectionTrailer.classList.add('inactive');
    Node.sectionPopular.classList.add('inactive');
    Node.sectionExplore.classList.add('inactive');
    Node.sectionCategories.classList.add('inactive');
    Node.sectionFilmDetail.classList.add('inactive');
    Node.exploreBtn.classList.add('inactive');
    Node.trendingBtn.forEach(btn => btn.classList.add('inactive'));
    Node.trailerPlayer.classList.add('inactive');

    Node.searchResultsHeader.classList.remove('inactive');
    Node.searchResultsHeader.style.marginBottom = '20px';
    Node.searchFormExplore.classList.add('inactive');
    Node.exploreTitle.classList.remove('inactive');
    Node.exploreSubtitle.classList.remove('inactive');
    Node.infiniteScrollRef.classList.remove('inactive');

    Node.sectionTrending.classList.remove('inactive');
    Node.trendingFilmList.classList.add('section-trending__filmList--categories');
    Node.trendingTitle.classList.add('inactive');
    Node.header.style.backgroundColor = '#090911';
    Node.movieDetailImg.style.backgroundImage = '';
    
    const [_, contentDescription] = location.hash.split('=');
    const [media_type, genreId, genreName] = contentDescription.split('/');
    Node.exploreSubtitle.innerText = decodeURIComponent(genreName);
    if (media_type == 'movies') {
        maxPages = getMoviesByCategory(genreId)
        infiniteScrollFunction = [getMoviesByCategory, genreId]
    } else {
        maxPages = getSeriesByCategory(genreId)
        infiniteScrollFunction = [getSeriesByCategory, genreId]
    }
}

function searchPage() {
    Node.exploreTitle.classList.add('inactive');
    Node.sectionImg.classList.add('inactive');
    Node.sectionTrailer.classList.add('inactive');
    Node.sectionPopular.classList.add('inactive');
    Node.sectionExplore.classList.add('inactive');
    Node.sectionCategories.classList.add('inactive');
    Node.sectionFilmDetail.classList.add('inactive');
    Node.exploreBtn.classList.add('inactive');
    Node.trendingBtn.forEach(btn => btn.classList.add('inactive'));
    Node.trailerPlayer.classList.add('inactive');

    Node.searchResultsHeader.classList.remove('inactive');
    Node.searchResultsHeader.style.marginBottom = '20px';
    Node.exploreTitle.classList.remove('inactive');
    Node.exploreSubtitle.classList.remove('inactive');
    Node.infiniteScrollRef.classList.remove('inactive');

    Node.sectionTrending.classList.remove('inactive');
    Node.trendingFilmList.classList.add('section-trending__filmList--categories');
    Node.trendingTitle.classList.add('inactive');
    Node.header.style.backgroundColor = '#090911';
    Node.movieDetailImg.style.backgroundImage = '';

    const [_, search] = location.hash.split('=');
    const query = decodeURI(search).replace(new RegExp(" ", "g"), "+");
    Node.exploreSubtitle.innerText = `Results for ${decodeURI(search)}`;
    maxPages = getMoviesAndSeriesBySearch(query)

    infiniteScrollFunction = [getMoviesAndSeriesBySearch, query]
}

function movieDetailsPage() {
    Node.sectionImg.classList.add('inactive');
    Node.searchResultsHeader.classList.add('inactive');
    Node.sectionTrending.classList.add('inactive');
    Node.sectionTrailer.classList.add('inactive');
    Node.sectionPopular.classList.add('inactive');
    Node.sectionExplore.classList.add('inactive');
    Node.sectionCategories.classList.add('inactive');
    Node.searchResultsHeader.classList.add('inactive');
    Node.trailerPlayer.classList.add('inactive');

    Node.sectionFilmDetail.classList.remove('inactive');
    Node.header.style.backgroundColor = '#090911';

    const [_, movieData] = location.hash.split('=');
    const [media_type, id] = movieData.split('/');
    media_type == 'movie' ? getMovieById(id) : getSerieById(id);
    
}

function explorePage() {
    Node.exploreBtn.classList.add('inactive');
    Node.sectionImg.classList.add('inactive');
    Node.sectionTrending.classList.add('inactive');
    Node.sectionTrailer.classList.add('inactive');
    Node.sectionPopular.classList.add('inactive');
    Node.sectionExplore.classList.add('inactive');
    Node.sectionFilmDetail.classList.add('inactive');

    Node.searchResultsHeader.classList.remove('inactive');
    Node.searchFormExplore.classList.remove('inactive');
    Node.exploreTitle.classList.add('inactive');
    Node.exploreSubtitle.classList.add('inactive');
    Node.trailerPlayer.classList.add('inactive');
    
    Node.sectionCategories.classList.remove('inactive');
    Node.header.style.backgroundColor = '#090911';
    Node.movieDetailImg.style.backgroundImage = '';
    
    const isExploreForMovies = location.hash == '#explore=movies'
    if (isExploreForMovies) {
        getMoviesGenres();
        styleExploreMoviesBtn();
    } else {
        getSeriesGenres();
        styleExploreSeriesBtn();
    }
}

function trendsPage() {
    Node.exploreBtn.classList.remove('inactive');
    Node.sectionImg.classList.add('inactive');
    Node.sectionTrailer.classList.add('inactive');
    Node.sectionPopular.classList.add('inactive');
    Node.sectionExplore.classList.add('inactive');
    Node.sectionFilmDetail.classList.add('inactive');
    Node.sectionCategories.classList.add('inactive');

    Node.searchResultsHeader.classList.remove('inactive');
    Node.searchResultsHeader.style.marginBottom = '0';
    Node.exploreTitle.classList.add('inactive');
    Node.exploreSubtitle.classList.add('inactive');
    Node.searchFormExplore.classList.add('inactive');
    
    Node.infiniteScrollRef.classList.remove('inactive');
    Node.sectionTrending.classList.remove('inactive');
    Node.trendingFilmList.classList.add('section-trending__filmList--categories');
    Node.trendingTitle.classList.remove('inactive');
    Node.trendingBtn.forEach(btn => btn.classList.add('inactive'));
    Node.trailerPlayer.classList.add('inactive');
    Node.header.style.backgroundColor = '#090911';
    Node.movieDetailImg.style.backgroundImage = '';
    maxPages = getTrends();
    infiniteScrollFunction = [getTrends]
}
