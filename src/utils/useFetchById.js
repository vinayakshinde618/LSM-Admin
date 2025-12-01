import { useState, useEffect } from "react";
import { getRecords } from "../services/api.service";

const useFetchById = (endpoint, payload) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const recordId =
        payload?.whereCondition?.id || payload?.whereCondition?.bom_id;
      if (!recordId) return;
      // if (!payload?.whereCondition?.id) return;

      try {
        setLoading(true);
        const response = await getRecords(payload, endpoint);

        if (response?.code == 1) {
          setData(response.data);
        } else {
          setData(null);
          setError("No data found");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, JSON.stringify(payload)]); // Re-run when endpoint or payload changes

  return { data, loading, error };
};

export default useFetchById;
