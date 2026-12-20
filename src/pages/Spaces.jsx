import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { usePortfolio } from '../hooks/usePortfolio';
import { SPACE_CATEGORIES, isValidSpaceCategory } from '../utils/spaces';

const SpaceCard = ({ item, onOpenLightbox }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoaded(true);
    setImageError(true);
  };

  return (
    <div
      onClick={() => !imageError && onOpenLightbox()}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group relative cursor-zoom-in"
    >
      {!imageLoaded && <div className="w-full h-72 bg-gray-200 animate-pulse" />}
      {imageError && (
        <div className="w-full h-72 bg-gray-300 flex items-center justify-center">
          <span className="text-gray-600 text-sm text-center px-4">Image failed to load</span>
        </div>
      )}
      <img
        src={item.imageUrl}
        alt={item.spaceLabel}
        onLoad={handleImageLoad}
        onError={handleImageError}
        onContextMenu={(e) => e.preventDefault()}
        draggable="false"
        className={`w-full h-72 object-cover select-none pointer-events-none [-webkit-touch-callout:none] group-hover:scale-105 transition-transform duration-300 ${
          !imageLoaded || imageError ? 'hidden' : 'block'
        }`}
      />

      {/* CSS Watermark Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-10 transition-transform duration-300 group-hover:scale-105">
        <div className="transform -rotate-45 text-white/30 font-bold text-3xl md:text-4xl tracking-wider uppercase select-none drop-shadow-md whitespace-nowrap">
          © Design Dazz
        </div>
      </div>

      {/* Space Badge */}
      <div className="absolute top-4 right-4 z-20">
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary text-white shadow">
          {item.spaceLabel}
        </span>
      </div>
    </div>
  );
};

const LoadingSkeletons = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[...Array(6)].map((_, index) => (
      <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
        <div className="w-full h-72 bg-gray-200" />
      </div>
    ))}
  </div>
);

const ErrorMessage = ({ message, onRetry }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
    <p className="mb-4">{message}</p>
    <button
      onClick={onRetry}
      className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 transition-colors duration-300"
    >
      Retry
    </button>
  </div>
);

export default function Spaces() {
  const { spaceType } = useParams();
  const navigate = useNavigate();
  const { loading, error, refetch, getSpaceItems } = usePortfolio();

  const activeFilter = isValidSpaceCategory(spaceType) ? spaceType : SPACE_CATEGORIES[0].id;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allSpaceItems = useMemo(() => getSpaceItems('all'), [getSpaceItems]);
  const filteredItems = useMemo(
    () => getSpaceItems(activeFilter),
    [getSpaceItems, activeFilter]
  );

  const spaceCounts = useMemo(() => {
    const counts = {};
    allSpaceItems.forEach((item) => {
      counts[item.spaceKey] = (counts[item.spaceKey] || 0) + 1;
    });
    return counts;
  }, [allSpaceItems]);

  const activeCategory =
    SPACE_CATEGORIES.find((cat) => cat.id === activeFilter) || SPACE_CATEGORIES[0];

  const handleFilterChange = (categoryId) => {
    setLightboxIndex(null);
    navigate(`/spaces/${categoryId}`);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || filteredItems.length === 0
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || filteredItems.length === 0 ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-secondary">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-14">
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">
            Browse by Space
          </h1>
          <p className="text-brown text-lg md:text-xl max-w-3xl mx-auto">
            {activeCategory.description}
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
            {SPACE_CATEGORIES.map((category) => {
              const count = spaceCounts[category.id] || 0;
              const isActive = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => handleFilterChange(category.id)}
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

        {/* Loading State */}
        {loading && <LoadingSkeletons />}

        {/* Grid - Loaded State */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => (
                <SpaceCard
                  key={item.id}
                  item={item}
                  onOpenLightbox={() => setLightboxIndex(idx)}
                />
              ))
            ) : (
              <div className="col-span-full bg-white rounded-lg shadow-md p-10 text-center max-w-2xl mx-auto">
                <h2 className="text-xl font-bold text-primary mb-2">
                  No {activeCategory.label} Designs Tagged Yet
                </h2>
                <p className="text-brown mb-6">
                  Add a <code className="bg-secondary px-1.5 py-0.5 rounded">spaces</code> mapping
                  in <code className="bg-secondary px-1.5 py-0.5 rounded">project-details.json</code>{' '}
                  to display {activeCategory.label} images from your projects here.
                </p>
                <Link
                  to="/portfolio"
                  className="inline-block bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-brown transition-colors duration-300"
                >
                  Explore All Projects
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close preview"
            className="absolute top-4 right-4 text-white hover:text-secondary p-2 cursor-pointer z-30"
          >
            <IoClose className="text-4xl" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/70 p-3 rounded-full cursor-pointer z-30"
              >
                <FaChevronLeft className="text-xl" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/70 p-3 rounded-full cursor-pointer z-30"
              >
                <FaChevronRight className="text-xl" />
              </button>
            </>
          )}

          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.spaceLabel}
                onContextMenu={(e) => e.preventDefault()}
                draggable="false"
                className="max-h-[80vh] w-auto object-contain select-none [-webkit-touch-callout:none]"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="transform -rotate-45 text-white/25 font-bold text-4xl md:text-5xl tracking-wider uppercase select-none whitespace-nowrap">
                  © Design Dazz
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-white text-center">
              <span className="px-3 py-1 rounded-full bg-primary text-sm font-medium">
                {activeLightboxItem.spaceLabel}
              </span>
              <span className="text-sm text-white/80">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
