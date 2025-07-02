import { useState, useEffect } from 'react';
import { SimpleVideo } from '../components/simple-video';
import siwaHotelsData from '../data/siwaHotels.json';
import siwaExperiencesData from '../data/siwaExperiences.json';

// Sticky Navigation Component
function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-palmgreen/20 transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-heading text-xl text-palmgreen">Siwa Sanctuary</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hotels')} className="text-gray-700 hover:text-palmgreen transition-colors">Lodges</button>
            <button onClick={() => scrollToSection('experiences')} className="text-gray-700 hover:text-palmgreen transition-colors">Experiences</button>
            <button onClick={() => scrollToSection('plan')} className="bg-palmgreen text-datesand px-6 py-2 rounded-full hover:bg-palmgreen/90 transition-colors">Plan Retreat</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Test component to verify basic functionality
export default function SiwaSanctuarySimple() {
  const [test, setTest] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    specialRequests: ''
  });

  return (
    <div className="min-h-screen">
      <StickyNav />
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

      {/* Hotels Section */}
      <section id="hotels" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-palmgreen mb-4">
              Desert Sanctuaries & Eco-Lodges
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From earth-brick ecolodges to luxury desert camps, discover accommodations that honor both comfort and conservation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siwaHotelsData.map((hotel) => (
              <div key={hotel.name} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <img 
                    src={hotel.img} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium capitalize">
                      {hotel.category.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-saltlake text-white px-3 py-1 rounded-full text-sm font-bold">
                      {hotel.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-palmgreen mb-2">{hotel.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{hotel.blurb}</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 2).map((amenity, idx) => (
                      <span key={idx} className="text-xs bg-datesand/30 text-palmgreen px-2 py-1 rounded-full">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section id="experiences" className="py-16 bg-datesand/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-palmgreen mb-4">
              Healing Rituals & Desert Adventures
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From floating in mineral-rich salt lakes to stargazing under the clearest skies on Earth, discover transformative experiences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siwaExperiencesData.slice(0, 6).map((experience) => (
              <div key={experience.title} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  {experience.type === 'video' ? (
                    <SimpleVideo
                      src={experience.img}
                      fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img 
                      src={experience.img} 
                      alt={experience.title} 
                      className="w-full h-full object-cover" 
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium">
                      {experience.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-saltlake text-white px-3 py-1 rounded-full text-sm font-bold">
                      {experience.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg text-palmgreen mb-2">{experience.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{experience.summary}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span>{experience.duration}</span>
                    <div className="flex gap-1">
                      {experience.eco && <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Eco</span>}
                      {experience.wellness && <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Wellness</span>}
                      {experience.luxury && <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">Luxury</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-datesand/40 to-datesand/60">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl text-palmgreen mb-6">
            Heal in the Salt of the Earth
          </h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
            Experience the therapeutic power of Siwa's mineral-rich salt lakes and healing springs. Join our exclusive wellness programs rooted in ancient Egyptian traditions.
          </p>
          <button className="bg-palmgreen text-datesand px-8 py-4 rounded-full font-semibold text-lg hover:bg-palmgreen/90 transition-colors duration-300">
            Unlock Launch-Year Specials
          </button>
        </div>
      </section>

      {/* Plan Retreat Form */}
      <section id="plan" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-palmgreen mb-4">
              Plan Your Desert Retreat
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Design your personalized healing journey through Siwa's ancient oasis. Our wellness experts will craft the perfect retreat for your transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
                  <input
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData(prev => ({ ...prev, checkIn: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData(prev => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData(prev => ({ ...prev, guests: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                  placeholder="Any special requirements or requests..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-palmgreen text-datesand py-4 rounded-lg font-semibold text-lg hover:bg-palmgreen/90 transition-colors duration-200"
              >
                Create My Desert Retreat
              </button>
            </form>

            <div className="space-y-6">
              <div className="bg-datesand/20 rounded-xl p-6">
                <h3 className="font-heading text-xl text-palmgreen mb-4">Why Siwa Sanctuary?</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>World-class dark sky stargazing reserve</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Therapeutic mineral salt lakes for healing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Ancient oracle temple heritage site</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Sustainable eco-tourism practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Authentic Berber cultural experiences</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-heading text-xl text-palmgreen mb-4">Retreat Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dates:</span>
                    <span className="font-medium">
                      {formData.checkIn && formData.checkOut 
                        ? `${new Date(formData.checkIn).toLocaleDateString()} - ${new Date(formData.checkOut).toLocaleDateString()}`
                        : 'Not selected'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-medium">{formData.guests}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-gray-500">*Final pricing confirmed after consultation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}