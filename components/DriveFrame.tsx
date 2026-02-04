import React, { useState } from 'react';
import { DriveFrameProps } from '../types';
import { Loader2, FileText, Video, ExternalLink, AlertCircle } from 'lucide-react';

export const DriveFrame: React.FC<DriveFrameProps> = ({ fileId, type, title, description }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // The 'preview' endpoint is the most reliable for embedding Drive files
  const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  // Helper to determine if the ID is likely a placeholder
  const isPlaceholder = fileId.includes("PLACEHOLDER");

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${type === 'video' ? 'bg-indigo-100 text-indigo-600' : 'bg-rose-100 text-rose-600'}`}>
            {type === 'video' ? <Video size={18} /> : <FileText size={18} />}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800 leading-tight">{title}</h3>
            {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
          </div>
        </div>
        <a 
          href={`https://drive.google.com/file/d/${fileId}/view`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
          title="Open in new tab"
        >
          <ExternalLink size={16} />
        </a>
      </div>

      {/* Content Area */}
      <div className="relative flex-1 w-full bg-slate-100 min-h-[400px]">
        
        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-slate-50 text-slate-400">
            <Loader2 className="animate-spin mb-2" size={32} />
            <span className="text-sm font-medium">Loading content...</span>
          </div>
        )}

        {/* Placeholder / Error State */}
        {(isPlaceholder || hasError) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-slate-50 p-6 text-center">
            <div className="p-4 bg-amber-50 rounded-full mb-4">
              <AlertCircle className="text-amber-500" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">
              {isPlaceholder ? "Setup Required" : "Unable to Load"}
            </h4>
            <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
              {isPlaceholder 
                ? "This appears to be a placeholder ID. Please update 'constants.ts' with your actual Google Drive File ID."
                : "There was an issue loading this file. Please check if the file permission is set to 'Anyone with the link'."
              }
            </p>
            {isPlaceholder && (
              <div className="mt-4 px-4 py-2 bg-slate-200 rounded text-xs font-mono text-slate-700 select-all">
                constants.ts
              </div>
            )}
          </div>
        )}

        {/* The Iframe */}
        {!isPlaceholder && (
          <iframe
            src={embedUrl}
            className={`w-full h-full border-0 ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            onLoad={handleLoad}
            onError={handleError}
            title={title}
          />
        )}
      </div>
    </div>
  );
};
