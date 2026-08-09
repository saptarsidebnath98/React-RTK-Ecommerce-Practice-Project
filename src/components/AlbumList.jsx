import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { getAlbums } from "../features/albums/albumsSlice";

const AlbumList = () => {

    const isDarkMode = useSelector((state) => state.darkMode.value);
    const {list , status} = useSelector((state) => state.albums);

    const dispatch = useDispatch();

    const albumListStyle = {
        backgroundColor: isDarkMode && "#0d1321",
        color: isDarkMode && "white"
    }


    useEffect(() => {
        dispatch(getAlbums({limit : 5}))
    }, [dispatch])

    if (status === 'failed') return <p>{status}</p>

    return (
        <section className="albums-container" style={albumListStyle}>
            {status === 'loading' && <p>Loading....</p>}
            {list.map((album) => {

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
