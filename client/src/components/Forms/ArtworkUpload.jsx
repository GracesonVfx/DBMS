// client/src/components/Forms/ArtworkUpload.jsx
import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud, FiImage, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../services/api';
import FormField from './FormField';

const UploadSection = styled.div`
  margin-top: 2rem;
`;

const DropZone = styled(motion.div)`
  border: 2px dashed ${({ $isDragActive, $hasFile, theme }) =>
    $hasFile ? theme.colors.moss : $isDragActive ? theme.colors.gold : theme.colors.sage};
  border-radius: 16px;
  padding: ${({ $hasFile }) => ($hasFile ? '1rem' : '3rem 2rem')};
  text-align: center;
  cursor: pointer;
  background: ${({ $isDragActive, theme }) =>
    $isDragActive ? 'rgba(45, 80, 22, 0.04)' : 'rgba(255, 255, 255, 0.5)'};
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.moss};
    background: rgba(45, 80, 22, 0.03);
  }
`;

const DropIcon = styled.div`
  width: 64px;
  height: 64px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: rgba(45, 80, 22, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    width: 28px;
    height: 28px;
    color: ${({ theme }) => theme.colors.moss};
  }
`;

const DropText = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textLight};
  
  strong {
    color: ${({ theme }) => theme.colors.moss};
  }
`;

const DropHint = styled.p`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 0.5rem;
`;

const PreviewContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const PreviewImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  border: 2px solid ${({ theme }) => theme.colors.sand};
`;

const PreviewInfo = styled.div`
  flex: 1;
  
  .filename {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.9rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.bark};
  }
  
  .filesize {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const RemoveButton = styled(motion.button)`
  padding: 0.5rem;
  border-radius: 50%;
  background: rgba(198, 40, 40, 0.08);
  color: ${({ theme }) => theme.colors.error};
  cursor: pointer;
  
  &:hover {
    background: rgba(198, 40, 40, 0.15);
  }
`;

const MetadataGrid = styled.div`
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 1rem 2rem;
  margin-top: 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.cream};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.forest}, ${({ theme }) => theme.colors.moss});
  border: none;
  border-radius: 8px;
  cursor: pointer;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

function ArtworkUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [metadata, setMetadata] = useState({
    title: '',
    description: '',
    medium: '',
    dimensions: '',
    yearCreated: '',
    startingPrice: '',
    category: '',
    tags: '',
  });

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.tiff'] },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024,
  });

  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  const updateMeta = (field, value) => {
    setMetadata((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !metadata.title) {
      toast.error('Please add an artwork and title');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('artwork', file);
      Object.entries(metadata).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      const result = await api.uploadArtwork(formData);
      toast.success('Artwork uploaded successfully!');
      
      // Reset form
      setFile(null);
      setPreview(null);
      setMetadata({
        title: '', description: '', medium: '', dimensions: '',
        yearCreated: '', startingPrice: '', category: '', tags: '',
      });

      onUploadSuccess?.(result.artwork);
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <UploadSection>
      <form onSubmit={handleSubmit}>
        <DropZone
          {...getRootProps()}
          $isDragActive={isDragActive}
          $hasFile={!!file}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <input {...getInputProps()} />
          
          <AnimatePresence mode="wait">
            {file ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <PreviewContainer>
                  <PreviewImage src={preview} alt="Preview" />
                  <PreviewInfo>
                    <div className="filename">{file.name}</div>
                    <div className="filesize">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </div>
                  </PreviewInfo>
                  <RemoveButton
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeFile(); }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FiX size={18} />
                  </RemoveButton>
                </PreviewContainer>
              </motion.div>
            ) : (
              <motion.div
                key="dropzone"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <DropIcon>
                  {isDragActive ? <FiImage /> : <FiUploadCloud />}
                </DropIcon>
                <DropText>
                  {isDragActive ? (
                    'Drop your artwork here...'
                  ) : (
                    <>
                      Drag your artwork here, or <strong>browse</strong>
                    </>
                  )}
                </DropText>
                <DropHint>JPEG, PNG, WebP, or TIFF — up to 50MB</DropHint>
              </motion.div>
            )}
          </AnimatePresence>
        </DropZone>

        {file && (
          <MetadataGrid
            as={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FormField
              label="Artwork Title"
              value={metadata.title}
              onChange={(v) => updateMeta('title', v)}
              placeholder="Title of your masterpiece"
              required
            />
            <FormField
              label="Description"
              type="textarea"
              value={metadata.description}
              onChange={(v) => updateMeta('description', v)}
              placeholder="Tell the story behind this piece..."
            />
            <FieldRow>
              <FormField
                label="Medium"
                type="select"
                value={metadata.medium}
                onChange={(v) => updateMeta('medium', v)}
                options={[
                  { value: 'oil', label: 'Oil on Canvas' },
                  { value: 'acrylic', label: 'Acrylic' },
                  { value: 'watercolor', label: 'Watercolor' },
                  { value: 'digital', label: 'Digital' },
                  { value: 'photography', label: 'Photography' },
                  { value: 'mixed_media', label: 'Mixed Media' },
                  { value: 'sculpture', label: 'Sculpture' },
                  { value: 'other', label: 'Other' },
                ]}
              />
              <FormField
                label="Dimensions"
                value={metadata.dimensions}
                onChange={(v) => updateMeta('dimensions', v)}
                placeholder='e.g., 24" × 36"'
              />
            </FieldRow>
            <FieldRow>
              <FormField
                label="Year Created"
                type="number"
                value={metadata.yearCreated}
                onChange={(v) => updateMeta('yearCreated', v)}
                placeholder="2024"
              />
              <FormField
                label="Starting Price ($)"
                type="number"
                value={metadata.startingPrice}
                onChange={(v) => updateMeta('startingPrice', v)}
                placeholder="500"
              />
            </FieldRow>
            <FieldRow>
              <FormField
                label="Category"
                type="select"
                value={metadata.category}
                onChange={(v) => updateMeta('category', v)}
                options={[
                  { value: 'landscape', label: 'Landscape' },
                  { value: 'portrait', label: 'Portrait' },
                  { value: 'abstract', label: 'Abstract' },
                  { value: 'nature', label: 'Nature & Botanical' },
                  { value: 'contemporary', label: 'Contemporary' },
                  { value: 'figurative', label: 'Figurative' },
                  { value: 'still_life', label: 'Still Life' },
                ]}
              />
              <FormField
                label="Tags"
                value={metadata.tags}
                onChange={(v) => updateMeta('tags', v)}
                placeholder="nature, forest, green (comma-separated)"
              />
            </FieldRow>

            <SubmitButton
              type="submit"
              disabled={uploading}
              whileHover={{ scale: uploading ? 1 : 1.02 }}
              whileTap={{ scale: uploading ? 1 : 0.98 }}
            >
              {uploading ? 'Uploading Artwork...' : 'Upload to Gallery'}
            </SubmitButton>
          </MetadataGrid>
        )}
      </form>
    </UploadSection>
  );
}

export default ArtworkUpload;