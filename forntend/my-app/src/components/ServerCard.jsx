
import Link from "next/link";

export default function ServerCard({
    title,
    description,
    route,
    number,
}) {
    return (
        <Link
            href={route}
            className="group relative flex min-h-36 w-full flex-col justify-center rounded-[28px] border border-white/50 bg-transparent px-8 py-7 transition-all duration-300 hover:border-white hover:bg-white/[0.04] hover:translate-x-1"
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="mb-3 text-xs tracking-[0.3em] text-gray-500">
                        SERVER / {number}
                    </p>

                    <h2 className="text-2xl font-semibold tracking-wide text-white transition-colors group-hover:text-gray-200">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm text-gray-400">
                        {description}
                    </p>
                </div>

                <span className="text-3xl text-gray-500 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white">
                    →
                </span>
            </div>
        </Link>
    );
}
