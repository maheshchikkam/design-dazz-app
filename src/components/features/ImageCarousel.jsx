import { useState, useEffect, useCallback, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';

const SWIPE_THRESHOLD = 45;

const ImageCarousel = ({ images = [], onAllLoaded }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartX = useRef(null);
  const thumbnailRefs = useRef([]);

  // Reset slide index when navigating to a different project's images
  useEffect(() => {
    setCurrentIndex(0);
    setImageLoaded(false);
    setIsLightboxOpen(false);
  }, [images]);

  const goToPrevious = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prevIndex) => {
      const nextIndex = (prevIndex - 1 + images.length) % images.length;
      if (nextIndex !== prevIndex) setImageLoaded(false);
      return nextIndex;
    });
  }, [images.length]);

  const goToNext = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % images.length;
      if (nextIndex !== prevIndex) setImageLoaded(false);
      return nextIndex;
    });
  }, [images.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex((prevIndex) => {
      if (index !== prevIndex) setImageLoaded(false);
      return index;
    });
  }, []);

  // Keep active thumbnail visible in horizontal scroll strip
  useEffect(() => {
    const activeThumb = thumbnailRefs.current[currentIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [currentIndex]);

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null || images.length <= 1) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      touchStartX.current = null;
      if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
      if (deltaX < 0) goToNext();
      else goToPrevious();
    },
    [images.length, goToNext, goToPrevious]
  );

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen]);

  // Keyboard shortcuts when lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, goToPrevious, goToNext]);

  // Notify parent when preloading completes (if caller provides onAllLoaded)
  useEffect(() => {
    let mounted = true;
    if (!onAllLoaded) return;
    if (!images || images.length === 0) {
      onAllLoaded();
      return;
    }

    let loadedCount = 0;
    images.forEach((src) => {
      const img = new Image();
      const done = () => {
        loadedCount += 1;
        if (mounted && loadedCount === images.length) {
          onAllLoaded();
        }
      };
      img.onload = done;
      img.onerror = done;
      img.src = src;
    });

    return () => {
      mounted = false;
    };
  }, [images, onAllLoaded]);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center">
        <p className="text-gray-600">No images available</p>
      </div>
    );
  }

  const safeIndex = currentIndex < images.length ? currentIndex : 0;
  const currentImage = images[safeIndex];

  return (
    <div className="w-full space-y-4">
      <div
        className="relative rounded-lg overflow-hidden flex items-center justify-center h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-transparent touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {!imageLoaded && <div className="absolute inset-0 bg-gray-300 animate-pulse z-10" />}

        {/* Wrapper anchors the watermark directly onto the rendered image bounds */}
        <div className="relative inline-flex max-w-full max-h-full items-center justify-center">
          <img
            src={currentImage}
            alt={`Project image ${safeIndex + 1}`}
            onLoad={() => setImageLoaded(true)}
            onContextMenu={(e) => e.preventDefault()}
            draggable="false"
            onClick={() => setIsLightboxOpen(true)}
            className={`max-w-full max-h-[350px] sm:max-h-[450px] md:max-h-[550px] lg:max-h-[600px] object-contain select-none cursor-zoom-in [-webkit-touch-callout:none] transition-all duration-300 hover:scale-[1.005] hover:brightness-95 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {imageLoaded && (
            <div className="absolute bottom-3 left-3 pointer-events-none z-10">
              <div className="text-black/75 bg-white/55 backdrop-blur-[2px] px-2.5 py-1 rounded text-xs font-semibold tracking-wider uppercase select-none">
                © Design Dazz
              </div>
            </div>
          )}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-all duration-200 z-20 cursor-pointer"
            >
              <FaChevronLeft size={24} />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition-all duration-200 z-20 cursor-pointer"
            >
              <FaChevronRight size={24} />
            </button>
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium z-20">
            {safeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={image}
              ref={(el) => {
                thumbnailRefs.current[index] = el;
              }}
              type="button"
              onClick={() => goToSlide(index)}
              className={`flex-shrink-0 h-20 w-20 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                index === safeIndex
                  ? 'border-primary shadow-lg'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              aria-label={`Go to image ${index + 1}`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover select-none pointer-events-none [-webkit-touch-callout:none]"
                onContextMenu={(e) => e.preventDefault()}
                draggable="false"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal Popup */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 backdrop-blur-sm touch-pan-y"
          onClick={() => setIsLightboxOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-2.5 rounded-full transition-all duration-200 z-[60] cursor-pointer"
            aria-label="Close fullscreen"
          >
            <IoClose className="text-3xl" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-3.5 rounded-full transition-all duration-200 z-[60] cursor-pointer"
              aria-label="Previous image"
            >
              <FaChevronLeft size={24} />
            </button>
          )}

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-3.5 rounded-full transition-all duration-200 z-[60] cursor-pointer"
              aria-label="Next image"
            >
              <FaChevronRight size={24} />
            </button>
          )}

          <div
            className="relative inline-flex max-w-full max-h-full items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage}
              alt={`Project image ${safeIndex + 1}`}
              className="max-w-full max-h-[85vh] md:max-h-[90vh] object-contain rounded-lg shadow-2xl select-none [-webkit-touch-callout:none]"
              onContextMenu={(e) => e.preventDefault()}
              draggable="false"
            />

            <div className="absolute bottom-3 left-3 pointer-events-none z-10">
              <div className="text-black/75 bg-white/55 backdrop-blur-[2px] px-2.5 py-1 rounded text-xs font-semibold tracking-wider uppercase select-none">
                © Design Dazz
              </div>
            </div>

            {images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium z-20">
                {safeIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
