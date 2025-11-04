"use client";
import Navbar from "../components/Navbar";
import { Link } from "react-router";
import Footer from "../components/Footer";
import MenuSection from "../components/MenuSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <header className="relative min-h-screen sm:min-h-[80vh]">
        <video
          className="absolute inset-0 w-full h-full object-cover brightness-50 sm:brightness-75"
          playsInline
          autoPlay
          muted
          loop
          aria-hidden="true"
        >
          <source src="/images/MyswahiliSoko2.mp4" type="video/mp4" />
          <img src="/images/MyswahiliSoko.gif" alt="" />
        </video>

        {/* Add overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 sm:bg-black/30"></div>

        <div className="relative container mx-auto px-4 py-8 sm:py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-8 max-w-7xl mx-auto">
            <div className="w-full lg:w-1/2 text-white">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                Karibu MySwahili Soko — Authentic Swahili Flavours Delivered
              </h1>
              <p className="text-base sm:text-lg text-gray-100 mb-6 max-w-xl">
                Enjoy freshly prepared, homestyle Swahili dishes — seafood, pilau, biryani and coastal
                classics — made with local ingredients and fast delivery across the city.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/menu"
                  className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-orange-600 transition text-center w-full sm:w-auto"
                  aria-label="View menu"
                >
                  View Menu
                </Link>

                <Link
                  to="/cart"
                  className="inline-block border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition text-center w-full sm:w-auto"
                  aria-label="Open cart"
                >
                  Open Cart
                </Link>
              </div>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <li className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full shadow">🚚</span>
                  <div>
                    <div className="font-semibold text-white">Fast delivery</div>
                    <div className="text-gray-200 text-sm">Hot food to your door in minutes.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full shadow">🥬</span>
                  <div>
                    <div className="font-semibold text-white">Fresh ingredients</div>
                    <div className="text-gray-200 text-sm">Locally sourced & hand-prepared.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full shadow">🔒</span>
                  <div>
                    <div className="font-semibold text-white">Secure payments</div>
                    <div className="text-gray-200 text-sm">Card, Mpesa & cash on delivery.</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
              <div className="rounded-xl overflow-hidden shadow-2xl bg-white/95 backdrop-blur-sm transform hover:scale-105 transition duration-300">
                <img
                  src="images/pilauNyama.jpg"
                  alt="Swahili feast"
                  className="w-full h-48 sm:h-72 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="font-semibold text-lg sm:text-xl mb-2">Today's special: Pilau & Nyama Choma</h3>
                  <p className="text-sm sm:text-base text-gray-600">Served with kachumbari and house chutney.</p>
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <Link 
                      to="/menu" 
                      className="text-sm sm:text-base bg-primary text-white px-4 py-2 rounded-lg w-full sm:w-auto text-center"
                    >
                      Order now
                    </Link>
                    <Link 
                      to="/menu" 
                      className="text-sm sm:text-base border border-primary text-primary px-4 py-2 rounded-lg w-full sm:w-auto text-center"
                    >
                      See similar dishes
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 sm:py-12">
        <section className="mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Popular categories</h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { 
                title: "Seafood", 
                img: "/images/hero01.png"  // Update with local images
              },
              { title: "Rice & Pilau", img: "/images/hero02.png" },
              { title: "Grills", img: "/images/hero03.png" },
              { title: "Vegetarian", img: "/images/hero04.png" },
            ].map((cat) => (
              <Link
                key={cat.title}
                to="/menu"
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
                aria-label={`Browse ${cat.title}`}
              >
                <div className="h-32 sm:h-40 w-full overflow-hidden">
                  <img 
                    src={cat.img} 
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                  />
                </div>
                <div className="p-4">
                  <div className="font-semibold text-center">{cat.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <MenuSection />

        <section className="mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">What customers say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <blockquote className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <p className="text-gray-800 text-lg italic">"Amazing flavours and fast delivery. The pilau transported me back home!"</p>
              <cite className="block mt-4 text-sm text-gray-600 font-medium">— Amina</cite>
            </blockquote>

            <blockquote className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <p className="text-gray-800 text-lg italic">"Great value and friendly riders. Highly recommend the seafood platter."</p>
              <cite className="block mt-4 text-sm text-gray-600 font-medium">— Daniel</cite>
            </blockquote>
          </div>
        </section>

        <section className="text-center py-12 sm:py-16 bg-primary/5 rounded-xl">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4">Ready to order?</h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto px-4">Browse the menu and get your favourite Swahili dishes delivered today.</p>
          <Link 
            to="/menu" 
            className="inline-block bg-primary text-orange-700 px-8 py-4 border-orange-700 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors shadow-md hover:shadow-lg hover:text-white"
          >
            Order now
          </Link>
        </section>
        
      </main>
      <Footer />
    </>
  );
}
