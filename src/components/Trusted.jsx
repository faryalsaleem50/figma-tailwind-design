function Trusted() {
  return (
    <div className="text-center py-14 bg-white">
      <p className="text-gray-700 mb-8">
        Trusted by <span className="font-bold">100,000+</span> customers
        in 90+ countries
      </p>

      {/* Logos */}
      <div className="flex flex-wrap justify-center items-center gap-10 opacity-80">
        <span className="font-semibold">Capgemini</span>
        <span className="font-semibold">Yamaha</span>
        <span className="font-semibold">Biocon</span>
        <span className="font-semibold">Dell</span>
        <span className="font-semibold">Shell</span>
      </div>
    </div>
  );
}

export default Trusted;
