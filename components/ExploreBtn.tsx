"use client";

import Image from 'next/image'
import posthog from 'posthog-js'


const ExploreBtn = () => {
  const handleClick = () => {
    // Track explore button click
    posthog.capture('explore_button_clicked', {
      button_location: 'hero_section',
      target_section: 'events',
    });
  };

  return (
    <button type='button' id="explore-btn" className='mt-7 mx-auto' onClick={handleClick}>
      <a href="#events">Explore Btn</a>
      <Image src="/icons/arrow-down.svg" alt="Arrow Down Icon" width={24} height={24} />
    </button>
  )
}

export default ExploreBtn
