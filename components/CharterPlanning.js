"use client";

import Link from "next/link";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import { trackBookingClick } from "@/lib/analytics";

const Section = styled.section`
  padding: 4.5rem 5%;
  background: #f4f3ee;
  color: ${theme.colors.text.primary};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 4rem;

  @media (max-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Intro = styled.div`
  h2 {
    font-size: clamp(2.2rem, 4vw, 3.5rem);
    letter-spacing: -0.04em;
    line-height: 1.05;
    text-wrap: balance;
    margin-bottom: 1.25rem;
  }

  p {
    max-width: 42ch;
    color: ${theme.colors.text.secondary};
    line-height: 1.75;
  }
`;

const PlanningDetails = styled.dl`
  margin: 0;

  > div {
    padding: 1.25rem 0;
    border-top: 1px solid #d9d6cb;
  }

  dt {
    font-size: 1.15rem;
    font-weight: 750;
    margin-bottom: 0.5rem;
  }

  dd {
    margin: 0;
    color: ${theme.colors.text.secondary};
    line-height: 1.7;
  }
`;

const PlanningLink = styled(Link)`
  color: ${theme.colors.text.primary};
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: #a17c00;
  text-underline-offset: 0.22em;
  transition: color 180ms ease;

  &:hover {
    color: #775b00;
  }

  &:focus-visible {
    outline: 3px solid #a17c00;
    outline-offset: 4px;
  }
`;

const BookingLink = styled(PlanningLink)`
  display: inline-block;
  margin-top: 1.5rem;
`;

export default function CharterPlanning() {
  return (
    <Section aria-labelledby="charter-planning-title">
      <Container>
        <Intro>
          <h2 id="charter-planning-title">Before you pick a date</h2>
          <p>
            Tell Captain John which trip interests you, your preferred date,
            and how many people are coming. He will confirm availability and
            the details for your group.
          </p>
          <BookingLink
            href="/contact?source=homepage-planning"
            onClick={() => trackBookingClick({ source: "homepage-planning" })}
          >
            Request your charter date
          </BookingLink>
        </Intro>
        <PlanningDetails>
          <div>
            <dt>Daytime fishing or a night on the marsh</dt>
            <dd>
              <PlanningLink href="/rod-and-reel#inshore">Hopedale inshore fishing</PlanningLink>{" "}
              targets redfish and speckled trout. {" "}
              <PlanningLink href="/bowfishing">New Orleans bowfishing</PlanningLink>{" "}
              takes you out after dark, with equipment and instruction for
              guests age 8 and up. For red snapper, check the {" "}
              <PlanningLink href="/rod-and-reel#offshore">seasonal offshore option</PlanningLink>.
            </dd>
          </div>
          <div>
            <dt>Confirm the meeting point before you travel</dt>
            <dd>
              Trips explore Louisiana coastal waters near New Orleans.
              Captain John will confirm the exact meeting location, launch
              instructions, and departure time for your date. Allow time to
              travel to and from the launch when planning the rest of your day.
            </dd>
          </div>
        </PlanningDetails>
      </Container>
    </Section>
  );
}
