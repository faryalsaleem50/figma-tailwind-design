function InfoSection() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12 px-10 py-20">
      <img
        src="https://media.licdn.com/dms/image/v2/C4E12AQEUVLa68NVQgA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1631575623528?e=2147483647&v=beta&t=l0h5ILCPCNe3tuwV2BX-o10xEYOW9ZQGlsWT53FAX6k"
       
        className="w-full max-w-md rounded-lg"
      />

      <div>
        <h3 className="text-3xl font-bold mb-4">
          Manage your community easily
        </h3>

        <p className="text-gray-600 mb-5">
          Control members, content and engagement from one place.
        </p>

        <button className="text-teal-500 font-medium">
          Learn More →
        </button>
      </div>
    </div>
  );
}

export default InfoSection;
