"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";

const ExperienceSection = styled.section`
  padding: 5rem 5%;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.mobile}) {
    padding: 3rem 1rem; /* Reduce horizontal padding on mobile */
  }
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 3rem;
  color: ${theme.colors.text.primary};
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 100px;
    height: 4px;
    background: ${theme.gradients.primary};
    margin: 1rem auto;
    border-radius: 2px;
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const ExperienceContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ExperienceImage = styled.div`
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  background: #f0f0f0;
  width: 100%;

  img {
    width: 100%;
    height: auto; /* Changed from height: 100% */
    display: block;
  }
`;

const ExperienceInfo = styled.div`
  h3 {
    font-size: 2rem;
    color: ${theme.colors.text.primary};
    margin-bottom: 1rem;
  }

  p {
    color: ${theme.colors.text.secondary};
    font-size: 1.1rem;
    margin-bottom: 1rem;
    line-height: 1.7;
  }
`;

const ExperienceHighlights = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const HighlightItem = styled.div`
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  h4 {
    color: ${theme.colors.primary.dark};
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.95rem;
  }
`;

export default function Experience() {
  return (
    <ExperienceSection id="experience">
      <SectionTitle>Fishing the Louisiana marsh</SectionTitle>
      <ExperienceContent>
        <ExperienceImage>
          <img
            src="/images/fishing_experience-1200.webp"
            srcSet="/images/fishing_experience-480.webp 480w, /images/fishing_experience-800.webp 800w, /images/fishing_experience-1200.webp 1200w"
            sizes="(max-width: 768px) calc(100vw - 2rem), (max-width: 1400px) calc(45vw - 1.5rem), 606px"
            width="1200"
            height="900"
            loading="lazy"
            decoding="async"
            alt="Hooked on Tails guests gathered behind a table of fish after a Louisiana charter"
          />
        </ExperienceImage>
        <ExperienceInfo>
          <h3>Local water, practical guidance</h3>
          <p>
            Fish the same waters that Captain John has known since childhood.
            The marshes around Hopedale and Lake Borgne hold redfish, speckled
            trout, black drum, sheepshead, and other seasonal catch.
          </p>
          <p>
            Whether you're a seasoned angler or picking up a rod for the first
            time, Captain John handles the boat, gear, and local strategy so
            your group can focus on fishing together.
          </p>
          <ExperienceHighlights>
            <HighlightItem>
              <h4>Daytime trips</h4>
              <p>See the Louisiana marsh from the water</p>
            </HighlightItem>
            <HighlightItem>
              <h4>Local guidance</h4>
              <p>Local knowledge from a lifelong waterman</p>
            </HighlightItem>
            <HighlightItem>
              <h4>Family friendly</h4>
              <p>Great for anglers of all ages and skill levels</p>
            </HighlightItem>
            <HighlightItem>
              <h4>Seasonal variety</h4>
              <p>Ask what species and water fit your date</p>
            </HighlightItem>
          </ExperienceHighlights>
        </ExperienceInfo>
      </ExperienceContent>
    </ExperienceSection>
  );
}
