function Footer() {
  return (
    <div className="bg-gray-900 text-gray-300 px-10 pt-16">
      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto pb-12">

        {/* Logo */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            Circle
          </h2>
          <p className="text-sm">
            Making community management simple and effective.
          </p>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-semibold mb-3">Products</h4>
          <ul className="space-y-2 text-sm">
            <li>Delta</li>
            <li>Sigma</li>
            <li>Zeta</li>
            <li>Alpha</li>
            <li>Acumen</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>Help</li>
            <li>Training Videos</li>
            <li>Webinars</li>
            <li>Request a Demo</li>
            <li>Create Surveys</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-6 text-sm flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
        <p>© 2022 Circle. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Data & Security</span>
        </div>
      </div>
    </div>
  );
}

export default Footer;
