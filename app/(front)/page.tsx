
import Head from "next/head";
import Hero from "@/components/frontend/Hero";

import Featured from "@/components/Home/Featured";

export default async function Home() {
  return (
    <>
      <Head>
        <title>
          Serafine
        </title>
        <meta
          name="description"
          content="Serafine connects care workers, and clients"
        />
        
      </Head>
      <section className="">
        <Hero />
        <Featured />
       
      </section>
    </>
  );
}
