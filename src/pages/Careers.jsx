
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Search,
  Code,
  Database,
  Palette,
  BarChart3,
  ShieldCheck,
  Users,
  ArrowUpRight
} from 'lucide-react';

import PageHeader from '../components/PageHeader';

const careers = [
  {
    title: 'Frontend Developer',
    category: 'Development',
    description: 'Build beautiful and responsive websites.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: Code,
    level: 'Beginner friendly'
  },
  {
    title: 'Backend Developer',
    category: 'Development',
    description: 'Develop server-side applications and APIs.',
    skills: ['Node.js', 'Express', 'MongoDB', 'APIs'],
    icon: Database,
    level: 'Intermediate'
  },
  {
    title: 'Data Analyst',
    category: 'Data',
    description: 'Analyze data and discover useful insights.',
    skills: ['Excel', 'SQL', 'Python', 'Power BI'],
    icon: BarChart3,
    level: 'Beginner friendly'
  },
  {
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'Create useful and engaging digital experiences.',
    skills: ['Figma', 'Wireframes', 'Prototyping'],
    icon: Palette,
    level: 'Creative'
  },
  {
    title: 'Software Tester',
    category: 'Quality',
    description: 'Improve software quality through testing.',
    skills: ['Manual Testing', 'Selenium', 'Java'],
    icon: ShieldCheck,
    level: 'Beginner friendly'
  },
  {
    title: 'Business Analyst',
    category: 'Business',
    description: 'Connect business needs with technology.',
    skills: ['Excel', 'SQL', 'Communication'],
    icon: Users,
    level: 'Analytical'
  }
];

function Careers() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Development',
    'Data',
    'Design',
    'Quality',
    'Business'
  ];

  const filtered = careers.filter(item =>
    (
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.skills.join(' ').toLowerCase().includes(search.toLowerCase())
    ) &&
    (category === 'All' || item.category === category)
  );

  const openRoadmap = (career) => {
    localStorage.setItem(
      'skillspring_selected_career',
      career.title
    );

    navigate('/roadmap', {
      state: { career }
    });
  };

  return (
    <div className="page">

      <PageHeader
        tag="DISCOVER YOUR FUTURE"
        title="Explore Career Paths"
        description="Find the right career and discover the skills you need."
      />

      <div className="filter-panel">

        <div className="search-field">
          <Search size={19} />

          <input
            placeholder="Search careers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {categories.map(c => (
            <button
              key={c}
              className={
                category === c
                  ? 'filter-tab selected'
                  : 'filter-tab'
              }
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

      </div>

      <div className="results-label">
        {filtered.length} career paths available
      </div>

      <div className="career-grid">

        {filtered.map((career, index) => {
          const Icon = career.icon;

          return (
            <article className="career-card" key={career.title}>

              <div className="career-card-top">

                <span className={`career-icon tone-${index % 4}`}>
                  <Icon size={25} />
                </span>

                <span className="career-category">
                  {career.category}
                </span>

              </div>

              <h3>{career.title}</h3>

              <p>{career.description}</p>

              <div className="career-level">
                {career.level}
              </div>

              <div className="tag-list">
                {career.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <button
                 type="button"
  className="card-action"
  onClick={() => {
    localStorage.setItem(
      'skillspring_selected_career',
      career.title
    );

    window.location.href = '/roadmap';
  }}
>
  Explore Career
  <ArrowUpRight size={17} />
              </button>

            </article>
          );
        })}

      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          No careers found. Try another search.
        </div>
      )}

    </div>
  );
}

export default Careers;
