import Hero from "@/components/Hero";
import ProductTicker from "@/components/ProductTicker";


export default function Home() {
    return (
        <main className="bg-nolimit-poster min-h-svh w-full flex flex-col overflow-x-clip">
            <Hero />
            <ProductTicker />
        </main>
    );
}