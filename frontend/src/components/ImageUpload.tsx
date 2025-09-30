import React, { useState } from 'react';
import { uploadFile } from '../services/api';

interface ImageUploadProps {
  onUploadSuccess: (imageUrl: string) => void;
  currentImageUrl?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onUploadSuccess, currentImageUrl }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string>(currentImageUrl || '');

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('L\'image est trop grande. Taille maximum : 5MB');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    setUploading(true);
    try {
      const imageUrl = await uploadFile(file);
      onUploadSuccess(imageUrl);
      alert('Image téléchargée avec succès !');
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(error.response?.data?.error || 'Erreur lors du téléchargement');
      setPreview(currentImageUrl || '');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <label style={{
          padding: '10px 20px',
          backgroundColor: uploading ? '#ccc' : '#28a745',
          color: 'white',
          borderRadius: '4px',
          cursor: uploading ? 'not-allowed' : 'pointer',
          display: 'inline-block',
          fontWeight: 'bold'
        }}>
          {uploading ? 'Téléchargement...' : '📁 Choisir une image'}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading}
            style={{ display: 'none' }}
          />
        </label>
        
        {preview && (
          <img
            src={preview}
            alt="Preview"
            style={{
              width: '100px',
              height: '80px',
              objectFit: 'cover',
              borderRadius: '4px',
              border: '2px solid #ddd'
            }}
          />
        )}
      </div>
      
      <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>
        Formats acceptés : JPG, PNG, GIF, WebP (max 5MB)
      </p>
    </div>
  );
};

export default ImageUpload;
