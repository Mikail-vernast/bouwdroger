import { useLoaderData } from "react-router-dom";
import GemeenteSjabloon from "./plaats/GemeenteSjabloon";
import type { gemeenteData } from "./plaats/gemeenteData";

const GemeentePage = () => {
  const data = useLoaderData() as Awaited<ReturnType<typeof gemeenteData>>;
  return <GemeenteSjabloon {...data} />;
};

export default GemeentePage;
