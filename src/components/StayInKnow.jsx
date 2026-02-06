function StayInKnow() {
  return (
    <div className="bg-teal-50 py-20 px-8 text-center">
      <h2 className="text-3xl font-bold mb-12">
        Stay in the know
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded shadow p-6 text-left">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlCknn85sYjV8ox1VDK6cS7OuNmwm5h62r0Q&s"
            className="rounded mb-4 object-cover w-full h-40"
          />
          <h3 className="font-semibold mb-2">
            Latest Industry News
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Read the most recent updates and insights in your field.
          </p>
          <button className="bg-teal-500 text-white px-4 py-2 rounded text-sm">
            Read more
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded shadow p-6 text-left">
          <img
            src="https://static.toiimg.com/thumb/msid-94248796,width-1280,height-720,resizemode-4/94248796.jpg"
            className="rounded mb-4 object-cover w-full h-40"
          />
          <h3 className="font-semibold mb-2">
            Upcoming Events
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Stay updated with upcoming events and meetups.
          </p>
          <button className="bg-teal-500 text-white px-4 py-2 rounded text-sm">
            Read more
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded shadow p-6 text-left">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy5qv6ZLYcleMgpRkWw-eMrs6rZpriliNlow&s"
            className="rounded mb-4 object-cover w-full h-40"
          />
          <h3 className="font-semibold mb-2">
            Community Tips & Tricks
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Helpful tips to grow and engage your community.
          </p>
          <button className="bg-teal-500 text-white px-4 py-2 rounded text-sm">
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}

export default StayInKnow;
