import { GraduationCap, Calendar, Award } from 'lucide-react';

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements?: string[];
}

const education: EducationItem[] = [
  {
    id: '1',
    institution: 'University Name',
    degree: 'Master of Science',
    field: 'Computer Science',
    startDate: '2017',
    endDate: '2019',
    description: 'Focused on software engineering, algorithms, and distributed systems.',
    achievements: [
      'GPA: 3.8/4.0',
      'Published research paper on distributed computing',
      'Teaching Assistant for Data Structures course',
    ],
  },
  {
    id: '2',
    institution: 'College Name',
    degree: 'Bachelor of Science',
    field: 'Computer Engineering',
    startDate: '2013',
    endDate: '2017',
    description: 'Comprehensive education in computer systems, programming, and mathematics.',
    achievements: [
      'Graduated with Honors',
      'President of Computer Science Club',
      'Won university hackathon 2016',
    ],
  },
];

const certifications = [
  {
    id: '1',
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2022',
  },
  {
    id: '2',
    name: 'Professional Scrum Master',
    issuer: 'Scrum.org',
    date: '2021',
  },
];

export function Education() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-gray-900 mb-2">Education</h1>
        <p className="text-gray-600">
          My academic background and continuous learning journey.
        </p>
      </div>

      {/* Degrees */}
      <div className="space-y-6">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">
                  {edu.degree} in {edu.field}
                </h3>
                <div className="flex items-center gap-2 text-gray-700 mb-2">
                  <GraduationCap size={18} />
                  <span>{edu.institution}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={18} />
                  <span>
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{edu.description}</p>

            {edu.achievements && (
              <div>
                <p className="text-gray-700 mb-2">Highlights:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 ml-2">
                  {edu.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-gray-900 mb-6">Certifications</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-gray-400 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Award className="text-blue-600 flex-shrink-0" size={24} />
                <div>
                  <h4 className="text-gray-900 mb-1">{cert.name}</h4>
                  <p className="text-gray-600">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm">{cert.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
