import React from "react";

const DocumentPreview = ({ 
  documents = [], 
  onRemove, 
  loading = false,
  baseURL = "", // Pass baseURL as prop for flexibility
  showRemoveButton = true // Control remove button visibility
}) => {
  // Ensure documents is always an array
  const safeDocuments = Array.isArray(documents) ? documents : [];

  // Default thumbnails (you can also pass these as props)
  const pdfThumbnail = "/assets/pdf-format-file-template-your-design_97886-11001.jpg";
  const excelThumbnail = "/assets/Microsoft_Office_Excel_Logo_512px.png";
  const defaultThumbnail = "/assets/default-document.png";

  const getFileType = (filePath) => {
    if (!filePath) return 'unknown';
    
    const lowerPath = filePath.toLowerCase();
    if (lowerPath.endsWith(".pdf")) return 'pdf';
    if (lowerPath.includes("vnd.ms-excel") || 
        lowerPath.includes("vnd.openxmlformats-officedocument.spreadsheetml.sheet") ||
        lowerPath.endsWith(".xlsx") || lowerPath.endsWith(".xls")) {
      return 'excel';
    }
    if (lowerPath.endsWith(".doc") || lowerPath.endsWith(".docx")) return 'word';
    if (lowerPath.match(/\.(jpg|jpeg|png|gif|bmp|webp)$/)) return 'image';
    return 'unknown';
  };

  const getThumbnailSrc = (doc) => {
    const filePath = doc?.path;
    const fileType = getFileType(filePath);
    
    switch (fileType) {
      case 'pdf':
        return pdfThumbnail;
      case 'excel':
        return excelThumbnail;
      case 'image':
        return `${baseURL}${filePath}`;
      default:
        return defaultThumbnail;
    }
  };

  const handlePreview = (doc) => {
    const filePath = doc?.path;
    const fileType = getFileType(filePath);
    
    if (fileType === 'image') {
      // Open image in new tab or modal
      window.open(`${baseURL}${filePath}`, '_blank');
    } else {
      // For non-image files, download or open based on your requirement
      window.open(`${baseURL}${filePath}`, '_blank');
    }
  };

  return (
    <div className="d-flex flex-wrap gap-2 mt-2">
      {loading && (
        <div style={{ width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="spinner-border spinner-border-sm text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {safeDocuments.map((doc, index) => (
        <span key={index} style={{ marginRight: "8px", position: 'relative' }}>
          <img
            src={getThumbnailSrc(doc)}
            alt={doc?.title || "Document"}
            width={80}
            height={80}
            style={{ cursor: 'pointer', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = defaultThumbnail;
            }}
            onClick={() => handlePreview(doc)}
            title={doc?.title || "Click to view"}
          />
          
          {showRemoveButton && onRemove && (
            <button
              onClick={() => onRemove(index)}
              style={{
                position: 'absolute',
                top: -5,
                right: -5,
                background: 'red',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
              title="Remove document"
            >
              ×
            </button>
          )}
        </span>
      ))}

      {/* {safeDocuments.length === 0 && !loading && (
        <div className="text-muted small">No documents uploaded</div>
      )} */}
    </div>
  );
};

export default DocumentPreview;