import { useState, useRef, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaLink, FaCheck } from 'react-icons/fa';
import ImageCarousel from '../components/features/ImageCarousel';
import ProjectInfo from '../components/features/ProjectInfo';
import ProjectTags from '../components/features/ProjectTags';
import ErrorMessage from '../components/common/ErrorMessage';
import { usePortfolio } from '../hooks/usePortfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const LoadingFallback = () => (
  <div className="animate-pulse space-y-6">
    <div className="h-96 bg-gray-200 rounded-lg" />
    <div className="h-40 bg-gray-200 rounded-lg" />
    <div className="h-20 bg-gray-200 rounded-lg" />
  </div>
);

const ProjectDetails = () => {
  const { projectId } = useParams();
  const location = useLocation();
  const { portfolioItems, loading, error, refetch } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const currentIndex = portfolioItems.findIndex((p) => String(p.id) === String(projectId));
  const passedProject =
    location.state?.project && String(location.state.project.id) === String(projectId)
      ? location.state.project
      : null;

  const project = currentIndex !== -1 ? portfolioItems[currentIndex] : passedProject;
  const prevProject = currentIndex > 0 ? portfolioItems[currentIndex - 1] : null;
  const nextProject =
    currentIndex !== -1 && currentIndex < portfolioItems.length - 1
      ? portfolioItems[currentIndex + 1]
      : null;

  useDocumentTitle(project?.title);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  if (!project && loading) {
    return (
      <div className="bg-secondary min-h-screen w-full">
        <div className="max-w-4xl mx-auto p-6">
          <LoadingFallback />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="bg-secondary min-h-screen w-full">
        <div className="max-w-4xl mx-auto p-6">
          <Link to="/portfolio" className="text-primary underline text-base mb-4 inline-block">
            &larr; Back to Portfolio
          </Link>
          <ErrorMessage
            message={error || 'Project not found'}
            onRetry={error ? refetch : () => window.location.reload()}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-secondary min-h-screen w-full">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex flex-col items-start gap-2 mb-8">
          <Link
            to="/portfolio"
            className="text-primary underline text-base hover:text-primary/80 transition-colors"
          >
            &larr; Back to Portfolio
          </Link>
          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-1">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">{project.title}</h1>
            <button
              type="button"
              onClick={handleCopyLink}
              className="self-start sm:self-center inline-flex items-center gap-2 bg-white text-primary border border-primary/20 px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-colors duration-200 cursor-pointer shrink-0"
              aria-label="Copy project link"
            >
              {copied ? (
                <>
                  <FaCheck className="text-xs" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <FaLink className="text-xs" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="mb-8">
          <ImageCarousel
            key={project.id}
            images={project.allImages || (project.image ? [project.image] : [])}
          />
        </div>

        {/* Project Info (3-column strip) */}
        <div className="mb-8">
          <ProjectInfo
            location={project.location}
            category={project.category}
            year={project.year}
          />
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-primary mb-4">Project Description</h2>
          <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
        </div>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="mb-8">
            <ProjectTags tags={project.tags} />
          </div>
        )}

        {/* Previous / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
            {prevProject ? (
              <Link
                to={`/portfolio/${prevProject.id}`}
                state={{ project: prevProject }}
                className="flex items-center gap-3 bg-white rounded-lg shadow-sm px-5 py-4 hover:shadow-md transition-shadow duration-200 group sm:max-w-[48%]"
              >
                <FaChevronLeft className="text-primary shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brown/60">
                    Previous Project
                  </p>
                  <p className="text-primary font-semibold truncate">{prevProject.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/portfolio/${nextProject.id}`}
                state={{ project: nextProject }}
                className="flex items-center justify-end gap-3 bg-white rounded-lg shadow-sm px-5 py-4 hover:shadow-md transition-shadow duration-200 group sm:max-w-[48%] text-right ml-auto"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brown/60">
                    Next Project
                  </p>
                  <p className="text-primary font-semibold truncate">{nextProject.title}</p>
                </div>
                <FaChevronRight className="text-primary shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-primary text-white p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Interested in This Project Style?</h2>
          <p className="text-lg mb-6 opacity-90">
            Let's create something similar for your space. Get in touch with our design team.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors duration-300"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
