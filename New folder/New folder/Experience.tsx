import { Briefcase, Calendar } from 'lucide-react';

interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: '1',
    company: 'Company Name',
    position: 'Senior Developer',
    startDate: 'Jan 2022',
    endDate: 'Present',
    description: 'Leading development of key features and mentoring junior developers.',
    achievements: [
      'Increased application performance by 40%',
      'Led a team of 5 developers',
      'Implemented CI/CD pipeline reducing deployment time by 60%',
    ],
  },
  {
    id: '2',
    company: 'Previous Company',
    position: 'Full Stack Developer',
    startDate: 'Jun 2020',
    endDate: 'Dec 2021',
    description: 'Developed and maintained web applications using React and Node.js.',
    achievements: [
      'Built 3 major features from scratch',
      'Reduced bug count by 50% through better testing',
      'Collaborated with design team to improve UX',
    ],
  },
  {
    id: '3',
    company: 'Startup Inc',
    position: 'Junior Developer',
    startDate: 'Jan 2019',
    endDate: 'May 2020',
    description: 'Started career building modern web applications and learning best practices.',
    achievements: [
      'Shipped first production feature within 2 months',
      'Contributed to open source projects',
      'Participated in agile development processes',
    ],
  },
];

export function Experience() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-gray-900 mb-2">Work Experience</h1>
        <p className="text-gray-600">
          A timeline of my professional journey and accomplishments.
        </p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">{exp.position}</h3>
                <div className="flex items-center gap-2 text-gray-700 mb-2">
                  <Briefcase size={18} />
                  <span>{exp.company}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={18} />
                  <span>
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{exp.description}</p>

            <div>
              <p className="text-gray-700 mb-2">Key Achievements:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-2">
                {exp.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
