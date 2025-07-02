import { useState } from 'react';
import { SimpleVideo } from '../components/simple-video';

// Test component to verify basic functionality
export default function SiwaSanctuarySimple() {
  const [test, setTest] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <SimpleVideo
          src="/attached_assets/siwa_1751042722081.mp4"
          fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="font-heading text-datesand text-4xl md:text-6xl lg:text-7xl mb-4">
            Siwa Sanctuary
          </h1>
          <p className="max-w-2xl text-datesand/90 text-lg md:text-xl mb-8 leading-relaxed">
            Desert sanctuary of healing and wellness
          </p>
          <button 
            onClick={() => setTest(!test)}
            className="bg-palmgreen text-datesand px-8 py-3 rounded-full font-medium hover:bg-palmgreen/90 transition-colors duration-300"
          >
            Test Button {test ? '✓' : '○'}
          </button>
        </div>
      </section>

      {/* Test Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl text-palmgreen mb-8">
            Test Section - Content Shows Here
          </h2>
          <p className="text-gray-600 mb-8">
            This is a test to verify that content displays properly after the hero video section.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-datesand/20 p-6 rounded-xl">
              <h3 className="font-heading text-xl text-palmgreen mb-2">Desert Lodges</h3>
              <p className="text-gray-600 text-sm">Eco-luxury accommodations</p>
            </div>
            <div className="bg-datesand/20 p-6 rounded-xl">
              <h3 className="font-heading text-xl text-palmgreen mb-2">Salt Lake Healing</h3>
              <p className="text-gray-600 text-sm">Therapeutic mineral waters</p>
            </div>
            <div className="bg-datesand/20 p-6 rounded-xl">
              <h3 className="font-heading text-xl text-palmgreen mb-2">Stargazing</h3>
              <p className="text-gray-600 text-sm">World-class dark skies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Another Test Section */}
      <section className="py-16 bg-datesand/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl text-palmgreen mb-8">
            More Content Here
          </h2>
          <p className="text-gray-600">
            Testing multiple sections to ensure proper rendering and layout.
          </p>
        </div>
      </section>
    </div>
  );
}