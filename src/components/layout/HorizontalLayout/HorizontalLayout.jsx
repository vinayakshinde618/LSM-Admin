import Footer from "./Footer";
import Header from "./Header";


const HorizontalLayout = ({ children }) => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Header/>
            <main className="flex-grow-1 container py-4">{children}</main>
            <Footer />
        </div>
    );
};

export default HorizontalLayout;
