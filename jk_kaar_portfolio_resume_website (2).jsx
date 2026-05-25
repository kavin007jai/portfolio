export default function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white font-sans">
      {/* Animated Background Blobs */}
      <div className="absolute top-[-120px] left-[-100px] w-96 h-96 bg-pink-500 opacity-30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-[40%] left-[40%] w-80 h-80 bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/5 border-b border-white/10 px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide text-pink-400">
          JAYAKAVIN
        </h1>

        <div className="flex gap-6 text-sm md:text-base text-gray-300">
          <a href="#about" className="hover:text-pink-400 transition">About</a>
          <a href="#skills" className="hover:text-pink-400 transition">Skills</a>
          <a href="#projects" className="hover:text-pink-400 transition">Projects</a>
          <a href="#contact" className="hover:text-pink-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-10 max-w-4xl">
          <p className="text-pink-400 tracking-[4px] uppercase text-sm mb-4">
            Portfolio Resume Website
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            JAYAKAVIN S
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-8 max-w-3xl mx-auto">
            Information Technology student focused on Data Analytics,
            Web Development, SAP & ERP concepts with strong interest in
            problem solving, communication, and technology-driven business solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="https://github.com/kavin007jai"
              target="_blank"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/jayakavin-jk-17b2882a7"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 backdrop-blur-lg hover:bg-white/10 transition duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-pink-400">About Me</h2>

            <p className="text-gray-300 leading-8 text-lg">
              I am an Information Technology student with interest in
              Data Analytics, Web Development, SAP, and ERP concepts.
              I enjoy learning new technologies, solving real-world problems,
              and working collaboratively in team environments.
            </p>

            <p className="text-gray-400 leading-8 mt-5">
              Through internships, projects, symposium coordination,
              Smart India Hackathon participation, and Java bootcamp training,
              I developed communication, leadership, technical, and problem-solving skills.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-blue-500 blur-2xl opacity-20 rounded-3xl"></div>

            <div className="relative backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="space-y-4 text-lg text-gray-300">
                <p>📍 Chennai, India</p>
                <p>📧 sankarjayakavin@gmail.com</p>
                <p>📱 +91 9677793571</p>
                <p>🎯 Interested in SAP & Full Stack Technologies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-pink-400 mb-14">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Programming',
              skills: ['Python', 'Java', 'HTML', 'CSS', 'SQL Basics'],
            },
            {
              title: 'Tools & Platforms',
              skills: ['Power BI', 'Excel', 'MySQL', 'GitHub'],
            },
            {
              title: 'Concepts',
              skills: ['SAP Basics', 'ERP Workflow', 'Data Analytics', 'Problem Solving'],
            },
          ].map((card, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-5 text-blue-300">
                {card.title}
              </h3>

              <ul className="space-y-3 text-gray-300">
                {card.skills.map((skill, i) => (
                  <li key={i}>✔ {skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-pink-400 mb-14">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="group backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition duration-300 shadow-2xl">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">
              Data Analytics Dashboard
            </h3>

            <p className="text-gray-300 leading-8">
              Built dashboards and analyzed datasets using Python, Excel,
              and Power BI to generate insights and visualize trends.
            </p>
          </div>

          <div className="group backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition duration-300 shadow-2xl">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">
              Web Development Project
            </h3>

            <p className="text-gray-300 leading-8">
              Developed responsive front-end web pages using HTML and CSS
              during academic projects and internship activities.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-pink-400 mb-14">
          Experience & Leadership
        </h2>

        <div className="space-y-8">
          <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-blue-300 mb-3">
              Smart India Hackathon Finalist
            </h3>
            <p className="text-gray-300 leading-8">
              Worked as team lead by coordinating ideas, planning workflows,
              and presenting project concepts collaboratively.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-blue-300 mb-3">
              Java Bootcamp Trainer
            </h3>
            <p className="text-gray-300 leading-8">
              Conducted Java fundamentals sessions for Polytechnic students
              and improved communication and explanation skills.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-blue-300 mb-3">
              Symposium Coordinator
            </h3>
            <p className="text-gray-300 leading-8">
              Organized technical events, coordinated participants,
              and managed event execution with team members.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-10 text-center shadow-2xl">
          <h2 className="text-4xl font-bold text-pink-400 mb-6">
            Let's Connect
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-8">
            Open to opportunities in SAP, Full Stack Development,
            Data Analytics, and technology-driven business solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="mailto:sankarjayakavin@gmail.com"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg"
            >
              Email Me
            </a>

            <a
              href="https://github.com/kavin007jai"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition duration-300"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-gray-500 border-t border-white/10 mt-10">
        © 2026 JAYAKAVIN S • Portfolio Website
      </footer>
    </div>
  );
}
