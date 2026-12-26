import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { usePortfolio } from '../hooks/usePortfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ErrorMessage from '../components/common/ErrorMessage';
import Watermark from '../components/common/Watermark';

const PAGE_SIZE = 9;

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'elevation', label: 'Elevations' },
  { id: 'villa', label: 'Villas' },
];

const VALID_CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));

const CATEGORY_LABELS = {
  residential: 'Residential',
  commercial: 'Commercial',
  elevation: 'Elevation',
  villa: 'Villa',
};

const CATEGORY_BADGE_CLASSES = {
  residential: 'bg-primary text-white',
  commercial: 'bg-brown text-white',
  elevation: 'bg-primary/85 text-white',
  villa: 'bg-brown/90 text-white',
};

const getFilterCategory = (item) => {
  const category = String(item?.category ?? '')
    .trim()
    .toLowerCase();
  const title = String(item?.title ?? '')
    .trim()
    .toLowerCase();

  if (category === 'elevation' || category === 'elevations' || title.includes('elevation')) {
    return 'elevation';
  }
  if (category === 'villa' || category === 'villas' || title.includes('villa')) {
    return 'villa';
  }
  if (category === 'commercial') return 'commercial';
  if (category === 'residential') return 'residential';
  return category || 'residential';
};

const PortfolioCard = ({ item }) => {
  const [imageError, setImageError] = useState(false);
  const categoryKey = getFilterCategory(item);

  return (
    <article className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col">
      {/* Clickable Image Container */}
      <Link
        to={`/portfolio/${item.id}`}
        state={{ project: item }}
        className="relative block h-64 overflow-hidden bg-gray-200"
        aria-label={`View ${item.title}`}
      >
        {imageError ? (
          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600 text-sm text-center px-4">Image failed to load</span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            onError={() => setImageError(true)}
            onContextMenu={(e) => e.preventDefault()}
            draggable="false"
            className="w-full h-full object-cover select-none pointer-events-none [-webkit-touch-callout:none] group-hover:scale-105 transition-transform duration-300"
          />
        )}

        {!imageError && <Watermark size="sm" />}

        {/* Category Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium shadow-sm ${
              CATEGORY_BADGE_CLASSES[categoryKey] || 'bg-primary text-white'
            }`}
          >
            {CATEGORY_LABELS[categoryKey] || 'Residential'}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <Link to={`/portfolio/${item.id}`} state={{ project: item }}>
          <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-brown transition-colors duration-300">
            {item.title}
          </h3>
        </Link>

        <p className="text-brown text-sm mb-4 line-clamp-2">{item.description}</p>

        {/* Project Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-brown text-sm">
            <FaMapMarkerAlt className="mr-2 text-primary shrink-0" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center text-brown text-sm">
            <FaCalendarAlt className="mr-2 text-primary shrink-0" />
            <span>{item.year}</span>
          </div>
        </div>

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((tag) => (
              <span key={tag} className="px-2 py-1 bg-secondary text-brown text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* View Project Button - pinned to bottom of card */}
        <Link
          to={`/portfolio/${item.id}`}
          state={{ project: item }}
          className="mt-auto block w-full bg-primary text-white py-2 rounded-lg hover:bg-brown transition-colors duration-300 font-medium text-center"
        >
          View Project Details
        </Link>
      </div>
    </article>
  );
};

const LoadingSkeletons = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[...Array(6)].map((_, index) => (
      <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
        <div className="w-full h-64 bg-gray-200" />
        <div className="p-6 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
          <div className="h-10 bg-gray-200 rounded" />
        </div>
      </div>
    ))}
  </div>
);

export default function Portfolio() {
  useDocumentTitle('Portfolio');

  const [searchParams, setSearchParams] = useSearchParams();
  const { portfolioItems, loading, error, refetch } = usePortfolio();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const rawCategory = String(searchParams.get('category') || 'all').toLowerCase();
  const activeFilter = VALID_CATEGORY_IDS.has(rawCategory) ? rawCategory : 'all';

  const handleFilterChange = (categoryId) => {
    setVisibleCount(PAGE_SIZE);
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: portfolioItems.length };
    portfolioItems.forEach((item) => {
      const key = getFilterCategory(item);
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [portfolioItems]);

  const filteredItems = useMemo(
    () =>
      activeFilter === 'all'
        ? portfolioItems
        : portfolioItems.filter((item) => getFilterCategory(item) === activeFilter),
    [portfolioItems, activeFilter]
  );

  return (
    <div className="min-h-screen bg-secondary">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">Our Portfolio</h1>
          <p className="text-brown text-lg md:text-xl max-w-3xl mx-auto">
            Discover our latest interior design projects where creativity meets functionality. Each
            space tells a unique story of transformation and innovation.
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-12">
            <ErrorMessage message={error} onRetry={refetch} />
          </div>
        )}

        {/* Filter Buttons */}
        {!loading && !error && (
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {CATEGORIES.map((category) => {
              const count = categoryCounts[category.id] || 0;
              const isActive = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleFilterChange(category.id)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 md:px-6 md:py-3 rounded-full font-medium transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-primary text-white shadow-lg transform scale-105'
                      : 'bg-white text-brown hover:bg-primary hover:text-white shadow-md'
                  }`}
                >
                  <span>{category.label}</span>
                  {count > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-secondary text-brown'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Portfolio Grid - Loading State */}
        {loading && <LoadingSkeletons />}

        {/* Portfolio Grid - Loaded State */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.length > 0 ? (
                filteredItems
                  .slice(0, visibleCount)
                  .map((item) => <PortfolioCard key={item.id} item={item} />)
              ) : (
                <div className="col-span-full text-center py-12 bg-white rounded-lg shadow-sm max-w-xl mx-auto px-6">
                  <p className="text-brown text-lg mb-4">No projects found in this category.</p>
                  <button
                    type="button"
                    onClick={() => handleFilterChange('all')}
                    className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-brown transition-colors duration-300 cursor-pointer"
                  >
                    View All Projects
                  </button>
                </div>
              )}
            </div>

            {filteredItems.length > visibleCount && (
              <div className="text-center mt-10">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="bg-white text-primary border border-primary/30 px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  Load More Projects ({filteredItems.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">
            Our Impact in Numbers
          </h2>
          <div className="flex flex-wrap justify-center gap-6 md:gap-36">
            <div className="text-center min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-brown font-medium">Projects Completed</div>
            </div>
            <div className="text-center min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-brown font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">3</div>
              <div className="text-brown font-medium">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-primary text-white p-8 md:p-12 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg mb-6 opacity-90">
              Let's create something extraordinary together. Get in touch to discuss your vision.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors duration-300"
            >
              Start Your Project
            </Link>
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">
            Our Design Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="font-bold text-brown mb-2">Discovery</h3>
              <p className="text-brown text-sm">
                Understanding your needs, lifestyle, and design preferences
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="font-bold text-brown mb-2">Design</h3>
              <p className="text-brown text-sm">
                Creating detailed plans and 3D visualizations of your space
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="font-bold text-brown mb-2">Development</h3>
              <p className="text-brown text-sm">
                Sourcing materials and coordinating with contractors
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="font-bold text-brown mb-2">Delivery</h3>
              <p className="text-brown text-sm">
                Final installation and styling of your transformed space
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
