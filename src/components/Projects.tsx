import { FiGithub, FiExternalLink, FiStar, FiGitBranch } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import './Projects.css';

interface ProjectsProps {
  id: string;
}

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  language: string;
}

const Projects = ({ id }: ProjectsProps) => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/yassiramrani/repos?sort=updated&per_page=12');
        if (!response.ok) throw new Error('Failed to fetch repositories');
        const data = await response.json();
        const nonForks = data.filter((repo: any) => !repo.fork && repo.name.toLowerCase() !== 'voicelegacy');
        setRepos(nonForks.slice(0, 6)); 
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id={id} className="projects section">
      <div className="container">
        
        {/* Featured Case Study: VoiceLegacy */}
        <div className="case-study-wrapper animate-fade-up">
          <div className="case-study-header">
            <span className="case-study-number">01 /</span>
            <h2 className="case-study-title">VoiceLegacy</h2>
          </div>
          
          <div className="case-study-content">
            <div className="case-study-column">
              <h4 className="case-study-label">The Problem</h4>
              <p className="case-study-text">
                Preserving human voices and synthesizing realistic speech requires complex infrastructure and seamless user interaction that traditional platforms struggle to provide at scale.
              </p>
            </div>
            
            <div className="case-study-column">
              <h4 className="case-study-label">The Approach</h4>
              <p className="case-study-text">
                Architected a high-performance backend using FastAPI, deploying AI model inference on Hugging Face Spaces, unified by a responsive React frontend on Vercel for zero-latency interactions.
              </p>
            </div>
            
            <div className="case-study-column">
              <h4 className="case-study-label">The Result</h4>
              <p className="case-study-text">
                Selected among the top 20 projects globally at The Merge Hackathon 2026. A fully functional, scalable voice preservation platform.
              </p>
            </div>
          </div>
          
          <div className="case-study-footer">
            <div className="tech-stack-row">
              <span>React</span><span className="dot">·</span>
              <span>FastAPI</span><span className="dot">·</span>
              <span>Python</span><span className="dot">·</span>
              <span>AI/ML</span><span className="dot">·</span>
              <span>Hugging Face</span>
            </div>
            
            <div className="case-study-links">
              <a href="https://github.com/yassiramrani/VoiceLegacy" target="_blank" rel="noopener noreferrer" className="text-link">
                View Source <FiGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Github Grid */}
        <div className="other-projects-header animate-fade-up">
          <h3 className="other-projects-title">Additional Works</h3>
          <div className="section-line"></div>
        </div>

        {loading && (
          <div className="projects-loading">
            <div className="spinner"></div>
          </div>
        )}

        {error && (
          <div className="projects-error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="projects-grid">
            {repos.map((repo) => (
              <div key={repo.id} className="project-card animate-fade-up">
                <div className="project-content">
                  <h3 className="project-title">{repo.name.replace(/-/g, ' ')}</h3>
                  <p className="project-desc">{repo.description || 'A brilliant project by Yassir Amrani.'}</p>
                  
                  <div className="project-stats">
                    {repo.language && (
                      <span className="stat-item">
                        <span className="lang-dot"></span>
                        {repo.language}
                      </span>
                    )}
                    <span className="stat-item" title="Stars">
                      <FiStar size={14} /> {repo.stargazers_count}
                    </span>
                    <span className="stat-item" title="Forks">
                      <FiGitBranch size={14} /> {repo.forks_count}
                    </span>
                  </div>

                  <div className="project-tags">
                    {repo.topics && repo.topics.length > 0 ? (
                      repo.topics.map((topic, index) => (
                        <span key={index} className="project-tag">{topic}</span>
                      ))
                    ) : (
                      repo.language ? <span className="project-tag">{repo.language}</span> : null
                    )}
                  </div>
                </div>
                <div className="project-links">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" aria-label="Github Repo">
                    <FiGithub size={20} />
                  </a>
                  {repo.homepage && repo.homepage !== "" && (
                    <a href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
