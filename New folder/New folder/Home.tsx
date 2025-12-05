import { Github, Linkedin, Twitter, Mail, Download, Instagram, Youtube } from 'lucide-react';

export function Home() {
  const handleDownload = (type: 'cv' | 'bio') => {
    // In a real implementation, these would link to actual PDF files
    alert(`Downloading ${type.toUpperCase()}... (Add your actual file link here)`);
  };

  return (
    <div className="space-y-12">
      {/* Introduction Section */}
      <section className="bg-white rounded-lg shadow-sm p-8 md:p-12">
        <div className="max-w-3xl">
          <h1 className="text-gray-900 mb-4">
            Hi, I'm [Your Name]
          </h1>
          <p className="text-gray-600 mb-6">
            I'm a [Your Role/Title] passionate about [Your Interests]. 
            I specialize in [Your Specialization] and love building things that make a difference.
          </p>
          <p className="text-gray-600">
            With experience in [Your Key Skills], I've worked on projects ranging from 
            [Project Type 1] to [Project Type 2]. I'm always learning and exploring 
            new technologies to solve interesting problems.
          </p>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-gray-900 mb-6">Connect With Me</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Github className="text-gray-700" size={24} />
            <span className="text-gray-700">GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Linkedin className="text-gray-700" size={24} />
            <span className="text-gray-700">LinkedIn</span>
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Twitter className="text-gray-700" size={24} />
            <span className="text-gray-700">Twitter</span>
          </a>
          <a
            href="https://instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Instagram className="text-gray-700" size={24} />
            <span className="text-gray-700">Instagram</span>
          </a>
          <a
            href="https://youtube.com/@yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Youtube className="text-gray-700" size={24} />
            <span className="text-gray-700">YouTube</span>
          </a>
          <a
            href="mailto:your.email@example.com"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
          >
            <Mail className="text-gray-700" size={24} />
            <span className="text-gray-700">Email</span>
          </a>
        </div>
      </section>

      {/* Why I Built This Section */}
      <section className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-gray-900 mb-4">Why I Built This</h2>
        <p className="text-gray-600 mb-4">
          I created this website as a central hub to collect and organize all my digital presence 
          in one place. It serves multiple purposes:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
          <li>Store and showcase my professional journey, projects, and thoughts</li>
          <li>Have a single source of truth for my experience, education, and skills</li>
          <li>Track and reflect on how I spend my time and what I work on</li>
          <li>Connect with people who share similar interests</li>
          <li>Maintain control over my digital footprint and personal data</li>
        </ul>
      </section>

      {/* Downloadable Files Section */}
      <section className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-gray-900 mb-6">Download</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => handleDownload('cv')}
            className="flex items-center gap-2 px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Download size={20} />
            Download CV
          </button>
          <button
            onClick={() => handleDownload('bio')}
            className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors"
          >
            <Download size={20} />
            Download Bio
          </button>
        </div>
        <p className="text-gray-500 mt-4 text-sm">
          Replace the placeholder download handlers with links to your actual CV and Bio PDF files.
        </p>
      </section>
    </div>
  );
}