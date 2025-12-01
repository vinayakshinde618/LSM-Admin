const formatDate = (dateString, format = "DD-MM-YYYY") => {
    if (!dateString) return ""; // Handle empty values
    const date = new Date(dateString);
    
    // Extract day, month, and year
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = date.getFullYear();

    // Replace format placeholders
    return format
        .replace("DD", day)
        .replace("MM", month)
        .replace("YYYY", year);
};

export default formatDate;