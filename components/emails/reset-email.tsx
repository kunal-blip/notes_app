import * as React from "react";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

interface ResetPasswordEmailProps {
  userName: string;
  resetUrl: string;
}

export function ResetPasswordEmail({
  userName = "there",
  resetUrl = "https://example.com",
}: ResetPasswordEmailProps) {
  return (
    <Html dir="ltr" lang="en">
      <Head>
        <meta name="x-apple-disable-message-reformatting" />
        <meta
          name="format-detection"
          content="telephone=no,address=no,email=no,date=no,url=no"
        />
        <style>{`
          @media (prefers-color-scheme: dark) {
            li::marker {
              color: #c4c4c4;
            }
          }
        `}</style>
      </Head>
      <Preview>Reset your password</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading as="h1" style={heading}>
            Reset your password
          </Heading>

          <Text style={paragraph}>Hi {userName},</Text>

          <Text style={paragraph}>
            We received a request to reset the password for your account. Select
            the button below to choose a new password.
          </Text>

          <Section>
            <Row>
              <Column align="left">
                <Button href={resetUrl} style={button}>
                  <strong>Reset password</strong>
                </Button>
              </Column>
            </Row>
          </Section>

          <Text style={secondaryParagraph}>
            If the button doesn&apos;t work, copy and paste this link into your
            browser:
            <br />
            {resetUrl}
          </Text>

          <Text style={secondaryParagraph}>
            If you didn&apos;t request a password reset, you can safely ignore
            this email. Your password will remain unchanged.
          </Text>

          <Section style={footerSection}>
            <Hr style={divider} />
            <Text style={footerText}>
              You received this email because a password reset was requested for
              this address.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default ResetPasswordEmail;

// --- Styles ---

const main: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  fontSize: "1em",
  lineHeight: "155%",
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "600px",
  width: "100%",
  margin: "0 auto",
  padding: "0px",
};

const heading: React.CSSProperties = {
  margin: 0,
  padding: "16px 0 0 0",
  fontSize: "2.25em",
  lineHeight: "1.44em",
  fontWeight: "bold",
  textAlign: "left",
  color: "#000000",
};

const paragraph: React.CSSProperties = {
  margin: 0,
  padding: "0.5em 0",
  fontSize: "1em",
  lineHeight: "155%",
  color: "#000000",
};

const button: React.CSSProperties = {
  backgroundColor: "#010101",
  color: "#ffffff",
  borderRadius: "6px",
  fontWeight: 500,
  fontSize: "0.875em",
  lineHeight: "100%",
  textAlign: "center",
  textDecoration: "none",
  padding: "12px 16px",
  display: "inline-block",
};

const secondaryParagraph: React.CSSProperties = {
  margin: 0,
  padding: "0.5em 0",
  fontSize: "1em",
  lineHeight: "155%",
  color: "#52525b",
  wordBreak: "break-all",
};

const footerSection: React.CSSProperties = {
  paddingTop: "24px",
  fontSize: "0.8em",
};

const divider: React.CSSProperties = {
  width: "100%",
  border: "none",
  borderTop: "2px solid #eaeaea",
  margin: "0 0 1em 0",
};

const footerText: React.CSSProperties = {
  margin: 0,
  padding: "0.5em 0",
  fontSize: "1em",
  lineHeight: "155%",
  color: "#71717a",
  textAlign: "left",
};
