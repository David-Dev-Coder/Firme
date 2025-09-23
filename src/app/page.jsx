import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
    return (
        <div className="flex flex-col gap-16">
            <Header />
            <section className="w-full min-h-screen grid place-items-center">
                <div className="w-full min-h-screen bg-[url(/assets/img/header.png)] bg-cover bg-center relative after:bg-black/50 after:w-full after:h-full after:absolute"></div>
            </section>
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                <Carousel />
            </main>
            <Footer />
        </div>
    );
}
