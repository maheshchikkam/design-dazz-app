import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SPACE_CATEGORIES } from '../utils/spaces';

const HIGHLIGHTS = [
  { value: '30+', label: '3D Projects Completed' },
  { value: '100%', label: '3D Visualization Focus' },
  { value: '4+', label: 'Design Specialties' },
];

export default function Home() {
  useDocumentTitle();

  return (
    <div className="bg-secondary">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row">
        {/* Brand/Title Section - 30% width on desktop */}
        <div className="w-full md:w-[30%] bg-primary">
          <div className="flex flex-row items-center justify-center bg-primary text-white h-full min-h-[300px] md:min-h-[500px]">
            <div className="flex flex-col text-center md:text-left px-6 md:px-8">
              <span className="text-4xl md:text-5xl font-bold">Design</span>
              <span className="text-4xl md:text-5xl font-bold">Dazz</span>
              <span className="text-lg md:text-xl mt-2">Interior Design Studio</span>
            </div>
          </div>
        </div>

        {/* Hero Image - 70% width on desktop */}
        <div className="w-full md:w-[70%] flex justify-center items-center bg-gray-50">
          <img
            src="https://static.wixstatic.com/media/c837a6_dd175849cd9f4e3db86a04ab14f9f617~mv2.jpg/v1/crop/x_0,y_1120,w_4480,h_4480/fill/w_628,h_628,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/shutterstock_1922829893.jpg"
            alt="Design Dazz Interior Design"
            fetchPriority="high"
            className="w-full h-full object-cover min-h-[300px] md:min-h-[500px]"
          />
        </div>
      </div>

      {/* Studio Intro & Highlights Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
            3D Interior &amp; Architectural Visualization
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown mb-4">
            See Your Space Before It's Built
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-brown/85 leading-relaxed">
            Welcome to Design Dazz, where imagination meets innovation through photorealistic 3D
            design. We help you experience residential interiors, villas, commercial spaces, and
            elevations before a single piece of furniture is moved.
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="bg-white rounded-2xl shadow-md border border-primary/10 p-6 md:p-8 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-secondary">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="text-center sm:px-6">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{item.value}</p>
                <p className="text-sm md:text-base text-brown/80 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-brown transition-colors duration-200 group"
          >
            <span>Meet Our Team</span>
            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* Explore by Space Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 md:pb-16">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
            Explore Our Work
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-brown">Browse by Space</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SPACE_CATEGORIES.map((space) => (
            <Link
              key={space.id}
              to={`/spaces/${space.id}`}
              className="bg-white rounded-xl p-6 shadow-sm border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-primary mb-1.5 group-hover:text-brown transition-colors duration-200">
                  {space.label}
                </h3>
                <p className="text-sm text-brown/80 leading-relaxed">{space.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary mt-4 group-hover:text-brown transition-colors duration-200">
                <span>Explore</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Portfolio Image Section */}
      <div className="px-4 sm:px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <img
            src="https://static.wixstatic.com/media/c837a6_7c584dbe8daf4cbfab69251295b930fb~mv2.jpg/v1/fill/w_1996,h_1462,al_b,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_7c584dbe8daf4cbfab69251295b930fb~mv2.jpg"
            alt="Design Dazz Portfolio"
            loading="lazy"
            decoding="async"
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* CTA Links */}
      <div className="flex flex-wrap items-center justify-center gap-4 px-6 pb-12">
        <Link
          to="/portfolio"
          className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-brown transition-colors duration-300 text-lg shadow-md"
        >
          View Portfolio
        </Link>
        <Link
          to="/contact"
          className="inline-block bg-white text-primary border border-primary/30 px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors duration-300 text-lg shadow-sm"
        >
          Start Your Project
        </Link>
      </div>
    </div>
  );
}
