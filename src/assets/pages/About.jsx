import CountryFacts from "../../api/countryData.json";


export const About = () => {
  return (
    <section className="bg-gray-900 text-white py-12 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto mb-8">
        <h2 className="text-3xl font-bold mb-4">
          Here are the details of various countries:
        </h2>
        <p className="text-gray-300">
          We are committed to providing accurate and up-to-date information about each country.
        </p>
      </div>

      <div className="grid gap-6 max-w-4xl mx-auto sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

        {CountryFacts.map((country) => {
          const { id, Country, Capital, Population, InterestingFacts } = country;
          return (
            <div
              className="bg-gray-800 text-white shadow-lg rounded-lg overflow-hidden"
              key={id}
            >
              <div className="p-6">
                <p className="text-xl font-bold mb-2">{Country}</p>
                <p className="mb-1">
                  <span className="font-semibold">Capital:</span> {Capital}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Population:</span> {Population}
                </p>
                <p>
                  <span className="font-semibold">Interesting Facts:</span> {InterestingFacts}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
