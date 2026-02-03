export default function TermsPage() {
  return (
    <section className="min-h-screen px-6 py-24 bg-stone-50">
      <div className="max-w-4xl mx-auto bg-white p-10 border rounded-lg">
        <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>

        <p className="text-stone-600 mb-6">
          Welcome to CloudCater X. By using our platform, you agree to
          the following terms and conditions.
        </p>

        <h2 className="text-2xl font-semibold mb-2">1. Use of Service</h2>
        <p className="text-stone-600 mb-6">
          CloudCater X provides AI-generated recipe suggestions for
          informational purposes only. Users are responsible for food
          safety and dietary decisions.
        </p>

        <h2 className="text-2xl font-semibold mb-2">2. Accounts</h2>
        <p className="text-stone-600 mb-6">
          You are responsible for maintaining the confidentiality of
          your account credentials.
        </p>

        <h2 className="text-2xl font-semibold mb-2">3. Payments</h2>
        <p className="text-stone-600 mb-6">
          Paid subscriptions are billed monthly and are non-refundable
          unless required by law.
        </p>

        <h2 className="text-2xl font-semibold mb-2">4. Changes</h2>
        <p className="text-stone-600">
          We may update these terms at any time. Continued use of the
          platform means acceptance of updated terms.
        </p>
      </div>
    </section>
  );
}
