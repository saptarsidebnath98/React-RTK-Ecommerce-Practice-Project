import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getImages } from "../features/imageList/imageSlice";

const ImageList = () => {

    const isDarkMode = useSelector((state) => state.darkMode.value);
    const {list , status} = useSelector((state) => state.imageList);


    const albumListStyle = {
        backgroundColor: isDarkMode && "#0d1321",
        color: isDarkMode && "white"
    }

    const dispatch = useDispatch();

    useEffect(() => {
       dispatch(getImages());
    }, [dispatch])

     if (status === 'failed') return <p>{status}</p>
  return (
    <section className="characters-container" style={albumListStyle}>
            {status === 'loading' && <p>Loading....</p>}
            {list.map((character) => {

                return (
                    <div key={character.id} className="character_img_container">
                        <img src={character.download_url} alt={character.author}/>
                    </div>
                )
            })}
        </section>
  )
}

export default ImageList
