import PageLayout from '../ui/PageLayout';
import BackToProcjectsButton from '../ui/BackToProcjectsButton';
import Link from 'next/link';
import Image from 'next/image';

export default function Page() {
  const images = [
    {
      src: '/pour-joy-ios/01_hero.png',
      alt: 'Pour Joy iOS Hero Image',
      width: 410,
      height: 198,
    },
    {
      src: '/pour-joy-ios/02_complete.png',
      alt: 'Pour Joy iOS Complete Image',
      width: 410,
      height: 198,
    },
    {
      src: '/pour-joy-ios/03_win.png',
      alt: 'Pour Joy iOS Win Image',
      width: 410,
      height: 198,
    },
    {
      src: '/pour-joy-ios/04_levels.png',
      alt: 'Pour Joy iOS Levels Image',
      width: 410,
      height: 198,
    },
    {
      src: '/pour-joy-ios/05_daily.png',
      alt: 'Pour Joy iOS Daily Image',
      width: 410,
      height: 198,
    },
    {
      src: '/pour-joy-ios/06_shop.png',
      alt: 'Pour Joy iOS Shop Image',
      width: 410,
      height: 198,
    },
  ];

  return (
    <PageLayout>
      <div className="max-w-5xl m-auto sm:p-6 md:p-8 lg:p-0">
        <BackToProcjectsButton />
        <h1 className="text-4xl font-bold mb-4">Pour Joy</h1>
        <p className="mb-4">
          I built Pour Joy as I always enjoyed water sorting games, sometimes a
          little bit too much. I was interested, how does puzzle generation
          works. What challenges does creating a puzzle game offers.
        </p>
        <h3 className="text-2xl font-bold mt-4 mb-4">Demo Video</h3>
        <div className="flex justify-center mb-4">
          <iframe
            src="https://www.youtube.com/embed/ObOZwtPd3_o"
            title="Pour Joy Video"
            width="300"
            height="500"
            className="rounded-lg"
            allowFullScreen
          ></iframe>
        </div>
        <p className="mb-4">
          The app is now live on both the App Store and Google Play Store.
        </p>
        <h3 className="text-2xl font-bold mt-4 mb-4">Screenshots</h3>
        <div className="flex flex-col md:flex-row items-center justify-around flex-wrap">
          {images.map((image, index) => (
            <div
              className={`h-min overflow-hidden rounded-lg md:mr-4 md:mb-4 ${
                index !== 0 ? 'mt-4 md:mt-0' : ''
              }`}
              key={image.src}
            >
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="hover:scale-110 transition-all duration-500"
              />
            </div>
          ))}
        </div>
        <h3 className="text-2xl font-bold mt-4 mb-4" id="support">
          Support
        </h3>
        <p className="mb-4">
          For support please write me an e-mail: svetlin.dev at gmail.com
        </p>
        <p className="mb-4">
          If you enjoy the game, please consider leaving a review on the App
          Store or Google Play Store. Your feedback helps me improve and reach
          more players!
        </p>
        <Link href="/pour-joy/privacy-policy">
          <span className="text-tertiary">Privacy policy</span>
        </Link>
      </div>
    </PageLayout>
  );
}
