export default function Features() {
  return (
    <section className="bg-teal-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Easy for beginners. Powerful for experts.
        </h2>

        {/* Tabs (static) */}
        <div className="flex justify-center gap-8 mb-12 text-sm font-semibold">
          <span className="text-teal-600 border-b-2 border-teal-600 pb-1">
            Create
          </span>
          <span className="text-gray-400">Distribute</span>
          <span className="text-gray-400">Collect</span>
          <span className="text-gray-400">Analyze</span>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left text */}
          <div>
            <h3 className="text-xl font-bold mb-4">Research</h3>
            <p className="text-gray-600 mb-6">
              Build professional surveys, ask better questions
              and get powerful insights with simple tools.
            </p>

            <button className="bg-teal-500 text-white px-6 py-3 rounded">
              Get started free
            </button>
          </div>

          {/* Right image */}
          <div>
            <img
              src="https://img.freepik.com/free-photo/business-survey-research-concept_53876-121246.jpg"
              alt="team"
              className="rounded-lg shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
