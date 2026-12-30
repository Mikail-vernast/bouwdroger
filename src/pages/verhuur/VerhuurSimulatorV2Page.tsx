import { DroogSimulator } from "./VerhuurSimulatorPage";

/**
 * Droogsimulator V2: dezelfde werfsimulator, maar een rijwoning staat als het echte huis in de
 * 3D-straat (renders van 30-12-2026). Testversie op noindex; de live simulator blijft /verhuur/simulator.
 */
const VerhuurSimulatorV2Page = () => <DroogSimulator soort="werf" straat3d />;

export default VerhuurSimulatorV2Page;
