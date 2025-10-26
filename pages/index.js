// pages/index.js
export async function getServerSideProps() {
  return {
    redirect: {
      destination: "https://imeinow.net/express-unlocks",
      permanent: false,
    },
  };
}

export default function RedirectPage() {
  return null;
}
