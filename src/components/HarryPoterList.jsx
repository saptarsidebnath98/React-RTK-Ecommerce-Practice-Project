import { useEffect, useState } from "react";

const HarryPotterList = () => {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // const isDarkMode = useSelector((state) => state.darkMode.value);


    // const albumListStyle = {
    //     backgroundColor: isDarkMode && "#0d1321",
    //     color: isDarkMode && "white"
    // }

    const getAlbums = async () => {

        try {
            setLoading(true);
            const response = await fetch('https://hp-api.onrender.com/api/characters');

            if (!response.ok) {
                throw new Error(response.status)
            }

            const data = await response.json();
            setCharacters(data);
            console.log(data);

        } catch (error) {
            console.log(error);
            setError(error);
        } finally {
            setLoading(false);
        }

    }


    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAlbums()
    }, [])

    if (error) return <p>{error}</p>
  return (
    <section className="characters-container">
            {loading && <p>Loading....</p>}
            {characters.filter((character) => character.image).map((character) => {

                return (
                    <div key={character.id} className="character_img_container">
                        <img src={character.image} alt={character.name}/>
                    </div>
                )
            })}
        </section>
  )
}

export default HarryPotterList
