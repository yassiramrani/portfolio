import { useEffect, useState } from 'react';
import { resumes, type Resume } from '../data/portfolio';

const useResumeAvailability = () => {
  const [available, setAvailable] = useState<Resume[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    // One missing translation should never block the other download.
    for (const file of resumes) {
      fetch(file.url, { method: 'HEAD', signal: controller.signal })
        .then((response) => {
          const size = response.headers.get('content-length');
          const type = response.headers.get('content-type') ?? '';
          if (!controller.signal.aborted && response.ok && type.includes('application/pdf')
            && (size === null || Number(size) > 0)) {
            setAvailable((current) => resumes.filter((item) => item === file || current.includes(item)));
          }
        })
        .catch(() => { /* The printable CV stays available offline. */ });
    }
    return () => controller.abort();
  }, []);

  return available;
};

export default useResumeAvailability;
