import { useRef} from "react"

const Search = ({text, handleTextChange}) => {
   
    const inputRef = useRef(null);


    const handleFocusSearch = () => {
        inputRef.current.focus();
    }

  return (
    <div>
      <input type="text" ref={inputRef} value={text} onChange={handleTextChange} placeholder="Search by product name..."/>
      <button onClick={handleFocusSearch}>Focus on Search</button>
    </div>
  )
}

export default Search
