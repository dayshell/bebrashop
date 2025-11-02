import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center text-center">
      {/* Добавляем картинку */}
      <div className="mb-8 flex justify-center">
        <Image 
          src="/BEBRA1CASINO.png" // путь к картинке в public folder
          alt="Hero Image"
          width={400}
          height={200}
          className="rounded-lg"
        />
      </div>
      
      <h1 className="mb-4 text-2xl font-bold">Hello World</h1>
      <p className="text-fd-muted-foreground">
        You can open{' '}
        <Link
          href="/docs"
          className="text-fd-foreground font-semibold underline"
        >
          /docs
        </Link>{' '}
        and see the documentation.
      </p>
    </main>
  );
}