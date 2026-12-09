import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import usePortfolio from '../../hooks/use-portfolio';
import LineReveal from '../ui/line-reveal';
import Signature from '../ui/signature';

const BASE = import.meta.env.BASE_URL;

/** 이야기 사이사이에 들어가는 사진 (캡션은 사진 위에 작게 표시) */
const PHOTOS = [
  { src: 'profile-face.webp', caption: 'First line of code', alt: '웃고 있는 김하미 일러스트', tone: '' },
  { src: 'profile-hands.webp', caption: 'Making things', alt: '손을 모으고 앉아 있는 김하미 일러스트', tone: 'is-wide' },
  { src: 'profile-stool.webp', caption: 'Off the clock', alt: '스툴에 앉아 쉬는 김하미 일러스트', tone: 'is-mono' },
];

/**
 * 트랙에 놓을 아이템 목록을 만든다: 소개 → (사진 → 이야기) × N → 기본 정보
 * 이야기 내용은 about-me-data.js 의 sections 를 그대로 사용한다.
 */
function buildItems(sections) {
  const items = [{ id: 'intro', type: 'intro' }];
  sections.forEach((section, index) => {
    const photo = PHOTOS[index % PHOTOS.length];
    items.push({ id: `photo-${section.id}`, type: 'photo', photo, index });
    items.push({ id: `story-${section.id}`, type: 'story', section, index });
  });
  items.push({ id: 'info', type: 'info' });
  return items;
}

/**
 * AboutMeSection 컴포넌트 - 가로 스크롤 스토리 트랙 (레퍼런스의 사진 + 인용문 가로 스크롤)
 * 데스크톱에서는 화면을 고정한 채 스크롤에 맞춰 옆으로 흐르고, 모바일에서는 손가락으로 넘긴다.
 * 데이터는 PortfolioContext 에서 가져오므로 데이터가 바뀌면 바로 반영된다.
 *
 * Example usage:
 * <AboutMeSection />
 */
export default function AboutMeSection() {
  const { aboutMeData } = usePortfolio();
  const { basicInfo, sections } = aboutMeData;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const items = buildItems(sections);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    // 데스크톱 + 동작 줄이기 해제일 때만 고정(pin) 가로 스크롤. 그 외에는 CSS 가로 스크롤.
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, [items.length]);

  const infoRows = [
    { label: '학력', value: basicInfo.education },
    { label: '전공', value: basicInfo.major },
    { label: '경력', value: basicInfo.experience },
  ];

  return (
    <section
      id="about-me"
      className="hm-story"
      data-theme="light"
      aria-labelledby="about-me-title"
      ref={sectionRef}
    >
      <div className="hm-story__viewport">
        <ul className="hm-story__track" ref={trackRef}>
          {items.map((item) => {
            if (item.type === 'intro') {
              return (
                <li key={item.id} className="hm-story__item is-intro">
                  <p className="hm-eyebrow">
                    <LineReveal>Scroll to read</LineReveal>
                  </p>
                  <h2 id="about-me-title" className="hm-title">
                    <span className="hm-title__serif">About</span>
                    <span className="hm-title__bold">Me</span>
                  </h2>
                  <p className="hm-story__hint">
                    {basicInfo.name}의 이야기 <span aria-hidden="true">→</span>
                  </p>
                </li>
              );
            }

            if (item.type === 'photo') {
              const { photo, index } = item;
              return (
                <li key={item.id} className={`hm-story__item is-photo is-pos-${index % 3}`}>
                  <p className="hm-eyebrow hm-story__caption">{photo.caption}</p>
                  <img
                    className={`hm-story__photo ${photo.tone}`}
                    src={`${BASE}${photo.src}`}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              );
            }

            if (item.type === 'story') {
              const { section, index } = item;
              return (
                <li key={item.id} className={`hm-story__item is-story is-pos-${index % 3}`}>
                  <p className="hm-eyebrow hm-story__caption">{section.title}</p>
                  <div className="hm-story__quote">
                    {section.content.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <Signature className="hm-story__sign" />
                </li>
              );
            }

            return (
              <li key={item.id} className="hm-story__item is-info">
                <p className="hm-eyebrow hm-story__caption">Basic info</p>
                <dl className="hm-story__info">
                  <div>
                    <dt>이름</dt>
                    <dd>{basicInfo.name}</dd>
                  </div>
                  {infoRows.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
