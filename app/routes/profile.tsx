import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Profile() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Profile</h2>
        <p>Feature coming soon: Order history & account settings.</p>
      </div>
      <Footer />
    </>
  );
}
