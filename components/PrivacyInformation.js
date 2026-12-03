"use client";

import styled from "styled-components";
import { theme } from "@/lib/theme";

const Section = styled.section`
  padding: 8rem 5% 5rem;
  background: ${theme.colors.background.light};
`;

const Content = styled.div`
  max-width: 860px;
  margin: 0 auto;

  h1 {
    color: ${theme.colors.text.primary};
    font-size: clamp(2rem, 5vw, 3rem);
    line-height: 1.2;
    margin-bottom: 2rem;

    &::after {
      content: "";
      display: block;
      width: 100px;
      height: 4px;
      background: ${theme.gradients.primary};
      margin-top: 1rem;
      border-radius: 2px;
    }
  }

  h2 {
    color: ${theme.colors.text.primary};
    font-size: 1.5rem;
    margin: 2rem 0 0.75rem;
  }

  p {
    color: ${theme.colors.text.secondary};
    font-size: 1.05rem;
    line-height: 1.8;
    margin-bottom: 1rem;
  }

  a {
    color: ${theme.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    overflow-wrap: anywhere;
  }
`;

export default function PrivacyInformation() {
  return (
    <Section>
      <Content>
        <h1>Privacy information</h1>
        <h2>Booking inquiries</h2>
        <p>
          Our booking form collects your name, email address, phone number,
          preferred date, trip type, guest count, and message. Web3Forms delivers
          your request to Captain John so he can respond and arrange your trip.
        </p>

        <h2>Website analytics</h2>
        <p>
          Google Analytics may use cookies to help us understand page visits and
          booking-related actions, including selected trip types and guest
          counts. Our analytics events exclude names, email addresses, phone
          numbers, requested trip dates, and messages. We send page paths without URL query
          details. Advertising personalization is disabled in our Analytics
          configuration.
        </p>
        <p>
          You can block or delete analytics cookies in
          your browser settings, or use the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout">
            Google Analytics opt-out browser add-on
          </a>{" "}
          where supported. Read{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from partner websites
          </a>.
        </p>

        <h2>Website services</h2>
        <p>
          Vercel hosts this website. Google supplies the Google Maps reviews and
          reviewer photos displayed here. These providers process information
          as part of delivering their services. Links to social media and other
          websites take you to services with their own privacy practices.
        </p>

        <h2>Questions</h2>
        <p>
          For questions about your booking information or this page, contact
          Captain John at{" "}
          <a href="mailto:johnstyron62@gmail.com">johnstyron62@gmail.com</a>.
        </p>
      </Content>
    </Section>
  );
}
