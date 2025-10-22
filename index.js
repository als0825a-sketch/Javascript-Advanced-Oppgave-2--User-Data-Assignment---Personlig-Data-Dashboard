

const form = document.getElementById("movie-form");
const titleInput = document.getElementById("title");
const genreInput = document.getElementById("genre");
const ratingInput = document.getElementById("rating");
const favoriteInput = document.getElementById("favorite");
const movieList = document.getElementById("movie-list");

const filterBtn = document.getElementById("filter-favorites");
const sortBtn = document.getElementById("sort-rating");
const clearAllBtn = document.getElementById("clear-all");

// Legg til ny film
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const film = {
    title: titleInput.value,
    genre: genreInput.value,
    vurdering: Number(ratingInput.value),
    favorite: favoriteInput.checked,
  };

  leggTilFilm(film);
  form.reset();
  visFilmer();
});

// Vise filmer i lista
function visFilmer(filmer = alleFilmer()) {
  movieList.innerHTML = "";

  if (filmer.length === 0) {
    movieList.innerHTML = "<li>Ingen filmer lagt til ennå</li>";
    return;
  }

  filmer.map(({ id, title, genre, vurdering, favorite }) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${title}</strong> (${genre}) –  ${vurdering}
      ${favorite ? "❤️" : ""}
      <button data-id="${id}" class="delete-btn">Slett</button>
      <button data-id="${id}" class="fav-btn">⭐ Favoritt</button>
    `;
    movieList.appendChild(li);
  });

  // Event listeners til slett/favoritt-knapper
  document.querySelectorAll(".delete-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      slettFilm(btn.dataset.id);
      visFilmer();
    })
  );

  document.querySelectorAll(".fav-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      const film = alleFilmer().find(f => f.id === btn.dataset.id);
      oppdaterFilm(btn.dataset.id, { favorite: !film.favorite });
      visFilmer();
    })
  );
}

// Filtrer favoritter
filterBtn.addEventListener("click", () => {
  const favoritter = filtrerFavoritter();
  visFilmer(favoritter);
});

// Sorter etter vurdering
sortBtn.addEventListener("click", () => {
  const sortert = sorterEtterVurdering();
  visFilmer(sortert);
});

// Slett alle
clearAllBtn.addEventListener("click", () => {
  if (confirm("Er du sikker på at du vil slette alle filmer?")) {
    slettAlleFilmer();
    visFilmer();
  }
});

