import React from "react";
import PaymentPage from "@/components/PaymentPage";

const Username = async ({ params }) => {
  // The username from the URL might be encoded (e.g., "John%20Doe").
  // We need to decode it before passing it to the PaymentPage.
  // params is a plain object in Next.js App Router
  const username = params.username;
  // Decode %20 → space
  const decodedUsername = decodeURIComponent(username);
  return (
    <>
      <PaymentPage username={decodedUsername} />
    </>
  );
}

export default Username;