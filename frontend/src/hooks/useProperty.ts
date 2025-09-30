import { useState, useEffect } from 'react';
import { Property } from '../types/Property';
import { propertyService } from '../services/propertyService';

interface UsePropertyResult {
  property: Property | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useProperty = (id: string | undefined): UsePropertyResult => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProperty = async () => {
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await propertyService.getById(id);
      setProperty(data);
    } catch (err: any) {
      console.error('Error fetching property:', err);
      setError(err.message || 'Failed to fetch property');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return {
    property,
    loading,
    error,
    refetch: fetchProperty,
  };
};
