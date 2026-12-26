import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { usePortfolio } from '../hooks/usePortfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSwipe } from '../hooks/useSwipe';
import { SPACE_CATEGORIES, isValidSpaceCategory } from '../utils/spaces';
import ErrorMessage from '../components/common/ErrorMessage';
import Watermark from '../components/common/Watermark';

const PAGE_SIZE = 9;

const SpaceCard = ({ item, onOpenLightbox }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => !imageError && onOpenLightbox()}
      disabled={imageError}
      aria-label={`Preview ${item.spaceLabel}${item.projectTitle ? ` from ${item.projectTitle}` : ''}`}
      className={`block w-full h-72 text-left bg-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group relative ${
        imageError ? 'cursor-default' : 'cursor-zoom-in'
      }`}
    >
      {imageError ? (
        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
          <span className="text-gray-600 text-sm text-center px-4">Image failed to load</span>
        </div>
      ) : (
        <img
          src={item.imageUrl}
          alt={`${item.spaceLabel}${item.projectTitle ? ` - ${item.projectTitle}` : ''}`}
          loading="lazy"
          onError={() => setImageError(true)}
          onContextMenu={(e) => e.preventDefault()}
          draggable="false"
          className="w-full h-full object-cover select-none pointer-events-none [-webkit-touch-callout:none] group-hover:scale-105 transition-transform duration-300"
        />
      )}

      {!imageError && <Watermark size="sm" />}

      {/* Space Badge */}
      <div className="absolute top-4 right-4 z-20">
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary text-white shadow">
          {item.spaceLabel}
        </span>
      </div>
    </button>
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

export default function Spaces() {
  const { spaceType } = useParams();
  const navigate = useNavigate();
  const { loading, error, refetch, getSpaceItems } = usePortfolio();

  const activeFilter = isValidSpaceCategory(spaceType) ? spaceType : SPACE_CATEGORIES[0].id;
  const activeCategory =
    SPACE_CATEGORIES.find((cat) => cat.id === activeFilter) || SPACE_CATEGORIES[0];

  useDocumentTitle(`${activeCategory.label} - Spaces`);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allSpaceItems = useMemo(() => getSpaceItems('all'), [getSpaceItems]);
  const filteredItems = useMemo(() => getSpaceItems(activeFilter), [getSpaceItems, activeFilter]);

  const spaceCounts = useMemo(() => {
    const counts = {};
    allSpaceItems.forEach((item) => {
      counts[item.spaceKey] = (counts[item.spaceKey] || 0) + 1;
    });
    return counts;
  }, [allSpaceItems]);

  const handleFilterChange = (categoryId) => {
    setLightboxIndex(null);
    setVisibleCount(PAGE_SIZE);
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

  const swipeHandlers = useSwipe({
    onSwipeLeft: showNext,
    onSwipeRight: showPrev,
    enabled: lightboxIndex !== null && filteredItems.length > 1,
  });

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
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">Browse by Space</h1>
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

        {/* Loading State */}
        {loading && <LoadingSkeletons />}

        {/* Grid - Loaded State */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.length > 0 ? (
                filteredItems
                  .slice(0, visibleCount)
                  .map((item, idx) => (
                    <SpaceCard
                      key={item.id}
                      item={item}
                      onOpenLightbox={() => setLightboxIndex(idx)}
                    />
                  ))
              ) : (
                <div className="col-span-full bg-white rounded-lg shadow-md p-10 text-center max-w-2xl mx-auto">
                  <h2 className="text-xl font-bold text-primary mb-2">
                    No {activeCategory.label} Designs Available Yet
                  </h2>
                  <p className="text-brown mb-6">
                    We're curating our {activeCategory.label.toLowerCase()} showcase. In the
                    meantime, explore our complete portfolio of finished projects.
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

            {filteredItems.length > visibleCount && (
              <div className="text-center mt-10">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="bg-white text-primary border border-primary/30 px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  Load More Designs ({filteredItems.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxItem.spaceLabel} preview`}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 touch-pan-y"
          onClick={closeLightbox}
          {...swipeHandlers}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close preview"
            className="absolute top-4 right-4 text-white hover:text-secondary p-2 cursor-pointer z-30"
          >
            <IoClose className="text-4xl" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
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
                type="button"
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
            <div className="relative inline-flex max-w-full max-h-[80vh] overflow-hidden rounded-lg">
              <img
                src={activeLightboxItem.imageUrl}
                alt={`${activeLightboxItem.spaceLabel}${activeLightboxItem.projectTitle ? ` - ${activeLightboxItem.projectTitle}` : ''}`}
                onContextMenu={(e) => e.preventDefault()}
                draggable="false"
                className="max-h-[80vh] max-w-full w-auto object-contain select-none [-webkit-touch-callout:none]"
              />
              <Watermark size="md" />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-white text-center">
              <span className="px-3 py-1 rounded-full bg-primary text-sm font-medium">
                {activeLightboxItem.spaceLabel}
              </span>
              {activeLightboxItem.projectId && (
                <Link
                  to={`/portfolio/${activeLightboxItem.projectId}`}
                  state={{ project: activeLightboxItem.project }}
                  onClick={closeLightbox}
                  className="text-sm underline underline-offset-2 text-white/90 hover:text-white"
                >
                  View Project: {activeLightboxItem.projectTitle || 'Details'}
                </Link>
              )}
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
