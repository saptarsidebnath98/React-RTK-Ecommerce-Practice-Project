import { useEffect, useState } from "react"
import { useSelector } from "react-redux";

const AlbumList = () => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const isDarkMode = useSelector((state) => state.darkMode.value);


    const albumListStyle = {
        backgroundColor: isDarkMode && "#0d1321",
        color: isDarkMode && "white"
    }

    const getAlbums = async () => {

        try {
            setLoading(true);
            const response = await fetch('https://jsonplaceholder.typicode.com/photos?_start=0&_limit=10');

            if (!response.ok) {
                throw new Error(response.status)
            }

            const data = await response.json();
            setAlbums(data);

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
        <section className="albums-container" style={albumListStyle}>
            {loading && <p>Loading....</p>}
            {albums.map((album) => {

                return (
                    <div key={album.id}>
                        <span>{album.title}</span>
                    </div>
                )
            })}
        </section>
    )
}

export default AlbumList
