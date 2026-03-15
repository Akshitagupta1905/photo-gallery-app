import {
  useState,
  useReducer,
  useEffect,
  useMemo,
  useCallback
} from "react";

import useFetchPhotos from "../hooks/useFetchPhotos";


function favouriteReducer(state, action) {

  switch (action.type) {

    case "ADD_FAV":
      return [...state, action.payload];

    case "REMOVE_FAV":
      return state.filter((photo) => photo.id !== action.payload.id);

    default:
      return state;

  }

}


function Gallery() {

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favourites")) || []
  );

  const { photos, loading, error } = useFetchPhotos();


  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);


  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);


  const filteredPhotos = useMemo(() => {

    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );

  }, [photos, search]);


  function toggleFavourite(photo) {

    const exists = favourites.find((item) => item.id === photo.id);

    if (exists) {
      dispatch({ type: "REMOVE_FAV", payload: photo });
    } else {
      dispatch({ type: "ADD_FAV", payload: photo });
    }

  }


  if (loading) {
    return <p className="text-center mt-10">Loading photos...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center">{error}</p>;
  }


  return (

    <div className="p-6">

      <input
        type="text"
        placeholder="Search by author..."
        className="border p-2 w-80 mx-auto block mb-6"
        onChange={handleSearch}
      />

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

        {filteredPhotos.map((photo) => {

          const isFav = favourites.find((item) => item.id === photo.id);

          return (

            <div key={photo.id} className="border rounded shadow">

              <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-48 object-cover"
              />

              <div className="p-3 flex justify-between items-center">

                <p>{photo.author}</p>

                <button
                  onClick={() => toggleFavourite(photo)}
                  className="text-xl"
                >
                  {isFav ? "❤️" : "🤍"}
                </button>

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default Gallery;