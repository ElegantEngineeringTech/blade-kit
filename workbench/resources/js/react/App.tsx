import { Suspense } from "react";
import IndexPage from "./pages/IndexPage";
import { components, currentSlug, url } from "./registry";

const slug = currentSlug();
const entry = components.find((component) => component.slug === slug);

document.title = entry ? `${entry.name} · React · Blade Kit` : "React · Blade Kit";

export default function App() {
    if (!slug) return <IndexPage />;

    if (entry) {
        return (
            <Suspense>
                <entry.page />
            </Suspense>
        );
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-3">
            <p className="font-semibold">No React demo for “{slug}”.</p>
            <a href={url()} className="text-sm text-gray-600 underline">
                All components
            </a>
        </div>
    );
}
