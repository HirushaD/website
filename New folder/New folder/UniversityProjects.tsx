import { GraduationCap, Download, ExternalLink, FileText, Calendar, Users, Star } from 'lucide-react';
import { useState } from 'react';

interface Assignment {
  id: string;
  title: string;
  course: string;
  semester: string;
  type: 'individual' | 'group';
  grade?: string;
  description: string;
  technologies: string[];
  fileUrl?: string;
  githubUrl?: string;
  collaborators?: string[];
  highlights: string[];
}

const assignments: Assignment[] = [
  {
    id: '1',
    title: 'Distributed Database System',
    course: 'CS 5320 - Database Systems',
    semester: 'Fall 2024',
    type: 'group',
    grade: 'A',
    description:
      'Implemented a distributed database system with ACID compliance, replication, and fault tolerance. The system supports concurrent transactions and automatic failover.',
    technologies: ['Java', 'PostgreSQL', 'Docker', 'Raft Consensus'],
    githubUrl: 'https://github.com/yourusername/distributed-db',
    collaborators: ['Alice Johnson', 'Bob Smith'],
    highlights: [
      'Achieved 99.9% uptime in stress tests',
      'Handled 10,000+ concurrent transactions',
      'Implemented 3-phase commit protocol',
    ],
  },
  {
    id: '2',
    title: 'Machine Learning Image Classifier',
    course: 'CS 4420 - Machine Learning',
    semester: 'Fall 2024',
    type: 'individual',
    grade: 'A+',
    description:
      'Built a convolutional neural network for image classification with 95% accuracy on the test dataset. Includes data augmentation and transfer learning.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/yourusername/ml-classifier',
    fileUrl: '#',
    highlights: [
      '95% accuracy on test set',
      'Implemented custom CNN architecture',
      'Used transfer learning with ResNet50',
    ],
  },
  {
    id: '3',
    title: 'Operating System Kernel Module',
    course: 'CS 4310 - Operating Systems',
    semester: 'Spring 2024',
    type: 'individual',
    grade: 'A',
    description:
      'Developed a custom Linux kernel module for process scheduling with priority-based algorithms and real-time constraints.',
    technologies: ['C', 'Linux Kernel', 'Make', 'GDB'],
    githubUrl: 'https://github.com/yourusername/kernel-module',
    highlights: [
      'Reduced context switch overhead by 15%',
      'Implemented priority inheritance',
      'Comprehensive testing with stress tests',
    ],
  },
  {
    id: '4',
    title: 'Compiler Design Project',
    course: 'CS 4240 - Compiler Design',
    semester: 'Spring 2024',
    type: 'group',
    grade: 'A-',
    description:
      'Created a complete compiler for a subset of C language, including lexical analysis, parsing, semantic analysis, and code generation.',
    technologies: ['Java', 'ANTLR', 'JUnit', 'Assembly'],
    githubUrl: 'https://github.com/yourusername/compiler',
    collaborators: ['Charlie Brown', 'Diana Prince'],
    highlights: [
      'Supports functions, loops, and arrays',
      'Optimized intermediate representation',
      'Generated efficient x86 assembly code',
    ],
  },
  {
    id: '5',
    title: 'Network Protocol Simulator',
    course: 'CS 4390 - Computer Networks',
    semester: 'Fall 2023',
    type: 'individual',
    grade: 'A',
    description:
      'Simulated TCP/IP protocol stack with congestion control, flow control, and error handling mechanisms.',
    technologies: ['Python', 'Socket Programming', 'Wireshark'],
    githubUrl: 'https://github.com/yourusername/network-sim',
    highlights: [
      'Implemented TCP Reno and Cubic',
      'Simulated packet loss and delays',
      'Visualized network performance metrics',
    ],
  },
];

export function UniversityProjects() {
  const [selectedType, setSelectedType] = useState<'all' | 'individual' | 'group'>('all');

  const filteredAssignments =
    selectedType === 'all'
      ? assignments
      : assignments.filter((a) => a.type === selectedType);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">University Projects & Assignments</h1>
            <p className="text-gray-600">
              Academic work, course projects, and assignments completed during my studies.
              Shared here for portfolio and reference purposes.
            </p>
          </div>
          <div className="flex items-center gap-2 text-yellow-600 bg-yellow-50 px-4 py-2 rounded-lg">
            <GraduationCap size={24} />
            <span>{assignments.length} Projects</span>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <span className="text-gray-700">Filter by type:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedType === 'all'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedType('individual')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedType === 'individual'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Individual
            </button>
            <button
              onClick={() => setSelectedType('group')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedType === 'group'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Group Projects
            </button>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-gray-900">{assignment.title}</h3>
                  {assignment.grade && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      <Star size={14} />
                      Grade: {assignment.grade}
                    </span>
                  )}
                </div>
                <p className="text-gray-700 mb-2">{assignment.course}</p>
                <div className="flex items-center gap-4 text-gray-600 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{assignment.semester}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {assignment.type === 'group' ? (
                      <>
                        <Users size={16} />
                        <span>Group Project</span>
                      </>
                    ) : (
                      <>
                        <FileText size={16} />
                        <span>Individual Work</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{assignment.description}</p>

            {assignment.collaborators && assignment.collaborators.length > 0 && (
              <div className="mb-4">
                <p className="text-gray-700 mb-2">Collaborators:</p>
                <div className="flex flex-wrap gap-2">
                  {assignment.collaborators.map((collab) => (
                    <span
                      key={collab}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                    >
                      {collab}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <p className="text-gray-700 mb-2">Key Highlights:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-2">
                {assignment.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {assignment.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              {assignment.githubUrl && (
                <a
                  href={assignment.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <ExternalLink size={18} />
                  <span>View Code</span>
                </a>
              )}
              {assignment.fileUrl && (
                <a
                  href={assignment.fileUrl}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <Download size={18} />
                  <span>Download Report</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-gray-700">
          📚 <span>Academic Integrity:</span> These projects are shared for portfolio purposes. 
          Please respect academic integrity policies and use these as reference only.
        </p>
      </div>
    </div>
  );
}