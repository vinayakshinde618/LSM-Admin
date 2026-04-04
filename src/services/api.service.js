export const baseURL = import.meta.env.VITE_API_BASE_URL;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { "Authorization": `Bearer ${token}` } : {};
};
// export const baseURL = "http://localhost:1000/";
export const imageURL = baseURL + "uploads/";
export const apiUrl = baseURL + "api";
export const api = apiUrl;

export const saveRecords = async (payload, endpoint) => {
  try {
    const schema = localStorage.getItem("schema");

    const updatedPayload = {
      ...payload,
      schema: schema,
    };

    // Fetch token from localStorage
    const response = await fetch(apiUrl + endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(updatedPayload),
    });
    return response.json();
  } catch (error) {
    console.error("fetahcData Error fetching data:", error);
    throw error;
  }
};

export const getRecords = async (payload, endpoint, include_schema = true) => {
  try {
    const schema = localStorage.getItem("schema") || 'public';

    // const updatedPayload = {
    //   ...payload,
    //   schema: schema,
    // };
    const updatedPayload = include_schema ? { ...payload, schema } : payload;

    // Fetch token from localStorage
    const response = await fetch(apiUrl + endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(updatedPayload),
    });
    return response.json();
  } catch (error) {
    console.error("fetahcData Error fetching data:", error);
    throw error;
  }
};

/**
 * GET request handler — appends query params from the payload object onto the URL.
 * @param {object} params   - key/value pairs that become ?key=value&... on the URL
 * @param {string} endpoint - path after /api  (e.g. "/dashboard/summary/1/1")
 * @returns {Promise<any>}  - parsed JSON response
 */
export const getRecordsGet = async (params = {}, endpoint) => {
  try {
    // Build query string from params object (skip empty values)
    const query = Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null && value !== "")
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join("&");

    const fullUrl = apiUrl + endpoint + (query ? `?${query}` : "");

    const response = await fetch(fullUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
    });

    return response.json();
  } catch (error) {
    console.error("getRecordsGet Error fetching data:", error);
    throw error;
  }
};

export const uploadExelFile = async (
  folderPath,
  file,
  endpoint,
  options = {}
) => {
  try {
    console.log("Upload starting...", { file, endpoint, options });

    const formData = new FormData();

    if (options.useSchemaPayload) {
      const schema = localStorage.getItem("schema");
      const userId = localStorage.getItem("userId");
      if (!schema) {
        throw new Error("Schema not found in localStorage");
      }
      if (!userId) {
        throw new Error("User ID not found in localStorage");
      }
      formData.append("schema_name", schema);
      formData.append("created_by", userId);
      formData.append("file", file);
    } else {
      formData.append("folderPath", folderPath || "");
      formData.append("file", file);
    }

    // Add any additional data
    if (options.additionalData) {
      Object.entries(options.additionalData).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    const apiUrlToUse = options.usePythonApi ? pythonApiUrl : apiUrl;
    const fullUrl = apiUrlToUse + endpoint;

    console.log("Full URL:", fullUrl);

    const response = await fetch(fullUrl, {
      method: "POST",
      body: formData,
      // credentials: 'include' // Uncomment if you need to send cookies
    });

    console.log("Response received:", response.status);

    if (!response.ok) {
      let errorMessage = `Server error: ${response.status} ${response.statusText}`;

      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch (e) {
        // If response is not JSON, try to get text
        try {
          const errorText = await response.text();
          if (errorText) errorMessage = errorText;
        } catch (textError) {
          // Ignore if we can't get text either
        }
      }

      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log("Upload successful:", data);
    return data;
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};

export const downloadFile = async (endpoint, options = {}) => {
  try {
    const { usePythonApi = false, fileName = "download.xlsx" } = options;

    // Determine which API URL to use
    const apiUrlToUse = usePythonApi ? pythonApiUrl : apiUrl;

    // Sending GET request to backend
    const response = await fetch(apiUrlToUse + endpoint, {
      method: "GET",
      headers: {
        // Add any required headers here
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    // Get the blob from the response
    const blob = await response.blob();

    // Create a download link and trigger the download
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();

    // Clean up
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);

    return { success: true };
  } catch (error) {
    console.error("Error downloading file:", error);
    throw error; // Propagate the error for handling
  }
};

// export default DownloadExcel;
