import { useEffect, useState } from 'react';

import {
  Search,
  ExternalLink,
  Code,
  Database,
  Palette,
  FileCode2,
  BookOpen
} from 'lucide-react';

import PageHeader from '../components/PageHeader';

import {
  getLearningProgress,
  getResources
} from '../services/api';

// MAP BACKEND ICON NAMES TO LUCIDE ICONS
const iconMap = {
  Code,
  Database,
  Palette,
  FileCode2,
  BookOpen
};

function Resources() {
  const [search, setSearch] = useState('');
  const [career, setCareer] = useState('Frontend Developer');
  const [resources, setResources] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FETCH SELECTED CAREER FROM MONGODB
  useEffect(() => {
    const fetchCareer = async () => {
      try {
        const response = await getLearningProgress();
        const learning = response.learning || response;

        const selectedCareer =
          learning.selectedCareer || 'Frontend Developer';

        setCareer(selectedCareer);

      } catch (err) {
        console.error('Career loading error:', err);
        setError(err.message || 'Unable to load selected career.');
      }
    };

    fetchCareer();
  }, []);

  // FETCH RESOURCES FOR SELECTED CAREER
  useEffect(() => {
    let ignore = false;

    const fetchResources = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await getResources(career, search);

        if (!ignore) {
          setResources(response.resources || []);
        }

      } catch (err) {
        if (!ignore) {
          console.error('Resources loading error:', err);
          setError(err.message || 'Unable to load resources.');
          setResources([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchResources();

    return () => {
      ignore = true;
    };
  }, [career, search]);

  return (
    <div className="page">

      <PageHeader
        tag="LEARN SOMETHING NEW"
        title="Learning Resources"
        description="Find useful learning material for your career journey."
      />

      {/* SELECTED CAREER */}
      <div className="section-title">
        <div>
          <h2>{career}</h2>
          <p>Learning resources recommended for your selected career.</p>
        </div>
      </div>

      {/* SEARCH PANEL */}
      <div className="filter-panel">

        <div className="search-field">
          <Search size={19} />

          <input
            placeholder="Search resources..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="panel" style={{ padding: '15px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {/* RESOURCE CARDS */}
      {loading ? (
        <p>Loading learning resources...</p>
      ) : resources.length === 0 ? (
        <div className="panel" style={{ padding: '25px' }}>
          <p>No resources found. Try searching with another keyword.</p>
        </div>
      ) : (

        <div className="resource-grid">

          {resources.map(resource => {

            const Icon = iconMap[resource.icon] || BookOpen;

            return (
              <article
                className="resource-card"
                key={resource._id || resource.title}
              >

                <div className="resource-icon">
                  <Icon size={25} />
                </div>

                <span className="resource-category">
                  {resource.category}
                </span>

                <h3>{resource.title}</h3>

                <p>{resource.description || resource.desc}</p>

                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-action"
                >
                  Read Resource
                  <ExternalLink size={16} />
                </a>

              </article>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default Resources;