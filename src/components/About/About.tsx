import { profile } from '../../data/profile_data';
import { SlideUpText } from '../slide-up-text';
import ProfileCard from './ProfileCard';

const workLinkClass = 'underline decoration-from-font underline-offset-4';

const About = () => {
  return (
    <section
      className='relative mt-14! flex w-[90vw] flex-col items-center md:mt-30! lg:mt-0! lg:min-h-dvh lg:justify-center xl:w-272'
      id='aboutsec'
    >
      <div id='about' className='absolute -top-40' />
      <div className='mt-12 flex w-full flex-col items-center gap-6 lg:mt-0 lg:translate-y-4 lg:flex-row lg:items-center lg:justify-around lg:gap-12'>
        {/* LEFT: Profile card */}
        <ProfileCard />

        {/* RIGHT: Hero text */}
        <div className='min-w-0 text-left'>
          <h1 className='pb-1 font-instrument text-4xl leading-[2.6rem] md:text-5xl md:leading-[3.2rem]'>
            <SlideUpText split='words' delay={0.5} stagger={0.06}>
              {profile.name}
            </SlideUpText>
          </h1>
          <p className='mt-3 text-sm opacity-90 md:mt-4 md:text-lg'>
            I&apos;m a {profile.jobTitle} at {profile.employer}.{' '}
            {profile.summary}
          </p>
          <p className='mt-2 text-sm opacity-90 md:text-lg'>
            See my work on{' '}
            <a className={workLinkClass} href={profile.work.marka}>
              Marka
            </a>{' '}
            and{' '}
            <a className={workLinkClass} href={profile.work.mugi}>
              Mugi
            </a>
            , and how my team won the{' '}
            <a className={workLinkClass} href={profile.work.govAi}>
              2024 GovAI Hackathon
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
