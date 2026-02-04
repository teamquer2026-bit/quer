import React from 'react';
import { Header } from './components/Header';
import { DriveFrame } from './components/DriveFrame';
import { DRIVE_VIDEO_ID, DRIVE_PDF_ID, APP_TITLE, APP_SUBTITLE } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header title={APP_TITLE} subtitle={APP_SUBTITLE} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Layout Grid: 
            Mobile: Stacked (1 column)
            Desktop: 2 Columns. 
            Adjust the col-span or grid setup here if you want video to be wider. 
        */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)] min-h-[800px] lg:min-h-[600px]">
          
          {/* Left Column: Video Presentation */}
          <section className="flex flex-col h-full min-h-[400px]">
            <DriveFrame 
              type="video" 
              fileId={DRIVE_VIDEO_ID} 
              title="Presentation Video" 
              description="Main speaker recording (1080p)"
            />
          </section>

          {/* Right Column: PDF Slides/Document */}
          <section className="flex flex-col h-full min-h-[500px]">
            <DriveFrame 
              type="pdf" 
              fileId={DRIVE_PDF_ID} 
              title="Reference Document" 
              description="Slide deck and supplementary notes"
            />
          </section>

        </div>

        {/* Footer / Instructions */}
        <div className="mt-12 mb-8 text-center">
          <p className="text-slate-400 text-sm">
            PEMBENTANGAN TEAM QUE R
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
