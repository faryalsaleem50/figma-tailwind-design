function Hero() {
  return (
    <div className="bg-teal-50 text-center px-6 pt-20">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        A powerful online engagement tool <br />
        that’s intuitive and simple to use.
      </h1>

      <p className="text-gray-600 max-w-2xl mx-auto mb-6">
        With stellar one-click reports and unmatched support,
        see how Circle will make a difference in your business.
      </p>

      <button className="bg-teal-500 text-white px-6 py-3 rounded mb-16">
        Get started free →
      </button>

      {/* IMAGE WITH MASK STYLE */}
      <div className="flex justify-center">
        <svg
          viewBox="0 0 1000 380"
          className="w-full max-w-4xl"
        >
          <defs>
            <clipPath id="circleMask">
              <circle cx="180" cy="190" r="160" />
              <circle cx="420" cy="190" r="180" />
              <circle cx="660" cy="190" r="160" />
              <circle cx="880" cy="190" r="140" />
            </clipPath>
          </defs>

          <image
            href="https://thumbs.dreamstime.com/b/group-diversity-people-team-smiling-excited-success-work-laptop-modern-office-creative-multiethnic-diverse-125087305.jpg"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#circleMask)"
          />
        </svg>
      </div>
    </div>
  );
}

export default Hero;
