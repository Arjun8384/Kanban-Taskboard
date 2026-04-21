import PropTypes from "prop-types";

function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search tasks..."
      onChange={e => setSearch(e.target.value)}
    />
  );
}

SearchBar.propTypes = {
  setSearch: PropTypes.func.isRequired
};
export default SearchBar;