import Hero from "@/components/Hero";
import ProductTicker from "@/components/ProductTicker";
import CategoryPreview from "@/components/home/CategoryPreview";
import HowItWorks from "@/components/home/HowItWorks";
import Audiences from "@/components/home/Audiences";


export default function Home() {
    return (
        <main className="w-full flex flex-col overflow-x-clip bg-cream">
            <div className="bg-hero-wash flex min-h-svh flex-col">
                <Hero />
                <ProductTicker />
            </div>
            <CategoryPreview />
            <HowItWorks />
            <Audiences />
        </main>
    );
}