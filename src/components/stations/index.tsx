import { DogmaStation } from "@/components/stations/dogma-station";
import { EnergyStation } from "@/components/stations/energy-station";
import { KindsStation } from "@/components/stations/kinds-station";
import { MembraneStation } from "@/components/stations/membrane-station";
import { MitosisStation } from "@/components/stations/mitosis-station";
import { OrganelleStation } from "@/components/stations/organelle-station";
import { ScaleStation } from "@/components/stations/scale-station";

export function Station({ id }: { id: string }) {
  switch (id) {
    case "scale":
      return <ScaleStation />;
    case "kinds":
      return <KindsStation />;
    case "membrane":
      return <MembraneStation />;
    case "organelles":
      return <OrganelleStation />;
    case "energy":
      return <EnergyStation />;
    case "information":
      return <DogmaStation />;
    case "division":
      return <MitosisStation />;
    default:
      return null;
  }
}
