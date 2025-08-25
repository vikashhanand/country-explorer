export const Contact = () => {
  return (
    <section className="bg-gray-900 text-white py-12 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-lg w-full bg-white text-gray-900 rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>
        
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Your Name" 
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          
          <input 
            type="email" 
            placeholder="Your Email" 
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          
          <textarea 
            placeholder="Your Message" 
            required
            rows="5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          ></textarea>
          
          <button 
            type="submit" 
            className="w-full bg-yellow-400 text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-yellow-500 transition cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};
