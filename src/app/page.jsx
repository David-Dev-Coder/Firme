export default function Home() {

    return (
        <div className="flex flex-col gap-16">
            <header className="fixed top-0 w-full grid grid-cols-[1fr_auto_1fr] place-items-center z-10 py-4 px-6">
                cabeça
            </header>
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
            </main>
            <footer className="row-start-3 min-h-24 w-full grid place-items-center">
                pé
            </footer>
        </div>
    );
}
