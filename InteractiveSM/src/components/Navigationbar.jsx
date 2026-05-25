export default function Navigationbar({ currentPage, setCurrentPage }) {

    return (

        <div className="navigationbar">

            <button
                className={
                    currentPage === "home"
                    ? "nav-button active"
                    : "nav-button"
                }
                onClick={() => setCurrentPage("home")}
            >
                🏠
            </button>


            <button
                className={
                    currentPage === "profile"
                    ? "nav-button active"
                    : "nav-button"
                }
                onClick={() => setCurrentPage("profile")}
            >
                👤
            </button>

        </div>
    );
}