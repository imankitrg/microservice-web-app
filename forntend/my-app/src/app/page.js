
import ServerCard from "@/components/ServerCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] px-5 py-10 text-white sm:px-10">

      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col justify-center rounded-[35px] border border-white/40 px-6 py-12 sm:px-12">

        {/* Header */}
        <header className="mb-12 text-center">
          <p className="mb-4 text-xs tracking-[0.5em] text-gray-500">
            MICROSERVICES ARCHITECTURE
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Server Dashboard
          </h1>

          <p className="mt-4 text-sm text-gray-400 sm:text-base">
            Manage and explore your independent services.
          </p>
        </header>

        {/* Server Cards */}
        <section className="mx-auto flex w-full max-w-4xl flex-col gap-7">

          <ServerCard
            number="01"
            title="Auth Server"
            description="Authentication and user management service."
            route="/auth"
          />

          <ServerCard
            number="02"
            title="Product Server"
            description="Product management and inventory service."
            route="/product"
          />

          <ServerCard
            number="03"
            title="Order Server"
            description="Order creation and order management service."
            route="/order"
          />

        </section>

        {/* Footer */}
        <footer className="mt-14 text-center">
          <p className="text-xs tracking-widest text-gray-600">
            MICROSERVICES PROJECT © 2026
          </p>
        </footer>

      </div>

    </main>
  );
}
