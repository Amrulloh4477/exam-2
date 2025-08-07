const movies = [
  {
    title: "Patton Oswalt: Annihilation",
    rating: 7.4,
    year: 2017,
    duration: 66,
    genre: "Uncategorized",
  },
  {
    title: "New York Doll",
    rating: 7.9,
    year: 2005,
    duration: 75,
    genre: "Documentary Music",
  },
  {
    title: "Mickey's Magical Christmas",
    rating: 6.8,
    year: 2001,
    duration: 65,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "And Then I Go",
    rating: 7.6,
    year: 2017,
    duration: 99,
    genre: "Drama",
  },
  {
    title: "An Extremely Goofy Movie",
    rating: 6.4,
    year: 2000,
    duration: 79,
    genre: "Animation Comedy Family",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
  {
    title: "Peter Rabbit",
    rating: 6.6,
    year: 2018,
    duration: 95,
    genre: "Adventure Animation Comedy",
  },
];

function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} hr ${m} min`;
}

function renderMovies(list) {
  const container = document.getElementById("movieList");
  container.innerHTML = "";
  list.forEach((movie) => {
    container.innerHTML += `
        <div class="card">
          <img src="./p.png" alt="Movie">
          <h3>${movie.title}</h3>
          <p>${movie.rating} &nbsp;&nbsp; ${
      movie.year
    } &nbsp;&nbsp; ${formatDuration(movie.duration)}</p>
          <p>${movie.genre}</p>
          <button class="more-info">More info</button>
        </div>
      `;
  });
}

function sortMovies(type) {
  let sorted = [...movies];
  switch (type) {
    case "az":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "za":
      sorted.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "new":
      sorted.sort((a, b) => b.year - a.year);
      break;
    case "old":
      sorted.sort((a, b) => a.year - b.year);
      break;
    case "low":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
  }
  renderMovies(sorted);
}

function searchMovies() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const filtered = movies.filter((m) => m.title.toLowerCase().includes(input));
  renderMovies(filtered);
}


renderMovies(movies);
