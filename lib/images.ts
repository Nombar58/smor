import type { StaticImageData } from "next/image";
import alarmPanel from "@/assets/alarm-panel.jpg";
import cellularBeam from "@/assets/cellular-beam.jpg";
import craneCorbel from "@/assets/crane-corbel.jpg";
import dynoRoom from "@/assets/dyno-room.jpg";
import erawan from "@/assets/erawan.jpg";
import facade from "@/assets/facade.jpg";
import firePump from "@/assets/fire-pump.jpg";
import fireValves from "@/assets/fire-valves.jpg";
import fm200 from "@/assets/fm200.jpg";
import gantry from "@/assets/gantry.jpg";
import gantry2 from "@/assets/gantry-2.jpg";
import machineLine from "@/assets/machine-line.jpg";
import machineMove from "@/assets/machine-move.jpg";
import mdb from "@/assets/mdb.jpg";
import metering from "@/assets/metering.jpg";
import mezzanine from "@/assets/mezzanine.jpg";
import mezzanineModel from "@/assets/mezzanine-model.jpg";
import modularRoom from "@/assets/modular-room.jpg";
import poleWork from "@/assets/pole-work.jpg";
import rack500m from "@/assets/rack-500m.jpg";
import rackBridge from "@/assets/rack-bridge.jpg";
import rackBridgeModel from "@/assets/rack-bridge-model.jpg";
import rackBridgeStress from "@/assets/rack-bridge-stress.jpg";
import repairComputer from "@/assets/repair-computer.jpg";
import repairDrive from "@/assets/repair-drive.jpg";
import repairPendant from "@/assets/repair-pendant.jpg";
import repairServo from "@/assets/repair-servo.jpg";
import repairWelder from "@/assets/repair-welder.jpg";
import screenAfter from "@/assets/screen-after.jpg";
import screenBefore from "@/assets/screen-before.jpg";
import steelStructure from "@/assets/steel-structure.jpg";
import substationPole from "@/assets/substation-pole.jpg";
import transformer from "@/assets/transformer.jpg";
import transformerPole from "@/assets/transformer-pole.jpg";

export const images = {
  alarmPanel, cellularBeam, craneCorbel, dynoRoom, erawan, facade, firePump,
  fireValves, fm200, gantry, gantry2, machineLine, machineMove, mdb, metering,
  mezzanine, mezzanineModel, modularRoom, poleWork, rack500m, rackBridge,
  rackBridgeModel, rackBridgeStress, repairComputer, repairDrive, repairPendant,
  repairServo, repairWelder, screenAfter, screenBefore, steelStructure,
  substationPole, transformer, transformerPole,
} satisfies Record<string, StaticImageData>;

export type ImageKey = keyof typeof images;
