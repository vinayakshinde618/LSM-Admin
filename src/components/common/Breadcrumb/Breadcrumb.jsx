import { useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function CustomBreadcrumb({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  useLayoutEffect(() => {
    const contentContainer = document.querySelector(".scroller-wrapper");
    if (contentContainer) {
      contentContainer.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Capitalize first letter of each segment
  const capitalizeFirstLetter = (text) =>
    text
      ? text
          .split("-") // Split words by hyphen
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
          .join(" ") // Join words back with spaces
      : "Dashboard";
  const filteredSegments = pathSegments.filter((segment) => isNaN(segment));
  // Get the current page (last segment in the path)
  const currentPage = capitalizeFirstLetter(
    filteredSegments[filteredSegments.length - 1]
  );

  // Determine the parent page (second to last segment, like 'Customers' for '/customers/create-customer')
  const parentPage =
    filteredSegments.length > 1
      ? capitalizeFirstLetter(filteredSegments[filteredSegments.length - 2])
      : "";

  // Build the dynamic breadcrumb
  const breadcrumb = [
    // Always include the "Home" link
    <li className="breadcrumb-item" key="home">
      {/* <Link to="/">
        <span className="fw-bold me-2 text-muted">Home</span>
      </Link> */}
      <span
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
        className="fw-bold me-2 text-muted">
        Home
      </span>
    </li>,
  ];

  // Add the parent page (like 'Customers') if available
  if (parentPage) {
    breadcrumb.push(
      <>
        <span className="mx-1 text-black">»</span>
        <li className="breadcrumb-item" key="parent">
          <Link to={`/${filteredSegments.slice(0, -1).join("/")}`}>
            {parentPage}
          </Link>
        </li>
      </>
    );
  }

  // Add the current page (not a link, as it is the active page)
  breadcrumb.push(
    <>
      {/* <span className='mx-1 text-black'>»</span>
           <li className="breadcrumb-item active" key="current">
                <Link to={`/${pathSegments.join('/')}`}>{currentPage}</Link>
            </li> */}
    </>
  );

  return (
    <div className="bg-white border px-4 py-2 d-flex align-items-center justify-content-between">
      <div className="scroller-wrapper">
        <span className="fw-bold me-2 text-muted">{currentPage}</span>
        <span className="text-muted">|</span>
        <nav
          className="mb-3 ms-2 d-inline-flex align-items-center mt-3 text-black"
          aria-label="breadcrumb">
          <ol className="breadcrumb mb-0 text-muted">{breadcrumb}</ol>
        </nav>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default CustomBreadcrumb;
