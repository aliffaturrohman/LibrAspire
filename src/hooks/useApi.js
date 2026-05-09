import { useState, useCallback } from 'react';

export const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const request = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFunc(...args);
      setData(result);
      return result;
    } catch (err) {
      const data = err.response?.data;
      // Handle Laravel validation errors (422)
      let message = 'Something went wrong';
      
      if (data?.errors) {
        // Get the first error message from the errors object
        message = Object.values(data.errors).flat()[0];
      } else if (data?.message) {
        message = data.message;
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunc]);

  return { data, error, loading, request };
};
