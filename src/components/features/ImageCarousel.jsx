import { useState, useEffect, useCallback, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { useSwipe } from '../../hooks/useSwipe';
import Watermark from '../common/Watermark';

const ImageCarousel = ({ images = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const mainImgRef = useRef(null);
  const thumbnailRefs = useRef([]);

  const safeIndex = currentIndex < images.length ? currentIndex : 0;
  const currentImage = images[safeIndex];

  // Immediately show image if already cached/complete (avoids stuck skeleton)
  useEffect(() => {
    const img = mainImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
      setImageError(false);
    }
  }, [currentImage]);

  const goToPrevious = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prevIndex) => {
      const nextIndex = (prevIndex - 1 + images.length) % images.length;
      if (nextIndex !== prevIndex) {
        setImageLoaded(false);
        setImageError(false);
      }
      return nextIndex;
    });
  }, [images.length]);

  const goToNext = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % images.length;
      if (nextIndex !== prevIndex) {
        setImageLoaded(false);
        setImageError(false);
      }
      return nextIndex;
    });
  }, [images.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex((prevIndex) => {
      if (index !== prevIndex) {
        setImageLoaded(false);
        setImageError(false);
      }
      return index;
    });
  }, []);

  const swipeHandlers = useSwipe({
    onSwipeLeft: goToNext,
    onSwipeRight: goToPrevious,
    enabled: images.length > 1,
  });

  // Keep active thumbnail visible in horizontal scroll strip
  useEffect(() => {
    const activeThumb = thumbnailRefs.current[currentIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [currentIndex]);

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

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center">
        <p className="text-gray-600">No images available</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div
        className="relative rounded-lg overflow-hidden flex items-center justify-center h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-transparent touch-pan-y"
        {...swipeHandlers}
      >
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gray-300 animate-pulse z-10" />
        )}

        {imageError ? (
          <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
            <p className="text-gray-600">Image failed to load</p>
          </div>
        ) : (
          /* Wrapper anchors the watermark directly onto the rendered image bounds */
          <div className="relative inline-flex max-w-full max-h-full items-center justify-center">
            <img
              ref={mainImgRef}
              src={currentImage}
              alt={`Project image ${safeIndex + 1}`}
              onLoad={() => {
                setImageLoaded(true);
                setImageError(false);
              }}
              onError={() => {
                setImageLoaded(true);
                setImageError(true);
              }}
              onContextMenu={(e) => e.preventDefault()}
              draggable="false"
              onClick={() => setIsLightboxOpen(true)}
              className={`max-w-full max-h-[350px] sm:max-h-[450px] md:max-h-[550px] lg:max-h-[600px] object-contain select-none cursor-zoom-in [-webkit-touch-callout:none] transition-transform duration-300 hover:scale-[1.005] hover:brightness-95 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {imageLoaded && <Watermark size="md" />}
          </div>
        )}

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
              aria-current={index === safeIndex ? 'true' : undefined}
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
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal Popup */}
      {isLightboxOpen && !imageError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Project image ${safeIndex + 1} fullscreen`}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 backdrop-blur-sm touch-pan-y"
          onClick={() => setIsLightboxOpen(false)}
          {...swipeHandlers}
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

            <Watermark size="md" />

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
