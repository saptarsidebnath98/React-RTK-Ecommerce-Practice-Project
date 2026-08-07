import Search from "./Search";
import { useDispatch, useSelector } from 'react-redux'
import {toggleMode} from '../features/darkMode/darkModeSlice.js';

const Navbar = ({ text, handleTextChange}) => {

    const isDarkMode = useSelector((state) => state.darkMode.value);
    const dispatch = useDispatch();

    const navStyle = {
        backgroundColor : isDarkMode && "#10091d",
        color : isDarkMode && "white" 
    }

    return (
        <div className="navbar" style={navStyle}>
            <div>
                <h1>E-commerce Website</h1>
            </div>
            <div>
                <Search text={text} handleTextChange={handleTextChange}/>
                <button id="toggle_mode_button" title={`Switch to ${isDarkMode ? "Light" : "Dark"} Mode`} onClick={() => dispatch(toggleMode())}>{isDarkMode ? "🌚" : "🌞"}</button>
            </div>
        </div>
    )
}

export default Navbar
