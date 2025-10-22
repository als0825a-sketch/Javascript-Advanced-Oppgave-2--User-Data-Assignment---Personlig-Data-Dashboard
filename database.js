

function alleFilmer() {
  return JSON.parse(localStorage.getItem("filmer")) || [];
}

function lagreFilmer(filmer) {
  localStorage.setItem("filmer", JSON.stringify(filmer));
}

function leggTilFilm(film) {
  const filmer = alleFilmer();
  film.id = crypto.randomUUID();
  filmer.push(film);
  lagreFilmer(filmer);
}

function slettFilm(id) {
  const filmer = alleFilmer().filter(film => film.id !== id);
  lagreFilmer(filmer);
}

function slettAlleFilmer() {
  localStorage.removeItem("filmer");
}

function oppdaterFilm(id, oppdatertData) {
  const filmer = alleFilmer().map(film =>
    film.id === id ? { ...film, ...oppdatertData } : film
  );
  lagreFilmer(filmer);
}

function filtrerFavoritter() {
  return alleFilmer().filter(film => film.favorite);
}

function sorterEtterVurdering() {
  return alleFilmer().sort((a, b) => b.vurdering - a.vurdering);
}



