export default function PrivacyPage() {
  return (
    <section className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-4xl mx-auto border rounded-lg p-10">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

        <p className="text-stone-600 mb-6">
          At CloudCater X, your privacy is extremely important to us.
          This Privacy Policy explains how we collect, use, and protect
          your information.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          1. Information We Collect
        </h2>
        <p className="text-stone-600 mb-6">
          We collect basic account details (such as email and name),
          uploaded images for recipe generation, and usage data to
          improve our service.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          2. How We Use Your Data
        </h2>
        <p className="text-stone-600 mb-6">
          Your data is used only to provide and improve CloudCater X
          features. We never sell or share your data with advertisers.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          3. Image & AI Processing
        </h2>
        <p className="text-stone-600 mb-6">
          Uploaded images are processed securely by AI models and are
          not stored permanently unless required for feature history.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          4. Security
        </h2>
        <p className="text-stone-600 mb-6">
          We use industry-standard encryption and authentication
          practices to keep your data safe.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          5. Your Rights
        </h2>
        <p className="text-stone-600 mb-6">
          You may request access, updates, or deletion of your data at
          any time by contacting us.
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          6. Contact Us
        </h2>
        <p className="text-stone-600">
          📧 Email: <strong>support@cloudcaterx.com</strong>
        </p>
      </div>
    </section>
  );
}
