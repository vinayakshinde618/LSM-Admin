 const formatDate = (isoString) => {
    if (!isoString) return ""; // Handle null or undefined values

    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two digits
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two digits

    return `${year}-${month}-${day}`; // Returns YYYY-MM-DD
};
export default formatDate;