import React, { useState, useCallback } from 'react';
import type { FormData, GeneratedImageData, TextElement } from './types';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { generateSongCover } from './services/geminiService';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export const AVAILABLE_MODELS = ['gemini-2.5-flash-image', 'imagen-4.0-generate-001'];

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    width: 1080,
    height: 1080,
    size: 5,
    title: 'Cosmic Echoes',
    version: 'Acoustic Mix',
    details: 'by Aurora Bloom',
    prompt: 'A vibrant, abstract cosmic nebula with glowing particles, suitable for a music album cover.',
    model: AVAILABLE_MODELS[0],
  });
  const [generatedImage, setGeneratedImage] = useState<GeneratedImageData | null>(null);
  const [textElements, setTextElements] = useState<TextElement[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setTextElements([]);

    try {
      const imageData = await generateSongCover(formData);
      setGeneratedImage(imageData);

      const initialElements: TextElement[] = [];
      if (formData.title) {
        initialElements.push({
          id: 'title',
          text: formData.title,
          x: 40,
          y: 60,
          fontSize: 72,
          color: '#ffffff',
          fontWeight: 'bold',
          fontFamily: 'Inter, sans-serif'
        });
      }
      if (formData.details) {
        initialElements.push({
          id: 'details',
          text: formData.details,
          x: 40,
          y: 420,
          fontSize: 36,
          color: '#ffffff',
          fontWeight: 'normal',
          fontFamily: 'Inter, sans-serif'
        });
      }
       if (formData.version) {
        initialElements.push({
          id: 'version',
          text: formData.version,
          x: 40,
          y: 150,
          fontSize: 24,
          color: '#cccccc',
          fontWeight: 'normal',
          fontFamily: 'Inter, sans-serif'
        });
      }
      setTextElements(initialElements);

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  const handleRegenerateBackground = useCallback(async () => {
    if (!formData.title && !formData.prompt) {
      setError("Please provide a title or a custom prompt to regenerate the background.");
      return;
    }
    setIsRegenerating(true);
    setError(null);

    try {
      const imageData = await generateSongCover(formData);
      setGeneratedImage(imageData);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsRegenerating(false);
    }
  }, [formData]);


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            formData={formData}
            setFormData={setFormData}
            onGenerate={handleGenerate}
            isLoading={isLoading || isRegenerating}
          />
          <OutputPanel
            imageData={generatedImage}
            isLoading={isLoading}
            error={error}
            textElements={textElements}
            setTextElements={setTextElements}
            formData={formData}
            isRegenerating={isRegenerating}
            onRegenerate={handleRegenerateBackground}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;