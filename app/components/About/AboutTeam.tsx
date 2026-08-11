// Social icon components (lucide-react dropped Github/Twitter/Linkedin)
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

const team: TeamMember[] = [
  {
    name: 'Elena Vance',
    role: 'Founder & CEO',
    bio: 'Book addict turned entrepreneur. Elena built ReadPulse to solve her own problem: too many books, not enough good recommendations.',
    avatar: 'EV',
  },
  {
    name: 'Marcus Cole',
    role: 'Head of Engineering',
    bio: 'Full-stack engineer and sci-fi fanatic. Marcus keeps ReadPulse fast, reliable, and ready to scale.',
    avatar: 'MC',
  },
  {
    name: 'Sophea Meas',
    role: 'Head of Design',
    bio: 'Designer and literary fiction lover. Sophea crafts experiences that make discovering books feel like an adventure.',
    avatar: 'SM',
  },
  {
    name: 'James Reid',
    role: 'Community Manager',
    bio: 'Former librarian and mystery enthusiast. James nurtures the ReadPulse community and keeps the conversations flowing.',
    avatar: 'JR',
  },
  {
    name: 'Priya Nair',
    role: 'Data & Recommendations',
    bio: 'Data scientist and romance reader. Priya builds the algorithms that surface the perfect book at the perfect moment.',
    avatar: 'PN',
  },
  {
    name: 'Lucas Hart',
    role: 'Mobile Engineer',
    bio: 'Fantasy devotee and mobile-first thinker. Lucas ensures the ReadPulse experience is seamless on every device.',
    avatar: 'LH',
  },
];

const avatarColors = [
  'from-indigo-500 to-purple-500',
  'from-cyan-500 to-blue-500',
  'from-rose-500 to-pink-500',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-500',
  'from-violet-500 to-indigo-500',
];

export default function AboutTeam() {
  return (
    <section className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">The People</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Meet the Team</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            A small, passionate group of readers and builders on a mission to make the world read more.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition group"
            >
              {/* Avatar */}
              <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${avatarColors[i]} flex items-center justify-center text-white font-bold text-lg mb-4`}>
                {member.avatar}
              </div>

              <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-3">{member.role}</p>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{member.bio}</p>

              {/* Social links */}
              <div className="flex space-x-3 text-gray-300">
                <a href="#" className="hover:text-indigo-600 transition" aria-label="Twitter">
                  <TwitterIcon />
                </a>
                <a href="#" className="hover:text-indigo-600 transition" aria-label="GitHub">
                  <GithubIcon />
                </a>
                <a href="#" className="hover:text-indigo-600 transition" aria-label="LinkedIn">
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-10 text-center text-white">
          <h3 className="text-2xl font-extrabold mb-3">Want to join our team?</h3>
          <p className="text-indigo-200 mb-6 max-w-md mx-auto text-sm">
            We are always looking for passionate readers and talented builders. Come help us shape the future of reading.
          </p>
          <a
            href="#"
            className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition text-sm"
          >
            View Open Roles
          </a>
        </div>
      </div>
    </section>
  );
}
