export default function Awards() {
  return (
    <section className="py-20 text-center">
      <p className="text-sm text-teal-500 font-semibold mb-2">AWARDS</p>

      <h2 className="text-3xl font-bold mb-12">
        An award winning platform, loved by customers.
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
        
        {/* Card 1 */}
        <div className="bg-blue-50 p-6 rounded-xl shadow">
          <img
            src="https://png.pngtree.com/png-clipart/20190611/original/pngtree-wolf-logo-png-image_2306634.jpg"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Market leader</h3>
          <p className="text-sm text-gray-600">18 categories</p>
        </div>

        {/* Card 2 */}
        <div className="bg-purple-50 p-6 rounded-xl shadow">
          <img
            src="https://png.pngtree.com/png-vector/20211023/ourmid/pngtree-salon-logo-png-image_4004444.png"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Most loved SaaS</h3>
          <p className="text-sm text-gray-600">in 2021</p>
        </div>

        {/* Card 3 */}
        <div className="bg-blue-50 p-6 rounded-xl shadow">
          <img
            src="https://cdn.pixabay.com/photo/2022/08/22/02/05/logo-7402513_640.png"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Category leader</h3>
          <p className="text-sm text-gray-600">2022</p>
        </div>

        {/* Card 4 */}
        <div className="bg-green-200 p-6 rounded-xl shadow">
          <img
            src="https://template.canva.com/EAE1YAgPM_U/1/0/400w-R-Meu_EcnME.jpg"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Most recommended</h3>
          <p className="text-sm text-gray-600">tool 2021</p>
        </div>

        {/* Card 5 */}
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <img
            src="https://www.shutterstock.com/image-vector/c-letter-monogram-cycle-logo-600w-1814868356.jpg"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Champion survey</h3>
          <p className="text-sm text-gray-600">2022</p>
        </div>

        {/* Card 6 */}
        <div className=" bg-pink-50 p-6 rounded-xl shadow">
          <img
            src="https://img.pikbest.com/png-images/20241120/classic-football-vector-logo-with-simple-bold-design_11114973.png!bw700"
            className="h-16 mx-auto mb-4"
          />
          <h3 className="font-semibold">Top performer</h3>
          <p className="text-sm text-gray-600">Spring 2021</p>
        </div>

      </div>
    </section>
  );
}
